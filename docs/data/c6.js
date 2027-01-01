window.UNITS=window.UNITS||{};
window.UNITS.c6={
 "id": "c6",
 "no": 6,
 "title": "Exponents, Exponential Functions and Complex Numbers",
 "pages": [
  {
   "n": 1,
   "title": "Properties of exponents",
   "skills": "6.2",
   "topic": "Exponents",
   "uses": [],
   "goal": "Multiply, divide and raise powers, including zero and negative exponents.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c6-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does $5^4$ mean?",
     "opts": [
      {
       "t": "$4 \\times 4 \\times 4 \\times 4 \\times 4$",
       "fb": "The base is $5$.",
       "ok": false,
       "y": "Swapped the base and the exponent."
      },
      {
       "t": "$5 \\times 4$",
       "fb": "This is multiplication, not a power.",
       "ok": false,
       "y": "Multiplied the base by the exponent."
      },
      {
       "t": "$5 \\times 5 \\times 5 \\times 5$",
       "fb": "The exponent counts the factors.",
       "ok": true
      },
      {
       "t": "$5 + 5 + 5 + 5$",
       "fb": "This is repeated addition.",
       "ok": false,
       "y": "Added four copies, which is the same as multiplying by $4$."
      }
     ],
     "sol": [
      {
       "p": "Say what the small raised number counts, and which number it counts."
      },
      {
       "w": "$5^4 = 5 \\times 5 \\times 5 \\times 5$",
       "r": "The base is multiplied by itself $4$ times."
      },
      {
       "k": "Multiplying out gives $625$, and $5 \\times 4 = 20$ is something else."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $3^2 \\cdot 3^5 = 9^7$. What is wrong?",
     "opts": [
      {
       "t": "The exponents should be multiplied",
       "fb": "Multiply them only for a power of a power.",
       "ok": false,
       "y": "Multiplying exponents is for a power raised to another power."
      },
      {
       "t": "The base stays $3$",
       "fb": "$3^2 \\cdot 3^5 = 3^7$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "The base does not multiply.",
       "ok": false,
       "y": "Multiplied the bases, but the factors are all still $3$."
      },
      {
       "t": "The exponents should be subtracted",
       "fb": "That is for division.",
       "ok": false,
       "y": "Subtracting exponents is for division."
      }
     ],
     "sol": [
      {
       "p": "Picture what each power means and count the factors. Watch what happens to the base."
      },
      {
       "w": "$3^2 \\cdot 3^5 = 3^{2+5} = 3^7$",
       "r": "Add the exponents, because the bases are the same.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$a = 3$, $m = 2$, $n = 5$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "k": "In numbers, $9 \\times 243 = 2187$, which is $3^7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p1-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equal to $(x^3)^4$?",
     "opts": [
      {
       "t": "$x^{12}$",
       "fb": "Multiply the exponents.",
       "ok": true
      },
      {
       "t": "$x^7$",
       "fb": "That adds them, which is for a product of powers.",
       "ok": false,
       "y": "Adding is for multiplying two powers of the same base."
      },
      {
       "t": "$4x^3$",
       "fb": "A power is not repeated addition.",
       "ok": false,
       "y": "Treated the outer exponent as a number to multiply by."
      },
      {
       "t": "$x^{81}$",
       "fb": "The exponents are not raised to each other.",
       "ok": false,
       "y": "Raised the exponent $3$ to the power $4$."
      }
     ],
     "sol": [
      {
       "p": "The whole of $x^3$ is being repeated. Count how many factors of $x$ that makes."
      },
      {
       "w": "$(x^3)^4 = x^{3 \\times 4} = x^{12}$",
       "r": "Multiply the exponents.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$a = x$, $m = 3$, $n = 4$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "Written out, it is four groups of three factors of $x$, so twelve factors."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p1-m4",
     "type": "mcq",
     "kind": "Negative exponents",
     "stem": "Which equals $(5k)^{-2}$ with a positive exponent?",
     "opts": [
      {
       "t": "$\\dfrac{5}{k^2}$",
       "fb": "The $5$ is inside the bracket too.",
       "ok": false,
       "y": "Left the $5$ on top, outside the reciprocal."
      },
      {
       "t": "$\\dfrac{1}{25k^2}$",
       "fb": "The whole bracket goes to the denominator and is squared.",
       "ok": true
      },
      {
       "t": "$\\dfrac{1}{5k^2}$",
       "fb": "Square the $5$ as well.",
       "ok": false,
       "y": "Squared the $k$ but not the $5$."
      },
      {
       "t": "$-25k^2$",
       "fb": "A negative exponent does not make a negative number.",
       "ok": false,
       "y": "Read the minus sign in the exponent as a negative number."
      }
     ],
     "sol": [
      {
       "p": "The negative exponent belongs to the whole bracket, so turn the bracket over before squaring."
      },
      {
       "w": "$(5k)^{-2} = \\dfrac{1}{(5k)^2} = \\dfrac{1}{25k^2}$",
       "r": "Turn the negative exponent into a reciprocal.",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 5k$, $n = 2$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "k": "At $k = 1$ both sides give $\\dfrac{1}{25}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Product rules",
     "stem": "Write each as a single power.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$7^3 \\cdot 7^4$",
       "sol": [
        {
         "p": "Both powers have the same base and they are multiplied. Count the factors."
        },
        {
         "w": "$7^7$",
         "r": "Add the exponents.",
         "m": "A1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$a = 7$, $m = 3$, $n = 4$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "k": "Three factors of $7$ and four more make seven of them."
        }
       ],
       "ans": "$7^7$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$(2^4)^3$",
       "sol": [
        {
         "p": "A power is raised to another power, so the bracket is repeated as a whole."
        },
        {
         "w": "$2^{12}$",
         "r": "Multiply the exponents.",
         "m": "A1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$a = 2$, $m = 4$, $n = 3$"
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "k": "As numbers, $16^3 = 4096 = 2^{12}$."
        }
       ],
       "ans": "$2^{12}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$(4y)^2$",
       "sol": [
        {
         "p": "The bracket holds a product, so the square applies to every factor inside it."
        },
        {
         "w": "$4^2 y^2$",
         "r": "Raise each factor to the power.",
         "m": "M1",
         "rules": [
          [
           "Power of a product",
           "$(ab)^n = a^n b^n$",
           "$a = 4$, $b = y$, $n = 2$"
          ]
         ],
         "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
        },
        {
         "w": "$16y^2$",
         "r": "Work out $4^2$.",
         "m": "A1"
        },
        {
         "k": "With $y = 1$, both the question and the answer equal $16$."
        }
       ],
       "ans": "$16y^2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c6-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Combine the rules",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $2a^3 \\cdot (3a^2)^2$.",
       "sol": [
        {
         "p": "Deal with the bracket first, because the outer power belongs only to what is inside it."
        },
        {
         "w": "$(3a^2)^2 = 9a^4$",
         "r": "Raise each factor in the bracket to the power $2$.",
         "m": "M1",
         "rules": [
          [
           "Power of a product",
           "$(ab)^n = a^n b^n$",
           "the factors are $3$ and $a^2$"
          ],
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$(a^2)^2 = a^4$"
          ]
         ],
         "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$.\n$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "w": "$2a^3 \\cdot 9a^4$",
         "r": "Write the first term beside the result.",
         "m": "M1"
        },
        {
         "w": "$18a^7$",
         "r": "Multiply $2 \\times 9$ and add the exponents.",
         "m": "A1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$a^3 \\cdot a^4 = a^7$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "k": "With $a = 1$ the expression is $2 \\cdot 9 = 18$, matching the coefficient."
        }
       ],
       "ans": "$18a^7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $n$ if $2^n \\cdot 2^4 = 2^{10}$.",
       "sol": [
        {
         "p": "Both sides are powers of $2$. Once the left is a single power, the exponents must match."
        },
        {
         "w": "$n + 4 = 10$",
         "r": "Add the exponents on the left and match them with the right.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "the exponents are $n$ and $4$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$n = 6$",
         "r": "Subtract $4$.",
         "m": "A1"
        },
        {
         "k": "$2^6 \\cdot 2^4 = 64 \\cdot 16 = 1024 = 2^{10}$."
        }
       ],
       "ans": "$n = 6$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c6-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Fraction bases",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\left(\\dfrac{2a^3}{b}\\right)^4$.",
       "sol": [
        {
         "p": "A power outside a fraction reaches every factor on the top and on the bottom."
        },
        {
         "w": "$\\dfrac{(2a^3)^4}{b^4}$",
         "r": "Raise top and bottom to the power $4$.",
         "m": "M1",
         "rules": [
          [
           "Power of a quotient",
           "$\\left(\\dfrac{a}{b}\\right)^n = \\dfrac{a^n}{b^n}$",
           "the top is $2a^3$, the bottom is $b$, and $n = 4$"
          ]
         ],
         "y": "The fraction is used as a factor $n$ times, so the tops multiply together and so do the bottoms."
        },
        {
         "w": "$\\dfrac{16a^{12}}{b^4}$",
         "r": "Raise each factor on top.",
         "m": "A1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$(a^3)^4 = a^{12}$, and $2^4 = 16$"
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "w": "Valid for $b \\ne 0$",
         "r": "The denominator cannot be zero.",
         "m": "R1"
        },
        {
         "k": "At $a = 1$, $b = 2$ the question and the answer both equal $1$."
        }
       ],
       "ans": "$\\dfrac{16a^{12}}{b^4}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Simplify $\\dfrac{14x^5y^2}{7x^2y^6}$ with positive exponents.",
       "sol": [
        {
         "p": "Deal with the numbers, the powers of $x$ and the powers of $y$ separately."
        },
        {
         "w": "$2 x^{5-2} y^{2-6}$",
         "r": "Divide the numbers and subtract the exponents.",
         "m": "M1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "for $x$: $5 - 2$; for $y$: $2 - 6$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$2x^3 y^{-4}$",
         "r": "Work out the exponents.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{2x^3}{y^4}$",
         "r": "Move the negative exponent down.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$y^{-4} = \\dfrac{1}{y^4}$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "k": "With $x = 1$ and $y = 2$, the question gives $\\dfrac{56}{448} = \\dfrac18$ and so does $\\dfrac{2}{16}$."
        }
       ],
       "ans": "$\\dfrac{2x^3}{y^4}$"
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
   "title": "Quotients, zero and negative exponents",
   "skills": "6.2",
   "topic": "Exponents",
   "uses": [
    1
   ],
   "goal": "Divide powers and give meaning to zero and negative exponents.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c6-p2-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is $8^0$?",
     "opts": [
      {
       "t": "$8$",
       "fb": "That is $8^1$.",
       "ok": false,
       "y": "That is the first power."
      },
      {
       "t": "$0$",
       "fb": "A power of $0$ does not give $0$.",
       "ok": false,
       "y": "A zero exponent does not make the value zero."
      },
      {
       "t": "undefined",
       "fb": "It is defined for a non-zero base.",
       "ok": false,
       "y": "It is defined for every base except $0$."
      },
      {
       "t": "$1$",
       "fb": "Any non-zero number to the power $0$ is $1$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Think of this as what is left when a power is divided by itself."
      },
      {
       "w": "$\\dfrac{8^3}{8^3} = 8^0 = 1$",
       "r": "Divide a power by itself.",
       "rules": [
        [
         "Zero exponent",
         "$a^0 = 1$ when $a \\ne 0$",
         "$a = 8$"
        ]
       ],
       "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
      },
      {
       "k": "The list $64, 8, 1$ divides by $8$ each time the exponent drops by $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equals $4^{-2}$?",
     "opts": [
      {
       "t": "$16$",
       "fb": "That is $4^2$.",
       "ok": false,
       "y": "Ignored the minus sign in the exponent."
      },
      {
       "t": "$\\dfrac{1}{16}$",
       "fb": "$4^{-2} = \\dfrac{1}{4^2}$.",
       "ok": true
      },
      {
       "t": "$-16$",
       "fb": "A negative exponent does not make the value negative.",
       "ok": false,
       "y": "Made the value negative, but the sign of the exponent does not pass to the value."
      },
      {
       "t": "$-8$",
       "fb": "An exponent is not a multiplier.",
       "ok": false,
       "y": "Multiplied the base by the exponent."
      }
     ],
     "sol": [
      {
       "p": "A negative exponent says to take a reciprocal. It does not make the number negative."
      },
      {
       "w": "$4^{-2} = \\dfrac{1}{4^2} = \\dfrac{1}{16}$",
       "r": "Take the reciprocal.",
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
       "k": "Multiply back: $\\dfrac{1}{16} \\cdot 4^2 = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $\\dfrac{x^8}{x^2} = x^4$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "$8 \\div 2$ is not the rule.",
       "ok": false,
       "y": "Dividing $8$ by $2$ is not how exponents combine."
      },
      {
       "t": "The exponents should be subtracted",
       "fb": "$x^{8-2} = x^6$.",
       "ok": true
      },
      {
       "t": "The answer should be $4x$",
       "fb": "The base stays.",
       "ok": false,
       "y": "The $4$ is not a coefficient, and the base stays as it is."
      },
      {
       "t": "The exponents should be added",
       "fb": "Addition is for a product.",
       "ok": false,
       "y": "That rule is for multiplying powers."
      }
     ],
     "sol": [
      {
       "p": "Think of cancelling matching factors. How many are left on top?"
      },
      {
       "w": "$\\dfrac{x^8}{x^2} = x^{8-2} = x^6$",
       "r": "Subtract the exponents.",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$a = x$, $m = 8$, $n = 2$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "k": "Multiplying back, $x^6 \\cdot x^2 = x^8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Divide powers",
     "stem": "Simplify. Use positive exponents.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$\\dfrac{5^9}{5^6}$",
       "sol": [
        {
         "p": "The base is the same on top and bottom, so factors of $5$ cancel."
        },
        {
         "w": "$5^3 = 125$",
         "r": "Subtract the exponents.",
         "m": "A1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$a = 5$, $m = 9$, $n = 6$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "k": "Six of the nine factors of $5$ cancel, leaving three."
        }
       ],
       "ans": "$125$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$\\dfrac{y^4}{y^7}$",
       "sol": [
        {
         "p": "There are more factors of $y$ underneath than on top."
        },
        {
         "w": "$y^{-3} = \\dfrac{1}{y^3}$",
         "r": "Subtract the exponents, then write a positive exponent.",
         "m": "A1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$a = y$, $m = 4$, $n = 7$"
          ],
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = y$, $n = 3$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule.\nEach step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "k": "Cancelling four factors from top and bottom leaves $1$ over three of them."
        }
       ],
       "ans": "$\\dfrac{1}{y^3}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$(-3)^0 + 2^{-3}$",
       "sol": [
        {
         "p": "The two terms follow different rules. Work out each on its own, then add."
        },
        {
         "w": "$(-3)^0 = 1$ and $2^{-3} = \\tfrac18$",
         "r": "Evaluate each power.",
         "m": "M1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$a = -3$"
          ],
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = 2$, $n = 3$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$.\nEach step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "w": "$\\tfrac98$",
         "r": "Add the two values.",
         "m": "A1"
        },
        {
         "k": "The total is a little more than $1$, because one term is $1$ and the other is small."
        }
       ],
       "ans": "$\\dfrac98$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c6-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Several letters",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\dfrac{12a^5 b^2}{4a^2 b^6}$ with positive exponents.",
       "sol": [
        {
         "p": "Take the numbers and each letter separately."
        },
        {
         "w": "$\\dfrac{12}{4} = 3$",
         "r": "Divide the numbers.",
         "m": "M1"
        },
        {
         "w": "$a^{5-2} b^{2-6} = a^3 b^{-4}$",
         "r": "Subtract the exponents for each letter.",
         "m": "M1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$5 - 2$ for $a$, and $2 - 6$ for $b$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$\\dfrac{3a^3}{b^4}$",
         "r": "Move the negative power to the bottom.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$b^{-4} = \\dfrac{1}{b^4}$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "k": "With $a = b = 1$ both forms equal $3$."
        }
       ],
       "ans": "$\\dfrac{3a^3}{b^4}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $k$ if $\\dfrac{6^k}{6^2} = \\dfrac{1}{6^3}$.",
       "sol": [
        {
         "p": "Write both sides as single powers of $6$ and compare the exponents."
        },
        {
         "w": "$k - 2 = -3$",
         "r": "Subtract the exponents on the left, and match the exponent on the right.",
         "m": "M1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$a = 6$, $m = k$, $n = 2$"
          ],
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$\\dfrac{1}{6^3} = 6^{-3}$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule.\nEach step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "w": "$k = -1$",
         "r": "Add $2$.",
         "m": "A1"
        },
        {
         "k": "With $k = -1$ the left side is $\\dfrac{6^{-1}}{6^2} = 6^{-3}$."
        }
       ],
       "ans": "$k = -1$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c6-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Evaluate",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Evaluate $5^{-2} \\cdot 5^{0} \\cdot 5^{4}$.",
       "sol": [
        {
         "p": "All three powers share the base $5$, so combine the exponents before doing any arithmetic."
        },
        {
         "w": "$5^{-2 + 0 + 4} = 5^2$",
         "r": "Add the exponents.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$a = 5$, exponents $-2$, $0$ and $4$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$25$",
         "r": "Work out the square.",
         "m": "A1"
        },
        {
         "w": "$5^0 = 1$ does not change the value",
         "r": "State what the zero exponent does.",
         "m": "R1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$a = 5$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "k": "One at a time: $\\dfrac{1}{25} \\times 1 \\times 625 = 25$."
        }
       ],
       "ans": "$25$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $n$ if $\\dfrac{3^{n}}{3^{4}} = \\dfrac19$.",
       "sol": [
        {
         "p": "Write both sides with base $3$. Then only the exponents need to agree."
        },
        {
         "w": "$3^{n - 4} = 3^{-2}$",
         "r": "Write both sides as powers of $3$.",
         "m": "M1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$a = 3$, with exponents $n$ and $4$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$n = 2$",
         "r": "Match the exponents.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "$n - 4 = -2$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "k": "With $n = 2$ the left side is $\\dfrac{9}{81}$, which is $\\dfrac19$."
        }
       ],
       "ans": "$n = 2$"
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
   "title": "Radicals and rational exponents",
   "skills": "6.1",
   "topic": "Exponents",
   "uses": [
    2
   ],
   "goal": "Write roots as fraction exponents and evaluate them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c6-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$a^{1/n}$ means",
     "opts": [
      {
       "t": "$\\dfrac{1}{a^n}$",
       "fb": "That is $a^{-n}$.",
       "ok": false,
       "y": "Confused a fraction exponent with a negative one."
      },
      {
       "t": "the $n$th root of $a$",
       "fb": "Since $(a^{1/n})^n = a$.",
       "ok": true
      },
      {
       "t": "$a$ to the power $n$",
       "fb": "That is $a^n$.",
       "ok": false,
       "y": "Dropped the fraction and kept $n$ as the exponent."
      },
      {
       "t": "$a$ divided by $n$",
       "fb": "An exponent is not a division.",
       "ok": false,
       "y": "Treated the exponent as a divisor."
      }
     ],
     "sol": [
      {
       "p": "Ask what happens when $a^{1/n}$ is raised to the power $n$."
      },
      {
       "w": "$(a^{1/n})^n = a^1$",
       "r": "Use the power of a power rule.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "the exponents are $\\dfrac1n$ and $n$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "With $n = 2$: $9^{1/2} = 3$, the square root of $9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $81^{3/4}$?",
     "opts": [
      {
       "t": "$27$",
       "fb": "$81^{1/4} = 3$ and $3^3 = 27$.",
       "ok": true
      },
      {
       "t": "$243$",
       "fb": "Take the fourth root first.",
       "ok": false,
       "y": "Multiplied $81$ by $3$ without taking a root."
      },
      {
       "t": "$9$",
       "fb": "That is $81^{1/2}$.",
       "ok": false,
       "y": "Took $81^{1/2}$ in place of $81^{3/4}$."
      },
      {
       "t": "$60.75$",
       "fb": "Cube the root, do not multiply by $3$.",
       "ok": false,
       "y": "Multiplied $81$ by $\\tfrac34$."
      }
     ],
     "sol": [
      {
       "p": "In $\\tfrac34$ the $4$ names a root and the $3$ a power. Taking the root first keeps the numbers small."
      },
      {
       "w": "$(\\sqrt[4]{81})^3 = 3^3 = 27$",
       "r": "Take the root, then the power.",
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
       "k": "Raising $27$ to the fourth power and $81$ to the third both give $531441$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $125^{1/3} = \\dfrac{125}{3}$. What is wrong?",
     "opts": [
      {
       "t": "The exponent $\\tfrac13$ means the cube root, so it is $5$",
       "fb": "$5^3 = 125$.",
       "ok": true
      },
      {
       "t": "It means $3 \\times 125$",
       "fb": "Exponents do not multiply that way.",
       "ok": false,
       "y": "Read the exponent as a multiplication."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Check: $\\left(\\tfrac{125}{3}\\right)^3 \\ne 125$.",
       "ok": false,
       "y": "Accepted dividing by $3$ as if it were a cube root."
      },
      {
       "t": "It means $125 - 3$",
       "fb": "Exponents do not subtract.",
       "ok": false,
       "y": "Read the exponent as a subtraction."
      }
     ],
     "sol": [
      {
       "p": "A fraction exponent is a root, so find the number that cubes to $125$."
      },
      {
       "w": "$\\sqrt[3]{125} = 5$",
       "r": "Read the fraction as a root.",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$a = 125$, $m = 1$, $n = 3$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "k": "Cubing goes back: $5^3 = 125$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Evaluate",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Evaluate $144^{1/2}$ and $1296^{1/4}$.",
       "sol": [
        {
         "p": "Each fraction exponent names a root: $\\tfrac12$ a square root and $\\tfrac14$ a fourth root."
        },
        {
         "w": "$12$",
         "r": "Square root of $144$.",
         "m": "A1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$144^{1/2} = \\sqrt{144}$"
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "w": "$6$",
         "r": "Fourth root of $1296$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$6^4 = 1296$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "k": "Squaring goes back: $12^2 = 144$, and $(6^2)^2 = 36^2 = 1296$."
        }
       ],
       "ans": "$12$ and $6$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write $\\sqrt[3]{x}$ with a rational exponent.",
       "sol": [
        {
         "p": "Turn the root into a power: the index of the root goes underneath."
        },
        {
         "w": "$x^{1/3}$",
         "r": "The index becomes the denominator.",
         "m": "A1",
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
         "k": "Cubing gives back $x$: $(x^{1/3})^3 = x$."
        }
       ],
       "ans": "$x^{1/3}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "c6-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Root then power",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Evaluate $4^{5/2}$.",
       "sol": [
        {
         "p": "The $2$ underneath is a square root, which is easy to take first. Then raise to the fifth power."
        },
        {
         "w": "$(\\sqrt4)^5 = 2^5$",
         "r": "Take the square root first.",
         "m": "M1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$a = 4$, $m = 5$, $n = 2$"
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "w": "$32$",
         "r": "Work out the power.",
         "m": "A1"
        },
        {
         "k": "Squaring the answer gives $1024$, which is $4^5$."
        }
       ],
       "ans": "$32$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Evaluate $\\left(\\dfrac{8}{27}\\right)^{-2/3}$.",
       "sol": [
        {
         "p": "Read the exponent in three moves: the minus sign, then the $3$ underneath, then the $2$ on top."
        },
        {
         "w": "$\\left(\\dfrac{27}{8}\\right)^{2/3}$",
         "r": "A negative exponent takes the reciprocal.",
         "m": "M1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = \\dfrac{8}{27}$, $n = \\dfrac23$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "w": "$\\left(\\dfrac{3}{2}\\right)^2$",
         "r": "Take the cube root of top and bottom.",
         "m": "M1",
         "rules": [
          [
           "Quotient of roots",
           "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
           "$\\sqrt[3]{27} = 3$ and $\\sqrt[3]{8} = 2$"
          ]
         ],
         "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
        },
        {
         "w": "$\\dfrac94$",
         "r": "Square the result.",
         "m": "A1"
        },
        {
         "k": "Cubing $\\dfrac94$ gives $\\dfrac{729}{64}$, which is $\\left(\\dfrac{27}{8}\\right)^2$."
        }
       ],
       "ans": "$\\dfrac94$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c6-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A cube",
     "stem": "The side length of a cube with surface area $A$ is $s = \\left(\\dfrac{A}{6}\\right)^{1/2}$.\n\n[[solid box 5 5 5 | w s]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $s$ when $A = 294$ cm².",
       "sol": [
        {
         "p": "The side is given in terms of the surface area. Substitute, then read the power $\\tfrac12$ as a square root."
        },
        {
         "w": "$\\dfrac{294}{6} = 49$",
         "r": "Substitute and divide.",
         "m": "M1"
        },
        {
         "w": "$s = 49^{1/2}$",
         "r": "Write it as a root.",
         "m": "M1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$49^{1/2} = \\sqrt{49}$"
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "w": "$s = 7$ cm",
         "r": "Since $7^2 = 49$.",
         "m": "A1"
        },
        {
         "k": "Six faces of $49$ cm² make $294$ cm²."
        }
       ],
       "ans": "$7$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Simplify $x^{1/2} \\cdot x^{3/2}$ for $x > 0$.",
       "sol": [
        {
         "p": "The bases match, so add the two fraction exponents."
        },
        {
         "w": "$x^{1/2 + 3/2}$",
         "r": "Add the exponents.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$a = x$, exponents $\\dfrac12$ and $\\dfrac32$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$x^2$",
         "r": "Work out the sum.",
         "m": "A1"
        },
        {
         "k": "At $x = 4$: $2 \\times 8 = 16$, which is $4^2$."
        }
       ],
       "ans": "$x^2$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Graphing exponential functions",
   "skills": "6.3",
   "topic": "Exponential functions",
   "uses": [],
   "goal": "Graph an exponential function and state its domain, range and asymptote.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c6-p4-m1",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the horizontal asymptote of $y = 2 \\cdot 3^x - 4$?",
     "opts": [
      {
       "t": "$y = 0$",
       "fb": "The graph is shifted down by $4$.",
       "ok": false,
       "y": "Forgot the vertical shift."
      },
      {
       "t": "$y = 2$",
       "fb": "The $2$ is a stretch factor.",
       "ok": false,
       "y": "Took the coefficient as the level."
      },
      {
       "t": "$y = -2$",
       "fb": "That is the value at $x = 0$.",
       "ok": false,
       "y": "Read the $y$-intercept as the asymptote."
      },
      {
       "t": "$y = -4$",
       "fb": "The power part shrinks to nothing, leaving $-4$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find what happens to the power when $x$ is very negative."
      },
      {
       "f": "[[plot -5 3 -6 10 | grid | fn 2*3^x-4 | ha -4 | pt 0,-2 e (0, −2)]]",
       "c": "To the left the curve gets closer and closer to the dashed line."
      },
      {
       "w": "$2 \\cdot 3^x \\to 0$ as $x$ decreases, so $y \\to -4$",
       "r": "Watch the power term.",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$k = -4$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "k": "At $x = -5$, $y$ is about $-3.99$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the range of $y = 5 - 2^x$?",
     "opts": [
      {
       "t": "All real numbers",
       "fb": "The graph never goes above $5$.",
       "ok": false,
       "y": "Ignored the restriction of the power."
      },
      {
       "t": "$y \\le 5$",
       "fb": "The power is never $0$, so $5$ is not reached.",
       "ok": false,
       "y": "Included the asymptote."
      },
      {
       "t": "$y < 5$",
       "fb": "The positive power is subtracted from $5$.",
       "ok": true
      },
      {
       "t": "$y > 5$",
       "fb": "Subtracting a positive number lowers the value.",
       "ok": false,
       "y": "Forgot the minus sign in front of the power."
      }
     ],
     "sol": [
      {
       "p": "The power is always positive, so decide what subtracting it does."
      },
      {
       "w": "$2^x > 0$ gives $5 - 2^x < 5$",
       "r": "Subtract from $5$.",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$k = 5$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "f": "[[plot -5 4 -5 7 | grid | fn 5-2^x | ha 5 | pt 0,4 sw (0, 4)]]",
       "c": "The whole graph is below the dashed line $y = 5$."
      },
      {
       "k": "At $x = -10$ the value is just below $5$, and at $x = 10$ it is far below."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the $y$-intercept of $y = 3 \\cdot 2^x + 1$?",
     "opts": [
      {
       "t": "$(0, 1)$",
       "fb": "The power is $1$, not $0$.",
       "ok": false,
       "y": "Took $2^0$ to be $0$."
      },
      {
       "t": "$(0, 3)$",
       "fb": "The $+1$ is added.",
       "ok": false,
       "y": "Read only the coefficient."
      },
      {
       "t": "$(0, 4)$",
       "fb": "$2^0 = 1$, so $y = 3 + 1$.",
       "ok": true
      },
      {
       "t": "$(0, 7)$",
       "fb": "$2^0 = 1$, not $2$.",
       "ok": false,
       "y": "Treated $2^0$ as $2$."
      }
     ],
     "sol": [
      {
       "p": "Put zero in the exponent and remember what that power equals."
      },
      {
       "w": "$y = 3 \\cdot 2^0 + 1 = 4$",
       "r": "Substitute $x = 0$.",
       "rules": [
        [
         "Zero exponent",
         "$a^0 = 1$ when $a \\ne 0$",
         "$2^0 = 1$"
        ]
       ],
       "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
      },
      {
       "f": "[[plot -4 3 -2 14 | grid | fn 3*2^x+1 | ha 1 | pt 0,4 e (0, 4)]]",
       "c": ""
      },
      {
       "k": "The next point $x = 1$ gives $7$, and the change from $4$ is $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A table and a graph",
     "stem": "Consider $y = 2^x - 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Complete the values for $x = -1, 0, 1, 2$ and sketch the graph.",
       "sol": [
        {
         "p": "Use inputs near zero, including a negative one."
        },
        {
         "w": "$y = -0.5, 0, 1, 3$",
         "r": "Work out each power and subtract $1$.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$2^{-1} = \\tfrac12$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "w": "[[plot -4 4 -2 7 | fn 2^x-1 | ha -1 | pt -1,-0.5 nw (−1, −0.5) | pt 0,0 nw (0, 0) | pt 1,1 se (1, 1) | pt 2,3 se (2, 3)]]",
         "r": "Draw a smooth curve with the asymptote dashed.",
         "m": "A1"
        },
        {
         "k": "The values double their distance from $-1$ at each step."
        }
       ],
       "ans": "Points $(-1, -0.5)$, $(0, 0)$, $(1, 1)$, $(2, 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the asymptote and the range.",
       "sol": [
        {
         "p": "The shift of $-1$ moves both the asymptote and the range."
        },
        {
         "w": "Asymptote $y = -1$",
         "r": "Read the vertical shift.",
         "m": "A1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           "$k = -1$"
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "w": "Range $y > -1$",
         "r": "The power is always positive.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "outputs above the asymptote"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "At $x = -6$ the value is about $-0.98$, still above $-1$."
        }
       ],
       "ans": "$y = -1$; $y > -1$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c6-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Decay with a shift",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "For $y = 3(0.5)^x + 2$, state the asymptote, the $y$-intercept, the domain and the range.",
       "sol": [
        {
         "p": "The base, the coefficient and the added constant each decide one feature."
        },
        {
         "w": "Asymptote $y = 2$",
         "r": "The constant added to the power.",
         "m": "A1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           "$k = 2$"
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "w": "$y$-intercept $(0, 5)$",
         "r": "Substitute $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$(0.5)^0 = 1$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "Domain: all real numbers",
         "r": "Any number may be used as an exponent.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "no restriction on $x$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "Range: $y > 2$",
         "r": "The power term stays positive.",
         "m": "A1",
         "rules": [
          [
           "Exponential decay",
           "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
           "the values fall toward $2$"
          ]
         ],
         "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
        },
        {
         "f": "[[plot -3 7 -1 14 | fn 3*0.5^x+2 | ha 2 | pt 0,5 ne (0, 5)]]",
         "c": ""
        },
        {
         "k": "The point $x = 1$ gives $3.5$, between $5$ and $2$."
        }
       ],
       "ans": "$y = 2$, $(0, 5)$, all real $x$, $y > 2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c6-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Reflected growth",
     "stem": "Consider $y = 8 - 2^x$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the intercepts.",
       "sol": [
        {
         "p": "Set each coordinate to zero in turn and use powers of $2$."
        },
        {
         "w": "$x = 0$: $\\; y = 7$",
         "r": "Find the $y$-intercept.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$2^0 = 1$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "$2^x = 8$",
         "r": "Set $y = 0$.",
         "m": "M1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $x$-axis"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$x = 3$",
         "r": "Write $8$ as $2^3$.",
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
         "k": "Putting $x = 3$ back gives a height of zero, since $2^3$ uses up the $8$."
        }
       ],
       "ans": "$(0, 7)$ and $(3, 0)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch the graph, showing the asymptote.",
       "sol": [
        {
         "p": "The graph is $y = 2^x$ turned over and raised by $8$."
        },
        {
         "w": "Asymptote $y = 8$, curve falling through $(0, 7)$ and $(3, 0)$",
         "r": "Draw the features first.",
         "m": "M1",
         "rules": [
          [
           "Reflection in the x-axis",
           "$y = -f(x)$",
           "$-2^x$, then up $8$"
          ]
         ],
         "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
        },
        {
         "w": "[[plot -5 5 -6 11 | fn 8-2^x | ha 8 | pt 0,7 sw (0, 7) | pt 3,0 ne (3, 0)]]",
         "r": "Draw the curve down from the asymptote.",
         "m": "A1"
        },
        {
         "k": "Far to the left the curve sits just under $8$."
        }
       ],
       "ans": "A falling curve under $y = 8$ through $(0, 7)$ and $(3, 0)$"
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
   "title": "Exponential function from two points",
   "skills": "6.4",
   "topic": "Exponential functions",
   "uses": [
    4
   ],
   "goal": "Write an exponential function from a graph, a situation or a few facts about it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c6-p5-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which situation is modeled by $y = 500(1.08)^x$?",
     "opts": [
      {
       "t": "A balance that grows by $500$ each year",
       "fb": "Adding the same amount makes a line.",
       "ok": false,
       "y": "Described linear growth."
      },
      {
       "t": "A balance of $500$ that grows by $8\\%$ each year",
       "fb": "The multiplier $1.08$ means $8\\%$ is added.",
       "ok": true
      },
      {
       "t": "A balance of $500$ that grows by $108\\%$ each year",
       "fb": "A $108\\%$ increase would multiply by $2.08$.",
       "ok": false,
       "y": "Read the multiplier as the rate."
      },
      {
       "t": "A balance of $500$ that falls by $8\\%$ each year",
       "fb": "A fall needs a multiplier below $1$.",
       "ok": false,
       "y": "Ignored that $1.08$ is above $1$."
      }
     ],
     "sol": [
      {
       "p": "Identify the starting value and what each step multiplies by."
      },
      {
       "w": "Start $500$, multiplier $1.08 = 1 + 0.08$",
       "r": "Split the multiplier.",
       "rules": [
        [
         "Exponential growth",
         "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
         "$a = 500$, $r = 0.08$"
        ]
       ],
       "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
      },
      {
       "k": "After one year the value is $540$, which is $40$ more, $8\\%$ of $500$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "An exponential graph passes through $(0, 3)$ and $(1, 12)$. Which function is it?",
     "opts": [
      {
       "t": "$y = 3 \\cdot 9^x$",
       "fb": "$12 \\div 3 = 4$.",
       "ok": false,
       "y": "Subtracted instead of dividing to find the factor."
      },
      {
       "t": "$y = 4 \\cdot 3^x$",
       "fb": "At $x = 0$ this gives $4$.",
       "ok": false,
       "y": "Swapped the starting value and the multiplier."
      },
      {
       "t": "$y = 3 + 9x$",
       "fb": "That is a line, not an exponential.",
       "ok": false,
       "y": "Added the difference each step."
      },
      {
       "t": "$y = 3 \\cdot 4^x$",
       "fb": "The value at $0$ is $3$ and each step multiplies by $4$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The point at $x = 0$ gives the start, and the ratio of the two values gives the base."
      },
      {
       "f": "[[plot -2 3 -2 18 | grid | fn 3*4^x | pt 0,3 nw (0, 3) | pt 1,12 w (1, 12) | tag 0.9,6 e × b]]",
       "c": "Let $b$ be the multiplier for one step to the right."
      },
      {
       "w": "$b = \\dfrac{12}{3} = 4$",
       "r": "Divide the next value by the first.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "$a = 3$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "k": "Putting $x = 1$ into the function returns $12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which function shows exponential decay?",
     "opts": [
      {
       "t": "$y = 0.6(7)^x$",
       "fb": "The base is $7$, so it grows.",
       "ok": false,
       "y": "Looked at the coefficient instead of the base."
      },
      {
       "t": "$y = 7(1.6)^x$",
       "fb": "A base above $1$ grows.",
       "ok": false,
       "y": "Thought any decimal means decay."
      },
      {
       "t": "$y = 7 - 0.6x$",
       "fb": "This falls by the same amount, so it is linear.",
       "ok": false,
       "y": "Mistook a falling line for decay."
      },
      {
       "t": "$y = 7(0.6)^x$",
       "fb": "The base is between $0$ and $1$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Decay depends only on the number that is raised to the power."
      },
      {
       "f": "[[plot -3 6 -1 6 | grid | fn 2*0.6^x | fd 2*1.3^x | tag 3,1 n base 0.6 | tag 2.6,5 w base > 1]]",
       "c": "A base between $0$ and $1$ makes the graph fall."
      },
      {
       "w": "Base $0.6$ satisfies $0 < 0.6 < 1$",
       "r": "Inspect the base.",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$1 - r = 0.6$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "The values $7$, $4.2$, $2.52$ get smaller."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two points",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The graph of $y = ab^x$ passes through $(0, 5)$ and $(3, 40)$. Find $a$ and $b$.",
       "sol": [
        {
         "p": "The point on the $y$-axis gives $a$ straight away."
        },
        {
         "f": "[[plot -2 4 -5 50 | grid | fn 5*2^x | pt 0,5 nw (0, 5) | pt 3,40 w (3, 40)]]",
         "c": "From $x = 0$ to $x = 3$ there are three equal multiplications by $b$."
        },
        {
         "w": "$5 = ab^0$, so $a = 5$",
         "r": "Use $(0, 5)$.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$b^0 = 1$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "$40 = 5b^3$, so $b^3 = 8$",
         "r": "Use $(3, 40)$ and divide by $5$.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "$(3, 40)$ lies on the curve"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$b = 2$",
         "r": "Take the cube root.",
         "m": "A1"
        },
        {
         "k": "Doubling $5$ three times gives $10$, $20$, $40$, matching the model."
        }
       ],
       "ans": "$a = 5$, $b = 2$"
      }
     ],
     "marks": 3
    },
    {
     "id": "c6-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "No starting value",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The points $(2, 18)$ and $(5, 486)$ lie on $y = ab^x$. Find $a$ and $b$.",
       "sol": [
        {
         "p": "Dividing the two equations removes $a$ and leaves the base."
        },
        {
         "w": "$18 = ab^2$ and $486 = ab^5$",
         "r": "Write an equation for each point.",
         "m": "M1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           "two points give two equations"
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "f": "[[plot -1 6 -50 600 | grid | fn 2*3^x | pt 2,18 n (2, 18) | pt 5,486 w (5, 486)]]",
         "c": "From $x = 2$ to $x = 5$ there are three equal multiplications by $b$."
        },
        {
         "w": "$b^3 = \\dfrac{486}{18} = 27$, so $b = 3$",
         "r": "Divide the second by the first.",
         "m": "A1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$b^5 \\div b^2 = b^3$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$a = \\dfrac{18}{9} = 2$",
         "r": "Substitute $b = 3$ into the first equation.",
         "m": "A1"
        },
        {
         "k": "Five trebling steps from $2$ run $6, 18, 54, 162, 486$."
        }
       ],
       "ans": "$a = 2$, $b = 3$"
      }
     ],
     "marks": 3
    },
    {
     "id": "c6-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An asymptote",
     "stem": "The function $f(x) = a \\cdot b^x + c$, with $b > 0$, has the horizontal asymptote $y = -3$. Its graph passes through $(0, 1)$ and $(2, 33)$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "State the value of $c$.",
       "sol": [
        {
         "p": "The asymptote is the level the powers never let go of."
        },
        {
         "f": "[[plot -4 3 -6 40 | grid | fn 4*3^x-3 | ha -3 | pt 0,1 nw (0, 1) | pt 2,33 w (2, 33)]]",
         "c": "The curve gets close to the dashed line $y = -3$."
        },
        {
         "w": "$c = -3$",
         "r": "Match the asymptote.",
         "m": "A1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           "$k = -3$"
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "k": "As $x$ becomes very negative, $a \\cdot b^x$ shrinks toward $0$."
        }
       ],
       "ans": "$c = -3$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find $a$ and $b$.",
       "sol": [
        {
         "p": "With $c$ known, each point gives an equation, and the first one gives $a$."
        },
        {
         "w": "$1 = a \\cdot b^0 - 3$, so $a = 4$",
         "r": "Substitute $(0, 1)$.",
         "m": "M1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$b^0 = 1$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "$33 = 4b^2 - 3$",
         "r": "Substitute $(2, 33)$.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "$(2, 33)$ lies on the curve"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$b^2 = 9$",
         "r": "Add $3$ and divide by $4$.",
         "m": "A1"
        },
        {
         "w": "$b = 3$, rejecting $-3$ since $b > 0$",
         "r": "Take the square root.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$b^2 = 9$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "k": "At $x = 2$, four lots of $9$ make $36$, and taking away $3$ leaves $33$."
        }
       ],
       "ans": "$a = 4$, $b = 3$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Exponential growth",
   "skills": "6.5",
   "topic": "Exponential functions",
   "uses": [
    5
   ],
   "goal": "Model quantities that rise by the same percentage each step.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c6-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A quantity grows by $6\\%$ each year. The growth factor is",
     "opts": [
      {
       "t": "$0.06$",
       "fb": "That is only the increase.",
       "ok": false,
       "y": "Kept only the increase and lost the original amount."
      },
      {
       "t": "$6$",
       "fb": "That would multiply by six.",
       "ok": false,
       "y": "Used the percent itself as the multiplier."
      },
      {
       "t": "$1.6$",
       "fb": "$6\\%$ is $0.06$.",
       "ok": false,
       "y": "Wrote $6\\%$ as $0.6$."
      },
      {
       "t": "$1.06$",
       "fb": "Keep $100\\%$ and add $6\\%$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The new amount is all of the old amount plus $6\\%$ of it."
      },
      {
       "f": "[[geo auto 320 100 | poly 0,0 10,0 10,1.1 0,1.1 | part 10,0 11.4,0 11.4,1.1 10,1.1 | name 5,0.55 1 | name 10.7,0.55 r | dim 0,1.1 11.4,1.1 b | seg 5.7,2.311 5.7,2.311]]",
       "c": "The rate $r$ is the extra $6\\%$. The factor $b$ is the whole bar. The extra piece is not to scale."
      },
      {
       "w": "$b = 1 + r = 1.06$",
       "r": "Call the growth factor $b$ and the rate $r$, then add the rate to $1$.",
       "rules": [
        [
         "Exponential growth",
         "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
         "$r = 0.06$"
        ]
       ],
       "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
      },
      {
       "k": "On $100$ baht, a $6\\%$ rise gives $106$ baht."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p6-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To model $500$ baht earning $4\\%$ interest each year, first write",
     "opts": [
      {
       "t": "$y = 500(4)^t$",
       "fb": "$4\\%$ is $0.04$.",
       "ok": false,
       "y": "Used $4$ as the multiplier instead of $1.04$."
      },
      {
       "t": "$y = 500(0.04)^t$",
       "fb": "That keeps only the interest.",
       "ok": false,
       "y": "Left out the $100\\%$ that stays."
      },
      {
       "t": "$y = 500(1.04)^t$",
       "fb": "Start times growth factor to the power of time.",
       "ok": true
      },
      {
       "t": "$y = 500 + 4t$",
       "fb": "That adds a fixed amount.",
       "ok": false,
       "y": "Added $4$ baht each year instead of $4$ percent."
      }
     ],
     "sol": [
      {
       "p": "Interest on interest is repeated multiplying, so build the start times a factor to the power of the years."
      },
      {
       "w": "$y = 500(1.04)^t$",
       "r": "Let $y$ be the baht after $t$ years, with start $500$ and factor $1.04$.",
       "rules": [
        [
         "Exponential growth",
         "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
         "$a = 500$, $r = 0.04$"
        ]
       ],
       "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
      },
      {
       "k": "At $t = 1$ this gives $520$, which is $500$ plus $4\\%$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says a $10\\%$ rise for two years is a $20\\%$ rise. What is true?",
     "opts": [
      {
       "t": "It is $100\\%$",
       "fb": "$1.1^2$ is $1.21$.",
       "ok": false,
       "y": "Read the factor $1.21$ as doubling."
      },
      {
       "t": "It is $11\\%$",
       "fb": "Both rises count.",
       "ok": false,
       "y": "Counted one rise of $10\\%$ and only $1\\%$ for the other."
      },
      {
       "t": "It is $21\\%$, since $1.1^2 = 1.21$",
       "fb": "The second rise acts on the larger amount.",
       "ok": true
      },
      {
       "t": "It is exactly $20\\%$",
       "fb": "The second $10\\%$ is of a bigger number.",
       "ok": false,
       "y": "Added the percents, as if both rises used the first amount."
      }
     ],
     "sol": [
      {
       "p": "The second $10\\%$ is taken on the new, larger amount, so multiply the factors."
      },
      {
       "f": "[[bars 100 110 121 | start year_1 year_2 | yl Amount | vals]]",
       "c": "The second rise is $10\\%$ of a larger amount."
      },
      {
       "w": "$1.1 \\times 1.1 = 1.21$",
       "r": "Multiply the factors.",
       "rules": [
        [
         "Exponential growth",
         "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
         "$r = 0.1$ for $t = 2$ years"
        ]
       ],
       "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
      },
      {
       "k": "Start with $100$: it becomes $110$ and then $121$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read the model",
     "stem": "The number of members is $M = 120(1.25)^t$ after $t$ years.\n\n[[plot 0 6 0 500 | fn 120*1.25^x | xl years | yl members]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the starting number and the yearly percent increase.",
       "sol": [
        {
         "p": "Compare the model with a start times a factor to the power of the time."
        },
        {
         "w": "$120$ members",
         "r": "The start is the value at $t = 0$.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$1.25^0 = 1$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "$25\\%$",
         "r": "Subtract $1$ from the factor.",
         "m": "A1",
         "rules": [
          [
           "Exponential growth",
           "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
           "$1.25 = 1 + 0.25$"
          ]
         ],
         "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
        },
        {
         "k": "A quarter of $120$ is $30$, so after one year there are $150$ members."
        }
       ],
       "ans": "$120$, $25\\%$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $M$ after $2$ years.",
       "sol": [
        {
         "p": "The time is given, so substitute it into the model."
        },
        {
         "f": "[[plot 0 6 0 500 | fn 120*1.25^x | guide 2,0 2,187.5 | guide 0,187.5 2,187.5 | pt 2,187.5 nw (2, ?) | pt 0,120 se (0, 120) | xl years | yl members]]",
         "c": ""
        },
        {
         "w": "$120(1.25)^2 = 187.5$, about $188$",
         "r": "Put $t = 2$ into the model.",
         "m": "A1"
        },
        {
         "k": "Grow one year at a time: $120$, then $150$, then $187.5$."
        }
       ],
       "ans": "About $188$"
      }
     ],
     "marks": 3
    },
    {
     "id": "c6-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Savings",
     "stem": "$8000$ baht earns $5\\%$ compound interest each year.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write a model and find the amount after $3$ years.",
       "sol": [
        {
         "p": "Compound interest multiplies the amount by the same factor every year."
        },
        {
         "w": "$A = 8000(1.05)^t$",
         "r": "Let $A$ be the baht after $t$ years. Use start times growth factor.",
         "m": "M1",
         "rules": [
          [
           "Exponential growth",
           "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
           "$a = 8000$, $r = 0.05$"
          ]
         ],
         "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
        },
        {
         "w": "$A = 8000(1.05)^3$",
         "r": "Put $t = 3$.",
         "m": "M1"
        },
        {
         "w": "$9261$ baht",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 6 0 12000 | fn 8000*1.05^x | pt 0,8000 se (0, 8000) | pt 3,9261 se (3, 9261) | xl t (years) | yl A (baht)]]",
         "c": ""
        },
        {
         "k": "Year by year: $8400$, $8820$, $9261$."
        }
       ],
       "ans": "$9261$ baht"
      }
     ],
     "marks": 3
    },
    {
     "id": "c6-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Doubling",
     "stem": "A colony starts with $50$ cells and doubles every $3$ hours.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the number $N$ after $t$ hours.",
       "sol": [
        {
         "p": "Doubling every $3$ hours means the exponent counts how many $3$-hour periods have passed."
        },
        {
         "w": "$N = 50 \\cdot 2^{t/3}$",
         "r": "The exponent counts the doubling periods.",
         "m": "A1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           "$a = 50$, $b = 2$, exponent $\\dfrac{t}{3}$"
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "w": "Check: $t = 3$ gives $100$",
         "r": "Test one period.",
         "m": "A1"
        },
        {
         "k": "At $t = 6$ it gives $200$, which is two doublings of $50$."
        }
       ],
       "ans": "$N = 50 \\cdot 2^{t/3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How long until there are $1600$ cells?",
       "sol": [
        {
         "p": "Set the number of cells equal to $1600$ and write both sides as powers of $2$."
        },
        {
         "w": "$2^{t/3} = 32 = 2^5$",
         "r": "Divide by $50$ and write as a power of $2$.",
         "m": "M1"
        },
        {
         "w": "$t = 15$ hours",
         "r": "Match the exponents.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "$\\dfrac{t}{3} = 5$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "f": "[[plot 0 18 0 2000 | fn 50*2^(x/3) | dots 0,50 3,100 6,200 9,400 12,800 | pt 15,1600 w (15, 1600) | xl hours | yl cells]]",
         "c": ""
        },
        {
         "k": "Five doublings give $100, 200, 400, 800, 1600$, and take $5 \\times 3$ hours."
        }
       ],
       "ans": "$15$ hours"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 10,
   "title": "Exponential decay",
   "skills": "6.5",
   "topic": "Exponential functions",
   "uses": [
    6
   ],
   "goal": "Model quantities that fall by the same percentage each step.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c6-p10-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A car loses $15\\%$ of its value each year. The decay factor is",
     "opts": [
      {
       "t": "$0.85$",
       "fb": "$100\\% - 15\\% = 85\\%$ remains.",
       "ok": true
      },
      {
       "t": "$0.15$",
       "fb": "That is the part lost.",
       "ok": false,
       "y": "Used the part lost, not the part kept."
      },
      {
       "t": "$1.15$",
       "fb": "That is growth.",
       "ok": false,
       "y": "Added the rate, which makes the value grow."
      },
      {
       "t": "$-0.15$",
       "fb": "A factor is positive.",
       "ok": false,
       "y": "Put a minus sign on the rate to show a loss."
      }
     ],
     "sol": [
      {
       "p": "The factor describes what is left, not what is lost."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 10.2,0 10.2,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0 | name 0,-0.8 0 | seg 10.2,-0.25 10.2,1.35 | name 9.665,1.85 b = ? | name 9.665,-0.8 new value | seg 12,-0.25 12,1.35 | name 12.535,1.85 1 | name 12.535,-0.8 old | name 11.1,0.55 r]]",
       "c": "The factor $b$ is the shaded part. The rate $r = 15\\%$ is the part that is lost."
      },
      {
       "w": "$b = 1 - r = 0.85$",
       "r": "Call the decay factor $b$ and the rate $r$, then subtract the rate from $1$.",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$r = 0.15$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "Something worth $100$ baht loses $15$ baht and is worth $85$ baht."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p10-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$y = a b^t$ with $a > 0$ shows decay when",
     "opts": [
      {
       "t": "$0 < b < 1$",
       "fb": "Each step keeps only a part.",
       "ok": true
      },
      {
       "t": "$a < 1$",
       "fb": "The start value does not decide growth or decay.",
       "ok": false,
       "y": "Looked at the start value instead of the multiplier."
      },
      {
       "t": "$b < 0$",
       "fb": "The base of an exponential function is positive.",
       "ok": false,
       "y": "Allowed a negative base, which an exponential function cannot have."
      },
      {
       "t": "$b > 1$",
       "fb": "That is growth.",
       "ok": false,
       "y": "Chose the case that grows."
      }
     ],
     "sol": [
      {
       "p": "The base multiplies at every step, so ask when multiplying makes a positive value smaller."
      },
      {
       "f": "[[plot 0 6 0 10 | fn 8*0.6^x | fd 2*1.3^x]]",
       "c": "The solid curve has b = 0.6 and falls. The dashed curve has b = 1.3 and rises."
      },
      {
       "w": "Multiplying by a number below $1$ shrinks",
       "r": "Look at the base.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "decay needs $0 < b < 1$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "k": "With $a = 8$ and $b = 0.6$ the values are $8$, $4.8$, $2.88$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p10-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The value $y = 900(0.5)^t$ halves each year. Will it ever be $0$?",
     "opts": [
      {
       "t": "Yes, when $t = 0$",
       "fb": "At $t = 0$ it is $900$.",
       "ok": false,
       "y": "Mixed up the start of the graph with a value of $0$."
      },
      {
       "t": "No, it gets closer to $0$ but stays positive",
       "fb": "Half of a positive number is positive.",
       "ok": true
      },
      {
       "t": "Yes, after $900$ years",
       "fb": "It is still positive then.",
       "ok": false,
       "y": "Took $1$ away each year instead of halving."
      },
      {
       "t": "Yes, after $2$ years",
       "fb": "After $2$ years it is $225$.",
       "ok": false,
       "y": "Took $450$ away twice instead of halving."
      }
     ],
     "sol": [
      {
       "p": "Think about what one step does to a positive number: halving always leaves something."
      },
      {
       "f": "[[plot 0 8 0 1000 | fn 900*0.5^x | dots 0,900 1,450 2,225 3,112.5 4,56.25]]",
       "c": "The curve gets closer to the horizontal axis but never touches it."
      },
      {
       "w": "$900(0.5)^t > 0$",
       "r": "Each step keeps half.",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$a = 900$, $r = 0.5$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "After ten years there is still $900 \\div 1024$, about $0.88$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read the model",
     "stem": "A phone's value is $V = 24000(0.8)^t$ baht.\n\n[[plot 0 10 0 26000 | fn 24000*0.8^x | xl years | yl value (baht)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the starting value and the yearly percent decrease.",
       "sol": [
        {
         "p": "The number in front is the start, and the number being raised tells what is kept each year."
        },
        {
         "w": "$24000$ baht",
         "r": "Read the value at $t = 0$.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$0.8^0 = 1$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "$20\\%$",
         "r": "Subtract the factor from $1$.",
         "m": "A1",
         "rules": [
          [
           "Exponential decay",
           "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
           "$0.8 = 1 - 0.2$"
          ]
         ],
         "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
        },
        {
         "k": "A $20\\%$ loss on $24000$ is $4800$, leaving $19200$ baht after a year."
        }
       ],
       "ans": "$24000$ baht, $20\\%$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the value after $2$ years.",
       "sol": [
        {
         "p": "The model already gives the value, so only the number of years is needed."
        },
        {
         "f": "[[plot 0 10 0 26000 | fn 24000*0.8^x | guide 2,0 2,15360 | guide 0,15360 2,15360 | pt 2,15360 ne (2, ?) | xl years | yl value (baht)]]",
         "c": ""
        },
        {
         "w": "$24000(0.8)^2 = 15360$",
         "r": "Put $t = 2$ into the model.",
         "m": "A1"
        },
        {
         "k": "One year at a time: $19200$, then $15360$."
        }
       ],
       "ans": "$15360$ baht"
      }
     ],
     "marks": 3
    },
    {
     "id": "c6-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Medicine",
     "stem": "A body clears $30\\%$ of a $200$ mg dose each hour.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write a model and find the amount after $3$ hours.",
       "sol": [
        {
         "p": "The multiplier is what stays in the body each hour, not what leaves."
        },
        {
         "w": "$m = 200(0.7)^t$",
         "r": "Let $m$ be the mg left after $t$ hours. $70\\%$ remains each hour.",
         "m": "M1",
         "rules": [
          [
           "Exponential decay",
           "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
           "$a = 200$, $r = 0.3$"
          ]
         ],
         "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
        },
        {
         "w": "$m = 200(0.7)^3$",
         "r": "Put $t = 3$.",
         "m": "M1"
        },
        {
         "w": "$68.6$ mg",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 8 0 220 | fn 200*0.7^x | pt 0,200 ne (0, 200) | pt 3,68.6 ne (3, 68.6) | xl t (hours) | yl m (mg)]]",
         "c": ""
        },
        {
         "k": "Hour by hour the amount is $140$, $98$, $68.6$."
        }
       ],
       "ans": "$68.6$ mg"
      }
     ],
     "marks": 3
    },
    {
     "id": "c6-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Half-life",
     "stem": "A sample of $96$ g halves every $5$ days.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the mass after $d$ days.",
       "sol": [
        {
         "p": "Every $5$ days is one halving, so the exponent counts the halvings."
        },
        {
         "w": "$m = 96 \\left(\\dfrac12\\right)^{d/5}$",
         "r": "Let $m$ be the grams left. The exponent counts the half-lives.",
         "m": "A1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           "$a = 96$, $b = \\dfrac12$, exponent $\\dfrac{d}{5}$"
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "w": "Check: $d = 5$ gives $48$ g",
         "r": "Test one half-life.",
         "m": "A1"
        },
        {
         "k": "Ten days is two halvings, taking $96$ g to $24$ g."
        }
       ],
       "ans": "$m = 96(\\tfrac12)^{d/5}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "After how many days is the mass $6$ g?",
       "sol": [
        {
         "p": "Set the mass equal to $6$ and write the fraction you get as a power of one half."
        },
        {
         "w": "$\\left(\\dfrac12\\right)^{d/5} = \\dfrac{1}{16}$",
         "r": "Divide by $96$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{d}{5} = 4$",
         "r": "Write $\\tfrac{1}{16}$ as $\\left(\\tfrac12\\right)^4$.",
         "m": "M1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "both sides have base $\\dfrac12$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "w": "$d = 20$ days",
         "r": "Multiply by $5$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 25 0 100 | fn 96*0.5^(x/5) | dots 0,96 5,48 10,24 15,12 | pt 20,6 ne (20, 6) | xl d (days) | yl m (g)]]",
         "c": ""
        },
        {
         "k": "Four halvings give $48, 24, 12, 6$."
        }
       ],
       "ans": "$20$ days"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Rewriting exponential functions",
   "skills": "6.6",
   "topic": "Exponential functions",
   "uses": [
    1
   ],
   "goal": "Use the exponent rules to write one exponential function in another form.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c6-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which function has the same graph as $f(x) = 2^{x+3}$?",
     "opts": [
      {
       "t": "$g(x) = 8 \\cdot 2^x$",
       "fb": "A shift of $3$ equals a vertical dilation by $8$.",
       "ok": true
      },
      {
       "t": "$g(x) = 2^{3x}$",
       "fb": "That multiplies the exponent.",
       "ok": false,
       "y": "Turned a sum of exponents into a product."
      },
      {
       "t": "$g(x) = 2^x + 8$",
       "fb": "That moves the graph up.",
       "ok": false,
       "y": "Added where the rule multiplies."
      },
      {
       "t": "$g(x) = 6 \\cdot 2^x$",
       "fb": "$2^3 = 8$, not $6$.",
       "ok": false,
       "y": "Multiplied the base by the exponent."
      }
     ],
     "sol": [
      {
       "p": "Split the exponent that is a sum into a product of powers."
      },
      {
       "w": "$2^{x+3} = 2^x \\cdot 2^3 = 8 \\cdot 2^x$",
       "r": "Separate the two parts of the exponent.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         ""
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "f": "[[plot -5 3 -2 20 | fd 2^x | fn 8*2^x | pt 0,1 nw (0, 1) | pt -3,1 nw (−3, 1) | pt 0,8 ne (0, 8) | step 1 4]]",
       "c": "Dashed: $y = 2^x$. A shift of $3$ left and a stretch by $8$ give the same graph."
      },
      {
       "k": "At $x = 0$ both give $8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is equal to $9^{x/2}$?",
     "opts": [
      {
       "t": "$4.5^x$",
       "fb": "Halving the base is not allowed.",
       "ok": false,
       "y": "Divided the base by the $2$ in the exponent."
      },
      {
       "t": "$3^x$",
       "fb": "$9 = 3^2$, so the exponents multiply to $x$.",
       "ok": true
      },
      {
       "t": "$3^{x/4}$",
       "fb": "The exponent gets larger, not smaller.",
       "ok": false,
       "y": "Divided the exponents instead of multiplying."
      },
      {
       "t": "$\\dfrac{9^x}{2}$",
       "fb": "The $2$ belongs to the exponent.",
       "ok": false,
       "y": "Moved the divisor out of the power."
      }
     ],
     "sol": [
      {
       "p": "Write $9$ as a power of $3$ and use the power rule."
      },
      {
       "w": "$(3^2)^{x/2} = 3^x$",
       "r": "Multiply the exponents.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         ""
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "Testing the input $2$, each expression comes to $9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The amount $A(t) = 500(1.21)^t$ is given with $t$ in years. Which gives the same amount with a factor for every half year?",
     "opts": [
      {
       "t": "$250(1.21)^{2t}$",
       "fb": "The starting amount does not change.",
       "ok": false,
       "y": "Halved the start as well as the time."
      },
      {
       "t": "$500(1.21)^{t/2}$",
       "fb": "That takes two years for each factor.",
       "ok": false,
       "y": "Halved the exponent."
      },
      {
       "t": "$500(1.1)^{2t}$",
       "fb": "$1.1^2 = 1.21$.",
       "ok": true
      },
      {
       "t": "$500(0.605)^{2t}$",
       "fb": "Halving the base is not the same as taking a root.",
       "ok": false,
       "y": "Divided the multiplier by $2$."
      }
     ],
     "sol": [
      {
       "p": "Ask what factor, used twice, gives the yearly factor."
      },
      {
       "w": "$1.21^t = (1.1^2)^t = 1.1^{2t}$",
       "r": "Take the square root of the yearly factor.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         ""
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "After one year $1.1 \\times 1.1 = 1.21$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Rewrite",
     "stem": "Write each function in the form $f(x) = a \\cdot b^x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$f(x) = 5 \\cdot 2^{x-1}$",
       "sol": [
        {
         "p": "Split off the constant part of the exponent."
        },
        {
         "w": "$5 \\cdot 2^x \\cdot 2^{-1}$",
         "r": "Separate the exponent into two powers.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           ""
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$f(x) = \\dfrac52 \\cdot 2^x$",
         "r": "Combine the constants.",
         "m": "A1"
        },
        {
         "k": "The original and the rewritten rule both produce $5$ from the input $1$."
        }
       ],
       "ans": "$\\dfrac52 \\cdot 2^x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$f(x) = 3^{2x+1}$",
       "sol": [
        {
         "p": "Take out the single factor of $3$ and then combine the doubled exponent."
        },
        {
         "w": "$3^{2x} \\cdot 3$",
         "r": "Separate the exponent into two powers.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           ""
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$f(x) = 3 \\cdot 9^x$",
         "r": "Write $3^{2x}$ as a power of $9$.",
         "m": "A1"
        },
        {
         "k": "At the start, $3^{1}$ and $3 \\cdot 9^0$ give the same value $3$."
        }
       ],
       "ans": "$3 \\cdot 9^x$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c6-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Change the time unit",
     "stem": "A culture of cells has size $N(t) = 300(8)^{t/6}$, where $t$ is in hours.",
     "hint": "units",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $N(t)$ in the form $300 \\cdot b^t$ with $b$ exact.",
       "sol": [
        {
         "p": "Move the $\\tfrac16$ inside the base."
        },
        {
         "w": "$N(t) = 300 \\left(8^{1/6}\\right)^t$",
         "r": "Rewrite the exponent as a product.",
         "m": "M1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           ""
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "w": "$8^{1/6} = \\left(2^3\\right)^{1/6} = \\sqrt2$, so $N(t) = 300(\\sqrt2)^t$",
         "r": "Write $8$ as a power of $2$.",
         "m": "A1"
        },
        {
         "k": "Two hours of multiplying by $\\sqrt2$ double the culture."
        }
       ],
       "ans": "$300(\\sqrt2)^t$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $N$ in terms of $d$, the time in days, and state the factor of growth for one day.",
       "sol": [
        {
         "p": "One day is $24$ hours, so replace $t$ by $24d$."
        },
        {
         "w": "$N = 300 \\cdot 8^{24d/6} = 300 \\cdot 8^{4d}$",
         "r": "Let $d$ be the number of days, so $t = 24d$.",
         "m": "M1"
        },
        {
         "w": "$8^4 = 4096$, so the factor for one day is $4096$",
         "r": "Work out the factor.",
         "m": "A1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           ""
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "k": "Over $24$ hours there are four blocks of $6$ hours, each multiplying by $8$."
        }
       ],
       "ans": "$300 \\cdot 4096^d$, factor $4096$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "How long does the culture take to double?",
       "sol": [
        {
         "p": "Use the form with base $\\sqrt2$."
        },
        {
         "f": "[[plot -0.6 7 -200 2800 | fn 300*1.41421^x ; 0 6.4 | dots 0,300 2,600 4,1200 6,2400 | xl t (hours) | yl N | step 1 400]]",
         "c": "Each marked point is twice as high as the one before."
        },
        {
         "w": "$(\\sqrt2)^2 = 2$, so it takes $2$ hours",
         "r": "Find the power that gives $2$.",
         "m": "A1"
        },
        {
         "k": "After two hours the culture has gone from $300$ to $600$."
        }
       ],
       "ans": "$2$ hours"
      }
     ],
     "marks": 5
    },
    {
     "id": "c6-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two forms, one function",
     "stem": "The function $p(x) = 12 \\cdot 4^{x} - 2^{2x+1}$ can be written as $a \\cdot b^x$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $a$ and $b$.",
       "sol": [
        {
         "p": "Write both terms with the same base so that they are like terms."
        },
        {
         "w": "$2^{2x+1} = 2 \\cdot 4^x$",
         "r": "Rewrite the second term with base $4$.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           ""
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$p(x) = 12 \\cdot 4^x - 2 \\cdot 4^x$",
         "r": "Line up the like powers.",
         "m": "M1"
        },
        {
         "w": "$p(x) = 10 \\cdot 4^x$, so $a = 10$ and $b = 4$",
         "r": "Subtract the coefficients.",
         "m": "A1"
        },
        {
         "k": "Both forms agree at one point, giving $40$ when $x = 1$."
        }
       ],
       "ans": "$a = 10$, $b = 4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Hence solve $p(x) = 5$.",
       "sol": [
        {
         "p": "Divide by the coefficient and write both sides with base $2$."
        },
        {
         "w": "$4^x = \\dfrac12$",
         "r": "Divide both sides by $10$.",
         "m": "M1"
        },
        {
         "f": "[[plot -3 2 -4 40 | fn 10*4^x | ha 5 | pt -0.5,5 nw (?, 5) | step 1 10]]",
         "c": "The graph of $y = 10 \\cdot 4^x$ reaches the height $5$ to the left of the $y$-axis."
        },
        {
         "w": "$x = -\\dfrac12$",
         "r": "Write $4^x = 2^{2x}$ and $\\tfrac12 = 2^{-1}$, then compare.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           ""
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "k": "Putting the root back, ten halves make $5$."
        }
       ],
       "ans": "$x = -\\dfrac12$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A student claims that $12 \\cdot 4^x - 2^{2x+1} = 10 \\cdot 2^x$. Show with one value that the claim is false, and name the mistake.",
       "sol": [
        {
         "p": "Choose a value of $x$ where the two sides are easy to compute."
        },
        {
         "w": "At $x = 1$ the left side is $40$ and the right side is $20$",
         "r": "Compare the two sides.",
         "m": "M1"
        },
        {
         "w": "The student replaced $4^x$ by $2^x$, but $4^x = 2^{2x}$.",
         "r": "Name the wrong step.",
         "m": "R1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           ""
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "k": "The two sides agree only at $x = 0$, where each is $10$."
        }
       ],
       "ans": "False: $40 \\ne 20$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 8,
   "title": "Compound interest",
   "skills": "6.7",
   "topic": "Exponential functions",
   "uses": [
    6
   ],
   "goal": "Find what money grows to when interest is added at regular intervals, and how long it takes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c6-p8-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$5000$ baht is invested at $4\\%$ per year, compounded annually. Which gives the value after $t$ years?",
     "opts": [
      {
       "t": "$5000(1 + 0.04t)$",
       "fb": "That adds the same amount every year.",
       "ok": false,
       "y": "Used simple interest, which ignores interest on interest."
      },
      {
       "t": "$5000(1.04)^t$",
       "fb": "Each year the whole balance is multiplied by $1.04$.",
       "ok": true
      },
      {
       "t": "$5000(1.4)^t$",
       "fb": "Write $4\\%$ as a decimal first.",
       "ok": false,
       "y": "Wrote $4\\%$ as $0.4$."
      },
      {
       "t": "$5000(0.04)^t$",
       "fb": "The balance keeps its $100\\%$ as well.",
       "ok": false,
       "y": "Used the rate alone as the multiplier."
      }
     ],
     "sol": [
      {
       "p": "Ask what one year does to the whole balance."
      },
      {
       "w": "$1 + 0.04 = 1.04$",
       "r": "Add the rate to one.",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$P = 5000$, $r = 0.04$, $n = 1$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "k": "After one year this gives $5200$, which is $200$ of interest."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A rate of $6\\%$ per year is compounded monthly. By what number is the balance multiplied each month?",
     "opts": [
      {
       "t": "$1.005$",
       "fb": "The yearly rate is shared among $12$ months.",
       "ok": true
      },
      {
       "t": "$1.5$",
       "fb": "Change $6\\%$ to a decimal before dividing.",
       "ok": false,
       "y": "Divided $6$ by $12$ without changing it to a decimal."
      },
      {
       "t": "$0.005$",
       "fb": "The balance itself is kept as well.",
       "ok": false,
       "y": "Left out the $1$."
      },
      {
       "t": "$1.06$",
       "fb": "That is the multiplier for a whole year of annual compounding.",
       "ok": false,
       "y": "Applied the yearly rate every month."
      }
     ],
     "sol": [
      {
       "p": "Find the rate for one month, then add it to one."
      },
      {
       "w": "$1 + \\dfrac{0.06}{12} = 1.005$",
       "r": "Divide the yearly rate by the number of months.",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$r = 0.06$, $n = 12$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "k": "Twelve months give $1.005^{12} \\approx 1.0617$, a little more than $1.06$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p8-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A balance is modeled by $V = 2000(1.015)^{4t}$, with $t$ in years. What does this describe?",
     "opts": [
      {
       "t": "$1.5\\%$ per year, compounded every $4$ years",
       "fb": "An exponent of $4t$ means four periods each year.",
       "ok": false,
       "y": "Read $4t$ as one period in four years."
      },
      {
       "t": "$1.5\\%$ per year, compounded quarterly",
       "fb": "The $1.015$ is for one quarter.",
       "ok": false,
       "y": "Read the rate of one period as the yearly rate."
      },
      {
       "t": "$15\\%$ per year, compounded annually",
       "fb": "The exponent $4t$ counts periods.",
       "ok": false,
       "y": "Read $1.015$ as $15\\%$ and ignored the $4$."
      },
      {
       "t": "$6\\%$ per year, compounded quarterly",
       "fb": "Four periods a year, each adding $1.5\\%$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The exponent counts periods and the bracket is the multiplier for one period."
      },
      {
       "w": "$4$ periods a year, each with rate $0.015$, so $0.015 \\times 4 = 0.06$",
       "r": "Read $n$ and the yearly rate.",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$P = 2000$, $n = 4$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "k": "Then $\\dfrac{0.06}{4} = 0.015$, the rate in the bracket."
      }
     ],
     "marks": 1
    },
    {
     "id": "c6-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Annual interest",
     "stem": "$16000$ baht is invested at $3.5\\%$ per year, compounded annually.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the value after $8$ years, to the nearest baht.",
       "sol": [
        {
         "p": "The rate is added once a year, so multiply by the same factor eight times."
        },
        {
         "w": "$16000(1.035)^8$",
         "r": "Substitute into the model.",
         "m": "M1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "$P = 16000$, $r = 0.035$, $n = 1$, $t = 8$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "$21069$ baht $(21068.94\\ldots)$",
         "r": "Evaluate and round.",
         "m": "A1"
        },
        {
         "k": "Simple interest would give $16000 + 8(560) = 20480$, and compound interest gives more."
        }
       ],
       "ans": "$21069$ baht"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How much interest has been earned?",
       "sol": [
        {
         "p": "Interest is what was added to the money put in."
        },
        {
         "w": "$21069 - 16000 = 5069$ baht",
         "r": "Subtract the starting amount.",
         "m": "A1"
        },
        {
         "k": "Adding $5069$ to $16000$ returns $21069$."
        }
       ],
       "ans": "$5069$ baht"
      }
     ],
     "marks": 3
    },
    {
     "id": "c6-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Monthly compounding",
     "stem": "$2500$ dollars is invested at $4.8\\%$ per year, compounded monthly.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the value after $6$ years.",
       "sol": [
        {
         "p": "Monthly compounding uses a twelfth of the rate, twelve times each year."
        },
        {
         "w": "$2500\\left(1 + \\dfrac{0.048}{12}\\right)^{72}$",
         "r": "Use $12 \\times 6 = 72$ months.",
         "m": "M1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "$P = 2500$, $r = 0.048$, $n = 12$, $t = 6$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "$3332.48$ dollars",
         "r": "Evaluate and round to cents.",
         "m": "A1"
        },
        {
         "k": "Annual compounding would give about $3312$, and monthly compounding gives slightly more."
        }
       ],
       "ans": "$3332.48$ dollars"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "After how many years is the value $4000$ dollars? Give one decimal place.",
       "sol": [
        {
         "p": "The unknown is in the exponent, so graph the model and the target and find where they meet."
        },
        {
         "w": "Graph $y = 2500(1.004)^{12x}$ and $y = 4000$",
         "r": "Enter both sides on the calculator.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "the value equals $4000$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "G-Solv, ISCT: $x = 9.81$ $(9.8113\\ldots)$",
         "r": "Read the crossing.",
         "m": "A1"
        },
        {
         "w": "About $9.8$ years",
         "r": "Answer in years.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 14 1800 5000 | fn 2500*1.004^(12x) ; 0 13 | dash 0,4000 | pt 9.81,4000 nw (9.81, 4000) | xl t (years) | yl V | step 2 500]]",
         "c": ""
        },
        {
         "k": "At $t = 9.81$, $2500(1.004)^{117.7}$ is about $4000$."
        }
       ],
       "ans": "About $9.8$ years"
      }
     ],
     "marks": 5
    },
    {
     "id": "c6-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two banks",
     "stem": "Ana has $10000$ baht. Bank A pays $5\\%$ per year, compounded annually. Bank B pays $4.9\\%$ per year, compounded quarterly.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Which bank gives more after $5$ years, and by how much, to the nearest baht?",
       "sol": [
        {
         "p": "Work out each balance with its own number of periods, then compare."
        },
        {
         "w": "Bank A: $10000(1.05)^5 = 12762.82$",
         "r": "Five yearly periods.",
         "m": "M1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "$r = 0.05$, $n = 1$, $t = 5$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "Bank B: $10000(1.01225)^{20} = 12757.21$",
         "r": "Twenty quarterly periods.",
         "m": "A1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "$r = 0.049$, $n = 4$, $t = 5$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "Bank A, by about $6$ baht",
         "r": "Subtract the two balances.",
         "m": "A1"
        },
        {
         "k": "The higher rate at bank A just outweighs the more frequent compounding at bank B."
        }
       ],
       "ans": "Bank A, by about $6$ baht"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write bank B's balance after $t$ years in the form $ab^t$, with $b$ to 4 decimal places.",
       "sol": [
        {
         "p": "Group the four quarters of each year into a single yearly multiplier."
        },
        {
         "w": "$10000(1.01225)^{4t} = 10000(1.01225^4)^t$",
         "r": "Rewrite the exponent.",
         "m": "M1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$a = 1.01225$, $m = 4$, $n = t$"
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "w": "$10000(1.0499)^t$",
         "r": "Work out $1.01225^4$.",
         "m": "A1"
        },
        {
         "k": "The yearly multiplier $1.0499$ is just under bank A's $1.05$, which agrees with part (a)."
        }
       ],
       "ans": "$10000(1.0499)^t$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "At bank A, after how many whole years is the money first doubled?",
       "sol": [
        {
         "p": "Find when the balance reaches twice the start, then round up to a whole year."
        },
        {
         "w": "Graph $y = 1.05^x$ and $y = 2$: $x = 14.2$",
         "r": "Find the crossing.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "the multiplier equals $2$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$15$ years",
         "r": "Interest is added at the end of each year.",
         "m": "A1"
        },
        {
         "k": "$1.05^{14} = 1.98$ is under $2$, and $1.05^{15} = 2.08$ is over."
        }
       ],
       "ans": "$15$ years"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 9,
   "title": "Exponential equations with a common base",
   "skills": "6.8",
   "topic": "Exponential functions",
   "uses": [
    2,
    3
   ],
   "goal": "Solve equations where the variable is in the exponent by writing both sides with the same base.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c6-p9-m1",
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
       "t": "Write both sides as powers of $5$",
       "fb": "$25 = 5^2$ and $125 = 5^3$.",
       "ok": true
      },
      {
       "t": "Divide both sides by $25$",
       "fb": "The variable stays in the exponent.",
       "ok": false,
       "y": "Divided as if $x$ multiplied the base."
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
     "id": "c6-p9-m2",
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
       "t": "$2^{x + 6}$",
       "fb": "The $x$ must be doubled too.",
       "ok": false,
       "y": "Doubled only the $3$."
      },
      {
       "t": "$2^{2x + 3}$",
       "fb": "The $3$ must be doubled too.",
       "ok": false,
       "y": "Doubled only the $x$."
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
     "id": "c6-p9-m3",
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
       "t": "Because $3$ is odd",
       "fb": "Parity does not matter.",
       "ok": false,
       "y": "Looked at whether the base is odd or even."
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
     "id": "c6-p9-m4",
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
       "t": "One, $x = -2$",
       "fb": "$2^{-2} = \\tfrac{1}{4}$, which is positive.",
       "ok": false,
       "y": "Put a minus sign on the exponent to make the result negative."
      },
      {
       "t": "Two",
       "fb": "There are none.",
       "ok": false,
       "y": "Expected a positive and a negative solution."
      },
      {
       "t": "One, $x = 2$",
       "fb": "$2^2 = 4$.",
       "ok": false,
       "y": "Ignored the minus sign on $4$."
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
     "id": "c6-p9-f1",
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
     "id": "c6-p9-f2",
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
     "id": "c6-p9-f3",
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
     "id": "c6-p9-f4",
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
   "n": 11,
   "title": "Complex numbers",
   "skills": "N5",
   "topic": "Complex numbers",
   "uses": [],
   "goal": "Write square roots of negative numbers using i, and add, subtract and multiply complex numbers.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c6-p11-m1",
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
       "t": "$7i$",
       "fb": "$\\sqrt{-49} = \\sqrt{49}\\sqrt{-1}$.",
       "ok": true
      },
      {
       "t": "$-7$",
       "fb": "$(-7)^2 = 49$, not $-49$.",
       "ok": false,
       "y": "Moved the minus sign outside the root, as if roots ignored it."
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
     "id": "c6-p11-m2",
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
       "t": "$-9$",
       "fb": "$9i^2 = 9(-1)$.",
       "ok": true
      },
      {
       "t": "$9$",
       "fb": "$i^2 = -1$.",
       "ok": false,
       "y": "Dropped the sign that $i^2$ brings."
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
     "id": "c6-p11-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equal to $i^3$?",
     "opts": [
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
       "t": "$1$",
       "fb": "That is $i^4$.",
       "ok": false,
       "y": "Went one power too far."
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
     "id": "c6-p11-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "You multiply $(4 + i)(4 - i)$. What kind of number is the result?",
     "opts": [
      {
       "t": "Zero",
       "fb": "It equals $17$.",
       "ok": false,
       "y": "Assumed that conjugates wipe each other out completely, as opposites do."
      },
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
     "id": "c6-p11-f1",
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
     "id": "c6-p11-f2",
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
     "id": "c6-p11-f3",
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
  }
 ],
 "set": [
  {
   "id": "c6-a-s-m1",
   "type": "mcq",
   "kind": "Product of powers",
   "stem": "What is $2x^3 \\cdot 5x^4$?",
   "opts": [
    {
     "t": "$7x^7$",
     "fb": "The numbers are multiplied.",
     "ok": false,
     "y": "Added the coefficients when they are multiplied."
    },
    {
     "t": "$10x^{12}$",
     "fb": "The exponents are added, not multiplied.",
     "ok": false,
     "y": "Multiplied the exponents, which is for a power of a power."
    },
    {
     "t": "$7x^{12}$",
     "fb": "Multiply $2 \\cdot 5$ and add $3 + 4$.",
     "ok": false,
     "y": "Mixed up what to do with numbers and exponents."
    },
    {
     "t": "$10x^7$",
     "fb": "Multiply the numbers and add the exponents.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Group the numbers together and the powers of $x$ together."
    },
    {
     "w": "$2 \\cdot 5 = 10$ and $x^3 \\cdot x^4 = x^7$",
     "r": "Numbers with numbers, then like bases.",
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
     "k": "At $x = 1$ both forms equal $10$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "c6-a-s-m2",
   "type": "mcq",
   "kind": "Negative exponent",
   "stem": "What is $4^{-3}$?",
   "opts": [
    {
     "t": "$-64$",
     "fb": "A negative exponent does not make the number negative.",
     "ok": false,
     "y": "Made the value negative."
    },
    {
     "t": "$-12$",
     "fb": "A power is not multiplication by the exponent.",
     "ok": false,
     "y": "Multiplied the base by the exponent."
    },
    {
     "t": "$\\dfrac1{12}$",
     "fb": "$4^3 = 64$.",
     "ok": false,
     "y": "Took the reciprocal of $3 \\times 4$."
    },
    {
     "t": "$\\dfrac1{64}$",
     "fb": "$4^{-3} = \\dfrac{1}{4^3}$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A negative exponent says to take one over the power."
    },
    {
     "w": "$4^{-3} = \\dfrac{1}{4^3} = \\dfrac1{64}$",
     "r": "Take the reciprocal.",
     "rules": [
      [
       "Negative exponent",
       "$a^{-n} = \\dfrac{1}{a^n}$",
       "$a = 4$, $n = 3$"
      ]
     ],
     "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
    },
    {
     "k": "Multiplying by $4^3 = 64$ gives back $1$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "c6-a-s-m3",
   "type": "mcq",
   "kind": "Rational exponent",
   "stem": "What is $27^{2/3}$?",
   "opts": [
    {
     "t": "$9$",
     "fb": "$(\\sqrt[3]{27})^2 = 3^2$.",
     "ok": true
    },
    {
     "t": "$18$",
     "fb": "That is $27 \\times \\dfrac23$.",
     "ok": false,
     "y": "Multiplied $27$ by $\\tfrac23$."
    },
    {
     "t": "$3$",
     "fb": "Square the cube root.",
     "ok": false,
     "y": "Took the cube root but did not square."
    },
    {
     "t": "$243$",
     "fb": "The $3$ in the denominator is a root.",
     "ok": false,
     "y": "Used $3$ as a power instead of a root."
    }
   ],
   "sol": [
    {
     "p": "The $3$ underneath is a cube root and the $2$ on top is a square."
    },
    {
     "w": "$27^{2/3} = (\\sqrt[3]{27})^2 = 9$",
     "r": "Root first, then power.",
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
     "k": "Cubing the answer gives $729$, which is $27$ squared."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "c6-a-s-m4",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which line is a horizontal asymptote of $y = 5 \\cdot 2^x + 6$?",
   "opts": [
    {
     "t": "$x = 6$",
     "fb": "A horizontal line has the form $y =$ a number.",
     "ok": false,
     "y": "Named a vertical line."
    },
    {
     "t": "$y = 5$",
     "fb": "The $5$ multiplies the power.",
     "ok": false,
     "y": "Took the multiplier."
    },
    {
     "t": "$y = 6$",
     "fb": "The power term shrinks to zero.",
     "ok": true
    },
    {
     "t": "$y = 11$",
     "fb": "That is the value at $x = 0$.",
     "ok": false,
     "y": "Read the $y$-intercept."
    }
   ],
   "sol": [
    {
     "p": "Ask what the output settles toward."
    },
    {
     "f": "[[plot -5 2 -2 20 | grid | fn 5*2^x+6 | ha 6 | pt 0,11 w (0, 11)]]",
     "c": "To the left the curve gets closer and closer to the dashed line."
    },
    {
     "w": "$5 \\cdot 2^x \\to 0$ as $x$ decreases",
     "r": "Watch the power term.",
     "rules": [
      [
       "Exponential asymptote",
       "$y = ab^x + k$ has the horizontal asymptote $y = k$",
       "$k = 6$"
      ]
     ],
     "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
    },
    {
     "k": "At $x = -8$ the value is about $6.02$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "c6-a-s-m5",
   "type": "mcq",
   "kind": "Negative exponent",
   "stem": "What is $4^{-3}$?",
   "opts": [
    {
     "t": "$-64$",
     "fb": "A negative exponent does not make the number negative.",
     "ok": false,
     "y": "Made the value negative."
    },
    {
     "t": "$\\dfrac1{12}$",
     "fb": "$4^3 = 64$.",
     "ok": false,
     "y": "Took the reciprocal of $3 \\times 4$."
    },
    {
     "t": "$-12$",
     "fb": "A power is not multiplication by the exponent.",
     "ok": false,
     "y": "Multiplied the base by the exponent."
    },
    {
     "t": "$\\dfrac1{64}$",
     "fb": "$4^{-3} = \\dfrac{1}{4^3}$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A negative exponent says to take one over the power."
    },
    {
     "w": "$4^{-3} = \\dfrac{1}{4^3} = \\dfrac1{64}$",
     "r": "Take the reciprocal.",
     "rules": [
      [
       "Negative exponent",
       "$a^{-n} = \\dfrac{1}{a^n}$",
       "$a = 4$, $n = 3$"
      ]
     ],
     "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
    },
    {
     "k": "Multiplying by $4^3 = 64$ gives back $1$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "c6-a-s-m6",
   "type": "mcq",
   "kind": "Growth factor",
   "stem": "A population grows by $7\\%$ each year. The growth factor is",
   "opts": [
    {
     "t": "$1.7$",
     "fb": "$7\\%$ is $0.07$, not $0.7$.",
     "ok": false,
     "y": "Wrote $7\\%$ as $0.7$."
    },
    {
     "t": "$0.07$",
     "fb": "That is only the increase.",
     "ok": false,
     "y": "Kept only the increase."
    },
    {
     "t": "$7$",
     "fb": "That is a factor of seven.",
     "ok": false,
     "y": "Used the percent number itself as the multiplier."
    },
    {
     "t": "$1.07$",
     "fb": "$100\\% + 7\\% = 107\\%$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The factor covers the whole old amount plus the increase."
    },
    {
     "f": "[[geo auto 320 100 | poly 0,0 10,0 10,1.1 0,1.1 | part 10,0 11.4,0 11.4,1.1 10,1.1 | name 5,0.55 100% | name 10.7,0.55 7%]]",
     "c": "The new amount is the old amount and $7\\%$ more. The extra piece is not to scale."
    },
    {
     "w": "$1 + 0.07 = 1.07$",
     "r": "Add the rate to $1$.",
     "rules": [
      [
       "Exponential growth",
       "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
       "$r = 0.07$"
      ]
     ],
     "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
    },
    {
     "k": "A town of $200$ grows by $14$ to $214$, which is $200 \\times 1.07$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "c6-a-s-m7",
   "type": "mcq",
   "kind": "Decay or growth",
   "stem": "Which shows exponential decay?",
   "opts": [
    {
     "t": "$y = 200(0.8)^t$",
     "fb": "The base is between $0$ and $1$.",
     "ok": true
    },
    {
     "t": "$y = 8^t$",
     "fb": "The base is greater than $1$.",
     "ok": false,
     "y": "Chose a base above $1$, which grows."
    },
    {
     "t": "$y = 200 - 0.8t$",
     "fb": "This is linear.",
     "ok": false,
     "y": "Chose a falling line, which is not exponential decay."
    },
    {
     "t": "$y = 0.8(1.5)^t$",
     "fb": "The base is greater than $1$.",
     "ok": false,
     "y": "Looked at the number in front instead of the base."
    }
   ],
   "sol": [
    {
     "p": "Decay needs the variable in the exponent and a base between $0$ and $1$."
    },
    {
     "f": "[[plot -1 5 -0.5 6 | fn 4*0.8^x | fd 1.3*1.4^x | tag 4,1.64 s 0 < b < 1 | tag 3.4,4.2 w b > 1 | noxt | noyt]]",
     "c": "With a multiplier $b$ between $0$ and $1$, the graph falls."
    },
    {
     "w": "$0 < 0.8 < 1$",
     "r": "Decay means the base is less than $1$.",
     "rules": [
      [
       "Exponential function",
       "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
       "$b = 0.8$ in $y = ab^t$"
      ]
     ],
     "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
    },
    {
     "k": "The values $200$, $160$, $128$ get smaller each year."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "c6-a-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which is equal to $\\dfrac{8^{x}}{2^{x+1}}$?",
   "opts": [
    {
     "t": "$6^{-1}$",
     "fb": "Exponents are subtracted, not bases.",
     "ok": false,
     "y": "Subtracted the bases."
    },
    {
     "t": "$2^{2x - 1}$",
     "fb": "$8^x = 2^{3x}$, then subtract the exponents.",
     "ok": true
    },
    {
     "t": "$4^{x-1}$",
     "fb": "That is $2^{2x-2}$.",
     "ok": false,
     "y": "Divided the bases and kept one power."
    },
    {
     "t": "$2^{2x + 1}$",
     "fb": "The $+1$ is subtracted.",
     "ok": false,
     "y": "Added the exponents below."
    }
   ],
   "sol": [
    {
     "p": "Write both powers with base $2$."
    },
    {
     "w": "$\\dfrac{2^{3x}}{2^{x+1}} = 2^{2x - 1}$",
     "r": "Subtract the exponents.",
     "rules": [
      [
       "Quotient rule",
       "$\\dfrac{a^m}{a^n} = a^{m-n}$",
       ""
      ]
     ],
     "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
    },
    {
     "k": "Numerically at $x = 1$ the quotient is $2$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "c6-a-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$800$ dollars earns $2\\%$ per year, compounded every half year. Which gives the value after $t$ years?",
   "opts": [
    {
     "t": "$800(1.01)^{t}$",
     "fb": "Count the periods in $t$ years.",
     "ok": false,
     "y": "Halved the rate but forgot there are two periods a year."
    },
    {
     "t": "$800(1.02)^{t/2}$",
     "fb": "There are more periods than years, not fewer.",
     "ok": false,
     "y": "Divided the time by the number of periods."
    },
    {
     "t": "$800(1.01)^{2t}$",
     "fb": "Each half year adds $1\\%$, twice a year.",
     "ok": true
    },
    {
     "t": "$800(1.02)^{2t}$",
     "fb": "The yearly rate has to be shared between the two halves.",
     "ok": false,
     "y": "Used the yearly rate in every period."
    }
   ],
   "sol": [
    {
     "p": "Find the rate for one period and the number of periods."
    },
    {
     "w": "Rate $0.01$, periods $2t$",
     "r": "Split the year in two.",
     "rules": [
      [
       "Compound interest",
       "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
       "$P = 800$, $r = 0.02$, $n = 2$"
      ]
     ],
     "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
    },
    {
     "k": "After one year the value is $816.08$, a little over $816$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "c6-a-s-m10",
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
     "t": "$4^x = 4^2$",
     "fb": "$4^2$ is $16$, not $8$.",
     "ok": false,
     "y": "Replaced $8$ with a number that is not equal to it."
    },
    {
     "t": "$4x = 8$",
     "fb": "That treats an exponent as a multiplier.",
     "ok": false,
     "y": "Read $4^x$ as $4$ times $x$."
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
    9
   ],
   "calc": false
  },
  {
   "id": "c6-a-s-m11",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is $\\sqrt{-4}\\cdot\\sqrt{-25}$?",
   "opts": [
    {
     "t": "$10$",
     "fb": "You cannot multiply under the roots first when both numbers are negative.",
     "ok": false,
     "y": "Multiplied under the roots first, which fails for two negatives."
    },
    {
     "t": "$-10$",
     "fb": "$(2i)(5i) = 10i^2 = -10$.",
     "ok": true
    },
    {
     "t": "$-10i$",
     "fb": "$i^2$ is a real number.",
     "ok": false,
     "y": "Forgot to replace $i^2$ by $-1$."
    },
    {
     "t": "$10i$",
     "fb": "The two $i$ factors make $i^2$.",
     "ok": false,
     "y": "Kept only one factor of $i$."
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
   "id": "c6-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Powers of products",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Simplify $(2x^3 y)^4$.",
     "sol": [
      {
       "p": "Everything inside the bracket gets the power $4$."
      },
      {
       "w": "$2^4 (x^3)^4 y^4$",
       "r": "Raise each factor to the power.",
       "m": "M1",
       "rules": [
        [
         "Power of a product",
         "$(ab)^n = a^n b^n$",
         "$n = 4$ on $2$, $x^3$ and $y$"
        ]
       ],
       "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
      },
      {
       "w": "$16x^{12}y^4$",
       "r": "Multiply the exponents.",
       "m": "A1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$(x^3)^4 = x^{12}$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "Try $x = 1$ and $y = 2$: the bracket is $4$, and $4^4 = 256 = 16 \\times 16$."
      }
     ],
     "ans": "$16x^{12}y^4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $k$ if $5^{3} \\cdot 5^k = (5^2)^4$.",
     "sol": [
      {
       "p": "Write each side as a single power of $5$, then compare the exponents."
      },
      {
       "w": "$5^{3+k} = 5^8$",
       "r": "Add exponents on the left, multiply on the right.",
       "m": "M1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "on the left, the exponents are $3$ and $k$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$k = 5$",
       "r": "Match the exponents.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "$3 + k = 8$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "Count the factors of $5$: three and five make eight, the same as $(5^2)^4$."
      }
     ],
     "ans": "$k = 5$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "c6-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Positive exponents",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $\\dfrac{18 a^2 b^{-3}}{6 a^{-4} b^2}$ with positive exponents.",
     "sol": [
      {
       "p": "Handle the numbers first, then each letter on its own, watching the signs."
      },
      {
       "w": "$3 \\cdot a^{2-(-4)} \\cdot b^{-3-2}$",
       "r": "Divide the numbers and subtract the exponents.",
       "m": "M1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "for $a$: $2 - (-4)$; for $b$: $-3 - 2$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "$3a^6 b^{-5}$",
       "r": "Work out the exponents.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{3a^6}{b^5}$",
       "r": "Move the negative power to the bottom.",
       "m": "A1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$b^{-5} = \\dfrac{1}{b^5}$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "k": "Putting $a = 1$ and $b = 2$ into the question and into the answer gives $\\dfrac{3}{32}$ each time."
      }
     ],
     "ans": "$\\dfrac{3a^6}{b^5}$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Write $\\dfrac{1}{100\\,000}$ as a power of $10$.",
     "sol": [
      {
       "p": "Count the factors of $10$. Being underneath makes the exponent negative."
      },
      {
       "w": "$10^{-5}$",
       "r": "$100\\,000 = 10^5$.",
       "m": "A1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 10$, $n = 5$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "k": "As a decimal, $10^{-5}$ is $0.00001$."
      }
     ],
     "ans": "$10^{-5}$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "c6-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Rational exponents",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $\\sqrt[4]{x^3}$ with a rational exponent.",
     "sol": [
      {
       "p": "The index of the root goes underneath, and the power inside goes on top."
      },
      {
       "w": "The index $4$ is the bottom and the power $3$ is the top",
       "r": "Use $\\sqrt[n]{a^m} = a^{m/n}$.",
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
       "w": "$x^{3/4}$",
       "r": "Write it.",
       "m": "A1"
      },
      {
       "k": "At $x = 16$: $\\sqrt[4]{4096}$ and $16^{3/4}$ are both $8$."
      }
     ],
     "ans": "$x^{3/4}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Evaluate $32^{3/5}$.",
     "sol": [
      {
       "p": "Take the fifth root first, so the numbers stay small."
      },
      {
       "w": "$(\\sqrt[5]{32})^3 = 2^3$",
       "r": "Take the fifth root, then cube.",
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
       "w": "$8$",
       "r": "Work out the power.",
       "m": "A1"
      },
      {
       "k": "Raise $8$ to the power $5$ and $32$ to the power $3$: each gives $32768$."
      }
     ],
     "ans": "$8$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "c6-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "An exponential graph",
   "stem": "Let $f(x) = 3^x - 9$.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "State the equation of the asymptote.",
     "sol": [
      {
       "p": "The power term fades out on the left."
      },
      {
       "w": "$y = -9$",
       "r": "Keep the constant.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$k = -9$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "k": "At $x = -4$ the value is about $-8.99$."
      }
     ],
     "ans": "$y = -9$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the intercepts with both axes.",
     "sol": [
      {
       "p": "Put zero for one variable at a time."
      },
      {
       "w": "$(0, -8)$",
       "r": "Substitute $x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Zero exponent",
         "$a^0 = 1$ when $a \\ne 0$",
         "$3^0 = 1$"
        ]
       ],
       "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
      },
      {
       "w": "$3^x = 9$, so $(2, 0)$",
       "r": "Set the output to zero.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "$9 = 3^2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "The curve goes up from $-8$ to $0$ between $x = 0$ and $x = 2$."
      }
     ],
     "ans": "$(0, -8)$ and $(2, 0)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Sketch the graph.",
     "sol": [
      {
       "p": "Use the asymptote as the floor and join the intercepts."
      },
      {
       "w": "[[plot -5 4 -11 9 | fn 3^x-9 ; -5 2.6 | ha -9 | pt 0,-8 nw (0, −8) | pt 2,0 nw (2, 0) | step 1 2]]",
       "r": "Draw the asymptote and both intercepts.",
       "m": "M1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "base $3 > 1$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "An increasing curve leaving $y = -9$ on the left",
       "r": "Draw the curve.",
       "m": "A1"
      },
      {
       "k": "The shape rises ever more steeply, as a base above $1$ should."
      }
     ],
     "ans": "A rising curve with asymptote $y = -9$ through $(0, -8)$ and $(2, 0)$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "c6-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A table",
   "stem": "An exponential function has $f(0) = 4$ and $f(1) = 12$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $f(x)$.",
     "sol": [
      {
       "p": "The value at $0$ is the start, and dividing the next value by it gives the multiplier."
      },
      {
       "f": "[[plot -1 3 -3 42 | fn 4*3^x | pt 0,4 nw (0, a) | pt 1,12 nw (1, 12) | tag 1.1,8 e × b]]",
       "c": "Let $a$ be the value at $x = 0$ and $b$ the multiplier for each step to the right."
      },
      {
       "w": "$a = 4$ and $b = \\dfrac{12}{4} = 3$",
       "r": "In $f(x) = ab^x$, $a$ is the start and $b$ is the multiplier.",
       "m": "M1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "$a = f(0)$ and $b = \\dfrac{f(1)}{f(0)}$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "$f(x) = 4 \\cdot 3^x$",
       "r": "Put them in $y = ab^x$.",
       "m": "A1"
      },
      {
       "k": "Test the second value: $4 \\cdot 3^1 = 12$."
      }
     ],
     "ans": "$f(x) = 4 \\cdot 3^x$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $f(3)$.",
     "sol": [
      {
       "p": "Substitute $3$ for $x$, taking the power first."
      },
      {
       "w": "$4 \\cdot 3^3$",
       "r": "Substitute $x = 3$.",
       "m": "M1"
      },
      {
       "w": "$108$",
       "r": "Work out the power first.",
       "m": "A1"
      },
      {
       "k": "One step at a time: $4, 12, 36, 108$."
      }
     ],
     "ans": "$108$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "c6-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A savings account",
   "stem": "$8000$ baht is saved at $4\\%$ interest a year, added each year.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the value $V$ after $t$ years.",
     "sol": [
      {
       "p": "Interest added each year earns interest too, so the value is multiplied by the same factor every year."
      },
      {
       "w": "The multiplier is $1.04$",
       "r": "Add $4\\%$ to $1$.",
       "m": "M1"
      },
      {
       "w": "$V = 8000 (1.04)^t$",
       "r": "Use $y = a(1+r)^t$.",
       "m": "A1",
       "rules": [
        [
         "Exponential growth",
         "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
         "$a = 8000$, $r = 0.04$"
        ]
       ],
       "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
      },
      {
       "k": "At $t = 1$ the value is $8320$ baht, which is $4\\%$ more."
      }
     ],
     "ans": "$V = 8000(1.04)^t$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the value after $3$ years, to the nearest baht.",
     "sol": [
      {
       "p": "Substitute the time into the model and round only at the end."
      },
      {
       "w": "$V = 8000 (1.04)^3$",
       "r": "Substitute $t = 3$.",
       "m": "M1"
      },
      {
       "w": "$V \\approx 8999$ baht",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "Adding interest one year at a time gives $8320$, then $8652.80$, then $8998.91$."
      }
     ],
     "ans": "$8999$ baht"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "c6-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A phone's value",
   "stem": "A phone worth $24\\,000$ baht loses $15\\%$ of its value each year.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the value $V$ after $t$ years.",
     "sol": [
      {
       "p": "Losing $15\\%$ leaves $85\\%$ each year, and that is the multiplier."
      },
      {
       "w": "$1 - 0.15 = 0.85$",
       "r": "Subtract the rate from $1$.",
       "m": "M1"
      },
      {
       "w": "$V = 24000 (0.85)^t$",
       "r": "Use $y = a(1-r)^t$.",
       "m": "A1",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$a = 24000$, $r = 0.15$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "At $t = 1$ the loss is $3600$, leaving $20\\,400$ baht."
      }
     ],
     "ans": "$V = 24000(0.85)^t$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the value after $2$ years.",
     "sol": [
      {
       "p": "Two years have passed, so the multiplier is used twice."
      },
      {
       "f": "[[plot 0 9 0 27000 | fn 24000*0.85^x | guide 2,0 2,17340 | guide 0,17340 2,17340 | pt 2,17340 ne (2, ?) | xl years | yl value (baht)]]",
       "c": ""
      },
      {
       "w": "$24000 \\times 0.85^2$",
       "r": "Substitute $t = 2$.",
       "m": "M1"
      },
      {
       "w": "$17\\,340$ baht",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "Year by year: $20\\,400$, then $17\\,340$."
      }
     ],
     "ans": "$17\\,340$ baht"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "c6-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Rewrite a model",
   "stem": "The value of a painting is $V(t) = 20\\,000 (4)^{t/10}$ baht, with $t$ in years.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $V(t)$ in the form $20\\,000 \\cdot b^{t}$ and state the yearly percent increase.",
     "sol": [
      {
       "p": "Move the $\\tfrac1{10}$ inside the base."
      },
      {
       "w": "$b = 4^{1/10} \\approx 1.1487$",
       "r": "Take the tenth root.",
       "m": "A1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         ""
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "About $14.9\\%$ per year",
       "r": "Subtract $1$.",
       "m": "A1"
      },
      {
       "k": "Ten yearly factors multiply back to about $4$."
      }
     ],
     "ans": "$20\\,000(1.1487)^t$; about $14.9\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many years does the value take to double?",
     "sol": [
      {
       "p": "Set the factor equal to $2$."
      },
      {
       "f": "[[plot -1 12 -10000 100000 | fn 20000*4^(x/10) ; 0 11.4 | dots 0,20000 10,80000 | guide 0,40000 5,40000 | guide 5,0 5,40000 | pt 5,40000 nw (?, 40000) | xl t (years) | yl V (baht) | step 1 20000]]",
       "c": "Go across from twice the starting value to the curve, then down."
      },
      {
       "w": "$4^{t/10} = 2$, so $\\dfrac{2t}{10} = 1$",
       "r": "Write $4$ as $2^2$.",
       "m": "M1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         ""
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$t = 5$",
       "r": "Solve the linear equation for the unknown.",
       "m": "A1"
      },
      {
       "k": "Half a period of the exponent gives a factor of $2$."
      }
     ],
     "ans": "$5$ years"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "c6-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Quarterly interest",
   "stem": "$15000$ baht is invested at $4\\%$ per year, compounded quarterly.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the value after $3$ years, to the nearest baht.",
     "sol": [
      {
       "p": "Four periods a year, each with a quarter of the rate."
      },
      {
       "w": "$15000(1.01)^{12}$",
       "r": "Use $12$ quarters.",
       "m": "M1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$P = 15000$, $r = 0.04$, $n = 4$, $t = 3$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "w": "$16902$ baht $(16902.37\\ldots)$",
       "r": "Evaluate and round.",
       "m": "A1"
      },
      {
       "k": "Annual compounding gives about $16873$, a little less."
      }
     ],
     "ans": "$16902$ baht"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How much interest is that?",
     "sol": [
      {
       "p": "Subtract what was put in."
      },
      {
       "w": "$16902 - 15000 = 1902$ baht",
       "r": "Subtract the start.",
       "m": "A1"
      },
      {
       "k": "Adding it back gives $16902$."
      }
     ],
     "ans": "$1902$ baht"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "After how many years is the value $20000$ baht? Give one decimal place.",
     "sol": [
      {
       "p": "The unknown is in the exponent, so use the calculator graph."
      },
      {
       "f": "[[plot 0 10 10000 24000 | fn 15000*1.01^(4*x) | ha 20000 | guide 7.23,10000 7.23,20000 | pt 7.23,20000 nw (?, 20000) | xl years | yl value (baht)]]",
       "c": "The time is where the curve reaches the dashed line."
      },
      {
       "w": "Graph $y = 15000(1.01)^{4x}$ and $y = 20000$",
       "r": "Enter both sides.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "the value equals $20000$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$x = 7.2$ years",
       "r": "G-Solv, ISCT and round.",
       "m": "A1"
      },
      {
       "k": "$15000(1.01)^{28.9}$ is about $20000$."
      }
     ],
     "ans": "About $7.2$ years"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "c6-a-s-f10",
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
    9
   ],
   "calc": false
  },
  {
   "id": "c6-a-s-f11",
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
   "id": "c6-a-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "Two ways to grow",
   "stem": "Plan A: $1000$ baht, plus $300$ baht each month. Plan B: $1000$ baht, growing by $20\\%$ each month.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a function for each after $m$ months.",
     "sol": [
      {
       "p": "One plan adds the same amount each month, and the other multiplies by the same factor."
      },
      {
       "w": "$A = 1000 + 300m$",
       "r": "Let $A$ be the baht in Plan A after $m$ months. It adds a constant amount.",
       "m": "A1"
      },
      {
       "w": "$B = 1000 (1.2)^m$",
       "r": "Let $B$ be the baht in Plan B. It grows by a constant percentage.",
       "m": "A1",
       "rules": [
        [
         "Exponential growth",
         "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
         "$a = 1000$, $r = 0.2$, with time $m$ months"
        ]
       ],
       "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
      },
      {
       "k": "After one month Plan A has $1300$ baht and Plan B has $1200$."
      }
     ],
     "ans": "$A = 1000 + 300m$, $B = 1000(1.2)^m$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which is bigger after $3$ months, and by how much?",
     "sol": [
      {
       "p": "Work out both plans at $m = 3$ and compare."
      },
      {
       "f": "[[plot 0 12 0 8000 | step 2 2000 | fn 1000+300*x | fd 1000*1.2^x | vd 3 | tag 9,3650 se A | tag 11,7400 w B | xl months | yl baht]]",
       "c": "At $3$ months, plan A (the solid line) is still higher."
      },
      {
       "w": "$A = 1900$ and $B = 1728$",
       "r": "Substitute $m = 3$.",
       "m": "M1"
      },
      {
       "w": "A, by $172$ baht",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "Plan B month by month: $1200$, $1440$, $1728$."
      }
     ],
     "ans": "A, by $172$ baht"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Which is bigger after $10$ months? Explain why.",
     "sol": [
      {
       "p": "Work out the same two functions much later, when repeated multiplying has had time to build up."
      },
      {
       "f": "[[plot 0 12 0 8000 | step 2 2000 | fn 1000+300*x | fd 1000*1.2^x | vd 10 | pt 10,4000 se A | pt 10,6192 nw B | xl months | yl baht]]",
       "c": "By $10$ months the curve has passed the line."
      },
      {
       "w": "$A = 4000$ and $B \\approx 6192$",
       "r": "Substitute $m = 10$.",
       "m": "M1"
      },
      {
       "w": "B",
       "r": "Exponential growth eventually overtakes linear growth.",
       "m": "R1"
      },
      {
       "k": "In month $10$ Plan B gains over $1000$ baht, while Plan A still gains $300$."
      }
     ],
     "ans": "B"
    }
   ],
   "marks": 6,
   "pages": [
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "c6-a-s-f13",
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
    3,
    9
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "c6-b-s-m1",
   "type": "mcq",
   "kind": "Missing power",
   "stem": "If $(x^4)^k = x^{20}$, then $k$ is",
   "opts": [
    {
     "t": "$24$",
     "fb": "A power of a power multiplies.",
     "ok": false,
     "y": "Added where they should multiply."
    },
    {
     "t": "$80$",
     "fb": "Solve $4k = 20$.",
     "ok": false,
     "y": "Multiplied the exponents instead of dividing."
    },
    {
     "t": "$5$",
     "fb": "$4k = 20$.",
     "ok": true
    },
    {
     "t": "$16$",
     "fb": "The exponents multiply, they do not add.",
     "ok": false,
     "y": "Added the exponents, which belongs to multiplying powers."
    }
   ],
   "sol": [
    {
     "p": "A power raised to a power multiplies the exponents. Match the result."
    },
    {
     "w": "$4k = 20$, so $k = 5$",
     "r": "Multiply the exponents and match them.",
     "rules": [
      [
       "Power of a power",
       "$(a^m)^n = a^{mn}$",
       "$m = 4$, $n = k$"
      ]
     ],
     "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
    },
    {
     "k": "Five groups of $x^4$ give twenty factors of $x$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "c6-b-s-m2",
   "type": "mcq",
   "kind": "Equal to one",
   "stem": "Which expression equals $1$?",
   "opts": [
    {
     "t": "$7^1$",
     "fb": "This is $7$.",
     "ok": false,
     "y": "An exponent of one leaves the base unchanged."
    },
    {
     "t": "$-7^0$",
     "fb": "This is $-(7^0) = -1$.",
     "ok": false,
     "y": "The exponent reaches only the $7$, so the sign stays."
    },
    {
     "t": "$0 \\cdot 7$",
     "fb": "This is $0$.",
     "ok": false,
     "y": "A product with zero is zero."
    },
    {
     "t": "$(-7)^0$",
     "fb": "Any non-zero number to the power $0$ is $1$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Decide what the base of each exponent is, especially where there is a minus sign."
    },
    {
     "w": "$(-7)^0 = 1$",
     "r": "The bracket makes all of $-7$ the base.",
     "rules": [
      [
       "Zero exponent",
       "$a^0 = 1$ when $a \\ne 0$",
       "$a = -7$"
      ]
     ],
     "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
    },
    {
     "k": "Without the bracket the value would be $-1$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "c6-b-s-m3",
   "type": "mcq",
   "kind": "Radical form",
   "stem": "Which is $16^{-1/2}$?",
   "opts": [
    {
     "t": "$4$",
     "fb": "The minus sign has been ignored.",
     "ok": false,
     "y": "Took the root but ignored the minus sign."
    },
    {
     "t": "$-4$",
     "fb": "A negative exponent does not make it negative.",
     "ok": false,
     "y": "Made the answer negative."
    },
    {
     "t": "$-8$",
     "fb": "That is $16 \\times (-\\dfrac12)$.",
     "ok": false,
     "y": "Multiplied $16$ by $-\\tfrac12$."
    },
    {
     "t": "$\\dfrac14$",
     "fb": "$16^{1/2} = 4$, and the minus sign gives one over it.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Read the exponent in two parts: the minus sign means one over, and the half means square root."
    },
    {
     "w": "$16^{-1/2} = \\dfrac{1}{\\sqrt{16}} = \\dfrac14$",
     "r": "The negative sign means one over.",
     "rules": [
      [
       "Negative exponent",
       "$a^{-n} = \\dfrac{1}{a^n}$",
       "$a = 16$, $n = \\dfrac12$"
      ]
     ],
     "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
    },
    {
     "k": "Multiplying by $16^{1/2} = 4$ gives $\\dfrac14 \\times 4 = 1$, as it should."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "c6-b-s-m4",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which function has the horizontal asymptote $y = -2$?",
   "opts": [
    {
     "t": "$y = -2 \\cdot 3^x$",
     "fb": "The $-2$ multiplies the power.",
     "ok": false,
     "y": "Took the multiplier as the level."
    },
    {
     "t": "$y = 3^x - 2$",
     "fb": "The constant added after the power is $-2$.",
     "ok": true
    },
    {
     "t": "$y = 3^{x - 2}$",
     "fb": "This shifts sideways; the asymptote is $y = 0$.",
     "ok": false,
     "y": "Took a horizontal shift as vertical."
    },
    {
     "t": "$y = 3^{-2x}$",
     "fb": "Its asymptote is $y = 0$.",
     "ok": false,
     "y": "Took the exponent's coefficient as the level."
    }
   ],
   "sol": [
    {
     "p": "Look for the number added outside the power."
    },
    {
     "w": "$3^x \\to 0$, so $3^x - 2 \\to -2$",
     "r": "See what the output approaches.",
     "rules": [
      [
       "Exponential asymptote",
       "$y = ab^x + k$ has the horizontal asymptote $y = k$",
       "$k = -2$"
      ]
     ],
     "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
    },
    {
     "f": "[[plot -5 3 -4 8 | grid | fn 3^x-2 | ha -2 | pt 0,-1 e (0, −1)]]",
     "c": ""
    },
    {
     "k": "At $x = -6$ the value is just above $-2$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "c6-b-s-m5",
   "type": "mcq",
   "kind": "Equal to one",
   "stem": "Which expression equals $1$?",
   "opts": [
    {
     "t": "$0 \\cdot 7$",
     "fb": "This is $0$.",
     "ok": false,
     "y": "A product with zero is zero."
    },
    {
     "t": "$(-7)^0$",
     "fb": "Any non-zero number to the power $0$ is $1$.",
     "ok": true
    },
    {
     "t": "$-7^0$",
     "fb": "This is $-(7^0) = -1$.",
     "ok": false,
     "y": "The exponent reaches only the $7$, so the sign stays."
    },
    {
     "t": "$7^1$",
     "fb": "This is $7$.",
     "ok": false,
     "y": "An exponent of one leaves the base unchanged."
    }
   ],
   "sol": [
    {
     "p": "Decide what the base of each exponent is, especially where there is a minus sign."
    },
    {
     "w": "$(-7)^0 = 1$",
     "r": "The bracket makes all of $-7$ the base.",
     "rules": [
      [
       "Zero exponent",
       "$a^0 = 1$ when $a \\ne 0$",
       "$a = -7$"
      ]
     ],
     "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
    },
    {
     "k": "Without the bracket the value would be $-1$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "c6-b-s-m6",
   "type": "mcq",
   "kind": "Percent growth",
   "stem": "A town's population follows $P = 4500(1.03)^t$. The yearly growth rate is",
   "opts": [
    {
     "t": "$3\\%$",
     "fb": "$1.03 - 1 = 0.03$.",
     "ok": true
    },
    {
     "t": "$30\\%$",
     "fb": "$0.03$ is $3\\%$.",
     "ok": false,
     "y": "Read $0.03$ as $30$ percent."
    },
    {
     "t": "$103\\%$",
     "fb": "The $1$ is the old amount.",
     "ok": false,
     "y": "Gave the whole factor, not the increase."
    },
    {
     "t": "$4500\\%$",
     "fb": "That is the starting population.",
     "ok": false,
     "y": "Gave the starting number as a rate."
    }
   ],
   "sol": [
    {
     "p": "The factor is $1$ plus the rate, so look at what is above $1$."
    },
    {
     "f": "[[geo auto 320 100 | poly 0,0 10,0 10,1.1 0,1.1 | part 10,0 11.4,0 11.4,1.1 10,1.1 | name 5,0.55 1 | name 10.7,0.55 0.03]]",
     "c": "The part above $1$ is the growth. The extra piece is not to scale."
    },
    {
     "w": "$1.03 = 1 + 0.03$",
     "r": "The rate is the part above $1$.",
     "rules": [
      [
       "Exponential growth",
       "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
       "$1 + r = 1.03$"
      ]
     ],
     "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
    },
    {
     "k": "In the first year $4500$ people gain $135$, which is $3\\%$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "c6-b-s-m7",
   "type": "mcq",
   "kind": "Percent decay",
   "stem": "$y = 900(0.94)^t$ shows a yearly",
   "opts": [
    {
     "t": "decrease of $6\\%$",
     "fb": "$1 - 0.94 = 0.06$.",
     "ok": true
    },
    {
     "t": "decrease of $0.6\\%$",
     "fb": "$0.06$ is $6\\%$.",
     "ok": false,
     "y": "Wrote $0.06$ as $0.6$ percent."
    },
    {
     "t": "decrease of $94\\%$",
     "fb": "$94\\%$ is what stays.",
     "ok": false,
     "y": "Read the part kept as the part lost."
    },
    {
     "t": "increase of $94\\%$",
     "fb": "The base is less than $1$.",
     "ok": false,
     "y": "Took a base below $1$ to mean growth."
    }
   ],
   "sol": [
    {
     "p": "A base below $1$ means a loss, and its distance from $1$ is the rate."
    },
    {
     "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 11.28,0 11.28,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0 | name 0,-0.8 0% | seg 11.28,-0.25 11.28,1.35 | name 10.625,1.85 0.94 | name 10.625,-0.8 ? | seg 12,-0.25 12,1.35 | name 12.655,1.85 1 | name 12.655,-0.8 100%]]",
     "c": "The unshaded part is lost each year."
    },
    {
     "w": "$1 - 0.94 = 0.06$",
     "r": "The rate is what is taken from $1$.",
     "rules": [
      [
       "Exponential decay",
       "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
       "$1 - r = 0.94$"
      ]
     ],
     "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
    },
    {
     "k": "In one year $900$ falls to $846$, a loss of $54$, which is $6\\%$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "c6-b-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "To solve $4^{x+1} = 8$, rewrite both sides with base:",
   "opts": [
    {
     "t": "$2$",
     "fb": "$4 = 2^2$ and $8 = 2^3$.",
     "ok": true
    },
    {
     "t": "$8$",
     "fb": "$4$ is not a whole power of $8$.",
     "ok": false,
     "y": "Picked the other number."
    },
    {
     "t": "$4$",
     "fb": "$8$ is not a whole power of $4$.",
     "ok": false,
     "y": "Picked one of the numbers without checking."
    },
    {
     "t": "$10$",
     "fb": "That gives only decimals.",
     "ok": false,
     "y": "Reached for the common logarithm."
    }
   ],
   "sol": [
    {
     "p": "Find the common base."
    },
    {
     "w": "$2^{2x+2} = 2^3$, so $x = \\dfrac12$",
     "r": "Compare the exponents.",
     "rules": [
      [
       "Matching exponents",
       "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
       ""
      ]
     ],
     "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
    },
    {
     "k": "A half step above $1$ in the exponent turns $4$ into $8$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "c6-b-s-m9",
   "type": "mcq",
   "kind": "Definition",
   "stem": "An account is modeled by $V = 900(1.0025)^{12t}$, with $t$ in years. What is the yearly interest rate?",
   "opts": [
    {
     "t": "$25\\%$",
     "fb": "Change $0.0025$ to a percent.",
     "ok": false,
     "y": "Moved the decimal point one place too few."
    },
    {
     "t": "$0.25\\%$",
     "fb": "That is the rate for one month.",
     "ok": false,
     "y": "Read the monthly rate as the yearly rate."
    },
    {
     "t": "$12\\%$",
     "fb": "The $12$ counts periods, not percent.",
     "ok": false,
     "y": "Read the number of periods as the rate."
    },
    {
     "t": "$3\\%$",
     "fb": "Each month adds $0.25\\%$, twelve times a year.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The bracket holds the rate for one period."
    },
    {
     "w": "$0.0025 \\times 12 = 0.03$",
     "r": "Multiply the monthly rate by the months.",
     "rules": [
      [
       "Compound interest",
       "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
       "$P = 900$, $n = 12$"
      ]
     ],
     "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
    },
    {
     "k": "Over a year the monthly rates add to $3\\%$ before any compounding."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "c6-b-s-m10",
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
     "t": "$x = \\tfrac{1}{27}$",
     "fb": "Is $9^x$ a product or a power?",
     "ok": false,
     "y": "Divided $\\tfrac13$ by $9$, as if the equation were $9x = \\tfrac13$."
    },
    {
     "t": "$x = \\tfrac12$",
     "fb": "Is $9^{1/2}$ equal to $3$ or to $\\tfrac13$?",
     "ok": false,
     "y": "Forgot the minus sign. $9^{1/2} = 3$."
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
    9
   ],
   "calc": false
  },
  {
   "id": "c6-b-s-m11",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is $\\sqrt{-9} + \\sqrt{-16}$?",
   "opts": [
    {
     "t": "$-7$",
     "fb": "What is $\\sqrt{-9}$ in terms of $i$?",
     "ok": false,
     "y": "Took the minus sign out of the root. $\\sqrt{-9}$ is $3i$, not $-3$."
    },
    {
     "t": "$5i$",
     "fb": "Can you add the numbers under two roots?",
     "ok": false,
     "y": "Added first and used $\\sqrt{-25}$. Roots cannot be added like that."
    },
    {
     "t": "$7i$",
     "fb": "$3i + 4i = 7i$.",
     "ok": true
    },
    {
     "t": "$-12$",
     "fb": "Is this a sum or a product?",
     "ok": false,
     "y": "Multiplied: $3i \\times 4i = 12i^2$."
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
   "id": "c6-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Volume of a box",
   "stem": "A cube has side $3a^2$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write its volume.",
     "sol": [
      {
       "p": "A cube's volume uses its side three times."
      },
      {
       "w": "$(3a^2)^3$",
       "r": "Volume is side cubed.",
       "m": "M1",
       "rules": [
        [
         "Box volume",
         "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
         "length, width and height are all $3a^2$"
        ]
       ],
       "y": "One layer of unit cubes covers the base, and the height counts the layers."
      },
      {
       "w": "$27a^6$",
       "r": "Raise each factor to the power.",
       "m": "A1",
       "rules": [
        [
         "Power of a product",
         "$(ab)^n = a^n b^n$",
         "$3^3 = 27$ and $(a^2)^3 = a^6$"
        ]
       ],
       "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
      },
      {
       "k": "At $a = 1$ the side is $3$ and the volume is $27$."
      }
     ],
     "ans": "$27a^6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For what $a$ is the volume $27 \\times 2^6$?",
     "sol": [
      {
       "p": "Set your volume equal to the given one and compare the powers."
      },
      {
       "w": "$27a^6 = 27 \\times 2^6$",
       "r": "Set the volume equal.",
       "m": "M1"
      },
      {
       "w": "$a = 2$",
       "r": "Divide by $27$; both sides are sixth powers.",
       "m": "A1",
       "rules": [
        [
         "Solving with even powers",
         "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
         "the sixth power gives $\\pm 2$, and a side is positive"
        ]
       ],
       "y": "An even power removes the sign, so a positive and a negative number both give $k$."
      },
      {
       "k": "With $a = 2$ the side is $12$, and $12^3 = 1728 = 27 \\times 64$."
      }
     ],
     "ans": "$a = 2$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "c6-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Fraction of a power",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $\\dfrac{(2m)^{-2} m^5}{m^{-1}}$ with positive exponents.",
     "sol": [
      {
       "p": "Clear the negative power on the bracket first, then collect the powers of $m$."
      },
      {
       "w": "$(2m)^{-2} = \\dfrac{1}{4m^2}$",
       "r": "Move the negative power to the bottom.",
       "m": "M1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 2m$, $n = 2$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "$\\dfrac14 m^{-2 + 5 + 1}$",
       "r": "Add and subtract the exponents.",
       "m": "A1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "dividing by $m^{-1}$ subtracts $-1$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "$\\dfrac{m^4}{4}$",
       "r": "Work out the exponent.",
       "m": "A1"
      },
      {
       "k": "Try $m = 2$: the top is $\\dfrac{1}{16} \\times 32 = 2$, and $2 \\div \\dfrac12 = 4$, which is $\\dfrac{2^4}{4}$."
      }
     ],
     "ans": "$\\dfrac{m^4}{4}$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Write $\\dfrac{1}{49}$ as a power of $7$.",
     "sol": [
      {
       "p": "$49$ is a power of $7$, and one over a power has a negative exponent."
      },
      {
       "w": "$7^{-2}$",
       "r": "$49 = 7^2$.",
       "m": "A1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 7$, $n = 2$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "k": "Since $7^2$ is $49$, the answer times $49$ comes to $1$."
      }
     ],
     "ans": "$7^{-2}$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "c6-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A rule with radicals",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $y^{2/3}$ in radical form.",
     "sol": [
      {
       "p": "The $3$ underneath becomes the root, and the $2$ on top stays a power."
      },
      {
       "w": "The bottom is the root and the top is the power",
       "r": "Use $a^{m/n} = \\sqrt[n]{a^m}$.",
       "m": "M1",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$a = y$, $m = 2$, $n = 3$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "w": "$\\sqrt[3]{y^2}$",
       "r": "Write it.",
       "m": "A1"
      },
      {
       "k": "Take $y = 8$: squaring the cube root gives $2^2 = 4$, and $\\sqrt[3]{64} = 4$ too."
      }
     ],
     "ans": "$\\sqrt[3]{y^2}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $y^{2/3}$ when $y = 125$.",
     "sol": [
      {
       "p": "Take the cube root first and then square, to keep the numbers small."
      },
      {
       "w": "$(\\sqrt[3]{125})^2 = 5^2$",
       "r": "Take the cube root, then square.",
       "m": "M1",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$a = 125$, $m = 2$, $n = 3$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "w": "$25$",
       "r": "Work out the power.",
       "m": "A1"
      },
      {
       "k": "Going the other way, $25^{3/2} = 5^3 = 125$."
      }
     ],
     "ans": "$25$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "c6-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Decay toward a floor",
   "stem": "Let $g(x) = 4\\left(\\dfrac12\\right)^x - 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the intercepts with both axes.",
     "sol": [
      {
       "p": "Make one variable zero in turn."
      },
      {
       "w": "$(0, 3)$",
       "r": "Substitute $x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Zero exponent",
         "$a^0 = 1$ when $a \\ne 0$",
         "$\\left(\\tfrac12\\right)^0 = 1$"
        ]
       ],
       "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
      },
      {
       "w": "$\\left(\\dfrac12\\right)^x = \\dfrac14$, so $(2, 0)$",
       "r": "Solve for the exponent.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "$\\tfrac14 = \\left(\\tfrac12\\right)^2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "The heights fall from $3$ to $0$ over two units."
      }
     ],
     "ans": "$(0, 3)$ and $(2, 0)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the domain and the range.",
     "sol": [
      {
       "p": "Any exponent is allowed, and the power stays positive."
      },
      {
       "w": "All real $x$",
       "r": "Any exponent works.",
       "m": "A1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "base $\\tfrac12$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "$g(x) > -1$",
       "r": "The power term is always above zero.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$k = -1$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "k": "No input makes the height reach $-1$."
      }
     ],
     "ans": "All real $x$; $g(x) > -1$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "What happens to $g(x)$ as $x$ becomes very large?",
     "sol": [
      {
       "p": "The base is below one, so the powers shrink."
      },
      {
       "w": "$g(x) \\to -1$",
       "r": "The first term dies away.",
       "m": "A1",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "base below $1$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "f": "[[plot -3 6 -3 12 | fn 4*0.5^x-1 ; -1.6 5.5 | ha -1 | pt 0,3 ne (0, 3) | pt 2,0 ne (2, 0) | step 1 2]]",
       "c": ""
      },
      {
       "k": "At $x = 10$ the height is about $-0.996$."
      }
     ],
     "ans": "It approaches $-1$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "c6-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A graph",
   "stem": "The graph of an exponential function $y = a b^x$ is shown.\n\n[[plot -1 4 -1 18 | grid | fn 2*2^x ; -1 3 | @ 0,2 2,8]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $a$ and $b$.",
     "sol": [
      {
       "p": "Two marked points are enough, and the one at $x = 0$ gives $a$ directly."
      },
      {
       "w": "$a = 2$ from $(0, 2)$",
       "r": "The value at $x = 0$ is $a$.",
       "m": "A1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "$x = 0$ gives $y = a$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "$b^2 = \\dfrac{8}{2} = 4$, so $b = 2$",
       "r": "Use the point $(2, 8)$.",
       "m": "A1"
      },
      {
       "k": "At $x = 1$ this gives $4$, which lies on the curve between the two marked points."
      }
     ],
     "ans": "$a = 2$, $b = 2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $y$ when $x = 5$.",
     "sol": [
      {
       "p": "Put the value of $x$ into the function you found."
      },
      {
       "w": "$2 \\cdot 2^5$",
       "r": "Substitute $x = 5$.",
       "m": "M1"
      },
      {
       "w": "$64$",
       "r": "Work out the value.",
       "m": "A1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$2^1 \\cdot 2^5 = 2^6$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "k": "Keep doubling from $(2, 8)$: $16$, $32$, $64$."
      }
     ],
     "ans": "$64$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "c6-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Followers",
   "stem": "A page has $600$ followers and grows by $50\\%$ each month.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the number of followers after $m$ months.",
     "sol": [
      {
       "p": "A $50\\%$ rise each month is the same multiplier every time."
      },
      {
       "w": "Multiplier $1.5$",
       "r": "$100\\% + 50\\%$.",
       "m": "M1"
      },
      {
       "w": "$F = 600 (1.5)^m$",
       "r": "Let $F$ be the number of followers after $m$ months.",
       "m": "A1",
       "rules": [
        [
         "Exponential growth",
         "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
         "$a = 600$, $r = 0.5$, with time $m$ months"
        ]
       ],
       "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
      },
      {
       "k": "After one month there are $600 + 300 = 900$."
      }
     ],
     "ans": "$F = 600(1.5)^m$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "After how many whole months is it more than $2000$?",
     "sol": [
      {
       "p": "Only whole months count, so test values until the total passes $2000$."
      },
      {
       "f": "[[plot 0 5 0 3600 | fn 600*1.5^x ; 0 4.3 | ha 2000 | dots 0,600 1,900 2,1350 3,2025 4,3037.5 | pt 3,2025 nw (3, 2025) | xl months | yl followers]]",
       "c": "Look for the first whole month above the dashed line."
      },
      {
       "w": "$600(1.5)^3 = 2025$",
       "r": "Test values of $m$.",
       "m": "M1"
      },
      {
       "w": "$3$ months",
       "r": "$m = 2$ gives only $1350$.",
       "m": "A1"
      },
      {
       "k": "Month by month the followers are $900$, $1350$, $2025$."
      }
     ],
     "ans": "$3$ months"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "c6-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A medicine",
   "stem": "A dose of $80$ mg of medicine in the body halves every $4$ hours.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the amount $A$ after $p$ four-hour periods.",
     "sol": [
      {
       "p": "One period is one halving, so the exponent is the number of periods."
      },
      {
       "w": "Each period multiplies by $\\dfrac12$",
       "r": "Halving means factor $0.5$.",
       "m": "M1"
      },
      {
       "w": "$A = 80 \\left(\\dfrac12\\right)^p$",
       "r": "Use $y = a b^x$.",
       "m": "A1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "$a = 80$, $b = \\dfrac12$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "k": "After one period, $p = 1$, there is $40$ mg."
      }
     ],
     "ans": "$A = 80 (0.5)^p$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How much is left after $16$ hours?",
     "sol": [
      {
       "p": "Turn the hours into periods before substituting."
      },
      {
       "f": "[[bars 80 40 20 10 5 | 0_h 4_h 8_h 12_h 16_h | yl Medicine (mg) | vals]]",
       "c": "Each bar is half of the one before."
      },
      {
       "w": "$p = 16 \\div 4 = 4$",
       "r": "Count the periods.",
       "m": "M1"
      },
      {
       "w": "$80 \\times \\dfrac{1}{16} = 5$ mg",
       "r": "Substitute $p = 4$.",
       "m": "A1"
      },
      {
       "k": "Halving four times gives $40, 20, 10, 5$."
      }
     ],
     "ans": "$5$ mg"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "c6-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Two forms of one function",
   "stem": "Let $f(x) = 5 \\cdot 3^{x + 2}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $f(x)$ in the form $a \\cdot b^x$.",
     "sol": [
      {
       "p": "A sum in the exponent comes from a product of powers. Split it, then join the numbers."
      },
      {
       "w": "$3^{x + 2} = 3^2 \\cdot 3^x = 9 \\cdot 3^x$",
       "r": "Split the exponent.",
       "m": "M1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$3^{x + 2} = 3^x \\cdot 3^2$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$f(x) = 45 \\cdot 3^x$",
       "r": "Multiply $5$ by $9$.",
       "m": "A1"
      },
      {
       "k": "At $x = 0$ both forms give $45$: $5 \\cdot 3^2 = 45$."
      }
     ],
     "ans": "$f(x) = 45 \\cdot 3^x$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A student says that $3^{2x}$ is the same as $6^x$. Show that this is wrong, and write $3^{2x}$ with one base and the exponent $x$.",
     "sol": [
      {
       "p": "Test the claim with an easy value of $x$. Then use the rule for a power of a power."
      },
      {
       "w": "At $x = 1$: $3^{2} = 9$, but $6^1 = 6$",
       "r": "One value that fails is enough to show that the forms are different.",
       "m": "R1"
      },
      {
       "w": "$3^{2x} = (3^2)^x = 9^x$",
       "r": "Write the exponent as a product.",
       "m": "A1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$(3^2)^x = 3^{2x}$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "At $x = 2$: $3^4 = 81$ and $9^2 = 81$."
      }
     ],
     "ans": "$9 \\ne 6$ at $x = 1$; $\\; 3^{2x} = 9^x$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "c6-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Money needed now",
   "stem": "Niran wants to have $50000$ baht in $10$ years in an account that pays $3\\%$ per year, compounded annually.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "How much must be invested now, to the nearest baht?",
     "sol": [
      {
       "p": "The final value is known and the starting amount is not, so solve the model for the start."
      },
      {
       "w": "$50000 = P(1.03)^{10}$",
       "r": "Write the model with what is known.",
       "m": "M1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$r = 0.03$, $n = 1$, $t = 10$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "w": "$P = \\dfrac{50000}{1.03^{10}}$",
       "r": "Divide by the growth factor.",
       "m": "M1"
      },
      {
       "w": "$37205$ baht $(37204.69\\ldots)$",
       "r": "Evaluate and round.",
       "m": "A1"
      },
      {
       "k": "Growing $37205$ for $10$ years gives about $50000$."
      }
     ],
     "ans": "$37205$ baht"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How much of the $50000$ baht is interest?",
     "sol": [
      {
       "p": "Interest is the part that was not put in."
      },
      {
       "w": "$50000 - 37205 = 12795$ baht",
       "r": "Subtract the investment.",
       "m": "A1"
      },
      {
       "k": "The two parts add to $50000$."
      }
     ],
     "ans": "$12795$ baht"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "By what single number is the investment multiplied over the $10$ years? Give $3$ decimal places.",
     "sol": [
      {
       "p": "Ten yearly multipliers act one after another."
      },
      {
       "w": "$1.03^{10} = 1.344$",
       "r": "Raise the yearly multiplier to the power $10$.",
       "m": "A1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$r = 0.03$, $n = 1$, $t = 10$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "k": "The amount $37205 \\times 1.344$ is about $50000$."
      }
     ],
     "ans": "$1.344$"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "c6-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "An equation from a graph",
   "stem": "The graph shows $y = 4^x$ and the line $y = 8$.\n\n[[plot -2 3 -2 12 | fn 4^x | line 0,8 | step 1 2]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the exact $x$-value of the point where they meet.",
     "sol": [
      {
       "p": "The heights are equal there, so $4^x = 8$. Both numbers are powers of $2$."
      },
      {
       "w": "$4^x = 8$ becomes $2^{2x} = 2^3$",
       "r": "Write both sides with the base $2$.",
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
       "w": "$2x = 3$",
       "r": "The bases match, so the exponents are equal.",
       "m": "M1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "$2x$ and $3$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$x = \\dfrac{3}{2}$",
       "r": "Divide both sides by $2$.",
       "m": "A1"
      },
      {
       "k": "$4^{3/2} = (\\sqrt4)^3 = 8$, and the graph shows a point between $1$ and $2$."
      }
     ],
     "ans": "$x = \\dfrac{3}{2}$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "The line is moved down to $y = -1$. How many points does it share with the curve?",
     "sol": [
      {
       "p": "Think about which heights $4^x$ can have."
      },
      {
       "w": "None, because $4^x$ is always positive",
       "r": "A power of a positive number is never negative.",
       "m": "R1",
       "rules": [
        [
         "Exponentials are positive",
         "$b^x > 0$ for every real $x$, when $b > 0$",
         "$4^x > 0$ for every $x$"
        ]
       ],
       "y": "Multiplying or dividing by a positive number never gives zero or a negative number."
      },
      {
       "k": "On the graph, the curve gets close to the $x$-axis but never goes below it."
      }
     ],
     "ans": "None"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "c6-b-s-f11",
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
   "id": "c6-b-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "A used car",
   "stem": "A car costs $600\\,000$ baht. Its value falls by $10\\%$ each year.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the value after $t$ years.",
     "sol": [
      {
       "p": "A $10\\%$ loss each year leaves $90\\%$, and that is the multiplier."
      },
      {
       "w": "$V = 600000 (0.9)^t$",
       "r": "Let $V$ be the value in baht after $t$ years. $90\\%$ remains each year.",
       "m": "M1",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$a = 600000$, $r = 0.1$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "w": "Start $600000$, multiplier $0.9$",
       "r": "Name the two numbers in the model.",
       "m": "A1"
      },
      {
       "k": "At $t = 1$ the car is worth $540\\,000$ baht."
      }
     ],
     "ans": "$V = 600000(0.9)^t$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the value after $3$ years.",
     "sol": [
      {
       "p": "Three years means three multiplications by the same factor."
      },
      {
       "w": "$600000 \\times 0.729$",
       "r": "$0.9^3 = 0.729$.",
       "m": "M1"
      },
      {
       "w": "$437\\,400$ baht",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "Take off a tenth each time: $60\\,000$, then $54\\,000$, then $48\\,600$, leaving $437\\,400$."
      }
     ],
     "ans": "$437\\,400$ baht"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A second model says the value falls by $60\\,000$ each year. Which model gives the higher value after $5$ years?",
     "sol": [
      {
       "p": "Work out both models at $t = 5$ and compare."
      },
      {
       "f": "[[plot 0 9 0 660000 | step 1 100000 | fn 600000*0.9^x | fd 600000-60000*x | vd 5 | pt 5,354294 ne exponential | pt 5,300000 sw linear | xl years | yl value (baht)]]",
       "c": "The curve stays above the straight line after the first year."
      },
      {
       "w": "Exponential $\\approx 354\\,294$, linear $300\\,000$",
       "r": "Work out both at $t = 5$.",
       "m": "M1"
      },
      {
       "w": "The exponential model",
       "r": "Its yearly fall gets smaller.",
       "m": "R1"
      },
      {
       "k": "In year $5$ the exponential model loses about $39\\,000$ baht, well under $60\\,000$."
      }
     ],
     "ans": "the exponential model"
    }
   ],
   "marks": 6,
   "pages": [
    5,
    10
   ],
   "calc": true
  },
  {
   "id": "c6-b-s-f13",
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
    3,
    9
   ],
   "calc": true
  }
 ]
};
