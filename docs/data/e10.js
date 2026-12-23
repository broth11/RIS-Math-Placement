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
       "t": "$5 \\times 4$",
       "fb": "This is multiplication, not a power.",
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
     "id": "e10-p1-m2",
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
     "id": "e10-p1-m3",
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
       "t": "$4x^3$",
       "fb": "A power is not repeated addition.",
       "ok": false
      },
      {
       "t": "$x^{81}$",
       "fb": "The exponents are not raised to each other.",
       "ok": false
      },
      {
       "t": "$x^{12}$",
       "fb": "Multiply the exponents.",
       "ok": true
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
     "id": "e10-p1-m4",
     "type": "mcq",
     "kind": "Power of a product",
     "stem": "What is $(3x^2)^3$?",
     "opts": [
      {
       "t": "$9x^5$",
       "fb": "Multiply the exponents, and $3^3 = 27$.",
       "ok": false
      },
      {
       "t": "$3x^6$",
       "fb": "The $3$ is raised to the power too.",
       "ok": false
      },
      {
       "t": "$27x^6$",
       "fb": "Raise each factor to the power $3$.",
       "ok": true
      },
      {
       "t": "$27x^5$",
       "fb": "A power of a power multiplies the exponents.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(3x^2)^3 = 3^3 \\cdot x^{2 \\cdot 3} = 27x^6$",
       "r": "Raise each factor to the power."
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
         "w": "$(2x^2)^3 = 8x^6$",
         "r": "Raise each factor to the power $3$.",
         "m": "M1"
        },
        {
         "w": "$8x^6 \\cdot x = 8x^{6+1}$",
         "r": "Add the exponents of $x$.",
         "m": "M1"
        },
        {
         "w": "$8x^7$",
         "r": "Write the single power.",
         "m": "A1"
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
         "w": "$2^5 = 32$ and $5^2 = 25$",
         "r": "Work out both.",
         "m": "M1"
        },
        {
         "w": "$2^5$",
         "r": "Compare.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "undefined",
       "fb": "It is defined for a non-zero base.",
       "ok": false
      },
      {
       "t": "$0$",
       "fb": "A power of $0$ does not give $0$.",
       "ok": false
      },
      {
       "t": "$1$",
       "fb": "Any non-zero number to the power $0$ is $1$.",
       "ok": true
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
     "id": "e10-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equals $4^{-2}$?",
     "opts": [
      {
       "t": "$-8$",
       "fb": "An exponent is not a multiplier.",
       "ok": false
      },
      {
       "t": "$-16$",
       "fb": "A negative exponent does not make the value negative.",
       "ok": false
      },
      {
       "t": "$16$",
       "fb": "That is $4^2$.",
       "ok": false
      },
      {
       "t": "$\\dfrac{1}{16}$",
       "fb": "$4^{-2} = \\dfrac{1}{4^2}$.",
       "ok": true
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
     "id": "e10-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $\\dfrac{x^8}{x^2} = x^4$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "$8 \\div 2$ is not the rule.",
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
       "t": "The answer should be $4x$",
       "fb": "The base stays.",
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
         "w": "$4^5 \\cdot 4^{-2} = 4^3$",
         "r": "Add the exponents on top.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{4^3}{4^4} = 4^{-1}$",
         "r": "Subtract the exponents.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac14$",
         "r": "Write a positive exponent.",
         "m": "A1"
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
         "w": "$3^{-2} = \\tfrac19$, $3^0 = 1$, $2^{-3} = \\tfrac18$",
         "r": "Evaluate each.",
         "m": "M1"
        },
        {
         "w": "$3^{-2}, 2^{-3}, 3^0$",
         "r": "Compare the values.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$47 \\times 10^4$",
       "fb": "$47$ is not less than $10$.",
       "ok": false
      },
      {
       "t": "$4.7 \\times 10^5$",
       "fb": "The first number is at least $1$ and less than $10$.",
       "ok": true
      },
      {
       "t": "$4.7 \\times 5^{10}$",
       "fb": "The base must be $10$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$1 \\le 4.7 < 10$ with base $10$",
       "r": "Check both conditions."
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
       "ok": false
      },
      {
       "t": "$5.2 \\times 10^4$",
       "fb": "A small number has a negative exponent.",
       "ok": false
      },
      {
       "t": "$52 \\times 10^{-5}$",
       "fb": "$52$ is not less than $10$.",
       "ok": false
      },
      {
       "t": "$5.2 \\times 10^{-4}$",
       "fb": "Move the point four places.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$0.00052 = 5.2 \\times 10^{-4}$",
       "r": "Count the places the point moves."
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
       "ok": false
      },
      {
       "t": "Multiply the front numbers",
       "fb": "This is for multiplication.",
       "ok": false
      },
      {
       "t": "Add the front numbers and keep the power: $7 \\times 10^6$",
       "fb": "$4000000 + 3000000 = 7000000$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "$7 \\times 10^{12}$ is far too large.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$4000000 + 3000000 = 7000000$",
       "r": "Write the numbers out to check."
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
         "w": "$3.6 \\times 10^4$",
         "r": "Move the point four places left.",
         "m": "A1"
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
         "w": "$0.00208$",
         "r": "Move the point three places left.",
         "m": "A1"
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
         "w": "Compare the powers of $10$ first",
         "r": "The smaller the exponent, the smaller the number.",
         "m": "M1"
        },
        {
         "w": "$9 \\times 10^{-4}, 7 \\times 10^{-3}, 2 \\times 10^{-2}$",
         "r": "Arrange by exponent.",
         "m": "A1"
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
         "w": "$4 \\times 5 = 20$ and $10^3 \\cdot 10^6 = 10^9$",
         "r": "Multiply the numbers and the powers.",
         "m": "M1"
        },
        {
         "w": "$20 \\times 10^9$",
         "r": "Put them together.",
         "m": "M1"
        },
        {
         "w": "$2 \\times 10^{10}$",
         "r": "Move the point so the first number is below $10$.",
         "m": "A1"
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
         "w": "$\\dfrac{3 \\times 10^5}{2 \\times 10^2}$",
         "r": "Divide the sheets by the days.",
         "m": "M1"
        },
        {
         "w": "$1.5 \\times 10^3$",
         "r": "Divide the numbers and subtract the exponents.",
         "m": "M1"
        },
        {
         "w": "$1500$ sheets",
         "r": "Write in standard form.",
         "m": "A1"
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
         "w": "$\\dfrac{6 \\times 10^{-4}}{2.4 \\times 10^{-5}}$",
         "r": "Divide the larger by the smaller.",
         "m": "M1"
        },
        {
         "w": "$2.5 \\times 10^{1}$",
         "r": "Divide the numbers and subtract the exponents.",
         "m": "M1"
        },
        {
         "w": "$25$ times",
         "r": "Write the number.",
         "m": "A1"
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
         "w": "$60 \\times 10^{-5} + 2.4 \\times 10^{-5}$",
         "r": "Write both with the same power.",
         "m": "M1"
        },
        {
         "w": "$6.24 \\times 10^{-4}$",
         "r": "Add, then adjust.",
         "m": "A1"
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
  }
 ],
 "set": [
  {
   "id": "e10-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which statement is true?",
   "opts": [
    {
     "t": "$2^{-3} = -8$",
     "fb": "The exponent does not change the sign.",
     "ok": false
    },
    {
     "t": "$2^{-3} = \\dfrac18$",
     "fb": "A negative exponent gives a reciprocal.",
     "ok": true
    },
    {
     "t": "$2^{-3} = -6$",
     "fb": "An exponent is not a multiplication.",
     "ok": false
    },
    {
     "t": "$2^{-3} = \\dfrac16$",
     "fb": "$2^3$ is $8$, not $6$.",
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
    2
   ],
   "calc": false
  },
  {
   "id": "e10-s-f1",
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
    1,
    2
   ],
   "calc": false
  },
  {
   "id": "e10-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which number is the largest?",
   "opts": [
    {
     "t": "$8.5 \\times 10^3$",
     "fb": "The power is smaller.",
     "ok": false
    },
    {
     "t": "$9 \\times 10^4$",
     "fb": "$90\\,000$ is less than $200\\,000$.",
     "ok": false
    },
    {
     "t": "$7 \\times 10^{-6}$",
     "fb": "A negative power gives a small number.",
     "ok": false
    },
    {
     "t": "$2 \\times 10^5$",
     "fb": "It has the greatest power of $10$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "Compare the powers of $10$ first",
     "r": "The larger power wins."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e10-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Scientific notation",
   "stem": "A drop of water has a mass of $5 \\times 10^{-5}$ kg.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the mass of $6 \\times 10^7$ drops, in scientific notation.",
     "sol": [
      {
       "w": "$(5 \\cdot 6) \\times 10^{-5 + 7}$",
       "r": "Multiply the numbers and add exponents.",
       "m": "M1"
      },
      {
       "w": "$30 \\times 10^2$",
       "r": "Work out each part.",
       "m": "M1"
      },
      {
       "w": "$3 \\times 10^3$ kg",
       "r": "Make the first number less than $10$.",
       "m": "A1"
      }
     ],
     "ans": "$3 \\times 10^3$ kg"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  }
 ]
};
