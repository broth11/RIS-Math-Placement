window.UNITS=window.UNITS||{};
window.UNITS.r4={
 "id": "r4",
 "no": 4,
 "title": "Polynomials and Factoring",
 "pages": [
  {
   "n": 1,
   "title": "Polynomial vocabulary",
   "skills": "3.01, 3.02, 3.03, 3.04",
   "topic": "Polynomial operations",
   "uses": [],
   "goal": "Name a polynomial by its degree and number of terms, and write it in standard form.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r4-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the degree of $5x^3y^2$?",
     "opts": [
      {
       "t": "$10$",
       "fb": "The coefficient, $5$, does not affect the degree.",
       "ok": false
      },
      {
       "t": "$5$",
       "fb": "Add the exponents of the variables: $3 + 2$.",
       "ok": true
      },
      {
       "t": "$6$",
       "fb": "Add the exponents. Do not multiply them.",
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "This is the exponent of $x$ only.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Exponents: $3$ on $x$ and $2$ on $y$",
       "r": "The degree of a monomial is the sum of the exponents of its variables."
      },
      {
       "w": "$3 + 2 = 5$",
       "r": "The coefficient is not used."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says that the leading coefficient of $4x - 7x^3 + 2$ is $4$. What is it?",
     "opts": [
      {
       "t": "$4$",
       "fb": "This is the coefficient of the first term as written, but the polynomial is not in standard form.",
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "This is the degree.",
       "ok": false
      },
      {
       "t": "$-7$",
       "fb": "The leading term has the greatest exponent, $-7x^3$.",
       "ok": true
      },
      {
       "t": "$7$",
       "fb": "The minus sign belongs to the coefficient.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$-7x^3 + 4x + 2$",
       "r": "Write it in standard form, from the greatest exponent to the least."
      },
      {
       "w": "Leading coefficient $-7$",
       "r": "It is the number in the first term, with its sign."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p1-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which expression is a polynomial?",
     "opts": [
      {
       "t": "$\\sqrt{x} - 4$",
       "fb": "A root is the exponent $\\tfrac12$, which is not a whole number.",
       "ok": false
      },
      {
       "t": "$x^{-2} + 5$",
       "fb": "A negative exponent is not allowed.",
       "ok": false
      },
      {
       "t": "$\\dfrac{3}{x} + 1$",
       "fb": "The variable is in the denominator, which is the same as $3x^{-1}$.",
       "ok": false
      },
      {
       "t": "$\\dfrac{1}{2}x^4 - 3x$",
       "fb": "Every exponent is a whole number. A fraction as a coefficient is allowed.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Exponents must be $0$, $1$, $2$, $3, \\ldots$",
       "r": "Check every power of the variable."
      },
      {
       "w": "$\\dfrac{1}{2}x^4 - 3x$ has the exponents $4$ and $1$",
       "r": "Both are whole numbers."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p1-f1",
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
         "w": "$-x^4 + 6x + 9$",
         "r": "Put the terms in order, from the greatest exponent to the least.",
         "m": "A1"
        },
        {
         "w": "Degree $4$",
         "r": "Read the greatest exponent.",
         "m": "A1"
        },
        {
         "w": "Leading coefficient $-1$",
         "r": "$-x^4$ means $-1 \\cdot x^4$.",
         "m": "A1"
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
         "w": "$8x^2$: monomial",
         "r": "One term.",
         "m": "A1"
        },
        {
         "w": "$3x - 5$: binomial",
         "r": "Two terms.",
         "m": "A1"
        },
        {
         "w": "$x^3 + x - 1$: trinomial",
         "r": "Three terms.",
         "m": "A1"
        }
       ],
       "ans": "Monomial, binomial, trinomial"
      }
     ],
     "marks": 6
    },
    {
     "id": "r4-p1-f2",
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
         "w": "$12$: degree $0$, monomial",
         "r": "A constant other than $0$ has degree $0$, because $12 = 12x^0$.",
         "m": "A1"
        },
        {
         "w": "$7x^5 - x^2$: degree $5$, binomial",
         "r": "The degree is the greatest exponent.",
         "m": "A1"
        },
        {
         "w": "$2 + 9x^2 - 4x$: degree $2$, trinomial",
         "r": "The order of the terms does not matter.",
         "m": "A1"
        },
        {
         "w": "$3x^2y - 6xy^3$: degree $4$, binomial",
         "r": "The terms have degrees $2 + 1 = 3$ and $1 + 3 = 4$. Take the greater one.",
         "m": "A1"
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
         "w": "It starts with $-2x^3$ and ends with $+7$",
         "r": "The leading term gives the degree and the leading coefficient.",
         "m": "M1"
        },
        {
         "w": "$-2x^3 + x + 7$",
         "r": "Add one more term with the exponent $1$ or $2$. Other answers are possible.",
         "m": "A1"
        }
       ],
       "ans": "For example $-2x^3 + x + 7$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r4-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Degrees that change",
     "stem": "Let $P = (k - 3)x^4 + 5x^2 - 2x + 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For which value of $k$ does $P$ have degree $2$?",
       "sol": [
        {
         "w": "$k - 3 = 0$",
         "r": "The $x^4$ term must disappear.",
         "m": "M1"
        },
        {
         "w": "$k = 3$",
         "r": "Then $P = 5x^2 - 2x + 1$.",
         "m": "A1"
        }
       ],
       "ans": "$k = 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which value of $k$ is the leading coefficient $-8$?",
       "sol": [
        {
         "w": "$k - 3 = -8$",
         "r": "When $k \\ne 3$ the leading coefficient is $k - 3$.",
         "m": "M1"
        },
        {
         "w": "$k = -5$",
         "r": "Add $3$ to both sides.",
         "m": "A1"
        }
       ],
       "ans": "$k = -5$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A student says that adding two polynomials of degree $3$ always gives a polynomial of degree $3$. Give an example that shows that this is false.",
       "sol": [
        {
         "w": "$(x^3 + 2x) + (-x^3 + 5)$",
         "r": "Choose leading terms that are opposites.",
         "m": "M1"
        },
        {
         "w": "$= 2x + 5$, which has degree $1$",
         "r": "The $x^3$ terms cancel.",
         "m": "A1"
        }
       ],
       "ans": "For example $(x^3 + 2x) + (-x^3 + 5) = 2x + 5$"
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
   "title": "Adding and subtracting polynomials",
   "skills": "3.05",
   "topic": "Polynomial operations",
   "uses": [
    1
   ],
   "goal": "Combine like terms, and change every sign when you subtract.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r4-p2-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which are like terms?",
     "opts": [
      {
       "t": "$4x^2y$ and $4xy^2$",
       "fb": "The exponents are on different variables.",
       "ok": false
      },
      {
       "t": "$3x$ and $3x^2$",
       "fb": "The exponents are different.",
       "ok": false
      },
      {
       "t": "$4x^2y$ and $-x^2y$",
       "fb": "They have the same variables with the same exponents.",
       "ok": true
      },
      {
       "t": "$5x$ and $5y$",
       "fb": "The variables are different.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$4x^2y - x^2y = 3x^2y$",
       "r": "Like terms can be combined by adding the coefficients."
      },
      {
       "w": "The variable part does not change",
       "r": "Only the number in front changes."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $(5x^2 - 3x) - (2x^2 - 4x) = 3x^2 - 7x$. What is wrong?",
     "opts": [
      {
       "t": "$5x^2 - 2x^2$ is $3$",
       "fb": "The $x^2$ stays, so $3x^2$ is right.",
       "ok": false
      },
      {
       "t": "$-(-4x)$ is $+4x$",
       "fb": "The minus sign changes both signs in the second bracket.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "Try $x = 1$: the left side is $2 - (-2) = 4$, but $3 - 7 = -4$.",
       "ok": false
      },
      {
       "t": "They should have added the brackets",
       "fb": "The question is a subtraction.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$5x^2 - 3x - 2x^2 + 4x$",
       "r": "Change every sign in the second bracket."
      },
      {
       "w": "$3x^2 + x$",
       "r": "Combine like terms."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the first step to simplify $(3a + 2b) - 2(a - 5b)$?",
     "opts": [
      {
       "t": "Write $3a + 2b - 2a + 10b$",
       "fb": "Multiply both terms in the second bracket by $-2$.",
       "ok": true
      },
      {
       "t": "Write $3a + 2b - 2a - 5b$",
       "fb": "The $-2$ must multiply $-5b$ too.",
       "ok": false
      },
      {
       "t": "Write $3a + 2b - 2a - 10b$",
       "fb": "$-2 \\times (-5b) = +10b$.",
       "ok": false
      },
      {
       "t": "Write $a(a - 5b)$",
       "fb": "The $-2$ belongs to the second bracket.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3a + 2b - 2a + 10b$",
       "r": "Expand with $-2$."
      },
      {
       "w": "$a + 12b$",
       "r": "Combine the $a$-terms and the $b$-terms."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p2-f1",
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
         "w": "$3x^2 + x^2 + 5x - 9x - 8 + 2$",
         "r": "Group the like terms.",
         "m": "M1"
        },
        {
         "w": "$4x^2 - 4x - 6$",
         "r": "Add the coefficients in each group.",
         "m": "A1"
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
         "w": "$6y^2 - y + 4 - 2y^2 - 3y + 1$",
         "r": "Change every sign in the second bracket.",
         "m": "M1"
        },
        {
         "w": "$4y^2 - 4y + 5$",
         "r": "Combine like terms.",
         "m": "A1"
        }
       ],
       "ans": "$4y^2 - 4y + 5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r4-p2-f2",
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
         "w": "$2x^3 - 5x + 4x^2 + x - 6 - x^3 + 4x^2 - 3$",
         "r": "Remove the brackets. Change the signs in the last one only.",
         "m": "M1"
        },
        {
         "w": "$(2x^3 - x^3) + (4x^2 + 4x^2) + (-5x + x) + (-6 - 3)$",
         "r": "Group the like terms.",
         "m": "M1"
        },
        {
         "w": "$x^3 + 8x^2 - 4x - 9$",
         "r": "Combine each group.",
         "m": "A1"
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
         "w": "$7m - 8m + 12n + 5n$",
         "r": "Multiply both terms in the bracket by $-4$.",
         "m": "M1"
        },
        {
         "w": "$-m + 17n$",
         "r": "Combine like terms.",
         "m": "A1"
        }
       ],
       "ans": "$-m + 17n$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r4-p2-f3",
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
         "w": "$(x^2 + 2x - 5) - (3x^2 - 7x + 4)$",
         "r": "Subtract what you have from the total.",
         "m": "M1"
        },
        {
         "w": "$x^2 + 2x - 5 - 3x^2 + 7x - 4$",
         "r": "Change every sign in the second bracket.",
         "m": "M1"
        },
        {
         "w": "$-2x^2 + 9x - 9$",
         "r": "Combine like terms.",
         "m": "A1"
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
         "w": "$(4x^2 - 3) + (2x^2 + 5x) = 6x^2 + 5x - 3$",
         "r": "Add the two known sides.",
         "m": "M1"
        },
        {
         "w": "$9x^2 + x - 2 - (6x^2 + 5x - 3)$",
         "r": "Subtract from the perimeter.",
         "m": "M1"
        },
        {
         "w": "$3x^2 - 4x + 1$",
         "r": "Combine like terms. $-(-3) = +3$.",
         "m": "A1"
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
         "w": "$5x - kx = 8x$",
         "r": "Compare the $x$-terms. The constants already match: $2 + 6 = 8$.",
         "m": "M1"
        },
        {
         "w": "$5 - k = 8$, so $k = -3$",
         "r": "Compare the coefficients of $x$.",
         "m": "A1"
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
   "skills": "3.06, 3.09",
   "topic": "Polynomial operations",
   "uses": [
    2
   ],
   "goal": "Multiply every term of one polynomial by every term of the other.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r4-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $4x^3 \\cdot 5x^2$?",
     "opts": [
      {
       "t": "$20x^6$",
       "fb": "Exponents are added when powers with the same base are multiplied.",
       "ok": false
      },
      {
       "t": "$9x^5$",
       "fb": "The coefficients are multiplied, not added.",
       "ok": false
      },
      {
       "t": "$20x^5$",
       "fb": "Multiply the coefficients and add the exponents.",
       "ok": true
      },
      {
       "t": "$9x^6$",
       "fb": "Multiply the coefficients and add the exponents.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$4 \\cdot 5 = 20$",
       "r": "Multiply the coefficients."
      },
      {
       "w": "$x^3 \\cdot x^2 = x^{3 + 2} = x^5$",
       "r": "Add the exponents."
      },
      {
       "w": "$20x^5$",
       "r": "Put the two parts together."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "How many products do you write when you expand $(x + 3)(x^2 - 5x + 2)$?",
     "opts": [
      {
       "t": "$6$",
       "fb": "Each of the $2$ terms multiplies each of the $3$ terms.",
       "ok": true
      },
      {
       "t": "$2$",
       "fb": "Every term in the second bracket is multiplied.",
       "ok": false
      },
      {
       "t": "$5$",
       "fb": "Multiply the numbers of terms. Do not add them.",
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "The $3$ in the first bracket must be used as well as the $x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x² −5x 2 | x 3 | x³ −5x² 2x ; 3x² −15x 6]]",
       "c": "There are 2 × 3 = 6 parts."
      },
      {
       "w": "$2 \\times 3 = 6$",
       "r": "Multiply the number of terms in the first bracket by the number in the second."
      },
      {
       "w": "$x^3 - 5x^2 + 2x + 3x^2 - 15x + 6$",
       "r": "Count them: there are $6$ products."
      },
      {
       "w": "$x^3 - 2x^2 - 13x + 6$",
       "r": "Then combine like terms."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student expands $(x + 6)(x - 2)$ as $x^2 - 12$. What is missing?",
     "opts": [
      {
       "t": "Nothing is missing",
       "fb": "Try $x = 1$: $7 \\times (-1) = -7$, but $1 - 12 = -11$.",
       "ok": false
      },
      {
       "t": "The first term should be $2x$",
       "fb": "$x \\cdot x = x^2$ is right.",
       "ok": false
      },
      {
       "t": "The middle terms, $-2x + 6x$",
       "fb": "The outer and inner products give $+4x$.",
       "ok": true
      },
      {
       "t": "The constant should be $+12$",
       "fb": "$6 \\times (-2) = -12$ is right.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x −2 | x 6 | x² −2x ; 6x −12]]",
       "c": "The two middle parts are missing: −2x + 6x = 4x."
      },
      {
       "w": "$x \\cdot x - 2x + 6x - 12$",
       "r": "First, outer, inner, last."
      },
      {
       "w": "$x^2 + 4x - 12$",
       "r": "Combine the middle terms."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p3-f1",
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
         "w": "$-3x(2x) - 3x(-7)$",
         "r": "Multiply each term by $-3x$.",
         "m": "M1"
        },
        {
         "w": "$-6x^2 + 21x$",
         "r": "A negative times a negative is positive.",
         "m": "A1"
        },
        {
         "f": "[[area 2x −7 | −3x | −6x² 21x]]",
         "c": ""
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
         "w": "$x^2 + 9x - 5x - 45$",
         "r": "Multiply each term in the first bracket by each term in the second.",
         "m": "M1"
        },
        {
         "w": "$x^2 + 4x - 45$",
         "r": "Combine the middle terms.",
         "m": "A1"
        },
        {
         "f": "[[area x 9 | x −5 | x² 9x ; −5x −45]]",
         "c": ""
        }
       ],
       "ans": "$x^2 + 4x - 45$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r4-p3-f2",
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
         "w": "$15x^2 - 20x + 6x - 8$",
         "r": "Write all four products.",
         "m": "M1"
        },
        {
         "w": "$15x^2 - 14x - 8$",
         "r": "Combine the middle terms.",
         "m": "A1"
        },
        {
         "f": "[[area 3x −4 | 5x 2 | 15x² −20x ; 6x −8]]",
         "c": ""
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
         "w": "$2x(x^2 + 4x - 6) = 2x^3 + 8x^2 - 12x$",
         "r": "Multiply the trinomial by $2x$.",
         "m": "M1"
        },
        {
         "w": "$-1(x^2 + 4x - 6) = -x^2 - 4x + 6$",
         "r": "Multiply the trinomial by $-1$.",
         "m": "M1"
        },
        {
         "w": "$2x^3 + 7x^2 - 16x + 6$",
         "r": "Combine like terms.",
         "m": "A1"
        },
        {
         "f": "[[area x² 4x −6 | 2x −1 | 2x³ 8x² −12x ; −x² −4x 6]]",
         "c": ""
        }
       ],
       "ans": "$2x^3 + 7x^2 - 16x + 6$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r4-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Equations and area",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $(x + 4)(3x - 1) = 3x(x + 2) + 11$.",
       "sol": [
        {
         "w": "$3x^2 - x + 12x - 4 = 3x^2 + 6x + 11$",
         "r": "Expand both sides.",
         "m": "M1"
        },
        {
         "w": "$3x^2 + 11x - 4 = 3x^2 + 6x + 11$",
         "r": "Combine like terms on the left.",
         "m": "A1"
        },
        {
         "w": "$5x = 15$",
         "r": "Subtract $3x^2$ and $6x$ from both sides, and add $4$. The squares cancel.",
         "m": "M1"
        },
        {
         "w": "$x = 3$",
         "r": "Divide both sides by $5$.",
         "m": "A1"
        }
       ],
       "ans": "$x = 3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A photo is $2x$ cm by $(x + 5)$ cm. It has a border $3$ cm wide on all four sides. Find an expression for the area of the border.\n\n[[geo auto 250 180 | poly 0,0 12,0 12,10 0,10 | part 2,2 10,2 10,8 2,8 | side 2,2 10,2 2x | side 10,2 10,8 x + 5 | name 6,1 3 cm | name 6,5 photo]]",
       "sol": [
        {
         "w": "$(2x + 6)(x + 11)$ is the area of the photo with its border",
         "r": "The border adds $3$ cm at both ends of each side.",
         "m": "M1"
        },
        {
         "w": "$2x^2 + 22x + 6x + 66 - 2x(x + 5)$",
         "r": "Expand, then subtract the area of the photo.",
         "m": "M1"
        },
        {
         "w": "$2x^2 + 28x + 66 - 2x^2 - 10x = 18x + 66$ cm$^2$",
         "r": "Combine like terms.",
         "m": "A1"
        }
       ],
       "ans": "$18x + 66$ cm$^2$"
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
   "title": "Special products",
   "skills": "3.07, 3.08",
   "topic": "Polynomial operations",
   "uses": [
    3
   ],
   "goal": "Use patterns for $(a + b)^2$, $(a - b)^2$ and $(a + b)(a - b)$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r4-p4-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $(x + 7)^2 = x^2 + 49$. What is wrong?",
     "opts": [
      {
       "t": "The $49$ should be $14$",
       "fb": "$7^2 = 49$ is right.",
       "ok": false
      },
      {
       "t": "The first term should be $2x$",
       "fb": "$x \\cdot x = x^2$.",
       "ok": false
      },
      {
       "t": "The middle term, $14x$, is missing",
       "fb": "$(x + 7)^2$ means $(x + 7)(x + 7)$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "Try $x = 1$: $8^2 = 64$, but $1 + 49 = 50$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x 7 | x 7 | x² 7x ; 7x 49]]",
       "c": "The two middle parts add to 14x."
      },
      {
       "w": "$(a + b)^2 = a^2 + 2ab + b^2$",
       "r": "Use the square of a binomial with $a = x$ and $b = 7$."
      },
      {
       "w": "$x^2 + 2(x)(7) + 7^2$",
       "r": "Put $x$ and $7$ into the pattern."
      },
      {
       "w": "$x^2 + 14x + 49$",
       "r": "Work out each term."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why does $(a + b)(a - b)$ have only two terms?",
     "opts": [
      {
       "t": "You multiply only the first and last terms",
       "fb": "You multiply all of them, but two cancel.",
       "ok": false
      },
      {
       "t": "The two brackets are equal",
       "fb": "They have different signs.",
       "ok": false
      },
      {
       "t": "$a$ and $b$ are both positive",
       "fb": "The pattern works for all numbers.",
       "ok": false
      },
      {
       "t": "The middle terms, $-ab$ and $+ab$, cancel",
       "fb": "Only $a^2$ and $-b^2$ are left.",
       "ok": true
      }
     ],
     "sol": [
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
       "r": "$-ab + ab = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To expand $(4x - 3)^2$ with a pattern, what are $a$ and $b$ in $(a - b)^2$?",
     "opts": [
      {
       "t": "$a = x$ and $b = 3$",
       "fb": "The $4$ is part of the first term.",
       "ok": false
      },
      {
       "t": "$a = 4x$ and $b = 3$",
       "fb": "The whole first term is $a$, so $a^2 = 16x^2$.",
       "ok": true
      },
      {
       "t": "$a = 4$ and $b = 3x$",
       "fb": "The $x$ belongs to the first term.",
       "ok": false
      },
      {
       "t": "$a = 16x$ and $b = 9$",
       "fb": "Do not square before you use the pattern.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area 4x −3 | 4x −3 | 16x² −12x ; −12x 9]]",
       "c": ""
      },
      {
       "w": "$(a - b)^2 = a^2 - 2ab + b^2$",
       "r": "Write the pattern."
      },
      {
       "w": "$(4x)^2 - 2(4x)(3) + 3^2$",
       "r": "Substitute $a = 4x$ and $b = 3$."
      },
      {
       "w": "$16x^2 - 24x + 9$",
       "r": "Work out each term."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p4-f1",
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
         "w": "$(a - b)^2 = a^2 - 2ab + b^2 = x^2 - 2(x)(6) + 6^2$",
         "r": "Use the pattern with $a = x$ and $b = 6$.",
         "m": "M1"
        },
        {
         "w": "$x^2 - 12x + 36$",
         "r": "Work out each term.",
         "m": "A1"
        },
        {
         "f": "[[area x −6 | x −6 | x² −6x ; −6x 36]]",
         "c": ""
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
         "w": "$(a + b)(a - b) = a^2 - b^2 = x^2 - 11^2$",
         "r": "Use the pattern with $a = x$ and $b = 11$.",
         "m": "M1"
        },
        {
         "w": "$x^2 - 121$",
         "r": "Work out $11^2$.",
         "m": "A1"
        },
        {
         "f": "[[area x 11 | x −11 | x² 11x ; −11x −121]]",
         "c": ""
        }
       ],
       "ans": "$x^2 - 121$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r4-p4-f2",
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
         "w": "$(5x)^2 + 2(5x)(4) + 4^2$",
         "r": "Use $(a + b)^2 = a^2 + 2ab + b^2$ with $a = 5x$ and $b = 4$.",
         "m": "M1"
        },
        {
         "w": "$25x^2 + 40x + 16$",
         "r": "Square the $5$ as well as the $x$.",
         "m": "A1"
        },
        {
         "f": "[[area 5x 4 | 5x 4 | 25x² 20x ; 20x 16]]",
         "c": ""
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
         "w": "$(6y)^2 - 1^2$",
         "r": "Use $(a + b)(a - b) = a^2 - b^2$ with $a = 6y$ and $b = 1$.",
         "m": "M1"
        },
        {
         "w": "$36y^2 - 1$",
         "r": "Square $6$ and $y$.",
         "m": "A1"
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
         "h": "Method 1: Expand each square"
        },
        {
         "w": "$(x^2 + 6x + 9) - (x^2 - 6x + 9)$",
         "r": "Expand each square and keep the brackets.",
         "m": "M1"
        },
        {
         "w": "$x^2 + 6x + 9 - x^2 + 6x - 9$",
         "r": "Change every sign in the second bracket.",
         "m": "M1"
        },
        {
         "w": "$12x$",
         "r": "Combine like terms.",
         "m": "A1"
        },
        {
         "h": "Method 2: Difference of squares"
        },
        {
         "w": "$\\big((x + 3) + (x - 3)\\big)\\big((x + 3) - (x - 3)\\big)$",
         "r": "Use $a^2 - b^2 = (a + b)(a - b)$ with $a = x + 3$ and $b = x - 3$.",
         "m": "M1"
        },
        {
         "w": "$(2x)(6)$",
         "r": "Simplify each bracket.",
         "m": "M1"
        },
        {
         "w": "$12x$",
         "r": "Multiply. $-(-3) = +3$ gave the $6$.",
         "m": "A1"
        }
       ],
       "ans": "$12x$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r4-p4-f3",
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
         "w": "$(50 + 2)(50 - 2) = 50^2 - 2^2$",
         "r": "Both numbers are $2$ away from $50$.",
         "m": "M1"
        },
        {
         "w": "$2500 - 4 = 2496$",
         "r": "Subtract.",
         "m": "A1"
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
         "w": "$9x^2 + 6kx + k^2 = 9x^2 - 30x + c$",
         "r": "Expand the left side with the pattern.",
         "m": "M1"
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
         "w": "$(a + b)^2 = a^2 + 2ab + b^2$",
         "r": "This pattern links the sum, the product and the squares.",
         "m": "M1"
        },
        {
         "w": "$10^2 = a^2 + b^2 + 2(18)$",
         "r": "Substitute $a + b = 10$ and $ab = 18$.",
         "m": "M1"
        },
        {
         "w": "$a^2 + b^2 = 100 - 36 = 64$",
         "r": "Subtract $36$ from both sides.",
         "m": "A1"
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
   "skills": "3.11",
   "topic": "Factoring",
   "uses": [
    3
   ],
   "goal": "Take out the greatest factor that every term shares.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r4-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the greatest common factor of $18x^4$ and $24x^2$?",
     "opts": [
      {
       "t": "$2x^2$",
       "fb": "This is a common factor, but not the greatest.",
       "ok": false
      },
      {
       "t": "$6x^4$",
       "fb": "$x^4$ does not divide $24x^2$.",
       "ok": false
      },
      {
       "t": "$72x^4$",
       "fb": "This is a common multiple, not a factor.",
       "ok": false
      },
      {
       "t": "$6x^2$",
       "fb": "$6$ is the greatest number that divides both, and $x^2$ is the lower power.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$18 = 6 \\times 3$ and $24 = 6 \\times 4$",
       "r": "The greatest common factor of the numbers is $6$."
      },
      {
       "w": "$x^4 = x^2 \\cdot x^2$, so both terms contain $x^2$",
       "r": "Take the lowest power of each variable."
      },
      {
       "w": "$6x^2$",
       "r": "Multiply the two parts."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student factors $8x^2 + 4x$ as $4x(2x)$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "$4x \\cdot 2x = 8x^2$ only.",
       "ok": false
      },
      {
       "t": "The second term in the bracket should be $1$",
       "fb": "$4x \\div 4x = 1$, so the answer is $4x(2x + 1)$.",
       "ok": true
      },
      {
       "t": "The factor should be $8x$",
       "fb": "$8x$ does not divide $4x$.",
       "ok": false
      },
      {
       "t": "The bracket should be $(2x + 4)$",
       "fb": "$4x \\cdot 4 = 16x$.",
       "ok": false
      }
     ],
     "sol": [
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
       "r": "The bracket must have as many terms as the original."
      },
      {
       "w": "$4x(2x) + 4x(1) = 8x^2 + 4x$",
       "r": "Check by expanding."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you take out of $-6x^3 + 15x^2 - 9x$ so that the bracket starts with a positive term?",
     "opts": [
      {
       "t": "$3x$",
       "fb": "This is correct, but the bracket starts with $-2x^2$.",
       "ok": false
      },
      {
       "t": "$-3x$",
       "fb": "This gives $-3x(2x^2 - 5x + 3)$.",
       "ok": true
      },
      {
       "t": "$-3x^2$",
       "fb": "$x^2$ does not divide $-9x$.",
       "ok": false
      },
      {
       "t": "$-9x$",
       "fb": "$9$ does not divide $6$ or $15$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$-6x^3 \\div (-3x) = 2x^2$",
       "r": "Divide each term by $-3x$."
      },
      {
       "w": "$15x^2 \\div (-3x) = -5x$ and $-9x \\div (-3x) = 3$",
       "r": "Every sign changes."
      },
      {
       "w": "$-3x(2x^2 - 5x + 3)$",
       "r": "Write the factor and the bracket."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p5-f1",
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
         "w": "The GCF is $5x$",
         "r": "$5$ divides both numbers, and $x$ is the lower power.",
         "m": "M1"
        },
        {
         "w": "$5x(2x + 5)$",
         "r": "Divide each term by $5x$.",
         "m": "A1"
        },
        {
         "f": "[[area 2x 5 | 5x | 10x² 25x]]",
         "c": ""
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
         "w": "The GCF is $6y^2$",
         "r": "$6$ divides all three numbers, and $y^2$ is the lowest power.",
         "m": "M1"
        },
        {
         "w": "$6y^2(2y^3 - 3y + 1)$",
         "r": "Divide each term. $6y^2 \\div 6y^2 = 1$.",
         "m": "A1"
        }
       ],
       "ans": "$6y^2(2y^3 - 3y + 1)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r4-p5-f2",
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
         "r": "$x^3$ divides $x^4$, $x^3$ and $x^6$.",
         "m": "A1"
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
         "w": "The GCF is $8xy$",
         "r": "$8$ divides all the numbers. The lowest powers are $x$ and $y$.",
         "m": "M1"
        },
        {
         "w": "$8xy(2x^2 - 5xy + 1)$",
         "r": "Divide each term by $8xy$.",
         "m": "A1"
        }
       ],
       "ans": "$8xy(2x^2 - 5xy + 1)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r4-p5-f3",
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
         "w": "The common factor is the bracket $(x - 4)$",
         "r": "Both terms contain it.",
         "m": "M1"
        },
        {
         "w": "$(x - 4)(x + 7)$",
         "r": "Take it out. What is left is $x$ and $+7$.",
         "m": "A1"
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
         "w": "$14x^3 + 21x^2 = 7x^2(2x + 3)$",
         "r": "Take out the width as a factor.",
         "m": "M1"
        },
        {
         "w": "Length $= 2x + 3$",
         "r": "Area is width times length.",
         "m": "A1"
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
         "w": "$2n$, $2n + 2$ and $2n + 4$",
         "r": "Write the numbers with a whole number $n$. Every even number is $2n$.",
         "m": "M1"
        },
        {
         "w": "$2n + (2n + 2) + (2n + 4) = 6n + 6$",
         "r": "Add and combine like terms.",
         "m": "A1"
        },
        {
         "w": "$6(n + 1)$ is a multiple of $6$",
         "r": "Take out the factor $6$. $n + 1$ is a whole number.",
         "m": "R1"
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
   "skills": "3.10, 3.12",
   "topic": "Factoring",
   "uses": [
    3,
    5
   ],
   "goal": "Find two numbers with product $c$ and sum $b$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r4-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "To factor $x^2 - 3x - 40$, which two numbers do you need?",
     "opts": [
      {
       "t": "$-10$ and $4$",
       "fb": "The product is $-40$, but the sum is $-6$.",
       "ok": false
      },
      {
       "t": "$-8$ and $5$",
       "fb": "Their product is $-40$ and their sum is $-3$.",
       "ok": true
      },
      {
       "t": "$-8$ and $-5$",
       "fb": "The product is $+40$.",
       "ok": false
      },
      {
       "t": "$8$ and $-5$",
       "fb": "The product is $-40$, but the sum is $+3$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x −8 | x 5 | x² −8x ; 5x −40]]",
       "c": "The middle parts add to −3x."
      },
      {
       "w": "Product $c = -40$, sum $b = -3$",
       "r": "Read $b$ and $c$ with their signs."
      },
      {
       "w": "$-8 \\times 5 = -40$ and $-8 + 5 = -3$",
       "r": "The product is negative, so the signs are different."
      },
      {
       "w": "$(x - 8)(x + 5)$",
       "r": "Use the two numbers in the brackets."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p6-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In $x^2 + bx + c$, $c$ is positive and $b$ is negative. What do you know about the two numbers?",
     "opts": [
      {
       "t": "Both are negative",
       "fb": "The product of two negatives is positive, and their sum is negative.",
       "ok": true
      },
      {
       "t": "Both are positive",
       "fb": "Their sum would be positive.",
       "ok": false
      },
      {
       "t": "They have different signs",
       "fb": "Then $c$ would be negative.",
       "ok": false
      },
      {
       "t": "One of them is $0$",
       "fb": "Then $c$ would be $0$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$c > 0$: the signs are the same",
       "r": "A positive product needs two equal signs."
      },
      {
       "w": "$b < 0$: both are negative",
       "r": "A negative sum then means that both are negative."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student factors $x^2 + 5x - 14$ as $(x - 7)(x + 2)$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "Expanding gives $x^2 - 5x - 14$.",
       "ok": false
      },
      {
       "t": "The product is not $-14$",
       "fb": "$-7 \\times 2 = -14$ is right.",
       "ok": false
      },
      {
       "t": "The signs are the wrong way around",
       "fb": "$-7 + 2 = -5$, but the middle term is $+5x$.",
       "ok": true
      },
      {
       "t": "The numbers should be $14$ and $1$",
       "fb": "Their sum cannot be $5$ or $-5$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x 7 | x −2 | x² 7x ; −2x −14]]",
       "c": "The middle parts add to +5x."
      },
      {
       "w": "$7 \\times (-2) = -14$ and $7 + (-2) = 5$",
       "r": "Check the sum as well as the product."
      },
      {
       "w": "$(x + 7)(x - 2)$",
       "r": "Expand to check: $x^2 - 2x + 7x - 14 = x^2 + 5x - 14$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p6-f1",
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
         "w": "$3 \\times 7 = 21$ and $3 + 7 = 10$",
         "r": "Find two numbers with product $21$ and sum $10$.",
         "m": "M1"
        },
        {
         "w": "$(x + 3)(x + 7)$",
         "r": "Put one number in each bracket.",
         "m": "A1"
        },
        {
         "f": "[[area x 7 | x 3 | x² 7x ; 3x 21]]",
         "c": ""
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
         "w": "$-3 \\times (-8) = 24$ and $-3 + (-8) = -11$",
         "r": "The product is positive and the sum is negative, so both numbers are negative.",
         "m": "M1"
        },
        {
         "w": "$(x - 3)(x - 8)$",
         "r": "Put one number in each bracket.",
         "m": "A1"
        },
        {
         "f": "[[area x −8 | x −3 | x² −8x ; −3x 24]]",
         "c": ""
        }
       ],
       "ans": "$(x - 3)(x - 8)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r4-p6-f2",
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
         "w": "$x^2 + 4x - 9$",
         "r": "Write it in standard form first.",
         "m": "M1"
        },
        {
         "w": "$a = 1$, $b = 4$, $c = -9$",
         "r": "Read the coefficients with their signs.",
         "m": "A1"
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
         "w": "$-8 \\times 6 = -48$ and $-8 + 6 = -2$",
         "r": "Different signs, and the negative number is the larger in size.",
         "m": "M1"
        },
        {
         "w": "$(x - 8)(x + 6)$",
         "r": "Put one number in each bracket.",
         "m": "A1"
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
         "w": "$3(x^2 + 8x + 12)$",
         "r": "Take out the GCF, $3$, first.",
         "m": "M1"
        },
        {
         "w": "$2 \\times 6 = 12$ and $2 + 6 = 8$",
         "r": "Find the two numbers for the bracket.",
         "m": "M1"
        },
        {
         "w": "$3(x + 2)(x + 6)$",
         "r": "Keep the $3$ in the answer.",
         "m": "A1"
        }
       ],
       "ans": "$3(x + 2)(x + 6)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r4-p6-f3",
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
         "r": "Each sum gives one value of $b$.",
         "m": "A1"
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
         "w": "$7 \\times (-4) = -28$ and $7 + (-4) = 3$",
         "r": "Factor the area.",
         "m": "M1"
        },
        {
         "w": "Sides $x + 7$ and $x - 4$",
         "r": "$x > 4$ makes both sides positive.",
         "m": "A1"
        },
        {
         "w": "$P = 2(x + 7) + 2(x - 4) = 4x + 6$",
         "r": "Add two of each side.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 220 120 | poly 0,0 9,0 9,5 0,5 | side 9,0 0,0 x + 7 | side 9,5 9,0 x − 4]]",
         "c": ""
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
         "w": "$-3y \\times (-4y) = 12y^2$ and $-3y - 4y = -7y$",
         "r": "Treat $y$ as part of the numbers.",
         "m": "M1"
        },
        {
         "w": "$(x - 3y)(x - 4y)$",
         "r": "Put one term in each bracket.",
         "m": "A1"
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
   "title": "Factoring special patterns",
   "skills": "3.13, 3.14, 3.15, 3.16",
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
     "id": "r4-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which expression is a difference of squares?",
     "opts": [
      {
       "t": "$9x^2 - 25$",
       "fb": "$(3x)^2 - 5^2$ is one square minus another.",
       "ok": true
      },
      {
       "t": "$9x^2 - 24$",
       "fb": "$24$ is not a square of a whole number.",
       "ok": false
      },
      {
       "t": "$9x^2 + 25$",
       "fb": "This is a sum of squares. It does not factor with real numbers.",
       "ok": false
      },
      {
       "t": "$9x^3 - 25$",
       "fb": "$x^3$ is not a square.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$9x^2 = (3x)^2$ and $25 = 5^2$",
       "r": "Check that both terms are squares."
      },
      {
       "w": "$a^2 - b^2 = (a + b)(a - b)$",
       "r": "There must be a minus sign between them."
      },
      {
       "w": "$(3x + 5)(3x - 5)$",
       "r": "Use $a = 3x$ and $b = 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p7-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you check that $x^2 - 16x + 64$ is a perfect square trinomial?",
     "opts": [
      {
       "t": "See if the middle term is $2 \\times x \\times 8$",
       "fb": "$2(x)(8) = 16x$, so it is $(x - 8)^2$.",
       "ok": true
      },
      {
       "t": "See if $64$ is even",
       "fb": "This does not matter.",
       "ok": false
      },
      {
       "t": "See if all the signs are positive",
       "fb": "A negative middle term gives $(a - b)^2$.",
       "ok": false
      },
      {
       "t": "See if $16$ is a perfect square",
       "fb": "The middle coefficient does not need to be a square.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x −8 | x −8 | x² −8x ; −8x 64]]",
       "c": ""
      },
      {
       "w": "$x^2 = (x)^2$ and $64 = 8^2$",
       "r": "The first and last terms must be squares."
      },
      {
       "w": "$2(x)(8) = 16x$",
       "r": "The middle term must be twice the product."
      },
      {
       "w": "$(x - 8)^2$",
       "r": "The middle sign is negative, so use $a - b$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student factors $x^2 + 36$ as $(x + 6)^2$. What is correct?",
     "opts": [
      {
       "t": "$(x + 6)(x - 6)$",
       "fb": "This is $x^2 - 36$.",
       "ok": false
      },
      {
       "t": "$x^2 + 36$ cannot be factored with real numbers",
       "fb": "$(x + 6)^2 = x^2 + 12x + 36$ has a middle term.",
       "ok": true
      },
      {
       "t": "$(x - 6)^2$",
       "fb": "This is $x^2 - 12x + 36$.",
       "ok": false
      },
      {
       "t": "$(x + 6)(x + 6)$",
       "fb": "This is the same as $(x + 6)^2$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x + 6)^2 = x^2 + 12x + 36$",
       "r": "Expand to test the answer."
      },
      {
       "w": "Two numbers with product $36$ and sum $0$ do not exist",
       "r": "Equal signs cannot add to $0$, so $x^2 + 36$ is prime."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p7-f1",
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
         "w": "$x^2 - 9^2$",
         "r": "Write both terms as squares.",
         "m": "M1"
        },
        {
         "w": "$(x + 9)(x - 9)$",
         "r": "Use $a^2 - b^2 = (a + b)(a - b)$.",
         "m": "A1"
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
         "w": "$100 = 10^2$ and $2(x)(10) = 20x$",
         "r": "Check the last term and the middle term.",
         "m": "M1"
        },
        {
         "w": "$(x + 10)^2$",
         "r": "Use $a^2 + 2ab + b^2 = (a + b)^2$.",
         "m": "A1"
        },
        {
         "f": "[[area x 10 | x 10 | x² 10x ; 10x 100]]",
         "c": ""
        }
       ],
       "ans": "$(x + 10)^2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r4-p7-f2",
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
         "w": "$(7x)^2 - 4^2$",
         "r": "Write both terms as squares.",
         "m": "M1"
        },
        {
         "w": "$(7x + 4)(7x - 4)$",
         "r": "Use the difference of squares.",
         "m": "A1"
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
         "w": "$(3x)^2$, $\\; 5^2$ and $2(3x)(5) = 30x$",
         "r": "All three terms fit the pattern.",
         "m": "M1"
        },
        {
         "w": "$(3x - 5)^2$",
         "r": "The middle sign is negative.",
         "m": "A1"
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
         "w": "$5(x^2 - 9)$",
         "r": "Take out the GCF first. $5$ and $45$ are not squares.",
         "m": "M1"
        },
        {
         "w": "$5(x^2 - 3^2)$",
         "r": "Now the bracket is a difference of squares.",
         "m": "M1"
        },
        {
         "w": "$5(x + 3)(x - 3)$",
         "r": "Keep the $5$.",
         "m": "A1"
        }
       ],
       "ans": "$5(x + 3)(x - 3)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r4-p7-f3",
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
         "w": "$(2x \\pm 9)^2$ has the middle term $\\pm 2(2x)(9)$",
         "r": "The first term is $(2x)^2$ and the last is $9^2$.",
         "m": "M1"
        },
        {
         "w": "$k = 36$ or $k = -36$",
         "r": "Both signs give a perfect square.",
         "m": "A1"
        }
       ],
       "ans": "$k = \\pm 36$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Factor $x^4 - 81$ completely.",
       "sol": [
        {
         "w": "$(x^2)^2 - 9^2 = (x^2 + 9)(x^2 - 9)$",
         "r": "Use the difference of squares with $a = x^2$ and $b = 9$.",
         "m": "M1A1"
        },
        {
         "w": "$(x^2 + 9)(x + 3)(x - 3)$",
         "r": "$x^2 - 9$ is a difference of squares too. $x^2 + 9$ does not factor.",
         "m": "A1"
        }
       ],
       "ans": "$(x^2 + 9)(x + 3)(x - 3)$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Factor $(x + 2)^2 - 49$. Give each bracket in its simplest form.",
       "sol": [
        {
         "h": "Method 1: Difference of squares"
        },
        {
         "w": "$(x + 2)^2 - 7^2$",
         "r": "Use $a = x + 2$ and $b = 7$.",
         "m": "M1"
        },
        {
         "w": "$(x + 2 + 7)(x + 2 - 7)$",
         "r": "Write $(a + b)(a - b)$.",
         "m": "M1"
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
         "m": "M1"
        },
        {
         "w": "$9 \\times (-5) = -45$ and $9 + (-5) = 4$",
         "r": "Find the two numbers.",
         "m": "M1"
        },
        {
         "w": "$(x + 9)(x - 5)$",
         "r": "Write the factors.",
         "m": "A1"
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
   "n": 8,
   "title": "Factoring $ax^2 + bx + c$",
   "skills": "3.18",
   "topic": "Factoring",
   "uses": [
    6
   ],
   "goal": "Factor trinomials with a leading coefficient greater than $1$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r4-p8-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To factor $6x^2 + 11x + 4$ by splitting the middle term, which two numbers do you need?",
     "opts": [
      {
       "t": "$12$ and $2$",
       "fb": "Their sum is $14$.",
       "ok": false
      },
      {
       "t": "$6$ and $4$",
       "fb": "Their sum is $10$, not $11$.",
       "ok": false
      },
      {
       "t": "$8$ and $3$",
       "fb": "Their product is $6 \\times 4 = 24$ and their sum is $11$.",
       "ok": true
      },
      {
       "t": "$4$ and $1$",
       "fb": "The product must be $ac = 24$, not $c = 4$.",
       "ok": false
      }
     ],
     "sol": [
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
       "r": "Find two numbers with this product and the sum $b$."
      },
      {
       "w": "$6x^2 + 8x + 3x + 4 = 2x(3x + 4) + 1(3x + 4)$",
       "r": "Split the middle term and factor each pair."
      },
      {
       "w": "$(2x + 1)(3x + 4)$",
       "r": "Take out the common bracket."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is the correct factored form of $2x^2 - 7x - 15$?",
     "opts": [
      {
       "t": "$(2x - 15)(x + 1)$",
       "fb": "The middle terms are $2x - 15x = -13x$.",
       "ok": false
      },
      {
       "t": "$(2x + 3)(x - 5)$",
       "fb": "The middle terms are $-10x + 3x = -7x$.",
       "ok": true
      },
      {
       "t": "$(2x - 3)(x + 5)$",
       "fb": "The middle terms are $10x - 3x = 7x$.",
       "ok": false
      },
      {
       "t": "$(2x + 5)(x - 3)$",
       "fb": "The middle terms are $-6x + 5x = -x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area 2x 3 | x −5 | 2x² 3x ; −10x −15]]",
       "c": "The middle parts add to −7x."
      },
      {
       "w": "$2x \\cdot x = 2x^2$ and $3 \\times (-5) = -15$",
       "r": "All four choices give the right first and last terms."
      },
      {
       "w": "$2x(-5) + 3x = -7x$",
       "r": "So check the middle term."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student factors $4x^2 + 14x + 6$ as $(4x + 2)(x + 3)$ and stops. What did they miss?",
     "opts": [
      {
       "t": "Nothing is missing",
       "fb": "A complete factorization has no common factor left in any bracket.",
       "ok": false
      },
      {
       "t": "The last term is wrong",
       "fb": "$2 \\times 3 = 6$ is right.",
       "ok": false
      },
      {
       "t": "The middle term is wrong",
       "fb": "$12x + 2x = 14x$ is right.",
       "ok": false
      },
      {
       "t": "$4x + 2$ still has the common factor $2$",
       "fb": "The complete answer is $2(2x + 1)(x + 3)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$4x^2 + 14x + 6 = 2(2x^2 + 7x + 3)$",
       "r": "Take out the GCF first."
      },
      {
       "w": "$2(2x + 1)(x + 3)$",
       "r": "Then factor the trinomial."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p8-f1",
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
         "h": "Method 1: Split the middle term"
        },
        {
         "w": "$2 \\times 4 = 8$; $\\; 8 \\times 1 = 8$ and $8 + 1 = 9$",
         "r": "Find two numbers with product $ac$ and sum $b$.",
         "m": "M1"
        },
        {
         "w": "$2x^2 + 8x + x + 4 = 2x(x + 4) + 1(x + 4)$",
         "r": "Split $9x$, then factor each pair.",
         "m": "M1"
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
         "r": "$2x^2$ can only be $2x \\cdot x$.",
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
         "w": "$3 \\times 8 = 24$; $\\; -6 \\times (-4) = 24$ and $-6 + (-4) = -10$",
         "r": "The product is positive and the sum is negative, so both are negative.",
         "m": "M1"
        },
        {
         "w": "$3x^2 - 6x - 4x + 8 = 3x(x - 2) - 4(x - 2)$",
         "r": "Split $-10x$, then factor each pair. Take out $-4$ from the second pair.",
         "m": "M1"
        },
        {
         "w": "$(3x - 4)(x - 2)$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "f": "[[area 3x −4 | x −2 | 3x² −4x ; −6x 8]]",
         "c": ""
        }
       ],
       "ans": "$(3x - 4)(x - 2)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r4-p8-f2",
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
         "w": "$6 \\times (-12) = -72$; $\\; -9 \\times 8 = -72$ and $-9 + 8 = -1$",
         "r": "Find two numbers with product $ac$ and sum $b$.",
         "m": "M1"
        },
        {
         "w": "$6x^2 - 9x + 8x - 12 = 3x(2x - 3) + 4(2x - 3)$",
         "r": "Split $-x$, then factor each pair.",
         "m": "M1"
        },
        {
         "w": "$(3x + 4)(2x - 3)$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "f": "[[area 3x 4 | 2x −3 | 6x² 8x ; −9x −12]]",
         "c": ""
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
         "w": "$5x(2x^2 + 7x - 4)$",
         "r": "Take out the GCF, $5x$.",
         "m": "M1"
        },
        {
         "w": "$2 \\times (-4) = -8$; $\\; 8 \\times (-1) = -8$ and $8 + (-1) = 7$",
         "r": "Find the two numbers for the bracket.",
         "m": "M1"
        },
        {
         "w": "$2x^2 + 8x - x - 4 = 2x(x + 4) - 1(x + 4)$",
         "r": "Split $7x$, then factor each pair.",
         "m": "A1"
        },
        {
         "w": "$5x(2x - 1)(x + 4)$",
         "r": "Keep the factor $5x$ in the answer.",
         "m": "A1"
        }
       ],
       "ans": "$5x(2x - 1)(x + 4)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r4-p8-f3",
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
         "w": "$(x - 3)(4x + 2)$",
         "r": "The first terms must multiply to $4x^2$, and the last terms to $-6$.",
         "m": "M1"
        },
        {
         "w": "$4x^2 + 2x - 12x - 6 = 4x^2 - 10x - 6$",
         "r": "Expand to find the middle term.",
         "m": "M1"
        },
        {
         "w": "Other factor $4x + 2$, and $k = -10$",
         "r": "Compare the $x$-terms.",
         "m": "A1"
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
         "w": "$6 \\times 10 = 60$; $\\; 15 \\times 4 = 60$ and $15 + 4 = 19$, so $(3x + 2)(2x + 5)$",
         "r": "$6x^2 + 15x + 4x + 10 = 3x(2x + 5) + 2(2x + 5)$.",
         "m": "M1A1"
        },
        {
         "w": "Sides $8$ and $9$: area $72$ and perimeter $34$",
         "r": "Substitute $x = 2$. Check: $6(4) + 38 + 10 = 72$.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 220 130 | poly 0,0 9,0 9,5.5 0,5.5 | side 9,0 0,0 2x + 5 | side 9,5.5 9,0 3x + 2]]",
         "c": ""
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
   "n": 9,
   "title": "Factoring by grouping",
   "skills": "3.17",
   "topic": "Factoring",
   "uses": [
    5,
    7
   ],
   "goal": "Factor four terms in pairs, then take out the common bracket.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r4-p9-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you begin to factor $x^3 + 4x^2 + 3x + 12$ by grouping?",
     "opts": [
      {
       "t": "Write $(x^3 + 4x^2) + (3x + 12)$",
       "fb": "Each pair has its own common factor.",
       "ok": true
      },
      {
       "t": "Add the coefficients",
       "fb": "This does not help with factoring.",
       "ok": false
      },
      {
       "t": "Take out $x$ from all four terms",
       "fb": "$12$ does not contain $x$.",
       "ok": false
      },
      {
       "t": "Write $(x + 4)^3$",
       "fb": "Expanding this gives different terms.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x 4 | x² 3 | x³ 4x² ; 3x 12]]",
       "c": "Each row has the common factor x + 4."
      },
      {
       "w": "$x^2(x + 4) + 3(x + 4)$",
       "r": "Take the GCF out of each pair."
      },
      {
       "w": "$(x + 4)(x^2 + 3)$",
       "r": "Take out the common bracket."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p9-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $x^3 - 2x^2 - 5x + 10 = x^2(x - 2) - 5(x + 2)$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "$-5(x + 2) = -5x - 10$, not $-5x + 10$.",
       "ok": false
      },
      {
       "t": "$-5x + 10 = -5(x - 2)$",
       "fb": "$10 \\div (-5) = -2$, so the sign in the bracket changes.",
       "ok": true
      },
      {
       "t": "$x^3 - 2x^2 = x^2(x - 2)$ is false",
       "fb": "This part is right.",
       "ok": false
      },
      {
       "t": "They should take out $+5$",
       "fb": "Then the bracket would be $(-x + 2)$, which does not match directly.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^2(x - 2) - 5(x - 2)$",
       "r": "Divide **each** term of the second pair by $-5$."
      },
      {
       "w": "$(x - 2)(x^2 - 5)$",
       "r": "Now the brackets match."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p9-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "After grouping you have $3a(b + 2) + 4(b - 2)$. What does this tell you?",
     "opts": [
      {
       "t": "The answer is $(3a + 4)(b + 2)$",
       "fb": "The second bracket is $b - 2$.",
       "ok": false
      },
      {
       "t": "The answer is $(3a + 4)(b^2 - 4)$",
       "fb": "Two different brackets are not multiplied together here.",
       "ok": false
      },
      {
       "t": "This grouping does not give a common bracket",
       "fb": "$b + 2$ and $b - 2$ are different.",
       "ok": true
      },
      {
       "t": "The answer is $7a(b + 2)(b - 2)$",
       "fb": "The terms are added, so you cannot combine them like this.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$b + 2 \\ne b - 2$",
       "r": "Grouping works only when both brackets are exactly equal."
      },
      {
       "w": "Check the signs, or try another order",
       "r": "If no order works, the expression may not factor by grouping."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p9-f1",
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
         "w": "$(x^3 + 6x^2) + (2x + 12)$",
         "r": "Put the terms in pairs.",
         "m": "M1"
        },
        {
         "w": "$x^2(x + 6) + 2(x + 6)$",
         "r": "Take the GCF out of each pair.",
         "m": "M1"
        },
        {
         "w": "$(x + 6)(x^2 + 2)$",
         "r": "Take out the common bracket.",
         "m": "A1"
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
         "w": "$(5ab + 10a) + (2b + 4)$",
         "r": "Put the terms in pairs.",
         "m": "M1"
        },
        {
         "w": "$5a(b + 2) + 2(b + 2)$",
         "r": "Take the GCF out of each pair.",
         "m": "M1"
        },
        {
         "w": "$(b + 2)(5a + 2)$",
         "r": "Take out the common bracket.",
         "m": "A1"
        }
       ],
       "ans": "$(5a + 2)(b + 2)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r4-p9-f2",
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
         "w": "$(2x^3 - 7x^2) + (-6x + 21)$",
         "r": "Put the terms in pairs. Keep the minus sign with $6x$.",
         "m": "M1"
        },
        {
         "w": "$x^2(2x - 7) - 3(2x - 7)$",
         "r": "Take $-3$ out of the second pair so that the brackets match.",
         "m": "M1"
        },
        {
         "w": "$(2x - 7)(x^2 - 3)$",
         "r": "Take out the common bracket.",
         "m": "A1"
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
         "w": "$x^2(x + 5) - 9(x + 5)$",
         "r": "Take $x^2$ out of the first pair and $-9$ out of the second.",
         "m": "M1"
        },
        {
         "w": "$(x + 5)(x^2 - 9)$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "w": "$x^2 - 9 = (x + 3)(x - 3)$",
         "r": "The second bracket is a difference of squares.",
         "m": "M1"
        },
        {
         "w": "$(x + 5)(x + 3)(x - 3)$",
         "r": "Write all the factors.",
         "m": "A1"
        }
       ],
       "ans": "$(x + 5)(x + 3)(x - 3)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r4-p9-f3",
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
         "w": "$(xy + 5x) + (-3y - 15)$",
         "r": "Change the order, so that each pair has a common factor.",
         "m": "M1"
        },
        {
         "w": "$x(y + 5) - 3(y + 5)$",
         "r": "Take out $x$, then $-3$.",
         "m": "M1"
        },
        {
         "w": "$(x - 3)(y + 5)$",
         "r": "Take out the common bracket.",
         "m": "A1"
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
         "w": "$xy + 5x - 3y - 15 = 7$, so $(x - 3)(y + 5) = 7$",
         "r": "Subtract $15$ from both sides to use part (a).",
         "m": "M1"
        },
        {
         "w": "$y + 5 \\ge 6$, so $y + 5 = 7$ and $x - 3 = 1$",
         "r": "$7 = 1 \\times 7$, and $y + 5$ is at least $6$.",
         "m": "R1"
        },
        {
         "w": "$x = 4$ and $y = 2$",
         "r": "Check: $8 + 20 - 6 = 22$.",
         "m": "A1"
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
         "w": "$(x + 2)(x^2 + k) = x^3 + 2x^2 + kx + 2k$",
         "r": "Expand the product to compare it with the question.",
         "m": "M1"
        },
        {
         "w": "$2k = 14$, so $k = 7$",
         "r": "Compare the constants.",
         "m": "A1"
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
   "skills": "3.11, 3.12, 3.13, 3.15, 3.17, 3.18",
   "topic": "Factoring",
   "uses": [
    7,
    8,
    9
   ],
   "goal": "Choose a method, and keep going until no factor can be factored again.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r4-p10-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you always look for first when you factor?",
     "opts": [
      {
       "t": "Four terms to group",
       "fb": "This comes after the GCF too.",
       "ok": false
      },
      {
       "t": "A greatest common factor",
       "fb": "Taking it out makes every later step easier.",
       "ok": true
      },
      {
       "t": "A difference of squares",
       "fb": "Check for it after the GCF. For example, $2x^2 - 8$ hides one.",
       "ok": false
      },
      {
       "t": "Two numbers with product $c$",
       "fb": "This is for trinomials, after the GCF.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2x^2 - 8 = 2(x^2 - 4)$",
       "r": "The GCF, $2$, shows the pattern."
      },
      {
       "w": "$2(x + 2)(x - 2)$",
       "r": "Now the difference of squares can be used."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p10-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which expression is factored completely?",
     "opts": [
      {
       "t": "$3x(x^2 - 4)$",
       "fb": "$x^2 - 4 = (x + 2)(x - 2)$.",
       "ok": false
      },
      {
       "t": "$(2x + 6)(x - 1)$",
       "fb": "$2x + 6 = 2(x + 3)$.",
       "ok": false
      },
      {
       "t": "$x(3x^2 + 12)$",
       "fb": "$3x^2 + 12 = 3(x^2 + 4)$.",
       "ok": false
      },
      {
       "t": "$3x(x^2 + 4)$",
       "fb": "$x^2 + 4$ does not factor with real numbers.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Check each factor again",
       "r": "Look for a GCF, a difference of squares or a trinomial that factors."
      },
      {
       "w": "$x^2 + 4$ is a sum of squares",
       "r": "It has no factors with real numbers."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p10-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A student needs to factor $x^4 - 5x^2 + 4$. Which idea helps?",
     "opts": [
      {
       "t": "It is prime, because the degree is $4$",
       "fb": "The degree does not decide this.",
       "ok": false
      },
      {
       "t": "Treat it as a quadratic in $x^2$",
       "fb": "With $u = x^2$ it is $u^2 - 5u + 4$.",
       "ok": true
      },
      {
       "t": "Take out $x^2$",
       "fb": "$4$ does not contain $x^2$.",
       "ok": false
      },
      {
       "t": "Use the perfect square pattern",
       "fb": "The middle term would have to be $4x^2$ in size.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$u^2 - 5u + 4 = (u - 1)(u - 4)$",
       "r": "Let $u = x^2$."
      },
      {
       "w": "$(x^2 - 1)(x^2 - 4)$",
       "r": "Put $x^2$ back."
      },
      {
       "w": "$(x + 1)(x - 1)(x + 2)(x - 2)$",
       "r": "Both brackets are differences of squares."
      }
     ],
     "marks": 1
    },
    {
     "id": "r4-p10-f1",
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
         "w": "$2x(x^2 - 25)$",
         "r": "Take out the GCF.",
         "m": "M1"
        },
        {
         "w": "$x^2 - 25 = x^2 - 5^2$",
         "r": "The bracket is a difference of squares.",
         "m": "M1"
        },
        {
         "w": "$2x(x + 5)(x - 5)$",
         "r": "Write all the factors.",
         "m": "A1"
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
         "w": "$4(x^2 - x - 20)$",
         "r": "Take out the GCF.",
         "m": "M1"
        },
        {
         "w": "$-5 \\times 4 = -20$ and $-5 + 4 = -1$",
         "r": "Find the two numbers for the bracket.",
         "m": "M1"
        },
        {
         "w": "$4(x - 5)(x + 4)$",
         "r": "Write all the factors.",
         "m": "A1"
        }
       ],
       "ans": "$4(x - 5)(x + 4)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r4-p10-f2",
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
         "w": "$2x(9x^2 - 30x + 25)$",
         "r": "Take out the GCF.",
         "m": "M1"
        },
        {
         "w": "$(3x)^2$, $\\; 5^2$ and $2(3x)(5) = 30x$",
         "r": "The bracket is a perfect square trinomial.",
         "m": "M1"
        },
        {
         "w": "$2x(3x - 5)^2$",
         "r": "Write the factors.",
         "m": "A1"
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
         "w": "$2y(6x^2 + 7x - 20)$",
         "r": "Take out the GCF, $2y$.",
         "m": "M1"
        },
        {
         "w": "$6 \\times (-20) = -120$; $\\; 15 \\times (-8) = -120$ and $15 + (-8) = 7$",
         "r": "Find the two numbers.",
         "m": "M1"
        },
        {
         "w": "$6x^2 + 15x - 8x - 20 = 3x(2x + 5) - 4(2x + 5)$",
         "r": "Split the middle term and factor each pair.",
         "m": "A1"
        },
        {
         "w": "$2y(3x - 4)(2x + 5)$",
         "r": "Write all the factors.",
         "m": "A1"
        }
       ],
       "ans": "$2y(3x - 4)(2x + 5)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r4-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Higher degrees",
     "stem": "Factor completely.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$x^4 - 10x^2 + 9$",
       "sol": [
        {
         "w": "$u^2 - 10u + 9$ with $u = x^2$",
         "r": "Treat it as a quadratic in $x^2$.",
         "m": "M1"
        },
        {
         "w": "$(u - 1)(u - 9) = (x^2 - 1)(x^2 - 9)$",
         "r": "Factor, then put $x^2$ back.",
         "m": "A1"
        },
        {
         "w": "$(x + 1)(x - 1)(x + 3)(x - 3)$",
         "r": "Both brackets are differences of squares.",
         "m": "A1"
        }
       ],
       "ans": "$(x + 1)(x - 1)(x + 3)(x - 3)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$3x^4 + 12x^3 - 3x^2 - 12x$",
       "sol": [
        {
         "w": "$3x(x^3 + 4x^2 - x - 4)$",
         "r": "Take out the GCF.",
         "m": "M1"
        },
        {
         "w": "$3x\\big(x^2(x + 4) - 1(x + 4)\\big) = 3x(x + 4)(x^2 - 1)$",
         "r": "Factor the bracket by grouping.",
         "m": "M1"
        },
        {
         "w": "$3x(x + 4)(x + 1)(x - 1)$",
         "r": "$x^2 - 1$ is a difference of squares.",
         "m": "A1"
        }
       ],
       "ans": "$3x(x + 4)(x + 1)(x - 1)$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Use $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$ to factor $2x^3 + 54$.",
       "sol": [
        {
         "w": "$2(x^3 + 27) = 2(x^3 + 3^3)$",
         "r": "Take out the GCF, then write both terms as cubes.",
         "m": "M1"
        },
        {
         "w": "$2(x + 3)(x^2 - x(3) + 3^2)$",
         "r": "Use the formula with $a = x$ and $b = 3$.",
         "m": "M1"
        },
        {
         "w": "$2(x + 3)(x^2 - 3x + 9)$",
         "r": "Work out the products.",
         "m": "A1"
        }
       ],
       "ans": "$2(x + 3)(x^2 - 3x + 9)$"
      }
     ],
     "marks": 9
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "r4-s-m1",
   "type": "mcq",
   "kind": "Definition",
   "stem": "What are the degree and name of $7 - 2x^3$?",
   "opts": [
    {
     "t": "Degree $-2$, binomial",
     "fb": "$-2$ is the leading coefficient.",
     "ok": false
    },
    {
     "t": "Degree $7$, monomial",
     "fb": "$7$ is the constant term.",
     "ok": false
    },
    {
     "t": "Degree $3$, trinomial",
     "fb": "There are only two terms.",
     "ok": false
    },
    {
     "t": "Degree $3$, binomial",
     "fb": "The greatest exponent is $3$ and there are two terms.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$-2x^3 + 7$",
     "r": "Write it in standard form."
    },
    {
     "w": "Degree $3$, two terms",
     "r": "Two terms make a binomial."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "r4-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is $(x^2 + 3x) - (x^2 - 3x)$?",
   "opts": [
    {
     "t": "$6x$",
     "fb": "The squares cancel, and $3x - (-3x) = 6x$.",
     "ok": true
    },
    {
     "t": "$0$",
     "fb": "$-(-3x)$ is $+3x$, so the $x$-terms do not cancel.",
     "ok": false
    },
    {
     "t": "$2x^2$",
     "fb": "The squares are subtracted, so they cancel.",
     "ok": false
    },
    {
     "t": "$2x^2 + 6x$",
     "fb": "$x^2 - x^2 = 0$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x^2 + 3x - x^2 + 3x$",
     "r": "Change every sign in the second bracket."
    },
    {
     "w": "$6x$",
     "r": "Combine like terms."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "r4-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is the coefficient of $x$ in the product $(x - 4)(3x + 2)$?",
   "opts": [
    {
     "t": "$-10$",
     "fb": "The $x$-terms are $2x$ and $-12x$.",
     "ok": true
    },
    {
     "t": "$-8$",
     "fb": "This is the constant term.",
     "ok": false
    },
    {
     "t": "$-2$",
     "fb": "Both the outer and the inner products are needed.",
     "ok": false
    },
    {
     "t": "$14$",
     "fb": "$-4 \\times 3x$ is negative.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[area 3x 2 | x −4 | 3x² 2x ; −12x −8]]",
     "c": "The middle parts add to −10x."
    },
    {
     "w": "$x \\cdot 2 = 2x$ and $-4 \\cdot 3x = -12x$",
     "r": "Only the outer and inner products contain $x$."
    },
    {
     "w": "$2x - 12x = -10x$",
     "r": "Combine them."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "r4-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which product equals $x^2 - 100$?",
   "opts": [
    {
     "t": "$(x - 10)^2$",
     "fb": "This has the middle term $-20x$.",
     "ok": false
    },
    {
     "t": "$(x + 10)(x - 10)$",
     "fb": "The middle terms cancel.",
     "ok": true
    },
    {
     "t": "$(x - 50)(x + 2)$",
     "fb": "This has the middle term $-48x$.",
     "ok": false
    },
    {
     "t": "$(x + 10)^2$",
     "fb": "This is $x^2 + 20x + 100$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[area x −10 | x 10 | x² −10x ; 10x −100]]",
     "c": ""
    },
    {
     "w": "$a^2 - b^2 = (a + b)(a - b)$",
     "r": "Use the pattern with $a = x$ and $b = 10$."
    },
    {
     "w": "$x^2 - 10x + 10x - 100 = x^2 - 100$",
     "r": "Expand to check."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "r4-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is the GCF of $20a^2b$, $15ab^2$ and $35ab$?",
   "opts": [
    {
     "t": "$5a^2b^2$",
     "fb": "$a^2$ does not divide $15ab^2$.",
     "ok": false
    },
    {
     "t": "$5ab$",
     "fb": "$5$ divides all the numbers, and each term has at least one $a$ and one $b$.",
     "ok": true
    },
    {
     "t": "$5$",
     "fb": "The variables are shared as well.",
     "ok": false
    },
    {
     "t": "$420a^2b^2$",
     "fb": "This is the least common multiple.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$20 = 5 \\times 4$, $\\; 15 = 5 \\times 3$, $\\; 35 = 5 \\times 7$",
     "r": "The greatest common number is $5$."
    },
    {
     "w": "$5ab$",
     "r": "Take the lowest power of each variable."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "r4-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student says that $x^2 + 7x + 5$ factors as $(x + 5)(x + 1)$. What is true?",
   "opts": [
    {
     "t": "The factors are $(x + 7)(x + 5)$",
     "fb": "Their product has the constant $35$.",
     "ok": false
    },
    {
     "t": "The factors are $(x + 2)(x + 5)$",
     "fb": "Their product has the constant $10$.",
     "ok": false
    },
    {
     "t": "It cannot be factored with whole numbers",
     "fb": "The only pairs with product $5$ add to $6$ or $-6$.",
     "ok": true
    },
    {
     "t": "Nothing is wrong",
     "fb": "$(x + 5)(x + 1) = x^2 + 6x + 5$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$1 \\times 5 = 5$ and $-1 \\times (-5) = 5$",
     "r": "List all the pairs with product $5$."
    },
    {
     "w": "$1 + 5 = 6$ and $-1 - 5 = -6$",
     "r": "No pair has the sum $7$, so the trinomial is prime over the whole numbers."
    }
   ],
   "marks": 1,
   "pages": [
    6,
    8
   ],
   "calc": false
  },
  {
   "id": "r4-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which trinomial is a perfect square?",
   "opts": [
    {
     "t": "$x^2 + 18x - 81$",
     "fb": "The last term must be positive.",
     "ok": false
    },
    {
     "t": "$x^2 - 9x + 18$",
     "fb": "This is $(x - 3)(x - 6)$.",
     "ok": false
    },
    {
     "t": "$x^2 + 9x + 81$",
     "fb": "The middle term should be $18x$.",
     "ok": false
    },
    {
     "t": "$x^2 - 18x + 81$",
     "fb": "$81 = 9^2$ and $2 \\times 9 = 18$.",
     "ok": true
    }
   ],
   "sol": [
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
     "r": "The middle sign is negative."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "r4-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which method fits $x^3 - x^2 + 7x - 7$ best?",
   "opts": [
    {
     "t": "Taking out a GCF",
     "fb": "The four terms have no common factor.",
     "ok": false
    },
    {
     "t": "Perfect square trinomial",
     "fb": "That has three terms.",
     "ok": false
    },
    {
     "t": "Grouping",
     "fb": "Four terms with $x^2(x - 1) + 7(x - 1)$.",
     "ok": true
    },
    {
     "t": "Difference of squares",
     "fb": "That has two terms.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(x^3 - x^2) + (7x - 7)$",
     "r": "Four terms with no common factor suggest grouping."
    },
    {
     "w": "$x^2(x - 1) + 7(x - 1) = (x - 1)(x^2 + 7)$",
     "r": "The brackets match."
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
   "id": "r4-s-f1",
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
       "w": "$-x^5 + 3x^2 - 6x + 8$",
       "r": "Order the terms by exponent.",
       "m": "A1"
      },
      {
       "w": "Degree $5$",
       "r": "Read the greatest exponent.",
       "m": "A1"
      },
      {
       "w": "Leading coefficient $-1$",
       "r": "$-x^5 = -1 \\cdot x^5$.",
       "m": "A1"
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
   "id": "r4-s-f2",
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
       "w": "$5x^2 - 2x + 1 + x^2 + 6 - 3x^2 + 7x - 4$",
       "r": "Change every sign in the last bracket.",
       "m": "M1"
      },
      {
       "w": "$(5 + 1 - 3)x^2 + (-2 + 7)x + (1 + 6 - 4)$",
       "r": "Group the like terms.",
       "m": "M1"
      },
      {
       "w": "$3x^2 + 5x + 3$",
       "r": "Combine each group.",
       "m": "A1"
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
   "id": "r4-s-f3",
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
       "w": "$8x^2 - 2x + 36x - 9$",
       "r": "Write all four products.",
       "m": "M1"
      },
      {
       "w": "$8x^2 + 34x - 9$",
       "r": "Combine the middle terms.",
       "m": "A1"
      },
      {
       "f": "[[area 4x −1 | 2x 9 | 8x² −2x ; 36x −9]]",
       "c": ""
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
       "w": "$x^3 - 2x^2 + 5x$",
       "r": "Multiply the trinomial by $x$.",
       "m": "M1"
      },
      {
       "w": "$-3x^2 + 6x - 15$",
       "r": "Multiply the trinomial by $-3$.",
       "m": "M1"
      },
      {
       "w": "$x^3 - 5x^2 + 11x - 15$",
       "r": "Combine like terms.",
       "m": "A1"
      },
      {
       "f": "[[area x² −2x 5 | x −3 | x³ −2x² 5x ; −3x² 6x −15]]",
       "c": ""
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
   "id": "r4-s-f4",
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
       "w": "$(3x)^2 - 2(3x)(8) + 8^2$",
       "r": "Use $(a - b)^2 = a^2 - 2ab + b^2$.",
       "m": "M1"
      },
      {
       "w": "$9x^2 - 48x + 64$",
       "r": "Work out each term.",
       "m": "A1"
      },
      {
       "f": "[[area 3x −8 | 3x −8 | 9x² −24x ; −24x 64]]",
       "c": ""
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
       "w": "$10^2 - (3y)^2$",
       "r": "Use $(a - b)(a + b) = a^2 - b^2$ with $a = 10$ and $b = 3y$.",
       "m": "M1"
      },
      {
       "w": "$100 - 9y^2$",
       "r": "Square $3$ as well as $y$.",
       "m": "A1"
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
   "id": "r4-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Common factors",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Factor $27x^4 - 36x^3 + 9x^2$.",
     "sol": [
      {
       "w": "The GCF is $9x^2$",
       "r": "$9$ divides all three numbers, and $x^2$ is the lowest power.",
       "m": "M1"
      },
      {
       "w": "$9x^2(3x^2 - 4x + 1)$",
       "r": "Divide each term by $9x^2$.",
       "m": "A1"
      }
     ],
     "ans": "$9x^2(3x^2 - 4x + 1)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Factor the bracket too, to finish.",
     "sol": [
      {
       "w": "$3x^2 - 3x - x + 1 = 3x(x - 1) - 1(x - 1)$",
       "r": "$-3 \\times (-1) = 3$ and $-3 + (-1) = -4$.",
       "m": "M1"
      },
      {
       "w": "$9x^2(3x - 1)(x - 1)$",
       "r": "Write all the factors.",
       "m": "A1"
      }
     ],
     "ans": "$9x^2(3x - 1)(x - 1)$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "r4-s-f6",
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
       "w": "$8 \\times (-4) = -32$ and $8 + (-4) = 4$",
       "r": "Find two numbers with product $-32$ and sum $4$.",
       "m": "M1"
      },
      {
       "w": "$(x + 8)(x - 4)$",
       "r": "Put one number in each bracket.",
       "m": "A1"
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
       "w": "$-(x^2 - 9x + 14)$",
       "r": "Take out $-1$. Every sign changes.",
       "m": "M1"
      },
      {
       "w": "$-2 \\times (-7) = 14$ and $-2 + (-7) = -9$",
       "r": "Find the two numbers for the bracket.",
       "m": "M1"
      },
      {
       "w": "$-(x - 2)(x - 7)$",
       "r": "Keep the minus sign in front.",
       "m": "A1"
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
   "id": "r4-s-f7",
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
       "w": "$8^2 - (5x)^2$",
       "r": "Write both terms as squares.",
       "m": "M1"
      },
      {
       "w": "$(8 + 5x)(8 - 5x)$",
       "r": "Use the difference of squares.",
       "m": "A1"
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
       "w": "$(4x)^2$, $\\; 3^2$ and $2(4x)(3) = 24x$",
       "r": "All three terms fit the pattern.",
       "m": "M1"
      },
      {
       "w": "$(4x + 3)^2$",
       "r": "Use $a = 4x$ and $b = 3$.",
       "m": "A1"
      }
     ],
     "ans": "$(4x + 3)^2$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "r4-s-f8",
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
       "w": "$5 \\times (-6) = -30$; $\\; -15 \\times 2 = -30$ and $-15 + 2 = -13$",
       "r": "Find two numbers with product $ac$ and sum $b$.",
       "m": "M1"
      },
      {
       "w": "$5x^2 - 15x + 2x - 6 = 5x(x - 3) + 2(x - 3)$",
       "r": "Split the middle term and factor each pair.",
       "m": "M1"
      },
      {
       "w": "$(5x + 2)(x - 3)$",
       "r": "Take out the common bracket.",
       "m": "A1"
      },
      {
       "f": "[[area 5x 2 | x −3 | 5x² 2x ; −15x −6]]",
       "c": ""
      }
     ],
     "ans": "$(5x + 2)(x - 3)$"
    }
   ],
   "marks": 3,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "r4-s-f9",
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
       "w": "$(4x^3 + 8x^2) + (-3x - 6)$",
       "r": "Put the terms in pairs.",
       "m": "M1"
      },
      {
       "w": "$4x^2(x + 2) - 3(x + 2)$",
       "r": "Take out $4x^2$, then $-3$.",
       "m": "M1"
      },
      {
       "w": "$(x + 2)(4x^2 - 3)$",
       "r": "Take out the common bracket.",
       "m": "A1"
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
   "id": "r4-s-f10",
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
       "w": "$6x(x^2 - x - 12)$",
       "r": "Take out the GCF.",
       "m": "M1"
      },
      {
       "w": "$-4 \\times 3 = -12$ and $-4 + 3 = -1$",
       "r": "Find the two numbers.",
       "m": "M1"
      },
      {
       "w": "$6x(x - 4)(x + 3)$",
       "r": "Write all the factors.",
       "m": "A1"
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
       "w": "$(4x^2)^2 - 1^2 = (4x^2 + 1)(4x^2 - 1)$",
       "r": "Use the difference of squares.",
       "m": "M1"
      },
      {
       "w": "$4x^2 - 1 = (2x + 1)(2x - 1)$",
       "r": "This bracket is a difference of squares too.",
       "m": "M1"
      },
      {
       "w": "$(4x^2 + 1)(2x + 1)(2x - 1)$",
       "r": "$4x^2 + 1$ does not factor.",
       "m": "A1"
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
   "id": "r4-s-f11",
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
       "w": "Length: $4x + 10 - 2x = 2x + 10$",
       "r": "A square is removed at both ends.",
       "m": "A1"
      },
      {
       "w": "Width: $3x + 8 - 2x = x + 8$",
       "r": "Do the same with the other side.",
       "m": "A1"
      },
      {
       "f": "[[solid box 7 5 2 | w 2x + 10 | d x + 8 | h x]]",
       "c": "The open box after folding."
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
       "w": "$V = x(2x + 10)(x + 8)$",
       "r": "The height of the box is $x$.",
       "m": "M1"
      },
      {
       "w": "$V = x(2x^2 + 16x + 10x + 80)$",
       "r": "Expand the two brackets.",
       "m": "A1"
      },
      {
       "w": "$V = 2x^3 + 26x^2 + 80x$",
       "r": "Combine like terms, then multiply by $x$.",
       "m": "A1"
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
       "w": "$(4x + 10)(3x + 8) - 4x^2 = 12x^2 + 32x + 30x + 80 - 4x^2$",
       "r": "Subtract four squares from the area of the sheet.",
       "m": "M1"
      },
      {
       "w": "$8x^2 + 62x + 80$ cm$^2$",
       "r": "Combine like terms.",
       "m": "A1"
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
       "w": "$2(4x^2 + 31x + 40)$",
       "r": "Take out the GCF.",
       "m": "M1"
      },
      {
       "w": "$2(4x^2 + 31x + 40)$ is complete: no two whole numbers have product $160$ and sum $31$",
       "r": "The pairs $5, 32$ and $8, 20$ have the sums $37$ and $28$, so the bracket does not factor with whole numbers.",
       "m": "R1"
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
   "id": "r4-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "Consecutive numbers",
   "stem": "Let $n$ be a whole number.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Expand and simplify $(n + 1)^2 - n^2$.",
     "sol": [
      {
       "w": "$n^2 + 2n + 1 - n^2$",
       "r": "Expand the square of the binomial.",
       "m": "M1"
      },
      {
       "w": "$2n + 1$",
       "r": "The squares cancel.",
       "m": "A1"
      }
     ],
     "ans": "$2n + 1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What does this tell you about the difference between the squares of two consecutive whole numbers?",
     "sol": [
      {
       "w": "$2n$ is even, so $2n + 1$ is odd",
       "r": "One more than an even number is odd.",
       "m": "M1"
      },
      {
       "w": "The difference is always odd",
       "r": "It is also the sum of the two numbers, $n + (n + 1)$.",
       "m": "R1"
      }
     ],
     "ans": "It is always an odd number."
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Factor $n^3 - n$ completely, and explain why it is a product of three consecutive numbers.",
     "sol": [
      {
       "w": "$n(n^2 - 1)$",
       "r": "Take out the GCF.",
       "m": "M1"
      },
      {
       "w": "$n(n + 1)(n - 1)$",
       "r": "Use the difference of squares.",
       "m": "A1"
      },
      {
       "w": "$n - 1$, $n$ and $n + 1$ are three consecutive numbers",
       "r": "They go up by $1$ each time.",
       "m": "R1"
      }
     ],
     "ans": "$(n - 1)n(n + 1)$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "The product of two consecutive even numbers is $168$. Use $(n - 1)(n + 1) = 168$ to find them.",
     "sol": [
      {
       "w": "$n^2 - 1 = 168$",
       "r": "The middle terms cancel. $n$ is the number halfway between them.",
       "m": "M1"
      },
      {
       "w": "$n^2 = 169$, so $n = 13$ or $n = -13$",
       "r": "Add $1$ to both sides. $13^2 = 169$.",
       "m": "A1"
      },
      {
       "w": "$12$ and $14$, or $-14$ and $-12$",
       "r": "Subtract $1$ and add $1$.",
       "m": "A1"
      }
     ],
     "ans": "$12$ and $14$, or $-14$ and $-12$"
    }
   ],
   "marks": 10,
   "pages": [
    4,
    6,
    7,
    10
   ],
   "calc": false
  }
 ]
};
