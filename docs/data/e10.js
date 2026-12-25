window.UNITS=window.UNITS||{};
window.UNITS.e10={
 "id": "e10",
 "no": 10,
 "title": "Exponents and Scientific Notation",
 "pages": [
  {
   "n": 1,
   "title": "Exponents and powers",
   "skills": "Exponents; product of powers property",
   "topic": "Exponents",
   "uses": [],
   "goal": "Read powers and use the product and power rules.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e10-p1-m1",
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
       "t": "$5 + 5 + 5 + 5$",
       "fb": "This is repeated addition.",
       "ok": false,
       "y": "Added four copies, which is the same as multiplying by $4$."
      },
      {
       "t": "$5 \\times 5 \\times 5 \\times 5$",
       "fb": "The exponent counts the factors.",
       "ok": true
      },
      {
       "t": "$5 \\times 4$",
       "fb": "This is multiplication, not a power.",
       "ok": false,
       "y": "Multiplied the base by the exponent."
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
     "id": "e10-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $3^2 \\cdot 3^5 = 9^7$. What is wrong?",
     "opts": [
      {
       "t": "The exponents should be subtracted",
       "fb": "That is for division.",
       "ok": false,
       "y": "Subtracting exponents is for division."
      },
      {
       "t": "The exponents should be multiplied",
       "fb": "Multiply them only for a power of a power.",
       "ok": false,
       "y": "Multiplying exponents is for a power raised to another power."
      },
      {
       "t": "Nothing is wrong",
       "fb": "The base does not multiply.",
       "ok": false,
       "y": "Multiplied the bases, but the factors are all still $3$."
      },
      {
       "t": "The base stays $3$",
       "fb": "$3^2 \\cdot 3^5 = 3^7$.",
       "ok": true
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
     "id": "e10-p1-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equal to $(x^3)^4$?",
     "opts": [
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
      },
      {
       "t": "$x^{12}$",
       "fb": "Multiply the exponents.",
       "ok": true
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
     "id": "e10-p1-f1",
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
     "id": "e10-p1-f2",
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
     "id": "e10-p1-m4",
     "type": "mcq",
     "kind": "Power of a product",
     "stem": "What is $(3x^2)^3$?",
     "opts": [
      {
       "t": "$9x^5$",
       "fb": "Multiply the exponents, and $3^3 = 27$.",
       "ok": false,
       "y": "Multiplied $3$ by $3$ and added the exponents."
      },
      {
       "t": "$3x^6$",
       "fb": "The $3$ is raised to the power too.",
       "ok": false,
       "y": "Raised only the variable part and left the $3$ alone."
      },
      {
       "t": "$27x^6$",
       "fb": "Raise each factor to the power $3$.",
       "ok": true
      },
      {
       "t": "$27x^5$",
       "fb": "A power of a power multiplies the exponents.",
       "ok": false,
       "y": "Added the exponents where a power of a power multiplies them."
      }
     ],
     "sol": [
      {
       "p": "The outside exponent belongs to every factor inside the bracket."
      },
      {
       "w": "$(3x^2)^3 = 3^3 \\cdot x^{2 \\cdot 3} = 27x^6$",
       "r": "Raise each factor to the power.",
       "rules": [
        [
         "Power of a product",
         "$(ab)^n = a^n b^n$",
         "the factors are $3$ and $x^2$"
        ],
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$(x^2)^3 = x^6$"
        ]
       ],
       "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$.\n$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "At $x = 1$ the bracket is $3$, and $3$ cubed is $27$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e10-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Powers of powers",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $(2x^2)^3 \\cdot x$.",
       "sol": [
        {
         "p": "Deal with the bracket first, then combine the two powers of $x$."
        },
        {
         "w": "$(2x^2)^3 = 8x^6$",
         "r": "Raise each factor to the power $3$.",
         "m": "M1",
         "rules": [
          [
           "Power of a product",
           "$(ab)^n = a^n b^n$",
           "$2^3 = 8$ and $(x^2)^3 = x^6$"
          ]
         ],
         "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
        },
        {
         "w": "$8x^6 \\cdot x = 8x^{6+1}$",
         "r": "Add the exponents of $x$.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "a lone $x$ is $x^1$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$8x^7$",
         "r": "Write the single power.",
         "m": "A1"
        },
        {
         "k": "At $x = 1$ both the start and the answer equal $8$."
        }
       ],
       "ans": "$8x^7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which is larger, $2^5$ or $5^2$?",
       "sol": [
        {
         "p": "Swapping base and exponent changes the value, so work out both."
        },
        {
         "w": "$2^5 = 32$ and $5^2 = 25$",
         "r": "Work out both.",
         "m": "M1"
        },
        {
         "w": "$2^5$",
         "r": "Compare.",
         "m": "A1"
        },
        {
         "k": "Five $2$s are multiplied on one side, two $5$s on the other."
        }
       ],
       "ans": "$2^5$"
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
   "title": "Quotients, zero and negative exponents",
   "skills": "Quotient of powers property; zero and negative exponents",
   "topic": "Exponents",
   "uses": [
    1
   ],
   "goal": "Divide powers and give meaning to zero and negative exponents.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e10-p2-m1",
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
       "t": "undefined",
       "fb": "It is defined for a non-zero base.",
       "ok": false,
       "y": "It is defined for every base except $0$."
      },
      {
       "t": "$0$",
       "fb": "A power of $0$ does not give $0$.",
       "ok": false,
       "y": "A zero exponent does not make the value zero."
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
     "id": "e10-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equals $4^{-2}$?",
     "opts": [
      {
       "t": "$-8$",
       "fb": "An exponent is not a multiplier.",
       "ok": false,
       "y": "Multiplied the base by the exponent."
      },
      {
       "t": "$-16$",
       "fb": "A negative exponent does not make the value negative.",
       "ok": false,
       "y": "Made the value negative, but the sign of the exponent does not pass to the value."
      },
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
     "id": "e10-p2-m3",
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
       "t": "The exponents should be added",
       "fb": "Addition is for a product.",
       "ok": false,
       "y": "That rule is for multiplying powers."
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
     "id": "e10-p2-f1",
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
     "id": "e10-p2-f2",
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
     "id": "e10-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Mix the rules",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\dfrac{4^5 \\cdot 4^{-2}}{4^4}$ and write it as a fraction.",
       "sol": [
        {
         "p": "Simplify the top to one power of $4$, then divide by the bottom."
        },
        {
         "w": "$4^5 \\cdot 4^{-2} = 4^3$",
         "r": "Add the exponents on top.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$5 + (-2) = 3$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$\\dfrac{4^3}{4^4} = 4^{-1}$",
         "r": "Subtract the exponents.",
         "m": "M1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$3 - 4 = -1$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$\\dfrac14$",
         "r": "Write a positive exponent.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$4^{-1} = \\dfrac14$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "k": "The bottom has one more factor of $4$ than the top."
        }
       ],
       "ans": "$\\dfrac14$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Order $3^{-2}$, $3^0$ and $2^{-3}$ from smallest.",
       "sol": [
        {
         "p": "Turn each power into an ordinary number so they can be compared."
        },
        {
         "w": "$3^{-2} = \\tfrac19$, $3^0 = 1$, $2^{-3} = \\tfrac18$",
         "r": "Evaluate each.",
         "m": "M1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$3^{-2}$ and $2^{-3}$ are fractions"
          ],
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$3^0 = 1$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$.\n$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "$3^{-2}, 2^{-3}, 3^0$",
         "r": "Compare the values.",
         "m": "A1"
        },
        {
         "k": "A ninth is a smaller share than an eighth."
        }
       ],
       "ans": "$3^{-2}, 2^{-3}, 3^0$"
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
   "title": "Scientific notation",
   "skills": "Reading and writing scientific notation",
   "topic": "Exponents",
   "uses": [
    2
   ],
   "goal": "Write very large and very small numbers as $a \\times 10^n$, and compare them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e10-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which number is written in scientific notation?",
     "opts": [
      {
       "t": "$0.47 \\times 10^6$",
       "fb": "$0.47$ is less than $1$.",
       "ok": false,
       "y": "Let the first number drop below $1$."
      },
      {
       "t": "$47 \\times 10^4$",
       "fb": "$47$ is not less than $10$.",
       "ok": false,
       "y": "Kept two digits before the decimal point."
      },
      {
       "t": "$4.7 \\times 10^5$",
       "fb": "The first number is at least $1$ and less than $10$.",
       "ok": true
      },
      {
       "t": "$4.7 \\times 5^{10}$",
       "fb": "The base must be $10$.",
       "ok": false,
       "y": "Swapped the base $10$ for another number."
      }
     ],
     "sol": [
      {
       "p": "Check two things: the size of the number in front, and the base of the power."
      },
      {
       "w": "$1 \\le 4.7 < 10$ with base $10$",
       "r": "Check both conditions.",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "$a = 4.7$ and $n = 5$"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "k": "All of the first three equal $470\\,000$, but only one is in the agreed form."
      }
     ],
     "marks": 1
    },
    {
     "id": "e10-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $0.00052$ in scientific notation?",
     "opts": [
      {
       "t": "$5.2 \\times 10^{-3}$",
       "fb": "That is $0.0052$.",
       "ok": false,
       "y": "Counted one place too few."
      },
      {
       "t": "$5.2 \\times 10^4$",
       "fb": "A small number has a negative exponent.",
       "ok": false,
       "y": "Gave the exponent the wrong sign."
      },
      {
       "t": "$52 \\times 10^{-5}$",
       "fb": "$52$ is not less than $10$.",
       "ok": false,
       "y": "Left two digits in front of the point."
      },
      {
       "t": "$5.2 \\times 10^{-4}$",
       "fb": "Move the point four places.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Move the decimal point until one nonzero digit stands in front of it, counting the places."
      },
      {
       "w": "$0.00052 = 5.2 \\times 10^{-4}$",
       "r": "Count the places the point moves.",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "four places, and the number is small"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "k": "Dividing $5.2$ by $10\\,000$ gives $0.00052$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e10-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $4 \\times 10^6 + 3 \\times 10^6 = 7 \\times 10^{12}$. What is wrong?",
     "opts": [
      {
       "t": "Add the exponents and the numbers",
       "fb": "Exponents add only when multiplying.",
       "ok": false,
       "y": "Added the exponents as well as the front numbers."
      },
      {
       "t": "Multiply the front numbers",
       "fb": "This is for multiplication.",
       "ok": false,
       "y": "Applied the method for multiplying to a sum."
      },
      {
       "t": "Add the front numbers and keep the power: $7 \\times 10^6$",
       "fb": "$4000000 + 3000000 = 7000000$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "$7 \\times 10^{12}$ is far too large.",
       "ok": false,
       "y": "Did not test the claim against ordinary numbers."
      }
     ],
     "sol": [
      {
       "p": "Write both numbers in full and add them."
      },
      {
       "w": "$4000000 + 3000000 = 7000000$",
       "r": "Write the numbers out to check.",
       "rules": [
        [
         "Combining like powers of ten",
         "$p \\times 10^n + q \\times 10^n = (p + q) \\times 10^n$",
         "four millions and three millions make seven millions"
        ]
       ],
       "y": "Both amounts count the same unit, $10^n$, so only the counts in front are added."
      },
      {
       "k": "The student's answer is a million times too large."
      }
     ],
     "marks": 1
    },
    {
     "id": "e10-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Convert",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write $36{,}000$ in scientific notation.",
       "sol": [
        {
         "p": "Put the point after the first digit and count how far it moved."
        },
        {
         "w": "$3.6 \\times 10^4$",
         "r": "Move the point four places left.",
         "m": "A1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           "$36\\,000$ is $3.6$ ten thousands"
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
        },
        {
         "k": "Ten thousand is $10^4$, and $3.6$ of them make $36\\,000$."
        }
       ],
       "ans": "$3.6 \\times 10^4$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write $2.08 \\times 10^{-3}$ in standard form.",
       "sol": [
        {
         "p": "A negative exponent means divide by that power of ten."
        },
        {
         "w": "$0.00208$",
         "r": "Move the point three places left.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$10^{-3} = \\dfrac{1}{1000}$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "k": "$2.08 \\div 1000$ is two thousandths and a bit."
        }
       ],
       "ans": "$0.00208$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Order $7 \\times 10^{-3}$, $2 \\times 10^{-2}$ and $9 \\times 10^{-4}$ from smallest.",
       "sol": [
        {
         "p": "With one digit in front of the point in each, the power of ten decides the size first."
        },
        {
         "w": "Compare the powers of $10$ first",
         "r": "The smaller the exponent, the smaller the number.",
         "m": "M1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           "exponents are $-3$, $-2$ and $-4$"
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
        },
        {
         "w": "$9 \\times 10^{-4}, 7 \\times 10^{-3}, 2 \\times 10^{-2}$",
         "r": "Arrange by exponent.",
         "m": "A1"
        },
        {
         "k": "As decimals they are $0.0009$, $0.007$ and $0.02$."
        }
       ],
       "ans": "$9 \\times 10^{-4}, 7 \\times 10^{-3}, 2 \\times 10^{-2}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "e10-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Multiply",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Work out $(4 \\times 10^3)(5 \\times 10^6)$ in scientific notation.",
       "sol": [
        {
         "p": "Multiply the front numbers and the powers separately, then tidy the result."
        },
        {
         "w": "$4 \\times 5 = 20$ and $10^3 \\cdot 10^6 = 10^9$",
         "r": "Multiply the numbers and the powers.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$3 + 6 = 9$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$20 \\times 10^9$",
         "r": "Put them together.",
         "m": "M1"
        },
        {
         "w": "$2 \\times 10^{10}$",
         "r": "Move the point so the first number is below $10$.",
         "m": "A1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           "$20 = 2 \\times 10^1$"
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
        },
        {
         "k": "Four thousand times five million is twenty billion."
        }
       ],
       "ans": "$2 \\times 10^{10}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A school uses $3 \\times 10^5$ sheets of paper in a year of $2 \\times 10^2$ school days. How many per day?",
       "sol": [
        {
         "p": "Sheets per day means the year's sheets shared out among the school days."
        },
        {
         "w": "$\\dfrac{3 \\times 10^5}{2 \\times 10^2}$",
         "r": "Divide the sheets by the days.",
         "m": "M1"
        },
        {
         "w": "$1.5 \\times 10^3$",
         "r": "Divide the numbers and subtract the exponents.",
         "m": "M1",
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
         "w": "$1500$ sheets",
         "r": "Write in standard form.",
         "m": "A1"
        },
        {
         "k": "$1500$ sheets on each of $200$ days is $300\\,000$."
        }
       ],
       "ans": "$1500$"
      }
     ],
     "marks": 6
    },
    {
     "id": "e10-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "How many times bigger",
     "stem": "A cell is $2.4 \\times 10^{-5}$ m wide. A grain of sand is $6 \\times 10^{-4}$ m wide.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How many times wider is the grain than the cell?",
       "sol": [
        {
         "p": "\"How many times wider\" means divide the larger width by the smaller."
        },
        {
         "w": "$\\dfrac{6 \\times 10^{-4}}{2.4 \\times 10^{-5}}$",
         "r": "Divide the larger by the smaller.",
         "m": "M1"
        },
        {
         "w": "$2.5 \\times 10^{1}$",
         "r": "Divide the numbers and subtract the exponents.",
         "m": "M1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$-4 - (-5) = 1$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$25$ times",
         "r": "Write the number.",
         "m": "A1"
        },
        {
         "k": "Twenty-five widths of $0.000024$ m make $0.0006$ m."
        }
       ],
       "ans": "$25$ times"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the sum $6 \\times 10^{-4} + 2.4 \\times 10^{-5}$ in scientific notation.",
       "sol": [
        {
         "p": "Numbers can be added directly only when their powers of ten match."
        },
        {
         "w": "$60 \\times 10^{-5} + 2.4 \\times 10^{-5}$",
         "r": "Write both with the same power.",
         "m": "M1",
         "rules": [
          [
           "Combining like powers of ten",
           "$p \\times 10^n + q \\times 10^n = (p + q) \\times 10^n$",
           "both now count $10^{-5}$"
          ]
         ],
         "y": "Both amounts count the same unit, $10^n$, so only the counts in front are added."
        },
        {
         "w": "$6.24 \\times 10^{-4}$",
         "r": "Add, then adjust.",
         "m": "A1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           "$62.4 \\times 10^{-5} = 6.24 \\times 10^{-4}$"
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
        },
        {
         "k": "Adding a small cell to a grain barely changes the grain's width."
        }
       ],
       "ans": "$6.24 \\times 10^{-4}$"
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
   "title": "Operations in scientific notation",
   "skills": "Adding, subtracting, multiplying and dividing in scientific notation",
   "topic": "Exponents",
   "uses": [
    1,
    2,
    3
   ],
   "goal": "Add, subtract, multiply and divide numbers written in scientific notation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e10-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Before adding $4 \\times 10^5$ and $3 \\times 10^4$ in scientific notation, you should",
     "opts": [
      {
       "t": "multiply the front numbers",
       "fb": "This is a sum, not a product.",
       "ok": false,
       "y": "Changed the operation."
      },
      {
       "t": "add $4$ and $3$ and keep $10^5$",
       "fb": "The two numbers have different sizes.",
       "ok": false,
       "y": "Added front numbers that stand for different place values."
      },
      {
       "t": "add the exponents",
       "fb": "That is the rule for multiplying.",
       "ok": false,
       "y": "Used a multiplication rule for a sum."
      },
      {
       "t": "write both with the same power of ten",
       "fb": "Then the front numbers count the same thing.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Ask what the two front numbers are counting."
      },
      {
       "w": "$3 \\times 10^4 = 0.3 \\times 10^5$",
       "r": "Rewrite the smaller number with the larger power.",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "move the point one place"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "k": "In ordinary numbers the sum is $430\\,000$, which is $4.3 \\times 10^5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e10-p4-m2",
     "type": "mcq",
     "kind": "Divide",
     "stem": "What is $(6 \\times 10^7) \\div (2 \\times 10^3)$?",
     "opts": [
      {
       "t": "$4 \\times 10^4$",
       "fb": "Divide the front numbers.",
       "ok": false,
       "y": "Subtracted the front numbers."
      },
      {
       "t": "$3 \\times 10^{10}$",
       "fb": "Subtract the exponents when dividing.",
       "ok": false,
       "y": "Added the exponents."
      },
      {
       "t": "$3 \\times 10^{21}$",
       "fb": "Exponents are not multiplied here.",
       "ok": false,
       "y": "Multiplied the exponents."
      },
      {
       "t": "$3 \\times 10^4$",
       "fb": "$6 \\div 2 = 3$ and $7 - 3 = 4$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Deal with the front numbers and the powers of ten separately."
      },
      {
       "w": "$\\dfrac62 \\times \\dfrac{10^7}{10^3}$",
       "r": "Group the front numbers and the powers."
      },
      {
       "w": "$3 \\times 10^4$",
       "r": "Divide each group.",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$a = 10$, $m = 7$, $n = 3$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "k": "$3 \\times 10^4$ times $2 \\times 10^3$ gives back $6 \\times 10^7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e10-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $(5 \\times 10^4)(6 \\times 10^3)$ in scientific notation?",
     "opts": [
      {
       "t": "$3 \\times 10^{12}$",
       "fb": "Add the exponents when multiplying.",
       "ok": false,
       "y": "Multiplied the exponents."
      },
      {
       "t": "$3 \\times 10^8$",
       "fb": "$30 \\times 10^7 = 3 \\times 10^8$.",
       "ok": true
      },
      {
       "t": "$1.1 \\times 10^8$",
       "fb": "Multiply the front numbers.",
       "ok": false,
       "y": "Added the front numbers."
      },
      {
       "t": "$3 \\times 10^7$",
       "fb": "Moving the point changes the power.",
       "ok": false,
       "y": "Turned $30$ into $3$ and left the exponent alone."
      }
     ],
     "sol": [
      {
       "p": "Multiply in two groups, then check that the front number is below $10$."
      },
      {
       "w": "$(5 \\times 6) \\times (10^4 \\times 10^3) = 30 \\times 10^7$",
       "r": "Group and multiply.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$a = 10$, $m = 4$, $n = 3$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$3 \\times 10^8$",
       "r": "Rewrite $30$ as $3 \\times 10^1$.",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "$1 \\le a < 10$"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "k": "Six lots of fifty thousand thousands is three hundred million."
      }
     ],
     "marks": 1
    },
    {
     "id": "e10-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Add and subtract",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Work out $(7.2 \\times 10^5) + (3 \\times 10^4)$ in scientific notation.",
       "sol": [
        {
         "p": "The powers differ, so make them match before adding."
        },
        {
         "w": "$7.2 \\times 10^5 + 0.3 \\times 10^5$",
         "r": "Rewrite the second number with $10^5$.",
         "m": "M1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           "$3 \\times 10^4 = 0.3 \\times 10^5$"
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
        },
        {
         "w": "$7.5 \\times 10^5$",
         "r": "Add the front numbers.",
         "m": "A1"
        },
        {
         "k": "$720\\,000 + 30\\,000 = 750\\,000$."
        }
       ],
       "ans": "$7.5 \\times 10^5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Work out $(8 \\times 10^{-3}) - (5 \\times 10^{-4})$ in scientific notation.",
       "sol": [
        {
         "p": "Use the same power of ten for both, choosing the larger one, $10^{-3}$."
        },
        {
         "w": "$8 \\times 10^{-3} - 0.5 \\times 10^{-3}$",
         "r": "Rewrite the second number with $10^{-3}$.",
         "m": "M1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           "$5 \\times 10^{-4} = 0.5 \\times 10^{-3}$"
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
        },
        {
         "w": "$7.5 \\times 10^{-3}$",
         "r": "Subtract the front numbers.",
         "m": "A1"
        },
        {
         "k": "Eight thousandths less half a thousandth leaves seven and a half thousandths."
        }
       ],
       "ans": "$7.5 \\times 10^{-3}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "e10-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Multiply and divide",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Work out $(4.5 \\times 10^6)(8 \\times 10^{-2})$ in scientific notation.",
       "sol": [
        {
         "p": "Multiply the front numbers and the powers separately, then tidy the front number."
        },
        {
         "w": "$4.5 \\times 8 = 36$",
         "r": "Multiply the front numbers.",
         "m": "M1"
        },
        {
         "w": "$10^6 \\times 10^{-2} = 10^4$",
         "r": "Add the exponents.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$m = 6$, $n = -2$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$36 \\times 10^4 = 3.6 \\times 10^5$",
         "r": "Write the front number below $10$.",
         "m": "A1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           "$36 = 3.6 \\times 10^1$"
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
        },
        {
         "k": "Eight hundredths of $4.5$ million is $360$ thousand."
        }
       ],
       "ans": "$3.6 \\times 10^5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Work out $(2.4 \\times 10^{-5}) \\div (8 \\times 10^{-9})$ in scientific notation.",
       "sol": [
        {
         "p": "Divide the front numbers, subtract the exponents, and watch the double negative."
        },
        {
         "w": "$\\dfrac{2.4}{8} \\times 10^{-5 - (-9)} = 0.3 \\times 10^4$",
         "r": "Divide each group.",
         "m": "M1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$m = -5$, $n = -9$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$3 \\times 10^3$",
         "r": "Write the front number from $1$ to below $10$.",
         "m": "A1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           "$0.3 = 3 \\times 10^{-1}$"
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
        },
        {
         "k": "$3 \\times 10^3 \\times 8 \\times 10^{-9} = 24 \\times 10^{-6}$, which is $2.4 \\times 10^{-5}$."
        }
       ],
       "ans": "$3 \\times 10^3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "e10-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A lake and a pool",
     "stem": "A lake holds $4.8 \\times 10^9$ liters of water. A swimming pool holds $2.5 \\times 10^6$ liters.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How many times as much water as the pool does the lake hold?",
       "sol": [
        {
         "p": "\"How many times as much\" asks for a division."
        },
        {
         "w": "$\\dfrac{4.8 \\times 10^9}{2.5 \\times 10^6}$",
         "r": "Divide the lake by the pool.",
         "m": "M1"
        },
        {
         "w": "$1.92 \\times 10^3$",
         "r": "Divide the front numbers and subtract the exponents.",
         "m": "M1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$m = 9$, $n = 6$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$1920$ times",
         "r": "Write the number out.",
         "m": "A1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           "three places to the right"
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
        },
        {
         "k": "$1920 \\times 2.5$ million is $4800$ million."
        }
       ],
       "ans": "$1920$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$6 \\times 10^7$ liters are drained from the lake. How much is left, in scientific notation?",
       "sol": [
        {
         "p": "Subtracting needs matching powers of ten."
        },
        {
         "w": "$4.8 \\times 10^9 - 0.06 \\times 10^9$",
         "r": "Rewrite the drained amount with $10^9$.",
         "m": "M1",
         "rules": [
          [
           "Scientific notation",
           "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
           "$6 \\times 10^7 = 0.06 \\times 10^9$"
          ]
         ],
         "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
        },
        {
         "w": "$4.74 \\times 10^9$ L",
         "r": "Subtract the front numbers.",
         "m": "A1"
        },
        {
         "k": "$4800$ million less $60$ million is $4740$ million."
        }
       ],
       "ans": "$4.74 \\times 10^9$ L"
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
   "id": "e10-a-s-m1",
   "type": "mcq",
   "kind": "Product of powers",
   "stem": "What is $2x^3 \\cdot 5x^4$?",
   "opts": [
    {
     "t": "$7x^{12}$",
     "fb": "Multiply $2 \\cdot 5$ and add $3 + 4$.",
     "ok": false,
     "y": "Mixed up what to do with numbers and exponents."
    },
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
   "id": "e10-a-s-m2",
   "type": "mcq",
   "kind": "Negative exponent",
   "stem": "What is $4^{-3}$?",
   "opts": [
    {
     "t": "$-12$",
     "fb": "A power is not multiplication by the exponent.",
     "ok": false,
     "y": "Multiplied the base by the exponent."
    },
    {
     "t": "$-64$",
     "fb": "A negative exponent does not make the number negative.",
     "ok": false,
     "y": "Made the value negative."
    },
    {
     "t": "$\\dfrac1{64}$",
     "fb": "$4^{-3} = \\dfrac{1}{4^3}$.",
     "ok": true
    },
    {
     "t": "$\\dfrac1{12}$",
     "fb": "$4^3 = 64$.",
     "ok": false,
     "y": "Took the reciprocal of $3 \\times 4$."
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
   "id": "e10-a-s-m3",
   "type": "mcq",
   "kind": "Standard form",
   "stem": "Which is $5.2 \\times 10^{-4}$ in standard form?",
   "opts": [
    {
     "t": "$0.00052$",
     "fb": "Move the point $4$ places left.",
     "ok": true
    },
    {
     "t": "$-52\\,000$",
     "fb": "The exponent sign is not the sign of the number.",
     "ok": false,
     "y": "Gave the number a minus sign because the exponent has one."
    },
    {
     "t": "$52\\,000$",
     "fb": "A negative exponent gives a small number.",
     "ok": false,
     "y": "Read the negative exponent as making the number large."
    },
    {
     "t": "$0.000052$",
     "fb": "Move only $4$ places.",
     "ok": false,
     "y": "Moved the point one place too far."
    }
   ],
   "sol": [
    {
     "p": "A negative power of ten makes the number smaller, not negative."
    },
    {
     "w": "$5.2 \\div 10^4 = 0.00052$",
     "r": "A negative exponent divides by a power of $10$.",
     "rules": [
      [
       "Negative exponent",
       "$a^{-n} = \\dfrac{1}{a^n}$",
       "$10^{-4} = \\dfrac{1}{10^4}$"
      ]
     ],
     "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
    },
    {
     "k": "Multiplying $0.00052$ by $10\\,000$ brings back $5.2$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e10-a-s-m4",
   "type": "mcq",
   "kind": "Divide by a small number",
   "stem": "What is $(9 \\times 10^8) \\div (3 \\times 10^{-2})$?",
   "opts": [
    {
     "t": "$3 \\times 10^{-16}$",
     "fb": "Exponents are subtracted.",
     "ok": false,
     "y": "Multiplied the exponents."
    },
    {
     "t": "$3 \\times 10^6$",
     "fb": "Subtracting $-2$ adds $2$.",
     "ok": false,
     "y": "Added the negative exponent instead of subtracting it."
    },
    {
     "t": "$6 \\times 10^{10}$",
     "fb": "Divide the front numbers.",
     "ok": false,
     "y": "Subtracted the front numbers."
    },
    {
     "t": "$3 \\times 10^{10}$",
     "fb": "$9 \\div 3 = 3$ and $8 - (-2) = 10$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Split into front numbers and powers of ten, and be careful with the negative exponent."
    },
    {
     "w": "$\\dfrac93 \\times 10^{8 - (-2)}$",
     "r": "Divide the front numbers and subtract the exponents.",
     "rules": [
      [
       "Quotient rule",
       "$\\dfrac{a^m}{a^n} = a^{m-n}$",
       "$m = 8$, $n = -2$"
      ]
     ],
     "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
    },
    {
     "w": "$3 \\times 10^{10}$",
     "r": "Simplify the exponent."
    },
    {
     "k": "Dividing by a small number gives a larger result, and $10^{10}$ is larger than $10^8$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "e10-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Simplify powers",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Simplify $(3a^2)^3$.",
     "sol": [
      {
       "p": "The power outside applies to both factors inside the bracket."
      },
      {
       "w": "$3^3 \\cdot (a^2)^3$",
       "r": "Raise each factor to the power.",
       "m": "M1",
       "rules": [
        [
         "Power of a product",
         "$(ab)^n = a^n b^n$",
         "$3$ and $a^2$, with $n = 3$"
        ]
       ],
       "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
      },
      {
       "w": "$27a^6$",
       "r": "Multiply the exponents.",
       "m": "A1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$(a^2)^3 = a^6$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "Putting $a = 1$ into the question and the answer gives $27$ both times."
      }
     ],
     "ans": "$27a^6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $8 \\cdot 2^5$ as a single power of $2$.",
     "sol": [
      {
       "p": "Write $8$ with base $2$, so that the two powers can be combined."
      },
      {
       "w": "$8 = 2^3$, so $2^3 \\cdot 2^5$",
       "r": "Write $8$ as a power.",
       "m": "M1"
      },
      {
       "w": "$2^8$",
       "r": "Add the exponents.",
       "m": "A1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$a = 2$, $m = 3$, $n = 5$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "k": "In numbers, $8 \\times 32 = 256 = 2^8$."
      }
     ],
     "ans": "$2^8$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e10-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Quotients",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Simplify $\\dfrac{12y^9}{3y^4}$.",
     "sol": [
      {
       "p": "Handle the numbers and the powers of $y$ separately."
      },
      {
       "w": "$\\dfrac{12}{3} = 4$ and $y^{9 - 4}$",
       "r": "Divide the numbers and subtract the exponents.",
       "m": "M1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$a = y$, $m = 9$, $n = 4$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "$4y^5$",
       "r": "Put them together.",
       "m": "A1"
      },
      {
       "k": "At $y = 1$ both forms equal $4$."
      }
     ],
     "ans": "$4y^5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $\\dfrac{m^2 n^0}{m^6}$ with a positive exponent.",
     "sol": [
      {
       "p": "Remove the zero power first, then combine the powers of $m$."
      },
      {
       "w": "$m^{2 - 6} \\cdot 1 = m^{-4}$",
       "r": "Subtract the exponents, and replace $n^0$ by $1$.",
       "m": "M1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$a = m$, $m = 2$ and $n = 6$"
        ],
        [
         "Zero exponent",
         "$a^0 = 1$ when $a \\ne 0$",
         "$a = n$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule.\n$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
      },
      {
       "w": "$\\dfrac{1}{m^4}$",
       "r": "Turn the negative exponent into a fraction.",
       "m": "A1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = m$, $n = 4$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "k": "Cancelling two factors of $m$ leaves four underneath."
      }
     ],
     "ans": "$\\dfrac{1}{m^4}$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "e10-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Write it in scientific notation",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "A river carries $47\\,000\\,000$ liters in a day. Write it in scientific notation.",
     "sol": [
      {
       "p": "Move the point until the number in front lies between $1$ and $10$."
      },
      {
       "w": "Move the point $7$ places to get $4.7$",
       "r": "The first number must be between $1$ and $10$.",
       "m": "M1"
      },
      {
       "w": "$4.7 \\times 10^7$",
       "r": "Count the places moved.",
       "m": "A1",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "$47\\,000\\,000$ is $4.7$ ten millions"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "k": "Ten million is $10^7$, and $4.7$ of them is $47$ million."
      }
     ],
     "ans": "$4.7 \\times 10^7$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which is greater, $6.1 \\times 10^5$ or $8.4 \\times 10^4$, and by how much?",
     "sol": [
      {
       "p": "Write both numbers out in full, then subtract."
      },
      {
       "w": "$6.1 \\times 10^5 = 610\\,000$ and $8.4 \\times 10^4 = 84\\,000$",
       "r": "Write both in standard form.",
       "m": "M1",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "the powers move the point $5$ and $4$ places"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "w": "$6.1 \\times 10^5$, by $526\\,000$",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "The larger power wins even though $8.4$ is greater than $6.1$."
      }
     ],
     "ans": "$6.1 \\times 10^5$, by $5.26 \\times 10^5$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e10-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Two steps",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Work out $(3 \\times 10^4)(5 \\times 10^6) + 2 \\times 10^{10}$ in scientific notation.",
     "sol": [
      {
       "p": "Do the multiplication first, then match the powers of ten to add."
      },
      {
       "w": "$15 \\times 10^{10} = 1.5 \\times 10^{11}$",
       "r": "Multiply the first two numbers.",
       "m": "M1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$m = 4$, $n = 6$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$1.5 \\times 10^{11} + 0.2 \\times 10^{11}$",
       "r": "Rewrite the last number with $10^{11}$.",
       "m": "M1",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "$2 \\times 10^{10} = 0.2 \\times 10^{11}$"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "w": "$1.7 \\times 10^{11}$",
       "r": "Add the front numbers.",
       "m": "A1"
      },
      {
       "k": "In billions this is $150 + 20 = 170$."
      }
     ],
     "ans": "$1.7 \\times 10^{11}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Work out $(6.4 \\times 10^{-2}) - (9 \\times 10^{-3})$ in scientific notation.",
     "sol": [
      {
       "p": "Match the powers of ten before subtracting."
      },
      {
       "w": "$6.4 \\times 10^{-2} - 0.9 \\times 10^{-2}$",
       "r": "Rewrite the second number with $10^{-2}$.",
       "m": "M1",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "$9 \\times 10^{-3} = 0.9 \\times 10^{-2}$"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "w": "$5.5 \\times 10^{-2}$",
       "r": "Subtract the front numbers.",
       "m": "A1"
      },
      {
       "k": "In thousandths this is $64 - 9 = 55$."
      }
     ],
     "ans": "$5.5 \\times 10^{-2}$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "e10-a-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "Cubes of powers",
   "stem": "A cube has edges of $2^4$ mm.\n\n[[solid box 3 3 3 | w 2⁴ mm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write its volume as one power of $2$.",
     "sol": [
      {
       "p": "A cube's volume is its edge used three times, so raise the edge to the power $3$."
      },
      {
       "w": "$(2^4)^3$",
       "r": "Volume is edge cubed.",
       "m": "M1"
      },
      {
       "w": "$2^{12}$ mm³",
       "r": "Multiply the exponents.",
       "m": "A1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$4 \\times 3 = 12$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "The edge is $16$ mm, and $16^3 = 4096 = 2^{12}$."
      }
     ],
     "ans": "$2^{12}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The cube is cut into small cubes of edge $2^2$ mm. How many are there?",
     "sol": [
      {
       "p": "Divide the big volume by the volume of one small cube."
      },
      {
       "w": "$\\dfrac{2^{12}}{(2^2)^3} = \\dfrac{2^{12}}{2^6}$",
       "r": "Divide the big volume by the small volume.",
       "m": "M1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$(2^2)^3 = 2^6$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$2^6 = 64$",
       "r": "Subtract the exponents.",
       "m": "A1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$12 - 6 = 6$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "k": "Four small cubes fit along each edge, and $4^3 = 64$."
      }
     ],
     "ans": "$64$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "How many times greater is the surface area of the big cube than of one small cube?",
     "sol": [
      {
       "p": "Each cube has six square faces, so write both surface areas and divide."
      },
      {
       "w": "$\\dfrac{6 (2^4)^2}{6 (2^2)^2} = \\dfrac{2^8}{2^4}$",
       "r": "Write each surface area.",
       "m": "M1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$(2^4)^2 = 2^8$ and $(2^2)^2 = 2^4$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$2^4 = 16$",
       "r": "Subtract the exponents.",
       "m": "A1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$8 - 4 = 4$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "k": "The edge ratio is $4$, and areas grow by $4^2$."
      }
     ],
     "ans": "$16$"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2
   ],
   "calc": false
  },
  {
   "id": "e10-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Distance of light",
   "stem": "Light travels about $3 \\times 10^8$ meters each second.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How far does it travel in $500$ seconds? Write it in scientific notation.",
     "sol": [
      {
       "p": "Distance is speed multiplied by time, with both numbers in scientific notation."
      },
      {
       "w": "$3 \\times 10^8 \\times 5 \\times 10^2$",
       "r": "Multiply speed by time.",
       "m": "M1"
      },
      {
       "w": "$1.5 \\times 10^{11}$ m",
       "r": "$15 \\times 10^{10} = 1.5 \\times 10^{11}$.",
       "m": "A1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$8 + 2 = 10$"
        ],
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "$15 = 1.5 \\times 10^1$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$.\nEach factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "k": "Five hundred lots of three hundred million is $150$ billion."
      }
     ],
     "ans": "$1.5 \\times 10^{11}$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Sound travels about $3 \\times 10^2$ m each second. How many times faster is light?",
     "sol": [
      {
       "p": "Compare the two speeds by dividing."
      },
      {
       "w": "$\\dfrac{3 \\times 10^8}{3 \\times 10^2}$",
       "r": "Divide the two speeds.",
       "m": "M1"
      },
      {
       "w": "$10^6$",
       "r": "Divide the numbers and subtract the exponents.",
       "m": "A1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$8 - 2 = 6$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "k": "A million times $300$ m per second is $300$ million m per second."
      }
     ],
     "ans": "$10^6$ times"
    }
   ],
   "marks": 4,
   "pages": [
    3,
    1
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "e10-b-s-m1",
   "type": "mcq",
   "kind": "Missing power",
   "stem": "If $(x^4)^k = x^{20}$, then $k$ is",
   "opts": [
    {
     "t": "$5$",
     "fb": "$4k = 20$.",
     "ok": true
    },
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
   "id": "e10-b-s-m2",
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
    2
   ],
   "calc": false
  },
  {
   "id": "e10-b-s-m3",
   "type": "mcq",
   "kind": "Which is scientific",
   "stem": "Which number is written in scientific notation?",
   "opts": [
    {
     "t": "$0.704 \\times 10^7$",
     "fb": "$0.704$ is less than $1$.",
     "ok": false,
     "y": "Let the front number fall below $1$."
    },
    {
     "t": "$7.04 \\times 10^6$",
     "fb": "The first number is between $1$ and $10$.",
     "ok": true
    },
    {
     "t": "$7.04 \\cdot 6^{10}$",
     "fb": "The power must be of $10$.",
     "ok": false,
     "y": "Used a base that is not $10$."
    },
    {
     "t": "$70.4 \\times 10^5$",
     "fb": "$70.4$ is greater than $10$.",
     "ok": false,
     "y": "Left the front number as large as $70$."
    }
   ],
   "sol": [
    {
     "p": "Test each choice for the size of the front number and the base of the power."
    },
    {
     "w": "$1 \\le 7.04 < 10$ and the power is of $10$",
     "r": "Check both conditions.",
     "rules": [
      [
       "Scientific notation",
       "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
       "$a = 7.04$ and $n = 6$"
      ]
     ],
     "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
    },
    {
     "k": "It stands for $7\\,040\\,000$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e10-b-s-m4",
   "type": "mcq",
   "kind": "Missing factor",
   "stem": "Which number, multiplied by $4 \\times 10^3$, gives $2 \\times 10^9$?",
   "opts": [
    {
     "t": "$5 \\times 10^6$",
     "fb": "Moving the point changes the power.",
     "ok": false,
     "y": "Wrote $0.5$ as $5$ and left the exponent alone."
    },
    {
     "t": "$5 \\times 10^5$",
     "fb": "$(4 \\times 10^3)(5 \\times 10^5) = 20 \\times 10^8 = 2 \\times 10^9$.",
     "ok": true
    },
    {
     "t": "$8 \\times 10^{12}$",
     "fb": "That multiplies the two given numbers.",
     "ok": false,
     "y": "Multiplied where the question needs a division."
    },
    {
     "t": "$2 \\times 10^{-6}$",
     "fb": "Divide the result by the known factor.",
     "ok": false,
     "y": "Divided the two numbers in the wrong order."
    }
   ],
   "sol": [
    {
     "p": "A missing factor is found by dividing the result by the factor you know."
    },
    {
     "w": "$\\dfrac{2 \\times 10^9}{4 \\times 10^3} = 0.5 \\times 10^6$",
     "r": "Divide the front numbers and subtract the exponents.",
     "rules": [
      [
       "Quotient rule",
       "$\\dfrac{a^m}{a^n} = a^{m-n}$",
       "$m = 9$, $n = 3$"
      ]
     ],
     "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
    },
    {
     "w": "$5 \\times 10^5$",
     "r": "Write the front number from $1$ to below $10$.",
     "rules": [
      [
       "Scientific notation",
       "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
       "$0.5 = 5 \\times 10^{-1}$"
      ]
     ],
     "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
    },
    {
     "k": "$4 \\times 5 = 20$ and $10^3 \\times 10^5 = 10^8$, so the product is $2 \\times 10^9$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "e10-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Bacteria dishes",
   "stem": "A dish holds $5^4$ bacteria. Another dish holds $5^6$ times as many as that.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the number in the second dish as one power of $5$.",
     "sol": [
      {
       "p": "\"Times as many\" means multiply, and the bases already match."
      },
      {
       "w": "$5^4 \\cdot 5^6$",
       "r": "Multiply the first number by $5^6$.",
       "m": "M1"
      },
      {
       "w": "$5^{10}$",
       "r": "Add the exponents.",
       "m": "A1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$a = 5$, $m = 4$, $n = 6$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "k": "Four factors of $5$ and six more make ten."
      }
     ],
     "ans": "$5^{10}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A square has sides of $5^3$ cm. Write its area as a power of $5$.",
     "sol": [
      {
       "p": "The area of a square is its side multiplied by itself."
      },
      {
       "w": "$(5^3)^2$",
       "r": "Square the side.",
       "m": "M1"
      },
      {
       "w": "$5^6$ cm²",
       "r": "Multiply the exponents.",
       "m": "A1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$a = 5$, $m = 3$, $n = 2$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "The side is $125$ cm, and $125^2 = 15625 = 5^6$."
      }
     ],
     "ans": "$5^6$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e10-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Find the exponent",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $n$ if $\\dfrac{6^n}{6^3} = 6^5$.",
     "sol": [
      {
       "p": "Simplify the left side to one power of $6$, then match exponents."
      },
      {
       "w": "$n - 3 = 5$",
       "r": "Subtract the exponents.",
       "m": "M1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$a = 6$, $m = n$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "$n = 8$",
       "r": "Add $3$.",
       "m": "A1"
      },
      {
       "k": "Eight factors with three cancelled leave five."
      }
     ],
     "ans": "$n = 8$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $p$ if $3^p = \\dfrac1{81}$.",
     "sol": [
      {
       "p": "Write the right side as a power of $3$ so the exponents can be compared."
      },
      {
       "w": "$81 = 3^4$, so $\\dfrac{1}{81} = 3^{-4}$",
       "r": "Write $81$ as a power of $3$.",
       "m": "M1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 3$, $n = 4$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "$p = -4$",
       "r": "Match the exponents.",
       "m": "A1"
      },
      {
       "k": "Then $3^{-4} = \\dfrac{1}{81}$."
      }
     ],
     "ans": "$p = -4$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "e10-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Small lengths",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "A cell is $0.000075$ m wide. Write this in scientific notation.",
     "sol": [
      {
       "p": "The number is small, so the point moves right and the exponent is negative."
      },
      {
       "w": "Move the point $5$ places to get $7.5$",
       "r": "The first number is between $1$ and $10$.",
       "m": "M1"
      },
      {
       "w": "$7.5 \\times 10^{-5}$ m",
       "r": "A small number has a negative exponent.",
       "m": "A1",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "five places for a number below $1$"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "k": "Counting back, the point in $7.5$ moves five places left to give the width."
      }
     ],
     "ans": "$7.5 \\times 10^{-5}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A hair is $9 \\times 10^{-5}$ m wide. Which is wider, the hair or the cell, and by how much?",
     "sol": [
      {
       "p": "The two widths already share a power of ten, so compare the front numbers."
      },
      {
       "w": "$9 \\times 10^{-5} - 7.5 \\times 10^{-5}$",
       "r": "Both use the same power of $10$.",
       "m": "M1"
      },
      {
       "w": "The hair, by $1.5 \\times 10^{-5}$ m",
       "r": "Subtract the numbers in front.",
       "m": "A1",
       "rules": [
        [
         "Combining like powers of ten",
         "$p \\times 10^n + q \\times 10^n = (p + q) \\times 10^n$",
         "$9 - 7.5 = 1.5$"
        ]
       ],
       "y": "Both amounts count the same unit, $10^n$, so only the counts in front are added."
      },
      {
       "k": "Adding $0.000015$ to $0.000075$ gives $0.00009$."
      }
     ],
     "ans": "the hair, by $1.5 \\times 10^{-5}$ m"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e10-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Servers and a cloud",
   "stem": "A company has $2.5 \\times 10^3$ servers, and each stores $8 \\times 10^{12}$ bytes. It also stores $4 \\times 10^{15}$ bytes in a cloud.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "How many bytes does the company store in total?",
     "sol": [
      {
       "p": "Multiply to find what the servers hold, then add the cloud."
      },
      {
       "w": "$(8 \\times 10^{12})(2.5 \\times 10^3) = 2 \\times 10^{16}$",
       "r": "Find the total on the servers.",
       "m": "M1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$m = 12$, $n = 3$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$2 \\times 10^{16} + 0.4 \\times 10^{16}$",
       "r": "Rewrite the cloud amount with $10^{16}$.",
       "m": "M1",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "$4 \\times 10^{15} = 0.4 \\times 10^{16}$"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "w": "$2.4 \\times 10^{16}$ bytes",
       "r": "Add.",
       "m": "A1"
      },
      {
       "k": "In units of $10^{15}$ this is $20 + 4 = 24$."
      }
     ],
     "ans": "$2.4 \\times 10^{16}$ bytes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many more bytes are on the servers than in the cloud?",
     "sol": [
      {
       "p": "\"How many more\" asks for a difference."
      },
      {
       "w": "$2 \\times 10^{16} - 0.4 \\times 10^{16}$",
       "r": "Subtract with matching powers.",
       "m": "M1",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "both written with $10^{16}$"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "w": "$1.6 \\times 10^{16}$ bytes",
       "r": "Subtract the front numbers.",
       "m": "A1"
      },
      {
       "k": "Adding the cloud's $0.4 \\times 10^{16}$ back gives $2 \\times 10^{16}$."
      }
     ],
     "ans": "$1.6 \\times 10^{16}$ bytes"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "e10-b-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "Paper folding",
   "stem": "A sheet of paper is folded in half again and again. After $n$ folds there are $2^n$ layers.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many times as many layers are there after $9$ folds as after $5$ folds?",
     "sol": [
      {
       "p": "\"How many times as many\" is a division of the two counts."
      },
      {
       "w": "$\\dfrac{2^9}{2^5}$",
       "r": "Divide the two numbers of layers.",
       "m": "M1"
      },
      {
       "w": "$2^4 = 16$",
       "r": "Subtract the exponents.",
       "m": "A1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$9 - 5 = 4$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "k": "Four more folds double the layers four times."
      }
     ],
     "ans": "$16$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Each layer is $2^{-4}$ mm thick. How thick is the paper after $7$ folds?",
     "sol": [
      {
       "p": "Total thickness is the number of layers times the thickness of one."
      },
      {
       "w": "$2^7 \\times 2^{-4}$",
       "r": "Multiply the layers by the thickness.",
       "m": "M1"
      },
      {
       "w": "$2^3 = 8$ mm",
       "r": "Add the exponents.",
       "m": "A1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$7 + (-4) = 3$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "k": "That is $128$ layers, each a sixteenth of a millimeter."
      }
     ],
     "ans": "$8$ mm"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Why is $2^{-4}$ not negative?",
     "sol": [
      {
       "p": "Look at what a negative exponent actually means."
      },
      {
       "w": "$2^{-4} = \\dfrac{1}{16}$",
       "r": "Write the negative exponent as a fraction.",
       "m": "M1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 2$ and $n = 4$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "It is one over a positive number, so it is positive",
       "r": "The minus sign is on the exponent, not the number.",
       "m": "R1"
      },
      {
       "k": "Halving $1$ four times never goes below zero."
      }
     ],
     "ans": "it equals $\\dfrac1{16}$"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2
   ],
   "calc": false
  },
  {
   "id": "e10-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Data storage",
   "stem": "A photo takes $4 \\times 10^6$ bytes. A memory card holds $3.2 \\times 10^{10}$ bytes.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many photos fit on the card?",
     "sol": [
      {
       "p": "See how many times the size of one photo goes into the card."
      },
      {
       "w": "$\\dfrac{3.2 \\times 10^{10}}{4 \\times 10^6}$",
       "r": "Divide the card size by the photo size.",
       "m": "M1"
      },
      {
       "w": "$8 \\times 10^3 = 8000$",
       "r": "Divide the numbers and subtract the exponents.",
       "m": "A1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$10 - 6 = 4$, then $0.8 \\times 10^4$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "k": "$8000$ photos of $4$ million bytes fill $32$ billion bytes."
      }
     ],
     "ans": "$8000$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Each video takes $5 \\times 10^2$ times as much space as a photo. Write the video size in scientific notation.",
     "sol": [
      {
       "p": "\"Times as much\" means multiply the photo size by the factor."
      },
      {
       "w": "$4 \\times 10^6 \\times 5 \\times 10^2 = 20 \\times 10^8$",
       "r": "Multiply the numbers and add the exponents.",
       "m": "M1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$6 + 2 = 8$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$2 \\times 10^9$ bytes",
       "r": "Write the first number between $1$ and $10$.",
       "m": "A1",
       "rules": [
        [
         "Scientific notation",
         "$a \\times 10^n$, where $1 \\le a < 10$ and $n$ is an integer",
         "$20 = 2 \\times 10^1$"
        ]
       ],
       "y": "Each factor of $10$ moves the decimal point one place, so the power records how far it moved."
      },
      {
       "k": "Five hundred photos of $4$ million bytes make $2$ billion bytes."
      }
     ],
     "ans": "$2 \\times 10^9$"
    }
   ],
   "marks": 4,
   "pages": [
    3,
    1
   ],
   "calc": true
  }
 ]
};
