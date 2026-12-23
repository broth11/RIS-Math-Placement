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
       "ok": false
      },
      {
       "t": "$7$ and $-7$",
       "fb": "Both square to $49$.",
       "ok": true
      },
      {
       "t": "$49^2$",
       "fb": "Squaring is the opposite operation.",
       "ok": false
      },
      {
       "t": "only $7$",
       "fb": "$(-7)^2 = 49$ too.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$7^2 = 49$ and $(-7)^2 = 49$",
       "r": "Look for numbers whose square is $49$."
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
       "ok": false
      },
      {
       "t": "not a real number",
       "fb": "Cube roots of negative numbers are real.",
       "ok": false
      },
      {
       "t": "$-4$",
       "fb": "$(-4)^3 = -64$.",
       "ok": true
      },
      {
       "t": "$-8$",
       "fb": "$(-8)^3 = -512$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(-4)^3 = -64$",
       "r": "Find the number whose cube is $-64$."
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
       "ok": false
      },
      {
       "t": "Add inside the root first",
       "fb": "$\\sqrt{25} = 5$.",
       "ok": true
      },
      {
       "t": "Square roots cannot be taken of sums",
       "fb": "They can, after adding.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$\\sqrt{25} = 5$, not $7$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt{9 + 16} = \\sqrt{25} = 5$",
       "r": "Work out the inside first."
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
         "w": "$-12$",
         "r": "The minus sign is outside the root.",
         "m": "A1"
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
         "w": "$5$",
         "r": "$5^3 = 125$.",
         "m": "A1"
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
         "w": "$\\dfrac{\\sqrt{25}}{\\sqrt{81}}$",
         "r": "Take the root of the top and the bottom.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac59$",
         "r": "Evaluate each root.",
         "m": "A1"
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
         "w": "Side $= \\sqrt{196} = 14$ m",
         "r": "Take the square root of the area.",
         "m": "M1"
        },
        {
         "w": "Perimeter $= 4 \\times 14 = 56$ m",
         "r": "Multiply the side by $4$.",
         "m": "A1"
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
         "w": "$x^3 = 27$",
         "r": "Add $5$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$x = \\sqrt[3]{27}$",
         "r": "Take the cube root of both sides.",
         "m": "M1"
        },
        {
         "w": "$x = 3$",
         "r": "A cube root has one real value.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$5 + 5 + 5 + 5$",
       "fb": "This is repeated addition.",
       "ok": false
      },
      {
       "t": "$5 \\times 5 \\times 5 \\times 5$",
       "fb": "The exponent counts the factors.",
       "ok": true
      },
      {
       "t": "$4 \\times 4 \\times 4 \\times 4 \\times 4$",
       "fb": "The base is $5$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$5^4 = 5 \\times 5 \\times 5 \\times 5$",
       "r": "The base is multiplied by itself $4$ times."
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
       "ok": false
      },
      {
       "t": "The exponents should be multiplied",
       "fb": "Multiply them only for a power of a power.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "The base does not multiply.",
       "ok": false
      },
      {
       "t": "The base stays $3$",
       "fb": "$3^2 \\cdot 3^5 = 3^7$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$3^2 \\cdot 3^5 = 3^{2+5} = 3^7$",
       "r": "Add the exponents with the same base."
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
       "ok": false
      },
      {
       "t": "$x^{12}$",
       "fb": "Multiply the exponents.",
       "ok": true
      },
      {
       "t": "$4x^3$",
       "fb": "A power is not repeated addition.",
       "ok": false
      },
      {
       "t": "$x^{81}$",
       "fb": "The exponents are not raised to each other.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x^3)^4 = x^{3 \\times 4} = x^{12}$",
       "r": "Multiply the exponents for a power of a power."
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
         "w": "$7^7$",
         "r": "Add the exponents.",
         "m": "A1"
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
         "w": "$2^{12}$",
         "r": "Multiply the exponents.",
         "m": "A1"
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
         "w": "$4^2 y^2$",
         "r": "Raise each factor to the power.",
         "m": "M1"
        },
        {
         "w": "$16y^2$",
         "r": "Work out $4^2$.",
         "m": "A1"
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
         "w": "$(3a^2)^2 = 9a^4$",
         "r": "Raise each factor in the bracket to the power $2$.",
         "m": "M1"
        },
        {
         "w": "$2a^3 \\cdot 9a^4$",
         "r": "Multiply the numbers and the powers separately.",
         "m": "M1"
        },
        {
         "w": "$18a^7$",
         "r": "Multiply $2 \\times 9$ and add the exponents.",
         "m": "A1"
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
         "w": "$n + 4 = 10$",
         "r": "Add the exponents on the left.",
         "m": "M1"
        },
        {
         "w": "$n = 6$",
         "r": "Subtract $4$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$1$",
       "fb": "Any non-zero number to the power $0$ is $1$.",
       "ok": true
      },
      {
       "t": "undefined",
       "fb": "It is defined for a non-zero base.",
       "ok": false
      },
      {
       "t": "$8$",
       "fb": "That is $8^1$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{8^3}{8^3} = 8^0 = 1$",
       "r": "Divide a power by itself."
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
       "ok": false
      },
      {
       "t": "$-8$",
       "fb": "An exponent is not a multiplier.",
       "ok": false
      },
      {
       "t": "$\\dfrac{1}{16}$",
       "fb": "$4^{-2} = \\dfrac{1}{4^2}$.",
       "ok": true
      },
      {
       "t": "$16$",
       "fb": "That is $4^2$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$4^{-2} = \\dfrac{1}{4^2} = \\dfrac{1}{16}$",
       "r": "Take the reciprocal."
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
       "ok": false
      },
      {
       "t": "The exponents should be added",
       "fb": "Addition is for a product.",
       "ok": false
      },
      {
       "t": "The exponents should be subtracted",
       "fb": "$x^{8-2} = x^6$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "$8 \\div 2$ is not the rule.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{x^8}{x^2} = x^{8-2} = x^6$",
       "r": "Subtract the exponents."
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
         "w": "$5^3 = 125$",
         "r": "Subtract the exponents.",
         "m": "A1"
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
         "w": "$y^{-3} = \\dfrac{1}{y^3}$",
         "r": "Subtract the exponents, then write a positive exponent.",
         "m": "A1"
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
         "w": "$(-3)^0 = 1$ and $2^{-3} = \\tfrac18$",
         "r": "Use the zero and negative exponent rules.",
         "m": "M1"
        },
        {
         "w": "$\\tfrac98$",
         "r": "Add.",
         "m": "A1"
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
         "w": "$\\dfrac{12}{4} = 3$",
         "r": "Divide the numbers.",
         "m": "M1"
        },
        {
         "w": "$a^{5-2} b^{2-6} = a^3 b^{-4}$",
         "r": "Subtract the exponents for each letter.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{3a^3}{b^4}$",
         "r": "Move $b^{-4}$ to the bottom.",
         "m": "A1"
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
         "w": "$k - 2 = -3$",
         "r": "Subtract the exponents and compare.",
         "m": "M1"
        },
        {
         "w": "$k = -1$",
         "r": "Add $2$.",
         "m": "A1"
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
   "id": "f6-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which statement is true?",
   "opts": [
    {
     "t": "$2^{-3} = \\dfrac18$",
     "fb": "A negative exponent gives a reciprocal.",
     "ok": true
    },
    {
     "t": "$2^{-3} = \\dfrac16$",
     "fb": "$2^3$ is $8$, not $6$.",
     "ok": false
    },
    {
     "t": "$2^{-3} = -6$",
     "fb": "An exponent is not a multiplication.",
     "ok": false
    },
    {
     "t": "$2^{-3} = -8$",
     "fb": "The exponent does not change the sign.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$2^{-3} = \\dfrac{1}{2^3}$",
     "r": "Write the reciprocal first."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f6-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Exponent rules",
   "stem": "Simplify, using positive exponents.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$\\dfrac{a^7 \\cdot a^2}{a^{12}}$",
     "sol": [
      {
       "w": "$\\dfrac{a^9}{a^{12}}$",
       "r": "Add the exponents on top.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{1}{a^3}$",
       "r": "Subtract the exponents.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac{1}{a^3}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$(5m^4)^2 \\cdot m^{-3}$",
     "sol": [
      {
       "w": "$25m^8 \\cdot m^{-3}$",
       "r": "Raise each factor to the power.",
       "m": "M1"
      },
      {
       "w": "$25m^5$",
       "r": "Add the exponents.",
       "m": "A1"
      }
     ],
     "ans": "$25m^5$"
    }
   ],
   "marks": 4,
   "pages": [
    2,
    3
   ],
   "calc": false
  },
  {
   "id": "f6-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$\\sqrt{2} \\cdot \\sqrt{18}$ equals",
   "opts": [
    {
     "t": "$\\sqrt{20}$",
     "fb": "Multiply under the root, do not add.",
     "ok": false
    },
    {
     "t": "$6$",
     "fb": "$\\sqrt{36} = 6$.",
     "ok": true
    },
    {
     "t": "$36$",
     "fb": "Take the square root of $36$.",
     "ok": false
    },
    {
     "t": "$2\\sqrt{9}$ only as a decimal",
     "fb": "The value is exactly $6$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\sqrt{2 \\cdot 18} = \\sqrt{36}$",
     "r": "Multiply under one root."
    }
   ],
   "marks": 1,
   "pages": [
    1,
    4
   ],
   "calc": true
  },
  {
   "id": "f6-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which function shows decay?",
   "opts": [
    {
     "t": "$y = 0.7(90)^x$",
     "fb": "The factor is $90$, so it grows.",
     "ok": false
    },
    {
     "t": "$y = 90 - 0.7x$",
     "fb": "This is linear, not exponential.",
     "ok": false
    },
    {
     "t": "$y = 90(0.7)^x$",
     "fb": "The factor $0.7$ is less than $1$.",
     "ok": true
    },
    {
     "t": "$y = 90(1.07)^x$",
     "fb": "A factor above $1$ is growth.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot 0 8 0 100 | fn 90*0.7^x]]",
     "c": "The graph of y = 90(0.7)ˣ falls quickly at first, then more slowly."
    },
    {
     "w": "Decay needs $0 < b < 1$",
     "r": "Read the base of the power."
    }
   ],
   "marks": 1,
   "pages": [
    5,
    7
   ],
   "calc": true
  },
  {
   "id": "f6-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Savings",
   "stem": "An account starts with $2000$ baht and grows by $3\\%$ each year.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a model for the amount $A$ after $t$ years.",
     "sol": [
      {
       "w": "$b = 1.03$",
       "r": "Add the rate to $1$.",
       "m": "M1"
      },
      {
       "w": "$A = 2000(1.03)^t$",
       "r": "Start times factor to the power $t$.",
       "m": "A1"
      }
     ],
     "ans": "$A = 2000(1.03)^t$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the amount after $2$ years.",
     "sol": [
      {
       "w": "$2000(1.03)^2$",
       "r": "Put $t = 2$ into the model.",
       "m": "M1"
      },
      {
       "w": "$2121.80$ baht",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 10 0 3000 | fn 2000*1.03^x | pt 2,2121.8 nw (2, 2121.80) | xl years | yl amount (baht)]]",
       "c": ""
      }
     ],
     "ans": "$2121.80$ baht"
    }
   ],
   "marks": 4,
   "pages": [
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "f6-s-f3",
   "type": "frq",
   "level": "Advanced",
   "title": "A bouncing ball",
   "stem": "A ball is dropped from $6.4$ m. Each bounce reaches $\\dfrac34$ of the height before it.\n\n[[plot 0 7.3 0 7 | noxt | par 1,0 ; -6.4,0,6.4 ; 0 1 | par 1,2 ; -4.8,0,4.8 ; -1 1 | par 1,4 ; -3.6,0,3.6 ; -1 1 | par 1,6 ; -2.7,0,2.7 ; -1 1 | xl time | yl height (m) | pt 0,6.4 e 6.4 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the heights of the first three bounces.",
     "sol": [
      {
       "w": "$4.8$ and $3.6$ m",
       "r": "Multiply by $\\tfrac34$ each time.",
       "m": "M1"
      },
      {
       "w": "$4.8, 3.6, 2.7$",
       "r": "Multiply once more for the third.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 7.3 0 7 | noxt | par 1,0 ; -6.4,0,6.4 ; 0 1 | par 1,2 ; -4.8,0,4.8 ; -1 1 | par 1,4 ; -3.6,0,3.6 ; -1 1 | par 1,6 ; -2.7,0,2.7 ; -1 1 | xl time | yl height (m) | pt 0,6.4 e 6.4 | pt 2,4.8 n 4.8 | pt 4,3.6 n 3.6 | pt 6,2.7 n 2.7]]",
       "c": ""
      }
     ],
     "ans": "$4.8, 3.6, 2.7$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write a rule for the height of bounce $n$.",
     "sol": [
      {
       "w": "First bounce $4.8$, ratio $\\dfrac34$",
       "r": "Read the first term and ratio.",
       "m": "M1"
      },
      {
       "w": "$h_n = 4.8 \\left(\\dfrac34\\right)^{n-1}$",
       "r": "Use the geometric rule.",
       "m": "A1"
      }
     ],
     "ans": "$h_n = 4.8\\left(\\dfrac34\\right)^{n-1}$"
    }
   ],
   "marks": 4,
   "pages": [
    7,
    8
   ],
   "calc": true
  }
 ]
};
