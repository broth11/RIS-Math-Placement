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
       "w": "$-7x^3 + 4x + 2$",
       "r": "Order the terms by exponent, and keep each sign with its term."
      },
      {
       "w": "Degree $3$, leading coefficient $-7$, constant term $2$",
       "r": "Read them from the standard form."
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
       "w": "$5x^2 - 3x + 1 - 2x^2 - 4x + 6$",
       "r": "The minus sign changes all three signs in the second bracket."
      },
      {
       "w": "$(5x^2 - 2x^2) + (-3x - 4x) + (1 + 6)$",
       "r": "Group like terms."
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
       "ok": false
      },
      {
       "t": "$2$",
       "fb": "The first term is not always the highest. Look at all of the exponents.",
       "ok": false
      },
      {
       "t": "$9$",
       "fb": "$9$ is the constant term. It is not an exponent.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$-x^5 + 6x^2 + 9$",
       "r": "In standard form the highest exponent comes first."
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
       "ok": false
      },
      {
       "t": "$x$",
       "fb": "The second bracket has $-3x$. Subtracting it gives $+3x$.",
       "ok": false
      },
      {
       "t": "$2x^2 + x$",
       "fb": "The minus sign applies to $x^2$ too.",
       "ok": false
      },
      {
       "t": "$7x$",
       "fb": "Subtracting $-3x$ adds $3x$, and the $x^2$ terms cancel.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x^2 + 4x - x^2 + 3x = 7x$",
       "r": "Change both signs, then combine."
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
       "ok": false
      },
      {
       "t": "$3x^2$ and $3x$",
       "fb": "The exponents differ, even though the coefficients match.",
       "ok": false
      },
      {
       "t": "$3x^2$ and $-8x^2$",
       "fb": "The variable and the exponent match. The coefficients can differ.",
       "ok": true
      },
      {
       "t": "$5x$ and $5$",
       "fb": "One has a variable and the other does not.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3x^2 - 8x^2 = -5x^2$",
       "r": "Like terms combine into one term."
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
       "ok": false
      },
      {
       "t": "It is at most $2$, and it can be lower",
       "fb": "The $x^2$ terms can cancel, as in $(x^2 + x) + (-x^2 + 1) = x + 1$.",
       "ok": true
      },
      {
       "t": "It is always $4$",
       "fb": "Degrees add when you multiply, not when you add.",
       "ok": false
      },
      {
       "t": "It is always $2$",
       "fb": "Try $x^2$ and $-x^2 + 3$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x^2 + x) + (-x^2 + 1) = x + 1$",
       "r": "The leading terms cancel."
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
         "w": "$(3x^2 + x^2) + (-5x + 4x) + (2 - 7)$",
         "r": "Group like terms.",
         "m": 1
        },
        {
         "w": "$4x^2 - x - 5$",
         "r": "Combine them.",
         "m": 1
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
         "w": "$4$",
         "r": "It multiplies the highest-degree term.",
         "m": 1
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
         "w": "$4x^3 - 2x + 5 - x^3 - 3x^2 + 2x + 1$",
         "r": "Change every sign in the second bracket.",
         "m": 1
        },
        {
         "w": "$3x^3 - 3x^2 + 0x$",
         "r": "Combine the $x^3$ and $x$ terms.",
         "m": 1
        },
        {
         "w": "$3x^3 - 3x^2 + 6$",
         "r": "Add the constants.",
         "m": 1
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
         "w": "$3(-1)^3 - 3(-1)^2 + 6$",
         "r": "Put brackets around the negative number.",
         "m": 1
        },
        {
         "w": "$-3 - 3 + 6 = 0$",
         "r": "$(-1)^3 = -1$ and $(-1)^2 = 1$.",
         "m": 1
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
     "stem": "The perimeter of a triangle is $9x^2 + 2x + 4$. Two of its sides are $3x^2 - x + 5$ and $2x^2 + 6x - 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the third side.",
       "sol": [
        {
         "w": "$(3x^2 - x + 5) + (2x^2 + 6x - 3) = 5x^2 + 5x + 2$",
         "r": "Add the two known sides.",
         "m": 2
        },
        {
         "w": "$(9x^2 + 2x + 4) - (5x^2 + 5x + 2)$",
         "r": "Subtract from the perimeter.",
         "m": 1
        },
        {
         "w": "$4x^2 - 3x + 2$",
         "r": "Change the signs, then combine.",
         "m": 1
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
       "w": "$-3x^2 \\cdot 2x^2 = -6x^4$",
       "r": "Multiply the coefficients and add the exponents."
      },
      {
       "w": "$-3x^2 \\cdot (-x) = 3x^3$",
       "r": "Two negatives give a positive."
      },
      {
       "w": "$-3x^2 \\cdot 4 = -12x^2$",
       "r": "The last term."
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
       "w": "$2x^2 - 10x + 3x - 15$",
       "r": "First, outer, inner, last: four products."
      },
      {
       "w": "$2x^2 - 7x - 15$",
       "r": "Combine the two middle terms."
      }
     ],
     "ans": "$2x^2 - 7x - 15$"
    },
    {
     "k": "text",
     "h": "Special products",
     "t": "Three products come up so often that their patterns are worth knowing.\n\n$$(a+b)^2 = a^2 + 2ab + b^2$$\n\n$$(a-b)^2 = a^2 - 2ab + b^2$$\n\n$$(a+b)(a-b) = a^2 - b^2$$\n\nIn the third pattern the two middle terms are opposites, so they cancel."
    },
    {
     "k": "ex",
     "h": "Use a pattern",
     "t": "Expand $(3x - 4)^2$.",
     "sol": [
      {
       "w": "$a = 3x$ and $b = 4$",
       "r": "Match the expression to $(a - b)^2$."
      },
      {
       "w": "$(3x)^2 - 2(3x)(4) + 4^2$",
       "r": "Substitute into the pattern."
      }
     ],
     "ans": "$9x^2 - 24x + 16$"
    },
    {
     "k": "trap",
     "h": "Watch out: the middle term",
     "t": "$(x + 3)^2$ is **not** $x^2 + 9$. It means $(x+3)(x+3)$, which is $x^2 + 6x + 9$. Test $x = 1$: the true value is $16$, not $10$."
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
       "ok": false
      },
      {
       "t": "$x^2 + 36$",
       "fb": "Squaring a binomial creates a middle term.",
       "ok": false
      },
      {
       "t": "$x^2 - 12x + 36$",
       "fb": "The middle term is twice the product, and the last term is $(-6)^2 = 36$.",
       "ok": true
      },
      {
       "t": "$x^2 - 36$",
       "fb": "That is $(x - 6)(x + 6)$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x-6)(x-6) = x^2 - 6x - 6x + 36$",
       "r": "Multiply it out."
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
       "ok": false
      },
      {
       "t": "$(2x + 7)(2x - 7)$",
       "fb": "A sum times a difference makes middle terms that cancel.",
       "ok": true
      },
      {
       "t": "$(2x + 7)^2$",
       "fb": "A square has a middle term, here $28x$.",
       "ok": false
      },
      {
       "t": "$(x - 7)(x - 7)$",
       "fb": "Both middle terms are negative, so they add.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(2x+7)(2x-7) = 4x^2 - 49$",
       "r": "Only the squares remain."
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
       "ok": false
      },
      {
       "t": "$6$",
       "fb": "Two terms times three terms gives six products.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "Multiply the numbers of terms, do not add them.",
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "That covers only $x$. The $2$ must multiply all three terms too.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^3 - 3x^2 + 5x + 2x^2 - 6x + 10$",
       "r": "Six products, then combine."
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
       "ok": false
      },
      {
       "t": "$7x^{12}$",
       "fb": "Multiply the coefficients and add the exponents.",
       "ok": false
      },
      {
       "t": "$7x^7$",
       "fb": "The coefficients multiply.",
       "ok": false
      },
      {
       "t": "$10x^7$",
       "fb": "Multiply the coefficients and add the exponents.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$5 \\cdot 2 \\cdot x^{3+4}$",
       "r": "Regroup the factors."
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
         "w": "$4x \\cdot 3x = 12x^2$",
         "r": "First term.",
         "m": 1
        },
        {
         "w": "$4x \\cdot (-5) = -20x$",
         "r": "Second term.",
         "m": 1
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
         "w": "$x^2 + 7x + 4x + 28$",
         "r": "Four products.",
         "m": 1
        },
        {
         "w": "$x^2 + 11x + 28$",
         "r": "Combine.",
         "m": 1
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
         "w": "$(5x)^2 + 2(5x)(2) + 2^2$",
         "r": "Use the square of a sum.",
         "m": 1
        },
        {
         "w": "$25x^2 + 20x + 4$",
         "r": "Simplify.",
         "m": 1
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
         "w": "$x^2 - 9$",
         "r": "Sum times difference.",
         "m": 1
        },
        {
         "w": "$(x - 1)^2 = x^2 - 2x + 1$",
         "r": "Square of a difference.",
         "m": 1
        },
        {
         "w": "$x^2 - 9 - x^2 + 2x - 1 = 2x - 10$",
         "r": "Subtract every term.",
         "m": 1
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
     "stem": "A photo is $x + 6$ cm long and $x + 2$ cm wide. A frame $2$ cm wide goes all the way around it.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the area of the frame only, in simplest form.",
       "sol": [
        {
         "w": "Outer size: $(x + 10)$ by $(x + 6)$",
         "r": "The frame adds 2 cm on both sides.",
         "m": 1
        },
        {
         "w": "$(x^2 + 16x + 60) - (x^2 + 8x + 12)$",
         "r": "Outer area minus photo area.",
         "m": 1
        },
        {
         "w": "$8x + 48$",
         "r": "Simplify.",
         "m": 1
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
         "w": "$8x + 48 = 96$",
         "r": "Set the area equal to 96.",
         "m": 1
        },
        {
         "w": "$x = 6$",
         "r": "Subtract 48 and divide by 8.",
         "m": 1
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
       "w": "$x = 0$ or $2x - 7 = 0$ or $x + 4 = 0$",
       "r": "Set every factor equal to zero, including the $x$ in front."
      },
      {
       "w": "$x = 0$, $x = \\tfrac{7}{2}$, $x = -4$",
       "r": "Solve each one."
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
       "w": "$6x^3 - 15x^2 = 0$",
       "r": "Move everything to one side so that the other side is zero."
      },
      {
       "w": "$3x^2(2x - 5) = 0$",
       "r": "The GCF of $6x^3$ and $15x^2$ is $3x^2$."
      },
      {
       "w": "$3x^2 = 0$ or $2x - 5 = 0$",
       "r": "Zero-product property."
      }
     ],
     "ans": "$x = 0$ or $x = \\tfrac{5}{2}$"
    },
    {
     "k": "trap",
     "h": "Watch out: do not divide by the variable",
     "t": "Dividing $x^2 = 4x$ by $x$ gives $x = 4$ and loses the solution $x = 0$. Move everything to one side and factor instead: $x(x - 4) = 0$."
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
       "ok": false
      },
      {
       "t": "Because there is only one solution",
       "fb": "This equation has two solutions, $x = 4$ and $x = -1$.",
       "ok": false
      },
      {
       "t": "Two numbers can multiply to $6$ without either being $6$",
       "fb": "For example $2 \\times 3$. Only a product of zero forces one factor to have a set value.",
       "ok": true
      },
      {
       "t": "Because the factors are both linear",
       "fb": "The method needs a zero on one side, whatever the factors are.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^2 - 3x - 4 = 0$, so $(x-4)(x+1) = 0$",
       "r": "Make one side zero first."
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
       "ok": false
      },
      {
       "t": "Subtract $9x$ from both sides",
       "fb": "With zero on one side you can factor out $x$ and keep both solutions.",
       "ok": true
      },
      {
       "t": "Set $x = 9x$",
       "fb": "That is not a step that follows from the equation.",
       "ok": false
      },
      {
       "t": "Divide both sides by $x$",
       "fb": "This loses the solution $x = 0$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x(x - 9) = 0$",
       "r": "Then $x = 0$ or $x = 9$."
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
       "ok": false
      },
      {
       "t": "$2x^2y$",
       "fb": "$3$ also divides both numbers.",
       "ok": false
      },
      {
       "t": "$6x^4y^3$",
       "fb": "Those are the highest powers. $x^4$ does not divide $18x^2y^3$.",
       "ok": false
      },
      {
       "t": "$6x^2y$",
       "fb": "Take the largest common number and the lowest power of each shared variable.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$12x^4y = 6x^2y \\cdot 2x^2$ and $18x^2y^3 = 6x^2y \\cdot 3y^2$",
       "r": "Check by dividing."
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
       "ok": false
      },
      {
       "t": "At $x = -3$ and $x = 5$",
       "fb": "Each crossing is where one factor is zero.",
       "ok": true
      },
      {
       "t": "At $x = -15$",
       "fb": "That is the value of $p(0)$, where the graph crosses the $y$-axis.",
       "ok": false
      },
      {
       "t": "At $x = 3$ and $x = -5$",
       "fb": "The solution of $x + 3 = 0$ is $-3$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x + 3 = 0$ or $x - 5 = 0$",
       "r": "Read the roots from the factors."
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
         "w": "$x - 8 = 0$ or $x + 1 = 0$",
         "r": "Zero-product property.",
         "m": 1
        },
        {
         "w": "$x = 8$ or $x = -1$",
         "r": "Solve each.",
         "m": 1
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
         "w": "$3x + 2 = 0$ or $2x - 9 = 0$",
         "r": "Zero-product property.",
         "m": 1
        },
        {
         "w": "$x = -\\tfrac{2}{3}$ or $x = \\tfrac{9}{2}$",
         "r": "Solve each.",
         "m": 1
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
         "w": "GCF is $4x$",
         "r": "The largest common number is 4 and every term has $x$.",
         "m": 1
        },
        {
         "w": "$4x(2x^2 - 5x + 1)$",
         "r": "Divide each term by $4x$, and keep the $+1$.",
         "m": 1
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
         "w": "$5x^2 + 35x = 0$",
         "r": "Make one side zero.",
         "m": 1
        },
        {
         "w": "$5x(x + 7) = 0$",
         "r": "Factor out $5x$.",
         "m": 1
        },
        {
         "w": "$x = 0$ or $x = -7$",
         "r": "Set each factor to zero.",
         "m": 1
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
     "stem": "The height of a ball $t$ seconds after it is thrown is $h(t) = 20t - 5t^2$ meters.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "When is the ball at ground level?",
       "sol": [
        {
         "w": "$20t - 5t^2 = 0$",
         "r": "Ground level means height zero.",
         "m": 1
        },
        {
         "w": "$5t(4 - t) = 0$",
         "r": "Factor out $5t$.",
         "m": 1
        },
        {
         "w": "$t = 0$ or $t = 4$",
         "r": "Both make sense: the throw and the landing.",
         "m": 1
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
         "w": "The product is $15$, not $0$, so the zero-product property does not apply.",
         "r": "Name the error.",
         "m": 1
        },
        {
         "w": "$-5(t - 1)(t - 3) = 0$",
         "r": "Make one side zero and factor.",
         "m": 1
        },
        {
         "w": "$t = 1$ or $t = 3$",
         "r": "Once on the way up and once on the way down.",
         "m": 1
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
       "w": "Multiply to $20$, add to $-9$",
       "r": "The product is positive and the sum negative, so both numbers are negative."
      },
      {
       "w": "$-4$ and $-5$",
       "r": "$(-4)(-5) = 20$ and $-4 + (-5) = -9$."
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
       "w": "$x^2 + 3x - 28 = 0$",
       "r": "Make one side zero."
      },
      {
       "w": "$(x + 7)(x - 4) = 0$",
       "r": "$7 \\times (-4) = -28$ and $7 + (-4) = 3$."
      },
      {
       "w": "$x = -7$ or $x = 4$",
       "r": "Set each factor to zero."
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
       "ok": false
      },
      {
       "t": "A product of $-2$ and a sum of $-24$",
       "fb": "The product and the sum are the other way around.",
       "ok": false
      },
      {
       "t": "A product of $-24$ and a sum of $2$",
       "fb": "Keep the sign of the $x$-term.",
       "ok": false
      },
      {
       "t": "A product of $-24$ and a sum of $-2$",
       "fb": "The constant gives the product and the coefficient of $x$ gives the sum.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$-6$ and $4$, so $(x - 6)(x + 4)$",
       "r": "Check the sum: $-6 + 4 = -2$."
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
       "ok": false
      },
      {
       "t": "$(x - 2)(x - 6)$",
       "fb": "This has product $12$ but sum $-8$.",
       "ok": false
      },
      {
       "t": "$(x + 3)(x + 4)$",
       "fb": "This gives $+7x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^2 - 3x - 4x + 12$",
       "r": "Expanding checks the answer."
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
       "ok": false
      },
      {
       "t": "Both are negative",
       "fb": "Two negatives give a positive product.",
       "ok": false
      },
      {
       "t": "They have opposite signs",
       "fb": "A negative product needs one positive and one negative number.",
       "ok": true
      },
      {
       "t": "One of them is zero",
       "fb": "Then the product would be 0.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$pq = -15 < 0$",
       "r": "So $p$ and $q$ differ in sign."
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
       "ok": false
      },
      {
       "t": "$x^2 + 8x + 7$",
       "fb": "$1 \\times 7 = 7$ and $1 + 7 = 8$.",
       "ok": false
      },
      {
       "t": "$x^2 - 6x - 7$",
       "fb": "$-7$ and $1$ work.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "No integers have product $7$ and sum $5$",
       "r": "So it does not factor over the integers."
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
         "w": "Product $21$, sum $10$: $3$ and $7$",
         "r": "Find the pair.",
         "m": 1
        },
        {
         "w": "$(x + 3)(x + 7)$",
         "r": "Write the factors.",
         "m": 1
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
         "w": "Product $-30$, sum $1$: $6$ and $-5$",
         "r": "The larger size is positive.",
         "m": 1
        },
        {
         "w": "$(x + 6)(x - 5)$",
         "r": "Write the factors.",
         "m": 1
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
         "w": "$-3$ and $-8$",
         "r": "Product $24$, sum $-11$.",
         "m": 1
        },
        {
         "w": "$(x - 3)(x - 8) = 0$",
         "r": "Factor.",
         "m": 1
        },
        {
         "w": "$x = 3$ or $x = 8$",
         "r": "Zero-product property.",
         "m": 1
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
         "w": "$x^2 - x - 6 = 14$",
         "r": "Expand the left side first.",
         "m": 1
        },
        {
         "w": "$x^2 - x - 20 = 0$, so $(x - 5)(x + 4) = 0$",
         "r": "Make one side zero and factor.",
         "m": 1
        },
        {
         "w": "$x = 5$ or $x = -4$",
         "r": "Solve.",
         "m": 1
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
     "stem": "A rectangle is $5$ m longer than it is wide, and its area is $84$ m².",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write and solve a quadratic equation for the width $w$.",
       "sol": [
        {
         "w": "$w^2 + 5w - 84 = 0$",
         "r": "Area is width times length: $w(w + 5) = 84$.",
         "m": 1
        },
        {
         "w": "$(w + 12)(w - 7) = 0$",
         "r": "Factor.",
         "m": 1
        },
        {
         "w": "$w = -12$ or $w = 7$",
         "r": "Solve.",
         "m": 1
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
         "w": "$2(7 + 12) = 38$",
         "r": "The length is $7 + 5 = 12$.",
         "m": 1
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
       "w": "$x^2(x + 2) - 5(x + 2)$",
       "r": "Factor each pair. Take out $-5$, not $5$, so the brackets match."
      },
      {
       "w": "$(x + 2)(x^2 - 5)$",
       "r": "$(x + 2)$ is common to both."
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
       "w": "$ac = -18$, $b = 7$: the numbers are $9$ and $-2$",
       "r": "$9 \\times (-2) = -18$ and $9 - 2 = 7$."
      },
      {
       "w": "$6x^2 + 9x - 2x - 3$",
       "r": "Split $7x$ into $9x - 2x$."
      },
      {
       "w": "$3x(2x + 3) - 1(2x + 3)$",
       "r": "Group each pair."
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
       "w": "$ac = -6$: use $-6$ and $1$",
       "r": "They add to $-5$."
      },
      {
       "w": "$2x(x - 3) + 1(x - 3) = 0$",
       "r": "Split and group."
      },
      {
       "w": "$(x - 3)(2x + 1) = 0$",
       "r": "Factor out $(x - 3)$."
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
       "ok": false
      },
      {
       "t": "A product of $-8$ and a sum of $-10$",
       "fb": "With $a \\ne 1$ you use $ac$, not $c$ alone.",
       "ok": false
      },
      {
       "t": "A product of $-24$ and a sum of $-10$",
       "fb": "The product is $ac$, which is $3 \\times (-8)$.",
       "ok": true
      },
      {
       "t": "A product of $24$ and a sum of $10$",
       "fb": "Keep the signs.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$-12$ and $2$",
       "r": "Split the middle term with these, and group to get $(x - 4)(3x + 2)$."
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
       "ok": false
      },
      {
       "t": "$x(x^2 - 3x) - 4(x + 12)$",
       "fb": "The second group does not factor like that.",
       "ok": false
      },
      {
       "t": "$x^2(x - 3) + 4(x - 3)$",
       "fb": "This gives $+4x - 12$.",
       "ok": false
      },
      {
       "t": "$x^2(x - 3) - 4(x - 3)$",
       "fb": "Taking out $-4$ turns $+12$ into $-3$ inside the bracket.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$(x - 3)(x^2 - 4)$",
       "r": "The bracket is now common."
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
       "ok": false
      },
      {
       "t": "$2x + 4$",
       "fb": "This has a common factor of 2, but the trinomial does not.",
       "ok": false
      },
      {
       "t": "$2x + 1$",
       "fb": "$(2x + 1)(x + 4) = 2x^2 + 9x + 4$.",
       "ok": true
      },
      {
       "t": "$x + 2$",
       "fb": "Putting $x = -2$ into the trinomial gives $-6$, not $0$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$ac = 8$: $8$ and $1$",
       "r": "$2x^2 + 8x + x + 4$."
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
       "ok": false
      },
      {
       "t": "The factored form is $(x + 3)(x + 4)$",
       "fb": "The brackets are different, so there is no common factor.",
       "ok": false
      },
      {
       "t": "You should multiply the brackets together",
       "fb": "That would just undo the work.",
       "ok": false
      },
      {
       "t": "This grouping has not worked yet, so check signs or reorder terms",
       "fb": "The two brackets must be identical before they can be factored out.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$(x+4) \\ne (x-4)$",
       "r": "Grouping needs matching brackets."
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
         "w": "$x^2(x + 4) + 3(x + 4)$",
         "r": "Factor each pair.",
         "m": 2
        },
        {
         "w": "$(x + 4)(x^2 + 3)$",
         "r": "Take out the common bracket.",
         "m": 1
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
         "w": "$2x(y + 3) - 5(y + 3)$",
         "r": "Watch the signs in the second pair.",
         "m": 1
        },
        {
         "w": "$(y + 3)(2x - 5)$",
         "r": "Take out the common bracket.",
         "m": 1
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
         "w": "$ac = -30$: $15$ and $-2$",
         "r": "They add to $13$.",
         "m": 1
        },
        {
         "w": "$5x(x + 3) - 2(x + 3)$",
         "r": "Split and group.",
         "m": 1
        },
        {
         "w": "$(x + 3)(5x - 2)$",
         "r": "Factor.",
         "m": 1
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
         "w": "$ac = 12$: $-2$ and $-6$",
         "r": "Both negative.",
         "m": 1
        },
        {
         "w": "$(2x - 1)(2x - 3) = 0$",
         "r": "Split, group and factor.",
         "m": 1
        },
        {
         "w": "$x = \\tfrac{1}{2}$ or $x = \\tfrac{3}{2}$",
         "r": "Set each factor to zero.",
         "m": 1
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
         "w": "$2(6x^2 - x - 2)$",
         "r": "Take out the GCF first.",
         "m": 1
        },
        {
         "w": "$ac = -12$: $3$ and $-4$",
         "r": "They add to $-1$.",
         "m": 1
        },
        {
         "w": "$3x(2x + 1) - 2(2x + 1)$",
         "r": "Split and group.",
         "m": 1
        },
        {
         "w": "$2(2x + 1)(3x - 2)$",
         "r": "Keep the 2 in front.",
         "m": 1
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
         "w": "$(2x + 1)(x + 5)$ or $(2x + 5)(x + 1)$",
         "r": "Try the factor pairs of 5.",
         "m": 1
        },
        {
         "w": "$k = 11$ or $k = 7$",
         "r": "Either value is correct.",
         "m": 1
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
     "t": "These are the special products read backwards.\n\n$$a^2 - b^2 = (a+b)(a-b)$$\n\n$$a^2 + 2ab + b^2 = (a+b)^2$$\n\n$$a^2 - 2ab + b^2 = (a-b)^2$$\n\nA **sum** of squares, such as $x^2 + 9$, does not factor with real numbers."
    },
    {
     "k": "ex",
     "h": "A difference of squares",
     "t": "Factor $49x^2 - 16$.",
     "sol": [
      {
       "w": "$(7x)^2 - 4^2$",
       "r": "Write both terms as squares."
      },
      {
       "w": "$(7x + 4)(7x - 4)$",
       "r": "Use $a^2 - b^2 = (a+b)(a-b)$."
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
       "w": "$(3x)^2$ and $5^2$",
       "r": "The first and last terms are squares."
      },
      {
       "w": "$2(3x)(5) = 30x$",
       "r": "The middle term is twice the product, so the pattern fits."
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
       "w": "$4x^2 - 81 = 0$",
       "r": "Make one side zero."
      },
      {
       "w": "$(2x - 9)(2x + 9) = 0$",
       "r": "Difference of squares."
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
       "ok": false
      },
      {
       "t": "$25x^2 - 35$",
       "fb": "$35$ is not a perfect square.",
       "ok": false
      },
      {
       "t": "$25x^2 - 36$",
       "fb": "Both terms are squares and they are subtracted.",
       "ok": true
      },
      {
       "t": "$x^3 - 36$",
       "fb": "$x^3$ is not a square of a polynomial.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(5x - 6)(5x + 6)$",
       "r": "Apply the pattern."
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
       "ok": false
      },
      {
       "t": "$(x + 8)^2$",
       "fb": "This gives $x^2 + 16x + 64$.",
       "ok": false
      },
      {
       "t": "$(x - 8)^2$",
       "fb": "This gives $x^2 - 16x + 64$.",
       "ok": false
      },
      {
       "t": "$(x - 8)(x + 8)$",
       "fb": "The middle terms cancel, leaving $x^2 - 64$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt{64} = 8$",
       "r": "Use $a = x$ and $b = 8$."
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
       "ok": false
      },
      {
       "t": "$k = 14$ only",
       "fb": "$(x - 7)^2$ also works.",
       "ok": false
      },
      {
       "t": "$k = 7$",
       "fb": "The middle term is twice the product.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x \\pm 7)^2 = x^2 \\pm 14x + 49$",
       "r": "Expand both squares."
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
       "ok": false
      },
      {
       "t": "There are no solutions",
       "fb": "$x = 3$ works.",
       "ok": false
      },
      {
       "t": "Every $x$ is a solution",
       "fb": "Try $x = 0$: $9 \\ne 0$.",
       "ok": false
      },
      {
       "t": "There is exactly one solution, $x = 3$",
       "fb": "Both factors are the same, so they give the same value. The graph touches the axis once.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x - 3 = 0$",
       "r": "A repeated root."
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
         "w": "$x^2 - 10^2$",
         "r": "Both are squares.",
         "m": 1
        },
        {
         "w": "$(x - 10)(x + 10)$",
         "r": "Apply the pattern.",
         "m": 1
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
         "w": "$2(x)(8) = 16x$",
         "r": "The pattern fits.",
         "m": 1
        },
        {
         "w": "$(x + 8)^2$",
         "r": "Write it as a square.",
         "m": 1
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
         "w": "$(6x)^2 - (5y)^2$",
         "r": "Write as squares.",
         "m": 1
        },
        {
         "w": "$(6x - 5y)(6x + 5y)$",
         "r": "Difference of squares.",
         "m": 1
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
         "w": "$(4x)^2 - 2(4x)(3) + 3^2$",
         "r": "Recognize the pattern.",
         "m": 1
        },
        {
         "w": "$(4x - 3)^2 = 0$",
         "r": "Factor.",
         "m": 1
        },
        {
         "w": "$x = \\tfrac{3}{4}$",
         "r": "One repeated solution.",
         "m": 1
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
         "w": "$(53 - 47)(53 + 47)$",
         "r": "Use the pattern.",
         "m": 1
        },
        {
         "w": "$6 \\times 100 = 600$",
         "r": "A simple product.",
         "m": 1
        }
       ],
       "ans": "$600$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A square of side $5$ cm is cut from a square of side $x$ cm. The remaining area is $56$ cm². Write an equation and find $x$.",
       "sol": [
        {
         "w": "$x^2 - 25 = 56$",
         "r": "Area left over.",
         "m": 1
        },
        {
         "w": "$(x - 9)(x + 9) = 0$",
         "r": "Make one side zero and factor.",
         "m": 1
        },
        {
         "w": "$x = 9$",
         "r": "A length is positive.",
         "m": 1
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
       "w": "$u^2 - 5u + 4 = (u - 1)(u - 4)$",
       "r": "Let $u = x^2$."
      },
      {
       "w": "$(x^2 - 1)(x^2 - 4)$",
       "r": "Put $x^2$ back."
      },
      {
       "w": "$(x-1)(x+1)(x-2)(x+2)$",
       "r": "Each bracket is a difference of squares."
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
       "w": "$u^2 - 6u + 8 = (u - 2)(u - 4)$",
       "r": "Let $u = x + 3$."
      },
      {
       "w": "$(x + 3 - 2)(x + 3 - 4)$",
       "r": "Put the bracket back."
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
       "w": "$3(x^4 - 16)$",
       "r": "GCF first."
      },
      {
       "w": "$3(x^2 - 4)(x^2 + 4)$",
       "r": "Difference of squares."
      },
      {
       "w": "$3(x - 2)(x + 2)(x^2 + 4)$",
       "r": "$x^2 - 4$ factors again. $x^2 + 4$ does not."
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
       "ok": false
      },
      {
       "t": "Divide by $x$",
       "fb": "That changes the expression.",
       "ok": false
      },
      {
       "t": "Factor out $2x$",
       "fb": "The GCF comes first and reveals a difference of squares.",
       "ok": true
      },
      {
       "t": "Split the middle term",
       "fb": "There is no middle term.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2x(x^2 - 9) = 2x(x - 3)(x + 3)$",
       "r": "Then factor again."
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
       "ok": false
      },
      {
       "t": "$u = x^2$",
       "fb": "Then $x^3$ is not a whole power of $u$.",
       "ok": false
      },
      {
       "t": "$u = x^3$",
       "fb": "Then $u^2 = x^6$ and the equation is $u^2 - 7u - 8 = 0$.",
       "ok": true
      },
      {
       "t": "$u = x^6$",
       "fb": "Then $x^3$ is $\\sqrt{u}$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(u - 8)(u + 1) = 0$",
       "r": "So $x^3 = 8$ or $x^3 = -1$."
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
       "ok": false
      },
      {
       "t": "$(x^2 - 9)(x^2 + 9)$",
       "fb": "$x^2 - 9$ still factors.",
       "ok": false
      },
      {
       "t": "$4(x^2 - 9)$",
       "fb": "$x^2 - 9$ still factors.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^4 - 81 = (x^2 - 9)(x^2 + 9)$",
       "r": "Then factor $x^2 - 9$."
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
       "ok": false
      },
      {
       "t": "$0$",
       "fb": "$x = 2$ works: $16 - 12 - 4 = 0$.",
       "ok": false
      },
      {
       "t": "$4$",
       "fb": "$x^2 = -1$ has no real solution.",
       "ok": false
      },
      {
       "t": "$2$",
       "fb": "$u = 4$ or $u = -1$. Only $x^2 = 4$ has real solutions, $x = \\pm 2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$(x^2 - 4)(x^2 + 1) = 0$",
       "r": "$x^2 + 1$ is never zero for real $x$."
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
         "w": "$5(x^2 - 9)$",
         "r": "GCF.",
         "m": 1
        },
        {
         "w": "$5(x - 3)(x + 3)$",
         "r": "Difference of squares.",
         "m": 2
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
         "w": "$2x(x^2 + 6x + 9)$",
         "r": "GCF.",
         "m": 1
        },
        {
         "w": "$2x(x + 3)^2$",
         "r": "Perfect square trinomial.",
         "m": 2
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
         "w": "$u^2 - 10u + 9 = 0$ with $u = x^2$",
         "r": "Substitute.",
         "m": 1
        },
        {
         "w": "$(u - 1)(u - 9) = 0$",
         "r": "Factor.",
         "m": 1
        },
        {
         "w": "$x^2 = 1$ or $x^2 = 9$",
         "r": "Put $x^2$ back.",
         "m": 1
        },
        {
         "w": "$x = \\pm 1$, $x = \\pm 3$",
         "r": "Take both roots.",
         "m": 1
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
         "w": "$(2x - 1)^2 - 5^2$",
         "r": "Difference of squares with a bracket.",
         "m": 1
        },
        {
         "w": "$(2x - 6)(2x + 4)$",
         "r": "Apply the pattern.",
         "m": 1
        },
        {
         "w": "$4(x - 3)(x + 2)$",
         "r": "Take out both factors of 2.",
         "m": 1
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
         "w": "$x(x^4 - 16)$",
         "r": "GCF.",
         "m": 1
        },
        {
         "w": "$x(x^2 - 4)(x^2 + 4)$",
         "r": "Difference of squares.",
         "m": 1
        },
        {
         "w": "$x(x - 2)(x + 2)(x^2 + 4)$",
         "r": "Factor $x^2 - 4$ again.",
         "m": 2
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
         "w": "$x^5 - 16x = 0$, then use part (a)",
         "r": "Make one side zero.",
         "m": 1
        },
        {
         "w": "$x = 0$, $x = 2$, $x = -2$",
         "r": "$x^2 + 4$ is never zero.",
         "m": 1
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
       "w": "$x \\ne 0$",
       "r": "The denominator $x$ cannot be zero."
      },
      {
       "w": "$x^2 = 36$",
       "r": "Cross multiply."
      },
      {
       "w": "$(x - 6)(x + 6) = 0$",
       "r": "Make one side zero and factor."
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
       "w": "$x(x + 2) = 24$",
       "r": "Cross multiply."
      },
      {
       "w": "$x^2 + 2x - 24 = 0$",
       "r": "Make one side zero."
      },
      {
       "w": "$(x + 6)(x - 4) = 0$",
       "r": "Factor."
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
       "w": "$x \\ne 3$",
       "r": "Note the restriction first."
      },
      {
       "w": "$x^2 = 9$",
       "r": "The denominators match, so the numerators are equal."
      },
      {
       "w": "$x = 3$ or $x = -3$",
       "r": "Solve."
      },
      {
       "w": "Reject $x = 3$.",
       "r": "It makes the denominator zero."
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
       "ok": false
      },
      {
       "t": "$x \\ne 5$",
       "fb": "$5$ is a numerator.",
       "ok": false
      },
      {
       "t": "$x \\ne 2$",
       "fb": "That value makes the denominator zero.",
       "ok": true
      },
      {
       "t": "$x \\ne 0$",
       "fb": "$x = 0$ only appears in a numerator.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x - 2 \\ne 0$",
       "r": "So $x \\ne 2$."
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
       "ok": false
      },
      {
       "t": "$x^2 = 2(x + 4)$",
       "fb": "Each numerator multiplies the other denominator, with brackets kept.",
       "ok": true
      },
      {
       "t": "$x^2 = 2x + 4$",
       "fb": "The $2$ multiplies the whole of $x + 4$.",
       "ok": false
      },
      {
       "t": "$2x = x(x + 4)$",
       "fb": "The wrong pairs were multiplied.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^2 - 2x - 8 = 0$",
       "r": "Then factor to get $x = 4$ or $x = -2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p8-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why is cross multiplying allowed?",
     "opts": [
      {
       "t": "It multiplies both sides by the same nonzero quantity, $bd$",
       "fb": "That keeps the equation true and clears the fractions.",
       "ok": true
      },
      {
       "t": "It works for any two expressions joined by addition",
       "fb": "It needs one fraction on each side of an equals sign.",
       "ok": false
      },
      {
       "t": "It removes the need to check restrictions",
       "fb": "Restrictions still have to be checked.",
       "ok": false
      },
      {
       "t": "It swaps the numerators and denominators",
       "fb": "That is not what happens.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{a}{b}\\cdot bd = \\dfrac{c}{d}\\cdot bd$",
       "r": "Which gives $ad = bc$."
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
       "ok": false
      },
      {
       "t": "Only $x = 5$",
       "fb": "That is the value that must be removed.",
       "ok": false
      },
      {
       "t": "Only $x = 1$",
       "fb": "$x = 5$ makes a denominator zero, so it is rejected.",
       "ok": true
      },
      {
       "t": "Both",
       "fb": "One of them cannot be substituted into the original.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$5 - 5 = 0$",
       "r": "Division by zero is undefined."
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
         "w": "$x^2 = 100$",
         "r": "Cross multiply.",
         "m": 1
        },
        {
         "w": "$(x - 10)(x + 10) = 0$",
         "r": "Factor.",
         "m": 1
        },
        {
         "w": "$x = 10$ or $x = -10$",
         "r": "Both are allowed.",
         "m": 1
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
         "w": "$(x - 1)(x + 7) = 20$, with $x \\ne -7$",
         "r": "Cross multiply and keep brackets.",
         "m": 1
        },
        {
         "w": "$x^2 + 6x - 27 = 0$",
         "r": "Expand and make one side zero.",
         "m": 1
        },
        {
         "w": "$(x + 9)(x - 3) = 0$",
         "r": "Factor.",
         "m": 1
        },
        {
         "w": "$x = -9$ or $x = 3$",
         "r": "Both are allowed.",
         "m": 1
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
         "w": "$x \\ne 4$",
         "r": "State the restriction.",
         "m": 1
        },
        {
         "w": "$x^2 - 2x - 8 = 0$",
         "r": "Equate numerators and make one side zero.",
         "m": 1
        },
        {
         "w": "$(x - 4)(x + 2) = 0$",
         "r": "Factor.",
         "m": 1
        },
        {
         "w": "$x = -2$; reject $x = 4$",
         "r": "It makes the denominator zero.",
         "m": 1
        }
       ],
       "ans": "$x = -2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Two triangles are similar. Sides of length $x$ and $4$ on the small triangle match sides of length $x + 6$ and $2x + 2$ on the large one. Write a proportion and solve it for $x$.",
       "sol": [
        {
         "w": "$\\dfrac{x}{x + 6} = \\dfrac{4}{2x + 2}$",
         "r": "Match corresponding sides.",
         "m": 1
        },
        {
         "w": "$2x^2 - 2x - 24 = 0$, so $(x - 4)(x + 3) = 0$",
         "r": "Cross multiply and factor.",
         "m": 1
        },
        {
         "w": "$x = 4$",
         "r": "A length is positive.",
         "m": 1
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
       "w": "$(x + 1)^2 = 9$",
       "r": "Add 18, then divide by 2."
      },
      {
       "w": "$x + 1 = \\pm 3$",
       "r": "Take both square roots."
      }
     ],
     "ans": "$x = 2$ or $x = -4$"
    },
    {
     "k": "text",
     "h": "Completing the square",
     "t": "To turn $x^2 + bx$ into a square, add $\\left(\\dfrac{b}{2}\\right)^2$:\n\n$$x^2 + bx + \\left(\\tfrac{b}{2}\\right)^2 = \\left(x + \\tfrac{b}{2}\\right)^2$$\n\nWhatever you add to one side you must add to the other.\n\n[[desmos square]]"
    },
    {
     "k": "ex",
     "h": "Complete the square",
     "t": "Solve $x^2 + 6x - 2 = 0$.",
     "sol": [
      {
       "w": "$x^2 + 6x = 2$",
       "r": "Move the constant."
      },
      {
       "w": "$x^2 + 6x + 9 = 11$",
       "r": "Half of 6 is 3, and $3^2 = 9$. Add it to both sides."
      },
      {
       "w": "$(x + 3)^2 = 11$",
       "r": "The left side is now a square."
      },
      {
       "w": "$x + 3 = \\pm\\sqrt{11}$",
       "r": "Take both roots."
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
       "w": "$x^2 - 4x = -\\tfrac{3}{2}$",
       "r": "Divide by 2 and move the constant."
      },
      {
       "w": "$(x - 2)^2 = \\tfrac{5}{2}$",
       "r": "Add $(-2)^2 = 4$ to both sides."
      },
      {
       "w": "$x = 2 \\pm \\sqrt{\\tfrac{5}{2}}$",
       "r": "Take both roots."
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
       "ok": false
      },
      {
       "t": "$5$",
       "fb": "Square the half.",
       "ok": false
      },
      {
       "t": "$100$",
       "fb": "Halve before squaring.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^2 - 10x + 25 = (x - 5)^2$",
       "r": "Check by expanding."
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
       "ok": false
      },
      {
       "t": "$x = 9$ or $x = -5$",
       "fb": "$x - 2 = \\pm 7$, then add 2.",
       "ok": true
      },
      {
       "t": "$x = 9$ only",
       "fb": "Do not forget the negative root.",
       "ok": false
      },
      {
       "t": "$x = 5$ or $x = -9$",
       "fb": "Add 2 to $\\pm 7$, do not subtract it.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x - 2 = \\pm 7$",
       "r": "Two equations."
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
       "ok": false
      },
      {
       "t": "Two",
       "fb": "That needs a positive right side.",
       "ok": false
      },
      {
       "t": "Infinitely many",
       "fb": "Only an identity has that.",
       "ok": false
      },
      {
       "t": "None",
       "fb": "A real square is never negative.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$(x+4)^2 \\ge 0 > -9$",
       "r": "The left side cannot equal the right."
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
       "ok": false
      },
      {
       "t": "$10$",
       "fb": "That is the $y$-intercept.",
       "ok": false
      },
      {
       "t": "$-4$",
       "fb": "That is the $x$-value where the minimum happens.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x+4)^2 \\ge 0$",
       "r": "So $y \\ge -6$."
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
         "w": "$x^2 = 27$",
         "r": "Isolate the square.",
         "m": 1
        },
        {
         "w": "$x = \\pm 3\\sqrt{3}$",
         "r": "Simplify the root.",
         "m": 1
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
         "w": "$(x - 4)^2 = 25$",
         "r": "Divide by 3.",
         "m": 1
        },
        {
         "w": "$x - 4 = \\pm 5$",
         "r": "Both roots.",
         "m": 1
        },
        {
         "w": "$x = 9$ or $x = -1$",
         "r": "Add 4.",
         "m": 1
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
         "w": "$x^2 - 8x = -5$",
         "r": "Move the constant.",
         "m": 1
        },
        {
         "w": "$x^2 - 8x + 16 = 11$",
         "r": "Add $(-4)^2$ to both sides.",
         "m": 1
        },
        {
         "w": "$(x - 4)^2 = 11$",
         "r": "Factor the left.",
         "m": 1
        },
        {
         "w": "$x = 4 \\pm \\sqrt{11}$",
         "r": "Take both roots.",
         "m": 1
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
         "w": "$x^2 + 4x = \\tfrac{4}{3}$",
         "r": "Divide by 3 and move the constant.",
         "m": 1
        },
        {
         "w": "$(x + 2)^2 = \\tfrac{4}{3} + 4$",
         "r": "Add $2^2$ to both sides.",
         "m": 2
        },
        {
         "w": "$(x + 2)^2 = \\tfrac{16}{3}$",
         "r": "Simplify.",
         "m": 1
        },
        {
         "w": "$x = -2 \\pm \\dfrac{4}{\\sqrt{3}}$",
         "r": "Take both roots.",
         "m": 1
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
     "t": "Completing the square on $ax^2 + bx + c = 0$ gives\n\n$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$\n\nThe equation must be in the form $ax^2 + bx + c = 0$ before you read $a$, $b$ and $c$.\n\nThe part under the root, $b^2 - 4ac$, is the **discriminant**.\n\n| Discriminant ¦ Real solutions ¦ The graph\n| Positive ¦ Two ¦ Crosses the $x$-axis twice\n| Zero ¦ One ¦ Touches the $x$-axis once\n| Negative ¦ None ¦ Does not reach the $x$-axis\n\n[[desmos disc]]"
    },
    {
     "k": "ex",
     "h": "Use the formula",
     "t": "Solve $2x^2 - 3x - 4 = 0$.",
     "sol": [
      {
       "w": "$a = 2$, $b = -3$, $c = -4$",
       "r": "Read them with their signs."
      },
      {
       "w": "$x = \\dfrac{3 \\pm \\sqrt{(-3)^2 - 4(2)(-4)}}{4}$",
       "r": "$-b = 3$."
      },
      {
       "w": "$x = \\dfrac{3 \\pm \\sqrt{41}}{4}$",
       "r": "$9 + 32 = 41$."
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
       "w": "$x = \\dfrac{-4 \\pm \\sqrt{16 + 12}}{2}$",
       "r": "$a = 1$, $b = 4$, $c = -3$."
      },
      {
       "w": "$\\sqrt{28} = 2\\sqrt{7}$",
       "r": "Take out the perfect square."
      },
      {
       "w": "$x = \\dfrac{-4 \\pm 2\\sqrt{7}}{2}$",
       "r": "Divide **both** terms by 2."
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
     "stem": "Before using the formula on $3x^2 = 5x - 1$, what should you write?",
     "opts": [
      {
       "t": "$3x^2 + 5x + 1 = 0$",
       "fb": "$5x$ becomes $-5x$ when it moves left.",
       "ok": false
      },
      {
       "t": "$3x^2 + 5x - 1 = 0$",
       "fb": "Signs change when terms cross the equals sign.",
       "ok": false
      },
      {
       "t": "$3x^2 - 5x - 1 = 0$",
       "fb": "The $-1$ becomes $+1$.",
       "ok": false
      },
      {
       "t": "$3x^2 - 5x + 1 = 0$",
       "fb": "Then $a = 3$, $b = -5$, $c = 1$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$3x^2 - 5x + 1 = 0$",
       "r": "Standard form."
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
       "ok": false
      },
      {
       "t": "$6$",
       "fb": "$b = -6$, so $-b = 6$.",
       "ok": true
      },
      {
       "t": "$36$",
       "fb": "That is $b^2$.",
       "ok": false
      },
      {
       "t": "$2$",
       "fb": "That is $c$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$-(-6) = 6$",
       "r": "Two negatives make a positive."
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
       "ok": false
      },
      {
       "t": "Cannot tell without solving",
       "fb": "The discriminant tells you.",
       "ok": false
      },
      {
       "t": "Two",
       "fb": "That needs a positive discriminant.",
       "ok": false
      },
      {
       "t": "None",
       "fb": "The discriminant is $16 - 28 = -12$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$b^2 - 4ac = -12 < 0$",
       "r": "No real roots."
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
       "ok": false
      },
      {
       "t": "$k = -16$",
       "fb": "The discriminant is $128$.",
       "ok": false
      },
      {
       "t": "$k = 64$",
       "fb": "The discriminant is negative.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$64 - 4k = 0$",
       "r": "Solve for $k$."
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
       "text": "Use the formula to solve $x^2 + 5x + 4 = 0$.",
       "sol": [
        {
         "w": "$x = \\dfrac{-5 \\pm \\sqrt{25 - 16}}{2}$",
         "r": "Substitute.",
         "m": 1
        },
        {
         "w": "$x = \\dfrac{-5 \\pm 3}{2}$",
         "r": "$\\sqrt{9} = 3$.",
         "m": 1
        },
        {
         "w": "$x = -1$ or $x = -4$",
         "r": "Both signs.",
         "m": 1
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
         "w": "$x = \\dfrac{6 \\pm \\sqrt{36 - 12}}{6}$",
         "r": "Substitute $a = 3$, $b = -6$, $c = 1$.",
         "m": 1
        },
        {
         "w": "$\\sqrt{24} = 2\\sqrt{6}$",
         "r": "Simplify the root.",
         "m": 1
        },
        {
         "w": "$x = \\dfrac{6 \\pm 2\\sqrt{6}}{6}$",
         "r": "Put it back.",
         "m": 1
        },
        {
         "w": "$x = \\dfrac{3 \\pm \\sqrt{6}}{3}$",
         "r": "Divide every term by 2.",
         "m": 1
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
         "w": "$5t^2 - 10t - 2 = 0$",
         "r": "Set $h = 0$ and multiply by $-1$.",
         "m": 1
        },
        {
         "w": "$t = \\dfrac{10 \\pm \\sqrt{140}}{10}$",
         "r": "$100 + 40 = 140$.",
         "m": 1
        },
        {
         "w": "$t = \\dfrac{5 \\pm \\sqrt{35}}{5}$",
         "r": "$\\sqrt{140} = 2\\sqrt{35}$.",
         "m": 1
        },
        {
         "w": "$t = \\dfrac{5 + \\sqrt{35}}{5}$",
         "r": "The other value is negative.",
         "m": 1
        }
       ],
       "ans": "$t = \\dfrac{5 + \\sqrt{35}}{5}$ seconds"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Does the stone ever reach $8$ meters? Use the discriminant.",
       "sol": [
        {
         "w": "$-5t^2 + 10t - 6 = 0$",
         "r": "Set $h = 8$ and make one side zero.",
         "m": 1
        },
        {
         "w": "$100 - 120 = -20 < 0$",
         "r": "There is no real time.",
         "m": 1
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
       "w": "$\\sqrt{-12} = i\\sqrt{12}$",
       "r": "Take out $i$ first."
      },
      {
       "w": "$i\\sqrt{4 \\cdot 3} = 2i\\sqrt{3}$",
       "r": "Simplify the root."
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
       "w": "$3 + 4i - 5 + 2i$",
       "r": "Change both signs."
      },
      {
       "w": "$(3 - 5) + (4 + 2)i$",
       "r": "Combine like terms."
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
       "w": "$8 - 2i + 12i - 3i^2$",
       "r": "Four products."
      },
      {
       "w": "$8 + 10i + 3$",
       "r": "$-3i^2 = -3(-1) = 3$."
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
       "ok": false
      },
      {
       "t": "$49i$",
       "fb": "Take the square root of 49.",
       "ok": false
      },
      {
       "t": "$-7$",
       "fb": "$(-7)^2 = 49$, not $-49$.",
       "ok": false
      },
      {
       "t": "$7i$",
       "fb": "$\\sqrt{-49} = \\sqrt{49}\\sqrt{-1}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$(7i)^2 = 49i^2 = -49$",
       "r": "Check by squaring."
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
       "ok": false
      },
      {
       "t": "$-3$",
       "fb": "The $3$ is squared too.",
       "ok": false
      },
      {
       "t": "$9$",
       "fb": "$i^2 = -1$.",
       "ok": false
      },
      {
       "t": "$-9$",
       "fb": "$9i^2 = 9(-1)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$3^2 \\cdot i^2 = -9$",
       "r": "Square both factors."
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
       "ok": false
      },
      {
       "t": "$i$",
       "fb": "That would need $i^2 = 1$.",
       "ok": false
      },
      {
       "t": "$-i$",
       "fb": "$i^3 = i^2 \\cdot i = -i$.",
       "ok": true
      },
      {
       "t": "$-1$",
       "fb": "That is $i^2$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$i^2\\cdot i = -1 \\cdot i$",
       "r": "Use $i^2 = -1$."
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
       "ok": false
      },
      {
       "t": "Zero",
       "fb": "It equals $17$.",
       "ok": false
      },
      {
       "t": "Imaginary with no real part",
       "fb": "The middle terms cancel, not the real part.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$16 - 4i + 4i - i^2 = 17$",
       "r": "Sum times difference."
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
         "w": "$\\sqrt{81}\\cdot\\sqrt{-1}$",
         "r": "Split.",
         "m": 1
        },
        {
         "w": "$9i$",
         "r": "Simplify.",
         "m": 1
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
         "w": "$\\sqrt{-18} = i\\sqrt{18}$",
         "r": "Take out $i$.",
         "m": 1
        },
        {
         "w": "$7 - 3\\sqrt{2}\\,i$",
         "r": "$\\sqrt{18} = 3\\sqrt{2}$.",
         "m": 1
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
         "w": "$(6 - 2) + (-5 + 9)i$",
         "r": "Combine like parts.",
         "m": 1
        },
        {
         "w": "$4 + 4i$",
         "r": "Simplify.",
         "m": 1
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
         "w": "$25 - 20i + 4i^2$",
         "r": "Square of a difference.",
         "m": 1
        },
        {
         "w": "$4i^2 = -4$",
         "r": "Use $i^2 = -1$.",
         "m": 1
        },
        {
         "w": "$21 - 20i$",
         "r": "Combine.",
         "m": 1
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
         "w": "$9 - 49i^2$",
         "r": "Sum times difference.",
         "m": 1
        },
        {
         "w": "$58$",
         "r": "$-49i^2 = 49$.",
         "m": 1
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
         "w": "Real parts and imaginary parts must match.",
         "r": "Two complex numbers are equal only then.",
         "m": 1
        },
        {
         "w": "$2x - 1 = 9$ gives $x = 5$",
         "r": "Real parts.",
         "m": 1
        },
        {
         "w": "$y + 3 = -4$ gives $y = -7$",
         "r": "Imaginary parts.",
         "m": 1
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
       "w": "$x = \\dfrac{4 \\pm \\sqrt{16 - 52}}{2}$",
       "r": "$a = 1$, $b = -4$, $c = 13$."
      },
      {
       "w": "$x = \\dfrac{4 \\pm \\sqrt{-36}}{2}$",
       "r": "The discriminant is $-36$."
      },
      {
       "w": "$x = \\dfrac{4 \\pm 6i}{2}$",
       "r": "$\\sqrt{-36} = 6i$."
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
       "w": "$x + 5 = \\pm\\sqrt{-8}$",
       "r": "Take both roots."
      },
      {
       "w": "$x + 5 = \\pm 2\\sqrt{2}\\,i$",
       "r": "$\\sqrt{-8} = 2\\sqrt{2}\\,i$."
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
       "ok": false
      },
      {
       "t": "One repeated real number",
       "fb": "That needs a discriminant of zero.",
       "ok": false
      },
      {
       "t": "Two different real numbers",
       "fb": "That needs a positive discriminant.",
       "ok": false
      },
      {
       "t": "Two complex conjugates",
       "fb": "The discriminant is $1 - 8 = -7$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$b^2 - 4ac = -7$",
       "r": "Negative."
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
       "ok": false
      },
      {
       "t": "$-6 \\pm 4i$",
       "fb": "The $-6$ must be divided too.",
       "ok": false
      },
      {
       "t": "$-3 \\pm 4$",
       "fb": "The $i$ stays.",
       "ok": false
      },
      {
       "t": "$-3 \\pm 4i$",
       "fb": "Divide both the real part and the imaginary part by 2.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{-6}{2} \\pm \\dfrac{8i}{2}$",
       "r": "Split the fraction."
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
       "ok": false
      },
      {
       "t": "Divide by $x$",
       "fb": "That does not isolate $x$.",
       "ok": false
      },
      {
       "t": "Say there are no solutions",
       "fb": "There are complex solutions.",
       "ok": false
      },
      {
       "t": "Write $x^2 = -25$ and take square roots",
       "fb": "There is no $x$-term, so roots work at once.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x = \\pm 5i$",
       "r": "Both roots."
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
       "ok": false
      },
      {
       "t": "$-3 - 2i$",
       "fb": "The real part is the same for both.",
       "ok": false
      },
      {
       "t": "$2 - 3i$",
       "fb": "The parts are not swapped.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Conjugate of $3 - 2i$ is $3 + 2i$",
       "r": "Change the sign of $i$."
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
         "w": "$x^2 = -64$",
         "r": "Isolate.",
         "m": 1
        },
        {
         "w": "$x = \\pm 8i$",
         "r": "Take both roots.",
         "m": 1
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
         "w": "$x^2 = -12$",
         "r": "Divide by 2.",
         "m": 1
        },
        {
         "w": "$x = \\pm\\sqrt{-12}$",
         "r": "Take both roots.",
         "m": 1
        },
        {
         "w": "$x = \\pm 2\\sqrt{3}\\,i$",
         "r": "Simplify.",
         "m": 1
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
         "w": "$x = \\dfrac{-6 \\pm \\sqrt{36 - 100}}{2}$",
         "r": "Substitute.",
         "m": 1
        },
        {
         "w": "$\\sqrt{-64} = 8i$",
         "r": "Use $i$.",
         "m": 1
        },
        {
         "w": "$x = \\dfrac{-6 \\pm 8i}{2}$",
         "r": "Put it together.",
         "m": 1
        },
        {
         "w": "$x = -3 \\pm 4i$",
         "r": "Divide both parts.",
         "m": 1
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
         "w": "$x = \\dfrac{2 \\pm \\sqrt{4 - 40}}{4}$",
         "r": "Substitute.",
         "m": 1
        },
        {
         "w": "$\\sqrt{-36} = 6i$",
         "r": "Simplify.",
         "m": 1
        },
        {
         "w": "$x = \\dfrac{2 \\pm 6i}{4}$",
         "r": "Put it together.",
         "m": 1
        },
        {
         "w": "$x = \\dfrac{1}{2} \\pm \\dfrac{3}{2}i$",
         "r": "Divide both parts.",
         "m": 1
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
         "w": "$(1 + 2i)^2 = -3 + 4i$",
         "r": "Square it.",
         "m": 1
        },
        {
         "w": "$-2(1 + 2i) = -2 - 4i$",
         "r": "Second term.",
         "m": 1
        },
        {
         "w": "$(-3 + 4i) + (-2 - 4i) + 5 = 0$",
         "r": "Add all three.",
         "m": 1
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
       "w": "$x + 2 = x^2$",
       "r": "Square both sides."
      },
      {
       "w": "$(x - 2)(x + 1) = 0$",
       "r": "Rearrange to $x^2 - x - 2 = 0$ and factor."
      },
      {
       "w": "$x = 2$: $\\sqrt{4} = 2$, true. $x = -1$: $\\sqrt{1} = 1 \\ne -1$, false.",
       "r": "Check each in the original."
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
       "w": "$2x - 1 = -27$",
       "r": "Cube both sides. A cube root can be negative."
      },
      {
       "w": "$x = -13$",
       "r": "Solve."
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
       "w": "$\\sqrt{3x + 1} = 4$",
       "r": "Isolate the root."
      },
      {
       "w": "$3x + 1 = 16$",
       "r": "Square both sides."
      }
     ],
     "ans": "$x = 5$"
    },
    {
     "k": "trap",
     "h": "Watch out: a square root is never negative",
     "t": "$\\sqrt{x} = -5$ has no real solution. You can see this before squaring."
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
       "ok": false
      },
      {
       "t": "Subtract $2$ from both sides",
       "fb": "The root should be alone before you square.",
       "ok": true
      },
      {
       "t": "Add $3$ to both sides",
       "fb": "The $3$ is inside the root.",
       "ok": false
      },
      {
       "t": "Divide by $2$",
       "fb": "The $2$ is added, not multiplied.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt{x-3} = 5$",
       "r": "Then square."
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
       "ok": false
      },
      {
       "t": "$x^2 - 16$",
       "fb": "That is $(x-4)(x+4)$.",
       "ok": false
      },
      {
       "t": "$x^2 - 8x + 16$",
       "fb": "A squared binomial has a middle term.",
       "ok": true
      },
      {
       "t": "$x^2 + 16$",
       "fb": "The middle term is missing.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x-4)(x-4)$",
       "r": "Multiply it out."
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
       "ok": false
      },
      {
       "t": "The squared equation has fewer solutions",
       "fb": "It can have more, never fewer.",
       "ok": false
      },
      {
       "t": "Two numbers that are opposites have the same square",
       "fb": "So the squared equation also holds where the two sides are opposites.",
       "ok": true
      },
      {
       "t": "Squaring makes numbers bigger",
       "fb": "That is not the reason.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3^2 = (-3)^2$",
       "r": "So check."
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
       "ok": false
      },
      {
       "t": "None",
       "fb": "A square root is never negative.",
       "ok": true
      },
      {
       "t": "One, $x = -3$",
       "fb": "At $x = -3$ the left side is $+1$.",
       "ok": false
      },
      {
       "t": "Infinitely many",
       "fb": "The two sides are never equal.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt{2x + 7} \\ge 0 > -1$",
       "r": "No solution."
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
         "w": "$x + 5 = 36$",
         "r": "Square.",
         "m": 1
        },
        {
         "w": "$x = 31$",
         "r": "Check: $\\sqrt{36} = 6$.",
         "m": 1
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
         "w": "$x - 4 = 8$",
         "r": "Cube.",
         "m": 1
        },
        {
         "w": "$x = 12$",
         "r": "Solve.",
         "m": 1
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
         "w": "$\\sqrt{x - 1} = 4$",
         "r": "Subtract 3, divide by 2.",
         "m": 1
        },
        {
         "w": "$x - 1 = 16$",
         "r": "Square.",
         "m": 1
        },
        {
         "w": "$x = 17$",
         "r": "Check: $2(4) + 3 = 11$.",
         "m": 1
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
         "w": "$4x + 9 = x + 24$",
         "r": "Square both sides.",
         "m": 1
        },
        {
         "w": "$x = 5$",
         "r": "Solve.",
         "m": 1
        },
        {
         "w": "$\\sqrt{29} = \\sqrt{29}$",
         "r": "Check.",
         "m": 1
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
         "w": "$2x + 3 = x^2$",
         "r": "Square.",
         "m": 1
        },
        {
         "w": "$(x - 3)(x + 1) = 0$",
         "r": "Rearrange and factor.",
         "m": 2
        },
        {
         "w": "$x = 3$ gives $\\sqrt{9} = 3$, true",
         "r": "Check.",
         "m": 1
        },
        {
         "w": "$x = -1$ gives $\\sqrt{1} = 1 \\ne -1$",
         "r": "It is extraneous.",
         "m": 1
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
         "w": "$x + 7 = x^2 - 10x + 25$",
         "r": "Square both sides.",
         "m": 1
        },
        {
         "w": "$(x - 9)(x - 2) = 0$",
         "r": "Rearrange and factor.",
         "m": 1
        },
        {
         "w": "$x = 9$; reject $x = 2$ since $x - 5 < 0$",
         "r": "Check.",
         "m": 1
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
     "t": "| Rule ¦ Example\n| $a^m \\cdot a^n = a^{m+n}$ ¦ $x^3 \\cdot x^4 = x^7$\n| $\\dfrac{a^m}{a^n} = a^{m-n}$ ¦ $\\dfrac{x^7}{x^2} = x^5$\n| $(a^m)^n = a^{mn}$ ¦ $(x^3)^4 = x^{12}$\n| $(ab)^n = a^n b^n$ ¦ $(2x)^3 = 8x^3$\n| $a^0 = 1$ ¦ $7^0 = 1$, for $a \\ne 0$\n| $a^{-n} = \\dfrac{1}{a^n}$ ¦ $5^{-2} = \\dfrac{1}{25}$\n\nZero and negative exponents follow from the pattern: each time the exponent drops by 1, you divide by the base once more."
    },
    {
     "k": "ex",
     "h": "A power of a product",
     "t": "Simplify $(3x^2y)^3$.",
     "sol": [
      {
       "w": "$3^3 (x^2)^3 y^3$",
       "r": "Raise every factor to the power."
      },
      {
       "w": "$27x^6y^3$",
       "r": "Multiply the exponents."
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
       "w": "$\\tfrac{1}{2}\\, x^{-3-2}\\, y^{2-(-1)}$",
       "r": "Divide the numbers and subtract exponents."
      },
      {
       "w": "$\\tfrac{1}{2} x^{-5} y^3$",
       "r": "Simplify the exponents."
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
       "ok": false
      },
      {
       "t": "$8x^{12}$",
       "fb": "The $2$ is cubed, and the exponents multiply.",
       "ok": true
      },
      {
       "t": "$8x^7$",
       "fb": "A power of a power multiplies exponents.",
       "ok": false
      },
      {
       "t": "$2x^{12}$",
       "fb": "The $2$ is inside the bracket, so it is cubed too.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2^3 (x^4)^3$",
       "r": "Apply to each factor."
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
       "ok": false
      },
      {
       "t": "$-1$",
       "fb": "The bracket includes the minus sign.",
       "ok": false
      },
      {
       "t": "$-5$",
       "fb": "That is the power $1$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$a^0 = 1$, $a \\ne 0$",
       "r": "The rule applies."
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
       "ok": false
      },
      {
       "t": "$\\dfrac{1}{6}$",
       "fb": "$3^2 = 9$, not $6$.",
       "ok": false
      },
      {
       "t": "$-6$",
       "fb": "An exponent is not multiplication by the base.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3^{-2} = \\dfrac{1}{3^2}$",
       "r": "Reciprocal."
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
       "ok": false
      },
      {
       "t": "$a + b = 10$",
       "fb": "Multiplying powers with the same base adds exponents.",
       "ok": true
      },
      {
       "t": "$a = b = 5$",
       "fb": "Other pairs also add to $10$.",
       "ok": false
      },
      {
       "t": "$a - b = 10$",
       "fb": "That is for division.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2^{a+b} = 2^{10}$",
       "r": "Exponents must match."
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
         "w": "$x^{3}$",
         "r": "Add the exponents.",
         "m": 1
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
         "w": "$6 \\div 2 = 3$",
         "r": "Divide the numbers.",
         "m": 1
        },
        {
         "w": "$a^5$",
         "r": "Subtract the exponents.",
         "m": 1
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
         "w": "$\\dfrac{1}{16}$",
         "r": "Reciprocal of $4^2$.",
         "m": 1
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
         "w": "$2^{-2} x^{6} y^{-2}$",
         "r": "Multiply each exponent by $-2$.",
         "m": 2
        },
        {
         "w": "$\\dfrac{x^6}{4y^2}$",
         "r": "Move negative powers to the bottom.",
         "m": 1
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
         "w": "$\\left(\\dfrac{3}{2}\\right)^{3}$",
         "r": "Flip the fraction.",
         "m": 1
        },
        {
         "w": "$\\dfrac{27}{8}$",
         "r": "Cube.",
         "m": 1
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
         "w": "$27m^6n^{-3}$ on top",
         "r": "Cube the top.",
         "m": 1
        },
        {
         "w": "$\\dfrac{27}{9} = 3$",
         "r": "Numbers.",
         "m": 1
        },
        {
         "w": "$m^{6-(-1)} = m^7$",
         "r": "Exponents of $m$.",
         "m": 1
        },
        {
         "w": "$n^{-3-4} = n^{-7}$",
         "r": "Exponents of $n$.",
         "m": 1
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
       "w": "$(\\sqrt[3]{27})^2$",
       "r": "Denominator 3 means cube root."
      },
      {
       "w": "$3^2$",
       "r": "Numerator 2 means square."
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
       "w": "$\\dfrac{1}{16^{3/4}}$",
       "r": "The negative sign means reciprocal."
      },
      {
       "w": "$\\dfrac{1}{(\\sqrt[4]{16})^3} = \\dfrac{1}{2^3}$",
       "r": "Fourth root, then cube."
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
       "w": "$x^{5/3}\\cdot x^{1/2}$",
       "r": "Change each root to a fraction exponent."
      },
      {
       "w": "$x^{10/6 + 3/6}$",
       "r": "Add the exponents with a common denominator."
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
       "ok": false
      },
      {
       "t": "$\\sqrt[4]{x}$",
       "fb": "A denominator of $4$ is a fourth root.",
       "ok": true
      },
      {
       "t": "$\\dfrac{x}{4}$",
       "fb": "A fraction exponent is not division of the base.",
       "ok": false
      },
      {
       "t": "$4\\sqrt{x}$",
       "fb": "The $4$ is the index of the root.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x^{1/4})^4 = x$",
       "r": "So it is the fourth root."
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
       "ok": false
      },
      {
       "t": "$64$",
       "fb": "You still need the cube root.",
       "ok": false
      },
      {
       "t": "$4$",
       "fb": "The cube root of $8$ is $2$, then $2^2 = 4$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{16}{3}$",
       "fb": "A fraction exponent is not multiplication.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(\\sqrt[3]{8})^2 = 4$",
       "r": "Root first."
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
       "ok": false
      },
      {
       "t": "$x^{5}$",
       "fb": "Subtracting $2$ is not a rule.",
       "ok": false
      },
      {
       "t": "$x^{2/7}$",
       "fb": "The numerator is the power.",
       "ok": false
      },
      {
       "t": "$x^{7/2}$",
       "fb": "The square root has index $2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt{x^7} = x^{7/2}$",
       "r": "Power over root."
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
       "ok": false
      },
      {
       "t": "Multiply $81$ by $\\tfrac{3}{4}$",
       "fb": "That is not what the exponent means.",
       "ok": false
      },
      {
       "t": "Take the fourth root of $81$",
       "fb": "It gives the small number $3$, which is easy to cube.",
       "ok": true
      },
      {
       "t": "Cube $81$",
       "fb": "That gives a huge number.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3^3 = 27$",
       "r": "After the root."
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
         "w": "$\\sqrt{49} = 7$",
         "r": "Square root.",
         "m": 1
        },
        {
         "w": "$\\sqrt[3]{125} = 5$",
         "r": "Cube root.",
         "m": 1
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
         "w": "$\\sqrt[5]{32} = 2$",
         "r": "Fifth root.",
         "m": 1
        },
        {
         "w": "$2^3 = 8$",
         "r": "Cube.",
         "m": 1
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
         "w": "$\\left(\\dfrac{25}{4}\\right)^{3/2}$",
         "r": "Flip for the negative exponent.",
         "m": 1
        },
        {
         "w": "$\\left(\\dfrac{5}{2}\\right)^3$",
         "r": "Square root first.",
         "m": 1
        },
        {
         "w": "$\\dfrac{125}{8}$",
         "r": "Cube.",
         "m": 1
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
         "w": "The index $4$ is the denominator.",
         "r": "The root goes on the bottom.",
         "m": 1
        },
        {
         "w": "$a^{3/4}$",
         "r": "Power on top.",
         "m": 1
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
         "w": "$x^{3/4}\\cdot x^{1/2}$ on top",
         "r": "Convert the root.",
         "m": 1
        },
        {
         "w": "$x^{5/4}$",
         "r": "Add the exponents.",
         "m": 1
        },
        {
         "w": "$x^{5/4 - 1/4}$",
         "r": "Subtract for division.",
         "m": 1
        },
        {
         "w": "$x^{1}$",
         "r": "Simplify.",
         "m": 1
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
         "w": "$x = 25^{3/2}$",
         "r": "Raise both sides to the reciprocal power.",
         "m": 1
        },
        {
         "w": "$x = (\\sqrt{25})^3$",
         "r": "Evaluate.",
         "m": 1
        },
        {
         "w": "$x = 125$",
         "r": "$5^3$.",
         "m": 1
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
       "w": "$2^{x + 1} = 2^5$",
       "r": "$32 = 2^5$."
      },
      {
       "w": "$x + 1 = 5$",
       "r": "The bases match, so the exponents match."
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
       "w": "$3^{2x} = 3^{3(x-1)}$",
       "r": "$9 = 3^2$ and $27 = 3^3$. Use a power of a power."
      },
      {
       "w": "$2x = 3x - 3$",
       "r": "Set the exponents equal."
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
       "w": "$2^{2x} = 2^{-3}$",
       "r": "$\\dfrac{1}{8} = 2^{-3}$."
      },
      {
       "w": "$2x = -3$",
       "r": "Match the exponents."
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
       "ok": false
      },
      {
       "t": "Divide both sides by $25$",
       "fb": "The variable stays in the exponent.",
       "ok": false
      },
      {
       "t": "Write both sides as powers of $5$",
       "fb": "$25 = 5^2$ and $125 = 5^3$.",
       "ok": true
      },
      {
       "t": "Take the square root of $125$",
       "fb": "That does not remove the variable exponent.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$5^{2x} = 5^3$, so $x = \\tfrac{3}{2}$",
       "r": "Then match exponents."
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
       "ok": false
      },
      {
       "t": "$2^{2x + 3}$",
       "fb": "The $3$ must be doubled too.",
       "ok": false
      },
      {
       "t": "$2^{x + 6}$",
       "fb": "The $x$ must be doubled too.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(2^2)^{x+3} = 2^{2(x+3)}$",
       "r": "Distribute."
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
       "ok": false
      },
      {
       "t": "Because any two equal powers have equal exponents",
       "fb": "Not for base $1$: $1^2 = 1^5$.",
       "ok": false
      },
      {
       "t": "An exponential with base $3$ takes each value only once",
       "fb": "So equal outputs need equal inputs.",
       "ok": true
      },
      {
       "t": "Because $3$ is odd",
       "fb": "Parity does not matter.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$y = 3^x$ is always increasing",
       "r": "One input for each output."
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
       "ok": false
      },
      {
       "t": "Two",
       "fb": "There are none.",
       "ok": false
      },
      {
       "t": "One, $x = -2$",
       "fb": "$2^{-2} = \\tfrac{1}{4}$, which is positive.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2^x > 0$ for every real $x$",
       "r": "No solution."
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
         "w": "$3^x = 3^4$",
         "r": "Rewrite.",
         "m": 1
        },
        {
         "w": "$x = 4$",
         "r": "Match exponents.",
         "m": 1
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
         "w": "$5^{x-2} = 5^3$",
         "r": "Rewrite.",
         "m": 1
        },
        {
         "w": "$x = 5$",
         "r": "$x - 2 = 3$.",
         "m": 1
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
         "w": "$2^{3x} = 2^{4x - 4}$",
         "r": "Both as powers of 2.",
         "m": 2
        },
        {
         "w": "$x = 4$",
         "r": "$3x = 4x - 4$.",
         "m": 1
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
         "w": "$3^{-x} = 3^3$",
         "r": "$\\dfrac13 = 3^{-1}$.",
         "m": 2
        },
        {
         "w": "$x = -3$",
         "r": "Match exponents.",
         "m": 1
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
         "w": "$5^{1/2}\\cdot 5^{2x} = 5^3$",
         "r": "Write everything with base 5.",
         "m": 2
        },
        {
         "w": "$\\tfrac12 + 2x = 3$",
         "r": "Add exponents on the left.",
         "m": 1
        },
        {
         "w": "$x = \\tfrac54$",
         "r": "Solve.",
         "m": 1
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
         "w": "$100 \\cdot 2^t = 3200$",
         "r": "Write the model.",
         "m": 1
        },
        {
         "w": "$2^t = 32 = 2^5$",
         "r": "Divide by 100.",
         "m": 1
        },
        {
         "w": "$t = 5$",
         "r": "Match exponents.",
         "m": 1
        }
       ],
       "ans": "After $5$ hours"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "u2-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is equal to $(2x - 1)^2 - (x^2 - 4x)$?",
   "opts": [
    {
     "t": "$3x^2 + 1$",
     "fb": "Expanding gives $4x^2 - 4x + 1$, and subtracting $x^2 - 4x$ removes the $x$-terms.",
     "ok": true
    },
    {
     "t": "$3x^2 - 1$",
     "fb": "The square of $-1$ is $+1$.",
     "ok": false
    },
    {
     "t": "$3x^2 - 8x + 1$",
     "fb": "Subtracting $-4x$ adds $4x$.",
     "ok": false
    },
    {
     "t": "$5x^2 - 8x + 1$",
     "fb": "The second bracket is subtracted.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$4x^2 - 4x + 1 - x^2 + 4x$",
     "r": "Expand, then change both signs."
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
   "id": "u2-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The graph of $y = x(x - 6)$ crosses the $x$-axis at which points?",
   "opts": [
    {
     "t": "$x = 0$ and $x = -6$",
     "fb": "$x - 6 = 0$ gives $+6$.",
     "ok": false
    },
    {
     "t": "$x = 3$",
     "fb": "That is halfway between them, where the lowest point is.",
     "ok": false
    },
    {
     "t": "$x = 0$ and $x = 6$",
     "fb": "Each factor gives one crossing.",
     "ok": true
    },
    {
     "t": "$x = 6$ only",
     "fb": "The factor $x$ gives $x = 0$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x = 0$ or $x - 6 = 0$",
     "r": "Zero-product property."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "u2-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which expression can be factored the furthest?",
   "opts": [
    {
     "t": "$x^2 - 9$",
     "fb": "It gives two factors.",
     "ok": false
    },
    {
     "t": "$x^2 + 2x + 1$",
     "fb": "It gives a repeated factor, two in total.",
     "ok": false
    },
    {
     "t": "$x^4 - 1$",
     "fb": "It becomes $(x-1)(x+1)(x^2+1)$, which has three factors.",
     "ok": true
    },
    {
     "t": "$x^2 + 4$",
     "fb": "It does not factor over the reals.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x^4 - 1 = (x^2 - 1)(x^2 + 1)$",
     "r": "Then factor $x^2 - 1$."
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
   "id": "u2-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which method is quickest for $(x - 7)^2 = 12$?",
   "opts": [
    {
     "t": "Cross multiply",
     "fb": "There is no proportion.",
     "ok": false
    },
    {
     "t": "Expand, then factor",
     "fb": "The result does not factor with integers.",
     "ok": false
    },
    {
     "t": "Divide by $x$",
     "fb": "That loses structure and does not isolate $x$.",
     "ok": false
    },
    {
     "t": "Take square roots of both sides",
     "fb": "The square is already isolated.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$x = 7 \\pm 2\\sqrt{3}$",
     "r": "Then add 7."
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
   "id": "u2-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A quadratic equation has a discriminant of $-16$. What are its solutions like?",
   "opts": [
    {
     "t": "Two real numbers",
     "fb": "That needs a positive discriminant.",
     "ok": false
    },
    {
     "t": "Two complex conjugates",
     "fb": "A negative discriminant gives $\\pm$ an imaginary part.",
     "ok": true
    },
    {
     "t": "Two real numbers, one negative",
     "fb": "There are no real solutions at all.",
     "ok": false
    },
    {
     "t": "One real number",
     "fb": "That needs zero.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\sqrt{-16} = 4i$",
     "r": "So the answers involve $i$."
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
   "id": "u2-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is $\\sqrt{-4}\\cdot\\sqrt{-25}$?",
   "opts": [
    {
     "t": "$10$",
     "fb": "You cannot multiply under the roots first when both numbers are negative.",
     "ok": false
    },
    {
     "t": "$-10i$",
     "fb": "$i^2$ is a real number.",
     "ok": false
    },
    {
     "t": "$10i$",
     "fb": "The two $i$ factors make $i^2$.",
     "ok": false
    },
    {
     "t": "$-10$",
     "fb": "$(2i)(5i) = 10i^2 = -10$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$(2i)(5i) = -10$",
     "r": "Take out $i$ first."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "u2-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Solving $\\sqrt{x + 6} = x$ by squaring gives $x = 3$ and $x = -2$. Which is correct?",
   "opts": [
    {
     "t": "Only $x = 3$",
     "fb": "$x = -2$ gives $2$ on the left and $-2$ on the right.",
     "ok": true
    },
    {
     "t": "Both",
     "fb": "The check removes one.",
     "ok": false
    },
    {
     "t": "Neither",
     "fb": "$x = 3$ works.",
     "ok": false
    },
    {
     "t": "Only $x = -2$",
     "fb": "$x = -2$ fails the check.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\sqrt{9} = 3$",
     "r": "Check each value."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "u2-s-m8",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which is equal to $\\sqrt[3]{x}\\cdot x^{-1}$?",
   "opts": [
    {
     "t": "$x^{4/3}$",
     "fb": "The second exponent is negative.",
     "ok": false
    },
    {
     "t": "$x^{-1/3}$",
     "fb": "Add the exponents $\\tfrac13$ and $-1$.",
     "ok": false
    },
    {
     "t": "$x^{-1/9}$",
     "fb": "Exponents add when you multiply powers.",
     "ok": false
    },
    {
     "t": "$x^{-2/3}$",
     "fb": "$\\tfrac13 - 1 = -\\tfrac23$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$x^{1/3 - 1}$",
     "r": "Add the exponents."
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
   "id": "u2-s-m9",
   "type": "mcq",
   "kind": "First step",
   "stem": "To solve $4^{x} = 8$, what should you write first?",
   "opts": [
    {
     "t": "$4x = 8$",
     "fb": "That treats an exponent as a multiplier.",
     "ok": false
    },
    {
     "t": "$2^{2x} = 2^3$",
     "fb": "Both sides become powers of 2.",
     "ok": true
    },
    {
     "t": "$4^x = 4^2$",
     "fb": "$4^2$ is $16$, not $8$.",
     "ok": false
    },
    {
     "t": "$x = 2$",
     "fb": "$4^2 = 16$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x = \\tfrac32$",
     "r": "Match the exponents."
    }
   ],
   "marks": 1,
   "pages": [
    16
   ],
   "calc": false
  },
  {
   "id": "u2-s-m10",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Solving $\\dfrac{x^2}{x+2} = \\dfrac{4}{x+2}$ gives which solutions?",
   "opts": [
    {
     "t": "$x = 2$ only",
     "fb": "$x = -2$ makes the denominator zero.",
     "ok": true
    },
    {
     "t": "$x = \\pm 2$",
     "fb": "One of these is not allowed.",
     "ok": false
    },
    {
     "t": "$x = 4$",
     "fb": "$x^2 = 4$, not $x = 4$.",
     "ok": false
    },
    {
     "t": "$x = -2$ only",
     "fb": "That value must be rejected.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x^2 = 4$, $x \\ne -2$",
     "r": "So only $x = 2$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "u2-s-f1",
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
       "w": "$5x^3 - x^2 + 2 - 2x^3 - 4x^2 + 3x$",
       "r": "Change every sign in the second bracket.",
       "m": 2
      },
      {
       "w": "$3x^3 - 5x^2 + 3x + 2$",
       "r": "Combine like terms.",
       "m": 1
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
   "id": "u2-s-f2",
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
       "w": "$x^3 + 2x^2 + 4x - 2x^2 - 4x - 8$",
       "r": "Six products.",
       "m": 2
      },
      {
       "w": "$x^3 - 8$",
       "r": "Combine.",
       "m": 1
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
   "id": "u2-s-f3",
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
       "w": "$3x^2 - 24x = 0$",
       "r": "Make one side zero.",
       "m": 1
      },
      {
       "w": "$3x(x - 8) = 0$",
       "r": "Factor.",
       "m": 1
      },
      {
       "w": "$x = 0$ or $x = 8$",
       "r": "Solve.",
       "m": 1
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
   "id": "u2-s-f4",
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
       "w": "$-7$ and $5$",
       "r": "Product $-35$, sum $-2$.",
       "m": 1
      },
      {
       "w": "$(x - 7)(x + 5) = 0$",
       "r": "Factor.",
       "m": 1
      },
      {
       "w": "$x = 7$ or $x = -5$",
       "r": "Solve.",
       "m": 1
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
   "id": "u2-s-f5",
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
       "w": "$ac = -24$: $12$ and $-2$",
       "r": "Find the pair.",
       "m": 1
      },
      {
       "w": "$3x(x + 4) - 2(x + 4) = 0$",
       "r": "Split and group.",
       "m": 1
      },
      {
       "w": "$(x + 4)(3x - 2) = 0$",
       "r": "Factor.",
       "m": 1
      },
      {
       "w": "$x = -4$ or $x = \\tfrac23$",
       "r": "Solve.",
       "m": 1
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
   "id": "u2-s-f6",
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
       "w": "$9^2 - (2x)^2$",
       "r": "Write as squares.",
       "m": 1
      },
      {
       "w": "$(9 - 2x)(9 + 2x)$",
       "r": "Apply.",
       "m": 1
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
       "w": "$2 \\cdot x \\cdot 9 = 18x$",
       "r": "Check the middle term.",
       "m": 1
      },
      {
       "w": "$(x - 9)^2$",
       "r": "Square of a difference.",
       "m": 1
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
   "id": "u2-s-f7",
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
       "w": "$4x(x^2 - x - 6)$",
       "r": "GCF.",
       "m": 2
      },
      {
       "w": "$4x(x - 3)(x + 2)$",
       "r": "Factor the trinomial.",
       "m": 2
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
   "id": "u2-s-f8",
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
       "w": "$x^2 = 4(x + 3)$",
       "r": "Cross multiply.",
       "m": 1
      },
      {
       "w": "$x^2 - 4x - 12 = 0$",
       "r": "Make one side zero.",
       "m": 1
      },
      {
       "w": "$(x - 6)(x + 2) = 0$",
       "r": "Factor.",
       "m": 1
      },
      {
       "w": "$x = 6$ or $x = -2$",
       "r": "Neither makes a denominator zero.",
       "m": 1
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
   "id": "u2-s-f9",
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
       "w": "$x^2 + 10x = -7$",
       "r": "Move the constant.",
       "m": 1
      },
      {
       "w": "$(x + 5)^2 = 18$",
       "r": "Add 25 to both sides.",
       "m": 2
      },
      {
       "w": "$x = -5 \\pm 3\\sqrt{2}$",
       "r": "Take roots and simplify.",
       "m": 1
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
   "id": "u2-s-f10",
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
       "w": "$x = \\dfrac{-3 \\pm \\sqrt{9 + 8}}{4}$",
       "r": "Substitute.",
       "m": 3
      },
      {
       "w": "$x = \\dfrac{-3 \\pm \\sqrt{17}}{4}$",
       "r": "Simplify.",
       "m": 1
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
   "id": "u2-s-f11",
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
       "w": "$10 + 2i - 15i - 3i^2$",
       "r": "Four products.",
       "m": 1
      },
      {
       "w": "$-3i^2 = 3$",
       "r": "Use $i^2 = -1$.",
       "m": 1
      },
      {
       "w": "$13 - 13i$",
       "r": "Combine.",
       "m": 1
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
   "id": "u2-s-f12",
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
       "w": "$x = \\dfrac{2 \\pm \\sqrt{4 - 40}}{2}$",
       "r": "Substitute.",
       "m": 2
      },
      {
       "w": "$x = \\dfrac{2 \\pm 6i}{2}$",
       "r": "$\\sqrt{-36} = 6i$.",
       "m": 1
      },
      {
       "w": "$x = 1 \\pm 3i$",
       "r": "Divide both parts.",
       "m": 1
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
   "id": "u2-s-f13",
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
       "w": "$3x + 10 = x^2 + 4x + 4$",
       "r": "Square both sides.",
       "m": 1
      },
      {
       "w": "$(x + 3)(x - 2) = 0$",
       "r": "Rearrange and factor.",
       "m": 1
      },
      {
       "w": "$x = 2$ works: $\\sqrt{16} = 4$",
       "r": "Check.",
       "m": 1
      },
      {
       "w": "$x = -3$ is rejected: $x + 2 < 0$",
       "r": "Check.",
       "m": 1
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
   "id": "u2-s-f14",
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
       "w": "$16a^6b^{-4}$ on top",
       "r": "Square every factor.",
       "m": 1
      },
      {
       "w": "$2a^7b^{-5}$",
       "r": "Divide.",
       "m": 1
      },
      {
       "w": "$\\dfrac{2a^7}{b^5}$",
       "r": "Positive exponents.",
       "m": 1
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
   "id": "u2-s-f15",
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
       "w": "$8^{4/3} = 2^4 = 16$",
       "r": "Root then power.",
       "m": 1
      },
      {
       "w": "$9^{-1/2} = \\tfrac13$",
       "r": "Reciprocal of the root.",
       "m": 1
      },
      {
       "w": "$16 - \\tfrac13 = \\tfrac{47}{3}$",
       "r": "Subtract.",
       "m": 1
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
   "id": "u2-s-f16",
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
       "w": "$3^{3x + 3} = 3^{4x - 2}$",
       "r": "Base 3 on both sides.",
       "m": 2
      },
      {
       "w": "$3x + 3 = 4x - 2$",
       "r": "Match the exponents.",
       "m": 1
      },
      {
       "w": "$x = 5$",
       "r": "Solve.",
       "m": 1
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
   "id": "u2-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "A garden path",
   "stem": "A rectangular garden is $8$ m by $6$ m. A path of width $x$ m goes all the way around it.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an expression for the total area of the garden and path.",
     "sol": [
      {
       "w": "$(8 + 2x)(6 + 2x)$",
       "r": "The path adds $x$ on both sides.",
       "m": 2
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
       "w": "$4x^2 + 28x + 48 - 48 = 72$",
       "r": "Total minus garden.",
       "m": 1
      },
      {
       "w": "$4x^2 + 28x - 72 = 0$, then divide by 4",
       "r": "Simplify.",
       "m": 1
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
       "w": "$(x + 9)(x - 2) = 0$",
       "r": "Factor.",
       "m": 1
      },
      {
       "w": "$x = 2$",
       "r": "A width is positive.",
       "m": 1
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
       "w": "Outer size $12$ by $10$",
       "r": "$8 + 4$ and $6 + 4$.",
       "m": 1
      },
      {
       "w": "$2(12 + 10) = 44$",
       "r": "Add the sides.",
       "m": 1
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
   "id": "u2-s-f18",
   "type": "frq",
   "level": "Multistage",
   "title": "A fountain",
   "stem": "Water from a fountain has height $h = -x^2 + 4x + 5$ meters at horizontal distance $x$ meters.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "At what distance does the water land?",
     "sol": [
      {
       "w": "$-(x - 5)(x + 1) = 0$",
       "r": "Set $h = 0$ and factor.",
       "m": 1
      },
      {
       "w": "$x = 5$",
       "r": "The negative value is behind the nozzle.",
       "m": 1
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
       "w": "$h = -(x^2 - 4x) + 5$",
       "r": "Factor out the minus sign.",
       "m": 1
      },
      {
       "w": "$h = -(x - 2)^2 + 9$",
       "r": "Complete the square.",
       "m": 1
      },
      {
       "w": "Greatest height $9$ m at $x = 2$",
       "r": "The square is never negative.",
       "m": 1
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
       "w": "$-x^2 + 4x - 3 = 0$",
       "r": "Set $h = 8$.",
       "m": 1
      },
      {
       "w": "$(x - 1)(x - 3) = 0$",
       "r": "Multiply by $-1$ and factor.",
       "m": 1
      },
      {
       "w": "$x = 1$ and $x = 3$",
       "r": "Both are valid.",
       "m": 1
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
       "w": "The greatest height is $9$ m",
       "r": "From part (b).",
       "m": 1
      },
      {
       "w": "$10 > 9$, so it cannot",
       "r": "The equation would have no real solution.",
       "m": 1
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
   "id": "u2-s-f19",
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
       "w": "$(x - 1)(x - 3) = 0$",
       "r": "Factor.",
       "m": 1
      },
      {
       "w": "$x = 1$ or $x = 3$",
       "r": "Solve.",
       "m": 1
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
       "w": "$x = \\dfrac{4 \\pm \\sqrt{16 - 32}}{2}$",
       "r": "Formula.",
       "m": 1
      },
      {
       "w": "$x = \\dfrac{4 \\pm 4i}{2}$",
       "r": "$\\sqrt{-16} = 4i$.",
       "m": 1
      },
      {
       "w": "$x = 2 \\pm 2i$",
       "r": "Divide both parts.",
       "m": 1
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
       "w": "$16 - 4k < 0$",
       "r": "The discriminant is negative.",
       "m": 1
      },
      {
       "w": "$k > 4$",
       "r": "Solve and flip the sign.",
       "m": 1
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
       "w": "$x = x^2 - 12x + 36$",
       "r": "Square.",
       "m": 1
      },
      {
       "w": "$(x - 9)(x - 4) = 0$",
       "r": "Rearrange and factor.",
       "m": 1
      },
      {
       "w": "$x = 9$; reject $x = 4$",
       "r": "$4 - 6$ is negative.",
       "m": 1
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
   "id": "u2-s-f20",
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
       "w": "$2^{12/3} = 2^4$",
       "r": "Simplify the exponent.",
       "m": 1
      },
      {
       "w": "$50 \\cdot 16 = 800$",
       "r": "Multiply.",
       "m": 1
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
       "w": "$2^{t/3} = 32$",
       "r": "Divide by 50.",
       "m": 1
      },
      {
       "w": "$2^{t/3} = 2^5$",
       "r": "Same base.",
       "m": 1
      },
      {
       "w": "$t = 15$",
       "r": "Match and solve.",
       "m": 1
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
       "w": "$2^{t/3} = \\sqrt[3]{2^t}$",
       "r": "The denominator is the root.",
       "m": 2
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
       "w": "$50 \\cdot 2^{t/3} = 200 \\cdot 2^{t/6}$",
       "r": "Set them equal.",
       "m": 1
      },
      {
       "w": "$2^{t/3} = 2^{2 + t/6}$",
       "r": "Divide by 50 and write 4 as $2^2$.",
       "m": 1
      },
      {
       "w": "$t = 12$",
       "r": "$\\tfrac{t}{3} = 2 + \\tfrac{t}{6}$.",
       "m": 1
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
 ]
};
