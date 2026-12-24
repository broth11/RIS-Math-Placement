window.UNITS=window.UNITS||{};
window.UNITS.f6={
 "id": "f6",
 "no": 6,
 "title": "Exponential Equations and Functions",
 "pages": [
  {
   "n": 1,
   "title": "Square roots and their properties",
   "skills": "Properties of square roots",
   "topic": "Exponents and radicals",
   "uses": [],
   "goal": "Find square roots, then simplify radicals with the product and quotient properties.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f6-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What are the square roots of $49$?",
     "opts": [
      {
       "t": "$24.5$",
       "fb": "A square root is not half.",
       "ok": false,
       "y": "Halved the number instead of finding its square root."
      },
      {
       "t": "$7$ and $-7$",
       "fb": "Both square to $49$.",
       "ok": true
      },
      {
       "t": "$49^2$",
       "fb": "Squaring is the opposite operation.",
       "ok": false,
       "y": "Squared, which is the opposite of what a square root does."
      },
      {
       "t": "only $7$",
       "fb": "$(-7)^2 = 49$ too.",
       "ok": false,
       "y": "Left out the negative number that also squares to $49$."
      }
     ],
     "sol": [
      {
       "p": "Ask which numbers give $49$ when multiplied by themselves. Think about signs."
      },
      {
       "w": "$7^2 = 49$ and $(-7)^2 = 49$",
       "r": "Look for numbers whose square is $49$."
      },
      {
       "k": "A negative times a negative is positive, so both signs work."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $\\sqrt[3]{-64}$?",
     "opts": [
      {
       "t": "$4$",
       "fb": "$4^3 = 64$, not $-64$.",
       "ok": false,
       "y": "That cube is positive, so the sign is wrong."
      },
      {
       "t": "not a real number",
       "fb": "Cube roots of negative numbers are real.",
       "ok": false,
       "y": "Odd roots of negative numbers do exist."
      },
      {
       "t": "$-4$",
       "fb": "$(-4)^3 = -64$.",
       "ok": true
      },
      {
       "t": "$-8$",
       "fb": "$(-8)^3 = -512$.",
       "ok": false,
       "y": "Divided $64$ by $8$ instead of finding the cube root."
      }
     ],
     "sol": [
      {
       "p": "A cube root undoes cubing. Ask which sign a number needs for its cube to be negative."
      },
      {
       "w": "$(-4)^3 = -64$",
       "r": "Find the number whose cube is $-64$.",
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
       "k": "Step by step, $(-4)(-4) = 16$ and $16 \\times (-4) = -64$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $\\sqrt{9 + 16} = 3 + 4 = 7$. What is wrong?",
     "opts": [
      {
       "t": "The answer should be $12$",
       "fb": "$3 \\times 4$ is not right either.",
       "ok": false,
       "y": "Multiplying $3$ by $4$ gets no closer to the value."
      },
      {
       "t": "Add inside the root first",
       "fb": "$\\sqrt{25} = 5$.",
       "ok": true
      },
      {
       "t": "Square roots cannot be taken of sums",
       "fb": "They can, after adding.",
       "ok": false,
       "y": "A sum can be rooted once it has been added."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$\\sqrt{25} = 5$, not $7$.",
       "ok": false,
       "y": "Splitting a root across a sum changes the value."
      }
     ],
     "sol": [
      {
       "p": "A root sign groups what is under it, just as a bracket does."
      },
      {
       "w": "$\\sqrt{9 + 16} = \\sqrt{25} = 5$",
       "r": "Work out the inside first."
      },
      {
       "k": "$5^2$ matches $9 + 16$, but $7^2 = 49$ does not."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Evaluate roots",
     "stem": "Evaluate.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$-\\sqrt{144}$",
       "sol": [
        {
         "p": "The minus sign sits outside the root, so find the root first and then attach the sign."
        },
        {
         "w": "$-12$",
         "r": "Keep the minus sign in front of the root.",
         "m": "A1"
        },
        {
         "k": "$12^2 = 144$, and the sign in front stays."
        }
       ],
       "ans": "$-12$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$\\sqrt[3]{125}$",
       "sol": [
        {
         "p": "Ask which number, used three times as a factor, gives $125$."
        },
        {
         "w": "$5$",
         "r": "Note that $5^3 = 125$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$a = 125$, $n = 3$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "k": "$5 \\times 5 = 25$ and $25 \\times 5 = 125$."
        }
       ],
       "ans": "$5$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$\\sqrt{\\dfrac{25}{81}}$",
       "sol": [
        {
         "p": "The top and the bottom are both perfect squares."
        },
        {
         "w": "$\\dfrac{\\sqrt{25}}{\\sqrt{81}}$",
         "r": "Take the root of the top and of the bottom.",
         "m": "M1",
         "rules": [
          [
           "Quotient of roots",
           "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
           "$n = 2$, $a = 25$, $b = 81$"
          ]
         ],
         "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
        },
        {
         "w": "$\\dfrac59$",
         "r": "Evaluate each root.",
         "m": "A1"
        },
        {
         "k": "Squaring the answer returns $\\dfrac{25}{81}$."
        }
       ],
       "ans": "$\\dfrac59$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f6-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Use roots",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A square garden has area $196$ m². Find the length of its fence.\n\n[[geo auto 130 130 | poly 0,0 5,0 5,5 0,5 | rt 0,0 0,5 5,0 | rt 5,0 0,0 5,5 | rt 5,5 5,0 0,5 | rt 0,5 5,5 0,0 | side 5,0 0,0 s | name 2.5,2.5 196 m²]]",
       "sol": [
        {
         "p": "The area gives one side, because the sides of a square are equal. The fence goes round all four."
        },
        {
         "w": "Side $= \\sqrt{196} = 14$ m",
         "r": "Take the square root of the area.",
         "m": "M1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$a = 196$, $n = 2$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "w": "Perimeter $= 4 \\times 14 = 56$ m",
         "r": "Multiply the side by $4$.",
         "m": "A1"
        },
        {
         "k": "A side of $14$ m gives back an area of $14^2 = 196$ m²."
        }
       ],
       "ans": "$56$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $x^3 - 5 = 22$.",
       "sol": [
        {
         "p": "Undo the operations in reverse order: the subtraction first, then the cube."
        },
        {
         "w": "$x^3 = 27$",
         "r": "Add $5$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$x = \\sqrt[3]{27}$",
         "r": "Take the cube root of both sides.",
         "m": "M1",
         "rules": [
          [
           "Solving with odd powers",
           "if $x^n = k$ and $n$ is odd, then $x = \\sqrt[n]{k}$",
           "$n = 3$, $k = 27$"
          ]
         ],
         "y": "An odd power keeps the sign and always increases, so it reaches each value exactly once."
        },
        {
         "w": "$x = 3$",
         "r": "A cube root has one real value.",
         "m": "A1"
        },
        {
         "k": "Cubing $3$ gives $27$, and taking away $5$ leaves $22$."
        }
       ],
       "ans": "$x = 3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "f6-p1-m4",
     "type": "mcq",
     "kind": "Simplify",
     "stem": "What is $\\sqrt{150}$ in simplest form?",
     "opts": [
      {
       "t": "$75$",
       "fb": "A square root is not half.",
       "ok": false
      },
      {
       "t": "$5\\sqrt6$",
       "fb": "$150 = 25 \\times 6$.",
       "ok": true
      },
      {
       "t": "$25\\sqrt6$",
       "fb": "Take the root of $25$.",
       "ok": false
      },
      {
       "t": "$6\\sqrt5$",
       "fb": "$36 \\times 5$ is $180$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt{150} = \\sqrt{25} \\cdot \\sqrt6 = 5\\sqrt6$",
       "r": "Use the largest square factor."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Simplify radicals",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Simplify $\\sqrt{\\dfrac{11}{49}}$ and $\\sqrt{45x^2}$ for $x \\ge 0$.",
       "sol": [
        {
         "w": "$\\dfrac{\\sqrt{11}}{7}$",
         "r": "Take the root of top and bottom.",
         "m": "A1"
        },
        {
         "w": "$3x\\sqrt5$",
         "r": "Split $45x^2$ as $9x^2 \\cdot 5$.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{\\sqrt{11}}{7}$, $3x\\sqrt5$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Simplify $\\dfrac{-12 - \\sqrt{72}}{6}$.",
       "sol": [
        {
         "w": "$\\sqrt{72} = 6\\sqrt2$",
         "r": "Pull out the square factor $36$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{-12 - 6\\sqrt2}{6}$",
         "r": "Substitute the simpler radical.",
         "m": "M1"
        },
        {
         "w": "$-2 - \\sqrt2$",
         "r": "Divide both terms by $6$.",
         "m": "A1"
        }
       ],
       "ans": "$-2 - \\sqrt2$"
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
   "title": "Properties of exponents",
   "skills": "Properties of exponents",
   "topic": "Exponents and radicals",
   "uses": [],
   "goal": "Multiply, divide and raise powers, including zero and negative exponents.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f6-p2-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does $5^4$ mean?",
     "opts": [
      {
       "t": "$5 \\times 4$",
       "fb": "This is multiplication, not a power.",
       "ok": false,
       "y": "Multiplied the base by the exponent."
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
       "t": "$4 \\times 4 \\times 4 \\times 4 \\times 4$",
       "fb": "The base is $5$.",
       "ok": false,
       "y": "Swapped the base and the exponent."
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
     "id": "f6-p2-m2",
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
     "id": "f6-p2-m3",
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
       "t": "$x^{12}$",
       "fb": "Multiply the exponents.",
       "ok": true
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
     "id": "f6-p2-f1",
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
     "id": "f6-p2-f2",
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
     "id": "f6-p2-m4",
     "type": "mcq",
     "kind": "Negative exponents",
     "stem": "Which equals $(5k)^{-2}$ with a positive exponent?",
     "opts": [
      {
       "t": "$\\dfrac{5}{k^2}$",
       "fb": "The $5$ is inside the bracket too.",
       "ok": false
      },
      {
       "t": "$\\dfrac{1}{25k^2}$",
       "fb": "The whole bracket goes to the denominator and is squared.",
       "ok": true
      },
      {
       "t": "$\\dfrac{1}{5k^2}$",
       "fb": "Square the $5$ as well.",
       "ok": false
      },
      {
       "t": "$-25k^2$",
       "fb": "A negative exponent does not make a negative number.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(5k)^{-2} = \\dfrac{1}{(5k)^2} = \\dfrac{1}{25k^2}$",
       "r": "Turn the negative exponent into a reciprocal."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p2-f3",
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
         "w": "$\\dfrac{(2a^3)^4}{b^4}$",
         "r": "Raise top and bottom to the power $4$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{16a^{12}}{b^4}$",
         "r": "Raise each factor on top.",
         "m": "A1"
        },
        {
         "w": "Valid for $b \\ne 0$",
         "r": "The denominator cannot be zero.",
         "m": "R1"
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
         "w": "$2 x^{5-2} y^{2-6}$",
         "r": "Divide the numbers and subtract the exponents.",
         "m": "M1"
        },
        {
         "w": "$2x^3 y^{-4}$",
         "r": "Work out the exponents.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{2x^3}{y^4}$",
         "r": "Move the negative exponent down.",
         "m": "A1"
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
   "n": 3,
   "title": "Quotients, zero and negative exponents",
   "skills": "Properties of exponents",
   "topic": "Exponents and radicals",
   "uses": [
    2
   ],
   "goal": "Divide powers and give meaning to zero and negative exponents.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f6-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is $8^0$?",
     "opts": [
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
      },
      {
       "t": "undefined",
       "fb": "It is defined for a non-zero base.",
       "ok": false,
       "y": "It is defined for every base except $0$."
      },
      {
       "t": "$8$",
       "fb": "That is $8^1$.",
       "ok": false,
       "y": "That is the first power."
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
     "id": "f6-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equals $4^{-2}$?",
     "opts": [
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
      },
      {
       "t": "$\\dfrac{1}{16}$",
       "fb": "$4^{-2} = \\dfrac{1}{4^2}$.",
       "ok": true
      },
      {
       "t": "$16$",
       "fb": "That is $4^2$.",
       "ok": false,
       "y": "Ignored the minus sign in the exponent."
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
     "id": "f6-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $\\dfrac{x^8}{x^2} = x^4$. What is wrong?",
     "opts": [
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
      },
      {
       "t": "The exponents should be subtracted",
       "fb": "$x^{8-2} = x^6$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "$8 \\div 2$ is not the rule.",
       "ok": false,
       "y": "Dividing $8$ by $2$ is not how exponents combine."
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
     "id": "f6-p3-f1",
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
     "id": "f6-p3-f2",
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
     "id": "f6-p3-f3",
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
         "w": "$5^{-2 + 0 + 4} = 5^2$",
         "r": "Add the exponents.",
         "m": "M1"
        },
        {
         "w": "$25$",
         "r": "Work out the square.",
         "m": "A1"
        },
        {
         "w": "$5^0 = 1$ does not change the value",
         "r": "State the zero exponent rule.",
         "m": "R1"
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
         "w": "$3^{n - 4} = 3^{-2}$",
         "r": "Write both sides as powers of $3$.",
         "m": "M1"
        },
        {
         "w": "$n = 2$",
         "r": "Match the exponents.",
         "m": "A1"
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
   "n": 4,
   "title": "Radicals and rational exponents",
   "skills": "Radicals and rational exponents",
   "topic": "Exponents and radicals",
   "uses": [
    3
   ],
   "goal": "Write roots as fraction exponents and evaluate them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f6-p4-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$a^{1/n}$ means",
     "opts": [
      {
       "t": "$a$ divided by $n$",
       "fb": "An exponent is not a division.",
       "ok": false
      },
      {
       "t": "$a$ to the power $n$",
       "fb": "That is $a^n$.",
       "ok": false
      },
      {
       "t": "$\\dfrac{1}{a^n}$",
       "fb": "That is $a^{-n}$.",
       "ok": false
      },
      {
       "t": "the $n$th root of $a$",
       "fb": "Since $(a^{1/n})^n = a$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$(a^{1/n})^n = a^1$",
       "r": "Use the power of a power rule."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p4-m2",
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
       "t": "$9$",
       "fb": "That is $81^{1/2}$.",
       "ok": false
      },
      {
       "t": "$60.75$",
       "fb": "Cube the root, do not multiply by $3$.",
       "ok": false
      },
      {
       "t": "$243$",
       "fb": "Take the fourth root first.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(\\sqrt[4]{81})^3 = 3^3 = 27$",
       "r": "Take the root, then the power."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $125^{1/3} = \\dfrac{125}{3}$. What is wrong?",
     "opts": [
      {
       "t": "It means $3 \\times 125$",
       "fb": "Exponents do not multiply that way.",
       "ok": false
      },
      {
       "t": "It means $125 - 3$",
       "fb": "Exponents do not subtract.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "Check: $\\left(\\tfrac{125}{3}\\right)^3 \\ne 125$.",
       "ok": false
      },
      {
       "t": "The exponent $\\tfrac13$ means the cube root, so it is $5$",
       "fb": "$5^3 = 125$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt[3]{125} = 5$",
       "r": "Read the fraction as a root."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p4-f1",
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
         "w": "$12$",
         "r": "Square root of $144$.",
         "m": "A1"
        },
        {
         "w": "$6$",
         "r": "Fourth root of $1296$.",
         "m": "A1"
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
         "w": "$x^{1/3}$",
         "r": "The index becomes the denominator.",
         "m": "A1"
        }
       ],
       "ans": "$x^{1/3}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f6-p4-f2",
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
         "w": "$(\\sqrt4)^5 = 2^5$",
         "r": "Take the square root first.",
         "m": "M1"
        },
        {
         "w": "$32$",
         "r": "Work out the power.",
         "m": "A1"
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
         "w": "$\\left(\\dfrac{27}{8}\\right)^{2/3}$",
         "r": "A negative exponent takes the reciprocal.",
         "m": "M1"
        },
        {
         "w": "$\\left(\\dfrac{3}{2}\\right)^2$",
         "r": "Take the cube root of top and bottom.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac94$",
         "r": "Square the result.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac94$"
      }
     ],
     "marks": 5
    },
    {
     "id": "f6-p4-f3",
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
         "w": "$\\dfrac{294}{6} = 49$",
         "r": "Substitute and divide.",
         "m": "M1"
        },
        {
         "w": "$s = 49^{1/2}$",
         "r": "Write it as a root.",
         "m": "M1"
        },
        {
         "w": "$s = 7$ cm",
         "r": "Since $7^2 = 49$.",
         "m": "A1"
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
         "w": "$x^{1/2 + 3/2}$",
         "r": "Add the exponents.",
         "m": "M1"
        },
        {
         "w": "$x^2$",
         "r": "Work out the sum.",
         "m": "A1"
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
   "n": 5,
   "title": "Exponential functions",
   "skills": "Exponential functions",
   "topic": "Exponential functions",
   "uses": [
    4,
    "f5.4"
   ],
   "goal": "In $y = ab^x$ the output is multiplied by the same factor at every step.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f6-p5-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "In $y = a b^x$, the number $a$ is",
     "opts": [
      {
       "t": "the slope",
       "fb": "Exponential graphs are curves.",
       "ok": false
      },
      {
       "t": "the $x$-intercept",
       "fb": "The graph never reaches $y = 0$.",
       "ok": false
      },
      {
       "t": "the value when $x = 0$",
       "fb": "Since $b^0 = 1$.",
       "ok": true
      },
      {
       "t": "the growth factor",
       "fb": "That is $b$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 4 -1 13 | fn 3*1.5^x | pt 0,3 se (0, 3)]]",
       "c": "An example with a = 3: the graph crosses the y-axis at 3."
      },
      {
       "w": "$y(0) = a b^0 = a$",
       "r": "Put $x = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which table is exponential?",
     "opts": [
      {
       "t": "$5, 5, 5, 5$",
       "fb": "This is constant.",
       "ok": false
      },
      {
       "t": "$3, 6, 12, 24$",
       "fb": "Each term is twice the one before.",
       "ok": true
      },
      {
       "t": "$3, 6, 9, 12$",
       "fb": "The differences are constant, so it is linear.",
       "ok": false
      },
      {
       "t": "$1, 4, 9, 16$",
       "fb": "These are squares.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 5 0 26 | dots 1,3 2,6 3,12 4,24 | fd 1.5*2^x]]",
       "c": "Each value is twice the one before."
      },
      {
       "w": "Ratios $2, 2, 2$",
       "r": "Compare consecutive terms by dividing."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $2 \\cdot 3^x$ equals $6^x$. What is wrong?",
     "opts": [
      {
       "t": "They are equal when $x$ is positive",
       "fb": "At $x = 2$ they differ.",
       "ok": false
      },
      {
       "t": "It should be $5^x$",
       "fb": "Adding the bases is not a rule.",
       "ok": false
      },
      {
       "t": "The power applies to $3$ only, not to $2$",
       "fb": "At $x = 2$: $2 \\cdot 9 = 18$ but $6^2 = 36$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "The order of operations does the power first.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 3 -1 20 | fn 2*3^x | fd 6^x | pt 1,6 e (1, 6)]]",
       "c": "The two graphs meet only at x = 1. The solid curve is 2 · 3ˣ."
      },
      {
       "w": "$2 \\cdot 3^2 = 18 \\ne 36$",
       "r": "Test a value."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Evaluate",
     "stem": "Let $f(x) = 3 \\cdot 2^x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(0)$ and $f(4)$.",
       "sol": [
        {
         "w": "$f(0) = 3$",
         "r": "Since $2^0 = 1$.",
         "m": "A1"
        },
        {
         "w": "$f(4) = 3 \\cdot 16 = 48$",
         "r": "Work out the power first.",
         "m": "A1"
        }
       ],
       "ans": "$3$ and $48$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $f(-1)$.",
       "sol": [
        {
         "w": "$3 \\cdot \\dfrac12 = \\dfrac32$",
         "r": "Use the negative exponent rule.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 5 -4 52 | fn 3*2^x | pt -1,1.5 nw (−1, 1.5) | pt 0,3 e (0, 3) | pt 4,48 w (4, 48)]]",
         "c": ""
        }
       ],
       "ans": "$\\dfrac32$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f6-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Write the rule",
     "stem": "An exponential function has the table below.\n\n| $x$ ¦ 0 ¦ 1 ¦ 2 ¦ 3\n| $y$ ¦ 80 ¦ 40 ¦ 20 ¦ 10",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the rule and find $y$ at $x = 5$.",
       "sol": [
        {
         "w": "$a = 80$ and $b = \\dfrac{40}{80} = \\dfrac12$",
         "r": "Read the start and the ratio.",
         "m": "M1"
        },
        {
         "w": "$y = 80 \\left(\\dfrac12\\right)^x$",
         "r": "Write the function.",
         "m": "A1"
        },
        {
         "w": "$y = 2.5$",
         "r": "Put $x = 5$ into the rule.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 6 0 90 | fd 80*0.5^x | dots 0,80 1,40 2,20 3,10 | pt 5,2.5 ne (5, 2.5)]]",
         "c": ""
        }
       ],
       "ans": "$y = 80(\\tfrac12)^x$, $2.5$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f6-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From two points",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "An exponential function $y = ab^x$ with $b > 0$ passes through $(1, 12)$ and $(3, 108)$. Find $a$ and $b$.",
       "sol": [
        {
         "w": "$ab = 12$ and $ab^3 = 108$",
         "r": "Substitute both points.",
         "m": "M1"
        },
        {
         "w": "$b^2 = 9$, so $b = 3$",
         "r": "Divide the equations.",
         "m": "A1"
        },
        {
         "w": "$a = 4$",
         "r": "Put $b = 3$ into $ab = 12$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 4 0 120 | fn 4*3^x | pt 1,12 nw (1, 12) | pt 3,108 w (3, 108)]]",
         "c": ""
        }
       ],
       "ans": "$a = 4$, $b = 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which is larger at $x = 10$: $4 \\cdot 3^x$ or $1000x$?",
       "sol": [
        {
         "w": "$4 \\cdot 3^{10} = 236196$ and $1000(10) = 10000$",
         "r": "Work out both.",
         "m": "M1"
        },
        {
         "w": "$4 \\cdot 3^x$",
         "r": "Compare the values.",
         "m": "A1"
        }
       ],
       "ans": "The exponential"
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
   "skills": "Exponential growth",
   "topic": "Exponential functions",
   "uses": [
    5
   ],
   "goal": "Model quantities that rise by the same percentage each step.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f6-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A quantity grows by $6\\%$ each year. The growth factor is",
     "opts": [
      {
       "t": "$1.06$",
       "fb": "Keep $100\\%$ and add $6\\%$.",
       "ok": true
      },
      {
       "t": "$6$",
       "fb": "That would multiply by six.",
       "ok": false
      },
      {
       "t": "$1.6$",
       "fb": "$6\\%$ is $0.06$.",
       "ok": false
      },
      {
       "t": "$0.06$",
       "fb": "That is only the increase.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$b = 1 + r = 1.06$",
       "r": "Add the rate to $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p6-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To model $500$ baht earning $4\\%$ interest each year, first write",
     "opts": [
      {
       "t": "$y = 500(0.04)^t$",
       "fb": "That keeps only the interest.",
       "ok": false
      },
      {
       "t": "$y = 500 + 4t$",
       "fb": "That adds a fixed amount.",
       "ok": false
      },
      {
       "t": "$y = 500(1.04)^t$",
       "fb": "Start times growth factor to the power of time.",
       "ok": true
      },
      {
       "t": "$y = 500(4)^t$",
       "fb": "$4\\%$ is $0.04$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$y = a(1 + r)^t$",
       "r": "Use the growth model."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says a $10\\%$ rise for two years is a $20\\%$ rise. What is true?",
     "opts": [
      {
       "t": "It is $100\\%$",
       "fb": "$1.1^2$ is $1.21$.",
       "ok": false
      },
      {
       "t": "It is $11\\%$",
       "fb": "Both rises count.",
       "ok": false
      },
      {
       "t": "It is exactly $20\\%$",
       "fb": "The second $10\\%$ is of a bigger number.",
       "ok": false
      },
      {
       "t": "It is $21\\%$, since $1.1^2 = 1.21$",
       "fb": "The second rise acts on the larger amount.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$1.1 \\times 1.1 = 1.21$",
       "r": "Multiply the factors."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p6-f1",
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
         "w": "$120$ members",
         "r": "The start is the value at $t = 0$.",
         "m": "A1"
        },
        {
         "w": "$25\\%$",
         "r": "Subtract $1$ from the factor.",
         "m": "A1"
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
         "w": "$120(1.25)^2 = 187.5$, about $188$",
         "r": "Put $t = 2$ into the model.",
         "m": "A1"
        }
       ],
       "ans": "About $188$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f6-p6-f2",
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
         "w": "$A = 8000(1.05)^t$",
         "r": "Use start times growth factor.",
         "m": "M1"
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
         "f": "[[plot 0 6 0 12000 | fn 8000*1.05^x | pt 0,8000 se (0, 8000) | pt 3,9261 se (3, 9261) | xl years | yl amount (baht)]]",
         "c": ""
        }
       ],
       "ans": "$9261$ baht"
      }
     ],
     "marks": 3
    },
    {
     "id": "f6-p6-f3",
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
         "w": "$N = 50 \\cdot 2^{t/3}$",
         "r": "The exponent counts the doubling periods.",
         "m": "A1"
        },
        {
         "w": "Check: $t = 3$ gives $100$",
         "r": "Test one period.",
         "m": "A1"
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
         "w": "$2^{t/3} = 32 = 2^5$",
         "r": "Divide by $50$ and write as a power of $2$.",
         "m": "M1"
        },
        {
         "w": "$t = 15$ hours",
         "r": "Match the exponents.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 18 0 2000 | fn 50*2^(x/3) | dots 0,50 3,100 6,200 9,400 12,800 | pt 15,1600 w (15, 1600) | xl hours | yl cells]]",
         "c": ""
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
   "n": 7,
   "title": "Exponential decay",
   "skills": "Exponential decay",
   "topic": "Exponential functions",
   "uses": [
    6
   ],
   "goal": "Model quantities that fall by the same percentage each step.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f6-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A car loses $15\\%$ of its value each year. The decay factor is",
     "opts": [
      {
       "t": "$0.15$",
       "fb": "That is the part lost.",
       "ok": false
      },
      {
       "t": "$-0.15$",
       "fb": "A factor is positive.",
       "ok": false
      },
      {
       "t": "$0.85$",
       "fb": "$100\\% - 15\\% = 85\\%$ remains.",
       "ok": true
      },
      {
       "t": "$1.15$",
       "fb": "That is growth.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$b = 1 - r = 0.85$",
       "r": "Subtract the rate from $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p7-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$y = a b^t$ with $a > 0$ shows decay when",
     "opts": [
      {
       "t": "$b < 0$",
       "fb": "The base of an exponential function is positive.",
       "ok": false
      },
      {
       "t": "$a < 1$",
       "fb": "The start value does not decide growth or decay.",
       "ok": false
      },
      {
       "t": "$b > 1$",
       "fb": "That is growth.",
       "ok": false
      },
      {
       "t": "$0 < b < 1$",
       "fb": "Each step keeps only a part.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 6 0 10 | fn 8*0.6^x | fd 2*1.3^x]]",
       "c": "The solid curve has b = 0.6 and falls. The dashed curve has b = 1.3 and rises."
      },
      {
       "w": "Multiplying by a number below $1$ shrinks",
       "r": "Look at the base."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The value $y = 900(0.5)^t$ halves each year. Will it ever be $0$?",
     "opts": [
      {
       "t": "No, it gets closer to $0$ but stays positive",
       "fb": "Half of a positive number is positive.",
       "ok": true
      },
      {
       "t": "Yes, after $2$ years",
       "fb": "After $2$ years it is $225$.",
       "ok": false
      },
      {
       "t": "Yes, after $900$ years",
       "fb": "It is still positive then.",
       "ok": false
      },
      {
       "t": "Yes, when $t = 0$",
       "fb": "At $t = 0$ it is $900$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 8 0 1000 | fn 900*0.5^x | dots 0,900 1,450 2,225 3,112.5 4,56.25]]",
       "c": "The curve gets closer to the horizontal axis but never touches it."
      },
      {
       "w": "$900(0.5)^t > 0$",
       "r": "Each step keeps half."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p7-f1",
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
         "w": "$24000$ baht",
         "r": "Read the value at $t = 0$.",
         "m": "A1"
        },
        {
         "w": "$20\\%$",
         "r": "Subtract the factor from $1$.",
         "m": "A1"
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
         "w": "$24000(0.8)^2 = 15360$",
         "r": "Put $t = 2$ into the model.",
         "m": "A1"
        }
       ],
       "ans": "$15360$ baht"
      }
     ],
     "marks": 3
    },
    {
     "id": "f6-p7-f2",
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
         "w": "$m = 200(0.7)^t$",
         "r": "$70\\%$ remains each hour.",
         "m": "M1"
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
         "f": "[[plot 0 8 0 220 | fn 200*0.7^x | pt 0,200 ne (0, 200) | pt 3,68.6 ne (3, 68.6) | xl hours | yl amount (mg)]]",
         "c": ""
        }
       ],
       "ans": "$68.6$ mg"
      }
     ],
     "marks": 3
    },
    {
     "id": "f6-p7-f3",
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
         "w": "$m = 96 \\left(\\dfrac12\\right)^{d/5}$",
         "r": "The exponent counts the half-lives.",
         "m": "A1"
        },
        {
         "w": "Check: $d = 5$ gives $48$ g",
         "r": "Test one half-life.",
         "m": "A1"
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
         "w": "$\\left(\\dfrac12\\right)^{d/5} = \\dfrac{1}{16}$",
         "r": "Divide by $96$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{d}{5} = 4$",
         "r": "Write $\\tfrac{1}{16}$ as $\\left(\\tfrac12\\right)^4$.",
         "m": "M1"
        },
        {
         "w": "$d = 20$ days",
         "r": "Multiply by $5$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 25 0 100 | fn 96*0.5^(x/5) | dots 0,96 5,48 10,24 15,12 | pt 20,6 ne (20, 6) | xl days | yl mass (g)]]",
         "c": ""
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
   "n": 8,
   "title": "Geometric sequences",
   "skills": "Geometric sequences",
   "topic": "Sequences",
   "uses": [
    5,
    "f5.6"
   ],
   "goal": "A sequence with a common ratio behaves like an exponential function of the term number.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f6-p8-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A sequence is geometric when",
     "opts": [
      {
       "t": "the terms increase",
       "fb": "They may decrease or change sign.",
       "ok": false
      },
      {
       "t": "every term is a square",
       "fb": "That is a different pattern.",
       "ok": false
      },
      {
       "t": "each term differs by the same amount",
       "fb": "That is arithmetic.",
       "ok": false
      },
      {
       "t": "each term is the previous one times the same number",
       "fb": "That number is the common ratio.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{a_n}{a_{n-1}} = r$",
       "r": "Recall the definition."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the common ratio of $81, -27, 9, -3$?",
     "opts": [
      {
       "t": "$-\\dfrac13$",
       "fb": "$-27 \\div 81 = -\\tfrac13$.",
       "ok": true
      },
      {
       "t": "$-3$",
       "fb": "Divide a term by the one before it.",
       "ok": false
      },
      {
       "t": "$-54$",
       "fb": "That is a difference.",
       "ok": false
      },
      {
       "t": "$\\dfrac13$",
       "fb": "The signs alternate, so the ratio is negative.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$r = \\dfrac{-27}{81} = -\\dfrac13$",
       "r": "Divide consecutive terms."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For $3, 6, 12, \\ldots$ a student writes $a_n = 3 \\cdot 2^n$. What is wrong?",
     "opts": [
      {
       "t": "It should be $3 + 2n$",
       "fb": "That is arithmetic.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "Test $n = 1$.",
       "ok": false
      },
      {
       "t": "Then $a_1 = 6$; it should be $a_n = 3 \\cdot 2^{n-1}$",
       "fb": "The first term has no multiplications by $2$.",
       "ok": true
      },
      {
       "t": "The ratio is $3$",
       "fb": "The ratio is $2$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$a_n = a_1 r^{n-1}$",
       "r": "Use the general term."
      }
     ],
     "marks": 1
    },
    {
     "id": "f6-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Next terms",
     "stem": "The sequence is $4, 12, 36, \\ldots$",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the common ratio.",
       "sol": [
        {
         "w": "$r = 3$",
         "r": "Divide consecutive terms.",
         "m": "A1"
        }
       ],
       "ans": "$3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the next two terms.",
       "sol": [
        {
         "w": "$108$",
         "r": "Multiply $36$ by $3$.",
         "m": "A1"
        },
        {
         "w": "$324$",
         "r": "Multiply again.",
         "m": "A1"
        }
       ],
       "ans": "$108, 324$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f6-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "The nth term",
     "stem": "The sequence is $160, 80, 40, \\ldots$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $a_n$ and find $a_7$.",
       "sol": [
        {
         "w": "$r = \\dfrac12$",
         "r": "Divide consecutive terms.",
         "m": "A1"
        },
        {
         "w": "$a_n = 160 \\left(\\dfrac12\\right)^{n-1}$",
         "r": "Use $a_1 r^{n-1}$.",
         "m": "M1"
        },
        {
         "w": "$a_7 = 2.5$",
         "r": "Put $n = 7$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 8 0 170 | dots 1,160 2,80 3,40 4,20 5,10 6,5 7,2.5 | xl n | yl term]]",
         "c": "Each term is half of the one before."
        }
       ],
       "ans": "$a_n = 160(\\tfrac12)^{n-1}$, $2.5$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f6-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the ratio",
     "stem": "A geometric sequence with positive terms has $a_2 = 10$ and $a_4 = 90$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $r$ and $a_1$.",
       "sol": [
        {
         "w": "$r^2 = \\dfrac{90}{10} = 9$",
         "r": "Two steps separate the terms.",
         "m": "M1"
        },
        {
         "w": "$r = 3$",
         "r": "Take the positive root.",
         "m": "A1"
        },
        {
         "w": "$a_1 = \\dfrac{10}{3}$",
         "r": "Step back once.",
         "m": "A1"
        }
       ],
       "ans": "$r = 3$, $a_1 = \\tfrac{10}{3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which is the first term above $500$?",
       "sol": [
        {
         "w": "$a_5 = 270$ and $a_6 = 810$",
         "r": "Continue the sequence.",
         "m": "M1"
        },
        {
         "w": "The $6$th term",
         "r": "First value above $500$.",
         "m": "A1"
        }
       ],
       "ans": "$a_6 = 810$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "f6-a-s-m1",
   "type": "mcq",
   "kind": "Simplify a radical",
   "stem": "What is $\\sqrt{72}$ in simplest form?",
   "opts": [
    {
     "t": "$6\\sqrt2$",
     "fb": "$72 = 36 \\times 2$.",
     "ok": true
    },
    {
     "t": "$8\\sqrt{3}$",
     "fb": "$(8\\sqrt3)^2 = 192$.",
     "ok": false
    },
    {
     "t": "$36\\sqrt2$",
     "fb": "Take the square root of $36$.",
     "ok": false
    },
    {
     "t": "$2\\sqrt{18}$",
     "fb": "$18$ still has a square factor.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt2$",
     "r": "Take out the largest square factor."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f6-a-s-m2",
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
     "t": "$10x^{12}$",
     "fb": "The exponents are added, not multiplied.",
     "ok": false,
     "y": "Multiplied the exponents, which is for a power of a power."
    },
    {
     "t": "$10x^7$",
     "fb": "Multiply the numbers and add the exponents.",
     "ok": true
    },
    {
     "t": "$7x^7$",
     "fb": "The numbers are multiplied.",
     "ok": false,
     "y": "Added the coefficients when they are multiplied."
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
    2
   ],
   "calc": false
  },
  {
   "id": "f6-a-s-m3",
   "type": "mcq",
   "kind": "Negative exponent",
   "stem": "What is $4^{-3}$?",
   "opts": [
    {
     "t": "$\\dfrac1{12}$",
     "fb": "$4^3 = 64$.",
     "ok": false,
     "y": "Took the reciprocal of $3 \\times 4$."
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
     "t": "$-12$",
     "fb": "A power is not multiplication by the exponent.",
     "ok": false,
     "y": "Multiplied the base by the exponent."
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
    3
   ],
   "calc": false
  },
  {
   "id": "f6-a-s-m4",
   "type": "mcq",
   "kind": "Rational exponent",
   "stem": "What is $27^{2/3}$?",
   "opts": [
    {
     "t": "$3$",
     "fb": "Square the cube root.",
     "ok": false
    },
    {
     "t": "$243$",
     "fb": "The $3$ in the denominator is a root.",
     "ok": false
    },
    {
     "t": "$18$",
     "fb": "That is $27 \\times \\dfrac23$.",
     "ok": false
    },
    {
     "t": "$9$",
     "fb": "$(\\sqrt[3]{27})^2 = 3^2$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$27^{2/3} = (\\sqrt[3]{27})^2 = 9$",
     "r": "Root first, then power."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f6-a-s-m5",
   "type": "mcq",
   "kind": "Which is exponential",
   "stem": "Which function is exponential?",
   "opts": [
    {
     "t": "$y = 3 \\cdot 2^x$",
     "fb": "The variable is in the exponent.",
     "ok": true
    },
    {
     "t": "$y = 3x^2$",
     "fb": "This is quadratic.",
     "ok": false
    },
    {
     "t": "$y = 3x + 2$",
     "fb": "This is linear.",
     "ok": false
    },
    {
     "t": "$y = \\dfrac3x$",
     "fb": "This is inverse variation.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "The variable is the exponent in $y = a b^x$",
     "r": "Compare with the form $y = ab^x$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f6-a-s-m6",
   "type": "mcq",
   "kind": "Growth factor",
   "stem": "A population grows by $7\\%$ each year. The growth factor is",
   "opts": [
    {
     "t": "$0.07$",
     "fb": "That is only the increase.",
     "ok": false
    },
    {
     "t": "$1.07$",
     "fb": "$100\\% + 7\\% = 107\\%$.",
     "ok": true
    },
    {
     "t": "$7$",
     "fb": "That is a factor of seven.",
     "ok": false
    },
    {
     "t": "$1.7$",
     "fb": "$7\\%$ is $0.07$, not $0.7$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$1 + 0.07 = 1.07$",
     "r": "Add the rate to $1$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f6-a-s-m7",
   "type": "mcq",
   "kind": "Decay or growth",
   "stem": "Which shows exponential decay?",
   "opts": [
    {
     "t": "$y = 8^t$",
     "fb": "The base is greater than $1$.",
     "ok": false
    },
    {
     "t": "$y = 0.8(1.5)^t$",
     "fb": "The base is greater than $1$.",
     "ok": false
    },
    {
     "t": "$y = 200 - 0.8t$",
     "fb": "This is linear.",
     "ok": false
    },
    {
     "t": "$y = 200(0.8)^t$",
     "fb": "The base is between $0$ and $1$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$0 < 0.8 < 1$",
     "r": "Decay means the base is less than $1$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "f6-a-s-m8",
   "type": "mcq",
   "kind": "Ratio",
   "stem": "What is the common ratio of $80, 40, 20, 10, \\ldots$?",
   "opts": [
    {
     "t": "$-40$",
     "fb": "That is a difference, not a ratio.",
     "ok": false
    },
    {
     "t": "$40$",
     "fb": "A ratio is a multiplier.",
     "ok": false
    },
    {
     "t": "$2$",
     "fb": "The terms get smaller.",
     "ok": false
    },
    {
     "t": "$\\dfrac12$",
     "fb": "Each term is half the one before.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$\\dfrac{40}{80} = \\dfrac12$",
     "r": "Divide a term by the one before it."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "f6-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Radicals",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Simplify $\\sqrt{50} + \\sqrt{8}$.",
     "sol": [
      {
       "w": "$5\\sqrt2 + 2\\sqrt2$",
       "r": "Simplify each radical by taking out square factors.",
       "m": "M1"
      },
      {
       "w": "$7\\sqrt2$",
       "r": "Add like radicals.",
       "m": "A1"
      }
     ],
     "ans": "$7\\sqrt2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Simplify $\\dfrac{\\sqrt{98}}{\\sqrt{2}}$.",
     "sol": [
      {
       "w": "$\\sqrt{\\dfrac{98}{2}} = \\sqrt{49}$",
       "r": "Use the quotient property.",
       "m": "M1"
      },
      {
       "w": "$7$",
       "r": "Take the square root.",
       "m": "A1"
      }
     ],
     "ans": "$7$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f6-a-s-f2",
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
       "w": "$2^4 (x^3)^4 y^4$",
       "r": "Raise each factor to the power.",
       "m": "M1"
      },
      {
       "w": "$16x^{12}y^4$",
       "r": "Multiply the exponents.",
       "m": "A1"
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
       "w": "$5^{3+k} = 5^8$",
       "r": "Add exponents on the left, multiply on the right.",
       "m": "M1"
      },
      {
       "w": "$k = 5$",
       "r": "Match the exponents.",
       "m": "A1"
      }
     ],
     "ans": "$k = 5$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f6-a-s-f3",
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
       "w": "$3 \\cdot a^{2-(-4)} \\cdot b^{-3-2}$",
       "r": "Divide the numbers and subtract the exponents.",
       "m": "M1"
      },
      {
       "w": "$3a^6 b^{-5}$",
       "r": "Work out the exponents.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{3a^6}{b^5}$",
       "r": "Move the negative power to the bottom.",
       "m": "A1"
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
       "w": "$10^{-5}$",
       "r": "$100\\,000 = 10^5$.",
       "m": "A1"
      }
     ],
     "ans": "$10^{-5}$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f6-a-s-f4",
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
       "w": "The index $4$ is the bottom and the power $3$ is the top",
       "r": "Use $\\sqrt[n]{a^m} = a^{m/n}$.",
       "m": "M1"
      },
      {
       "w": "$x^{3/4}$",
       "r": "Write it.",
       "m": "A1"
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
       "w": "$(\\sqrt[5]{32})^3 = 2^3$",
       "r": "Take the fifth root, then cube.",
       "m": "M1"
      },
      {
       "w": "$8$",
       "r": "Work out the power.",
       "m": "A1"
      }
     ],
     "ans": "$8$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f6-a-s-f5",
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
       "w": "$a = 4$ and $b = \\dfrac{12}{4} = 3$",
       "r": "The start value is $f(0)$ and $b$ is the multiplier.",
       "m": "M1"
      },
      {
       "w": "$f(x) = 4 \\cdot 3^x$",
       "r": "Put them in $y = ab^x$.",
       "m": "A1"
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
       "w": "$4 \\cdot 3^3$",
       "r": "Substitute $x = 3$.",
       "m": "M1"
      },
      {
       "w": "$108$",
       "r": "Work out the power first.",
       "m": "A1"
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
   "id": "f6-a-s-f6",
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
       "w": "The multiplier is $1.04$",
       "r": "Add $4\\%$ to $1$.",
       "m": "M1"
      },
      {
       "w": "$V = 8000 (1.04)^t$",
       "r": "Use $y = a(1+r)^t$.",
       "m": "A1"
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
       "w": "$V = 8000 (1.04)^3$",
       "r": "Substitute $t = 3$.",
       "m": "M1"
      },
      {
       "w": "$V \\approx 8999$ baht",
       "r": "Work out the value.",
       "m": "A1"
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
   "id": "f6-a-s-f7",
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
       "w": "$1 - 0.15 = 0.85$",
       "r": "Subtract the rate from $1$.",
       "m": "M1"
      },
      {
       "w": "$V = 24000 (0.85)^t$",
       "r": "Use $y = a(1-r)^t$.",
       "m": "A1"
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
       "w": "$24000 \\times 0.85^2$",
       "r": "Substitute $t = 2$.",
       "m": "M1"
      },
      {
       "w": "$17\\,340$ baht",
       "r": "Work out the value.",
       "m": "A1"
      }
     ],
     "ans": "$17\\,340$ baht"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "f6-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A geometric sequence",
   "stem": "A geometric sequence starts $3, 6, 12, 24, \\ldots$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a rule for the $n$th term.",
     "sol": [
      {
       "w": "$a_1 = 3$ and $r = 2$",
       "r": "Read the first term and the ratio.",
       "m": "M1"
      },
      {
       "w": "$a_n = 3 \\cdot 2^{n-1}$",
       "r": "Use $a_n = a_1 r^{n-1}$.",
       "m": "A1"
      }
     ],
     "ans": "$a_n = 3 \\cdot 2^{n-1}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which term equals $192$?",
     "sol": [
      {
       "w": "$3 \\cdot 2^{n-1} = 192$, so $2^{n-1} = 64$",
       "r": "Set the rule equal to $192$ and divide by $3$.",
       "m": "M1"
      },
      {
       "w": "$n = 7$",
       "r": "$64 = 2^6$.",
       "m": "A1"
      }
     ],
     "ans": "the $7$th term"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "f6-a-s-f9",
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
       "w": "$A = 1000 + 300m$",
       "r": "A constant amount each month.",
       "m": "A1"
      },
      {
       "w": "$B = 1000 (1.2)^m$",
       "r": "A constant percentage each month.",
       "m": "A1"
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
       "w": "$A = 1900$ and $B = 1728$",
       "r": "Substitute $m = 3$.",
       "m": "M1"
      },
      {
       "w": "A, by $172$ baht",
       "r": "Subtract.",
       "m": "A1"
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
       "w": "$A = 4000$ and $B \\approx 6192$",
       "r": "Substitute $m = 10$.",
       "m": "M1"
      },
      {
       "w": "B",
       "r": "Exponential growth eventually overtakes linear growth.",
       "m": "R1"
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
   "id": "f6-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A cube",
   "stem": "A cube has a volume of $V = 250$ cm³.\n\n[[solid box 3 3 3 | w s]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the side length $s$ as a power of $250$ and in simplest radical form.",
     "sol": [
      {
       "w": "$s = 250^{1/3}$",
       "r": "Take the cube root of the volume.",
       "m": "M1"
      },
      {
       "w": "$s = \\sqrt[3]{125 \\cdot 2} = 5\\sqrt[3]{2}$ cm",
       "r": "Take out the cube factor.",
       "m": "A1"
      }
     ],
     "ans": "$5\\sqrt[3]{2}$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area of one face, in the form $a\\sqrt[3]{4}$.",
     "sol": [
      {
       "w": "$s^2 = (5\\sqrt[3]{2})^2$",
       "r": "A face is $s$ times $s$.",
       "m": "M1"
      },
      {
       "w": "$25\\sqrt[3]{4}$ cm²",
       "r": "Square each factor.",
       "m": "A1"
      }
     ],
     "ans": "$25\\sqrt[3]{4}$"
    }
   ],
   "marks": 4,
   "pages": [
    4,
    1
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "f6-b-s-m1",
   "type": "mcq",
   "kind": "Which equals",
   "stem": "Which is equal to $3\\sqrt5$?",
   "opts": [
    {
     "t": "$\\sqrt{45}$",
     "fb": "$3\\sqrt5 = \\sqrt{9 \\cdot 5}$.",
     "ok": true
    },
    {
     "t": "$\\sqrt{35}$",
     "fb": "The numbers are not put side by side.",
     "ok": false
    },
    {
     "t": "$\\sqrt{15}$",
     "fb": "The $3$ has to be squared when it goes inside.",
     "ok": false
    },
    {
     "t": "$\\sqrt{75}$",
     "fb": "$75 = 25 \\cdot 3$, so it is $5\\sqrt3$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$3\\sqrt5 = \\sqrt{9}\\sqrt5 = \\sqrt{45}$",
     "r": "Put the number inside as its square."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f6-b-s-m2",
   "type": "mcq",
   "kind": "Missing power",
   "stem": "If $(x^4)^k = x^{20}$, then $k$ is",
   "opts": [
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
     "t": "$24$",
     "fb": "A power of a power multiplies.",
     "ok": false,
     "y": "Added where they should multiply."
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
    2
   ],
   "calc": false
  },
  {
   "id": "f6-b-s-m3",
   "type": "mcq",
   "kind": "Equal to one",
   "stem": "Which expression equals $1$?",
   "opts": [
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
    },
    {
     "t": "$(-7)^0$",
     "fb": "Any non-zero number to the power $0$ is $1$.",
     "ok": true
    },
    {
     "t": "$0 \\cdot 7$",
     "fb": "This is $0$.",
     "ok": false,
     "y": "A product with zero is zero."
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
    3
   ],
   "calc": false
  },
  {
   "id": "f6-b-s-m4",
   "type": "mcq",
   "kind": "Radical form",
   "stem": "Which is $16^{-1/2}$?",
   "opts": [
    {
     "t": "$-8$",
     "fb": "That is $16 \\times (-\\dfrac12)$.",
     "ok": false
    },
    {
     "t": "$\\dfrac14$",
     "fb": "$16^{1/2} = 4$, and the minus sign gives one over it.",
     "ok": true
    },
    {
     "t": "$-4$",
     "fb": "A negative exponent does not make it negative.",
     "ok": false
    },
    {
     "t": "$4$",
     "fb": "The minus sign has been ignored.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$16^{-1/2} = \\dfrac{1}{\\sqrt{16}} = \\dfrac14$",
     "r": "The negative sign means one over."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f6-b-s-m5",
   "type": "mcq",
   "kind": "From a table",
   "stem": "Which function matches the table?\n\n| $x$ ¦ $0$ ¦ $1$ ¦ $2$ |\n| $y$ ¦ $5$ ¦ $10$ ¦ $20$ |",
   "opts": [
    {
     "t": "$y = 5 \\cdot 2^x$",
     "fb": "It starts at $5$ and doubles.",
     "ok": true
    },
    {
     "t": "$y = 5x + 5$",
     "fb": "This gives $15$ when $x = 2$.",
     "ok": false
    },
    {
     "t": "$y = 10^x$",
     "fb": "This gives $1$ when $x = 0$.",
     "ok": false
    },
    {
     "t": "$y = 2 \\cdot 5^x$",
     "fb": "This gives $2$ when $x = 0$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$a = 5$ and $b = \\dfrac{10}{5} = 2$",
     "r": "Read the start and the multiplier."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f6-b-s-m6",
   "type": "mcq",
   "kind": "Percent growth",
   "stem": "A town's population follows $P = 4500(1.03)^t$. The yearly growth rate is",
   "opts": [
    {
     "t": "$103\\%$",
     "fb": "The $1$ is the old amount.",
     "ok": false
    },
    {
     "t": "$4500\\%$",
     "fb": "That is the starting population.",
     "ok": false
    },
    {
     "t": "$3\\%$",
     "fb": "$1.03 - 1 = 0.03$.",
     "ok": true
    },
    {
     "t": "$30\\%$",
     "fb": "$0.03$ is $3\\%$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$1.03 = 1 + 0.03$",
     "r": "The rate is the part above $1$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f6-b-s-m7",
   "type": "mcq",
   "kind": "Percent decay",
   "stem": "$y = 900(0.94)^t$ shows a yearly",
   "opts": [
    {
     "t": "decrease of $0.6\\%$",
     "fb": "$0.06$ is $6\\%$.",
     "ok": false
    },
    {
     "t": "increase of $94\\%$",
     "fb": "The base is less than $1$.",
     "ok": false
    },
    {
     "t": "decrease of $6\\%$",
     "fb": "$1 - 0.94 = 0.06$.",
     "ok": true
    },
    {
     "t": "decrease of $94\\%$",
     "fb": "$94\\%$ is what stays.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$1 - 0.94 = 0.06$",
     "r": "The rate is what is taken from $1$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "f6-b-s-m8",
   "type": "mcq",
   "kind": "Next term",
   "stem": "The next term of $2, -6, 18, -54, \\ldots$ is",
   "opts": [
    {
     "t": "$162$",
     "fb": "The ratio is $-3$.",
     "ok": true
    },
    {
     "t": "$-90$",
     "fb": "This adds the difference.",
     "ok": false
    },
    {
     "t": "$-162$",
     "fb": "A negative times a negative is positive.",
     "ok": false
    },
    {
     "t": "$108$",
     "fb": "The ratio is $-3$, not $-2$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$-54 \\times (-3) = 162$",
     "r": "Multiply by the common ratio."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "f6-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A rectangle",
   "stem": "A rectangle is $\\sqrt{27}$ cm by $\\sqrt{12}$ cm.\n\n[[geo auto 220 130 | poly 0,0 5.2,0 5.2,3.46 0,3.46 | side 5.2,0 0,0 √27 | side 0,3.46 0,0 √12]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its perimeter in simplest radical form.",
     "sol": [
      {
       "w": "$2(3\\sqrt3 + 2\\sqrt3)$",
       "r": "Simplify both radicals.",
       "m": "M1"
      },
      {
       "w": "$10\\sqrt3$ cm",
       "r": "Add like radicals and double.",
       "m": "A1"
      }
     ],
     "ans": "$10\\sqrt3$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its area.",
     "sol": [
      {
       "w": "$\\sqrt{27} \\times \\sqrt{12} = \\sqrt{324}$",
       "r": "Multiply the sides.",
       "m": "M1"
      },
      {
       "w": "$18$ cm²",
       "r": "Take the square root.",
       "m": "A1"
      }
     ],
     "ans": "$18$ cm²"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f6-b-s-f2",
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
       "w": "$(3a^2)^3$",
       "r": "Volume is side cubed.",
       "m": "M1"
      },
      {
       "w": "$27a^6$",
       "r": "Raise each factor to the power.",
       "m": "A1"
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
       "w": "$27a^6 = 27 \\times 2^6$",
       "r": "Set the volume equal.",
       "m": "M1"
      },
      {
       "w": "$a = 2$",
       "r": "Divide by $27$; both sides are sixth powers.",
       "m": "A1"
      }
     ],
     "ans": "$a = 2$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f6-b-s-f3",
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
       "w": "$(2m)^{-2} = \\dfrac{1}{4m^2}$",
       "r": "Move the negative power to the bottom.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac14 m^{-2 + 5 + 1}$",
       "r": "Add and subtract the exponents.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{m^4}{4}$",
       "r": "Work out the exponent.",
       "m": "A1"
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
       "w": "$7^{-2}$",
       "r": "$49 = 7^2$.",
       "m": "A1"
      }
     ],
     "ans": "$7^{-2}$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f6-b-s-f4",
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
       "w": "The bottom is the root and the top is the power",
       "r": "Use $a^{m/n} = \\sqrt[n]{a^m}$.",
       "m": "M1"
      },
      {
       "w": "$\\sqrt[3]{y^2}$",
       "r": "Write it.",
       "m": "A1"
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
       "w": "$(\\sqrt[3]{125})^2 = 5^2$",
       "r": "Take the cube root, then square.",
       "m": "M1"
      },
      {
       "w": "$25$",
       "r": "Work out the power.",
       "m": "A1"
      }
     ],
     "ans": "$25$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f6-b-s-f5",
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
       "w": "$a = 2$ from $(0, 2)$",
       "r": "The value at $x = 0$ is $a$.",
       "m": "A1"
      },
      {
       "w": "$b^2 = \\dfrac{8}{2} = 4$, so $b = 2$",
       "r": "Use the point $(2, 8)$.",
       "m": "A1"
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
       "w": "$2 \\cdot 2^5$",
       "r": "Substitute $x = 5$.",
       "m": "M1"
      },
      {
       "w": "$64$",
       "r": "Work out the value.",
       "m": "A1"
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
   "id": "f6-b-s-f6",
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
       "w": "Multiplier $1.5$",
       "r": "$100\\% + 50\\%$.",
       "m": "M1"
      },
      {
       "w": "$F = 600 (1.5)^m$",
       "r": "Use the growth model.",
       "m": "A1"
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
       "w": "$600(1.5)^3 = 2025$",
       "r": "Test values of $m$.",
       "m": "M1"
      },
      {
       "w": "$3$ months",
       "r": "$m = 2$ gives only $1350$.",
       "m": "A1"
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
   "id": "f6-b-s-f7",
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
       "w": "Each period multiplies by $\\dfrac12$",
       "r": "Halving means factor $0.5$.",
       "m": "M1"
      },
      {
       "w": "$A = 80 \\left(\\dfrac12\\right)^p$",
       "r": "Use $y = a b^x$.",
       "m": "A1"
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
       "w": "$p = 16 \\div 4 = 4$",
       "r": "Count the periods.",
       "m": "M1"
      },
      {
       "w": "$80 \\times \\dfrac{1}{16} = 5$ mg",
       "r": "Substitute $p = 4$.",
       "m": "A1"
      }
     ],
     "ans": "$5$ mg"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "f6-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A sequence term",
   "stem": "A geometric sequence has $a_2 = 20$ and $a_4 = 5$, with positive terms.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the common ratio.",
     "sol": [
      {
       "w": "$\\dfrac{a_4}{a_2} = r^2 = \\dfrac14$",
       "r": "Two steps from $a_2$ to $a_4$.",
       "m": "M1"
      },
      {
       "w": "$r = \\dfrac12$",
       "r": "Terms are positive.",
       "m": "A1"
      }
     ],
     "ans": "$r = \\dfrac12$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $a_1$ and $a_6$.",
     "sol": [
      {
       "w": "$a_1 = 20 \\div \\dfrac12 = 40$",
       "r": "Go one step back.",
       "m": "A1"
      },
      {
       "w": "$a_6 = 5 \\times \\dfrac14 = \\dfrac54$",
       "r": "Go two steps on from $a_4$.",
       "m": "A1"
      }
     ],
     "ans": "$40$ and $\\dfrac54$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "f6-b-s-f9",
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
       "w": "$V = 600000 (0.9)^t$",
       "r": "Ninety percent remains each year.",
       "m": "M1"
      },
      {
       "w": "model written",
       "r": "$a = 600000$, $b = 0.9$.",
       "m": "A1"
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
       "w": "$600000 \\times 0.729$",
       "r": "$0.9^3 = 0.729$.",
       "m": "M1"
      },
      {
       "w": "$437\\,400$ baht",
       "r": "Multiply.",
       "m": "A1"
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
       "w": "Exponential $\\approx 354\\,294$, linear $300\\,000$",
       "r": "Work out both at $t = 5$.",
       "m": "M1"
      },
      {
       "w": "The exponential model",
       "r": "Its yearly fall gets smaller.",
       "m": "R1"
      }
     ],
     "ans": "the exponential model"
    }
   ],
   "marks": 6,
   "pages": [
    5,
    7
   ],
   "calc": true
  },
  {
   "id": "f6-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Cube side",
   "stem": "A cube has a volume of $2^{9}$ cm³.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its side length.",
     "sol": [
      {
       "w": "$s = (2^9)^{1/3}$",
       "r": "Cube root of the volume.",
       "m": "M1"
      },
      {
       "w": "$s = 2^3 = 8$ cm",
       "r": "Multiply the exponents.",
       "m": "A1"
      }
     ],
     "ans": "$8$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its total surface area as a power of $2$ times $3$.",
     "sol": [
      {
       "w": "$6 \\times (2^3)^2$",
       "r": "Six square faces.",
       "m": "M1"
      },
      {
       "w": "$3 \\times 2^7$ cm²",
       "r": "$6 = 3 \\times 2$.",
       "m": "A1"
      }
     ],
     "ans": "$3 \\times 2^7$"
    }
   ],
   "marks": 4,
   "pages": [
    4,
    2
   ],
   "calc": true
  }
 ]
};
