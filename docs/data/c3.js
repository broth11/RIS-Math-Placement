window.UNITS=window.UNITS||{};
window.UNITS.c3={
 "id": "c3",
 "no": 3,
 "title": "Polynomials and Factoring",
 "pages": [
  {
   "n": 1,
   "title": "Naming polynomials",
   "skills": "3.1",
   "topic": "Polynomials",
   "uses": [],
   "goal": "Write a polynomial in standard form, and name it by its degree and its terms.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c3-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the degree of $5x^3y^2$?",
     "opts": [
      {
       "t": "$10$",
       "fb": "The coefficient, $5$, does not affect the degree.",
       "ok": false,
       "y": "Let the number in front into the degree."
      },
      {
       "t": "$6$",
       "fb": "Add the exponents. Do not multiply them.",
       "ok": false,
       "y": "Multiplied the two exponents instead of adding them."
      },
      {
       "t": "$5$",
       "fb": "Add the exponents of the variables: $3 + 2$.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "This is the exponent of $x$ only.",
       "ok": false,
       "y": "Looked at the exponent of one variable only."
      }
     ],
     "sol": [
      {
       "p": "A monomial's degree counts how many variable factors it has altogether."
      },
      {
       "w": "Exponents: $3$ on $x$ and $2$ on $y$",
       "r": "List the exponent of each variable."
      },
      {
       "w": "$3 + 2 = 5$",
       "r": "Add them, ignoring the coefficient.",
       "rules": [
        [
         "Degree of a polynomial",
         "the degree of a term is the sum of the exponents of its variables; a polynomial takes the greatest one",
         "one term, with exponents $3$ and $2$"
        ]
       ],
       "y": "The highest degree term grows fastest, so it sets the size of the whole expression."
      },
      {
       "k": "Written out, $x^3y^2$ is $x \\cdot x \\cdot x \\cdot y \\cdot y$: five variable factors."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says that the leading coefficient of $4x - 7x^3 + 2$ is $4$. What is it?",
     "opts": [
      {
       "t": "$-7$",
       "fb": "The leading term has the greatest exponent, $-7x^3$.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "This is the degree.",
       "ok": false,
       "y": "Gave the degree instead of the coefficient."
      },
      {
       "t": "$7$",
       "fb": "The minus sign belongs to the coefficient.",
       "ok": false,
       "y": "Left the minus sign behind."
      },
      {
       "t": "$4$",
       "fb": "This is the coefficient of the first term as written, but the polynomial is not in standard form.",
       "ok": false,
       "y": "Took the first number written without putting the terms in order."
      }
     ],
     "sol": [
      {
       "p": "\"Leading\" refers to the greatest exponent, not to what happens to be written first."
      },
      {
       "w": "$-7x^3 + 4x + 2$",
       "r": "Order the terms from the greatest exponent to the least.",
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
       "w": "Leading coefficient $-7$",
       "r": "Read the number in the first term, with its sign.",
       "rules": [
        [
         "Leading coefficient",
         "in standard form, the number in front of the first term, with its sign",
         "the first term is $-7x^3$"
        ]
       ],
       "y": "The first term is the one with the greatest degree, however the terms were first written."
      },
      {
       "k": "For a large $x$ such as $10$, the value is negative, which matches a negative leading coefficient."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p1-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which expression is a polynomial?",
     "opts": [
      {
       "t": "$x^{-2} + 5$",
       "fb": "A negative exponent is not allowed.",
       "ok": false,
       "y": "Allowed a negative exponent."
      },
      {
       "t": "$\\sqrt{x} - 4$",
       "fb": "A root is the exponent $\\tfrac12$, which is not a whole number.",
       "ok": false,
       "y": "Missed that a square root is the exponent one half."
      },
      {
       "t": "$\\dfrac{3}{x} + 1$",
       "fb": "The variable is in the denominator, which is the same as $3x^{-1}$.",
       "ok": false,
       "y": "Missed that a variable in the denominator is a negative exponent."
      },
      {
       "t": "$\\dfrac{1}{2}x^4 - 3x$",
       "fb": "Every exponent is a whole number. A fraction as a coefficient is allowed.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Rewrite every variable as a power and inspect each exponent."
      },
      {
       "w": "Exponents must be $0$, $1$, $2$, $3, \\ldots$",
       "r": "Check every power of the variable.",
       "rules": [
        [
         "Polynomial",
         "every exponent on a variable is a whole number $0$, $1$, $2$, and so on",
         ""
        ]
       ],
       "y": "A whole number exponent only asks you to multiply the variable by itself, never to divide by it or take a root."
      },
      {
       "w": "$\\dfrac{1}{2}x^4 - 3x$ has the exponents $4$ and $1$",
       "r": "Both are whole numbers. A fraction as a coefficient is allowed."
      },
      {
       "k": "The other three hide the exponents $-2$, $-1$ and $\\dfrac{1}{2}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Name it",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $6x - x^4 + 9$ in standard form. State its degree and its leading coefficient.",
       "sol": [
        {
         "p": "Reorder the terms by exponent, keeping each sign attached to its term."
        },
        {
         "w": "$-x^4 + 6x + 9$",
         "r": "Put the terms in order, from the greatest exponent to the least.",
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
         "w": "Degree $4$",
         "r": "Read the greatest exponent.",
         "m": "A1",
         "rules": [
          [
           "Degree of a polynomial",
           "the degree of a term is the sum of the exponents of its variables; a polynomial takes the greatest one",
           ""
          ]
         ],
         "y": "The highest degree term grows fastest, so it sets the size of the whole expression."
        },
        {
         "w": "Leading coefficient $-1$",
         "r": "Note that $-x^4$ means $-1 \\cdot x^4$.",
         "m": "A1",
         "rules": [
          [
           "Leading coefficient",
           "in standard form, the number in front of the first term, with its sign",
           "the first term is $-x^4$"
          ]
         ],
         "y": "The first term is the one with the greatest degree, however the terms were first written."
        },
        {
         "k": "At $x = 1$ both orders give $14$: $6 - 1 + 9$ and $-1 + 6 + 9$."
        }
       ],
       "ans": "$-x^4 + 6x + 9$, degree $4$, leading coefficient $-1$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Classify $8x^2$, $\\; 3x - 5$ and $x^3 + x - 1$ by the number of terms.",
       "sol": [
        {
         "p": "The name depends only on how many terms are added or subtracted."
        },
        {
         "w": "$8x^2$: monomial",
         "r": "Count one term.",
         "m": "A1",
         "rules": [
          [
           "Names by number of terms",
           "one term: monomial; two: binomial; three: trinomial",
           "one, two and three terms"
          ]
         ],
         "y": "Terms are the parts that are added or subtracted, so like terms must be combined before counting."
        },
        {
         "w": "$3x - 5$: binomial",
         "r": "Count two terms.",
         "m": "A1"
        },
        {
         "w": "$x^3 + x - 1$: trinomial",
         "r": "Count three terms.",
         "m": "A1"
        },
        {
         "k": "The prefixes mono, bi and tri mean one, two and three."
        }
       ],
       "ans": "Monomial, binomial, trinomial"
      }
     ],
     "marks": 6
    },
    {
     "id": "c3-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Degree and terms",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "For each polynomial, give the degree and the name by number of terms: $\\; 12$, $\\; 7x^5 - x^2$, $\\; 2 + 9x^2 - 4x$, $\\; 3x^2y - 6xy^3$.",
       "sol": [
        {
         "p": "For each one find the largest exponent total, then count the terms."
        },
        {
         "w": "$12$: degree $0$, monomial",
         "r": "Write $12 = 12x^0$ to see its degree.",
         "m": "A1",
         "rules": [
          [
           "Degree of a polynomial",
           "the degree of a term is the sum of the exponents of its variables; a polynomial takes the greatest one",
           ""
          ]
         ],
         "y": "The highest degree term grows fastest, so it sets the size of the whole expression."
        },
        {
         "w": "$7x^5 - x^2$: degree $5$, binomial",
         "r": "Take the greatest exponent.",
         "m": "A1"
        },
        {
         "w": "$2 + 9x^2 - 4x$: degree $2$, trinomial",
         "r": "Search all terms, since the order does not matter.",
         "m": "A1"
        },
        {
         "w": "$3x^2y - 6xy^3$: degree $4$, binomial",
         "r": "Add exponents in each term, $2 + 1 = 3$ and $1 + 3 = 4$, and take the greater.",
         "m": "A1",
         "rules": [
          [
           "Names by number of terms",
           "one term: monomial; two: binomial; three: trinomial",
           ""
          ]
         ],
         "y": "Terms are the parts that are added or subtracted, so like terms must be combined before counting."
        },
        {
         "k": "The term $-6xy^3$ is the one of highest degree even though $3x^2y$ is written first."
        }
       ],
       "ans": "$0$, monomial; $5$, binomial; $2$, trinomial; $4$, binomial"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write a trinomial of degree $3$ with leading coefficient $-2$ and constant term $7$.",
       "sol": [
        {
         "p": "Choose the first term to fix the degree and coefficient, and the last to fix the constant."
        },
        {
         "w": "It starts with $-2x^3$ and ends with $+7$",
         "r": "Build the leading term and the constant term first.",
         "m": "M1",
         "rules": [
          [
           "Leading coefficient",
           "in standard form, the number in front of the first term, with its sign",
           "$-2$, on the term of degree $3$"
          ]
         ],
         "y": "The first term is the one with the greatest degree, however the terms were first written."
        },
        {
         "w": "$-2x^3 + x + 7$",
         "r": "Add one more term with the exponent $1$ or $2$. Other answers are possible.",
         "m": "A1",
         "rules": [
          [
           "Names by number of terms",
           "one term: monomial; two: binomial; three: trinomial",
           "three terms"
          ]
         ],
         "y": "Terms are the parts that are added or subtracted, so like terms must be combined before counting."
        },
        {
         "k": "At $x = 0$ the value is the constant, $7$, as required."
        }
       ],
       "ans": "For example $-2x^3 + x + 7$"
      }
     ],
     "marks": 6
    },
    {
     "id": "c3-p1-f3",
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
   "skills": "3.2",
   "topic": "Polynomials",
   "uses": [
    1
   ],
   "goal": "Combine like terms, and change every sign when you subtract.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c3-p2-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which are like terms?",
     "opts": [
      {
       "t": "$4x^2y$ and $4xy^2$",
       "fb": "The exponents are on different variables.",
       "ok": false,
       "y": "Matched the letters but ignored which variable carries the square."
      },
      {
       "t": "$5x$ and $5y$",
       "fb": "The variables are different.",
       "ok": false,
       "y": "Treated different variables as like because the numbers match."
      },
      {
       "t": "$3x$ and $3x^2$",
       "fb": "The exponents are different.",
       "ok": false,
       "y": "Treated different powers of one variable as like."
      },
      {
       "t": "$4x^2y$ and $-x^2y$",
       "fb": "They have the same variables with the same exponents.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Like terms must have identical variable parts."
      },
      {
       "w": "$4x^2y - x^2y = 3x^2y$",
       "r": "Add the coefficients of the matching pair.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "the variable part is $x^2y$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "The variable part does not change",
       "r": "Only the number in front changes."
      },
      {
       "k": "At $x = 2$, $y = 1$: $16 - 4 = 12$, which is $3x^2y$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $(5x^2 - 3x) - (2x^2 - 4x) = 3x^2 - 7x$. What is wrong?",
     "opts": [
      {
       "t": "$-(-4x)$ is $+4x$",
       "fb": "The minus sign changes both signs in the second bracket.",
       "ok": true
      },
      {
       "t": "They should have added the brackets",
       "fb": "The question is a subtraction.",
       "ok": false,
       "y": "Replaced the subtraction with an addition."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Try $x = 1$: the left side is $2 - (-2) = 4$, but $3 - 7 = -4$.",
       "ok": false,
       "y": "Trusted the working without testing a number."
      },
      {
       "t": "$5x^2 - 2x^2$ is $3$",
       "fb": "The $x^2$ stays, so $3x^2$ is right.",
       "ok": false,
       "y": "Thought the squared terms were subtracted wrongly."
      }
     ],
     "sol": [
      {
       "p": "A minus sign in front of a bracket acts on every term inside."
      },
      {
       "w": "$5x^2 - 3x - 2x^2 + 4x$",
       "r": "Change every sign in the second bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "with $-1$ times the second bracket"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$3x^2 + x$",
       "r": "Combine like terms.",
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
       "k": "At $x = 1$ the brackets are $2$ and $-2$, so the difference is $4 = 3 + 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the first step to simplify $(3a + 2b) - 2(a - 5b)$?",
     "opts": [
      {
       "t": "Write $3a + 2b - 2a - 10b$",
       "fb": "$-2 \\times (-5b) = +10b$.",
       "ok": false,
       "y": "Multiplied by $-2$ but kept the wrong sign on the last term."
      },
      {
       "t": "Write $3a + 2b - 2a + 10b$",
       "fb": "Multiply both terms in the second bracket by $-2$.",
       "ok": true
      },
      {
       "t": "Write $a(a - 5b)$",
       "fb": "The $-2$ belongs to the second bracket.",
       "ok": false,
       "y": "Treated the factor $-2$ as part of the first bracket."
      },
      {
       "t": "Write $3a + 2b - 2a - 5b$",
       "fb": "The $-2$ must multiply $-5b$ too.",
       "ok": false,
       "y": "Multiplied only the first term of the second bracket by $-2$."
      }
     ],
     "sol": [
      {
       "p": "Remove the second bracket first, giving $-2$ to both of its terms."
      },
      {
       "w": "$3a + 2b - 2a + 10b$",
       "r": "Multiply each term in the second bracket by $-2$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-2(a - 5b) = -2a + 10b$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$a + 12b$",
       "r": "Combine the $a$-terms and the $b$-terms.",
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
       "k": "Putting $a = b = 1$ into the original difference gives $13$, the same as $a + 12b$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Combine like terms",
     "stem": "Simplify. Write each answer in standard form.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$(3x^2 + 5x - 8) + (x^2 - 9x + 2)$",
       "sol": [
        {
         "p": "This is addition, so no sign changes: just collect each type of term."
        },
        {
         "w": "$3x^2 + x^2 + 5x - 9x - 8 + 2$",
         "r": "Group the like terms.",
         "m": "M1"
        },
        {
         "w": "$4x^2 - 4x - 6$",
         "r": "Add the coefficients in each group.",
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
         "k": "Adding the original brackets at $x = 1$ gives $-6$, as the simplified form does."
        }
       ],
       "ans": "$4x^2 - 4x - 6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$(6y^2 - y + 4) - (2y^2 + 3y - 1)$",
       "sol": [
        {
         "p": "The second bracket is subtracted, so flip all three of its signs."
        },
        {
         "w": "$6y^2 - y + 4 - 2y^2 - 3y + 1$",
         "r": "Change every sign in the second bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "with $-1$ as the multiplier"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$4y^2 - 4y + 5$",
         "r": "Combine like terms.",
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
         "k": "Substituting $y = 1$ gives $9 - 4$ for the brackets and $5$ for the answer."
        }
       ],
       "ans": "$4y^2 - 4y + 5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c3-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Three brackets",
     "stem": "Simplify.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$(2x^3 - 5x) + (4x^2 + x - 6) - (x^3 - 4x^2 + 3)$",
       "sol": [
        {
         "p": "Drop the brackets carefully: only the one behind the minus sign changes."
        },
        {
         "w": "$2x^3 - 5x + 4x^2 + x - 6 - x^3 + 4x^2 - 3$",
         "r": "Remove the brackets and change the signs in the last one only.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "with $-1$ times the last bracket"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$(2x^3 - x^3) + (4x^2 + 4x^2) + (-5x + x) + (-6 - 3)$",
         "r": "Group the like terms.",
         "m": "M1"
        },
        {
         "w": "$x^3 + 8x^2 - 4x - 9$",
         "r": "Combine each group.",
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
         "k": "The three brackets total $-4$ when $x = 1$, and the answer also gives $-4$."
        }
       ],
       "ans": "$x^3 + 8x^2 - 4x - 9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$7m - 4(2m - 3n) + 5n$",
       "sol": [
        {
         "p": "Expand the bracket before combining, as the $-4$ belongs to both terms."
        },
        {
         "w": "$7m - 8m + 12n + 5n$",
         "r": "Multiply both terms in the bracket by $-4$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-4(2m - 3n) = -8m + 12n$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$-m + 17n$",
         "r": "Combine like terms.",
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
         "k": "A trial with both letters equal to $1$ gives $16$ before and after simplifying."
        }
       ],
       "ans": "$-m + 17n$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c3-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A missing polynomial",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "What must be added to $3x^2 - 7x + 4$ to get $x^2 + 2x - 5$?",
       "sol": [
        {
         "p": "\"What must be added\" asks for total minus what you already have."
        },
        {
         "w": "$(x^2 + 2x - 5) - (3x^2 - 7x + 4)$",
         "r": "Subtract what you have from the total.",
         "m": "M1"
        },
        {
         "w": "$x^2 + 2x - 5 - 3x^2 + 7x - 4$",
         "r": "Change every sign in the second bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "with $-1$ as the multiplier"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$-2x^2 + 9x - 9$",
         "r": "Combine like terms.",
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
         "k": "Adding the result to $3x^2 - 7x + 4$ gives back $x^2 + 2x - 5$, as required."
        }
       ],
       "ans": "$-2x^2 + 9x - 9$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A triangle has the perimeter $9x^2 + x - 2$. Two sides are $4x^2 - 3$ and $2x^2 + 5x$. Find the third side.\n\n[[geo auto 260 180 | poly 0,0 10,0 5.924,7.06 | side 10,0 0,0 2x² + 5x | side 5.924,7.06 10,0 ? | side 0,0 5.924,7.06 4x² − 3]]",
       "sol": [
        {
         "p": "The perimeter is all three sides, so remove the two known ones from it."
        },
        {
         "w": "$(4x^2 - 3) + (2x^2 + 5x) = 6x^2 + 5x - 3$",
         "r": "Add the two known sides.",
         "m": "M1",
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
         "w": "$9x^2 + x - 2 - (6x^2 + 5x - 3)$",
         "r": "Subtract from the perimeter.",
         "m": "M1"
        },
        {
         "w": "$3x^2 - 4x + 1$",
         "r": "Combine like terms, noting that $-(-3) = +3$.",
         "m": "A1"
        },
        {
         "k": "The three sides add to $(4 + 2 + 3)x^2 + (5 - 4)x + (-3 + 1)$, the given perimeter."
        }
       ],
       "ans": "$3x^2 - 4x + 1$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $k$ if $(5x + 2) - (kx - 6) = 8x + 8$.",
       "sol": [
        {
         "p": "Both sides must have the same number of $x$ and the same constant."
        },
        {
         "w": "$5x - kx = 8x$",
         "r": "Compare the $x$-terms. The constants already match: $2 + 6 = 8$.",
         "m": "M1",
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
         "w": "$5 - k = 8$, so $k = -3$",
         "r": "Compare the coefficients of $x$.",
         "m": "A1"
        },
        {
         "k": "Replacing $k$ by $-3$ and subtracting the brackets really gives $8x + 8$."
        }
       ],
       "ans": "$k = -3$"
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
   "title": "Multiplying polynomials",
   "skills": "3.3",
   "topic": "Polynomials",
   "uses": [
    2
   ],
   "goal": "Multiply every term in one bracket by every term in the other.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c3-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $4x^3 \\cdot 5x^2$?",
     "opts": [
      {
       "t": "$9x^5$",
       "fb": "The coefficients are multiplied, not added.",
       "ok": false,
       "y": "Added the coefficients."
      },
      {
       "t": "$20x^5$",
       "fb": "Multiply the coefficients and add the exponents.",
       "ok": true
      },
      {
       "t": "$20x^6$",
       "fb": "Exponents are added when powers with the same base are multiplied.",
       "ok": false,
       "y": "Multiplied the exponents when multiplying powers."
      },
      {
       "t": "$9x^6$",
       "fb": "Multiply the coefficients and add the exponents.",
       "ok": false,
       "y": "Added the coefficients and multiplied the exponents."
      }
     ],
     "sol": [
      {
       "p": "Handle the numbers and the powers as two separate jobs."
      },
      {
       "w": "$4 \\cdot 5 = 20$",
       "r": "Multiply the coefficients."
      },
      {
       "w": "$x^3 \\cdot x^2 = x^{3 + 2} = x^5$",
       "r": "Add the exponents.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$m = 3$ and $n = 2$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$20x^5$",
       "r": "Put the two parts together."
      },
      {
       "k": "Substituting $2$ for $x$: $32$ times $20$ equals $20$ times $32$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "How many products do you write when you expand $(x + 3)(x^2 - 5x + 2)$?",
     "opts": [
      {
       "t": "$3$",
       "fb": "The $3$ in the first bracket must be used as well as the $x$.",
       "ok": false,
       "y": "Used only one term of the first bracket."
      },
      {
       "t": "$5$",
       "fb": "Multiply the numbers of terms. Do not add them.",
       "ok": false,
       "y": "Added the two numbers of terms."
      },
      {
       "t": "$2$",
       "fb": "Every term in the second bracket is multiplied.",
       "ok": false,
       "y": "Used only one term of each bracket in turn."
      },
      {
       "t": "$6$",
       "fb": "Each of the $2$ terms multiplies each of the $3$ terms.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Every term of one bracket must meet every term of the other."
      },
      {
       "f": "[[area x² −5x 2 | x 3 | x³ −5x² 2x ; 3x² −15x 6]]",
       "c": "There are 2 × 3 = 6 parts."
      },
      {
       "w": "$2 \\times 3 = 6$",
       "r": "Multiply the numbers of terms.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "used once for each term of the first bracket"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x^3 - 5x^2 + 2x + 3x^2 - 15x + 6$",
       "r": "Write them out to count them."
      },
      {
       "w": "$x^3 - 2x^2 - 13x + 6$",
       "r": "Combine like terms."
      },
      {
       "k": "Both the factors and the simplified cubic equal $-8$ for $x = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student expands $(x + 6)(x - 2)$ as $x^2 - 12$. What is missing?",
     "opts": [
      {
       "t": "The first term should be $2x$",
       "fb": "$x \\cdot x = x^2$ is right.",
       "ok": false,
       "y": "Blamed the first term, which is correct."
      },
      {
       "t": "The constant should be $+12$",
       "fb": "$6 \\times (-2) = -12$ is right.",
       "ok": false,
       "y": "Blamed the constant, which is correct."
      },
      {
       "t": "The middle terms, $-2x + 6x$",
       "fb": "The outer and inner products give $+4x$.",
       "ok": true
      },
      {
       "t": "Nothing is missing",
       "fb": "Try $x = 1$: $7 \\times (-1) = -7$, but $1 - 12 = -11$.",
       "ok": false,
       "y": "Believed that only first and last terms need multiplying."
      }
     ],
     "sol": [
      {
       "p": "Two binomials give four products. Count which were written."
      },
      {
       "f": "[[area x −2 | x 6 | x² −2x ; 6x −12]]",
       "c": "The two middle parts are missing: −2x + 6x = 4x."
      },
      {
       "w": "$x \\cdot x - 2x + 6x - 12$",
       "r": "Write first, outer, inner and last.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each term of the first bracket takes both of the second"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x^2 + 4x - 12$",
       "r": "Combine the middle terms."
      },
      {
       "k": "A zero test: at $x = 2$ one bracket vanishes, and so does $4 + 8 - 12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Distribute",
     "stem": "Expand and simplify.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$-3x(2x - 7)$",
       "sol": [
        {
         "p": "The monomial outside multiplies both terms in the bracket, sign included."
        },
        {
         "f": "[[area 2x −7 | −3x | −6x² 21x]]",
         "c": ""
        },
        {
         "w": "$-3x(2x) - 3x(-7)$",
         "r": "Multiply each term by $-3x$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "with $-3x$ outside"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$-6x^2 + 21x$",
         "r": "Note that a negative times a negative is positive.",
         "m": "A1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$x \\cdot x = x^2$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "k": "Choose $x = 1$: the original is $-3$ times $-5$, which equals $-6 + 21$."
        }
       ],
       "ans": "$-6x^2 + 21x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$(x - 5)(x + 9)$",
       "sol": [
        {
         "p": "Expand as four products, then tidy the two in the middle."
        },
        {
         "f": "[[area x 9 | x −5 | x² 9x ; −5x −45]]",
         "c": ""
        },
        {
         "w": "$x^2 + 9x - 5x - 45$",
         "r": "Multiply each term in the first bracket by each term in the second.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "with $x$, then with $-5$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x^2 + 4x - 45$",
         "r": "Combine the middle terms.",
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
         "k": "At $x = 5$ the product is $0$, and $25 + 20 - 45 = 0$."
        }
       ],
       "ans": "$x^2 + 4x - 45$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c3-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Bigger products",
     "stem": "Expand and simplify.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$(5x + 2)(3x - 4)$",
       "sol": [
        {
         "p": "Both brackets have a number on $x$, so take care with each of the four products."
        },
        {
         "f": "[[area 3x −4 | 5x 2 | 15x² −20x ; 6x −8]]",
         "c": ""
        },
        {
         "w": "$15x^2 - 20x + 6x - 8$",
         "r": "Write all four products.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "with $5x$, then with $2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$15x^2 - 14x - 8$",
         "r": "Combine the middle terms.",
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
         "k": "The brackets become $7$ and $-1$ for $x = 1$, and the trinomial is $-7$ too."
        }
       ],
       "ans": "$15x^2 - 14x - 8$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$(2x - 1)(x^2 + 4x - 6)$",
       "sol": [
        {
         "p": "Split the binomial: let each of its terms multiply the whole trinomial."
        },
        {
         "f": "[[area x² 4x −6 | 2x −1 | 2x³ 8x² −12x ; −x² −4x 6]]",
         "c": ""
        },
        {
         "w": "$2x(x^2 + 4x - 6) = 2x^3 + 8x^2 - 12x$",
         "r": "Multiply the trinomial by $2x$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "with $2x$ outside"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$-1(x^2 + 4x - 6) = -x^2 - 4x + 6$",
         "r": "Multiply the trinomial by $-1$.",
         "m": "M1"
        },
        {
         "w": "$2x^3 + 7x^2 - 16x + 6$",
         "r": "Combine like terms.",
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
         "k": "At $x = 1$ the two factors multiply to $-1$, the same as adding the four coefficients."
        }
       ],
       "ans": "$2x^3 + 7x^2 - 16x + 6$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c3-p3-f3",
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
   "skills": "3.4",
   "topic": "Polynomials",
   "uses": [
    3
   ],
   "goal": "Expand a square, or a sum times a difference, with a pattern.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c3-p4-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $(x + 7)^2 = x^2 + 49$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "Try $x = 1$: $8^2 = 64$, but $1 + 49 = 50$.",
       "ok": false,
       "y": "Believed that squaring a sum squares each term separately."
      },
      {
       "t": "The first term should be $2x$",
       "fb": "$x \\cdot x = x^2$.",
       "ok": false,
       "y": "Blamed the first term, which is correct."
      },
      {
       "t": "The $49$ should be $14$",
       "fb": "$7^2 = 49$ is right.",
       "ok": false,
       "y": "Blamed the constant, which is correct."
      },
      {
       "t": "The middle term, $14x$, is missing",
       "fb": "$(x + 7)^2$ means $(x + 7)(x + 7)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A square means the bracket times itself, so there are four products, not two."
      },
      {
       "f": "[[area x 7 | x 7 | x² 7x ; 7x 49]]",
       "c": "The two middle parts add to 14x."
      },
      {
       "w": "$x^2 + 2(x)(7) + 7^2$",
       "r": "Put $x$ and $7$ into the pattern.",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$ and $b = 7$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$x^2 + 14x + 49$",
       "r": "Work out each term."
      },
      {
       "k": "Try $x = 1$: eight squared is $64$, and the three terms add to $64$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why does $(a + b)(a - b)$ have only two terms?",
     "opts": [
      {
       "t": "The middle terms, $-ab$ and $+ab$, cancel",
       "fb": "Only $a^2$ and $-b^2$ are left.",
       "ok": true
      },
      {
       "t": "$a$ and $b$ are both positive",
       "fb": "The pattern works for all numbers.",
       "ok": false,
       "y": "Tied the pattern to the signs of the values instead of the brackets."
      },
      {
       "t": "The two brackets are equal",
       "fb": "They have different signs.",
       "ok": false,
       "y": "Took the brackets to be the same, although one adds and one subtracts."
      },
      {
       "t": "You multiply only the first and last terms",
       "fb": "You multiply all of them, but two cancel.",
       "ok": false,
       "y": "Thought that some products are simply never written."
      }
     ],
     "sol": [
      {
       "p": "Write out all four products and watch the middle two."
      },
      {
       "f": "[[area a b | a −b | a² ab ; −ab −b²]]",
       "c": "The two middle parts add to 0."
      },
      {
       "w": "$a^2 - ab + ab - b^2$",
       "r": "Write all four products."
      },
      {
       "w": "$a^2 - b^2$",
       "r": "Cancel the middle pair, since $-ab + ab = 0$.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         ""
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "Numbers agree: with $a = 5$ and $b = 3$, both $8 \\times 2$ and $25 - 9$ are $16$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To expand $(4x - 3)^2$ with a pattern, what are $a$ and $b$ in $(a - b)^2$?",
     "opts": [
      {
       "t": "$a = x$ and $b = 3$",
       "fb": "The $4$ is part of the first term.",
       "ok": false,
       "y": "Put only the variable into $a$ and lost its coefficient."
      },
      {
       "t": "$a = 4x$ and $b = 3$",
       "fb": "The whole first term is $a$, so $a^2 = 16x^2$.",
       "ok": true
      },
      {
       "t": "$a = 4$ and $b = 3x$",
       "fb": "The $x$ belongs to the first term.",
       "ok": false,
       "y": "Moved the $x$ from the first term to the second."
      },
      {
       "t": "$a = 16x$ and $b = 9$",
       "fb": "Do not square before you use the pattern.",
       "ok": false,
       "y": "Squared the terms before reading the pattern."
      }
     ],
     "sol": [
      {
       "p": "Match the two whole terms of the bracket with the two letters of the pattern."
      },
      {
       "f": "[[area 4x −3 | 4x −3 | 16x² −12x ; −12x 9]]",
       "c": ""
      },
      {
       "w": "$(4x)^2 - 2(4x)(3) + 3^2$",
       "r": "Substitute the two terms into the pattern.",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 4x$ and $b = 3$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$16x^2 - 24x + 9$",
       "r": "Work out each term."
      },
      {
       "k": "When $x = 1$ the bracket is $1$, and $16 - 24 + 9$ is also $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use the pattern",
     "stem": "Expand.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$(x - 6)^2$",
       "sol": [
        {
         "p": "A square of a difference: square each end and double the product."
        },
        {
         "f": "[[area x −6 | x −6 | x² −6x ; −6x 36]]",
         "c": ""
        },
        {
         "w": "$(a - b)^2 = a^2 - 2ab + b^2 = x^2 - 2(x)(6) + 6^2$",
         "r": "Use the pattern on $x$ and $6$.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$ and $b = 6$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$x^2 - 12x + 36$",
         "r": "Work out each term.",
         "m": "A1"
        },
        {
         "k": "At $x = 6$ both $(x - 6)^2$ and $36 - 72 + 36$ are $0$."
        }
       ],
       "ans": "$x^2 - 12x + 36$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$(x + 11)(x - 11)$",
       "sol": [
        {
         "p": "The brackets differ only in one sign, so a short pattern applies."
        },
        {
         "f": "[[area x 11 | x −11 | x² 11x ; −11x −121]]",
         "c": ""
        },
        {
         "w": "$(a + b)(a - b) = a^2 - b^2 = x^2 - 11^2$",
         "r": "Use the pattern on $x$ and $11$.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$ and $b = 11$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$x^2 - 121$",
         "r": "Work out $11^2$.",
         "m": "A1"
        },
        {
         "k": "At $x = 11$ the product is $0$, and $121 - 121 = 0$."
        }
       ],
       "ans": "$x^2 - 121$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c3-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Coefficients",
     "stem": "Expand.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$(5x + 4)^2$",
       "sol": [
        {
         "p": "Square the whole first term, coefficient included, and double the product."
        },
        {
         "f": "[[area 5x 4 | 5x 4 | 25x² 20x ; 20x 16]]",
         "c": ""
        },
        {
         "w": "$(5x)^2 + 2(5x)(4) + 4^2$",
         "r": "Put $5x$ and $4$ into the pattern.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 5x$ and $b = 4$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$25x^2 + 40x + 16$",
         "r": "Square the $5$ as well as the $x$.",
         "m": "A1"
        },
        {
         "k": "With $x = 1$ this is nine squared, $81$, matching $25 + 40 + 16$."
        }
       ],
       "ans": "$25x^2 + 40x + 16$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$(6y - 1)(6y + 1)$",
       "sol": [
        {
         "p": "Two brackets with the same terms and opposite middle signs."
        },
        {
         "w": "$(6y)^2 - 1^2$",
         "r": "Square each term and subtract.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 6y$ and $b = 1$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$36y^2 - 1$",
         "r": "Square $6$ and $y$.",
         "m": "A1"
        },
        {
         "k": "For $y = 1$ the brackets are $5$ and $7$, and $36 - 1$ is their product."
        }
       ],
       "ans": "$36y^2 - 1$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "$(x + 3)^2 - (x - 3)^2$",
       "sol": [
        {
         "p": "Either expand both squares, or see one square minus another and factor first."
        },
        {
         "h": "Method 1: Expand each square"
        },
        {
         "w": "$(x^2 + 6x + 9) - (x^2 - 6x + 9)$",
         "r": "Expand each square and keep the brackets.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = 3$, with both signs"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$x^2 + 6x + 9 - x^2 + 6x - 9$",
         "r": "Change every sign in the second bracket.",
         "m": "M1"
        },
        {
         "w": "$12x$",
         "r": "Combine like terms.",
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
         "h": "Method 2: Difference of squares"
        },
        {
         "w": "$\\big((x + 3) + (x - 3)\\big)\\big((x + 3) - (x - 3)\\big)$",
         "r": "Treat each bracket as one term of a difference of squares.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x + 3$ and $b = x - 3$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$(2x)(6)$",
         "r": "Simplify each bracket.",
         "m": "M1"
        },
        {
         "w": "$12x$",
         "r": "Multiply. Here $-(-3) = +3$ gave the $6$.",
         "m": "A1"
        },
        {
         "k": "Without either method: at $x = 1$ the squares are $16$ and $4$, which differ by $12$."
        }
       ],
       "ans": "$12x$"
      }
     ],
     "marks": 7
    },
    {
     "id": "c3-p4-f4",
     "type": "frq",
     "level": "On-level",
     "title": "Squares with two letters",
     "stem": "Expand.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$(2x + 5y)^2$",
       "sol": [
        {
         "p": "This is the square of a sum. Each letter part, $2x$ and $5y$, acts as one piece."
        },
        {
         "w": "$(2x)^2 + 2(2x)(5y) + (5y)^2$",
         "r": "Use the pattern. Keep brackets around each piece.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 2x$, $b = 5y$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$= 4x^2 + 20xy + 25y^2$",
         "r": "Square the numbers as well as the letters.",
         "m": "A1"
        },
        {
         "k": "Put $x = 1$ and $y = 1$: $7^2 = 49$, and $4 + 20 + 25 = 49$."
        }
       ],
       "ans": "$4x^2 + 20xy + 25y^2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$(4m^2 - 3n)^2$",
       "sol": [
        {
         "p": "One piece is $4m^2$, which is already a square. Squaring it again multiplies the powers."
        },
        {
         "w": "$(4m^2)^2 - 2(4m^2)(3n) + (3n)^2$",
         "r": "Use the pattern for a difference.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 4m^2$, $b = 3n$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$(4m^2)^2 = 16m^4$",
         "r": "Square $4$, and multiply the powers of $m$.",
         "m": "M1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$(m^2)^2 = m^{2 \\times 2}$"
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "w": "$= 16m^4 - 24m^2n + 9n^2$",
         "r": "Work out the other two terms.",
         "m": "A1"
        },
        {
         "k": "Put $m = 1$ and $n = 1$: $(4 - 3)^2 = 1$, and $16 - 24 + 9 = 1$."
        }
       ],
       "ans": "$16m^4 - 24m^2n + 9n^2$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c3-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Numbers and unknowns",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Use a special product to find $52 \\times 48$.",
       "sol": [
        {
         "p": "Both numbers sit the same distance from a round number."
        },
        {
         "w": "$(50 + 2)(50 - 2) = 50^2 - 2^2$",
         "r": "Write both numbers around $50$.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 50$ and $b = 2$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$2500 - 4 = 2496$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "k": "Another way: $52 \\times 48 = 52 \\times 50 - 52 \\times 2 = 2600 - 104$."
        }
       ],
       "ans": "$2496$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$(3x + k)^2 = 9x^2 - 30x + c$ for all $x$. Find $k$ and $c$.",
       "sol": [
        {
         "p": "\"For all $x$\" means the two sides match term by term."
        },
        {
         "w": "$9x^2 + 6kx + k^2 = 9x^2 - 30x + c$",
         "r": "Expand the left side with the pattern.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 3x$ and $b = k$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$6k = -30$, so $k = -5$",
         "r": "Compare the $x$-terms.",
         "m": "A1"
        },
        {
         "w": "$c = k^2 = 25$",
         "r": "Compare the constants.",
         "m": "A1"
        },
        {
         "k": "The values $k = -5$ and $c = 25$ give $4$ on both sides at $x = 1$."
        }
       ],
       "ans": "$k = -5$, $c = 25$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Two numbers have a sum of $10$ and a product of $18$. Find the sum of their squares without finding the numbers.",
       "sol": [
        {
         "p": "The square of the sum contains the squares wanted plus twice the product."
        },
        {
         "f": "[[area a b | a b | a² ab ; ab b²]]",
         "c": "Let $a$ and $b$ be the two numbers. The whole square has side $a + b$."
        },
        {
         "w": "$(a + b)^2 = a^2 + 2ab + b^2$",
         "r": "Let $a$ and $b$ be the two numbers.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           ""
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$10^2 = a^2 + b^2 + 2(18)$",
         "r": "Substitute $a + b = 10$ and $ab = 18$.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "sum $10$ and product $18$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$a^2 + b^2 = 100 - 36 = 64$",
         "r": "Subtract $36$ from both sides.",
         "m": "A1"
        },
        {
         "k": "It is consistent with $(a - b)^2 = 64 - 36 = 28$, which is positive, so two such numbers exist."
        }
       ],
       "ans": "$64$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Greatest common factor",
   "skills": "3.6",
   "topic": "Factoring",
   "uses": [
    3
   ],
   "goal": "Take out the largest factor that all the terms share.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c3-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the greatest common factor of $18x^4$ and $24x^2$?",
     "opts": [
      {
       "t": "$2x^2$",
       "fb": "This is a common factor, but not the greatest.",
       "ok": false,
       "y": "Stopped at a smaller number that also divides both."
      },
      {
       "t": "$6x^4$",
       "fb": "$x^4$ does not divide $24x^2$.",
       "ok": false,
       "y": "Took the higher power, which does not divide the other term."
      },
      {
       "t": "$6x^2$",
       "fb": "$6$ is the greatest number that divides both, and $x^2$ is the lower power.",
       "ok": true
      },
      {
       "t": "$72x^4$",
       "fb": "This is a common multiple, not a factor.",
       "ok": false,
       "y": "Found a common multiple instead of a factor."
      }
     ],
     "sol": [
      {
       "p": "Treat the numbers and the powers separately, taking the most that both share."
      },
      {
       "w": "$18 = 6 \\times 3$ and $24 = 6 \\times 4$",
       "r": "Find the greatest number that divides both."
      },
      {
       "w": "$x^4 = x^2 \\cdot x^2$, so both terms contain $x^2$",
       "r": "Take the lowest power."
      },
      {
       "w": "$6x^2$",
       "r": "Multiply the two parts.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         ""
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "k": "After dividing, $3x^2$ and $4$ share nothing more."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student factors $8x^2 + 4x$ as $4x(2x)$. What is wrong?",
     "opts": [
      {
       "t": "The second term in the bracket should be $1$",
       "fb": "$4x \\div 4x = 1$, so the answer is $4x(2x + 1)$.",
       "ok": true
      },
      {
       "t": "The factor should be $8x$",
       "fb": "$8x$ does not divide $4x$.",
       "ok": false,
       "y": "Tried a factor that does not divide the second term."
      },
      {
       "t": "The bracket should be $(2x + 4)$",
       "fb": "$4x \\cdot 4 = 16x$.",
       "ok": false,
       "y": "Wrote a bracket that expands to the wrong terms."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$4x \\cdot 2x = 8x^2$ only.",
       "ok": false,
       "y": "Did not expand the answer to compare."
      }
     ],
     "sol": [
      {
       "p": "Divide each term by the factor and see what must be left in the bracket."
      },
      {
       "f": "[[area 2x 1 | 4x | 8x² 4x]]",
       "c": "The second part has area 4x, so its width is 1."
      },
      {
       "w": "$8x^2 \\div 4x = 2x$ and $4x \\div 4x = 1$",
       "r": "Divide **each** term by the common factor."
      },
      {
       "w": "$4x(2x + 1)$",
       "r": "Keep as many terms in the bracket as the original had.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "read backwards, with $4x$ outside"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "Expanding back at $x = 1$: $4$ times $3$ matches $8 + 4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you take out of $-6x^3 + 15x^2 - 9x$ so that the bracket starts with a positive term?",
     "opts": [
      {
       "t": "$3x$",
       "fb": "This is correct, but the bracket starts with $-2x^2$.",
       "ok": false,
       "y": "Took out a positive factor and left a negative first term."
      },
      {
       "t": "$-3x^2$",
       "fb": "$x^2$ does not divide $-9x$.",
       "ok": false,
       "y": "Chose a factor whose power of $x$ is too high for the last term."
      },
      {
       "t": "$-3x$",
       "fb": "This gives $-3x(2x^2 - 5x + 3)$.",
       "ok": true
      },
      {
       "t": "$-9x$",
       "fb": "$9$ does not divide $6$ or $15$.",
       "ok": false,
       "y": "Chose a number that does not divide every coefficient."
      }
     ],
     "sol": [
      {
       "p": "A positive first term inside needs a negative factor outside."
      },
      {
       "f": "[[area 2x² −5x 3 | −3x | −6x³ 15x² −9x]]",
       "c": "Divide each box by the side $-3x$ to get the top."
      },
      {
       "w": "$-6x^3 \\div (-3x) = 2x^2$",
       "r": "Divide each term by $-3x$."
      },
      {
       "w": "$15x^2 \\div (-3x) = -5x$ and $-9x \\div (-3x) = 3$",
       "r": "Note that every sign changes."
      },
      {
       "w": "$-3x(2x^2 - 5x + 3)$",
       "r": "Write the factor and the bracket.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$-3x$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "k": "Both forms give $-6$ at $x = 2$, so the signs are right."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Take out the GCF",
     "stem": "Factor each expression.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$10x^2 + 25x$",
       "sol": [
        {
         "p": "Look for the largest number and the lowest power of $x$ in both terms."
        },
        {
         "w": "The GCF is $5x$",
         "r": "Note that $5$ divides both numbers and $x$ is the lower power.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           ""
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$5x(2x + 5)$",
         "r": "Divide each term by $5x$.",
         "m": "A1"
        },
        {
         "f": "[[area 2x 5 | 5x | 10x² 25x]]",
         "c": ""
        },
        {
         "k": "Multiplying back gives the two terms. At $x = 1$ both sides are $35$."
        }
       ],
       "ans": "$5x(2x + 5)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$12y^5 - 18y^3 + 6y^2$",
       "sol": [
        {
         "p": "All three terms share a number and a power of $y$."
        },
        {
         "w": "The GCF is $6y^2$",
         "r": "Note that $6$ divides all three numbers and $y^2$ is the lowest power.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           ""
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$6y^2(2y^3 - 3y + 1)$",
         "r": "Divide each term, remembering that $6y^2 \\div 6y^2 = 1$.",
         "m": "A1"
        },
        {
         "k": "Set $y = 1$: the bracket is $0$, and $12 - 18 + 6$ is also $0$."
        }
       ],
       "ans": "$6y^2(2y^3 - 3y + 1)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c3-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two variables",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the GCF of $42x^4$, $70x^3$ and $28x^6$. Show how you found it.",
       "sol": [
        {
         "p": "Break the numbers into primes to see exactly what all three share."
        },
        {
         "w": "$42 = 2 \\cdot 3 \\cdot 7$, $\\; 70 = 2 \\cdot 5 \\cdot 7$, $\\; 28 = 2^2 \\cdot 7$",
         "r": "Write each number as a product of primes.",
         "m": "M1"
        },
        {
         "w": "$2 \\cdot 7 = 14$",
         "r": "Multiply the primes that all three share.",
         "m": "A1"
        },
        {
         "w": "The lowest power of $x$ is $x^3$, so the GCF is $14x^3$",
         "r": "Note that $x^3$ divides $x^4$, $x^3$ and $x^6$.",
         "m": "A1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           ""
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "k": "Dividing gives $3x$, $5$ and $2x^3$, which have no common factor."
        }
       ],
       "ans": "$14x^3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Factor $16x^3y - 40x^2y^2 + 8xy$.",
       "sol": [
        {
         "p": "Each variable appears in all terms, so take the lowest power of both."
        },
        {
         "w": "The GCF is $8xy$",
         "r": "Note that $8$ divides all the numbers and the lowest powers are $x$ and $y$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           ""
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "f": "[[area 2x² −5xy 1 | 8xy | 16x³y −40x²y² 8xy]]",
         "c": "Divide each box by the side $8xy$."
        },
        {
         "w": "$8xy(2x^2 - 5xy + 1)$",
         "r": "Divide each term by $8xy$.",
         "m": "A1"
        },
        {
         "k": "With both letters $1$, the factored form and the original are each $-16$."
        }
       ],
       "ans": "$8xy(2x^2 - 5xy + 1)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c3-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Areas and brackets",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Factor $x(x - 4) + 7(x - 4)$.",
       "sol": [
        {
         "p": "The whole bracket $(x - 4)$ is repeated, so treat it as one common factor."
        },
        {
         "w": "The common factor is the bracket $(x - 4)$",
         "r": "Spot it in both terms.",
         "m": "M1"
        },
        {
         "f": "[[area x 7 | x−4 | x(x−4) 7(x−4)]]",
         "c": "Both boxes have the same height, $x - 4$."
        },
        {
         "w": "$(x - 4)(x + 7)$",
         "r": "Take it out, leaving $x$ and $+7$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $(x - 4)$ outside"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "Before factoring, $x = 5$ gives $5 + 7 = 12$, the same as the product."
        }
       ],
       "ans": "$(x - 4)(x + 7)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The area of a rectangle is $14x^3 + 21x^2$. Its width is $7x^2$. Find its length.\n\n[[geo auto 230 120 | poly 0,0 9,0 9,4.5 0,4.5 | side 9,0 0,0 length = ? | side 9,4.5 9,0 7x² | name 4.5,2.25 14x³ + 21x²]]",
       "sol": [
        {
         "p": "Area is width times length, so factor the width out of the area."
        },
        {
         "w": "$14x^3 + 21x^2 = 7x^2(2x + 3)$",
         "r": "Take out the width as a factor.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$7x^2$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "Length $= 2x + 3$",
         "r": "Divide the area by the width.",
         "m": "A1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           ""
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "k": "At $x = 1$ the sides are $7$ and $5$, giving $35 = 14 + 21$."
        }
       ],
       "ans": "$2x + 3$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Show that the sum of any three consecutive even numbers is a multiple of $6$.",
       "sol": [
        {
         "p": "Write all three numbers with one letter, add, and look for a factor of $6$."
        },
        {
         "w": "$2n$, $2n + 2$ and $2n + 4$",
         "r": "Let $n$ be a whole number, so that $2n$ is the first even number.",
         "m": "M1",
         "rules": [
          [
           "Consecutive numbers",
           "integers: $n$, $n+1$, $n+2$; odd or even: $n$, $n+2$, $n+4$",
           "even numbers are $2$ apart"
          ]
         ],
         "y": "Neighboring integers are $1$ apart. Odd numbers skip the even ones, so they are $2$ apart, and even numbers are too."
        },
        {
         "w": "$2n + (2n + 2) + (2n + 4) = 6n + 6$",
         "r": "Add and combine like terms.",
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
         "w": "$6(n + 1)$ is a multiple of $6$",
         "r": "Take out the factor $6$, noting that $n + 1$ is a whole number.",
         "m": "R1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "A trial with $4, 6, 8$ gives $18 = 6 \\times 3$."
        }
       ],
       "ans": "$6(n + 1)$ (AG)"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Factoring $x^2 + bx + c$",
   "skills": "3.7",
   "topic": "Factoring",
   "uses": [
    3,
    5
   ],
   "goal": "Find two numbers with the right product and the right sum.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c3-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "To factor $x^2 - 3x - 40$, which two numbers do you need?",
     "opts": [
      {
       "t": "$-8$ and $5$",
       "fb": "Their product is $-40$ and their sum is $-3$.",
       "ok": true
      },
      {
       "t": "$-10$ and $4$",
       "fb": "The product is $-40$, but the sum is $-6$.",
       "ok": false,
       "y": "Matched the product but not the sum."
      },
      {
       "t": "$-8$ and $-5$",
       "fb": "The product is $+40$.",
       "ok": false,
       "y": "Took two negatives, which make a positive product."
      },
      {
       "t": "$8$ and $-5$",
       "fb": "The product is $-40$, but the sum is $+3$.",
       "ok": false,
       "y": "Chose numbers whose sum has the opposite sign."
      }
     ],
     "sol": [
      {
       "p": "List what the two numbers must multiply to and add to."
      },
      {
       "f": "[[area x −8 | x 5 | x² −8x ; 5x −40]]",
       "c": "The middle parts add to −3x."
      },
      {
       "w": "Product $-40$, sum $-3$",
       "r": "Read the constant and the middle coefficient, with their signs."
      },
      {
       "w": "$-8 \\times 5 = -40$ and $-8 + 5 = -3$",
       "r": "Choose signs that differ, since the product is negative.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -8$ and $q = 5$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$(x - 8)(x + 5)$",
       "r": "Use the two numbers in the brackets."
      },
      {
       "k": "One factor is zero at $x = 8$, and the trinomial indeed gives $64 - 24 - 40 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p6-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In $x^2 + bx + c$, $c$ is positive and $b$ is negative. What do you know about the two numbers?",
     "opts": [
      {
       "t": "They have different signs",
       "fb": "Then $c$ would be negative.",
       "ok": false,
       "y": "Forgot that different signs make a negative product."
      },
      {
       "t": "Both are positive",
       "fb": "Their sum would be positive.",
       "ok": false,
       "y": "Forgot that two positives add to a positive."
      },
      {
       "t": "Both are negative",
       "fb": "The product of two negatives is positive, and their sum is negative.",
       "ok": true
      },
      {
       "t": "One of them is $0$",
       "fb": "Then $c$ would be $0$.",
       "ok": false,
       "y": "Forgot that a zero factor makes the product zero."
      }
     ],
     "sol": [
      {
       "p": "Use the product to compare the two signs, then the sum to fix them."
      },
      {
       "w": "$c > 0$: the signs are the same",
       "r": "A positive product needs two equal signs."
      },
      {
       "w": "$b < 0$: both are negative",
       "r": "Note that a negative sum then forces both to be negative.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$c = pq$ and $b = p + q$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "For $x^2 - 5x + 6$ the numbers are $-2$ and $-3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student factors $x^2 + 5x - 14$ as $(x - 7)(x + 2)$. What is wrong?",
     "opts": [
      {
       "t": "The signs are the wrong way around",
       "fb": "$-7 + 2 = -5$, but the middle term is $+5x$.",
       "ok": true
      },
      {
       "t": "The numbers should be $14$ and $1$",
       "fb": "Their sum cannot be $5$ or $-5$.",
       "ok": false,
       "y": "Picked numbers whose sum can never be $5$ or $-5$."
      },
      {
       "t": "The product is not $-14$",
       "fb": "$-7 \\times 2 = -14$ is right.",
       "ok": false,
       "y": "Doubted a product that is correct."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Expanding gives $x^2 - 5x - 14$.",
       "ok": false,
       "y": "Did not expand to test the middle term."
      }
     ],
     "sol": [
      {
       "p": "A correct pair must pass two tests, product and sum."
      },
      {
       "f": "[[area x 7 | x −2 | x² 7x ; −2x −14]]",
       "c": "The middle parts add to +5x."
      },
      {
       "w": "$7 \\times (-2) = -14$ and $7 + (-2) = 5$",
       "r": "Test the swapped signs for both product and sum.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 7$ and $q = -2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$(x + 7)(x - 2)$",
       "r": "Write the corrected factors."
      },
      {
       "k": "Expanding gives $x^2 - 2x + 7x - 14 = x^2 + 5x - 14$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find the pair",
     "stem": "Factor each trinomial.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$x^2 + 10x + 21$",
       "sol": [
        {
         "p": "Both numbers are positive here, so search the factor pairs of $21$."
        },
        {
         "w": "$3 \\times 7 = 21$ and $3 + 7 = 10$",
         "r": "Find two numbers with product $21$ and sum $10$.",
         "m": "M1"
        },
        {
         "w": "$(x + 3)(x + 7)$",
         "r": "Put one number in each bracket.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 3$ and $q = 7$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "f": "[[area x 7 | x 3 | x² 7x ; 3x 21]]",
         "c": ""
        },
        {
         "k": "The product of $4$ and $8$ at $x = 1$ equals the sum of the three terms."
        }
       ],
       "ans": "$(x + 3)(x + 7)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$x^2 - 11x + 24$",
       "sol": [
        {
         "p": "A positive constant with a negative middle term means two negative numbers."
        },
        {
         "w": "$-3 \\times (-8) = 24$ and $-3 + (-8) = -11$",
         "r": "Find two negative numbers with product $24$ and sum $-11$.",
         "m": "M1"
        },
        {
         "w": "$(x - 3)(x - 8)$",
         "r": "Put one number in each bracket.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -3$ and $q = -8$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "f": "[[area x −8 | x −3 | x² −8x ; −3x 24]]",
         "c": ""
        },
        {
         "k": "Since $x - 3$ is a factor, $x = 3$ should give zero, and $9 - 33 + 24$ does."
        }
       ],
       "ans": "$(x - 3)(x - 8)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c3-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Mixed signs",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State $a$, $b$ and $c$ for $x^2 - 9 + 4x$. Compare with $ax^2 + bx + c$.",
       "sol": [
        {
         "p": "Coefficients can only be read after the terms are in standard order."
        },
        {
         "w": "$x^2 + 4x - 9$",
         "r": "Write it in standard form first.",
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
         "w": "$a = 1$, $b = 4$, $c = -9$",
         "r": "Read the coefficients with their signs.",
         "m": "A1"
        },
        {
         "k": "Putting them back gives $1x^2 + 4x + (-9)$."
        }
       ],
       "ans": "$a = 1$, $b = 4$, $c = -9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Factor $x^2 - 2x - 48$.",
       "sol": [
        {
         "p": "The constant is negative, so the two numbers have different signs."
        },
        {
         "f": "[[area x 6 | x −8 | x² 6x ; −8x −48]]",
         "c": "The middle boxes add to $-2x$."
        },
        {
         "w": "$-8 \\times 6 = -48$ and $-8 + 6 = -2$",
         "r": "Give the minus sign to the larger one, since the sum is negative.",
         "m": "M1"
        },
        {
         "w": "$(x - 8)(x + 6)$",
         "r": "Put one number in each bracket.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -8$ and $q = 6$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "k": "The root $8$ from the first bracket makes the original $64 - 16 - 48$, which vanishes."
        }
       ],
       "ans": "$(x - 8)(x + 6)$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Factor $3x^2 + 24x + 36$ completely.",
       "sol": [
        {
         "p": "\"Completely\" suggests a common factor hiding in front."
        },
        {
         "w": "$3(x^2 + 8x + 12)$",
         "r": "Take out $3$ first.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$3$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "f": "[[area x 6 | x 2 | x² 6x ; 2x 12]]",
         "c": "Inside the bracket, the middle boxes add to $8x$."
        },
        {
         "w": "$2 \\times 6 = 12$ and $2 + 6 = 8$",
         "r": "Find the two numbers for the bracket.",
         "m": "M1"
        },
        {
         "w": "$3(x + 2)(x + 6)$",
         "r": "Keep the $3$ in the answer.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 2$ and $q = 6$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "k": "Testing $x = 1$ gives $63$ both from the factors and from the expression."
        }
       ],
       "ans": "$3(x + 2)(x + 6)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "c3-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "All the possibilities",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find all the positive whole numbers $b$ for which $x^2 + bx + 18$ can be factored with whole numbers.",
       "sol": [
        {
         "p": "Each factorization comes from one pair with product $18$, and $b$ is its sum."
        },
        {
         "w": "$1 \\times 18$, $\\; 2 \\times 9$ and $3 \\times 6$",
         "r": "List the positive pairs with the product $18$.",
         "m": "M1"
        },
        {
         "w": "$1 + 18 = 19$, $\\; 2 + 9 = 11$, $\\; 3 + 6 = 9$",
         "r": "Add each pair.",
         "m": "M1"
        },
        {
         "w": "$b = 9$, $11$ or $19$",
         "r": "Take each sum as a value of $b$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$b = p + q$ and $pq = 18$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "k": "Negative pairs also give $18$, but they would make $b$ negative."
        }
       ],
       "ans": "$b = 9$, $11$ or $19$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The area of a rectangle is $x^2 + 3x - 28$, where $x > 4$. Find possible side lengths and an expression for the perimeter.\n\n[[geo auto 220 120 | poly 0,0 9,0 9,5 0,5 | side 9,0 0,0 ? | side 9,5 9,0 ? | name 4.5,2.5 x² + 3x − 28]]",
       "sol": [
        {
         "p": "The two sides of the rectangle are the two factors of its area."
        },
        {
         "w": "$7 \\times (-4) = -28$ and $7 + (-4) = 3$",
         "r": "Find the two numbers to factor the area.",
         "m": "M1"
        },
        {
         "w": "Sides $x + 7$ and $x - 4$",
         "r": "Note that $x > 4$ makes both sides positive.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 7$ and $q = -4$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "Perimeter $= 2(x + 7) + 2(x - 4) = 4x + 6$",
         "r": "Add two of each side.",
         "m": "A1",
         "rules": [
          [
           "Perimeter of a rectangle",
           "$P = 2(l + w)$",
           "$l = x + 7$ and $w = x - 4$"
          ]
         ],
         "y": "Going once round the rectangle passes two lengths and two widths."
        },
        {
         "f": "[[geo auto 220 120 | poly 0,0 9,0 9,5 0,5 | side 9,0 0,0 x + 7 | side 9,5 9,0 x − 4]]",
         "c": ""
        },
        {
         "k": "At $x = 5$ the sides are $12$ and $1$, with area $12 = 25 + 15 - 28$."
        }
       ],
       "ans": "$x + 7$ and $x - 4$; perimeter $4x + 6$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Factor $x^2 - 7xy + 12y^2$.",
       "sol": [
        {
         "p": "Keep $y$ with the numbers: the two terms must multiply to $12y^2$ and add to $-7y$."
        },
        {
         "w": "$-3y \\times (-4y) = 12y^2$ and $-3y - 4y = -7y$",
         "r": "Treat $y$ as part of the numbers.",
         "m": "M1"
        },
        {
         "w": "$(x - 3y)(x - 4y)$",
         "r": "Put one term in each bracket.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -3y$ and $q = -4y$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "k": "At $y = 1$ it becomes $x^2 - 7x + 12 = (x - 3)(x - 4)$."
        }
       ],
       "ans": "$(x - 3y)(x - 4y)$"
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
   "title": "Factoring $ax^2 + bx + c$",
   "skills": "3.8",
   "topic": "Factoring",
   "uses": [
    6
   ],
   "goal": "Factor a trinomial that starts with a number greater than $1$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c3-p7-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To factor $6x^2 + 11x + 4$ by splitting the middle term, which two numbers do you need?",
     "opts": [
      {
       "t": "$6$ and $4$",
       "fb": "Their sum is $10$, not $11$.",
       "ok": false,
       "y": "Matched the product $ac$ by a pair with the wrong sum."
      },
      {
       "t": "$8$ and $3$",
       "fb": "Their product is $6 \\times 4 = 24$ and their sum is $11$.",
       "ok": true
      },
      {
       "t": "$4$ and $1$",
       "fb": "The product must be $ac = 24$, not $c = 4$.",
       "ok": false,
       "y": "Used the constant alone as the product."
      },
      {
       "t": "$12$ and $2$",
       "fb": "Their sum is $14$.",
       "ok": false,
       "y": "Chose a pair with the right product but the wrong sum."
      }
     ],
     "sol": [
      {
       "p": "With a leading coefficient, the product to aim for is $ac$, not $c$."
      },
      {
       "f": "[[area 3x 4 | 2x 1 | 6x² 8x ; 3x 4]]",
       "c": "The middle parts are 8x and 3x, which add to 11x."
      },
      {
       "w": "$ac = 6 \\times 4 = 24$",
       "r": "Multiply the first and last coefficients."
      },
      {
       "w": "$8 \\times 3 = 24$ and $8 + 3 = 11$",
       "r": "Find two numbers with this product and the sum $11$.",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$a = 6$, $b = 11$, $c = 4$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "w": "$6x^2 + 8x + 3x + 4 = 2x(3x + 4) + 1(3x + 4)$",
       "r": "Split the middle term and factor each pair."
      },
      {
       "w": "$(2x + 1)(3x + 4)$",
       "r": "Take out the common bracket."
      },
      {
       "k": "The brackets become $3$ and $7$ at $x = 1$, matching the total of the coefficients, $21$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p7-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is the correct factored form of $2x^2 - 7x - 15$?",
     "opts": [
      {
       "t": "$(2x - 15)(x + 1)$",
       "fb": "The middle terms are $2x - 15x = -13x$.",
       "ok": false,
       "y": "Checked only the ends, and the middle term comes to $-13x$."
      },
      {
       "t": "$(2x + 3)(x - 5)$",
       "fb": "The middle terms are $-10x + 3x = -7x$.",
       "ok": true
      },
      {
       "t": "$(2x - 3)(x + 5)$",
       "fb": "The middle terms are $10x - 3x = 7x$.",
       "ok": false,
       "y": "Got the right size of middle term with the wrong sign."
      },
      {
       "t": "$(2x + 5)(x - 3)$",
       "fb": "The middle terms are $-6x + 5x = -x$.",
       "ok": false,
       "y": "Checked only the ends, and the middle term comes to $-x$."
      }
     ],
     "sol": [
      {
       "p": "All four choices can have correct ends, so compare the middle terms."
      },
      {
       "f": "[[area 2x 3 | x −5 | 2x² 3x ; −10x −15]]",
       "c": "The middle parts add to −7x."
      },
      {
       "w": "$2x \\cdot x = 2x^2$ and $3 \\times (-5) = -15$",
       "r": "Check the first and last terms of a candidate."
      },
      {
       "w": "$2x(-5) + 3x = -7x$",
       "r": "Add the outer and inner products.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "used on the chosen pair of brackets"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "The bracket $x - 5$ is zero at $5$, and the trinomial gives $50 - 35 - 15 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student factors $4x^2 + 14x + 6$ as $(4x + 2)(x + 3)$ and stops. What did they miss?",
     "opts": [
      {
       "t": "The last term is wrong",
       "fb": "$2 \\times 3 = 6$ is right.",
       "ok": false,
       "y": "Doubted a last term that is correct."
      },
      {
       "t": "Nothing is missing",
       "fb": "A complete factorization has no common factor left in any bracket.",
       "ok": false,
       "y": "Did not check the brackets for a common factor."
      },
      {
       "t": "$4x + 2$ still has the common factor $2$",
       "fb": "The complete answer is $2(2x + 1)(x + 3)$.",
       "ok": true
      },
      {
       "t": "The middle term is wrong",
       "fb": "$12x + 2x = 14x$ is right.",
       "ok": false,
       "y": "Doubted a middle term that is correct."
      }
     ],
     "sol": [
      {
       "p": "\"Factored completely\" means that no bracket hides a common factor."
      },
      {
       "w": "$4x^2 + 14x + 6 = 2(2x^2 + 7x + 3)$",
       "r": "Take out $2$ first.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$2$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$2(2x + 1)(x + 3)$",
       "r": "Then factor the trinomial.",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$7x = 6x + x$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "k": "Keeping the factor $2$, the value at $x = 1$ is $24$, as in $4 + 14 + 6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Small coefficients",
     "stem": "Factor each trinomial.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$2x^2 + 9x + 4$",
       "sol": [
        {
         "p": "Find two numbers with product $ac$ and sum $b$, or try the few possible brackets."
        },
        {
         "h": "Method 1: Split the middle term"
        },
        {
         "w": "$2 \\times 4 = 8$; $\\; 8 \\times 1 = 8$ and $8 + 1 = 9$",
         "r": "Find two numbers with product $ac$ and sum $b$.",
         "m": "M1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$9x = 8x + x$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$2x^2 + 8x + x + 4 = 2x(x + 4) + 1(x + 4)$",
         "r": "Split $9x$, then factor each pair.",
         "m": "M1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           ""
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$(2x + 1)(x + 4)$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "h": "Method 2: Try the factors"
        },
        {
         "w": "$(2x + \\_)(x + \\_)$",
         "r": "Note that $2x^2$ can only be $2x \\cdot x$.",
         "m": "M1"
        },
        {
         "w": "$(2x + 1)(x + 4)$ gives $8x + x = 9x$",
         "r": "Try the pairs $1, 4$ and $2, 2$ until the middle term is right.",
         "m": "M1"
        },
        {
         "w": "$(2x + 1)(x + 4)$",
         "r": "Write the answer.",
         "m": "A1"
        },
        {
         "f": "[[area 2x 1 | x 4 | 2x² x ; 8x 4]]",
         "c": ""
        },
        {
         "k": "Multiply back at $x = 1$: $3$ times $5$ equals $2 + 9 + 4$."
        }
       ],
       "ans": "$(2x + 1)(x + 4)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$3x^2 - 10x + 8$",
       "sol": [
        {
         "p": "The product $ac$ is positive and $b$ negative, so both numbers are negative."
        },
        {
         "w": "$3 \\times 8 = 24$; $\\; -6 \\times (-4) = 24$ and $-6 + (-4) = -10$",
         "r": "Find the two numbers.",
         "m": "M1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$a = 3$, $b = -10$, $c = 8$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$3x^2 - 6x - 4x + 8 = 3x(x - 2) - 4(x - 2)$",
         "r": "Split $-10x$, then take out $-4$ from the second pair.",
         "m": "M1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           ""
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$(3x - 4)(x - 2)$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "f": "[[area 3x −4 | x −2 | 3x² −4x ; −6x 8]]",
         "c": ""
        },
        {
         "k": "The second bracket is zero when $x = 2$, and so is $12 - 20 + 8$."
        }
       ],
       "ans": "$(3x - 4)(x - 2)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "c3-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Larger coefficients",
     "stem": "Factor completely.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$6x^2 - x - 12$",
       "sol": [
        {
         "p": "Here $ac$ is negative, so look for one positive and one negative number."
        },
        {
         "w": "$6 \\times (-12) = -72$; $\\; -9 \\times 8 = -72$ and $-9 + 8 = -1$",
         "r": "Find two numbers with product $ac$ and sum $b$.",
         "m": "M1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$-x = -9x + 8x$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$6x^2 - 9x + 8x - 12 = 3x(2x - 3) + 4(2x - 3)$",
         "r": "Split $-x$, then factor each pair.",
         "m": "M1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           ""
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$(3x + 4)(2x - 3)$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "f": "[[area 3x 4 | 2x −3 | 6x² 8x ; −9x −12]]",
         "c": ""
        },
        {
         "k": "Quick test with $x = 1$: the factors give $-7$, just as $6 - 1 - 12$ does."
        }
       ],
       "ans": "$(3x + 4)(2x - 3)$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "$10x^3 + 35x^2 - 20x$",
       "sol": [
        {
         "p": "Remove the common factor first, so that the numbers left to split are small."
        },
        {
         "w": "$5x(2x^2 + 7x - 4)$",
         "r": "Take out $5x$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$5x$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$2 \\times (-4) = -8$; $\\; 8 \\times (-1) = -8$ and $8 + (-1) = 7$",
         "r": "Find the two numbers for the bracket.",
         "m": "M1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$7x = 8x - x$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$2x^2 + 8x - x - 4 = 2x(x + 4) - 1(x + 4)$",
         "r": "Split $7x$, then factor each pair.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           ""
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$5x(2x - 1)(x + 4)$",
         "r": "Keep the factor $5x$ in the answer.",
         "m": "A1"
        },
        {
         "k": "All three factors are needed: at $x = 1$ they give $25$, the value of the cubic."
        }
       ],
       "ans": "$5x(2x - 1)(x + 4)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "c3-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Work backward",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$x - 3$ is a factor of $4x^2 + kx - 6$. Find the other factor and $k$.",
       "sol": [
        {
         "p": "A known factor forces the other through the first and last terms."
        },
        {
         "w": "$(x - 3)(4x + 2)$",
         "r": "Make the first terms give $4x^2$ and the last terms give $-6$.",
         "m": "M1"
        },
        {
         "w": "$4x^2 + 2x - 12x - 6 = 4x^2 - 10x - 6$",
         "r": "Expand to find the middle term.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "each term of $(x - 3)$ takes both of the other"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "Other factor $4x + 2$, and $k = -10$",
         "r": "Compare the $x$-terms.",
         "m": "A1"
        },
        {
         "k": "At $x = 3$: $36 - 30 - 6 = 0$, as a factor $x - 3$ requires."
        }
       ],
       "ans": "$4x + 2$ and $k = -10$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The area of a rectangle is $6x^2 + 19x + 10$. Find expressions for the sides, then find the area and perimeter when $x = 2$.\n\n[[geo auto 220 130 | poly 0,0 9,0 9,5.5 0,5.5 | side 9,0 0,0 ? | side 9,5.5 9,0 ? | name 4.5,2.75 6x² + 19x + 10]]",
       "sol": [
        {
         "p": "The sides are the factors of the area. Then put $x = 2$ into each side."
        },
        {
         "w": "$6 \\times 10 = 60$; $\\; 15 \\times 4 = 60$ and $15 + 4 = 19$, so $(3x + 2)(2x + 5)$",
         "r": "Group $6x^2 + 15x + 4x + 10$ to factor it.",
         "m": "M1A1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$19x = 15x + 4x$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "Sides $8$ and $9$: area $72$ and perimeter $34$",
         "r": "Substitute $x = 2$.",
         "m": "A1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           ""
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "f": "[[geo auto 220 130 | poly 0,0 9,0 9,5.5 0,5.5 | side 9,0 0,0 2x + 5 | side 9,5.5 9,0 3x + 2]]",
         "c": ""
        },
        {
         "k": "The original expression agrees: $6(4) + 19(2) + 10 = 72$."
        }
       ],
       "ans": "$3x + 2$ and $2x + 5$; area $72$, perimeter $34$"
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
   "title": "Factoring special patterns",
   "skills": "3.9, 3.10",
   "topic": "Factoring",
   "uses": [
    4,
    6
   ],
   "goal": "Recognize a difference of squares and a perfect square trinomial.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c3-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which expression is a difference of squares?",
     "opts": [
      {
       "t": "$9x^3 - 25$",
       "fb": "$x^3$ is not a square.",
       "ok": false,
       "y": "Did not notice that $x^3$ is not the square of a whole power."
      },
      {
       "t": "$9x^2 - 25$",
       "fb": "$(3x)^2 - 5^2$ is one square minus another.",
       "ok": true
      },
      {
       "t": "$9x^2 + 25$",
       "fb": "This is a sum of squares. It does not factor with real numbers.",
       "ok": false,
       "y": "Added the squares, which the pattern does not allow."
      },
      {
       "t": "$9x^2 - 24$",
       "fb": "$24$ is not a square of a whole number.",
       "ok": false,
       "y": "Did not notice that $24$ is not a perfect square."
      }
     ],
     "sol": [
      {
       "p": "Three things are needed: two squares and a minus sign."
      },
      {
       "w": "$9x^2 = (3x)^2$ and $25 = 5^2$",
       "r": "Check that both terms are squares."
      },
      {
       "w": "$(3x + 5)(3x - 5)$",
       "r": "Factor with the minus sign between the squares.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 3x$ and $b = 5$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "Numbers agree at $x = 2$: the brackets give $11 \\times 1$ and the original $36 - 25$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p8-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you check that $x^2 - 16x + 64$ is a perfect square trinomial?",
     "opts": [
      {
       "t": "See if $64$ is even",
       "fb": "This does not matter.",
       "ok": false,
       "y": "Tested whether the constant is even."
      },
      {
       "t": "See if all the signs are positive",
       "fb": "A negative middle term gives $(a - b)^2$.",
       "ok": false,
       "y": "Believed that a negative middle term rules out a square."
      },
      {
       "t": "See if $16$ is a perfect square",
       "fb": "The middle coefficient does not need to be a square.",
       "ok": false,
       "y": "Tested whether the middle coefficient is a square."
      },
      {
       "t": "See if the middle term is $2 \\times x \\times 8$",
       "fb": "$2(x)(8) = 16x$, so it is $(x - 8)^2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A perfect square trinomial has square ends and a middle twice their roots' product."
      },
      {
       "f": "[[area x −8 | x −8 | x² −8x ; −8x 64]]",
       "c": ""
      },
      {
       "w": "$x^2 = (x)^2$ and $64 = 8^2$",
       "r": "Confirm that the first and last terms are squares."
      },
      {
       "w": "$2(x)(8) = 16x$",
       "r": "Compare the middle term with twice the product."
      },
      {
       "w": "$(x - 8)^2$",
       "r": "Use $a - b$, because the middle sign is negative.",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "read backwards, with $a = x$ and $b = 8$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "k": "A square of $x - 8$ must vanish at $8$, and $64 - 128 + 64$ is zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student factors $x^2 + 36$ as $(x + 6)^2$. What is correct?",
     "opts": [
      {
       "t": "$(x + 6)(x - 6)$",
       "fb": "This is $x^2 - 36$.",
       "ok": false,
       "y": "Used the difference of squares on a sum."
      },
      {
       "t": "$(x + 6)(x + 6)$",
       "fb": "This is the same as $(x + 6)^2$.",
       "ok": false,
       "y": "Repeated the student's answer in another form."
      },
      {
       "t": "$x^2 + 36$ cannot be factored with real numbers",
       "fb": "$(x + 6)^2 = x^2 + 12x + 36$ has a middle term.",
       "ok": true
      },
      {
       "t": "$(x - 6)^2$",
       "fb": "This is $x^2 - 12x + 36$.",
       "ok": false,
       "y": "Changed the sign inside the square, which only flips the middle term."
      }
     ],
     "sol": [
      {
       "p": "Expand the student's answer and see whether two terms or three come out."
      },
      {
       "f": "[[area x 6 | x 6 | x² 6x ; 6x 36]]",
       "c": "The square also has two middle boxes."
      },
      {
       "w": "$(x + 6)^2 = x^2 + 12x + 36$",
       "r": "Expand to test the answer.",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$ and $b = 6$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "Two numbers with product $36$ and sum $0$ do not exist",
       "r": "Equal signs cannot add to $0$, so $x^2 + 36$ cannot be factored.",
       "rules": [
        [
         "Prime trinomial",
         "$x^2 + bx + c$ factors with integers only if two integers have product $c$ and sum $b$",
         "the middle coefficient is $0$"
        ]
       ],
       "y": "Expanding $(x + p)(x + q)$ always gives the product $pq$ and the sum $p + q$."
      },
      {
       "k": "At $x = 1$: $x^2 + 36 = 37$, while $(x + 6)^2 = 49$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Spot the pattern",
     "stem": "Factor each expression.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$x^2 - 81$",
       "sol": [
        {
         "p": "Two squares with a minus sign between them."
        },
        {
         "w": "$x^2 - 9^2$",
         "r": "Write both terms as squares.",
         "m": "M1"
        },
        {
         "w": "$(x + 9)(x - 9)$",
         "r": "Factor the difference.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$ and $b = 9$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "k": "At $x = 9$ both the expression and the product are $0$."
        }
       ],
       "ans": "$(x + 9)(x - 9)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$x^2 + 20x + 100$",
       "sol": [
        {
         "p": "Square ends suggest a perfect square. The middle term decides."
        },
        {
         "w": "$100 = 10^2$ and $2(x)(10) = 20x$",
         "r": "Check the last term and the middle term.",
         "m": "M1"
        },
        {
         "w": "$(x + 10)^2$",
         "r": "Write it as one square.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "read backwards, with $b = 10$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "f": "[[area x 10 | x 10 | x² 10x ; 10x 100]]",
         "c": ""
        },
        {
         "k": "Using $x = 1$, eleven squared is $121$, the total of $1$, $20$ and $100$."
        }
       ],
       "ans": "$(x + 10)^2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c3-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "With coefficients",
     "stem": "Factor each expression completely.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$49x^2 - 16$",
       "sol": [
        {
         "p": "Both terms are squares once the coefficient is included."
        },
        {
         "w": "$(7x)^2 - 4^2$",
         "r": "Write both terms as squares.",
         "m": "M1"
        },
        {
         "f": "[[area 7x −4 | 7x 4 | 49x² −28x ; 28x −16]]",
         "c": "The two middle boxes cancel."
        },
        {
         "w": "$(7x + 4)(7x - 4)$",
         "r": "Factor the difference.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 7x$ and $b = 4$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "k": "Set $x = 1$ in both: $11 \\times 3$ and $49 - 16$ agree."
        }
       ],
       "ans": "$(7x + 4)(7x - 4)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$9x^2 - 30x + 25$",
       "sol": [
        {
         "p": "First and last terms are squares, so test the middle one."
        },
        {
         "w": "$(3x)^2$, $\\; 5^2$ and $2(3x)(5) = 30x$",
         "r": "Match all three terms with the pattern.",
         "m": "M1"
        },
        {
         "f": "[[area 3x −5 | 3x −5 | 9x² −15x ; −15x 25]]",
         "c": "The two middle boxes add to $-30x$."
        },
        {
         "w": "$(3x - 5)^2$",
         "r": "Use a minus sign, as in the middle term.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 3x$ and $b = 5$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "k": "For $x = 2$ the square is $1$, matching $36 - 60 + 25$."
        }
       ],
       "ans": "$(3x - 5)^2$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "$5x^2 - 45$",
       "sol": [
        {
         "p": "Neither $5$ nor $45$ is a square, so look for a common factor first."
        },
        {
         "w": "$5(x^2 - 9)$",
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
         "w": "$5(x^2 - 3^2)$",
         "r": "Notice the difference of squares in the bracket.",
         "m": "M1"
        },
        {
         "w": "$5(x + 3)(x - 3)$",
         "r": "Keep the $5$.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$ and $b = 3$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "k": "All three factors at $x = 4$ multiply to $35$, which is $80 - 45$."
        }
       ],
       "ans": "$5(x + 3)(x - 3)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "c3-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Patterns inside patterns",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find both values of $k$ that make $4x^2 + kx + 81$ a perfect square trinomial.",
       "sol": [
        {
         "p": "The ends fix the two terms of the square, and either middle sign works."
        },
        {
         "f": "[[area 2x 9 | 2x 9 | 4x² 18x ; 18x 81]]",
         "c": "The middle boxes add to $36x$. With $-9$ on both sides they add to $-36x$."
        },
        {
         "w": "$(2x \\pm 9)^2$ has the middle term $\\pm 2(2x)(9)$",
         "r": "Note that the first term is $(2x)^2$ and the last is $9^2$.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 2x$ and $b = 9$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$k = 36$ or $k = -36$",
         "r": "Keep both signs.",
         "m": "A1"
        },
        {
         "k": "$(2x + 9)^2$ and $(2x - 9)^2$ differ only in the sign of $36x$."
        }
       ],
       "ans": "$k = \\pm 36$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Factor $x^4 - 256$ completely.",
       "sol": [
        {
         "p": "A fourth power is a square of a square. Factor again while you can."
        },
        {
         "w": "$(x^2)^2 - 16^2 = (x^2 + 16)(x^2 - 16)$",
         "r": "Factor as a difference of squares.",
         "m": "M1A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x^2$ and $b = 16$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$(x^2 + 16)(x + 4)(x - 4)$",
         "r": "Factor $x^2 - 16$ again. The sum $x^2 + 16$ does not factor.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$ and $b = 4$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "k": "Both sides give $-240$ for $x = 2$."
        }
       ],
       "ans": "$(x^2 + 16)(x + 4)(x - 4)$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Factor $(x + 2)^2 - 49$. Give each bracket in its simplest form.",
       "sol": [
        {
         "p": "See the whole bracket as one squared term, or expand and factor the trinomial."
        },
        {
         "h": "Method 1: Difference of squares"
        },
        {
         "w": "$(x + 2)^2 - 7^2$",
         "r": "Write $49$ as a square.",
         "m": "M1"
        },
        {
         "w": "$(x + 2 + 7)(x + 2 - 7)$",
         "r": "Factor with $x + 2$ as the first term.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x + 2$ and $b = 7$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$(x + 9)(x - 5)$",
         "r": "Simplify each bracket.",
         "m": "A1"
        },
        {
         "h": "Method 2: Expand first"
        },
        {
         "w": "$x^2 + 4x + 4 - 49 = x^2 + 4x - 45$",
         "r": "Expand the square and combine.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$ and $b = 2$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$9 \\times (-5) = -45$ and $9 + (-5) = 4$",
         "r": "Find the two numbers.",
         "m": "M1"
        },
        {
         "w": "$(x + 9)(x - 5)$",
         "r": "Write the factors.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 9$ and $q = -5$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "k": "The factor $x - 5$ shows that $5$ should give zero, and $7^2 - 49$ does."
        }
       ],
       "ans": "$(x + 9)(x - 5)$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 9,
   "title": "Factoring by grouping",
   "skills": "3.11",
   "topic": "Factoring",
   "uses": [
    5,
    8
   ],
   "goal": "Factor four terms in pairs, then take out the common bracket.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c3-p9-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you begin to factor $x^3 + 4x^2 + 3x + 12$ by grouping?",
     "opts": [
      {
       "t": "Take out $x$ from all four terms",
       "fb": "$12$ does not contain $x$.",
       "ok": false,
       "y": "Tried to take $x$ from a term that has none."
      },
      {
       "t": "Write $(x^3 + 4x^2) + (3x + 12)$",
       "fb": "Each pair has its own common factor.",
       "ok": true
      },
      {
       "t": "Add the coefficients",
       "fb": "This does not help with factoring.",
       "ok": false,
       "y": "Added coefficients, which does not make factors."
      },
      {
       "t": "Write $(x + 4)^3$",
       "fb": "Expanding this gives different terms.",
       "ok": false,
       "y": "Guessed a cube without expanding it."
      }
     ],
     "sol": [
      {
       "p": "Four terms with no common factor: try two pairs."
      },
      {
       "f": "[[area x 4 | x² 3 | x³ 4x² ; 3x 12]]",
       "c": "Each row has the common factor x + 4."
      },
      {
       "w": "$x^2(x + 4) + 3(x + 4)$",
       "r": "Take the common factor out of each pair."
      },
      {
       "w": "$(x + 4)(x^2 + 3)$",
       "r": "Take out the common bracket.",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         ""
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "k": "Substituting $1$ for $x$ gives $20$ for the grouped form and for the four terms."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p9-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $x^3 - 2x^2 - 5x + 10 = x^2(x - 2) - 5(x + 2)$. What is wrong?",
     "opts": [
      {
       "t": "$-5x + 10 = -5(x - 2)$",
       "fb": "$10 \\div (-5) = -2$, so the sign in the bracket changes.",
       "ok": true
      },
      {
       "t": "$x^3 - 2x^2 = x^2(x - 2)$ is false",
       "fb": "This part is right.",
       "ok": false,
       "y": "Doubted the first pair, which is correct."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$-5(x + 2) = -5x - 10$, not $-5x + 10$.",
       "ok": false,
       "y": "Missed that $-5(x + 2)$ changes the sign of the $10$."
      },
      {
       "t": "They should take out $+5$",
       "fb": "Then the bracket would be $(-x + 2)$, which does not match directly.",
       "ok": false,
       "y": "Took out $+5$, leaving a bracket that does not match."
      }
     ],
     "sol": [
      {
       "p": "Expand the student's second pair and compare it with the original."
      },
      {
       "w": "$x^2(x - 2) - 5(x - 2)$",
       "r": "Divide **each** term of the second pair by $-5$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-5(x - 2) = -5x + 10$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$(x - 2)(x^2 - 5)$",
       "r": "Note that the brackets now match.",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         ""
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "k": "A grouped factor $x - 2$ predicts a zero at $2$, and $8 - 8 - 10 + 10$ confirms it."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p9-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "After grouping you have $3a(b + 2) + 4(b - 2)$. What does this tell you?",
     "opts": [
      {
       "t": "The answer is $7a(b + 2)(b - 2)$",
       "fb": "The terms are added, so you cannot combine them like this.",
       "ok": false,
       "y": "Multiplied terms that are being added."
      },
      {
       "t": "The answer is $(3a + 4)(b^2 - 4)$",
       "fb": "Two different brackets are not multiplied together here.",
       "ok": false,
       "y": "Combined two different brackets into one."
      },
      {
       "t": "The answer is $(3a + 4)(b + 2)$",
       "fb": "The second bracket is $b - 2$.",
       "ok": false,
       "y": "Ignored that the two brackets differ in sign."
      },
      {
       "t": "This grouping does not give a common bracket",
       "fb": "$b + 2$ and $b - 2$ are different.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A common factor must be exactly the same in both terms."
      },
      {
       "w": "$b + 2 \\ne b - 2$",
       "r": "Compare the two brackets."
      },
      {
       "w": "Check the signs, or try another order",
       "r": "If no order works, grouping does not apply.",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "it needs one common bracket"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "k": "At $b = 2$ the brackets are $4$ and $0$, which are clearly different."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two pairs",
     "stem": "Factor by grouping.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$x^3 + 6x^2 + 2x + 12$",
       "sol": [
        {
         "p": "Group the first two and the last two, and expect a shared bracket."
        },
        {
         "w": "$(x^3 + 6x^2) + (2x + 12)$",
         "r": "Put the terms in pairs.",
         "m": "M1"
        },
        {
         "f": "[[area x² 2 | x 6 | x³ 2x ; 6x² 12]]",
         "c": "Each pair is one row or column of the rectangle."
        },
        {
         "w": "$x^2(x + 6) + 2(x + 6)$",
         "r": "Take the common factor out of each pair.",
         "m": "M1"
        },
        {
         "w": "$(x + 6)(x^2 + 2)$",
         "r": "Take out the common bracket.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           ""
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "k": "Expand mentally at $x = 1$: $7 \\times 3$ equals the sum $1 + 6 + 2 + 12$."
        }
       ],
       "ans": "$(x + 6)(x^2 + 2)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$5ab + 10a + 2b + 4$",
       "sol": [
        {
         "p": "Two variables work the same way: pair the terms that share the most."
        },
        {
         "w": "$(5ab + 10a) + (2b + 4)$",
         "r": "Put the terms in pairs.",
         "m": "M1"
        },
        {
         "f": "[[area 5a 2 | b 2 | 5ab 2b ; 10a 4]]",
         "c": ""
        },
        {
         "w": "$5a(b + 2) + 2(b + 2)$",
         "r": "Take the common factor out of each pair.",
         "m": "M1"
        },
        {
         "w": "$(b + 2)(5a + 2)$",
         "r": "Take out the common bracket.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           ""
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "k": "Test with ones: the factors give $3 \\times 7$, and the four terms also add to $21$."
        }
       ],
       "ans": "$(5a + 2)(b + 2)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "c3-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Watch the signs",
     "stem": "Factor completely.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$2x^3 - 7x^2 - 6x + 21$",
       "sol": [
        {
         "p": "The third term is negative, so take a negative factor from the second pair."
        },
        {
         "w": "$(2x^3 - 7x^2) + (-6x + 21)$",
         "r": "Put the terms in pairs, keeping the minus sign with $6x$.",
         "m": "M1"
        },
        {
         "f": "[[area x² −3 | 2x −7 | 2x³ −6x ; −7x² 21]]",
         "c": ""
        },
        {
         "w": "$x^2(2x - 7) - 3(2x - 7)$",
         "r": "Take $-3$ out of the second pair so that the brackets match.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-3(2x - 7) = -6x + 21$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$(2x - 7)(x^2 - 3)$",
         "r": "Take out the common bracket.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           ""
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "k": "Both the factors and the four terms equal $10$ when $x = 1$."
        }
       ],
       "ans": "$(2x - 7)(x^2 - 3)$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "$x^3 + 5x^2 - 9x - 45$",
       "sol": [
        {
         "p": "Group first, then look at each new factor again."
        },
        {
         "w": "$x^2(x + 5) - 9(x + 5)$",
         "r": "Take $x^2$ out of the first pair and $-9$ out of the second.",
         "m": "M1"
        },
        {
         "w": "$(x + 5)(x^2 - 9)$",
         "r": "Take out the common bracket.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           ""
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$x^2 - 9 = (x + 3)(x - 3)$",
         "r": "Factor the second bracket as well.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$ and $b = 3$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$(x + 5)(x + 3)(x - 3)$",
         "r": "Write all the factors.",
         "m": "A1"
        },
        {
         "k": "A factor $x - 3$ means $3$ is a zero, and $27 + 45 - 27 - 45$ confirms it."
        }
       ],
       "ans": "$(x + 5)(x + 3)(x - 3)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "c3-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Reorder and reason",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor $xy - 15 + 5x - 3y$.",
       "sol": [
        {
         "p": "As written, the first pair shares nothing, so reorder before grouping."
        },
        {
         "w": "$(xy + 5x) + (-3y - 15)$",
         "r": "Change the order, so that each pair has a common factor.",
         "m": "M1"
        },
        {
         "f": "[[area y 5 | x −3 | xy 5x ; −3y −15]]",
         "c": "The terms in one row share a factor."
        },
        {
         "w": "$x(y + 5) - 3(y + 5)$",
         "r": "Take out $x$, then $-3$.",
         "m": "M1"
        },
        {
         "w": "$(x - 3)(y + 5)$",
         "r": "Take out the common bracket.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           ""
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "k": "Setting both letters to $1$ makes the brackets $-2$ and $6$, matching the original value $-12$."
        }
       ],
       "ans": "$(x - 3)(y + 5)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Use part (a) to find all pairs of positive whole numbers with $xy + 5x - 3y = 22$.",
       "sol": [
        {
         "p": "Shift both sides by $15$ so that the left side is the factored form. Then use factor pairs of the right."
        },
        {
         "w": "$xy + 5x - 3y - 15 = 7$, so $(x - 3)(y + 5) = 7$",
         "r": "Subtract $15$ from both sides to use part (a).",
         "m": "M1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           ""
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$y + 5 \\ge 6$, so $y + 5 = 7$ and $x - 3 = 1$",
         "r": "Use $7 = 1 \\times 7$ with $y + 5$ at least $6$.",
         "m": "R1"
        },
        {
         "w": "$x = 4$ and $y = 2$",
         "r": "Solve the two small equations.",
         "m": "A1"
        },
        {
         "k": "Put the pair back into the original: $8 + 20 - 6 = 22$."
        }
       ],
       "ans": "$x = 4$, $y = 2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $k$ so that $x^3 + 2x^2 + kx + 14$ can be factored by grouping as $(x + 2)(x^2 + k)$.",
       "sol": [
        {
         "p": "Expand the proposed factors and match them with the given expression."
        },
        {
         "f": "[[area x² k | x 2 | x³ kx ; 2x² 2k]]",
         "c": "Each box is one product."
        },
        {
         "w": "$(x + 2)(x^2 + k) = x^3 + 2x^2 + kx + 2k$",
         "r": "Expand the product.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "with $x$, then with $2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$2k = 14$, so $k = 7$",
         "r": "Compare the constants.",
         "m": "A1"
        },
        {
         "k": "With $k = 7$ the grouping gives $x^2(x + 2) + 7(x + 2)$."
        }
       ],
       "ans": "$k = 7$"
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
   "title": "Factoring completely",
   "skills": "3.11",
   "topic": "Factoring",
   "uses": [
    5,
    6,
    7,
    8,
    9
   ],
   "goal": "Take out the common factor first, then keep going until nothing more can be factored.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c3-p10-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you always look for first when you factor?",
     "opts": [
      {
       "t": "Four terms to group",
       "fb": "This comes after the GCF too.",
       "ok": false,
       "y": "Grouped before removing a shared factor."
      },
      {
       "t": "A greatest common factor",
       "fb": "Taking it out makes every later step easier.",
       "ok": true
      },
      {
       "t": "A difference of squares",
       "fb": "Check for it after the GCF. For example, $2x^2 - 8$ hides one.",
       "ok": false,
       "y": "Looked for squares before removing a shared factor."
      },
      {
       "t": "Two numbers with product $c$",
       "fb": "This is for trinomials, after the GCF.",
       "ok": false,
       "y": "Jumped to the trinomial method before removing a shared factor."
      }
     ],
     "sol": [
      {
       "p": "Think about which step makes all the later patterns easier to see."
      },
      {
       "w": "$2x^2 - 8 = 2(x^2 - 4)$",
       "r": "Take out the common factor, which shows the pattern.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$2$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$2(x + 2)(x - 2)$",
       "r": "Factor the difference of squares.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$ and $b = 2$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "Check the finished factors at $x = 3$: their product $10$ equals $18 - 8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p10-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which expression is factored completely?",
     "opts": [
      {
       "t": "$x(3x^2 + 12)$",
       "fb": "$3x^2 + 12 = 3(x^2 + 4)$.",
       "ok": false,
       "y": "Left a common factor inside the bracket after taking out $x$."
      },
      {
       "t": "$3x(x^2 - 4)$",
       "fb": "$x^2 - 4 = (x + 2)(x - 2)$.",
       "ok": false,
       "y": "Left a difference of squares unfactored."
      },
      {
       "t": "$3x(x^2 + 4)$",
       "fb": "$x^2 + 4$ does not factor with real numbers.",
       "ok": true
      },
      {
       "t": "$(2x + 6)(x - 1)$",
       "fb": "$2x + 6 = 2(x + 3)$.",
       "ok": false,
       "y": "Left a common factor inside a bracket."
      }
     ],
     "sol": [
      {
       "p": "Check every bracket for a factor that is still hiding."
      },
      {
       "w": "Check each factor again",
       "r": "Look for a common factor, a difference of squares or a trinomial."
      },
      {
       "w": "$x^2 + 4$ is a sum of squares",
       "r": "It has no factors with real numbers.",
       "rules": [
        [
         "Prime trinomial",
         "$x^2 + bx + c$ factors with integers only if two integers have product $c$ and sum $b$",
         "no two integers have product $4$ and sum $0$"
        ]
       ],
       "y": "Expanding $(x + p)(x + q)$ always gives the product $pq$ and the sum $p + q$."
      },
      {
       "k": "In $3x(x^2 + 4)$ the bracket is positive for every $x$, so it has no factor of the form $x - r$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p10-m3",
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
       "t": "$4(x^2 - 9)$",
       "fb": "$x^2 - 9$ still factors.",
       "ok": false,
       "y": "Took out a number and stopped there."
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
     "id": "c3-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two steps",
     "stem": "Factor completely.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$2x^3 - 50x$",
       "sol": [
        {
         "p": "Common factor first, then look at what is left."
        },
        {
         "w": "$2x(x^2 - 25)$",
         "r": "Take out $2x$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$2x$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$x^2 - 25 = x^2 - 5^2$",
         "r": "Recognize the difference of squares.",
         "m": "M1"
        },
        {
         "w": "$2x(x + 5)(x - 5)$",
         "r": "Write all the factors.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$ and $b = 5$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "k": "Each side equals $-48$ for $x = 1$, including the common factor."
        }
       ],
       "ans": "$2x(x + 5)(x - 5)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$4x^2 - 4x - 80$",
       "sol": [
        {
         "p": "All three coefficients are multiples of $4$."
        },
        {
         "w": "$4(x^2 - x - 20)$",
         "r": "Take out $4$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$4$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$-5 \\times 4 = -20$ and $-5 + 4 = -1$",
         "r": "Find the two numbers for the bracket.",
         "m": "M1"
        },
        {
         "w": "$4(x - 5)(x + 4)$",
         "r": "Write all the factors.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -5$ and $q = 4$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "k": "Because $x - 5$ is a factor, $x = 5$ makes $100 - 20 - 80$ vanish."
        }
       ],
       "ans": "$4(x - 5)(x + 4)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "c3-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Longer expressions",
     "stem": "Factor completely.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$18x^3 - 60x^2 + 50x$",
       "sol": [
        {
         "p": "Remove the common factor, then test the trinomial for a perfect square."
        },
        {
         "w": "$2x(9x^2 - 30x + 25)$",
         "r": "Take out $2x$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$2x$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$(3x)^2$, $\\; 5^2$ and $2(3x)(5) = 30x$",
         "r": "Match the bracket with the square pattern.",
         "m": "M1"
        },
        {
         "w": "$2x(3x - 5)^2$",
         "r": "Write the factors.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 3x$ and $b = 5$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "k": "The square and the $2x$ give $8$ at $x = 1$, as $18 - 60 + 50$ does."
        }
       ],
       "ans": "$2x(3x - 5)^2$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "$12x^2y + 14xy - 40y$",
       "sol": [
        {
         "p": "Take out everything shared, including $y$, then split the middle term."
        },
        {
         "w": "$2y(6x^2 + 7x - 20)$",
         "r": "Take out $2y$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$2y$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$6 \\times (-20) = -120$; $\\; 15 \\times (-8) = -120$ and $15 + (-8) = 7$",
         "r": "Find the two numbers.",
         "m": "M1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$7x = 15x - 8x$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "f": "[[area 2x 5 | 3x −4 | 6x² 15x ; −8x −20]]",
         "c": "The middle boxes add to $7x$."
        },
        {
         "w": "$6x^2 + 15x - 8x - 20 = 3x(2x + 5) - 4(2x + 5)$",
         "r": "Split the middle term and factor each pair.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           ""
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$2y(3x - 4)(2x + 5)$",
         "r": "Write all the factors.",
         "m": "A1"
        },
        {
         "k": "Both forms give $-14$ when $x$ and $y$ are each $1$."
        }
       ],
       "ans": "$2y(3x - 4)(2x + 5)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "c3-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "More than one step",
     "stem": "Factor completely.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$-x^3 + 7x^2 - 12x$",
       "sol": [
        {
         "p": "The first term is negative, so take out $-x$. Then look at the trinomial that is left."
        },
        {
         "w": "$-x(x^2 - 7x + 12)$",
         "r": "Take out $-x$. Every sign in the bracket changes.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "GCF $-x$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$-3 \\times (-4) = 12$ and $-3 + (-4) = -7$",
         "r": "Find two numbers for the trinomial.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "product $12$, sum $-7$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$-x(x - 3)(x - 4)$",
         "r": "Write all the factors.",
         "m": "A1"
        },
        {
         "k": "Put in $x = 1$: the original gives $-1 + 7 - 12 = -6$, and the factors give $-1(-2)(-3) = -6$."
        }
       ],
       "ans": "$-x(x - 3)(x - 4)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$2x^4 - 162$",
       "sol": [
        {
         "p": "Take out the common factor first. Then look for a difference of squares, more than once."
        },
        {
         "w": "$2(x^4 - 81)$",
         "r": "Take out $2$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "GCF $2$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$2(x^2 + 9)(x^2 - 9)$",
         "r": "$x^4$ is $(x^2)^2$ and $81$ is $9^2$.",
         "m": "M1",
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
         "w": "$2(x^2 + 9)(x + 3)(x - 3)$",
         "r": "Factor $x^2 - 9$ again. The sum $x^2 + 9$ stays as it is.",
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
         "k": "At $x = 1$ the original is $2 - 162 = -160$, and the factors give $2(10)(4)(-2) = -160$."
        }
       ],
       "ans": "$2(x^2 + 9)(x + 3)(x - 3)$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "$12x^3y - 27xy$",
       "sol": [
        {
         "p": "The two terms share a number and both letters. What is left may have a pattern."
        },
        {
         "w": "$3xy(4x^2 - 9)$",
         "r": "Take out $3xy$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "GCF $3xy$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$4x^2 - 9 = (2x)^2 - 3^2$",
         "r": "See the two squares.",
         "m": "M1",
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
         "w": "$3xy(2x + 3)(2x - 3)$",
         "r": "Write all the factors.",
         "m": "A1"
        },
        {
         "k": "Expand the last two brackets: $4x^2 - 9$. Then $3xy \\times 4x^2 = 12x^3y$ and $3xy \\times (-9) = -27xy$."
        }
       ],
       "ans": "$3xy(2x + 3)(2x - 3)$"
      }
     ],
     "marks": 9
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 11,
   "title": "Solving by factoring",
   "skills": "3.5",
   "topic": "Factoring",
   "uses": [
    6,
    7
   ],
   "goal": "Get $0$ on one side, factor, and set each factor equal to $0$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c3-p11-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why must one side be $0$ before you use factors to solve?",
     "opts": [
      {
       "t": "Because every quadratic has the solution $0$",
       "fb": "Most do not.",
       "ok": false,
       "y": "Believed that $0$ always solves a quadratic."
      },
      {
       "t": "So that the equation is shorter",
       "fb": "The length does not matter.",
       "ok": false,
       "y": "Gave a reason about length, which plays no part in solving."
      },
      {
       "t": "So that you can divide by $x$",
       "fb": "Dividing by $x$ can lose a solution.",
       "ok": false,
       "y": "Thought that zero on one side lets you cancel $x$."
      },
      {
       "t": "If a product is $0$, at least one factor is $0$",
       "fb": "No other number has this property.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare what is known about two factors when their product is $0$ and when it is another number."
      },
      {
       "w": "$AB = 0$ means $A = 0$ or $B = 0$",
       "r": "Let $A$ and $B$ be any two factors, and state what a zero product tells us.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = A$ and $q = B$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$AB = 6$ could be $1 \\times 6$, $2 \\times 3$, $\\tfrac12 \\times 12$, and so on",
       "r": "Note how many pairs there are for a nonzero product."
      },
      {
       "k": "For example $(-2)(-3) = 6$ too, so a product of $6$ does not fix either factor."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p11-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $(x - 2)(x + 5) = 8$ by writing $x - 2 = 8$ or $x + 5 = 8$. What should they do first?",
     "opts": [
      {
       "t": "Take the square root of both sides",
       "fb": "The left side is not a square.",
       "ok": false,
       "y": "Took roots of a left side that is not a square."
      },
      {
       "t": "Divide both sides by $8$",
       "fb": "The right side would be $1$, not $0$.",
       "ok": false,
       "y": "Divided by $8$, which changes the right side to $1$, not to $0$."
      },
      {
       "t": "Write $x - 2 = 0$ or $x + 5 = 0$",
       "fb": "The product is $8$, not $0$.",
       "ok": false,
       "y": "Used a zero product when the product is $8$."
      },
      {
       "t": "Expand and subtract $8$ from both sides",
       "fb": "This makes one side $0$: $x^2 + 3x - 18 = 0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The right side is $8$, not $0$, so factors cannot be read off yet."
      },
      {
       "w": "$x^2 + 3x - 10 = 8$",
       "r": "Expand the left side.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each term of one bracket takes both of the other"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x^2 + 3x - 18 = 0$",
       "r": "Subtract $8$ from both sides."
      },
      {
       "w": "$(x + 6)(x - 3) = 0$, so $x = -6$ or $x = 3$",
       "r": "Factor, then set each factor to $0$.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x + 6$ and $q = x - 3$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -9 6 -14 14 | grid | fn (x-2)*(x+5) | ha 8 | pt -6,8 e (−6, 8) | pt 3,8 w (3, 8)]]",
       "c": "The solutions are where the curve reaches the height $8$, not where it crosses the $x$-axis."
      },
      {
       "k": "At $x = 3$ the product is $1 \\times 8 = 8$, and at $x = -6$ it is $(-8)(-1) = 8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p11-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The solutions of a quadratic equation are $x = 4$ and $x = -1$. Which equation could it be?",
     "opts": [
      {
       "t": "$x^2 + 3x - 4 = 0$",
       "fb": "Its solutions are $-4$ and $1$.",
       "ok": false,
       "y": "Put the solutions into the factors with the same sign instead of the opposite one."
      },
      {
       "t": "$x^2 - 3x - 4 = 0$",
       "fb": "It factors as $(x - 4)(x + 1) = 0$.",
       "ok": true
      },
      {
       "t": "$x^2 - 5x + 4 = 0$",
       "fb": "Its solutions are $4$ and $1$.",
       "ok": false,
       "y": "Built the factors for $4$ and $1$, losing the minus sign."
      },
      {
       "t": "$x^2 - 4x - 1 = 0$",
       "fb": "The solutions are not the coefficients.",
       "ok": false,
       "y": "Put the solutions straight into the coefficients."
      }
     ],
     "sol": [
      {
       "p": "Work backwards: each solution must make one factor equal to $0$."
      },
      {
       "f": "[[plot -3 6 -8 8 | fn x^2-3x-4 | pt 4,0 nw (4, 0) | pt -1,0 ne (−1, 0)]]",
       "c": ""
      },
      {
       "w": "$(x - 4)(x + 1) = 0$",
       "r": "Write a factor that is $0$ at each solution.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x - 4$ and $q = x + 1$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x^2 - 3x - 4 = 0$",
       "r": "Expand and combine.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "with $x$, then with $-4$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "The sum of the solutions is $3$ and the product is $-4$, matching $-3x$ and $-4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c3-p11-f1",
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
         "p": "The right side is already $0$, so look for two numbers for the factors."
        },
        {
         "w": "$(x - 4)(x - 5) = 0$",
         "r": "Find two numbers with product $20$ and sum $-9$, namely $-4$ and $-5$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -4$ and $q = -5$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 4$ or $x = 5$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x - 4$ and $q = x - 5$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -1 9 -3 9 | fn x^2-9x+20 | pt 4,0 sw 4 | pt 5,0 se 5]]",
         "c": ""
        },
        {
         "k": "At $x = 5$: $25 - 45 + 20 = 0$, and $4$ works the same way."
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
         "p": "There is no constant term, so both terms share $x$."
        },
        {
         "w": "$3x(x + 4) = 0$",
         "r": "Take out the greatest common factor, $3x$.",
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
         "w": "$x = 0$ or $x = -4$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = 3x$ and $q = x + 4$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "n": "Dividing by $x$ loses the solution $x = 0$."
        },
        {
         "f": "[[plot -6 2 -14 8 | fn 3x^2+12x | pt -4,0 sw (−4, 0) | pt 0,0 se (0, 0)]]",
         "c": ""
        },
        {
         "k": "At $x = -4$: $48 - 48 = 0$, and $x = 0$ gives $0 + 0$."
        }
       ],
       "ans": "$x = 0$ or $x = -4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c3-p11-f2",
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
         "p": "One side must be $0$ before factoring, so move everything to the left."
        },
        {
         "w": "$x^2 - 2x - 35 = 0$",
         "r": "Subtract $2x$ and $35$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$(x - 7)(x + 5) = 0$",
         "r": "Find two numbers with product $-35$ and sum $-2$, namely $-7$ and $5$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -7$ and $q = 5$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 7$ or $x = -5$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x - 7$ and $q = x + 5$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -8 9 -10 65 | fn x^2 | dash 2,35 | pt 7,49 nw (7, 49) | pt -5,25 n (−5, 25)]]",
         "c": "The solutions are where y = x² meets y = 2x + 35."
        },
        {
         "k": "At $7$: both sides are $49$. At $-5$: both sides are $25$."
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
         "p": "Make the right side $0$. The leading coefficient is $3$, so split the middle term."
        },
        {
         "w": "$3x^2 + 10x - 8 = 0$",
         "r": "Subtract $8$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$3x^2 + 12x - 2x - 8 = 3x(x + 4) - 2(x + 4)$",
         "r": "Split $10x$ using $12 \\times (-2) = -24$ and $12 - 2 = 10$.",
         "m": "M1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$a = 3$, $b = 10$ and $c = -8$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$(3x - 2)(x + 4) = 0$",
         "r": "Take out the common bracket.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           ""
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$x = \\dfrac{2}{3}$ or $x = -4$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = 3x - 2$ and $q = x + 4$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "At $x = -4$: $48 - 40 = 8$, as the original equation requires."
        }
       ],
       "ans": "$x = \\dfrac{2}{3}$ or $x = -4$"
      }
     ],
     "marks": 7
    },
    {
     "id": "c3-p11-f4",
     "type": "frq",
     "level": "On-level",
     "title": "Terms on both sides",
     "stem": "Solve each equation by factoring.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$x^2 - 4x = 3x + 18$",
       "sol": [
        {
         "p": "A product helps only when it equals $0$. Move every term to the left side first, then factor."
        },
        {
         "w": "$x^2 - 7x - 18 = 0$",
         "r": "Subtract $3x$ and $18$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $3x + 18$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$(x - 9)(x + 2) = 0$",
         "r": "Find two numbers with product $-18$ and sum $-7$: $-9$ and $2$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$b = -7$, $c = -18$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 9$ or $x = -2$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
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
         "k": "At $x = 9$ both sides are $45$. At $x = -2$ both sides are $12$."
        }
       ],
       "ans": "$x = 9$ or $x = -2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$4x^2 + x = 5x$",
       "sol": [
        {
         "p": "Both sides have an $x$, but do not divide by it, because $x$ could be $0$. Move the terms to one side and take out the common factor."
        },
        {
         "w": "$4x^2 - 4x = 0$",
         "r": "Subtract $5x$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $5x$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$4x(x - 1) = 0$",
         "r": "Take out the common factor $4x$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$4x$ divides both terms"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$x = 0$ or $x = 1$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$4x = 0$ or $x - 1 = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "At $x = 0$ both sides are $0$. At $x = 1$ both sides are $5$."
        }
       ],
       "ans": "$x = 0$ or $x = 1$"
      }
     ],
     "marks": 6
    },
    {
     "id": "c3-p11-f3",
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
         "p": "Consecutive odd numbers differ by $2$, so one letter describes both."
        },
        {
         "w": "$n(n + 2) = 143$",
         "r": "Let $n$ be the smaller number, and write the product.",
         "m": "M1",
         "rules": [
          [
           "Consecutive numbers",
           "integers: $n$, $n+1$, $n+2$; odd or even: $n$, $n+2$, $n+4$",
           "odd numbers are $2$ apart"
          ]
         ],
         "y": "Neighboring integers are $1$ apart. Odd numbers skip the even ones, so they are $2$ apart, and even numbers are too."
        },
        {
         "w": "$n^2 + 2n - 143 = 0$, so $(n + 13)(n - 11) = 0$",
         "r": "Make one side $0$ and factor, using $13 \\times (-11) = -143$.",
         "m": "M1A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 13$ and $q = -11$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$n = 11$, so the numbers are $11$ and $13$",
         "r": "Reject $-13$, because the numbers are positive.",
         "m": "A1"
        },
        {
         "k": "$11 \\times 13 = 143$, and both numbers are odd and next to each other."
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
         "p": "The frame adds its width at both ends, so both sides of the picture grow by $2x$."
        },
        {
         "f": "[[geo auto 260 200 | poly 0,0 11,0 11,8 0,8 | part 1.5,1.5 9.5,1.5 9.5,6.5 1.5,6.5 | name 5.5,4 picture | dim 1.5,0 0,0 x | dim 9.5,0 1.5,0 8 | dim 11,0 9.5,0 x | dim 11,1.5 11,0 x | dim 11,6.5 11,1.5 5 | dim 11,8 11,6.5 x | seg 0.75,-1.7 0.75,-1.7 | seg 5.5,-1.7 5.5,-1.7 | seg 10.25,-1.7 10.25,-1.7 | seg 12.7,0.75 12.7,0.75 | seg 12.7,4 12.7,4 | seg 12.7,7.25 12.7,7.25]]",
         "c": "The frame adds $x$ at both ends of each side."
        },
        {
         "w": "$(8 + 2x)(5 + 2x) = 88$",
         "r": "Write the total area of picture and frame.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$l = 8 + 2x$ and $w = 5 + 2x$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "$4x^2 + 26x + 40 = 88$, so $4x^2 + 26x - 48 = 0$",
         "r": "Expand, then subtract $88$.",
         "m": "A1"
        },
        {
         "w": "$2(2x - 3)(x + 8) = 0$",
         "r": "Take out $2$, then factor.",
         "m": "M1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$a = 2$, $b = 13$ and $c = -24$, after $2$ is taken out"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$x = \\dfrac{3}{2}$",
         "r": "Reject $x = -8$, because a width is positive.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = 2x - 3$ and $q = x + 8$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "With $x = 1.5$ the outside is $11$ cm by $8$ cm, an area of $88$ cm$^2$."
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
  }
 ],
 "set": [
  {
   "id": "c3-a-s-m1",
   "type": "mcq",
   "kind": "Definition",
   "stem": "What are the degree and name of $7 - 2x^3$?",
   "opts": [
    {
     "t": "Degree $3$, trinomial",
     "fb": "There are only two terms.",
     "ok": false,
     "y": "Counted a third term that is not there."
    },
    {
     "t": "Degree $3$, binomial",
     "fb": "The greatest exponent is $3$ and there are two terms.",
     "ok": true
    },
    {
     "t": "Degree $7$, monomial",
     "fb": "$7$ is the constant term.",
     "ok": false,
     "y": "Read the constant as the degree."
    },
    {
     "t": "Degree $-2$, binomial",
     "fb": "$-2$ is the leading coefficient.",
     "ok": false,
     "y": "Read the leading coefficient as the degree."
    }
   ],
   "sol": [
    {
     "p": "Put the terms in standard order, then read the greatest exponent and count."
    },
    {
     "w": "$-2x^3 + 7$",
     "r": "Write it in standard form.",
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
     "w": "Degree $3$, two terms",
     "r": "Read off the name: two terms make a binomial.",
     "rules": [
      [
       "Names by number of terms",
       "one term: monomial; two: binomial; three: trinomial",
       "two terms"
      ]
     ],
     "y": "Terms are the parts that are added or subtracted, so like terms must be combined before counting."
    },
    {
     "k": "The term $-2x^3$ sets the degree, and $7$ is a constant of degree $0$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is $(x^2 + 3x) - (x^2 - 3x)$?",
   "opts": [
    {
     "t": "$0$",
     "fb": "$-(-3x)$ is $+3x$, so the $x$-terms do not cancel.",
     "ok": false,
     "y": "Changed only the first sign in the second bracket."
    },
    {
     "t": "$2x^2 + 6x$",
     "fb": "$x^2 - x^2 = 0$.",
     "ok": false,
     "y": "Added the squared terms although they cancel."
    },
    {
     "t": "$2x^2$",
     "fb": "The squares are subtracted, so they cancel.",
     "ok": false,
     "y": "Added the squared terms although one is subtracted."
    },
    {
     "t": "$6x$",
     "fb": "The squares cancel, and $3x - (-3x) = 6x$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Flip both signs in the second bracket, then see what cancels."
    },
    {
     "w": "$x^2 + 3x - x^2 + 3x$",
     "r": "Change every sign in the second bracket.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "with $-1$ times the bracket"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "w": "$6x$",
     "r": "Combine like terms.",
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
     "k": "Trying $x = 1$ in the original brackets gives $4 - (-2)$, which is $6$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is the coefficient of $x$ in the product $(x - 4)(3x + 2)$?",
   "opts": [
    {
     "t": "$-8$",
     "fb": "This is the constant term.",
     "ok": false,
     "y": "Read off the constant instead."
    },
    {
     "t": "$-2$",
     "fb": "Both the outer and the inner products are needed.",
     "ok": false,
     "y": "Used only one of the two products that give $x$."
    },
    {
     "t": "$14$",
     "fb": "$-4 \\times 3x$ is negative.",
     "ok": false,
     "y": "Lost the minus sign on $-4$."
    },
    {
     "t": "$-10$",
     "fb": "The $x$-terms are $2x$ and $-12x$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Only two of the four products contain a single $x$."
    },
    {
     "f": "[[area 3x 2 | x −4 | 3x² 2x ; −12x −8]]",
     "c": "The middle parts add to −10x."
    },
    {
     "w": "$x \\cdot 2 = 2x$ and $-4 \\cdot 3x = -12x$",
     "r": "Pick out the outer and inner products.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "each term of one bracket takes both of the other"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "w": "$2x - 12x = -10x$",
     "r": "Combine them.",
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
     "k": "Put $x = 1$: the product is $-15$, the sum of the coefficients $3$, $-10$ and $-8$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which product equals $x^2 - 121$?",
   "opts": [
    {
     "t": "$(x + 11)(x - 11)$",
     "fb": "The middle terms cancel.",
     "ok": true
    },
    {
     "t": "$(x - 11)^2$",
     "fb": "This has the middle term $-22x$.",
     "ok": false,
     "y": "Used the square of a difference, which keeps a middle term."
    },
    {
     "t": "$(x + 11)^2$",
     "fb": "This is $x^2 + 22x + 121$.",
     "ok": false,
     "y": "Used the square of a sum, which keeps a middle term."
    },
    {
     "t": "$(x - 121)(x + 1)$",
     "fb": "This has the middle term $-120x$.",
     "ok": false,
     "y": "Chose factors whose middle terms do not cancel."
    }
   ],
   "sol": [
    {
     "p": "$x^2 - 121$ has two squares and no middle term."
    },
    {
     "f": "[[area x −11 | x 11 | x² −11x ; 11x −121]]",
     "c": ""
    },
    {
     "w": "$x^2 - 11^2 = (x + 11)(x - 11)$",
     "r": "Use the pattern with $x$ and $11$.",
     "rules": [
      [
       "Difference of squares",
       "$(a + b)(a - b) = a^2 - b^2$",
       "$a = x$ and $b = 11$"
      ]
     ],
     "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
    },
    {
     "w": "$x^2 - 11x + 11x - 121 = x^2 - 121$",
     "r": "Expand to check."
    },
    {
     "k": "At $x = 11$ both the expression and the product are $0$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is the GCF of $20a^2b$, $15ab^2$ and $35ab$?",
   "opts": [
    {
     "t": "$5a^2b^2$",
     "fb": "$a^2$ does not divide $15ab^2$.",
     "ok": false,
     "y": "Took a power of $a$ and $b$ that some terms do not have."
    },
    {
     "t": "$5$",
     "fb": "The variables are shared as well.",
     "ok": false,
     "y": "Took only the number and left the shared letters behind."
    },
    {
     "t": "$5ab$",
     "fb": "$5$ divides all the numbers, and each term has at least one $a$ and one $b$.",
     "ok": true
    },
    {
     "t": "$420a^2b^2$",
     "fb": "This is the least common multiple.",
     "ok": false,
     "y": "Found a common multiple instead of a factor."
    }
   ],
   "sol": [
    {
     "p": "Find the largest number and the lowest power of each letter in all three terms."
    },
    {
     "w": "$20 = 5 \\times 4$, $\\; 15 = 5 \\times 3$, $\\; 35 = 5 \\times 7$",
     "r": "Find the greatest common number."
    },
    {
     "w": "$5ab$",
     "r": "Include the lowest power of each variable.",
     "rules": [
      [
       "Greatest common factor",
       "the greatest number, with the lowest power of each variable, that divides every term",
       ""
      ]
     ],
     "y": "A higher power would not fit into the term that has the lowest one."
    },
    {
     "k": "Dividing leaves $4a$, $3b$ and $7$, which share nothing."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student says that $x^2 + 7x + 5$ factors as $(x + 5)(x + 1)$. What is true?",
   "opts": [
    {
     "t": "The factors are $(x + 7)(x + 5)$",
     "fb": "Their product has the constant $35$.",
     "ok": false,
     "y": "Picked numbers that give the wrong constant."
    },
    {
     "t": "The factors are $(x + 2)(x + 5)$",
     "fb": "Their product has the constant $10$.",
     "ok": false,
     "y": "Picked numbers that give the wrong constant after expanding."
    },
    {
     "t": "Nothing is wrong",
     "fb": "$(x + 5)(x + 1) = x^2 + 6x + 5$.",
     "ok": false,
     "y": "Did not expand to test the middle term."
    },
    {
     "t": "It cannot be factored with whole numbers",
     "fb": "The only pairs with product $5$ add to $6$ or $-6$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Look for two whole numbers with product $5$ and sum $7$."
    },
    {
     "w": "$1 \\times 5 = 5$ and $-1 \\times (-5) = 5$",
     "r": "List all the whole-number pairs."
    },
    {
     "w": "$1 + 5 = 6$ and $-1 - 5 = -6$",
     "r": "Compare each sum with $7$.",
     "rules": [
      [
       "Prime trinomial",
       "$x^2 + bx + c$ factors with integers only if two integers have product $c$ and sum $b$",
       "neither pair has the sum $7$"
      ]
     ],
     "y": "Expanding $(x + p)(x + q)$ always gives the product $pq$ and the sum $p + q$."
    },
    {
     "k": "Expanding $(x + 5)(x + 1)$ gives $x^2 + 6x + 5$, not $x^2 + 7x + 5$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-m7",
   "type": "mcq",
   "kind": "Leading coefficient",
   "stem": "$2x^2 + 7x + 3$ factors as",
   "opts": [
    {
     "t": "$(2x + 3)(x + 1)$",
     "fb": "The middle term is $5x$.",
     "ok": false,
     "y": "Swapped the constants, giving a middle term of $5x$."
    },
    {
     "t": "$2(x + 1)(x + 3)$",
     "fb": "That has $2x^2 + 8x + 6$.",
     "ok": false,
     "y": "Took out a $2$ that does not divide every term."
    },
    {
     "t": "$(x + 7)(2x + 3)$",
     "fb": "The constant would be $21$.",
     "ok": false,
     "y": "Used the middle coefficient as a number in a bracket."
    },
    {
     "t": "$(2x + 1)(x + 3)$",
     "fb": "The middle term is $6x + x = 7x$.",
     "ok": true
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
    7
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which trinomial is a perfect square?",
   "opts": [
    {
     "t": "$x^2 - 18x + 81$",
     "fb": "$81 = 9^2$ and $2 \\times 9 = 18$.",
     "ok": true
    },
    {
     "t": "$x^2 + 9x + 81$",
     "fb": "The middle term should be $18x$.",
     "ok": false,
     "y": "Used a middle term that is half of what the pattern needs."
    },
    {
     "t": "$x^2 - 9x + 18$",
     "fb": "This is $(x - 3)(x - 6)$.",
     "ok": false,
     "y": "Confused a factorable trinomial with a perfect square."
    },
    {
     "t": "$x^2 + 18x - 81$",
     "fb": "The last term must be positive.",
     "ok": false,
     "y": "Allowed a negative last term, which cannot be a square."
    }
   ],
   "sol": [
    {
     "p": "Test each choice for square ends and a doubled middle term."
    },
    {
     "f": "[[area x −9 | x −9 | x² −9x ; −9x 81]]",
     "c": ""
    },
    {
     "w": "$81 = 9^2$ and $2(x)(9) = 18x$",
     "r": "Check the last term and the middle term."
    },
    {
     "w": "$(x - 9)^2$",
     "r": "Use a minus sign, as in the middle term.",
     "rules": [
      [
       "Square of a binomial",
       "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
       "$a = x$ and $b = 9$"
      ]
     ],
     "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
    },
    {
     "k": "The square should be zero at $x = 9$, and $81 - 162 + 81$ is."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-m9",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which method fits $x^3 - x^2 + 7x - 7$ best?",
   "opts": [
    {
     "t": "Perfect square trinomial",
     "fb": "That has three terms.",
     "ok": false,
     "y": "Chose a pattern that needs exactly three terms."
    },
    {
     "t": "Taking out a GCF",
     "fb": "The four terms have no common factor.",
     "ok": false,
     "y": "Expected a factor in every term, but $-7$ has no $x$."
    },
    {
     "t": "Grouping",
     "fb": "Four terms with $x^2(x - 1) + 7(x - 1)$.",
     "ok": true
    },
    {
     "t": "Difference of squares",
     "fb": "That has two terms.",
     "ok": false,
     "y": "Chose a pattern that needs exactly two terms."
    }
   ],
   "sol": [
    {
     "p": "Count the terms and see what, if anything, all of them share."
    },
    {
     "w": "$(x^3 - x^2) + (7x - 7)$",
     "r": "Try pairs, since no factor is common to all four."
    },
    {
     "w": "$x^2(x - 1) + 7(x - 1) = (x - 1)(x^2 + 7)$",
     "r": "Notice that the brackets match.",
     "rules": [
      [
       "Factoring by grouping",
       "$ax + ay + bx + by = (a + b)(x + y)$",
       ""
      ]
     ],
     "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
    },
    {
     "k": "At $x = 1$ every form gives $0$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-m10",
   "type": "mcq",
   "kind": "First step",
   "stem": "What should you do first to factor $2x^3 - 18x$?",
   "opts": [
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
    },
    {
     "t": "Use the difference of squares on $2x^3$ and $18x$",
     "fb": "Neither term is a square yet.",
     "ok": false,
     "y": "Applied a pattern to terms that are not yet squares."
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
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-m11",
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
     "t": "$x = 0$ or $x = -2$",
     "fb": "The right side is not $0$.",
     "ok": false,
     "y": "Set each side's factor to zero, although the right side is not $0$."
    },
    {
     "t": "$x = -6$ or $x = 2$",
     "fb": "The signs are reversed.",
     "ok": false,
     "y": "Gave factors with the signs swapped."
    },
    {
     "t": "$x = 6$",
     "fb": "Dividing by $x + 2$ loses a solution.",
     "ok": false,
     "y": "Divided by $x + 2$ and lost the second solution."
    }
   ],
   "sol": [
    {
     "p": "Both sides share $x + 2$. Move everything to one side instead of dividing by it."
    },
    {
     "f": "[[plot -4 8 -10 65 | fn x(x+2) | dash 6,12 | pt 6,48 nw (6, 48) | pt -2,0 s (−2, 0)]]",
     "c": "The graphs y = x(x + 2) and y = 6(x + 2) meet at two points."
    },
    {
     "w": "$x(x + 2) - 6(x + 2) = 0$",
     "r": "Subtract $6(x + 2)$ from both sides."
    },
    {
     "w": "$(x + 2)(x - 6) = 0$",
     "r": "Take out the common bracket.",
     "rules": [
      [
       "Factoring by grouping",
       "$ax + ay + bx + by = (a + b)(x + y)$",
       ""
      ]
     ],
     "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
    },
    {
     "w": "$x = -2$ or $x = 6$",
     "r": "Set each factor equal to $0$.",
     "rules": [
      [
       "Zero product property",
       "if $pq = 0$, then $p = 0$ or $q = 0$",
       "$p = x + 2$ and $q = x - 6$"
      ]
     ],
     "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
    },
    {
     "k": "At $6$ both sides are $48$, and at $-2$ both sides are $0$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Sort and name",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $3x^2 - x^5 + 8 - 6x$ in standard form. State the degree and the leading coefficient.",
     "sol": [
      {
       "p": "Order the exponents from high to low, then read the first term."
      },
      {
       "w": "$-x^5 + 3x^2 - 6x + 8$",
       "r": "Order the terms by exponent.",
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
       "w": "Degree $5$",
       "r": "Read the greatest exponent.",
       "m": "A1",
       "rules": [
        [
         "Degree of a polynomial",
         "the degree of a term is the sum of the exponents of its variables; a polynomial takes the greatest one",
         ""
        ]
       ],
       "y": "The highest degree term grows fastest, so it sets the size of the whole expression."
      },
      {
       "w": "Leading coefficient $-1$",
       "r": "Note that $-x^5 = -1 \\cdot x^5$.",
       "m": "A1",
       "rules": [
        [
         "Leading coefficient",
         "in standard form, the number in front of the first term, with its sign",
         "the first term is $-x^5$"
        ]
       ],
       "y": "The first term is the one with the greatest degree, however the terms were first written."
      },
      {
       "k": "Reordering kept every term: both orders give $4$ when $x = 1$."
      }
     ],
     "ans": "$-x^5 + 3x^2 - 6x + 8$; degree $5$; leading coefficient $-1$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Add, then subtract",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $(5x^2 - 2x + 1) + (x^2 + 6) - (3x^2 - 7x + 4)$.",
     "sol": [
      {
       "p": "Remove the brackets, changing signs only after the minus, then collect by power."
      },
      {
       "w": "$5x^2 - 2x + 1 + x^2 + 6 - 3x^2 + 7x - 4$",
       "r": "Change every sign in the last bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "with $-1$ times the last bracket"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$(5 + 1 - 3)x^2 + (-2 + 7)x + (1 + 6 - 4)$",
       "r": "Group the like terms.",
       "m": "M1"
      },
      {
       "w": "$3x^2 + 5x + 3$",
       "r": "Combine each group.",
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
       "k": "At $x = 1$ the three brackets combine to $11$, matching $3 + 5 + 3$."
      }
     ],
     "ans": "$3x^2 + 5x + 3$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Multiply out",
   "stem": "Expand and simplify.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$(2x + 9)(4x - 1)$",
     "sol": [
      {
       "p": "Multiply each term of the first binomial by each term of the second."
      },
      {
       "f": "[[area 4x −1 | 2x 9 | 8x² −2x ; 36x −9]]",
       "c": ""
      },
      {
       "w": "$8x^2 - 2x + 36x - 9$",
       "r": "Write all four products.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "with $2x$, then with $9$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$8x^2 + 34x - 9$",
       "r": "Combine the middle terms.",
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
       "k": "The factors give $11 \\times 3$ at $x = 1$, equal to $8 + 34 - 9$."
      }
     ],
     "ans": "$8x^2 + 34x - 9$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "$(x - 3)(x^2 - 2x + 5)$",
     "sol": [
      {
       "p": "Each term of $x - 3$ multiplies all of the trinomial."
      },
      {
       "f": "[[area x² −2x 5 | x −3 | x³ −2x² 5x ; −3x² 6x −15]]",
       "c": ""
      },
      {
       "w": "$x^3 - 2x^2 + 5x$",
       "r": "Multiply the trinomial by $x$.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "with $x$ outside"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$-3x^2 + 6x - 15$",
       "r": "Multiply the trinomial by $-3$.",
       "m": "M1"
      },
      {
       "w": "$x^3 - 5x^2 + 11x - 15$",
       "r": "Combine like terms.",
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
       "k": "For $x = 1$ the product is $-2$ times $4$, which the cubic also gives."
      }
     ],
     "ans": "$x^3 - 5x^2 + 11x - 15$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Patterns",
   "stem": "Expand.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$(3x - 8)^2$",
     "sol": [
      {
       "p": "A squared difference: square each end and double the product, keeping the minus."
      },
      {
       "f": "[[area 3x −8 | 3x −8 | 9x² −24x ; −24x 64]]",
       "c": ""
      },
      {
       "w": "$(3x)^2 - 2(3x)(8) + 8^2$",
       "r": "Put $3x$ and $8$ into the pattern.",
       "m": "M1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 3x$ and $b = 8$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$9x^2 - 48x + 64$",
       "r": "Work out each term.",
       "m": "A1"
      },
      {
       "k": "At $x = 3$ the bracket equals $1$, and so does $81 - 144 + 64$."
      }
     ],
     "ans": "$9x^2 - 48x + 64$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$(10 - 3y)(10 + 3y)$",
     "sol": [
      {
       "p": "The two brackets differ only in the sign, so the middle terms cancel."
      },
      {
       "w": "$10^2 - (3y)^2$",
       "r": "Square each term and subtract.",
       "m": "M1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 10$ and $b = 3y$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$100 - 9y^2$",
       "r": "Square $3$ as well as $y$.",
       "m": "A1"
      },
      {
       "k": "With $y = 2$ the brackets are $4$ and $16$, matching $100 - 36$."
      }
     ],
     "ans": "$100 - 9y^2$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-f5",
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
    5
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Trinomials",
   "stem": "Factor.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$x^2 + 4x - 32$",
     "sol": [
      {
       "p": "The constant is negative, so one number is positive and one negative."
      },
      {
       "f": "[[area x 8 | x −4 | x² 8x ; −4x −32]]",
       "c": "The middle boxes add to $4x$."
      },
      {
       "w": "$8 \\times (-4) = -32$ and $8 + (-4) = 4$",
       "r": "Find two numbers with product $-32$ and sum $4$.",
       "m": "M1"
      },
      {
       "w": "$(x + 8)(x - 4)$",
       "r": "Put one number in each bracket.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 8$ and $q = -4$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "The second factor predicts a zero at $4$, and $16 + 16 - 32$ is zero."
      }
     ],
     "ans": "$(x + 8)(x - 4)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "$-x^2 + 9x - 14$",
     "sol": [
      {
       "p": "A negative leading term is awkward, so take out $-1$ first."
      },
      {
       "w": "$-(x^2 - 9x + 14)$",
       "r": "Take out $-1$, changing every sign.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "read backwards, with $-1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$-2 \\times (-7) = 14$ and $-2 + (-7) = -9$",
       "r": "Find the two numbers for the bracket.",
       "m": "M1"
      },
      {
       "w": "$-(x - 2)(x - 7)$",
       "r": "Keep the minus sign in front.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -2$ and $q = -7$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "Keeping the minus sign matters: at $x = 2$ the original $-4 + 18 - 14$ is zero."
      }
     ],
     "ans": "$-(x - 2)(x - 7)$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Leading coefficient",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Factor $5x^2 - 13x - 6$.",
     "sol": [
      {
       "p": "A leading coefficient of $5$ calls for numbers with product $ac$ and sum $b$."
      },
      {
       "w": "$5 \\times (-6) = -30$; $\\; -15 \\times 2 = -30$ and $-15 + 2 = -13$",
       "r": "Find two numbers with product $ac$ and sum $b$.",
       "m": "M1",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$a = 5$, $b = -13$, $c = -6$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "w": "$5x^2 - 15x + 2x - 6 = 5x(x - 3) + 2(x - 3)$",
       "r": "Split the middle term and factor each pair.",
       "m": "M1",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         ""
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "w": "$(5x + 2)(x - 3)$",
       "r": "Take out the common bracket.",
       "m": "A1"
      },
      {
       "f": "[[area 5x 2 | x −3 | 5x² 2x ; −15x −6]]",
       "c": ""
      },
      {
       "k": "A root from $x - 3$: substituting gives $45 - 39 - 6$, which is zero."
      }
     ],
     "ans": "$(5x + 2)(x - 3)$"
    }
   ],
   "marks": 3,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Squares",
   "stem": "Factor completely.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$64 - 25x^2$",
     "sol": [
      {
       "p": "Two squares with a minus sign, here with the number first."
      },
      {
       "w": "$8^2 - (5x)^2$",
       "r": "Write both terms as squares.",
       "m": "M1"
      },
      {
       "w": "$(8 + 5x)(8 - 5x)$",
       "r": "Factor the difference.",
       "m": "A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 8$ and $b = 5x$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "Numbers agree for $x = 1$: $13 \\times 3$ and $64 - 25$."
      }
     ],
     "ans": "$(8 + 5x)(8 - 5x)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$16x^2 + 24x + 9$",
     "sol": [
      {
       "p": "Square ends again, so check whether the middle is twice the product."
      },
      {
       "w": "$(4x)^2$, $\\; 3^2$ and $2(4x)(3) = 24x$",
       "r": "Match all three terms with the pattern.",
       "m": "M1"
      },
      {
       "f": "[[area 4x 3 | 4x 3 | 16x² 12x ; 12x 9]]",
       "c": "Both sides are the same, so this is a square."
      },
      {
       "w": "$(4x + 3)^2$",
       "r": "Write it as one square.",
       "m": "A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 4x$ and $b = 3$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "k": "Seven squared at $x = 1$ equals $16 + 24 + 9$."
      }
     ],
     "ans": "$(4x + 3)^2$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Four terms",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Factor $4x^3 + 8x^2 - 3x - 6$.",
     "sol": [
      {
       "p": "Pair the terms so that each pair has a common factor."
      },
      {
       "w": "$(4x^3 + 8x^2) + (-3x - 6)$",
       "r": "Put the terms in pairs.",
       "m": "M1"
      },
      {
       "f": "[[area x 2 | 4x² −3 | 4x³ 8x² ; −3x −6]]",
       "c": "Each pair is one row."
      },
      {
       "w": "$4x^2(x + 2) - 3(x + 2)$",
       "r": "Take out $4x^2$, then $-3$.",
       "m": "M1"
      },
      {
       "w": "$(x + 2)(4x^2 - 3)$",
       "r": "Take out the common bracket.",
       "m": "A1",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         ""
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "k": "The common bracket is zero at $-2$, and the four terms then cancel to zero."
      }
     ],
     "ans": "$(x + 2)(4x^2 - 3)$"
    }
   ],
   "marks": 3,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "All the way",
   "stem": "Factor completely.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$6x^3 - 6x^2 - 72x$",
     "sol": [
      {
       "p": "Remove $6x$ first, then factor a simple trinomial."
      },
      {
       "w": "$6x(x^2 - x - 12)$",
       "r": "Take out $6x$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$6x$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$-4 \\times 3 = -12$ and $-4 + 3 = -1$",
       "r": "Find the two numbers.",
       "m": "M1"
      },
      {
       "w": "$6x(x - 4)(x + 3)$",
       "r": "Write all the factors.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -4$ and $q = 3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "Since $x - 4$ is a factor, $x = 4$ turns the original into $384 - 96 - 288 = 0$."
      }
     ],
     "ans": "$6x(x - 4)(x + 3)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "$16x^4 - 1$",
     "sol": [
      {
       "p": "Both terms are squares, and one new factor may split again."
      },
      {
       "w": "$(4x^2)^2 - 1^2 = (4x^2 + 1)(4x^2 - 1)$",
       "r": "Factor as a difference of squares.",
       "m": "M1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 4x^2$ and $b = 1$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$4x^2 - 1 = (2x + 1)(2x - 1)$",
       "r": "Factor this bracket too.",
       "m": "M1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 2x$ and $b = 1$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$(4x^2 + 1)(2x + 1)(2x - 1)$",
       "r": "Note that $4x^2 + 1$ does not factor.",
       "m": "A1"
      },
      {
       "k": "The three factors at $x = 1$ multiply to $15$, one less than $16$."
      }
     ],
     "ans": "$(4x^2 + 1)(2x + 1)(2x - 1)$"
    }
   ],
   "marks": 6,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-f11",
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
       "p": "The equation is not yet equal to $0$, so move $27$ across."
      },
      {
       "w": "$x^2 + 6x - 27 = 0$, so $(x + 9)(x - 3) = 0$",
       "r": "Make one side $0$, using $9 \\times (-3) = -27$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 9$ and $q = -3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = -9$ or $x = 3$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x + 9$ and $q = x - 3$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -11 5 -40 12 | fn x^2+6x-27 | pt -9,0 ne (−9, 0) | pt 3,0 nw (3, 0)]]",
       "c": ""
      },
      {
       "k": "Substituting into $x^2 + 6x$ gives $27$ both times: $9 + 18$, and $81 - 54$."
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
       "p": "The leading coefficient is $4$, so split the middle term into two parts."
      },
      {
       "w": "$4x^2 - 2x - 10x + 5 = 2x(2x - 1) - 5(2x - 1)$",
       "r": "Split $-12x$ using $-2$ and $-10$.",
       "m": "M1",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$a = 4$, $b = -12$ and $c = 5$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "w": "$(2x - 5)(2x - 1) = 0$",
       "r": "Take out the common bracket.",
       "m": "A1",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         ""
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "w": "$x = \\dfrac{5}{2}$ or $x = \\dfrac{1}{2}$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = 2x - 5$ and $q = 2x - 1$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "The two solutions add to $3$, which is $\\tfrac{12}{4}$."
      }
     ],
     "ans": "$x = \\dfrac{5}{2}$ or $x = \\dfrac{1}{2}$"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "A folded box",
   "stem": "A sheet of card is $(4x + 10)$ cm by $(3x + 8)$ cm. A square with sides of $x$ cm is cut from each corner, and the sides are folded up to make an open box.\n\n[[geo auto 290 210 | poly 2,0 10,0 10,2 12,2 12,7.5 10,7.5 10,9.5 2,9.5 2,7.5 0,7.5 0,2 2,2 | dash 2,2 10,2 | dash 10,2 10,7.5 | dash 10,7.5 2,7.5 | dash 2,7.5 2,2 | dash 0,0 2,0 | dash 0,0 0,2 | dash 10,9.5 12,9.5 | dash 12,9.5 12,7.5 | dash 10,0 12,0 | dash 12,0 12,2 | dash 0,9.5 2,9.5 | dash 0,9.5 0,7.5 | side 12,-1.14 0,-1.14 4x + 10 | dim 0,-1.14 12,-1.14 | side 12.96,9.5 12.96,0 3x + 8 | dim 12.96,0 12.96,9.5 | side 0,7.5 0,9.5 x]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find expressions for the length and the width of the base.",
     "sol": [
      {
       "p": "Every side of the sheet loses a square at both ends."
      },
      {
       "f": "[[solid box 7 5 2 | w 2x + 10 | d x + 8 | h x]]",
       "c": "After folding, each side of the sheet is shorter by two corner squares."
      },
      {
       "w": "Length: $4x + 10 - 2x = 2x + 10$",
       "r": "Remove $x$ cm from both ends.",
       "m": "A1"
      },
      {
       "w": "Width: $3x + 8 - 2x = x + 8$",
       "r": "Do the same with the other side.",
       "m": "A1"
      },
      {
       "k": "At $x = 1$ the sheet is $14$ by $11$ and the base $12$ by $9$."
      }
     ],
     "ans": "$2x + 10$ and $x + 8$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Show that the volume is $V = 2x^3 + 26x^2 + 80x$.",
     "sol": [
      {
       "p": "Volume is height times length times width, and the folded corners give the height."
      },
      {
       "w": "$V = x(2x + 10)(x + 8)$",
       "r": "Use $x$ as the height of the box.",
       "m": "M1",
       "rules": [
        [
         "Box volume",
         "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
         "length $2x + 10$, width $x + 8$, height $x$"
        ]
       ],
       "y": "One layer of unit cubes covers the base, and the height counts the layers."
      },
      {
       "w": "$V = x(2x^2 + 16x + 10x + 80)$",
       "r": "Expand the two brackets.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "with $2x$, then with $10$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$V = 2x^3 + 26x^2 + 80x$",
       "r": "Combine like terms, then multiply by $x$.",
       "m": "A1"
      },
      {
       "k": "A box made with $x = 1$ measures $1$ by $12$ by $9$, holding $108$, as the formula predicts."
      }
     ],
     "ans": "$V = 2x^3 + 26x^2 + 80x$ (AG)"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the area of the card that is left after the squares are cut out.",
     "sol": [
      {
       "p": "The card left is the whole sheet minus the four corner squares."
      },
      {
       "w": "$(4x + 10)(3x + 8) - 4x^2 = 12x^2 + 32x + 30x + 80 - 4x^2$",
       "r": "Subtract four squares from the area of the sheet.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = 4x + 10$ and $w = 3x + 8$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$8x^2 + 62x + 80$ cm$^2$",
       "r": "Combine like terms.",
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
       "k": "A numerical case, $x = 1$: the sheet minus four unit squares is $150$, matching the answer."
      }
     ],
     "ans": "$8x^2 + 62x + 80$ cm$^2$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Factor this area.",
     "sol": [
      {
       "p": "Take out the common factor, then test whether the bracket can split."
      },
      {
       "w": "$2(4x^2 + 31x + 40)$",
       "r": "Take out $2$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$2$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$2(4x^2 + 31x + 40)$ is complete: no two whole numbers have product $160$ and sum $31$",
       "r": "Note that $5, 32$ and $8, 20$ have sums $37$ and $28$, so the bracket does not factor.",
       "m": "R1",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "a pair with product $4 \\times 40$ and sum $31$ is needed"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "k": "The other pairs for $160$ add to $161$, $82$, $44$ and $26$, none of them $31$."
      }
     ],
     "ans": "$2(4x^2 + 31x + 40)$"
    }
   ],
   "marks": 9,
   "pages": [
    2,
    3,
    5
   ],
   "calc": false
  },
  {
   "id": "c3-a-s-f13",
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
    11
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "c3-b-s-m1",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which polynomial is a trinomial of degree $4$?",
   "opts": [
    {
     "t": "$x^4 + 3x^4 - 2x$",
     "fb": "Combine like terms first.",
     "ok": false,
     "y": "This is $4x^4 - 2x$, which has only two terms."
    },
    {
     "t": "$x^4 - 6$",
     "fb": "Count the terms.",
     "ok": false,
     "y": "The degree is right, but two terms make a binomial."
    },
    {
     "t": "$5x - 2x^4 + 1$",
     "fb": "It has three terms, and the greatest exponent is $4$.",
     "ok": true
    },
    {
     "t": "$4x^2 + x - 1$",
     "fb": "Look at the exponents, not at the coefficients.",
     "ok": false,
     "y": "Took the coefficient $4$ for the degree. The degree here is $2$."
    }
   ],
   "sol": [
    {
     "p": "There are two things to test: the number of terms and the greatest exponent. Combine like terms before you count."
    },
    {
     "w": "$5x - 2x^4 + 1 = -2x^4 + 5x + 1$",
     "r": "Put the terms in order from the greatest power.",
     "rules": [
      [
       "Standard form",
       "terms in order from the greatest power to the least",
       "the powers are $4$, $1$ and $0$"
      ]
     ],
     "y": "Adding in a different order does not change the value, and this order puts the leading term first."
    },
    {
     "w": "Three terms, greatest exponent $4$",
     "r": "Count the terms and read the first exponent.",
     "rules": [
      [
       "Names by number of terms",
       "one term: monomial; two: binomial; three: trinomial",
       "three terms"
      ],
      [
       "Degree of a polynomial",
       "the degree of a term is the sum of the exponents of its variables; a polynomial takes the greatest one",
       "the degree of $-2x^4$ is $4$"
      ]
     ],
     "y": "Terms are the parts that are added or subtracted, so like terms must be combined before counting.\nThe highest degree term grows fastest, so it sets the size of the whole expression."
    },
    {
     "k": "None of its three terms are like terms, so it cannot become shorter."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What must you subtract from $5x^2 + x$ to get $2x^2 + 4x$?",
   "opts": [
    {
     "t": "$-3x^2 + 3x$",
     "fb": "This is what you would add.",
     "ok": false,
     "y": "Took the start away from the result, which has every sign the wrong way round."
    },
    {
     "t": "$7x^2 + 5x$",
     "fb": "Subtract it and see what is left.",
     "ok": false,
     "y": "Added the two polynomials."
    },
    {
     "t": "$3x^2 - 3x$",
     "fb": "$(5x^2 + x) - (3x^2 - 3x) = 2x^2 + 4x$.",
     "ok": true
    },
    {
     "t": "$3x^2 + 3x$",
     "fb": "Subtract it and look at the $x$-term.",
     "ok": false,
     "y": "Got the size of the $x$-term right but lost its sign: $x - 4x = -3x$."
    }
   ],
   "sol": [
    {
     "p": "The missing polynomial is the difference between where you start and where you end."
    },
    {
     "w": "$(5x^2 + x) - (2x^2 + 4x)$",
     "r": "Take the result away from the start."
    },
    {
     "w": "$= 5x^2 + x - 2x^2 - 4x$",
     "r": "Change the sign of every term in the second bracket.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$-1$ multiplies $2x^2 + 4x$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "w": "$= 3x^2 - 3x$",
     "r": "Combine the $x^2$-terms and the $x$-terms.",
     "rules": [
      [
       "Like terms",
       "$px^n + qx^n = (p + q)x^n$",
       "$5 - 2 = 3$ and $1 - 4 = -3$"
      ]
     ],
     "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
    },
    {
     "k": "With $x = 1$ the start is $6$ and the result is $6$, so the missing part must be $0$, and $3 - 3 = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The coefficient of $x$ in the product $(x + 5)(2x + k)$ is $3$. What is $k$?",
   "opts": [
    {
     "t": "$-2$",
     "fb": "The $5$ is multiplied by $2x$, not by $x$.",
     "ok": false,
     "y": "Used $k + 5 = 3$ and missed the coefficient $2$."
    },
    {
     "t": "$-7$",
     "fb": "$k + 10 = 3$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{3}{5}$",
     "fb": "That comes from the constant term.",
     "ok": false,
     "y": "Put $5k = 3$, but $5k$ is the term without $x$."
    },
    {
     "t": "$13$",
     "fb": "Be careful when you move the $10$.",
     "ok": false,
     "y": "Added $10$ to $3$ instead of subtracting it."
    }
   ],
   "sol": [
    {
     "p": "Two of the four products contain $x$ to the first power. Only those matter."
    },
    {
     "f": "[[area 2x k | x 5 | 2x² kx ; 10x 5k]]",
     "c": "The middle boxes hold the terms in $x$."
    },
    {
     "w": "$x \\cdot k + 5 \\cdot 2x = (k + 10)x$",
     "r": "Collect the two products that give an $x$-term.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "each term of $x + 5$ multiplies each term of $2x + k$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "w": "$k + 10 = 3$, so $k = -7$",
     "r": "Set the coefficient equal to $3$ and subtract $10$."
    },
    {
     "k": "Expand the answer. The middle terms are $-7x$ and $10x$, which add to $3x$, and the last term is $-35$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which expression equals $(7 + 2x)(7 - 2x)$?",
   "opts": [
    {
     "t": "$49 - 28x + 4x^2$",
     "fb": "The signs in the two brackets are different.",
     "ok": false,
     "y": "Used the pattern for $(7 - 2x)^2$, where the middle terms do not cancel."
    },
    {
     "t": "$4x^2 - 49$",
     "fb": "Which term comes first in both brackets?",
     "ok": false,
     "y": "Swapped the two squares, which changes every sign."
    },
    {
     "t": "$49 - 4x^2$",
     "fb": "The first square minus the second square.",
     "ok": true
    },
    {
     "t": "$49 - 2x^2$",
     "fb": "Square the whole of $2x$.",
     "ok": false,
     "y": "Squared only the $x$. The $2$ is part of the term, so it is squared too."
    }
   ],
   "sol": [
    {
     "p": "The brackets hold the same two terms, once with plus and once with minus."
    },
    {
     "f": "[[area 7 −2x | 7 2x | 49 −14x ; 14x −4x²]]",
     "c": "The two middle boxes cancel."
    },
    {
     "w": "$(7 + 2x)(7 - 2x) = 7^2 - (2x)^2$",
     "r": "Subtract the square of the second term from the square of the first.",
     "rules": [
      [
       "Difference of squares",
       "$(a + b)(a - b) = a^2 - b^2$",
       "$a = 7$, $b = 2x$"
      ]
     ],
     "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
    },
    {
     "w": "$= 49 - 4x^2$",
     "r": "Square $7$, $2$ and $x$.",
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
     "k": "With $x = 1$ the product is $9 \\times 5 = 45$, and $49 - 4 = 45$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which two terms have the greatest common factor $6xy^2$?",
   "opts": [
    {
     "t": "$12xy^2$ and $24xy^3$",
     "fb": "Find the greatest number that divides both.",
     "ok": false,
     "y": "Both numbers divide by $12$, so the factor $6$ is not the greatest."
    },
    {
     "t": "$6x^2y^2$ and $18x^2y^3$",
     "fb": "Look at the power of $x$ in each.",
     "ok": false,
     "y": "Both terms contain $x^2$, so the greatest common factor has $x^2$."
    },
    {
     "t": "$12x^2y$ and $18xy^2$",
     "fb": "Look at the power of $y$ in each.",
     "ok": false,
     "y": "The first term has only one $y$, so $y^2$ does not divide it."
    },
    {
     "t": "$12xy^3$ and $18x^2y^2$",
     "fb": "The numbers share $6$, and the lowest powers are $x$ and $y^2$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Test the number and each letter separately. For a letter, the lower of the two powers counts."
    },
    {
     "w": "$12$ and $18$ share $6$",
     "r": "Find the greatest number that divides both coefficients."
    },
    {
     "w": "$x$ and $x^2$ share $x$; $y^3$ and $y^2$ share $y^2$",
     "r": "Take the lower power of each letter.",
     "rules": [
      [
       "Greatest common factor",
       "the greatest number, with the lowest power of each variable, that divides every term",
       "$6$, $x$ and $y^2$"
      ]
     ],
     "y": "A higher power would not fit into the term that has the lowest one."
    },
    {
     "k": "Taking out $6xy^2$ leaves $2y$ and $3x$, which share nothing more."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is the factored form of $x^2 - 7x + 12$?",
   "opts": [
    {
     "t": "$(x - 2)(x - 6)$",
     "fb": "This has product $12$ but sum $-8$.",
     "ok": false,
     "y": "Matched the product and not the sum."
    },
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
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "For which value of $c$ can $2x^2 + 7x + c$ be factored with whole numbers?",
   "opts": [
    {
     "t": "$3$",
     "fb": "$6$ and $1$ have product $6$ and sum $7$.",
     "ok": true
    },
    {
     "t": "$7$",
     "fb": "Look for two numbers with product $14$ and sum $7$.",
     "ok": false,
     "y": "The pairs for $14$ add to $15$ or $9$, never to $7$."
    },
    {
     "t": "$2$",
     "fb": "Look for two numbers with product $4$ and sum $7$.",
     "ok": false,
     "y": "The pairs for $4$ add to $5$ or $4$, never to $7$."
    },
    {
     "t": "$4$",
     "fb": "Look for two numbers with product $8$ and sum $7$.",
     "ok": false,
     "y": "The pairs for $8$ add to $9$ or $6$, never to $7$."
    }
   ],
   "sol": [
    {
     "p": "The middle number is fixed. For each $c$, ask if two whole numbers have the product $2c$ and the sum $7$."
    },
    {
     "w": "$c = 3$: product $2 \\times 3 = 6$, sum $7$, so use $6$ and $1$",
     "r": "Test the options until a pair works.",
     "rules": [
      [
       "Splitting the middle term",
       "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
       "$a = 2$, $b = 7$, $c = 3$"
      ]
     ],
     "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
    },
    {
     "f": "[[area x 3 | 2x 1 | 2x² 6x ; x 3]]",
     "c": "The middle boxes add to $7x$."
    },
    {
     "w": "$2x^2 + 6x + x + 3 = 2x(x + 3) + 1(x + 3)$",
     "r": "Split $7x$ and factor each pair."
    },
    {
     "w": "$= (2x + 1)(x + 3)$",
     "r": "Take out the common bracket.",
     "rules": [
      [
       "Factoring by grouping",
       "$ax + ay + bx + by = (a + b)(x + y)$",
       "the common bracket is $x + 3$"
      ]
     ],
     "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
    },
    {
     "k": "The outer and inner products are $6x$ and $x$, which add to $7x$, and $1 \\times 3 = 3$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The area of a square is $4x^2 - 20x + 25$. Which expression is the length of its side? Assume that $x > 3$.",
   "opts": [
    {
     "t": "$2x - 5$",
     "fb": "$(2x - 5)^2 = 4x^2 - 20x + 25$.",
     "ok": true
    },
    {
     "t": "$x - 5$",
     "fb": "Take the square root of $4x^2$.",
     "ok": false,
     "y": "Lost the $4$. Squaring this gives only $x^2$ at the front."
    },
    {
     "t": "$4x - 5$",
     "fb": "Take the square root of $4x^2$.",
     "ok": false,
     "y": "Kept the coefficient $4$, but $(4x)^2$ is $16x^2$."
    },
    {
     "t": "$2x + 5$",
     "fb": "Look at the sign of the middle term.",
     "ok": false,
     "y": "Squaring this gives $+20x$ in the middle."
    }
   ],
   "sol": [
    {
     "p": "The first and last terms are squares. If the middle term fits, the whole trinomial is one bracket squared."
    },
    {
     "w": "$4x^2 = (2x)^2$ and $25 = 5^2$",
     "r": "Write the first and last terms as squares."
    },
    {
     "f": "[[area 2x −5 | 2x −5 | 4x² −10x ; −10x 25]]",
     "c": "The two sides are the same."
    },
    {
     "w": "$2(2x)(5) = 20x$, so the area is $(2x - 5)^2$",
     "r": "Test the middle term, and copy its minus sign.",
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
     "k": "For $x = 4$ the area is $64 - 80 + 25 = 9$, and the side is $3$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which expression can be factored by grouping its terms in pairs, in the order they are written?",
   "opts": [
    {
     "t": "$x^3 + 3x^2 - 5x + 15$",
     "fb": "Factor the last two terms.",
     "ok": false,
     "y": "The pairs give $x + 3$ and $x - 3$, which are not the same bracket."
    },
    {
     "t": "$x^3 - 3x^2 - 5x - 15$",
     "fb": "Factor each pair.",
     "ok": false,
     "y": "The pairs give $x - 3$ and $x + 3$, so there is no common bracket."
    },
    {
     "t": "$x^3 + 3x^2 + 5x - 15$",
     "fb": "Factor the last two terms.",
     "ok": false,
     "y": "The pairs give $x + 3$ and $x - 3$, so there is no common bracket."
    },
    {
     "t": "$x^3 + 3x^2 - 5x - 15$",
     "fb": "$x^2(x + 3) - 5(x + 3)$ has a common bracket.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Factor the first pair and the last pair of each expression. Grouping works only when the two brackets match."
    },
    {
     "w": "$x^3 + 3x^2 = x^2(x + 3)$",
     "r": "Factor the first pair."
    },
    {
     "w": "$-5x - 15 = -5(x + 3)$",
     "r": "Factor the last pair, with the minus sign outside."
    },
    {
     "f": "[[area x² −5 | x 3 | x³ −5x ; 3x² −15]]",
     "c": ""
    },
    {
     "w": "$(x + 3)(x^2 - 5)$",
     "r": "Take out the bracket that both pairs share.",
     "rules": [
      [
       "Factoring by grouping",
       "$ax + ay + bx + by = (a + b)(x + y)$",
       "the common bracket is $x + 3$"
      ]
     ],
     "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
    },
    {
     "k": "At $x = -3$ the expression is $-27 + 27 + 15 - 15 = 0$, so $x + 3$ is a factor."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-m10",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which expression is factored completely?",
   "opts": [
    {
     "t": "$5(x + 2)(x - 2)$",
     "fb": "No factor can be split any more.",
     "ok": true
    },
    {
     "t": "$5x^2 - 20$",
     "fb": "This is not a product yet.",
     "ok": false,
     "y": "Did not start to factor."
    },
    {
     "t": "$5(x^2 - 4)$",
     "fb": "$x^2 - 4$ is a difference of squares.",
     "ok": false,
     "y": "Stopped after the common factor."
    },
    {
     "t": "$(5x + 10)(x - 2)$",
     "fb": "$5x + 10$ still has the common factor $5$.",
     "ok": false,
     "y": "Did not check each bracket for a common factor."
    }
   ],
   "sol": [
    {
     "p": "All four are the same expression. Look at every factor, and ask if it can be split again."
    },
    {
     "w": "$5x^2 - 20 = 5(x^2 - 4)$",
     "r": "Take out the common factor.",
     "rules": [
      [
       "Greatest common factor",
       "the greatest number, with the lowest power of each variable, that divides every term",
       "GCF $5$"
      ]
     ],
     "y": "A higher power would not fit into the term that has the lowest one."
    },
    {
     "w": "$5(x + 2)(x - 2)$",
     "r": "Split the difference of squares.",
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
     "k": "At $x = 3$ the expression $5x^2 - 20$ is $25$, and $5(5)(1) = 25$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-m11",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which equation has the solutions $x = 0$ and $x = \\dfrac{7}{2}$?",
   "opts": [
    {
     "t": "$2x^2 = 7$",
     "fb": "Is $x = 0$ a solution?",
     "ok": false,
     "y": "Without an $x$ on the right, $0$ is not a solution."
    },
    {
     "t": "$2x^2 = 7x$",
     "fb": "$x(2x - 7) = 0$.",
     "ok": true
    },
    {
     "t": "$7x^2 = 2x$",
     "fb": "Factor $7x^2 - 2x$.",
     "ok": false,
     "y": "The coefficients are swapped, so this has the solutions $0$ and $\\tfrac27$."
    },
    {
     "t": "$2x^2 + 7x = 0$",
     "fb": "Look at the sign inside the bracket.",
     "ok": false,
     "y": "This gives $2x + 7 = 0$, so the second solution is $-\\tfrac72$."
    }
   ],
   "sol": [
    {
     "p": "A solution makes the equation true. Test $0$ first, because it removes one option at once."
    },
    {
     "w": "$2x^2 - 7x = 0$, so $x(2x - 7) = 0$",
     "r": "Move everything to one side and take out $x$.",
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
     "f": "[[plot -2 6 -8 8 | grid | fn 2*x^2-7*x | pt 0,0 ne (0, 0) | pt 3.5,0 nw (7/2, 0)]]",
     "c": "The graph of $y = 2x^2 - 7x$ crosses the $x$-axis at the solutions."
    },
    {
     "w": "$x = 0$ or $2x - 7 = 0$, so $x = \\dfrac{7}{2}$",
     "r": "Set each factor equal to $0$.",
     "rules": [
      [
       "Zero product property",
       "if $pq = 0$, then $p = 0$ or $q = 0$",
       "$p = x$, $q = 2x - 7$"
      ]
     ],
     "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
    },
    {
     "k": "With $x = \\tfrac72$ each side is $\\tfrac{49}{2}$, and with $x = 0$ each side is $0$."
    },
    {
     "n": "Never divide both sides by $x$ here. That loses the solution $0$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Simplify before you name",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $5x^3 + 2x - 5x^3 + 7x^2 - 9$ and write it in standard form. State its degree and its name by number of terms.",
     "sol": [
      {
       "p": "Two of the terms are alike. They must be combined before the degree can be read."
      },
      {
       "w": "$5x^3 - 5x^3 = 0$",
       "r": "Combine the like terms in $x^3$. They cancel.",
       "m": "M1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$5 - 5 = 0$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$7x^2 + 2x - 9$",
       "r": "Write the terms that are left from the greatest power to the least.",
       "m": "A1",
       "rules": [
        [
         "Standard form",
         "terms in order from the greatest power to the least",
         "the powers are $2$, $1$ and $0$"
        ]
       ],
       "y": "Adding in a different order does not change the value, and this order puts the leading term first."
      },
      {
       "w": "Degree $2$, trinomial",
       "r": "Read the greatest exponent and count the terms.",
       "m": "A1",
       "rules": [
        [
         "Degree of a polynomial",
         "the degree of a term is the sum of the exponents of its variables; a polynomial takes the greatest one",
         "the greatest exponent is $2$"
        ],
        [
         "Names by number of terms",
         "one term: monomial; two: binomial; three: trinomial",
         "three terms"
        ]
       ],
       "y": "The highest degree term grows fastest, so it sets the size of the whole expression.\nTerms are the parts that are added or subtracted, so like terms must be combined before counting."
      },
      {
       "k": "With $x = 1$ the first form gives $5 + 2 - 5 + 7 - 9 = 0$, and $7 + 2 - 9 = 0$."
      },
      {
       "n": "Degree $3$ is wrong here, because no $x^3$ is left."
      }
     ],
     "ans": "$7x^2 + 2x - 9$; degree $2$; trinomial"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "The missing piece",
   "stem": "The points $A$, $B$, $C$ and $D$ are on a straight line in this order. $AB = 3x^2 - 2x$, $CD = x^2 + 6$ and the whole length is $AD = 8x^2 + 3x + 5$.\n\n[[geo auto 260 90 | seg 0,0 10,0 | pt 0,0 n A | pt 3.2,0 n B | pt 7.6,0 n C | pt 10,0 n D | dim 7.6,-1 3.2,-1 ?]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $BC$.",
     "sol": [
      {
       "p": "The middle piece is what is left when both outer pieces are taken from the whole."
      },
      {
       "w": "$BC = (8x^2 + 3x + 5) - (3x^2 - 2x) - (x^2 + 6)$",
       "r": "Subtract the two known pieces from $AD$.",
       "m": "M1"
      },
      {
       "w": "$= 8x^2 + 3x + 5 - 3x^2 + 2x - x^2 - 6$",
       "r": "Change every sign in the brackets that are subtracted.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-1$ multiplies each bracket"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$= 4x^2 + 5x - 1$",
       "r": "Combine the like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$8 - 3 - 1 = 4$, $3 + 2 = 5$ and $5 - 6 = -1$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "With $x = 1$ the pieces are $1$, $8$ and $7$, which add to $16$, and $AD = 8 + 3 + 5 = 16$."
      }
     ],
     "ans": "$4x^2 + 5x - 1$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Area and volume",
   "stem": "Expand and simplify each answer.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "A rectangle has sides $5x - 2$ and $3x + 7$. Find its area.",
     "sol": [
      {
       "p": "An area is a product of the two sides, and two brackets with two terms each give four products."
      },
      {
       "f": "[[area 5x −2 | 3x 7 | 15x² −6x ; 35x −14]]",
       "c": "Each box is one of the four products."
      },
      {
       "w": "$(5x - 2)(3x + 7) = 15x^2 + 35x - 6x - 14$",
       "r": "Multiply each term of the first bracket by each term of the second.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "the sides are $5x - 2$ and $3x + 7$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$= 15x^2 + 29x - 14$",
       "r": "Combine the like terms $35x$ and $-6x$.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$35 - 6 = 29$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "With $x = 1$ the sides are $3$ and $10$, and $15 + 29 - 14 = 30$."
      }
     ],
     "ans": "$15x^2 + 29x - 14$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "A box has a base with area $x^2 + 5x + 6$ and height $2x - 1$. Find its volume.",
     "sol": [
      {
       "p": "The volume is base area times height. The $2x$ and the $-1$ each multiply three terms."
      },
      {
       "w": "$V = (2x - 1)(x^2 + 5x + 6)$",
       "r": "Let $V$ be the volume. Multiply the height by the base area.",
       "m": "M1",
       "rules": [
        [
         "Box volume",
         "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
         "length times width is the base area, $x^2 + 5x + 6$"
        ]
       ],
       "y": "One layer of unit cubes covers the base, and the height counts the layers."
      },
      {
       "f": "[[area x² 5x 6 | 2x −1 | 2x³ 10x² 12x ; −x² −5x −6]]",
       "c": "Each box is one product."
      },
      {
       "w": "$= 2x^3 + 10x^2 + 12x - x^2 - 5x - 6$",
       "r": "Multiply out: six products in all.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2x$ and then $-1$ multiply the trinomial"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$= 2x^3 + 9x^2 + 7x - 6$",
       "r": "Combine the like terms.",
       "m": "A1"
      },
      {
       "k": "With $x = 1$ the base is $12$ and the height is $1$, and $2 + 9 + 7 - 6 = 12$."
      }
     ],
     "ans": "$2x^3 + 9x^2 + 7x - 6$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Use the patterns",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "For all $x$, $(4x + p)^2 = 16x^2 + qx + 9$, and $p$ is positive. Find $p$ and $q$.",
     "sol": [
      {
       "p": "The last term of a squared bracket is the square of its second term, so start there."
      },
      {
       "f": "[[area 4x p | 4x p | 16x² 4x·p ; 4x·p p²]]",
       "c": "The corner gives $p$. The two middle boxes give $q$."
      },
      {
       "w": "$p^2 = 9$, so $p = 3$",
       "r": "Compare the constant terms. Keep the positive root.",
       "m": "A1"
      },
      {
       "w": "$q = 2(4)(3) = 24$",
       "r": "Compare the middle terms.",
       "m": "A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 4x$, $b = 3$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "k": "A quick test with $x = 1$: seven squared is $49$, and the three terms $16$, $24$ and $9$ also add to $49$."
      }
     ],
     "ans": "$p = 3$, $q = 24$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $98$ as $100 - 2$, and use a pattern to find $98^2$ without a calculator.",
     "sol": [
      {
       "p": "$100$ is easy to square, so squaring the bracket $100 - 2$ avoids long multiplication."
      },
      {
       "w": "$(100 - 2)^2 = 100^2 - 2(100)(2) + 2^2$",
       "r": "Expand the squared bracket.",
       "m": "M1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 100$, $b = 2$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$= 10\\,000 - 400 + 4 = 9604$",
       "r": "Work out the three parts and combine them.",
       "m": "A1"
      },
      {
       "k": "The last digit agrees: $8 \\times 8 = 64$ ends in $4$."
      }
     ],
     "ans": "$9604$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Two kinds of common factor",
   "stem": "Factor each expression.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$15a^3b^2 - 10a^2b^3 + 5a^2b^2$",
     "sol": [
      {
       "p": "Three terms share a number and both letters. The last term is the whole common factor, so watch what it leaves behind."
      },
      {
       "w": "GCF $= 5a^2b^2$",
       "r": "Take the greatest number and the lowest power of each letter.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$5$, $a^2$ and $b^2$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$= 5a^2b^2(3a - 2b + 1)$",
       "r": "Divide each term by the GCF. The last one leaves $1$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "used backwards, to take out $5a^2b^2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "With $a = b = 1$ the terms add to $15 - 10 + 5 = 10$, and $5(3 - 2 + 1) = 10$."
      }
     ],
     "ans": "$5a^2b^2(3a - 2b + 1)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$2x(x + 6) + (x + 6)$",
     "sol": [
      {
       "p": "Do not expand. A whole bracket is repeated, so the bracket is the common factor."
      },
      {
       "w": "$2x(x + 6) + 1(x + 6)$",
       "r": "Write the hidden $1$ in front of the second bracket.",
       "m": "M1"
      },
      {
       "w": "$= (x + 6)(2x + 1)$",
       "r": "Take out the common bracket.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "used backwards, to take out $x + 6$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "Three lots of a bracket: at $x = 1$ there are $2 + 1$ sevens, which is $21$."
      }
     ],
     "ans": "$(x + 6)(2x + 1)$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Both directions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Factor $x^2 - 3x - 54$.",
     "sol": [
      {
       "p": "The last number is negative, so the two numbers have opposite signs."
      },
      {
       "f": "[[area x 6 | x −9 | x² 6x ; −9x −54]]",
       "c": "The middle boxes add to $-3x$."
      },
      {
       "w": "$-9 \\times 6 = -54$ and $-9 + 6 = -3$",
       "r": "Find two numbers with product $-54$ and sum $-3$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -9$, $q = 6$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$(x - 9)(x + 6)$",
       "r": "Write one bracket for each number.",
       "m": "A1"
      },
      {
       "k": "With $x = 9$ the trinomial is $81 - 27 - 54 = 0$, as the factor $x - 9$ says."
      }
     ],
     "ans": "$(x - 9)(x + 6)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "$x - 4$ is a factor of $x^2 + x + k$. Find the other factor and $k$.",
     "sol": [
      {
       "p": "One of the two numbers is known, $-4$. The sum gives the second one, and then the product gives $k$."
      },
      {
       "f": "[[area x q | x −4 | x² x·q ; −4x −4q]]",
       "c": "Let $q$ be the number in the other factor. The middle boxes add to $x$."
      },
      {
       "w": "$-4 + q = 1$",
       "r": "Let $q$ be the number in the other factor, $x + q$. The sum is the coefficient of $x$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -4$, and the sum is $1$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$q = 5$, so the other factor is $x + 5$",
       "r": "Add $4$ to both sides.",
       "m": "A1"
      },
      {
       "w": "$k = -4 \\times 5 = -20$",
       "r": "Multiply the two numbers to get the constant.",
       "m": "A1"
      },
      {
       "k": "$x = 4$ must give $0$: $16 + 4 - 20 = 0$."
      }
     ],
     "ans": "$x + 5$ and $k = -20$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Put it in order first",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Factor $4 - 11x - 3x^2$ completely.",
     "sol": [
      {
       "p": "The squared term is last and negative. Reorder the terms and take out $-1$, so that you can split the middle term as usual."
      },
      {
       "w": "$-(3x^2 + 11x - 4)$",
       "r": "Write the terms in standard form and take out $-1$.",
       "m": "M1",
       "rules": [
        [
         "Standard form",
         "terms in order from the greatest power to the least",
         "$-3x^2 - 11x + 4$"
        ]
       ],
       "y": "Adding in a different order does not change the value, and this order puts the leading term first."
      },
      {
       "f": "[[area x 4 | 3x −1 | 3x² 12x ; −x −4]]",
       "c": "Factor the bracket. Its middle boxes add to $11x$."
      },
      {
       "w": "$-(3x^2 + 12x - x - 4)$",
       "r": "Split $11x$ with $12$ and $-1$: product $-12$, sum $11$.",
       "m": "M1",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$a = 3$, $b = 11$, $c = -4$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "w": "$= -\\left[3x(x + 4) - 1(x + 4)\\right] = -(3x - 1)(x + 4)$",
       "r": "Factor each pair, then take out the common bracket.",
       "m": "A1",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "the common bracket is $x + 4$"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "k": "With $x = 1$ the expression is $4 - 11 - 3 = -10$, and $-(2)(5) = -10$."
      },
      {
       "n": "$(1 - 3x)(x + 4)$ is also correct."
      }
     ],
     "ans": "$-(3x - 1)(x + 4)$"
    }
   ],
   "marks": 3,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Difference of squares",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "A square with sides of $6$ cm is cut from a square with sides of $5y$ cm. Write the area that is left, and factor it.\n\n[[geo auto 170 170 | poly 0,0 15,0 15,15 0,15 | part 9,9 15,9 15,15 9,15 | side 15,0 0,0 5y | side 9,9 15,9 6]]",
     "sol": [
      {
       "p": "Each square has an area that is a perfect square, and one is taken from the other."
      },
      {
       "w": "$25y^2 - 36$",
       "r": "Subtract the area of the small square from the area of the large one.",
       "m": "M1",
       "rules": [
        [
         "Square",
         "$P = 4s$ and $A = s^2$",
         "$s = 5y$ and $s = 6$"
        ]
       ],
       "y": "A square has four equal sides, and its inside fills with $s$ rows of $s$ unit squares."
      },
      {
       "f": "[[geo auto 280 150 | poly 0,0 15,0 15,9 0,9 | part 15,0 21,0 21,9 15,9 | dim 15,0 0,0 5y | dim 21,0 15,0 6 | dim 21,9 21,0 5y − 6 | seg 7.5,-2.55 7.5,-2.55 | seg 18,-2.55 18,-2.55 | seg 23.55,4.5 23.55,4.5]]",
       "c": "Cut off the top strip and turn it. The area is now one rectangle."
      },
      {
       "w": "$= (5y + 6)(5y - 6)$",
       "r": "Factor with the pattern.",
       "m": "A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 5y$, $b = 6$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "For $y = 2$ the area is $100 - 36 = 64$, and $16 \\times 4 = 64$."
      }
     ],
     "ans": "$(5y + 6)(5y - 6)$ cm$^2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Use factoring to find $67^2 - 33^2$ without a calculator.",
     "sol": [
      {
       "p": "Squaring both numbers is slow. Their sum is a round number, which makes the factored form easy."
      },
      {
       "w": "$67^2 - 33^2 = (67 + 33)(67 - 33)$",
       "r": "Factor before you calculate.",
       "m": "M1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 67$, $b = 33$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$= 100 \\times 34 = 3400$",
       "r": "Work out the brackets and multiply.",
       "m": "A1"
      },
      {
       "k": "Estimate: $70^2 - 30^2 = 4900 - 900 = 4000$, which has the same size."
      }
     ],
     "ans": "$3400$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Two variables",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Factor $6xy - 9x + 4y - 6$.",
     "sol": [
      {
       "p": "Four terms with no factor common to all of them suggest pairs. Look for a pair that shares $x$."
      },
      {
       "w": "$(6xy - 9x) + (4y - 6)$",
       "r": "Group the first two terms and the last two.",
       "m": "M1"
      },
      {
       "f": "[[area 2y −3 | 3x 2 | 6xy −9x ; 4y −6]]",
       "c": "Each pair is one row."
      },
      {
       "w": "$= 3x(2y - 3) + 2(2y - 3)$",
       "r": "Take the GCF out of each pair.",
       "m": "A1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$3x$ for the first pair and $2$ for the second"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$= (2y - 3)(3x + 2)$",
       "r": "Take out the common bracket.",
       "m": "A1",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "the common bracket is $2y - 3$"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "k": "Choose $x = 1$ and $y = 2$. The four terms add to $5$, and the factors are $1$ and $5$."
      }
     ],
     "ans": "$(2y - 3)(3x + 2)$"
    }
   ],
   "marks": 3,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Keep going",
   "stem": "Factor completely.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$3x^3 + 30x^2 + 75x$",
     "sol": [
      {
       "p": "Take out the common factor, then check if the trinomial is a perfect square."
      },
      {
       "w": "$3x(x^2 + 10x + 25)$",
       "r": "Take out $3x$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "GCF $3x$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$x^2 + 10x + 25 = x^2 + 2(5)x + 5^2$",
       "r": "The middle term is twice $x$ times $5$.",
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
       "w": "$3x(x + 5)^2$",
       "r": "Write the square.",
       "m": "A1"
      },
      {
       "k": "At $x = 1$ the original is $3 + 30 + 75 = 108$, and $3(6)^2 = 108$."
      }
     ],
     "ans": "$3x(x + 5)^2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "$-2x^2 - 6x + 56$",
     "sol": [
      {
       "p": "Take out $-2$, so that the trinomial starts with $x^2$."
      },
      {
       "w": "$-2(x^2 + 3x - 28)$",
       "r": "Take out $-2$. Every sign in the bracket changes.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "GCF $-2$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$7 \\times (-4) = -28$ and $7 + (-4) = 3$",
       "r": "Find the two numbers.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $-28$, sum $3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$-2(x + 7)(x - 4)$",
       "r": "Write all the factors.",
       "m": "A1"
      },
      {
       "k": "$x = 4$ makes the last bracket $0$, and the original is $-32 - 24 + 56 = 0$ too."
      }
     ],
     "ans": "$-2(x + 7)(x - 4)$"
    }
   ],
   "marks": 6,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Build one, solve one",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "A quadratic equation has the solutions $x = -6$ and $x = 2$. Write it in the form $x^2 + bx + c = 0$.",
     "sol": [
      {
       "p": "Each solution comes from a factor that is $0$ there. Write the factors, then multiply them."
      },
      {
       "f": "[[plot -9 5 -18 10 | grid | fn (x+6)*(x-2) | pt -6,0 ne (−6, 0) | pt 2,0 nw (2, 0)]]",
       "c": "Each solution is an $x$-intercept and gives one factor."
      },
      {
       "w": "$(x + 6)(x - 2) = 0$",
       "r": "Write a factor for each solution, with the opposite sign.",
       "m": "M1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x + 6$, $q = x - 2$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x^2 + 4x - 12 = 0$",
       "r": "Multiply out and combine $-2x + 6x$.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "used backwards, with the numbers $6$ and $-2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "The left side is $4 + 8 - 12$ for $x = 2$ and $36 - 24 - 12$ for $x = -6$. Each is $0$."
      }
     ],
     "ans": "$x^2 + 4x - 12 = 0$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $(2x - 1)(x + 3) = 4$ by factoring.",
     "sol": [
      {
       "p": "The product is $4$, not $0$, so these brackets cannot be used yet. Make one side $0$ first."
      },
      {
       "w": "$2x^2 + 5x - 3 = 4$, so $2x^2 + 5x - 7 = 0$",
       "r": "Expand, then subtract $4$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$(2x + 7)(x - 1) = 0$",
       "r": "Factor, using $7$ and $-2$: product $-14$, sum $5$.",
       "m": "A1",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$a = 2$, $b = 5$, $c = -7$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "w": "$x = -\\dfrac{7}{2}$ or $x = 1$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$2x + 7 = 0$ or $x - 1 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "In the first equation: $(1)(4) = 4$, and $(-8)\\left(-\\tfrac12\\right) = 4$."
      }
     ],
     "ans": "$x = -\\dfrac{7}{2}$ or $x = 1$"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "A path around a garden",
   "stem": "A garden is $(2x + 6)$ m by $(x + 4)$ m. A path of width $x$ m goes all around the outside.\n\n[[geo auto 280 200 | poly 0,0 14,0 14,10 0,10 | part 2,2 12,2 12,8 2,8 | side 2,2 12,2 2x + 6 | side 12,2 12,8 x + 4 | name 1,5 x | name 7,9 x | name 7,5.6 garden]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find expressions for the length and the width of the whole rectangle, garden and path together.",
     "sol": [
      {
       "p": "The path is on both sides, so each measurement grows by $x$ twice."
      },
      {
       "f": "[[geo auto 290 210 | poly 0,0 14,0 14,10 0,10 | part 2,2 12,2 12,8 2,8 | name 7,5 garden | dim 2,0 0,0 x | dim 12,0 2,0 2x + 6 | dim 14,0 12,0 x | dim 14,2 14,0 x | dim 14,8 14,2 x + 4 | dim 14,10 14,8 x | seg 1,-1.943 1,-1.943 | seg 7,-1.943 7,-1.943 | seg 13,-1.943 13,-1.943 | seg 15.943,1 15.943,1 | seg 15.943,5 15.943,5 | seg 15.943,9 15.943,9]]",
       "c": "The path adds $x$ at both ends of each side."
      },
      {
       "w": "Length: $(2x + 6) + 2x = 4x + 6$",
       "r": "Add the width of the path at both ends.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$2x + 2x = 4x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "Width: $(x + 4) + 2x = 3x + 4$",
       "r": "Do the same for the other side.",
       "m": "A1"
      },
      {
       "k": "With $x = 1$ the garden is $8$ by $5$, and the whole rectangle is $10$ by $7$, which is $2$ more each way."
      }
     ],
     "ans": "$4x + 6$ and $3x + 4$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Show that the area of the path is $10x^2 + 20x$.",
     "sol": [
      {
       "p": "The path is the whole rectangle with the garden taken away, so two products are needed."
      },
      {
       "w": "Whole area: $(4x + 6)(3x + 4) = 12x^2 + 34x + 24$",
       "r": "Multiply the outer length and width.",
       "m": "A1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$4x + 6$ and $3x + 4$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "Garden: $(2x + 6)(x + 4) = 2x^2 + 14x + 24$",
       "r": "Multiply the length and width of the garden.",
       "m": "A1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$2x + 6$ and $x + 4$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$(12x^2 + 34x + 24) - (2x^2 + 14x + 24)$",
       "r": "Subtract the garden. Every sign in the second bracket changes.",
       "m": "M1"
      },
      {
       "w": "$= 10x^2 + 20x$",
       "r": "Combine the like terms.",
       "m": "AG",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$12 - 2 = 10$, $34 - 14 = 20$ and $24 - 24 = 0$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "With $x = 1$ the areas are $70$ and $40$, and $70 - 40 = 30 = 10 + 20$."
      }
     ],
     "ans": "$10x^2 + 20x$ (AG)"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Factor the area of the path, $10x^2 + 20x$.",
     "sol": [
      {
       "p": "Both terms have a number and an $x$ in common."
      },
      {
       "w": "GCF $= 10x$",
       "r": "Take the greatest number and the lowest power of $x$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$10$ and $x$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$10x(x + 2)$",
       "r": "Divide each term by $10x$.",
       "m": "A1"
      },
      {
       "k": "With $x = 1$ the product is $10 \\times 3 = 30$ m$^2$, the same as $10 + 20$."
      }
     ],
     "ans": "$10x(x + 2)$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "How much longer is the perimeter of the whole rectangle than the perimeter of the garden?",
     "sol": [
      {
       "p": "Write both perimeters as polynomials in $x$, then subtract them."
      },
      {
       "w": "$2(4x + 6 + 3x + 4) - 2(2x + 6 + x + 4) = (14x + 20) - (6x + 20)$",
       "r": "Find each perimeter from its length and width.",
       "m": "M1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$l = 4x + 6$, $w = 3x + 4$ outside, and $l = 2x + 6$, $w = x + 4$ inside"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "w": "$= 8x$ meters",
       "r": "Subtract. The numbers $20$ cancel.",
       "m": "A1"
      },
      {
       "k": "Each of the four sides is $2x$ longer, and $4 \\times 2x = 8x$."
      }
     ],
     "ans": "$8x$ m"
    }
   ],
   "marks": 9,
   "pages": [
    2,
    3,
    5
   ],
   "calc": false
  },
  {
   "id": "c3-b-s-f13",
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
    11
   ],
   "calc": false
  }
 ]
};
