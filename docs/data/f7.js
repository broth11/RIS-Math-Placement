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
       "ok": false
      },
      {
       "t": "the leading coefficient",
       "fb": "That is the number on the highest power.",
       "ok": false
      },
      {
       "t": "the sum of all the coefficients",
       "fb": "Coefficients do not set the degree.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Degree $=$ highest exponent",
       "r": "Recall the definition."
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
       "ok": false
      },
      {
       "t": "$2 + 3x - 5x^4$",
       "fb": "That goes from lowest to highest.",
       "ok": false
      },
      {
       "t": "$-5x^4 + 3x + 2$",
       "fb": "Exponents go from highest to lowest.",
       "ok": true
      },
      {
       "t": "$-5x^4 + 2 + 3x$",
       "fb": "The constant goes last.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Order the terms by exponent: $4, 1, 0$",
       "r": "Keep each sign with its term."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$9$ is the coefficient.",
       "ok": false
      },
      {
       "t": "It is a monomial of degree $4$",
       "fb": "There is one term, and the exponent is $4$.",
       "ok": true
      },
      {
       "t": "Its degree is $13$",
       "fb": "The coefficient is not an exponent.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "One term, exponent $4$",
       "r": "Count terms and read the exponent."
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
         "w": "Degree $3$",
         "r": "Find the highest exponent.",
         "m": "A1"
        },
        {
         "w": "Binomial",
         "r": "Count the two terms.",
         "m": "A1"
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
         "w": "$5$",
         "r": "Add the exponents of the variables.",
         "m": "A1"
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
         "w": "$-5h^3 + 2h + 9$",
         "r": "Order by exponent.",
         "m": "M1"
        },
        {
         "w": "Leading coefficient $-5$",
         "r": "Read the number on $h^3$.",
         "m": "A1"
        },
        {
         "w": "Degree $3$",
         "r": "Read the highest exponent.",
         "m": "A1"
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
         "w": "$(x^2 + x + 1) + (-x^2 + x + 1)$",
         "r": "Choose opposite leading terms.",
         "m": "M1"
        },
        {
         "w": "$= 2x + 2$, which has degree $1$",
         "r": "Add the two.",
         "m": "R1"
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
       "ok": false
      },
      {
       "t": "$5$ and $5x$",
       "fb": "One has a variable and one does not.",
       "ok": false
      },
      {
       "t": "$3xy$ and $3x$",
       "fb": "The variables differ.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Like terms share variables and exponents",
       "r": "Compare the variable parts."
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
       "ok": false
      },
      {
       "t": "change the sign of every term in the second bracket",
       "fb": "Then add like terms.",
       "ok": true
      },
      {
       "t": "add all the exponents",
       "fb": "Exponents stay the same when adding.",
       "ok": false
      },
      {
       "t": "subtract only the first term of the second bracket",
       "fb": "Every term is subtracted.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$5x^2 - x - 2x^2 + 3x$",
       "r": "Distribute the minus sign."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$3 + 4 = 7$ is for the coefficient only.",
       "ok": false
      },
      {
       "t": "The coefficients multiply to $12$",
       "fb": "They are added.",
       "ok": false
      },
      {
       "t": "The exponent does not change: $7x^2$",
       "fb": "Add only the coefficients.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$3x^2 + 4x^2 = 7x^2$",
       "r": "Add the coefficients and keep the power."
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
         "w": "$5q + 2q - 7 + 12$",
         "r": "Group like terms.",
         "m": "M1"
        },
        {
         "w": "$7q + 5$",
         "r": "Work out each group.",
         "m": "A1"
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
         "w": "$u^2 + 7u - 3u + 9$",
         "r": "Change the sign of each term in the second bracket.",
         "m": "M1"
        },
        {
         "w": "$u^2 + (7 - 3)u + 9$",
         "r": "Group like terms.",
         "m": "M1"
        },
        {
         "w": "$u^2 + 4u + 9$",
         "r": "Work out.",
         "m": "A1"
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
         "w": "$\\left(\\dfrac12 + \\dfrac32\\right)a^2 + (-3 + 1)ab - 5b^2$",
         "r": "Group like terms.",
         "m": "M1"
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
         "w": "$(x^2 + 4) - (2x^2 - x)$",
         "r": "Subtract the known expression from the total.",
         "m": "M1"
        },
        {
         "w": "$-x^2 + x + 4$",
         "r": "Work out the difference.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "add the two brackets",
       "fb": "This is a product.",
       "ok": false
      },
      {
       "t": "multiply each term of the first bracket by each term of the second",
       "fb": "There are four products.",
       "ok": true
      },
      {
       "t": "multiply the first terms and the last terms only",
       "fb": "The middle products are lost.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$a \\cdot a + a(-8) + (-3)a + (-3)(-8)$",
       "r": "Write all four products."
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
       "ok": false
      },
      {
       "t": "$b^2 + 7b + 44$",
       "fb": "$11 \\times (-4)$ is negative.",
       "ok": false
      },
      {
       "t": "$b^2 - 44$",
       "fb": "The middle terms are missing.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area b 11 | b −4 | b² 11b ; −4b −44]]",
       "c": ""
      },
      {
       "w": "$b^2 - 4b + 11b - 44$",
       "r": "Multiply out all four."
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
       "ok": false
      },
      {
       "t": "Nothing went wrong",
       "fb": "Test $x = 1$: $-6 \\ne 2$.",
       "ok": false
      },
      {
       "t": "The $3x$ must multiply $-4$ too: $6x^2 - 12x$",
       "fb": "Distribute to every term.",
       "ok": true
      },
      {
       "t": "The sign should be plus",
       "fb": "The minus stays.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area 2x −4 | 3x | 6x² −12x]]",
       "c": "The 3x multiplies both terms."
      },
      {
       "w": "$3x \\cdot 2x - 3x \\cdot 4 = 6x^2 - 12x$",
       "r": "Multiply each term."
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
         "f": "[[area g 4 | g 11 | g² 4g ; 11g 44]]",
         "c": "Each term of one bracket multiplies each term of the other."
        },
        {
         "w": "$g^2 + 11g + 4g + 44$",
         "r": "Multiply each term by each term.",
         "m": "M1"
        },
        {
         "w": "$g^2 + 15g + 44$",
         "r": "Collect like terms.",
         "m": "A1"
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
         "f": "[[area 2w 5 | 6w −7 | 12w² 30w ; −14w −35]]",
         "c": ""
        },
        {
         "w": "$12w^2 - 14w + 30w - 35$",
         "r": "Write all four products.",
         "m": "M1"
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
         "w": "Sides $2x + 1$ and $3x + 1$",
         "r": "The path adds $\\tfrac12$ on both ends.",
         "m": "M1"
        },
        {
         "w": "$(2x + 1)(3x + 1)$",
         "r": "Multiply the outer sides.",
         "m": "M1"
        },
        {
         "w": "$6x^2 + 5x + 1$",
         "r": "Multiply out both brackets and collect.",
         "m": "A1"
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
         "w": "$6x^2 + 5x + 1 - 6x^2$",
         "r": "Subtract the patio area.",
         "m": "M1"
        },
        {
         "w": "$5x + 1$",
         "r": "Work out.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$2a + 2b$",
       "fb": "Squaring is not doubling.",
       "ok": false
      },
      {
       "t": "$a^2 + ab + b^2$",
       "fb": "There are two $ab$ terms.",
       "ok": false
      },
      {
       "t": "$a^2 + 2ab + b^2$",
       "fb": "The middle term appears twice.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[area a b | a b | a² ab ; ab b²]]",
       "c": "The square with side a + b splits into four parts."
      },
      {
       "w": "$(a+b)(a+b) = a^2 + 2ab + b^2$",
       "r": "Expand the two brackets."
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
       "ok": false
      },
      {
       "t": "$m^2 - 22$",
       "fb": "$11 \\times 11 = 121$.",
       "ok": false
      },
      {
       "t": "$m^2 + 121$",
       "fb": "The last product is negative.",
       "ok": false
      },
      {
       "t": "$m^2 - 121$",
       "fb": "The middle terms cancel.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[area m 11 | m −11 | m² 11m ; −11m −121]]",
       "c": "The two middle terms add to 0."
      },
      {
       "w": "$m^2 + 11m - 11m - 121$",
       "r": "Watch the middle terms cancel."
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
       "ok": false
      },
      {
       "t": "Nothing",
       "fb": "Test $v = 1$: $121 \\ne 61$.",
       "ok": false
      },
      {
       "t": "A minus sign",
       "fb": "Both signs are plus.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area 5v 6 | 5v 6 | 25v² 30v ; 30v 36]]",
       "c": "The two middle parts add to 60v."
      },
      {
       "w": "$25v^2 + 60v + 36$",
       "r": "Use the square pattern."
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
         "f": "[[area x 5 | x 5 | x² 5x ; 5x 25]]",
         "c": ""
        },
        {
         "w": "$x^2 + 2(5x) + 25$",
         "r": "Use $a^2 + 2ab + b^2$.",
         "m": "M1"
        },
        {
         "w": "$x^2 + 10x + 25$",
         "r": "Work out the middle term.",
         "m": "A1"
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
         "f": "[[area 4k −3 | 4k −3 | 16k² −12k ; −12k 9]]",
         "c": ""
        },
        {
         "w": "$(4k)^2 - 2(4k)(3) + 3^2$",
         "r": "Use $a^2 - 2ab + b^2$.",
         "m": "M1"
        },
        {
         "w": "$16k^2 - 24k + 9$",
         "r": "Work out each term.",
         "m": "A1"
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
         "w": "$(2y)^2 - 9^2$",
         "r": "Use the difference of squares.",
         "m": "M1"
        },
        {
         "w": "$4y^2 - 81$",
         "r": "Square each term.",
         "m": "A1"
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
         "w": "$\\dfrac14 x^2 + 2 \\cdot \\dfrac12 x \\cdot 6 + 36$",
         "r": "Use the square pattern.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac14 x^2 + 6x + 36$",
         "r": "Work out the middle term.",
         "m": "A1"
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
         "w": "$(100 - 2)(100 + 2) = 10000 - 4$",
         "r": "Write as a difference of squares.",
         "m": "M1"
        },
        {
         "w": "$9996$",
         "r": "Subtract.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$a = 1$",
       "fb": "Then $b = 0$ anyway.",
       "ok": false
      },
      {
       "t": "$a = -b$",
       "fb": "This is for a sum of zero.",
       "ok": false
      },
      {
       "t": "$a = 0$ or $b = 0$",
       "fb": "At least one factor is zero.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "A product is zero only if a factor is zero",
       "r": "Recall the property."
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
       "ok": false
      },
      {
       "t": "$t = 0$ and $t = -9$",
       "fb": "Each factor is set to zero.",
       "ok": true
      },
      {
       "t": "$t = 0$ and $t = 9$",
       "fb": "$t + 9 = 0$ gives $-9$.",
       "ok": false
      },
      {
       "t": "$t = 4$ and $t = -9$",
       "fb": "$4$ is never zero.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$4t = 0$ or $t + 9 = 0$",
       "r": "Set each factor to zero."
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
       "ok": false
      },
      {
       "t": "The property works only when the product is zero",
       "fb": "Rearrange to $\\ldots = 0$ first.",
       "ok": true
      },
      {
       "t": "$x = 8$ is correct",
       "fb": "Then $(5)(9) = 45$.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "Many factor pairs give $5$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^2 - 2x - 8 = 0$, then factor",
       "r": "Make one side zero first."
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
         "w": "$w + 8 = 0$ or $w - 5 = 0$",
         "r": "Set each factor to zero.",
         "m": "M1"
        },
        {
         "w": "$w = -8$ or $w = 5$",
         "r": "Solve each.",
         "m": "A1"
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
         "w": "$3x - 5 = 0$ or $2x + 7 = 0$",
         "r": "Set each factor to zero.",
         "m": "M1"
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
         "w": "$x = 1$ or $x = 7$",
         "r": "Set $y = 0$.",
         "m": "M1"
        },
        {
         "w": "Width $6$ m",
         "r": "Subtract the two values.",
         "m": "A1"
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
         "w": "$x = 4$: $y = -\\dfrac13 (3)(-3)$",
         "r": "The middle is halfway between the zeros.",
         "m": "M1"
        },
        {
         "w": "$3$ m",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 8 0 4 | grid | fn -1/3*(x-1)(x-7) ; 1 7 | pt 1,0 ne (1, 0) | pt 7,0 nw (7, 0) | pt 4,3 n (4, 3)]]",
         "c": ""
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
       "ok": false
      },
      {
       "t": "$7c$",
       "fb": "$7$ divides both numbers and $c$ is in both.",
       "ok": true
      },
      {
       "t": "$42c$",
       "fb": "$7c^3$ is not divisible by $42$.",
       "ok": false
      },
      {
       "t": "$c$",
       "fb": "$7$ also divides both.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\gcd(7, 42) = 7$ and lowest power $c^1$",
       "r": "Take the largest number and lowest power."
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
       "ok": false
      },
      {
       "t": "$5p(1 - 7)$",
       "fb": "$35$ has no $p$.",
       "ok": false
      },
      {
       "t": "$5(p - 35)$",
       "fb": "$35$ must be divided by $5$ too.",
       "ok": false
      },
      {
       "t": "$5(p - 7)$",
       "fb": "$5 \\times p = 5p$ and $5 \\times (-7) = -35$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$5p - 35 = 5(p - 7)$",
       "r": "Divide each term by $5$."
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
       "ok": false
      },
      {
       "t": "A $4$ inside",
       "fb": "$4x \\cdot 4 = 16x$.",
       "ok": false
      },
      {
       "t": "Nothing",
       "fb": "$4x \\cdot x = 4x^2$ only.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x 1 | 4x | 4x² 4x]]",
       "c": "The second part has area 4x, so its width is 1, not 0."
      },
      {
       "w": "$4x(x + 1) = 4x^2 + 4x$",
       "r": "Check by expanding."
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
         "f": "[[area 2b² 3 | 13 | 26b² 39]]",
         "c": ""
        },
        {
         "w": "GCF $13$",
         "r": "Find the largest number dividing both.",
         "m": "M1"
        },
        {
         "w": "$13(2b^2 + 3)$",
         "r": "Divide each term by $13$.",
         "m": "A1"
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
         "w": "GCF $5n$",
         "r": "Include the variable.",
         "m": "M1"
        },
        {
         "w": "$5n(n + 7)$",
         "r": "Divide each term by $5n$.",
         "m": "A1"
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
         "w": "$4q^2 - 28q = 0$",
         "r": "Move everything to one side.",
         "m": "M1"
        },
        {
         "w": "$4q(q - 7) = 0$",
         "r": "Factor out the GCF.",
         "m": "M1"
        },
        {
         "w": "$q = 0$ or $q = 7$",
         "r": "Set each factor to zero.",
         "m": "A1"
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
         "w": "$8v^3 + 24v^2 = 0$",
         "r": "Move everything to one side.",
         "m": "M1"
        },
        {
         "w": "$8v^2 (v + 3) = 0$",
         "r": "Factor out the GCF.",
         "m": "M1"
        },
        {
         "w": "$v = 0$ or $v = -3$",
         "r": "Set each factor to zero.",
         "m": "A1"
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
         "w": "$v^2$ could be $0$",
         "r": "Look at what is being divided.",
         "m": "M1"
        },
        {
         "w": "The solution $v = 0$ would be lost",
         "r": "State the effect.",
         "m": "R1"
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
       "ok": false
      },
      {
       "t": "multiply to $12$ and add to $8$",
       "fb": "These are $2$ and $6$.",
       "ok": true
      },
      {
       "t": "are both $4$",
       "fb": "Their product would be $16$.",
       "ok": false
      },
      {
       "t": "add to $12$ and multiply to $8$",
       "fb": "The sum and product are swapped.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area k 6 | k 2 | k² 6k ; 2k 12]]",
       "c": "6 and 2 multiply to 12, and 6k + 2k = 8k."
      },
      {
       "w": "$(k + 2)(k + 6)$",
       "r": "Match the sum and product."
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
       "ok": false
      },
      {
       "t": "$(p + 9)(p - 4)$",
       "fb": "The sum would be $+5$.",
       "ok": false
      },
      {
       "t": "$(p - 9)(p + 4)$",
       "fb": "$-9 \\times 4 = -36$ and $-9 + 4 = -5$.",
       "ok": true
      },
      {
       "t": "$(p - 18)(p + 2)$",
       "fb": "The sum would be $-16$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area p −9 | p 4 | p² −9p ; 4p −36]]",
       "c": ""
      },
      {
       "w": "$-9 \\cdot 4 = -36$, $-9 + 4 = -5$",
       "r": "Check the product and sum."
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
       "ok": false
      },
      {
       "t": "$m$ and $n$ have opposite signs",
       "fb": "Only then is the product negative.",
       "ok": true
      },
      {
       "t": "one is zero",
       "fb": "The product would be zero.",
       "ok": false
      },
      {
       "t": "both are negative",
       "fb": "The product would be positive.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$mn = c < 0$",
       "r": "Think about signs in a product."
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
         "m": "A1"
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
         "w": "$t^2 + 3t - 40 = 0$",
         "r": "Move everything to one side.",
         "m": "M1"
        },
        {
         "w": "$(t + 8)(t - 5) = 0$",
         "r": "Write the left side as a product.",
         "m": "M1"
        },
        {
         "w": "$t = -8$ or $t = 5$",
         "r": "Set each factor to zero.",
         "m": "A1"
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
         "w": "$x^2 - 8x + 12 = 45$",
         "r": "Multiply the sides and set equal to the area.",
         "m": "M1"
        },
        {
         "w": "$(x - 11)(x + 3) = 0$",
         "r": "Move $45$ over and factor.",
         "m": "M1"
        },
        {
         "w": "$x = 11$",
         "r": "Reject $x = -3$, which gives negative sides.",
         "m": "A1"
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
         "w": "Factor pairs of $12$: $(1, 12), (2, 6), (3, 4)$",
         "r": "List the positive pairs.",
         "m": "M1"
        },
        {
         "w": "$b = 13, 8, 7$",
         "r": "Add each pair.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "multiply to $-4$ and add to $-5$",
       "fb": "The leading coefficient must be included.",
       "ok": false
      },
      {
       "t": "multiply to $-5$ and add to $-24$",
       "fb": "Sum and product are swapped.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$ac = 6(-4) = -24$",
       "r": "Multiply the outer coefficients."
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
       "ok": false
      },
      {
       "t": "$3(2m + 3)(m + 1)$",
       "fb": "Take out $3$ first, then factor.",
       "ok": true
      },
      {
       "t": "$(6m + 9)(m + 1)$",
       "fb": "A factor of $3$ is still inside.",
       "ok": false
      },
      {
       "t": "$(3m + 3)(2m + 3)$",
       "fb": "A factor of $3$ is still inside.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3(2m^2 + 5m + 3)$",
       "r": "Take out the common factor first."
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
       "ok": false
      },
      {
       "t": "The first terms are wrong",
       "fb": "$2x \\cdot x = 2x^2$.",
       "ok": false
      },
      {
       "t": "The middle term is then $5x$; it should be $(2x + 1)(x + 3)$",
       "fb": "Check the outer and inner products.",
       "ok": true
      },
      {
       "t": "The last terms are wrong",
       "fb": "$3 \\times 1 = 3$ is correct.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area 2x 1 | x 3 | 2x² x ; 6x 3]]",
       "c": "The middle parts add to 7x."
      },
      {
       "w": "$(2x + 1)(x + 3) = 2x^2 + 7x + 3$",
       "r": "Expand to check."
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
         "f": "[[area 5a −2 | a 3 | 5a² −2a ; 15a −6]]",
         "c": "The four parts add to 5a² + 13a − 6."
        },
        {
         "w": "$ac = -30$; use $15$ and $-2$",
         "r": "Find the pair with sum $13$.",
         "m": "M1"
        },
        {
         "w": "$5a^2 + 15a - 2a - 6$",
         "r": "Split the middle term.",
         "m": "M1"
        },
        {
         "w": "$(5a - 2)(a + 3)$",
         "r": "Factor by grouping.",
         "m": "A1"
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
         "w": "$2(3x^2 + 5x - 2) = 0$",
         "r": "Take out the common factor.",
         "m": "M1"
        },
        {
         "w": "$2(3x - 1)(x + 2) = 0$",
         "r": "Factor the trinomial.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac13$",
         "r": "Set $3x - 1 = 0$.",
         "m": "A1"
        },
        {
         "w": "$x = -2$",
         "r": "Set $x + 2 = 0$.",
         "m": "A1"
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
         "w": "$ac = -60$; use $-15$ and $4$",
         "r": "Find the pair with sum $-11$.",
         "m": "M1"
        },
        {
         "w": "$(3x + 1)(4x - 5) = 0$",
         "r": "Group and factor.",
         "m": "M1"
        },
        {
         "w": "$x = -\\dfrac13$ or $x = \\dfrac54$",
         "r": "Set each factor to zero.",
         "m": "A1"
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
         "w": "$-(2x^2 - 5x - 3)$",
         "r": "Take out $-1$ first.",
         "m": "M1"
        },
        {
         "w": "$-(2x + 1)(x - 3)$",
         "r": "Factor the trinomial.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "it does not factor",
       "fb": "A difference of squares factors.",
       "ok": false
      },
      {
       "t": "$(a - b)^2$",
       "fb": "That gives a middle term.",
       "ok": false
      },
      {
       "t": "$(a - b)(a + b)$",
       "fb": "The middle terms cancel.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$a^2 - b^2 = (a-b)(a+b)$",
       "r": "Recall the pattern."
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
       "ok": false
      },
      {
       "t": "$(z - 11)(z + 11)$",
       "fb": "That gives $z^2 - 121$.",
       "ok": false
      },
      {
       "t": "$(z - 11)^2$",
       "fb": "$2 \\times 11 = 22$ and $11^2 = 121$.",
       "ok": true
      },
      {
       "t": "$(z - 22)(z - 6)$",
       "fb": "The sum is $-28$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area z −11 | z −11 | z² −11z ; −11z 121]]",
       "c": ""
      },
      {
       "w": "$(z - 11)^2 = z^2 - 22z + 121$",
       "r": "Match the square pattern."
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
       "ok": false
      },
      {
       "t": "The numbers should be $81$",
       "fb": "$9^2 = 81$.",
       "ok": false
      },
      {
       "t": "That product is $x^2 - 81$; a sum of squares does not factor this way",
       "fb": "Check by expanding.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "The signs matter.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x+9)(x-9) = x^2 - 81$",
       "r": "Expand the factors."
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
         "w": "$w^2 - 10^2$",
         "r": "Write both as squares.",
         "m": "M1"
        },
        {
         "w": "$(w - 10)(w + 10)$",
         "r": "Use the pattern.",
         "m": "A1"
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
         "w": "$(4u - 7)(4u + 7) = 0$",
         "r": "Factor as a difference of squares.",
         "m": "M1"
        },
        {
         "w": "$u = \\dfrac74$",
         "r": "Set the first factor to zero.",
         "m": "A1"
        },
        {
         "w": "$u = -\\dfrac74$",
         "r": "Set the second factor to zero.",
         "m": "A1"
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
         "w": "$(h + 8)^2 = 0$",
         "r": "Recognize the perfect square.",
         "m": "M1"
        },
        {
         "w": "$h = -8$",
         "r": "There is one repeated solution.",
         "m": "A1"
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
         "w": "$x^2 (x + 3) - 4(x + 3)$",
         "r": "Group the terms in pairs.",
         "m": "M1"
        },
        {
         "w": "$(x + 3)(x^2 - 4)$",
         "r": "Take out the common bracket.",
         "m": "M1"
        },
        {
         "w": "$(x + 3)(x - 2)(x + 2)$",
         "r": "Factor the difference of squares.",
         "m": "A1"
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
         "w": "$2(4y^2 - 25)$",
         "r": "Take out the common factor first.",
         "m": "M1"
        },
        {
         "w": "$2(2y - 5)(2y + 5)$",
         "r": "Factor the difference of squares.",
         "m": "A1"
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
     "ok": false
    },
    {
     "t": "$6x^2 - x^4 + 1$",
     "fb": "The term of degree $4$ must come first.",
     "ok": false
    },
    {
     "t": "$1 + 6x^2 - x^4$",
     "fb": "That goes from the lowest degree to the highest.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Degrees $4$, $2$, $0$",
     "r": "Order the terms by exponent, keeping each sign."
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
     "ok": false
    },
    {
     "t": "$x^2$",
     "fb": "Only like terms combine.",
     "ok": false
    },
    {
     "t": "$4x^4 - 3x^2$",
     "fb": "Adding does not change the exponents.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(3x^2 + x^2) + (2x - 5x) = 4x^2 - 3x$",
     "r": "Group the like terms and add their coefficients."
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
     "ok": false
    },
    {
     "t": "$x^2 - 5x + 36$",
     "fb": "$4 \\cdot (-9) = -36$.",
     "ok": false
    },
    {
     "t": "$x^2 - 5x - 36$",
     "fb": "The middle terms are $-9x + 4x$.",
     "ok": true
    },
    {
     "t": "$x^2 + 5x - 36$",
     "fb": "$-9x + 4x = -5x$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[area x 4 | x −9 | x² 4x ; −9x −36]]",
     "c": "Add the four parts."
    },
    {
     "w": "$x^2 - 9x + 4x - 36 = x^2 - 5x - 36$",
     "r": "Multiply each term by each term and combine."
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
     "ok": false
    },
    {
     "t": "$x^2 - 12$",
     "fb": "Multiply $6$ by $-6$.",
     "ok": false
    },
    {
     "t": "$x^2 - 36$",
     "fb": "The middle terms cancel.",
     "ok": true
    },
    {
     "t": "$x^2 + 36$",
     "fb": "$6 \\cdot (-6) = -36$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(a + b)(a - b) = a^2 - b^2$",
     "r": "Use the sum and difference pattern."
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
     "ok": false
    },
    {
     "t": "$x = -2$ and $x = 7$",
     "fb": "Solve $x - 2 = 0$ and $x + 7 = 0$.",
     "ok": false
    },
    {
     "t": "$x = 2$ and $x = 7$",
     "fb": "$x + 7 = 0$ gives $x = -7$.",
     "ok": false
    },
    {
     "t": "$x = 2$ and $x = -7$",
     "fb": "Each factor is set to zero.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$x - 2 = 0$ or $x + 7 = 0$",
     "r": "A product is zero only when a factor is zero."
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
     "ok": false
    },
    {
     "t": "$6x(2x^2 + 3x)$",
     "fb": "There is still a factor $x$ inside.",
     "ok": false
    },
    {
     "t": "$3x^2(4x + 6)$",
     "fb": "There is still a factor $2$ inside.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "GCF of $12x^3$ and $18x^2$ is $6x^2$",
     "r": "Take the largest number and the lowest power."
    },
    {
     "w": "$6x^2(2x + 3)$",
     "r": "Divide each term by $6x^2$."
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
     "ok": false
    },
    {
     "t": "$(x + 2)(x + 10)$",
     "fb": "$2 + 10 = 12$.",
     "ok": false
    },
    {
     "t": "$(x - 4)(x - 5)$",
     "fb": "The middle term would be $-9x$.",
     "ok": false
    },
    {
     "t": "$(x + 4)(x + 5)$",
     "fb": "$4 \\cdot 5 = 20$ and $4 + 5 = 9$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$4 \\cdot 5 = 20$ and $4 + 5 = 9$",
     "r": "Find two numbers with product $20$ and sum $9$."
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
     "ok": false
    },
    {
     "t": "$(2x + 3)(x + 1)$",
     "fb": "The middle term is $5x$.",
     "ok": false
    },
    {
     "t": "$(x + 7)(2x + 3)$",
     "fb": "The constant would be $21$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(2x + 1)(x + 3) = 2x^2 + 7x + 3$",
     "r": "Check by multiplying out."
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
     "ok": false
    },
    {
     "t": "$(x - 49)(x + 1)$",
     "fb": "That gives a middle term.",
     "ok": false
    },
    {
     "t": "$(x - 7)(x + 7)$",
     "fb": "It is $x^2 - 7^2$.",
     "ok": true
    },
    {
     "t": "$(x + 7)^2$",
     "fb": "That gives $x^2 + 14x + 49$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$a^2 - b^2 = (a - b)(a + b)$ with $b = 7$",
     "r": "Use the difference of squares."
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
       "w": "$2x^3 - 3x^2 - x + 4$",
       "r": "Order the terms from the highest degree to the lowest.",
       "m": "A1"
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
       "w": "Degree $3$",
       "r": "Read the highest exponent.",
       "m": "A1"
      },
      {
       "w": "$4$ terms",
       "r": "Count the terms.",
       "m": "A1"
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
       "w": "$(5x^2 - 4x + 1) - (2x^2 + 3x - 6)$",
       "r": "Write the subtraction in the right order.",
       "m": "M1"
      },
      {
       "w": "$5x^2 - 4x + 1 - 2x^2 - 3x + 6$",
       "r": "Change the sign of every term being subtracted.",
       "m": "M1"
      },
      {
       "w": "$3x^2 - 7x + 7$",
       "r": "Combine the like terms.",
       "m": "A1"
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
       "w": "$2x(x^2 + 3x - 5) - 1(x^2 + 3x - 5)$",
       "r": "Multiply the trinomial by each term.",
       "m": "M1"
      },
      {
       "w": "$2x^3 + 6x^2 - 10x - x^2 - 3x + 5$",
       "r": "Expand both brackets.",
       "m": "A1"
      },
      {
       "w": "$2x^3 + 5x^2 - 13x + 5$",
       "r": "Combine the like terms.",
       "m": "A1"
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
       "w": "$(3x)^2 + 2(3x)(4) + 4^2$",
       "r": "Use $(a + b)^2 = a^2 + 2ab + b^2$.",
       "m": "M1"
      },
      {
       "w": "$9x^2 + 24x + 16$",
       "r": "Work out each term.",
       "m": "A1"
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
       "w": "$3x - 6 = 0$ or $x + 8 = 0$",
       "r": "Set each factor equal to zero.",
       "m": "M1"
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
       "w": "$5x^2 - 30x = 0$",
       "r": "Bring every term to one side. Do not divide by $x$.",
       "m": "M1"
      },
      {
       "w": "$5x(x - 6) = 0$",
       "r": "Factor out the GCF.",
       "m": "M1"
      },
      {
       "w": "$x = 0$ or $x = 6$",
       "r": "Set each factor equal to zero.",
       "m": "A1"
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
       "w": "$x^2 - 3x - 40 = 0$",
       "r": "Make one side zero.",
       "m": "M1"
      },
      {
       "w": "$(x - 8)(x + 5) = 0$",
       "r": "Use two numbers with product $-40$ and sum $-3$.",
       "m": "M1"
      },
      {
       "w": "$x = 8$ or $x = -5$",
       "r": "Set each factor equal to zero.",
       "m": "A1"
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
       "w": "Product $5 \\cdot (-6) = -30$, sum $-13$: use $-15$ and $2$",
       "r": "Find two numbers with that product and sum.",
       "m": "M1"
      },
      {
       "w": "$5x^2 - 15x + 2x - 6 = 5x(x - 3) + 2(x - 3)$",
       "r": "Split the middle term and group.",
       "m": "M1"
      },
      {
       "w": "$(x - 3)(5x + 2)$",
       "r": "Factor out the common bracket.",
       "m": "A1"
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
       "w": "$(2x)^2 - 2(2x)(5) + 5^2$",
       "r": "Check for the pattern $a^2 - 2ab + b^2$.",
       "m": "M1"
      },
      {
       "w": "$(2x - 5)^2$",
       "r": "Write as a square.",
       "m": "A1"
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
       "w": "$(x + 9)(x + 3)$",
       "r": "Multiply the length by the width.",
       "m": "M1"
      },
      {
       "w": "$x^2 + 12x + 27$",
       "r": "Expand and combine.",
       "m": "A1"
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
       "w": "$(x^2 + 12x + 27) - x^2$",
       "r": "Subtract the area of the pond.",
       "m": "M1"
      },
      {
       "w": "$12x + 27$",
       "r": "Combine like terms.",
       "m": "A1"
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
       "w": "$12(6) + 27$",
       "r": "Put $x = 6$ into the polynomial.",
       "m": "M1"
      },
      {
       "w": "$99$ m²",
       "r": "Work out the value.",
       "m": "A1"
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
       "w": "The GCF is $-5t$",
       "r": "Take out the common factor.",
       "m": "M1"
      },
      {
       "w": "$-5t(t - 4)$",
       "r": "Divide each term by $-5t$.",
       "m": "A1"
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
       "w": "$-5t(t - 4) = 0$",
       "r": "The height is zero on the ground.",
       "m": "M1"
      },
      {
       "w": "$t = 4$ s, since $t = 0$ is the kick",
       "r": "Choose the later time.",
       "m": "A1"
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
       "w": "$-5t^2 + 20t = 15$, so $t^2 - 4t + 3 = 0$",
       "r": "Divide every term by $-5$ after moving $15$ across.",
       "m": "M1"
      },
      {
       "w": "$(t - 1)(t - 3) = 0$, so $t = 1$ or $t = 3$",
       "r": "Factor and solve.",
       "m": "A1"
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
     "ok": false
    },
    {
     "t": "$\\sqrt{x} + 1$",
     "fb": "A square root gives the exponent $\\frac12$.",
     "ok": false
    },
    {
     "t": "$\\dfrac{3}{x} + 1$",
     "fb": "Dividing by $x$ gives the exponent $-1$.",
     "ok": false
    },
    {
     "t": "$4x^2 - x + 2$",
     "fb": "Every exponent of $x$ is a whole number.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "A polynomial has only whole number exponents on its variable",
     "r": "Check each exponent."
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
     "ok": false
    },
    {
     "t": "$9x^2 + 4x$",
     "fb": "That adds the two polynomials.",
     "ok": false
    },
    {
     "t": "$-5x^2 + 6x$",
     "fb": "The subtraction is in the wrong order.",
     "ok": false
    },
    {
     "t": "$5x^2 - 6x$",
     "fb": "Subtract $2x^2 + 5x$ from $7x^2 - x$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$(7x^2 - x) - (2x^2 + 5x) = 5x^2 - 6x$",
     "r": "Take the start away from the result."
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
     "ok": false
    },
    {
     "t": "$(7x)(2x)$",
     "fb": "Those are two of the areas.",
     "ok": false
    },
    {
     "t": "$(x + 7)(x + 14)$",
     "fb": "$14$ is an area, not a side.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x^2 + 7x + 2x + 14 = x^2 + 9x + 14$",
     "r": "The four areas add to the product."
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
     "ok": false
    },
    {
     "t": "$10x$",
     "fb": "The sign of $-5$ matters.",
     "ok": false
    },
    {
     "t": "$-10x$",
     "fb": "It is twice the product of $x$ and $-5$.",
     "ok": true
    },
    {
     "t": "$-5x$",
     "fb": "There are two middle products.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$2 \\cdot x \\cdot (-5) = -10x$",
     "r": "Use $(a + b)^2 = a^2 + 2ab + b^2$."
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
     "ok": false
    },
    {
     "t": "$(x - 3)(x + 4) = 0$",
     "fb": "Each factor is zero at one solution.",
     "ok": true
    },
    {
     "t": "$x^2 = 3x - 4$",
     "fb": "Test $x = 3$: $9 \\ne 5$.",
     "ok": false
    },
    {
     "t": "$(x - 3)(x - 4) = 0$",
     "fb": "That has solutions $3$ and $4$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x - 3 = 0$ and $x + 4 = 0$",
     "r": "Turn each solution into a factor."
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
     "ok": false
    },
    {
     "t": "$120x^5$",
     "fb": "That is a common multiple.",
     "ok": false
    },
    {
     "t": "$8x^5$",
     "fb": "$40x^2$ has only two factors of $x$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "GCF of $24$ and $40$ is $8$, and the lowest power is $x^2$",
     "r": "Treat the numbers and the powers separately."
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
     "ok": false
    },
    {
     "t": "$-5$",
     "fb": "Add $-3$ and $-8$. Do not find their difference.",
     "ok": false
    },
    {
     "t": "$11$",
     "fb": "Both numbers are negative.",
     "ok": false
    },
    {
     "t": "$-11$",
     "fb": "$-3x - 8x = -11x$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$(x - 3)(x - 8) = x^2 - 11x + 24$",
     "r": "Expand and compare."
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
     "ok": false
    },
    {
     "t": "$x - 8$",
     "fb": "$3(64) - 10(8) - 8 = 104$, not $0$.",
     "ok": false
    },
    {
     "t": "$x - 4$",
     "fb": "$3x^2 - 10x - 8 = (x - 4)(3x + 2)$.",
     "ok": true
    },
    {
     "t": "$x + 4$",
     "fb": "$3(16) - 10(-4) - 8 = 80$, not $0$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(x - 4)(3x + 2)$",
     "r": "Factor, then check by multiplying out."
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
     "ok": false
    },
    {
     "t": "$x^2 + 16x - 64$",
     "fb": "The last term of a square is positive.",
     "ok": false
    },
    {
     "t": "$x^2 + 64$",
     "fb": "It has no middle term.",
     "ok": false
    },
    {
     "t": "$x^2 + 16x + 64$",
     "fb": "It equals $(x + 8)^2$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$x^2 + 2(8)x + 8^2 = (x + 8)^2$",
     "r": "The middle term is twice the product of the roots."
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
       "w": "$5x^2 - 1$: degree $2$, binomial",
       "r": "Read the highest exponent and count the terms.",
       "m": "A1"
      },
      {
       "w": "$7$: degree $0$, monomial",
       "r": "A number alone has degree zero.",
       "m": "A1"
      },
      {
       "w": "$x^3 + x - 9$: degree $3$, trinomial",
       "r": "Do the same for the third.",
       "m": "A1"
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
       "w": "$(x^2 + 2x) + (3x - 4) + (x^2 + 9)$",
       "r": "Add the three sides.",
       "m": "M1"
      },
      {
       "w": "$(x^2 + x^2) + (2x + 3x) + (-4 + 9)$",
       "r": "Group the like terms.",
       "m": "M1"
      },
      {
       "w": "$2x^2 + 5x + 5$",
       "r": "Combine them.",
       "m": "A1"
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
       "w": "$(x - 2)(x^2 + 2x + 4)$",
       "r": "Multiply the length by the width.",
       "m": "M1"
      },
      {
       "w": "$x^3 + 2x^2 + 4x - 2x^2 - 4x - 8$",
       "r": "Multiply the trinomial by $x$ and by $-2$.",
       "m": "A1"
      },
      {
       "w": "$x^3 - 8$",
       "r": "Combine the like terms.",
       "m": "A1"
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
       "w": "$(2x - 7)^2 = (2x)^2 - 2(2x)(7) + 7^2$",
       "r": "Use $(a - b)^2 = a^2 - 2ab + b^2$.",
       "m": "M1"
      },
      {
       "w": "$4x^2 - 28x + 49$",
       "r": "Work out each term.",
       "m": "A1"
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
       "w": "$-(x - 1)(x - 9) = 0$",
       "r": "The height is zero on the ground.",
       "m": "M1"
      },
      {
       "w": "$x = 1$ or $x = 9$",
       "r": "Set each factor equal to zero.",
       "m": "A1"
      },
      {
       "w": "$9 - 1 = 8$ m",
       "r": "Subtract the two positions.",
       "m": "A1"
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
       "w": "$8x^2 + 20x = 4x(2x + 5)$",
       "r": "Factor out the GCF.",
       "m": "M1"
      },
      {
       "w": "Other side $2x + 5$",
       "r": "Read the second factor.",
       "m": "A1"
      },
      {
       "w": "Perimeter $2(4x + 2x + 5) = 12x + 10$",
       "r": "Add the sides and double.",
       "m": "A1"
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
       "w": "$w(w + 3) = 54$, so $w^2 + 3w - 54 = 0$",
       "r": "Write the area equation with one side zero.",
       "m": "M1"
      },
      {
       "w": "$(w + 9)(w - 6) = 0$",
       "r": "Use two numbers with product $-54$ and sum $3$.",
       "m": "M1"
      },
      {
       "w": "$w = 6$ m, since a width cannot be $-9$",
       "r": "Reject the negative solution.",
       "m": "A1"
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
       "w": "Product $4 \\cdot (-3) = -12$, sum $4$: use $6$ and $-2$",
       "r": "Find two numbers with that product and sum.",
       "m": "M1"
      },
      {
       "w": "$(2x + 3)(2x - 1) = 0$",
       "r": "Split the middle term and group.",
       "m": "M1"
      },
      {
       "w": "$x = -\\dfrac32$ or $x = \\dfrac12$",
       "r": "Set each factor equal to zero.",
       "m": "A1"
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
       "w": "$(3x)^2 + 2(3x)(2) + 2^2$",
       "r": "Check for the pattern $a^2 + 2ab + b^2$.",
       "m": "M1"
      },
      {
       "w": "Side $3x + 2$",
       "r": "The area is $(3x + 2)^2$.",
       "m": "A1"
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
       "w": "$(x + 4)^2$",
       "r": "The frame adds $2$ cm on both sides.",
       "m": "M1"
      },
      {
       "w": "$x^2 + 8x + 16$",
       "r": "Expand the square.",
       "m": "A1"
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
       "w": "$(x^2 + 8x + 16) - x^2$",
       "r": "Subtract the area of the photo.",
       "m": "M1"
      },
      {
       "w": "$8x + 16$",
       "r": "Combine like terms.",
       "m": "A1"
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
       "w": "$8x + 16 = 96$",
       "r": "Set the frame area equal to $96$.",
       "m": "M1"
      },
      {
       "w": "$x = 10$",
       "r": "Subtract $16$, then divide by $8$.",
       "m": "A1"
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
       "w": "$-5(t^2 - t - 2)$",
       "r": "Take out the common factor.",
       "m": "M1"
      },
      {
       "w": "$-5(t - 2)(t + 1)$",
       "r": "Factor the trinomial.",
       "m": "A1"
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
       "w": "$(t - 2)(t + 1) = 0$",
       "r": "The height is zero at the water.",
       "m": "M1"
      },
      {
       "w": "$t = 2$ s, since time cannot be $-1$",
       "r": "Reject the negative solution.",
       "m": "A1"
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
       "w": "$-5t^2 + 5t + 10 = 10$, so $-5t(t - 1) = 0$",
       "r": "Set the height equal to $10$ and factor.",
       "m": "M1"
      },
      {
       "w": "$t = 1$ s",
       "r": "The other root, $t = 0$, is the jump.",
       "m": "A1"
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
