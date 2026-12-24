window.UNITS=window.UNITS||{};
window.UNITS.t2={
 "id": "t2",
 "no": 2,
 "title": "Rational Exponents and Radical Functions",
 "pages": [
  {
   "n": 1,
   "title": "Real nth roots",
   "skills": "2.01",
   "topic": "Roots",
   "uses": [],
   "goal": "Find square, cube and higher roots, and say how many real roots there are.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t2-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many real fourth roots does $81$ have?",
     "opts": [
      {
       "t": "One, $3$",
       "fb": "$(-3)^4$ is also $81$.",
       "ok": false,
       "y": "Stopped at the positive root. $(-3)^4$ is also $81$, so $-3$ counts as well."
      },
      {
       "t": "Two, $3$ and $-3$",
       "fb": "An even root of a positive number has two real values.",
       "ok": true
      },
      {
       "t": "Four",
       "fb": "Only two of the fourth roots are real.",
       "ok": false,
       "y": "Matched the number of roots to the index $4$. Only two of the four fourth roots are real numbers."
      },
      {
       "t": "None",
       "fb": "$3^4 = 81$, so there are some.",
       "ok": false,
       "y": "Missed that a whole number works: $3 \\cdot 3 \\cdot 3 \\cdot 3 = 81$."
      }
     ],
     "sol": [
      {
       "p": "A fourth root of $81$ is a number whose fourth power is $81$. The power is even, so test both signs."
      },
      {
       "w": "$3^4 = 81$",
       "r": "Find a positive number whose fourth power is $81$.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$n = 4$, $a = 81$, $b = 3$"
        ]
       ]
      },
      {
       "w": "$(-3)^4 = 81$",
       "r": "Test the negative of that number too.",
       "y": "A negative number to an even power is positive, because the minus signs cancel in pairs."
      },
      {
       "f": "[[plot -4 4 -10 100 | fn x^4 | dash 0,81 | pt -3,81 ne x = −3 | pt 3,81 nw x = 3]]",
       "c": "The graph of y = x⁴ reaches 81 at two values of x."
      },
      {
       "k": "$x^4 = 81$ means $x^2 = 9$, since $x^2$ cannot be negative. Then $x^2 = 9$ has two solutions."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $\\sqrt[3]{-27}$?",
     "opts": [
      {
       "t": "$-9$",
       "fb": "$-27 \\div 3$ is not the cube root.",
       "ok": false,
       "y": "Divided by $3$ instead of taking the cube root. $(-9)^3$ is $-729$."
      },
      {
       "t": "$3$",
       "fb": "$3^3 = 27$, not $-27$.",
       "ok": false,
       "y": "Lost the sign. $3^3 = 27$, not $-27$."
      },
      {
       "t": "$-3$",
       "fb": "$(-3)^3 = -27$.",
       "ok": true
      },
      {
       "t": "Not a real number",
       "fb": "Odd roots of negative numbers are real.",
       "ok": false,
       "y": "Used the rule for even roots. A negative number does have a real cube root."
      }
     ],
     "sol": [
      {
       "p": "The index is odd, so a negative number has a real cube root. Look for a number whose cube is $-27$."
      },
      {
       "w": "$(-3)^3 = (-3)(-3)(-3) = -27$",
       "r": "Cube the negative of $3$, since $3^3 = 27$.",
       "y": "Three negative factors leave one minus sign over, so an odd power keeps the sign."
      },
      {
       "w": "$\\sqrt[3]{-27} = -3$",
       "r": "Read the cube root from that line.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$n = 3$, $a = -27$, $b = -3$"
        ]
       ]
      },
      {
       "f": "[[plot -5 5 -40 40 | fn x^3 | dash 0,-27 | pt -3,-27 se (−3, −27)]]",
       "c": "The graph of y = x³ reaches −27 once, at x = −3."
      },
      {
       "k": "A positive number cubes to a positive number, so the cube root of $-27$ has to be negative."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p1-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which is not a real number?",
     "opts": [
      {
       "t": "$\\sqrt[3]{-8}$",
       "fb": "This is $-2$.",
       "ok": false,
       "y": "Thought a negative number inside is always a problem. The index $3$ is odd: $(-2)^3 = -8$."
      },
      {
       "t": "$-\\sqrt[4]{16}$",
       "fb": "This is $-2$.",
       "ok": false,
       "y": "The minus sign is outside the root. Find $\\sqrt[4]{16} = 2$, then make it negative."
      },
      {
       "t": "$\\sqrt[5]{-1}$",
       "fb": "This is $-1$.",
       "ok": false,
       "y": "Treated an odd index like an even one. $(-1)^5 = -1$, so the root is real."
      },
      {
       "t": "$\\sqrt[4]{-16}$",
       "fb": "No real number to an even power is negative.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A root is not real only when the index is even and the number inside is negative. Look for both."
      },
      {
       "w": "$\\sqrt[4]{-16} = x$ would need $x^4 = -16$",
       "r": "Ask what number could be raised to the power $4$ to give $-16$.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$n = 4$, $a = -16$"
        ]
       ]
      },
      {
       "w": "$x^4 \\ge 0$ for every real $x$, so no real number works",
       "r": "Compare the signs of the two sides.",
       "y": "In an even power the minus signs pair up, so the result is never negative."
      },
      {
       "f": "[[plot -3 3 -20 20 | fn x^4 | dash 0,-16]]",
       "c": "The graph of y = x⁴ is never below the x-axis, so it never reaches −16."
      },
      {
       "k": "The other three options do have real values: $-2$, $-2$ and $-1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Exact roots",
     "stem": "Find each value.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$\\sqrt[3]{125}$",
       "sol": [
        {
         "p": "Ask which number, cubed, gives $125$."
        },
        {
         "w": "$5^3 = 125$, so $\\sqrt[3]{125} = 5$",
         "r": "Test small whole numbers by cubing them.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$n = 3$, $a = 125$, $b = 5$"
          ]
         ]
        },
        {
         "k": "$125 = 5 \\times 25 = 5 \\times 5 \\times 5$, so there are exactly three factors of $5$."
        }
       ],
       "ans": "$5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$\\sqrt[4]{256}$",
       "sol": [
        {
         "p": "The index is even, so the radical sign asks for the positive number whose fourth power is $256$."
        },
        {
         "w": "$4^4 = 256$, so $\\sqrt[4]{256} = 4$",
         "r": "Test whole numbers to the fourth power.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$n = 4$, $a = 256$, $b = 4$"
          ]
         ],
         "y": "$(-4)^4$ is also $256$, but the sign $\\sqrt[4]{\\;}$ always means the root that is not negative."
        },
        {
         "k": "Two square roots in a row give a fourth root: $\\sqrt{256} = 16$ and $\\sqrt{16} = 4$."
        }
       ],
       "ans": "$4$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$\\sqrt[5]{-32}$",
       "sol": [
        {
         "p": "The index $5$ is odd, so the root of a negative number is negative. Find the fifth root of $32$ first."
        },
        {
         "w": "$2^5 = 32$, so $(-2)^5 = -32$ and $\\sqrt[5]{-32} = -2$",
         "r": "Find the fifth root of $32$, then attach the minus sign.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$n = 5$, $a = -32$, $b = -2$"
          ]
         ]
        },
        {
         "k": "Multiply by $-2$ one step at a time: $-2$, $4$, $-8$, $16$, $-32$."
        }
       ],
       "ans": "$-2$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t2-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Between integers",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Between which two consecutive integers does $\\sqrt{90}$ lie? Explain.",
       "sol": [
        {
         "p": "$90$ is not a perfect square, so trap it between the perfect squares on each side."
        },
        {
         "w": "$81 < 90 < 100$",
         "r": "List squares until one passes $90$: $81 = 9^2$ and $100 = 10^2$.",
         "m": "M1"
        },
        {
         "w": "$9 < \\sqrt{90} < 10$",
         "r": "Take the square root of all three numbers.",
         "m": "R1",
         "y": "A larger number has a larger square root, so taking roots keeps the order."
        },
        {
         "f": "[[nl 8 11 0.5 | {9.487}]]",
         "c": "√90 is about 9.49."
        },
        {
         "k": "$9.5^2 = 90.25$, so $\\sqrt{90}$ is just below $9.5$, inside the interval."
        }
       ],
       "ans": "Between $9$ and $10$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Between which two consecutive integers does $\\sqrt[3]{-40}$ lie?",
       "sol": [
        {
         "p": "A negative number has a negative cube root. Trap $-40$ between two perfect cubes."
        },
        {
         "w": "$-64 < -40 < -27$",
         "r": "Find the cubes on each side: $(-4)^3 = -64$ and $(-3)^3 = -27$.",
         "m": "M1"
        },
        {
         "w": "$-4 < \\sqrt[3]{-40} < -3$",
         "r": "Take the cube root of all three numbers.",
         "m": "A1",
         "y": "Cube roots keep the order, for negative numbers as well as positive ones."
        },
        {
         "f": "[[nl -5 -2 0.5 | {-3.42}]]",
         "c": "The cube root of −40 is about −3.42."
        },
        {
         "k": "$\\sqrt[3]{40}$ is between $3$ and $4$ because $27 < 40 < 64$. Changing the sign gives the same interval."
        }
       ],
       "ans": "Between $-4$ and $-3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t2-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "With variables",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Simplify $\\sqrt{(x - 5)^2}$ when $x < 5$.",
       "sol": [
        {
         "p": "A square root is never negative, so the answer may not be $x - 5$. Use $x < 5$ to find the sign."
        },
        {
         "w": "$\\sqrt{(x - 5)^2} = |x - 5|$",
         "r": "Replace the square root of a square with an absolute value.",
         "m": "M1",
         "rules": [
          [
           "Square root of a square",
           "$\\sqrt{a^2} = |a|$",
           "$a = x - 5$"
          ]
         ]
        },
        {
         "w": "$|x - 5| = -(x - 5) = 5 - x$",
         "r": "Change the sign of $x - 5$, because $x < 5$ makes it negative.",
         "m": "A1"
        },
        {
         "k": "Try $x = 2$: $\\sqrt{(2 - 5)^2} = \\sqrt{9} = 3$, and $5 - 2 = 3$."
        }
       ],
       "ans": "$5 - x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which real $k$ does $x^6 = k$ have exactly one real solution?",
       "sol": [
        {
         "p": "The power is even. Count the solutions when $k$ is positive, negative and zero."
        },
        {
         "w": "$x = \\pm\\sqrt[6]{k}$ when $k > 0$, and there is no real root when $k < 0$",
         "r": "Count the roots for a positive $k$ and for a negative $k$.",
         "m": "M1",
         "rules": [
          [
           "Solving with even powers",
           "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
           "$n = 6$"
          ]
         ]
        },
        {
         "w": "$k = 0$, where $x = 0$ is the only root",
         "r": "Find where the two roots $\\pm\\sqrt[6]{k}$ become the same number.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 2 -1 6 | fn x^6 | dash 0,3 | pt 0,0 s]]",
         "c": "A line y = k above 0 meets y = x⁶ twice, and y = 0 touches it once."
        },
        {
         "k": "If $x^6 = 0$, six equal factors multiply to $0$, so $x$ itself must be $0$."
        }
       ],
       "ans": "$k = 0$"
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
   "title": "Rational exponents",
   "skills": "2.02",
   "topic": "Exponents",
   "uses": [
    1
   ],
   "goal": "Read $a^{m/n}$ as a root and a power, and evaluate it without a calculator.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t2-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What does $a^{2/3}$ mean for $a > 0$?",
     "opts": [
      {
       "t": "$\\sqrt[2]{a^3}$",
       "fb": "This is $a^{3/2}$.",
       "ok": false,
       "y": "Swapped the root and the power. This is $a^{3/2}$."
      },
      {
       "t": "$\\left(\\sqrt[3]{a}\\right)^2$",
       "fb": "The denominator is the root and the numerator is the power.",
       "ok": true
      },
      {
       "t": "$\\dfrac{2a}{3}$",
       "fb": "This is multiplication, not a power.",
       "ok": false,
       "y": "Multiplied by the exponent. An exponent counts repeated multiplication."
      },
      {
       "t": "$\\left(\\sqrt{a}\\right)^3$",
       "fb": "The numbers are swapped.",
       "ok": false,
       "y": "Swapped the two numbers. The denominator $3$ is the root."
      }
     ],
     "sol": [
      {
       "p": "The two numbers in a fraction exponent do different jobs: one is a root and one is a power."
      },
      {
       "w": "$a^{2/3} = \\left(\\sqrt[3]{a}\\right)^2$",
       "r": "Use the denominator as the root index and the numerator as the power.",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$m = 2$, $n = 3$"
        ]
       ],
       "y": "$\\left(a^{1/3}\\right)^3$ should be $a^1$, so $a^{1/3}$ is the cube root. Squaring it gives $a^{2/3}$."
      },
      {
       "k": "Test $a = 8$: the value is $4$, and $4^3 = 64 = 8^2$, which is what $\\left(8^{2/3}\\right)^3$ must be."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $8^{-2/3}$?",
     "opts": [
      {
       "t": "$-\\dfrac14$",
       "fb": "The reciprocal stays positive.",
       "ok": false,
       "y": "Used the minus sign twice. The reciprocal of $4$ is positive."
      },
      {
       "t": "$\\dfrac{1}{4}$",
       "fb": "$8^{2/3} = 4$, and the minus sign takes the reciprocal.",
       "ok": true
      },
      {
       "t": "$4$",
       "fb": "This ignores the minus sign.",
       "ok": false,
       "y": "Ignored the minus sign, which gives $8^{2/3}$."
      },
      {
       "t": "$-4$",
       "fb": "A negative exponent does not make the value negative.",
       "ok": false,
       "y": "Made the value negative. A negative exponent means a reciprocal, not a negative number."
      }
     ],
     "sol": [
      {
       "p": "The exponent holds three instructions: a minus sign, a root and a power. Take them one at a time."
      },
      {
       "w": "$8^{-2/3} = \\dfrac{1}{8^{2/3}}$",
       "r": "Move the power to the bottom of a fraction to remove the minus sign.",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 8$, $n = 2/3$"
        ]
       ]
      },
      {
       "w": "$8^{2/3} = \\left(\\sqrt[3]{8}\\right)^2 = 2^2 = 4$",
       "r": "Take the cube root first, then square.",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$a = 8$, $m = 2$, $n = 3$"
        ]
       ]
      },
      {
       "w": "$8^{-2/3} = \\dfrac14$",
       "r": "Put this value back under the $1$."
      },
      {
       "k": "A power and its negative multiply to $1$: $\\tfrac14 \\times 4 = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p2-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which equals $\\sqrt[5]{x^2}$ for $x > 0$?",
     "opts": [
      {
       "t": "$x^{10}$",
       "fb": "Do not multiply the numbers.",
       "ok": false,
       "y": "Multiplied $5$ and $2$. A root divides the exponent."
      },
      {
       "t": "$x^{2/5}$",
       "fb": "Power over root.",
       "ok": true
      },
      {
       "t": "$x^{5/2}$",
       "fb": "The root goes in the denominator.",
       "ok": false,
       "y": "Put the root index on top. The index $5$ goes in the denominator."
      },
      {
       "t": "$x^{-3}$",
       "fb": "Do not subtract the numbers.",
       "ok": false,
       "y": "Subtracted $5$ from $2$. Subtracting exponents belongs to dividing powers."
      }
     ],
     "sol": [
      {
       "p": "A root and a power can be written as one fraction exponent. Decide which number goes underneath."
      },
      {
       "w": "$\\sqrt[5]{x^2} = x^{2/5}$",
       "r": "Write the power on top and the root index underneath.",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$a = x$, $m = 2$, $n = 5$"
        ]
       ]
      },
      {
       "k": "Raise the answer to the fifth power: $\\left(x^{2/5}\\right)^5 = x^2$, which is what sits under the root."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Unit fractions",
     "stem": "Evaluate without a calculator.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$64^{1/3}$",
       "sol": [
        {
         "p": "An exponent of $\\tfrac13$ names a root, so nothing is multiplied by $\\tfrac13$."
        },
        {
         "w": "$64^{1/3} = \\sqrt[3]{64}$",
         "r": "Rewrite the exponent $\\tfrac13$ as a cube root.",
         "m": "M1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$a = 64$, $m = 1$, $n = 3$"
          ]
         ]
        },
        {
         "w": "$\\sqrt[3]{64} = 4$",
         "r": "Find the number whose cube is $64$.",
         "m": "A1"
        },
        {
         "k": "Multiply back: $4 \\times 4 = 16$ and $16 \\times 4 = 64$."
        }
       ],
       "ans": "$4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$81^{3/4}$",
       "sol": [
        {
         "p": "Take the root before the power. It keeps the numbers small."
        },
        {
         "w": "$81^{3/4} = \\left(\\sqrt[4]{81}\\right)^3 = 3^3$",
         "r": "Read the $4$ as a fourth root, using $3^4 = 81$.",
         "m": "M1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$a = 81$, $m = 3$, $n = 4$"
          ]
         ]
        },
        {
         "w": "$3^3 = 27$",
         "r": "Cube the root.",
         "m": "A1"
        },
        {
         "k": "$27^4$ and $81^3$ are both $3^{12}$, so $27 = 81^{3/4}$."
        }
       ],
       "ans": "$27$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t2-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Negative exponents and bases",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Evaluate $(-243)^{2/5}$.",
       "sol": [
        {
         "p": "The base is negative, so first make sure the root exists. The index $5$ is odd, so it does."
        },
        {
         "w": "$(-243)^{2/5} = \\left(\\sqrt[5]{-243}\\right)^2$",
         "r": "Take the fifth root before squaring.",
         "m": "M1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$a = -243$, $m = 2$, $n = 5$"
          ]
         ]
        },
        {
         "w": "$(-3)^2$",
         "r": "Replace the root with $-3$, since $(-3)^5 = -243$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$n = 5$, $a = -243$, $b = -3$"
          ]
         ]
        },
        {
         "w": "$9$",
         "r": "Square $-3$, which removes the sign.",
         "m": "A1"
        },
        {
         "k": "$243 = 3^5$ and $9 = 3^2$: the same base, with $\\tfrac25$ of the exponent."
        }
       ],
       "ans": "$9$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Evaluate $\\left(\\dfrac{16}{25}\\right)^{-3/2}$.",
       "sol": [
        {
         "p": "Flip the fraction to clear the minus sign first. Then $25$ and $16$ have easy square roots."
        },
        {
         "w": "$\\left(\\dfrac{16}{25}\\right)^{-3/2} = \\left(\\dfrac{25}{16}\\right)^{3/2}$",
         "r": "Flip the fraction to make the exponent positive.",
         "m": "M1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = \\dfrac{16}{25}$, $n = 3/2$"
          ]
         ],
         "y": "A power of $-1$ swaps top and bottom: $1 \\div \\dfrac{16}{25} = \\dfrac{25}{16}$."
        },
        {
         "w": "$\\left(\\sqrt{\\dfrac{25}{16}}\\right)^3 = \\left(\\dfrac54\\right)^3$",
         "r": "Take the square root of the top and of the bottom.",
         "m": "A1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$a = \\dfrac{25}{16}$, $m = 3$, $n = 2$"
          ]
         ]
        },
        {
         "w": "$\\dfrac{125}{64}$",
         "r": "Cube the top and the bottom.",
         "m": "A1"
        },
        {
         "k": "The base is less than $1$ and the exponent is negative, so the answer should be greater than $1$. It is."
        }
       ],
       "ans": "$\\dfrac{125}{64}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t2-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Combine values",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Evaluate $9^{3/2} + 8^{2/3} - 81^{-1/4}$.",
       "sol": [
        {
         "p": "These are three separate powers. Find each value on its own, then add and subtract."
        },
        {
         "w": "$9^{3/2} = 3^3 = 27$ and $8^{2/3} = 2^2 = 4$",
         "r": "For each one, take the root and then the power.",
         "m": "M1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$9^{3/2} = \\left(\\sqrt{9}\\right)^3$ and $8^{2/3} = \\left(\\sqrt[3]{8}\\right)^2$"
          ]
         ]
        },
        {
         "w": "$81^{-1/4} = \\dfrac{1}{\\sqrt[4]{81}} = \\dfrac13$",
         "r": "Write a reciprocal for the minus sign, then take the fourth root.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = 81$, $n = 1/4$"
          ]
         ]
        },
        {
         "w": "$27 + 4 - \\dfrac13 = \\dfrac{92}{3}$",
         "r": "Write $31$ as $\\tfrac{93}{3}$ and take away $\\tfrac13$.",
         "m": "A1"
        },
        {
         "k": "The answer should be a little less than $27 + 4 = 31$, and $\\tfrac{92}{3}$ is $30\\tfrac23$."
        }
       ],
       "ans": "$\\dfrac{92}{3}$"
      }
     ],
     "marks": 3
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Solving equations with nth roots",
   "skills": "2.03",
   "topic": "Solving",
   "uses": [
    1,
    2
   ],
   "goal": "Solve $x^n = k$ and remember when there are two answers.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t2-p3-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What are all real solutions of $x^4 = 16$?",
     "opts": [
      {
       "t": "No real solution",
       "fb": "$16$ is positive.",
       "ok": false,
       "y": "Mixed up the cases. An even power has no solution only when it equals a negative number."
      },
      {
       "t": "$x = \\pm 4$",
       "fb": "$4^4 = 256$.",
       "ok": false,
       "y": "Took a square root instead of a fourth root. $4^4 = 256$."
      },
      {
       "t": "$x = 2$",
       "fb": "This loses $-2$.",
       "ok": false,
       "y": "Gave only the positive root. $(-2)^4$ is $16$ as well."
      },
      {
       "t": "$x = \\pm 2$",
       "fb": "Both $2^4$ and $(-2)^4$ equal $16$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The exponent is even, so a positive number and a negative number can both work."
      },
      {
       "w": "$x = \\pm\\sqrt[4]{16}$",
       "r": "Take the fourth root of both sides and keep both signs.",
       "rules": [
        [
         "Solving with even powers",
         "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
         "$n = 4$, $k = 16$"
        ]
       ]
      },
      {
       "w": "$x = \\pm 2$",
       "r": "Use $2^4 = 16$."
      },
      {
       "f": "[[plot -4 4 -4 25 | fn x^4 | dash 0,16 | pt -2,16 sw x = −2 | pt 2,16 se x = 2]]",
       "c": ""
      },
      {
       "k": "$2^4 = 16$ and $(-2)^4 = 16$, so both satisfy the equation."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many real solutions does $x^5 = -7$ have?",
     "opts": [
      {
       "t": "None",
       "fb": "Odd roots of negatives are real.",
       "ok": false,
       "y": "Thought a negative number has no odd root. Only even roots have that problem."
      },
      {
       "t": "One",
       "fb": "An odd power takes each real value once.",
       "ok": true
      },
      {
       "t": "Five",
       "fb": "Only one root is real.",
       "ok": false,
       "y": "Counted the exponent. The other four fifth roots are not real numbers."
      },
      {
       "t": "Two",
       "fb": "That happens for even powers.",
       "ok": false,
       "y": "Used the pattern for even powers. A positive number to the power $5$ is positive, so it cannot give $-7$."
      }
     ],
     "sol": [
      {
       "p": "The exponent is odd, so $x^5$ has the same sign as $x$. Count how many values can give $-7$."
      },
      {
       "w": "$x = \\sqrt[5]{-7}$",
       "r": "Take the fifth root of both sides.",
       "rules": [
        [
         "Solving with odd powers",
         "if $x^n = k$ and $n$ is odd, then $x = \\sqrt[n]{k}$",
         "$n = 5$, $k = -7$"
        ]
       ]
      },
      {
       "w": "$x \\approx -1.48$, and no other real number works",
       "r": "Notice that $x^5$ only increases, so it passes $-7$ once."
      },
      {
       "f": "[[plot -3 3 -15 15 | fn x^5 | dash 0,-7 | pt -1.476,-7 nw]]",
       "c": "The graph of y = x⁵ meets y = −7 once."
      },
      {
       "k": "$(-1)^5 = -1$ and $(-2)^5 = -32$, so the solution lies between $-2$ and $-1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p3-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To solve $(x - 1)^3 = 8$, what comes first?",
     "opts": [
      {
       "t": "Square both sides",
       "fb": "This raises the power.",
       "ok": false,
       "y": "Moved further from $x$. Squaring turns the power $3$ into a power $6$."
      },
      {
       "t": "Expand the cube",
       "fb": "This makes the equation harder.",
       "ok": false,
       "y": "Expanding is allowed, but it leaves a cubic with four terms that is much harder to solve."
      },
      {
       "t": "Take the cube root of both sides",
       "fb": "This gives $x - 1 = 2$.",
       "ok": true
      },
      {
       "t": "Divide both sides by $3$",
       "fb": "The $3$ is an exponent.",
       "ok": false,
       "y": "Read the exponent $3$ as a factor. $(x - 1)^3$ is not $3(x - 1)$."
      }
     ],
     "sol": [
      {
       "p": "The bracket is already alone and cubed. Undo the cube before touching what is inside."
      },
      {
       "w": "$x - 1 = \\sqrt[3]{8}$",
       "r": "Take the cube root of both sides.",
       "rules": [
        [
         "Solving with odd powers",
         "if $x^n = k$ and $n$ is odd, then $x = \\sqrt[n]{k}$",
         "$n = 3$, $k = 8$"
        ]
       ]
      },
      {
       "w": "$x - 1 = 2$, so $x = 3$",
       "r": "Add $1$ to both sides."
      },
      {
       "k": "Put $x = 3$ into the equation: the bracket is $2$, and $2^3 = 8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Isolate and root",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $5x^4 = 35$.",
       "sol": [
        {
         "p": "Get $x^4$ alone first. Its even exponent then tells you how many roots to expect."
        },
        {
         "w": "$x^4 = 7$",
         "r": "Divide both sides by $5$.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm\\sqrt[4]{7}$",
         "r": "Take the fourth root of both sides with both signs.",
         "m": "M1A1",
         "rules": [
          [
           "Solving with even powers",
           "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
           "$n = 4$, $k = 7$"
          ]
         ]
        },
        {
         "f": "[[plot -3 3 -10 50 | fn 5x^4 | dash 0,35 | pt -1.627,35 sw | pt 1.627,35 se]]",
         "c": ""
        },
        {
         "k": "$\\left(\\pm\\sqrt[4]{7}\\right)^4 = 7$, and $5 \\times 7 = 35$."
        }
       ],
       "ans": "$x = \\pm\\sqrt[4]{7}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t2-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "With a shift",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $2(x + 3)^3 - 1 = -55$.",
       "sol": [
        {
         "p": "Undo what surrounds the bracket in reverse order: the $-1$, then the $2$, then the cube."
        },
        {
         "w": "$2(x + 3)^3 = -54$",
         "r": "Add $1$ to both sides.",
         "m": ""
        },
        {
         "w": "$(x + 3)^3 = -27$",
         "r": "Divide both sides by $2$.",
         "m": "M1"
        },
        {
         "w": "$x + 3 = \\sqrt[3]{-27} = -3$",
         "r": "Take the cube root. An odd root keeps the negative sign.",
         "m": "M1",
         "rules": [
          [
           "Solving with odd powers",
           "if $x^n = k$ and $n$ is odd, then $x = \\sqrt[n]{k}$",
           "$n = 3$, $k = -27$"
          ]
         ]
        },
        {
         "w": "$x = -6$",
         "r": "Subtract $3$ from both sides.",
         "m": "A1"
        },
        {
         "k": "Substitute $x = -6$: the bracket is $-3$, so the left side is $2(-27) - 1 = -55$."
        }
       ],
       "ans": "$x = -6$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $(x - 2)^2 = 50$, leaving your answer as a simplified radical.",
       "sol": [
        {
         "p": "The square is already alone on the left, so take square roots. Expect two answers."
        },
        {
         "w": "$x - 2 = \\pm\\sqrt{50}$",
         "r": "Take the square root of both sides with both signs.",
         "m": "M1",
         "rules": [
          [
           "Solving with even powers",
           "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
           "$n = 2$, $k = 50$, with $x - 2$ in place of $x$"
          ]
         ]
        },
        {
         "w": "$\\sqrt{50} = \\sqrt{25} \\cdot \\sqrt{2} = 5\\sqrt{2}$",
         "r": "Split $50$ into a square number times $2$.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 25$, $b = 2$"
          ]
         ]
        },
        {
         "w": "$x = 2 \\pm 5\\sqrt{2}$",
         "r": "Add $2$ to both sides.",
         "m": "A1"
        },
        {
         "f": "[[plot -7 11 -10 65 | fn (x-2)^2 | dash 0,50 | pt -5.071,50 sw | pt 9.071,50 se]]",
         "c": "The two solutions are the same distance from x = 2."
        },
        {
         "k": "Subtracting $2$ leaves $\\pm 5\\sqrt{2}$, and its square is $25 \\times 2 = 50$."
        }
       ],
       "ans": "$x = 2 \\pm 5\\sqrt{2}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t2-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A formula",
     "stem": "The volume of a sphere is $V = \\dfrac43\\pi r^3$.\n\n[[solid sph 5 | r r]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the radius, in exact form, of a sphere with volume $288\\pi$ cm$^3$.",
       "sol": [
        {
         "p": "The volume is known and the radius is not. Put $288\\pi$ into the formula, then undo each operation on $r$."
        },
        {
         "w": "$\\dfrac43\\pi r^3 = 288\\pi$",
         "r": "Set the volume formula equal to $288\\pi$.",
         "m": "M1",
         "rules": [
          [
           "Sphere volume",
           "$V = \\dfrac43\\pi r^3$",
           "$V = 288\\pi$"
          ]
         ]
        },
        {
         "w": "$r^3 = 288 \\times \\dfrac34 = 216$",
         "r": "Divide both sides by $\\pi$, then multiply by $\\tfrac34$.",
         "m": "A1"
        },
        {
         "w": "$r = \\sqrt[3]{216} = 6$ cm",
         "r": "Take the cube root, which has one real value.",
         "m": "A1",
         "rules": [
          [
           "Solving with odd powers",
           "if $x^n = k$ and $n$ is odd, then $x = \\sqrt[n]{k}$",
           "$n = 3$, $k = 216$"
          ]
         ]
        },
        {
         "k": "Put $r = 6$ back: $6^3 = 216$, and $\\dfrac43$ of $216$ is $288$, giving $288\\pi$ cm$^3$."
        }
       ],
       "ans": "$r = 6$ cm"
      }
     ],
     "marks": 3
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Exponent rules with rational exponents",
   "skills": "2.04",
   "topic": "Exponents",
   "uses": [
    2
   ],
   "goal": "Multiply, divide and raise powers when the exponents are fractions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t2-p4-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $x^{1/2} \\cdot x^{1/3}$?",
     "opts": [
      {
       "t": "$x^{2/6}$",
       "fb": "This is not the sum of the fractions.",
       "ok": false,
       "y": "Added the tops but multiplied the bottoms. The sum is $\\tfrac36 + \\tfrac26 = \\tfrac56$."
      },
      {
       "t": "$x^{1/6}$",
       "fb": "This multiplies the exponents.",
       "ok": false,
       "y": "Multiplied the exponents. Exponents are multiplied for a power of a power, not for a product."
      },
      {
       "t": "$x^{5/6}$",
       "fb": "Add the exponents: $\\tfrac12 + \\tfrac13 = \\tfrac56$.",
       "ok": true
      },
      {
       "t": "$x^{2/5}$",
       "fb": "Fractions need a common denominator.",
       "ok": false,
       "y": "Added the tops and the bottoms. Fractions need a common denominator first."
      }
     ],
     "sol": [
      {
       "p": "Both factors have the base $x$ and are being multiplied, so only the exponents need combining."
      },
      {
       "w": "$x^{1/2} \\cdot x^{1/3} = x^{1/2 + 1/3}$",
       "r": "Keep the base and add the exponents.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$a = x$, $m = 1/2$, $n = 1/3$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is five factors of $x$, which is $x^5$. Fraction exponents follow the same rule."
      },
      {
       "w": "$x^{3/6 + 2/6} = x^{5/6}$",
       "r": "Write both fractions over $6$, then add the numerators."
      },
      {
       "k": "Test $x = 64$: $\\sqrt{64} \\cdot \\sqrt[3]{64} = 8 \\times 4 = 32 = 2^5$, and $64^{5/6} = 2^5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which rule gives $(a^{m})^{n}$?",
     "opts": [
      {
       "t": "$a^{m^n}$",
       "fb": "The exponents do not stack this way.",
       "ok": false,
       "y": "Stacked the exponents. $(a^m)^n$ means $n$ copies of $a^m$, not $a$ to the power $m^n$."
      },
      {
       "t": "$a^{m-n}$",
       "fb": "That is for division.",
       "ok": false,
       "y": "Used the quotient case. $a^{m-n}$ is what $a^m \\div a^n$ gives."
      },
      {
       "t": "$a^{mn}$",
       "fb": "A power of a power multiplies the exponents.",
       "ok": true
      },
      {
       "t": "$a^{m+n}$",
       "fb": "That is for $a^m \\cdot a^n$.",
       "ok": false,
       "y": "Used the product case. $a^{m+n}$ is what $a^m \\cdot a^n$ gives."
      }
     ],
     "sol": [
      {
       "p": "Read $(a^m)^n$ as $n$ copies of $a^m$ multiplied together, then count the factors of $a$."
      },
      {
       "w": "$(a^m)^n = a^{mn}$",
       "r": "Count $m$ factors of $a$ in each of the $n$ copies.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         ""
        ]
       ]
      },
      {
       "k": "Test small numbers: $(2^3)^2 = 8^2 = 64$, and $2^{3 \\times 2} = 2^6 = 64$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Simplify $\\dfrac{5^{7/4}}{5^{3/4}}$.",
     "opts": [
      {
       "t": "$1^{1}$",
       "fb": "The base does not cancel to $1$.",
       "ok": false,
       "y": "Divided the bases too. The base stays $5$."
      },
      {
       "t": "$5^{5/2}$",
       "fb": "This adds the exponents.",
       "ok": false,
       "y": "Added the exponents. That is the rule for multiplying: $a^m \\cdot a^n = a^{m+n}$."
      },
      {
       "t": "$5^{7/3}$",
       "fb": "This divides the exponents.",
       "ok": false,
       "y": "Divided the exponents: $\\tfrac74 \\div \\tfrac34 = \\tfrac73$. Dividing powers means subtracting exponents."
      },
      {
       "t": "$5$",
       "fb": "$\\tfrac74 - \\tfrac34 = 1$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The top and bottom have the same base, $5$. So keep the base and work only with the exponents."
      },
      {
       "w": "$\\dfrac{5^{7/4}}{5^{3/4}} = 5^{7/4 - 3/4}$",
       "r": "Subtract the bottom exponent from the top exponent.",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$a = 5$, $m = 7/4$, $n = 3/4$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "$5^{7/4 - 3/4} = 5^{4/4} = 5^1$",
       "r": "The denominators match, so subtract the numerators."
      },
      {
       "w": "$5^1 = 5$",
       "r": "Write the power as a number.",
       "rules": [
        [
         "Power of one",
         "$a^1 = a$",
         ""
        ]
       ]
      },
      {
       "k": "Multiply back: $5^1 \\cdot 5^{3/4} = 5^{1 + 3/4} = 5^{7/4}$, which is the top of the fraction."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One rule at a time",
     "stem": "Simplify.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\dfrac{7^{1/3}}{7}$",
       "sol": [
        {
         "p": "The top and bottom share the base $7$. Remember that the bottom $7$ has a hidden exponent of $1$."
        },
        {
         "w": "$\\dfrac{7^{1/3}}{7^1} = 7^{1/3 - 1}$",
         "r": "Subtract the bottom exponent from the top one.",
         "m": "M1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$a = 7$, $m = 1/3$, $n = 1$"
          ]
         ]
        },
        {
         "w": "$7^{-2/3} = \\dfrac{1}{7^{2/3}}$",
         "r": "Move the power to the bottom to make the exponent positive.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = 7$, $n = 2/3$"
          ]
         ]
        },
        {
         "k": "Multiply back: $\\dfrac{1}{7^{2/3}} \\times 7 = 7^{1 - 2/3} = 7^{1/3}$, the original top."
        }
       ],
       "ans": "$\\dfrac{1}{7^{2/3}}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$(9^{3/4})^{2/3}$",
       "sol": [
        {
         "p": "One power sits inside another. Combine the two exponents before working out any root."
        },
        {
         "w": "$(9^{3/4})^{2/3} = 9^{3/4 \\times 2/3} = 9^{1/2}$",
         "r": "Multiply the exponents.",
         "m": "M1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$a = 9$, $m = 3/4$, $n = 2/3$"
          ]
         ]
        },
        {
         "w": "$9^{1/2} = \\sqrt{9} = 3$",
         "r": "Read the exponent $\\tfrac12$ as a square root.",
         "m": "A1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$a = 9$, $m = 1$, $n = 2$"
          ]
         ]
        },
        {
         "k": "Raise the answer to the power $\\tfrac32$: $3^{3/2}$ and $9^{3/4}$ both equal $\\sqrt{27}$."
        }
       ],
       "ans": "$3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t2-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Several rules",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\dfrac{2^{2/3} \\cdot 16^{2/3}}{4^{2/3}}$.",
       "sol": [
        {
         "p": "$16$ and $4$ are both powers of $2$. Rewrite them so every part has the same base."
        },
        {
         "w": "$16^{2/3} = 2^{8/3}$ and $4^{2/3} = 2^{4/3}$",
         "r": "Write $16 = 2^4$ and $4 = 2^2$, then multiply the exponents.",
         "m": "M1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$(2^4)^{2/3}$ and $(2^2)^{2/3}$"
          ]
         ]
        },
        {
         "w": "$2^{2/3} \\cdot 2^{8/3} = 2^{10/3}$",
         "r": "Add the exponents in the top.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$a = 2$, $m = 2/3$, $n = 8/3$"
          ]
         ]
        },
        {
         "w": "$\\dfrac{2^{10/3}}{2^{4/3}} = 2^2 = 4$",
         "r": "Subtract the bottom exponent.",
         "m": "A1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$a = 2$, $m = 10/3$, $n = 4/3$"
          ]
         ]
        },
        {
         "k": "All three powers are the same, so combine the bases: $2 \\times 16 \\div 4 = 8$, and $8^{2/3} = 4$."
        }
       ],
       "ans": "$4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Simplify $\\left(27a^9b^{-6}\\right)^{1/3}$ with no negative exponents. Assume $a, b > 0$.",
       "sol": [
        {
         "p": "The outside exponent $\\tfrac13$ applies to every factor inside the bracket: the number, $a^9$ and $b^{-6}$."
        },
        {
         "w": "$27^{1/3} \\cdot (a^9)^{1/3} \\cdot (b^{-6})^{1/3} = 27^{1/3} a^{3} b^{-2}$",
         "r": "Give each factor the power $\\tfrac13$.",
         "m": "M1",
         "rules": [
          [
           "Power of a product",
           "$(ab)^n = a^n b^n$",
           "$n = 1/3$"
          ],
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$9 \\times \\tfrac13 = 3$ and $-6 \\times \\tfrac13 = -2$"
          ]
         ]
        },
        {
         "w": "$3a^3b^{-2}$",
         "r": "Take the cube root of $27$.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{3a^3}{b^2}$",
         "r": "Move $b^{-2}$ to the bottom to make its exponent positive.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = b$, $n = 2$"
          ]
         ]
        },
        {
         "k": "Cube the answer: $\\left(\\dfrac{3a^3}{b^2}\\right)^3 = \\dfrac{27a^9}{b^6}$, which is the expression inside the bracket."
        }
       ],
       "ans": "$\\dfrac{3a^3}{b^2}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t2-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Change the base",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $\\dfrac{27^{m}}{9^{n}}$ as a single power of $3$.",
       "sol": [
        {
         "p": "\"A single power of $3$\" is the clue: $27$ and $9$ are both powers of $3$."
        },
        {
         "w": "$\\dfrac{27^m}{9^n} = \\dfrac{(3^3)^m}{(3^2)^n}$",
         "r": "Write both bases as powers of $3$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{3^{3m}}{3^{2n}}$",
         "r": "Multiply the exponents in the top and in the bottom.",
         "m": "A1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$(3^3)^m = 3^{3m}$ and $(3^2)^n = 3^{2n}$"
          ]
         ]
        },
        {
         "w": "$3^{3m - 2n}$",
         "r": "Subtract the bottom exponent from the top one.",
         "m": "A1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$a = 3$, $m$ becomes $3m$, $n$ becomes $2n$"
          ]
         ]
        },
        {
         "k": "Try $m = n = 1$: $\\dfrac{27}{9} = 3$, and $3^{3 - 2} = 3$."
        }
       ],
       "ans": "$3^{3m-2n}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Simplify $\\dfrac{(9k^6)^{3/2}}{3k^{-2}}$ with positive exponents, $k > 0$.",
       "sol": [
        {
         "p": "The top is a power of a product, so expand it first. Then there is one number and one power of $k$ on each level."
        },
        {
         "w": "$(9k^6)^{3/2} = 9^{3/2} k^{9} = 27k^9$",
         "r": "Give both factors the power $\\tfrac32$.",
         "m": "M1",
         "rules": [
          [
           "Power of a product",
           "$(ab)^n = a^n b^n$",
           "$a = 9$, $b = k^6$, $n = 3/2$"
          ]
         ]
        },
        {
         "w": "$\\dfrac{27k^9}{3k^{-2}}$",
         "r": "Put this over the bottom, which is already simple.",
         "m": "M1"
        },
        {
         "w": "$9k^{11}$",
         "r": "Divide $27$ by $3$, and subtract the exponents: $9 - (-2) = 11$.",
         "m": "A1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$a = k$, $m = 9$, $n = -2$"
          ]
         ]
        },
        {
         "k": "Put $k = 1$ into the question and the answer: $9^{3/2} \\div 3 = 27 \\div 3 = 9$, and $9(1)^{11} = 9$."
        }
       ],
       "ans": "$9k^{11}$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Simplifying radicals",
   "skills": "2.05",
   "topic": "Radicals",
   "uses": [
    4
   ],
   "goal": "Take out perfect powers and remove roots from denominators.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t2-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How should you start to simplify $\\sqrt[3]{54}$?",
     "opts": [
      {
       "t": "Write $54 = 27 \\times 2$",
       "fb": "$27$ is a perfect cube.",
       "ok": true
      },
      {
       "t": "Divide $54$ by $3$",
       "fb": "A root is not division.",
       "ok": false,
       "y": "Divided by the index. Taking a cube root is not dividing by $3$."
      },
      {
       "t": "Write $\\sqrt[3]{54} = \\sqrt{18}$",
       "fb": "The index must stay $3$.",
       "ok": false,
       "y": "Changed the index. A cube root cannot be turned into a square root."
      },
      {
       "t": "Write $54 = 9 \\times 6$",
       "fb": "$9$ is a square, not a cube.",
       "ok": false,
       "y": "Chose a square factor. A cube root needs a factor that is a perfect cube."
      }
     ],
     "sol": [
      {
       "p": "It is a cube root, so look inside $54$ for a factor that is a perfect cube."
      },
      {
       "w": "$54 = 27 \\times 2$",
       "r": "Split $54$ using $27 = 3^3$."
      },
      {
       "w": "$\\sqrt[3]{27 \\cdot 2} = \\sqrt[3]{27} \\cdot \\sqrt[3]{2} = 3\\sqrt[3]{2}$",
       "r": "Take the root of each factor.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$n = 3$, $a = 27$, $b = 2$"
        ]
       ]
      },
      {
       "k": "Cube the result: $\\left(3\\sqrt[3]{2}\\right)^3 = 27 \\times 2 = 54$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Simplify $\\dfrac{1}{\\sqrt{3}}$.",
     "opts": [
      {
       "t": "$\\dfrac{3}{\\sqrt3}$",
       "fb": "A radical is still in the denominator.",
       "ok": false,
       "y": "Its value is $\\sqrt{3}$, not $\\dfrac{1}{\\sqrt3}$, and there is still a root underneath."
      },
      {
       "t": "$\\dfrac{1}{3}$",
       "fb": "Squaring only the bottom changes the value.",
       "ok": false,
       "y": "Squared only the bottom. That changes the value."
      },
      {
       "t": "$\\dfrac{\\sqrt{3}}{3}$",
       "fb": "Multiply top and bottom by $\\sqrt3$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{3}$",
       "fb": "That is three times too big.",
       "ok": false,
       "y": "Kept just $\\sqrt{3}$, which is three times the correct value."
      }
     ],
     "sol": [
      {
       "p": "A root in the bottom can be removed by multiplying top and bottom by that same root."
      },
      {
       "w": "$\\dfrac{1}{\\sqrt3} \\cdot \\dfrac{\\sqrt3}{\\sqrt3} = \\dfrac{\\sqrt3}{3}$",
       "r": "Multiply by $\\sqrt3$ over $\\sqrt3$, which equals $1$.",
       "y": "$\\sqrt3 \\cdot \\sqrt3 = 3$, so the bottom loses its root while the value stays the same."
      },
      {
       "k": "Compare decimals: $\\sqrt3 \\approx 1.732$, and $1 \\div 1.732$ and $1.732 \\div 3$ are both about $0.577$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p5-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the conjugate of $2 + \\sqrt{7}$?",
     "opts": [
      {
       "t": "$2 - \\sqrt{7}$",
       "fb": "The product is a whole number.",
       "ok": true
      },
      {
       "t": "$\\sqrt{7} + 2$",
       "fb": "This is the same number.",
       "ok": false,
       "y": "Only swapped the order. Addition in either order is the same number."
      },
      {
       "t": "$-2 - \\sqrt{7}$",
       "fb": "Both signs changed.",
       "ok": false,
       "y": "Changed both signs. A conjugate changes only the sign between the two terms."
      },
      {
       "t": "$\\dfrac{1}{2 + \\sqrt7}$",
       "fb": "This is the reciprocal.",
       "ok": false,
       "y": "Wrote the reciprocal, which is a different idea from a conjugate."
      }
     ],
     "sol": [
      {
       "p": "A conjugate is chosen so that multiplying removes the root. Keep both terms and change the sign between them."
      },
      {
       "w": "$2 - \\sqrt7$",
       "r": "Change the middle sign of $2 + \\sqrt7$."
      },
      {
       "w": "$(2 + \\sqrt7)(2 - \\sqrt7) = 4 - 7 = -3$",
       "r": "Multiply the pair to see that no root is left.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 2$, $b = \\sqrt7$"
        ]
       ]
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Take out squares",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Simplify $\\sqrt{180}$.",
       "sol": [
        {
         "p": "Look for the largest square number that divides $180$."
        },
        {
         "w": "$\\sqrt{180} = \\sqrt{36 \\times 5}$",
         "r": "Split off $36$, the largest square factor.",
         "m": "M1"
        },
        {
         "w": "$\\sqrt{36} \\cdot \\sqrt{5} = 6\\sqrt{5}$",
         "r": "Take the root of each factor.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 36$, $b = 5$"
          ]
         ]
        },
        {
         "k": "Square the answer: $\\left(6\\sqrt5\\right)^2 = 36 \\times 5 = 180$."
        }
       ],
       "ans": "$6\\sqrt{5}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Simplify $\\dfrac{7}{\\sqrt{20}}$ with a rational denominator.",
       "sol": [
        {
         "p": "First simplify $\\sqrt{20}$. That makes the number needed to clear the root smaller."
        },
        {
         "w": "$\\sqrt{20} = \\sqrt{4} \\cdot \\sqrt{5} = 2\\sqrt{5}$",
         "r": "Take the square factor $4$ out of the denominator.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 4$, $b = 5$"
          ]
         ]
        },
        {
         "w": "$\\dfrac{7}{2\\sqrt5} \\cdot \\dfrac{\\sqrt5}{\\sqrt5}$",
         "r": "Multiply top and bottom by $\\sqrt5$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{7\\sqrt{5}}{10}$",
         "r": "Multiply out the bottom: $2 \\times 5 = 10$.",
         "m": "A1"
        },
        {
         "k": "Both forms are about $1.57$: $7 \\div 4.47$ and $7 \\times 2.236 \\div 10$."
        }
       ],
       "ans": "$\\dfrac{7\\sqrt5}{10}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t2-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Variables",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\sqrt{72a^5b^8c^3}$. All variables are positive.",
       "sol": [
        {
         "p": "Split the number and each variable into the largest even powers, which have exact square roots, and what is left."
        },
        {
         "w": "$\\sqrt{36 \\cdot a^4 \\cdot b^8 \\cdot c^2 \\cdot 2ac}$",
         "r": "Collect the perfect squares and leave $2ac$ together.",
         "m": "M1"
        },
        {
         "w": "$\\sqrt{36} \\cdot \\sqrt{a^4} \\cdot \\sqrt{b^8} \\cdot \\sqrt{c^2} \\cdot \\sqrt{2ac} = 6a^2b^4c\\sqrt{2ac}$",
         "r": "Take the square root of each square, halving its exponent.",
         "m": "M1A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$n = 2$, one factor for each square"
          ]
         ]
        },
        {
         "k": "Square the answer: $36a^4b^8c^2 \\cdot 2ac = 72a^5b^8c^3$."
        }
       ],
       "ans": "$6a^2b^4c\\sqrt{2ac}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Simplify $\\sqrt[3]{\\dfrac{5}{49}}$ with a rational denominator.",
       "sol": [
        {
         "p": "The index is $3$, so the bottom needs to become a perfect cube. $49 = 7^2$ is one factor of $7$ short."
        },
        {
         "w": "$\\sqrt[3]{\\dfrac{5}{49}} = \\dfrac{\\sqrt[3]{5}}{\\sqrt[3]{49}}$",
         "r": "Take the cube root of the top and of the bottom.",
         "m": "M1",
         "rules": [
          [
           "Quotient of roots",
           "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
           "$n = 3$, $a = 5$, $b = 49$"
          ]
         ]
        },
        {
         "w": "$\\dfrac{\\sqrt[3]{5}}{\\sqrt[3]{49}} \\cdot \\dfrac{\\sqrt[3]{7}}{\\sqrt[3]{7}}$",
         "r": "Multiply by $\\sqrt[3]{7}$, because $49 \\times 7 = 343 = 7^3$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{\\sqrt[3]{35}}{7}$",
         "r": "Multiply the tops, and take the cube root of $343$.",
         "m": "A1"
        },
        {
         "k": "Cube the answer: $\\dfrac{35}{343} = \\dfrac{5}{49}$."
        }
       ],
       "ans": "$\\dfrac{\\sqrt[3]{35}}{7}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t2-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Conjugates",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{10}{3 + \\sqrt{11}}$ with a rational denominator.",
       "sol": [
        {
         "p": "The bottom is a number plus a root. Multiplying by its conjugate removes the root in one move."
        },
        {
         "w": "$\\dfrac{10}{3 + \\sqrt{11}} \\cdot \\dfrac{3 - \\sqrt{11}}{3 - \\sqrt{11}}$",
         "r": "Multiply top and bottom by the conjugate, $3 - \\sqrt{11}$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{10(3 - \\sqrt{11})}{9 - 11}$",
         "r": "Multiply out the bottom, where the middle terms cancel.",
         "m": "M1A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 3$, $b = \\sqrt{11}$"
          ]
         ]
        },
        {
         "w": "$-5(3 - \\sqrt{11}) = -15 + 5\\sqrt{11}$",
         "r": "Divide $10$ by $-2$, then expand.",
         "m": "A1"
        },
        {
         "k": "Both $10 \\div (3 + 3.317)$ and $5(3.317) - 15$ are about $1.58$."
        }
       ],
       "ans": "$5\\sqrt{11} - 15$"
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
   "title": "Adding and multiplying radicals",
   "skills": "2.06",
   "topic": "Radicals",
   "uses": [
    5
   ],
   "goal": "Combine like radicals after simplifying them, and multiply radical expressions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t2-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which can be added into one term?",
     "opts": [
      {
       "t": "$\\sqrt{2} + \\sqrt{3}$",
       "fb": "The radicands differ.",
       "ok": false,
       "y": "The numbers under the roots differ, so these are not like radicals."
      },
      {
       "t": "$2 + \\sqrt{2}$",
       "fb": "A number and a root are not like terms.",
       "ok": false,
       "y": "$2$ has no root part, so there is nothing to combine it with."
      },
      {
       "t": "$\\sqrt{5} + \\sqrt[3]{5}$",
       "fb": "The indexes differ.",
       "ok": false,
       "y": "The radicands match but the indexes differ, so these are not like radicals."
      },
      {
       "t": "$2\\sqrt{5} + 7\\sqrt{5}$",
       "fb": "The roots match, so add $2$ and $7$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Terms add into one only when they have the same index and the same number under the root."
      },
      {
       "w": "$2\\sqrt5 + 7\\sqrt5 = 9\\sqrt5$",
       "r": "Add the numbers in front and keep the root.",
       "rules": [
        [
         "Like radicals",
         "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
         "$p = 2$, $q = 7$, $a = 5$, $n = 2$"
        ]
       ],
       "y": "It is the same as $2$ apples plus $7$ apples: the root is the thing being counted."
      },
      {
       "k": "As decimals, $2(2.236) + 7(2.236) \\approx 20.12$, and $9(2.236) \\approx 20.12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $\\sqrt{8} + \\sqrt{18}$?",
     "opts": [
      {
       "t": "$6\\sqrt{2}$",
       "fb": "$2 + 3 = 5$.",
       "ok": false,
       "y": "Multiplied $2$ and $3$. Adding like radicals adds the numbers in front."
      },
      {
       "t": "$\\sqrt{26}$",
       "fb": "Radicals do not add under one sign.",
       "ok": false,
       "y": "Added the numbers under the roots. $\\sqrt{a} + \\sqrt{b}$ is not $\\sqrt{a + b}$."
      },
      {
       "t": "$5\\sqrt{4}$",
       "fb": "The radicand stays $2$.",
       "ok": false,
       "y": "Added the radicands of the simplified roots. Only the numbers in front are added."
      },
      {
       "t": "$5\\sqrt{2}$",
       "fb": "$2\\sqrt2 + 3\\sqrt2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The roots look different, but both $8$ and $18$ are a square number times $2$. Simplify first."
      },
      {
       "w": "$\\sqrt8 = 2\\sqrt2$ and $\\sqrt{18} = 3\\sqrt2$",
       "r": "Take out the square factors $4$ and $9$.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$8 = 4 \\times 2$ and $18 = 9 \\times 2$"
        ]
       ]
      },
      {
       "w": "$2\\sqrt2 + 3\\sqrt2 = 5\\sqrt2$",
       "r": "Add the like terms.",
       "rules": [
        [
         "Like radicals",
         "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
         "$p = 2$, $q = 3$, $a = 2$"
        ]
       ]
      },
      {
       "k": "Estimate: $\\sqrt8 + \\sqrt{18} \\approx 2.83 + 4.24 = 7.07$, and $5\\sqrt2 \\approx 7.07$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p6-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is $\\sqrt{27} \\cdot \\sqrt{12}$?",
     "opts": [
      {
       "t": "$5\\sqrt{3}$",
       "fb": "This adds $3\\sqrt3$ and $2\\sqrt3$.",
       "ok": false,
       "y": "Added $3\\sqrt3$ and $2\\sqrt3$ instead of multiplying them."
      },
      {
       "t": "$\\sqrt{39}$",
       "fb": "Multiply, do not add.",
       "ok": false,
       "y": "Added under one root. Multiplying two square roots multiplies the numbers inside."
      },
      {
       "t": "$18$",
       "fb": "$\\sqrt{324} = 18$.",
       "ok": true
      },
      {
       "t": "$324$",
       "fb": "Take the square root of $324$.",
       "ok": false,
       "y": "Multiplied but forgot to take the square root at the end."
      }
     ],
     "sol": [
      {
       "p": "A product of square roots can go under one root. Look for a perfect square afterwards."
      },
      {
       "w": "$\\sqrt{27} \\cdot \\sqrt{12} = \\sqrt{27 \\times 12} = \\sqrt{324}$",
       "r": "Multiply the numbers under a single root.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$a = 27$, $b = 12$"
        ]
       ]
      },
      {
       "w": "$\\sqrt{324} = 18$",
       "r": "Take the square root, using $18^2 = 324$."
      },
      {
       "k": "Simplify first instead: $3\\sqrt3 \\times 2\\sqrt3 = 6 \\times 3 = 18$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Like radicals",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $5\\sqrt{27} - 11\\sqrt{3}$.",
       "sol": [
        {
         "p": "The two radicands differ, but $27$ contains $3$. Simplify $\\sqrt{27}$ and look for like radicals."
        },
        {
         "w": "$\\sqrt{27} = \\sqrt9 \\cdot \\sqrt3 = 3\\sqrt3$",
         "r": "Take the square factor $9$ out of $27$.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 9$, $b = 3$"
          ]
         ]
        },
        {
         "w": "$5 \\times 3\\sqrt3 - 11\\sqrt3 = 15\\sqrt3 - 11\\sqrt3$",
         "r": "Multiply the new $3$ by the $5$ in front.",
         "m": "M1"
        },
        {
         "w": "$4\\sqrt{3}$",
         "r": "Subtract the numbers in front.",
         "m": "A1",
         "rules": [
          [
           "Like radicals",
           "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
           "$p = 15$, $q = -11$, $a = 3$"
          ]
         ]
        },
        {
         "k": "With $\\sqrt3 \\approx 1.732$: $5(5.196) - 11(1.732) \\approx 6.93 = 4(1.732)$."
        }
       ],
       "ans": "$4\\sqrt3$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t2-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Cube and fourth roots",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\sqrt[3]{16} \\cdot \\sqrt[3]{4}$.",
       "sol": [
        {
         "p": "Both are cube roots, so they can be multiplied under one root. Then look for a perfect cube."
        },
        {
         "w": "$\\sqrt[3]{16} \\cdot \\sqrt[3]{4} = \\sqrt[3]{64}$",
         "r": "Multiply $16$ by $4$ under one cube root.",
         "m": "M1A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$n = 3$, $a = 16$, $b = 4$"
          ]
         ]
        },
        {
         "w": "$4$",
         "r": "Read the cube root, since $4^3 = 64$.",
         "m": "A1"
        },
        {
         "k": "Write both as powers of $2$: $2^{4/3} \\cdot 2^{2/3} = 2^2 = 4$."
        }
       ],
       "ans": "$4$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Simplify $3a\\sqrt[4]{32a^5} + a^2\\sqrt[4]{162a}$, $a > 0$.",
       "sol": [
        {
         "p": "The two roots have the same index but look unlike. Take fourth powers out of each until the same radical appears."
        },
        {
         "w": "$\\sqrt[4]{32a^5} = \\sqrt[4]{16a^4} \\cdot \\sqrt[4]{2a} = 2a\\sqrt[4]{2a}$",
         "r": "Take out $16a^4$, since $32 = 16 \\cdot 2$.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$n = 4$, one factor a fourth power"
          ]
         ]
        },
        {
         "w": "$\\sqrt[4]{162a} = 3\\sqrt[4]{2a}$",
         "r": "Take out $81$, since $162 = 81 \\cdot 2$.",
         "m": "M1"
        },
        {
         "w": "$6a^2\\sqrt[4]{2a} + 3a^2\\sqrt[4]{2a}$",
         "r": "Multiply by the factors in front, $3a$ and $a^2$.",
         "m": "A1"
        },
        {
         "w": "$9a^2\\sqrt[4]{2a}$",
         "r": "Add the like radicals.",
         "m": "A1",
         "rules": [
          [
           "Like radicals",
           "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
           "$p = 6a^2$, $q = 3a^2$, $n = 4$"
          ]
         ]
        },
        {
         "k": "Test $a = 8$, where $\\sqrt[4]{2a} = 2$: the question gives $768 + 384 = 1152$, and $9(64)(2) = 1152$."
        }
       ],
       "ans": "$9a^2\\sqrt[4]{2a}$"
      }
     ],
     "marks": 7
    },
    {
     "id": "t2-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Brackets",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Expand and simplify $(3 + \\sqrt{5})^2$.",
       "sol": [
        {
         "p": "This is a sum of two terms, squared. There is a middle term, so it is not just $9 + 5$."
        },
        {
         "w": "$(3 + \\sqrt5)^2 = 9 + 6\\sqrt5 + 5$",
         "r": "Square the first term, double the product, and square the second.",
         "m": "M1A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a + b)^2 = a^2 + 2ab + b^2$",
           "$a = 3$, $b = \\sqrt5$"
          ]
         ]
        },
        {
         "w": "$14 + 6\\sqrt{5}$",
         "r": "Add the whole numbers.",
         "m": "A1"
        },
        {
         "k": "With $\\sqrt5 \\approx 2.236$: $5.236^2 \\approx 27.42$, and $14 + 6(2.236) \\approx 27.42$."
        }
       ],
       "ans": "$14 + 6\\sqrt5$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A rectangle has sides $\\sqrt{12} + 1$ and $\\sqrt{3}$. Find the area and perimeter in simplest form.\n\n[[geo auto 220 100 | poly 0,0 8,0 8,3.1 0,3.1 | side 8,0 0,0 √12 + 1 | side 8,3.1 8,0 √3]]",
       "sol": [
        {
         "p": "Area multiplies the two sides and perimeter adds them. Simplify $\\sqrt{12}$ first so both use $\\sqrt3$."
        },
        {
         "w": "$\\sqrt{12} = \\sqrt4 \\cdot \\sqrt3 = 2\\sqrt3$",
         "r": "Simplify the long side first.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 4$, $b = 3$"
          ]
         ]
        },
        {
         "w": "Area $= \\sqrt3(2\\sqrt3 + 1) = 6 + \\sqrt3$",
         "r": "Multiply the width by both terms of the length.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = \\sqrt3$"
          ]
         ]
        },
        {
         "w": "Perimeter $= 2(2\\sqrt3 + 1 + \\sqrt3) = 2 + 6\\sqrt3$",
         "r": "Add one length and one width, then double.",
         "m": "A1"
        },
        {
         "k": "Sides of about $4.46$ and $1.73$ give area $7.73$ and perimeter $12.39$, matching both answers."
        }
       ],
       "ans": "Area $6 + \\sqrt3$; perimeter $2 + 6\\sqrt3$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "Graphing square root and cube root functions",
   "skills": "2.07",
   "topic": "Graphs",
   "uses": [
    1,
    5
   ],
   "goal": "Plot the key points and state the domain and range.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t2-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the domain of $f(x) = \\sqrt{x - 4}$?",
     "opts": [
      {
       "t": "$x > 4$",
       "fb": "$x = 4$ is allowed, since $\\sqrt0 = 0$.",
       "ok": false,
       "y": "Left out the end value. $\\sqrt0 = 0$ is a real number, so $x = 4$ is allowed."
      },
      {
       "t": "$x \\ge 4$",
       "fb": "The radicand must not be negative.",
       "ok": true
      },
      {
       "t": "All real numbers",
       "fb": "A square root of a negative number is not real.",
       "ok": false,
       "y": "Forgot that a square root limits what can go inside it."
      },
      {
       "t": "$x \\ge -4$",
       "fb": "$x - 4 \\ge 0$ gives $x \\ge 4$.",
       "ok": false,
       "y": "Got the sign of $4$ wrong. At $x = 0$ the number under the root is $-4$."
      }
     ],
     "sol": [
      {
       "p": "A square root accepts only a radicand that is zero or more. Apply that to everything under the root."
      },
      {
       "w": "$x - 4 \\ge 0$",
       "r": "Require the radicand to be at least $0$.",
       "rules": [
        [
         "Even root domain",
         "an even root needs $\\text{radicand} \\ge 0$",
         "the radicand is $x - 4$"
        ]
       ]
      },
      {
       "w": "$x \\ge 4$",
       "r": "Add $4$ to both sides."
      },
      {
       "f": "[[plot -1 12 -2 4 | grid | root 1,4,0 | pt 4,0 nw (4, 0)]]",
       "c": "The graph starts at x = 4."
      },
      {
       "k": "$x = 4$ gives $\\sqrt{0} = 0$, which works, but $x = 3$ gives $\\sqrt{-1}$, which does not."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the domain of $g(x) = \\sqrt[3]{x + 2}$?",
     "opts": [
      {
       "t": "$x \\ge 2$",
       "fb": "Neither the sign nor the rule is right.",
       "ok": false,
       "y": "Used the square root condition and also got the sign of $2$ wrong."
      },
      {
       "t": "$x > 0$",
       "fb": "Negative inputs are fine.",
       "ok": false,
       "y": "Ruled out negative inputs, but $x = -10$ gives $\\sqrt[3]{-8} = -2$."
      },
      {
       "t": "All real numbers",
       "fb": "Cube roots accept negative inputs.",
       "ok": true
      },
      {
       "t": "$x \\ge -2$",
       "fb": "That is the rule for square roots.",
       "ok": false,
       "y": "Used the square root condition. An odd root does not need a radicand of $0$ or more."
      }
     ],
     "sol": [
      {
       "p": "Look at the index first. This is a cube root, so ask whether any number is forbidden inside it."
      },
      {
       "w": "$\\sqrt[3]{-10 + 2} = \\sqrt[3]{-8} = -2$",
       "r": "Test a negative radicand, using $x = -10$.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$n = 3$, $a = -8$, $b = -2$"
        ]
       ]
      },
      {
       "w": "All real numbers",
       "r": "Conclude that no value of $x$ is ruled out."
      },
      {
       "f": "[[plot -10 8 -4 4 | grid | root 1,-2,0,3 | pt -2,0 nw (−2, 0)]]",
       "c": "The graph goes on forever in both directions."
      },
      {
       "k": "Pick any number $c$. Then $x = c - 2$ puts $c$ under the root, and $c$ has a cube root."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which graph starts at $(-1, 2)$ and rises to the right?",
     "opts": [
      {
       "t": "$y = \\sqrt{x + 2} - 1$",
       "fb": "It starts at $(-2, -1)$.",
       "ok": false,
       "y": "Swapped the two shifts. The inside number moves across and the outside number moves up."
      },
      {
       "t": "$y = -\\sqrt{x + 1} + 2$",
       "fb": "It falls to the right.",
       "ok": false,
       "y": "Has the right start, but the minus sign in front makes the graph fall."
      },
      {
       "t": "$y = \\sqrt{x + 1} + 2$",
       "fb": "The start is where the radicand is $0$.",
       "ok": true
      },
      {
       "t": "$y = \\sqrt{x - 1} + 2$",
       "fb": "It starts at $(1, 2)$.",
       "ok": false,
       "y": "Read the sign inside backwards, which puts the start at $(1, 2)$."
      }
     ],
     "sol": [
      {
       "p": "A square root graph starts where the radicand is zero, and the sign in front of the root says whether it rises."
      },
      {
       "w": "$x + 1 = 0$ gives $x = -1$, and then $y = 2$",
       "r": "Find the starting point of $y = \\sqrt{x + 1} + 2$.",
       "rules": [
        [
         "Square root graph",
         "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
         "$h = -1$, $k = 2$"
        ]
       ]
      },
      {
       "w": "The number in front of the root is $+1$, so the graph rises",
       "r": "Check the direction of the curve."
      },
      {
       "f": "[[plot -3 9 -1 7 | grid | root 1,-1,2 | pt -1,2 w (−1, 2)]]",
       "c": ""
      },
      {
       "k": "At $x = 3$ the value is $\\sqrt4 + 2 = 4$, to the right of the start and higher."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Table and graph",
     "stem": "$f(x) = 2\\sqrt{x + 5} - 3$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Complete a table for $x = -5, -4, -1, 4$.",
       "sol": [
        {
         "p": "Each given $x$ makes $x + 5$ a square number, so every square root comes out exactly."
        },
        {
         "w": "$f(-5) = 2\\sqrt0 - 3 = -3$ and $f(-4) = 2\\sqrt1 - 3 = -1$",
         "r": "Add $5$, take the root, double it and subtract $3$.",
         "m": "M1"
        },
        {
         "w": "$f(-1) = 2\\sqrt4 - 3 = 1$ and $f(4) = 2\\sqrt9 - 3 = 3$",
         "r": "Do the same for the other two values.",
         "m": "A1"
        },
        {
         "k": "The outputs go up in $2$s, matching roots $0, 1, 2, 3$ that are each doubled."
        }
       ],
       "ans": "$-3, -1, 1, 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch the graph.\n\n[[plot -6 6 -4 5 | grid]]",
       "sol": [
        {
         "p": "Use the starting point and the table from part (a), then draw a smooth curve that flattens."
        },
        {
         "w": "Start at $(-5, -3)$ and rise, getting flatter",
         "r": "Mark where the radicand is zero and picture the square root shape.",
         "m": "M1",
         "rules": [
          [
           "Square root graph",
           "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
           "$h = -5$, $k = -3$"
          ]
         ]
        },
        {
         "w": "[[plot -6 6 -4 5 | grid | root 2,-5,-3 | pt -5,-3 e (−5, −3) | pt -4,-1 e (−4, −1) | pt -1,1 nw (−1, 1) | pt 4,3 nw (4, 3)]]",
         "r": "Draw through the table points.",
         "m": "A1"
        },
        {
         "k": "Each rise of $2$ takes a longer step across, $1$, then $3$, then $5$, so the curve flattens."
        }
       ],
       "ans": "A root curve from $(-5,-3)$ through $(-4,-1)$, $(-1,1)$, $(4,3)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "State the domain and range.",
       "sol": [
        {
         "p": "The domain comes from the radicand. The range starts at the smallest value a square root can take."
        },
        {
         "w": "Domain $x \\ge -5$",
         "r": "Require $x + 5 \\ge 0$.",
         "m": "A1",
         "rules": [
          [
           "Even root domain",
           "an even root needs $\\text{radicand} \\ge 0$",
           "the radicand is $x + 5$"
          ]
         ]
        },
        {
         "w": "Range $y \\ge -3$",
         "r": "Use $\\sqrt{x + 5} \\ge 0$, so the lowest output is $2(0) - 3$.",
         "m": "A1"
        },
        {
         "k": "The sketch begins at $(-5, -3)$ and only goes right and up from there."
        }
       ],
       "ans": "Domain $x \\ge -5$, range $y \\ge -3$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t2-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A cube root",
     "stem": "$g(x) = 2\\sqrt[3]{x - 1}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Complete a table for $x = -7, 0, 1, 2, 9$.",
       "sol": [
        {
         "p": "The given $x$ values make $x - 1$ a perfect cube, so each cube root is a whole number."
        },
        {
         "w": "$g(-7) = 2\\sqrt[3]{-8} = -4$, $g(0) = 2\\sqrt[3]{-1} = -2$ and $g(1) = 0$",
         "r": "Subtract $1$, take the cube root, then double.",
         "m": "M1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$n = 3$"
          ]
         ]
        },
        {
         "w": "$g(2) = 2\\sqrt[3]{1} = 2$ and $g(9) = 2\\sqrt[3]{8} = 4$",
         "r": "Do the same for the inputs above $1$.",
         "m": "A1"
        },
        {
         "k": "The values match in pairs about $x = 1$: $-4$ with $4$, and $-2$ with $2$."
        }
       ],
       "ans": "$-4, -2, 0, 2, 4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the domain and range, and sketch the graph.\n\n[[plot -8 10 -6 6 | grid]]",
       "sol": [
        {
         "p": "An odd root has no restriction. Plot the points from part (a) and join them in an S shape."
        },
        {
         "w": "All real $x$ and all real $y$",
         "r": "Note that a cube root accepts and gives every real number.",
         "m": "A1"
        },
        {
         "w": "[[plot -8 10 -6 6 | grid | root 2,1,0,3 | pt -7,-4 se (−7, −4) | pt 0,-2 e (0, −2) | pt 1,0 se (1, 0) | pt 2,2 nw (2, 2) | pt 9,4 nw (9, 4)]]",
         "r": "Join the points with an S-shaped curve.",
         "m": "A1"
        },
        {
         "k": "A half turn about the middle point $(1, 0)$ should leave the curve looking the same."
        }
       ],
       "ans": "Domain and range all real numbers"
      }
     ],
     "marks": 4
    },
    {
     "id": "t2-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Reflect and shift",
     "stem": "$h(x) = -\\sqrt{4 - x} + 1$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the domain, range and starting point.",
       "sol": [
        {
         "p": "The $x$ inside has a minus sign, so expect the graph to run to the left. The minus in front flips it downwards."
        },
        {
         "w": "$4 - x \\ge 0$ gives $x \\le 4$",
         "r": "Require the radicand to be $0$ or more. Dividing by $-1$ reverses the sign.",
         "m": "M1",
         "rules": [
          [
           "Even root domain",
           "an even root needs $\\text{radicand} \\ge 0$",
           "the radicand is $4 - x$"
          ]
         ]
        },
        {
         "w": "Starting point $(4, 1)$",
         "r": "Put $x = 4$, where the radicand is zero, into $h$.",
         "m": "A1"
        },
        {
         "w": "Range $y \\le 1$",
         "r": "Taking away a root that is $0$ or more can only lower the $1$.",
         "m": "A1"
        },
        {
         "k": "Try $x = 0$: $h(0) = -2 + 1 = -1$, which is left of $4$ and below $1$."
        }
       ],
       "ans": "Domain $x \\le 4$, range $y \\le 1$, start $(4, 1)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the $x$-intercept.",
       "sol": [
        {
         "p": "An $x$-intercept is where the output is zero. Get the root alone before squaring."
        },
        {
         "w": "$\\sqrt{4 - x} = 1$",
         "r": "Set $h(x) = 0$ and move the root to the other side.",
         "m": "M1"
        },
        {
         "w": "$x = 3$",
         "r": "Square both sides to get $4 - x = 1$.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 6 -4 4 | grid | fn 1-sqrt(4-x) ; -8 4 | pt 4,1 n (4, 1) | pt 3,0 se (3, 0)]]",
         "c": ""
        },
        {
         "k": "Substitute back: $h(3) = -\\sqrt{1} + 1 = 0$."
        }
       ],
       "ans": "$(3, 0)$"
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
   "title": "Transformations",
   "skills": "2.08",
   "topic": "Graphs",
   "uses": [
    7
   ],
   "goal": "Read a, b, h and k in $y = a f(b(x - h)) + k$ and describe each change.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t2-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In $y = f(x - 3) + 2$, how is the graph of $f$ moved?",
     "opts": [
      {
       "t": "$3$ right and $2$ down",
       "fb": "The outside $+2$ moves up.",
       "ok": false,
       "y": "Read the outside $+2$ as a move down."
      },
      {
       "t": "$3$ left and $2$ up",
       "fb": "The inside sign is opposite to the direction.",
       "ok": false,
       "y": "Took the sign inside at face value. $x - 3$ moves the graph right."
      },
      {
       "t": "$2$ right and $3$ up",
       "fb": "The numbers are swapped.",
       "ok": false,
       "y": "Swapped which number is the sideways move."
      },
      {
       "t": "$3$ right and $2$ up",
       "fb": "$x - h$ shifts right by $h$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The number inside the bracket moves the graph across, and the number outside moves it up or down."
      },
      {
       "w": "$h = 3$ and $k = 2$",
       "r": "Match the equation with $y = f(x - h) + k$.",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "$a = 1$, $b = 1$, $h = 3$, $k = 2$"
        ]
       ],
       "y": "At $x = 3$ the bracket is $0$, so what happened at $0$ now happens $3$ to the right."
      },
      {
       "f": "[[plot -3 8 -1 9 | fd x^2 | fn (x-3)^2+2 | arr 0,0 2.8,1.9 | pt 3,2 s]]",
       "c": "An example with f(x) = x². The dashed graph moves 3 right and 2 up."
      },
      {
       "k": "With $f(x) = x^2$, the lowest point moves from $(0, 0)$ to $(3, 2)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p8-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What does $y = f(2x)$ do to the graph of $y = f(x)$?",
     "opts": [
      {
       "t": "Shift right $2$",
       "fb": "Shifts use addition.",
       "ok": false,
       "y": "Confused multiplying with adding. $f(x - 2)$ is a shift right by $2$."
      },
      {
       "t": "Horizontal stretch by factor $2$",
       "fb": "A larger $b$ compresses.",
       "ok": false,
       "y": "Expected a larger number to stretch. Inside the function it squeezes."
      },
      {
       "t": "Horizontal shrink by factor $\\tfrac12$",
       "fb": "The inside factor works in reverse.",
       "ok": true
      },
      {
       "t": "Vertical stretch by factor $2$",
       "fb": "The $2$ is inside the function.",
       "ok": false,
       "y": "Treated the inside factor as outside. $y = 2f(x)$ stretches vertically."
      }
     ],
     "sol": [
      {
       "p": "The $2$ acts on $x$ before $f$ does, so it changes the graph sideways, in the opposite way to how it looks."
      },
      {
       "w": "The point at $x = a$ moves to $x = \\dfrac{a}{2}$",
       "r": "Find which input of the new graph gives the old value $f(a)$.",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "$b = 2$"
        ]
       ],
       "y": "$f\\left(2 \\cdot \\dfrac a2\\right) = f(a)$, so each height appears at half the old $x$ value."
      },
      {
       "f": "[[plot -5 5 -3 3 | fd x^3/4-x | fn (2x)^3/4-2x]]",
       "c": "An example. The solid graph y = f(2x) is half as wide as the dashed graph y = f(x)."
      },
      {
       "k": "If $f(x) = x - 4$, the zero is at $4$, while $f(2x) = 2x - 4$ has its zero at $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p8-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which transformation reflects a graph in the $x$-axis?",
     "opts": [
      {
       "t": "$y = -f(x)$",
       "fb": "Every output changes sign.",
       "ok": true
      },
      {
       "t": "$y = f(x) - 1$",
       "fb": "That shifts down.",
       "ok": false,
       "y": "Subtracted $1$, which moves the graph down without flipping it."
      },
      {
       "t": "$y = |f(x)|$",
       "fb": "That folds only the negative part.",
       "ok": false,
       "y": "Flips only the parts below the axis. Parts above it stay where they are."
      },
      {
       "t": "$y = f(-x)$",
       "fb": "That reflects in the $y$-axis.",
       "ok": false,
       "y": "Changed the sign of the input, which reflects in the $y$-axis."
      }
     ],
     "sol": [
      {
       "p": "A reflection in the $x$-axis turns each height upside down and leaves $x$ alone."
      },
      {
       "w": "$(x, y) \\to (x, -y)$",
       "r": "Change the sign of every output and keep every input.",
       "rules": [
        [
         "Reflection in the x-axis",
         "$y = -f(x)$",
         ""
        ]
       ]
      },
      {
       "f": "[[plot -3 6 -5 5 | fd (x-2)^2/2+1 | fn -(x-2)^2/2-1]]",
       "c": "An example. The dashed graph y = f(x) is reflected in the x-axis."
      },
      {
       "k": "A point such as $(2, 3)$ goes to $(2, -3)$, the same distance below the axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Describe",
     "stem": "$f(x) = \\sqrt{x}$ and $g(x) = -3\\sqrt{x - 4} + 2$",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Describe the transformations that take the graph of $f$ to $g$.",
       "sol": [
        {
         "p": "Compare $g$ with $a\\,f(x - h) + k$. The value of $a$ gives the flip and stretch, and $h$ and $k$ give the shifts."
        },
        {
         "w": "Reflection in the $x$-axis",
         "r": "Look at the sign of $a = -3$, which is negative.",
         "m": "A1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "$a = -3$, $h = 4$, $k = 2$"
          ]
         ]
        },
        {
         "w": "Vertical stretch by factor $3$",
         "r": "Use the size of $a$ without its sign.",
         "m": "A1"
        },
        {
         "w": "Shift $4$ right",
         "r": "Read $h$ from $x - 4$.",
         "m": "A1"
        },
        {
         "w": "Shift $2$ up",
         "r": "Read $k$ from the $+2$ outside the root.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 12 -8 5 | grid | fd sqrt(x) | root -3,4,2 | pt 4,2 ne (4, 2)]]",
         "c": "The dashed graph is f and the solid graph is g."
        },
        {
         "k": "The point $(1, 1)$ on $f$ should land at $(5, -1)$, and $g(5) = -3 + 2 = -1$."
        }
       ],
       "ans": "Reflect in $x$-axis, stretch by $3$, move $4$ right and $2$ up"
      }
     ],
     "marks": 4
    },
    {
     "id": "t2-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Image points",
     "stem": "The point $(9, 4)$ is on the graph of $y = f(x)$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find its image on $g(x) = -3f(x + 2) + 1$.",
       "sol": [
        {
         "p": "The input given to $f$ must still be $9$. Find the new $x$ from that, then change the old $y$."
        },
        {
         "w": "$x + 2 = 9$ gives $x = 7$",
         "r": "Make the inside of $f$ equal to the old input.",
         "m": "M1"
        },
        {
         "w": "$y = -3(4) + 1 = -11$",
         "r": "Multiply the old $y$ by $-3$, then add $1$.",
         "m": "M1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "$a = -3$, $h = -2$, $k = 1$"
          ]
         ]
        },
        {
         "w": "$(7, -11)$",
         "r": "Write the new point.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 12 -13 7 | grid | pt 9,4 ne (9, 4) | pt 7,-11 w (7, −11) | arr 9,4 7.05,-10.6]]",
         "c": ""
        },
        {
         "k": "Substitute $x = 7$: $g(7) = -3f(9) + 1 = -3(4) + 1 = -11$."
        }
       ],
       "ans": "$(7, -11)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Describe the transformations from $f(x) = \\sqrt[3]{x}$ to $g(x) = \\sqrt[3]{-3(x - 5)}$.",
       "sol": [
        {
         "p": "The inside is already written as $b(x - h)$. Anything inside the root changes the graph sideways."
        },
        {
         "w": "Reflection in the $y$-axis",
         "r": "Look at the sign of $b = -3$, which is negative.",
         "m": "A1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "$b = -3$, $h = 5$"
          ]
         ]
        },
        {
         "w": "Horizontal shrink by factor $\\tfrac13$",
         "r": "Use the reciprocal of the size of $b$.",
         "m": "A1"
        },
        {
         "w": "Shift $5$ right",
         "r": "Read $h$ from $x - 5$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 12 -4 4 | grid | root 1,0,0,3 | root -1.4422,5,0,3 | pt 5,0 ne (5, 0) | pt 0,0 nw]]",
         "c": "The graph of f passes through (0, 0) and the graph of g passes through (5, 0)."
        },
        {
         "k": "$g(4) = \\sqrt[3]{3}$ is positive although $4$ is left of the center at $5$, which shows the reflection."
        }
       ],
       "ans": "Reflect in $y$-axis, shrink horizontally by $\\tfrac13$, move $5$ right"
      }
     ],
     "marks": 6
    },
    {
     "id": "t2-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Polynomial transformations",
     "stem": "$f(x) = x^3 - 4$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Translate the graph $3$ units left, then reflect it in the $y$-axis. Find the new function $g(x)$.",
       "sol": [
        {
         "p": "Apply the two changes in the order given. Each one replaces the $x$ in the current function."
        },
        {
         "w": "Translated: $(x + 3)^3 - 4$",
         "r": "Move $3$ left by writing $x + 3$ in place of $x$.",
         "m": "M1"
        },
        {
         "w": "Reflected: $(-x + 3)^3 - 4$",
         "r": "Reflect in the $y$-axis by writing $-x$ in place of $x$.",
         "m": "M1"
        },
        {
         "w": "$g(x) = -(x - 3)^3 - 4$",
         "r": "Take a factor of $-1$ out of the bracket.",
         "m": "A1",
         "y": "$(-1)^3 = -1$, so with an odd power the minus sign comes out in front."
        },
        {
         "f": "[[plot -6 7 -16 10 | fd x^3-4 | fn -(x-3)^3-4 | pt 0,-4 w (0, −4) | pt 3,-4 n (3, −4)]]",
         "c": "The dashed graph is f and the solid graph is g."
        },
        {
         "k": "The point $(0, -4)$ moves to $(-3, -4)$ and reflects to $(3, -4)$, and $g(3) = -4$."
        }
       ],
       "ans": "$g(x) = -(x - 3)^3 - 4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $g(x)$ in standard form.",
       "sol": [
        {
         "p": "Standard form means expanding the cube and then collecting like terms."
        },
        {
         "w": "$-(x^3 - 9x^2 + 27x - 27) - 4$",
         "r": "Expand the cubed bracket, keeping the minus sign outside.",
         "m": "M1",
         "rules": [
          [
           "Cube of a binomial",
           "$(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$",
           "$a = x$, $b = 3$"
          ]
         ]
        },
        {
         "w": "$-x^3 + 9x^2 - 27x + 23$",
         "r": "Change every sign inside, then combine $27$ and $-4$.",
         "m": "A1"
        },
        {
         "k": "Both forms should agree at $x = 0$: the new one gives $23$, and $-(-3)^3 - 4 = 23$."
        }
       ],
       "ans": "$-x^3 + 9x^2 - 27x + 23$"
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
   "title": "Writing transformed functions",
   "skills": "2.09",
   "topic": "Graphs",
   "uses": [
    8
   ],
   "goal": "Turn a graph or a description into an equation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t2-p9-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To write the equation of a shifted square root graph, what do you find first?",
     "opts": [
      {
       "t": "The slope",
       "fb": "A root curve has no single slope.",
       "ok": false,
       "y": "A single slope belongs to a straight line. This curve keeps getting flatter."
      },
      {
       "t": "The $y$-intercept",
       "fb": "It may not exist.",
       "ok": false,
       "y": "A curve that starts right of the $y$-axis never crosses it, so this may not exist."
      },
      {
       "t": "The starting point $(h, k)$",
       "fb": "It gives the two shifts.",
       "ok": true
      },
      {
       "t": "The domain length",
       "fb": "The domain has no end.",
       "ok": false,
       "y": "The domain goes on forever, so it has no length to measure."
      }
     ],
     "sol": [
      {
       "p": "The equation has two shifts and one stretch. Ask which feature of the graph gives away the shifts."
      },
      {
       "w": "$y = a\\sqrt{x - h} + k$",
       "r": "Write the general equation for a shifted square root.",
       "rules": [
        [
         "Square root graph",
         "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
         ""
        ]
       ]
      },
      {
       "w": "Read the start of the curve for $h$ and $k$, then use another point for $a$",
       "r": "Decide the order of work."
      },
      {
       "k": "Once $h$ and $k$ are known, one more point leaves a single unknown, so $a$ can be found."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p9-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$\\sqrt{x}$ is shifted $5$ down and reflected in the $x$-axis, in that order. What results?",
     "opts": [
      {
       "t": "$y = \\sqrt{-x} - 5$",
       "fb": "That reflects in the $y$-axis.",
       "ok": false,
       "y": "Put the minus sign inside the root, which reflects in the $y$-axis."
      },
      {
       "t": "$y = -\\sqrt{x} + 5$",
       "fb": "Reflect $\\sqrt x - 5$: every sign changes.",
       "ok": true
      },
      {
       "t": "$y = \\sqrt{x} + 5$",
       "fb": "The reflection was not applied to the root.",
       "ok": false,
       "y": "Flipped the sign of the shift but not of the root."
      },
      {
       "t": "$y = -\\sqrt{x} - 5$",
       "fb": "The reflection also flips the shift.",
       "ok": false,
       "y": "Reflected the root term but not the $-5$. A reflection changes the sign of every term."
      }
     ],
     "sol": [
      {
       "p": "Make the two changes in order, and let the reflection act on the whole of the shifted function."
      },
      {
       "w": "$\\sqrt{x} - 5$",
       "r": "Shift down by subtracting $5$."
      },
      {
       "w": "$-(\\sqrt x - 5) = -\\sqrt x + 5$",
       "r": "Reflect by multiplying the whole function by $-1$.",
       "rules": [
        [
         "Reflection in the x-axis",
         "$y = -f(x)$",
         ""
        ]
       ]
      },
      {
       "f": "[[plot -1 10 -7 7 | grid | fd sqrt(x) | root -1,0,5 | pt 0,5 e (0, 5)]]",
       "c": "The dashed graph is y = √x."
      },
      {
       "k": "At $x = 0$ the shifted graph is at $-5$, and the reflection puts it at $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p9-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A curve starts at $(0, 0)$ and passes through $(4, 6)$. Which fits?",
     "opts": [
      {
       "t": "$y = 6\\sqrt{x}$",
       "fb": "It gives $12$.",
       "ok": false,
       "y": "Used the height $6$ as the stretch and forgot that $\\sqrt4 = 2$."
      },
      {
       "t": "$y = 2\\sqrt{x}$",
       "fb": "It gives $4$ at $x = 4$.",
       "ok": false,
       "y": "Gives only $4$ at $x = 4$, because the stretch is too small."
      },
      {
       "t": "$y = \\sqrt{x} + 4$",
       "fb": "It starts at $(0, 4)$.",
       "ok": false,
       "y": "Passes through $(4, 6)$, but it starts at $(0, 4)$ instead of the origin."
      },
      {
       "t": "$y = 3\\sqrt{x}$",
       "fb": "$3 \\times 2 = 6$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The curve starts at the origin, so there are no shifts. Only the stretch is unknown, and the other point gives it."
      },
      {
       "w": "$6 = a\\sqrt4$",
       "r": "Substitute $(4, 6)$ into $y = a\\sqrt{x}$.",
       "rules": [
        [
         "Square root graph",
         "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
         "$h = 0$, $k = 0$"
        ]
       ]
      },
      {
       "w": "$6 = 2a$, so $a = 3$",
       "r": "Replace $\\sqrt4$ with $2$ and divide by $2$."
      },
      {
       "f": "[[plot -1 9 -1 9 | grid | root 3,0,0 | pt 4,6 nw (4, 6) | pt 0,0 se]]",
       "c": ""
      },
      {
       "k": "The equation $y = 3\\sqrt{x}$ gives $0$ at $x = 0$ and $6$ at $x = 4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "From a description",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The graph of $f(x) = \\sqrt{x}$ is stretched vertically by $4$, then moved $2$ right and $3$ down. Write $g(x)$.",
       "sol": [
        {
         "p": "Build the new function one change at a time, in the order the question gives."
        },
        {
         "w": "$4\\sqrt{x}$ after the stretch",
         "r": "Multiply every output by $4$.",
         "m": "M1"
        },
        {
         "w": "$4\\sqrt{x - 2}$ after the shift right",
         "r": "Write $x - 2$ in place of $x$.",
         "m": "M1"
        },
        {
         "w": "$g(x) = 4\\sqrt{x - 2} - 3$",
         "r": "Shift down by subtracting $3$ from the output.",
         "m": "A1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "$a = 4$, $h = 2$, $k = -3$"
          ]
         ]
        },
        {
         "f": "[[plot -1 12 -4 10 | grid | root 4,2,-3 | pt 2,-3 e (2, −3)]]",
         "c": ""
        },
        {
         "k": "Follow the point $(1, 1)$: it goes to $(1, 4)$, then $(3, 4)$, then $(3, 1)$, and $g(3) = 1$."
        }
       ],
       "ans": "$g(x) = 4\\sqrt{x-2} - 3$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t2-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From a graph",
     "stem": "The graph of $g$, a transformation of $f(x) = \\sqrt{x}$, is shown.\n\n[[plot -5 6 -2 6 | root 1,-3,0 | @ -3,0 -2,1 1,2]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write a rule for $g$.",
       "sol": [
        {
         "p": "The start of the curve gives both shifts. A marked point then fixes the stretch."
        },
        {
         "w": "Start point $(-3, 0)$ gives $h = -3$ and $k = 0$",
         "r": "Read where the curve begins.",
         "m": "M1",
         "rules": [
          [
           "Square root graph",
           "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
           "$h = -3$, $k = 0$"
          ]
         ]
        },
        {
         "w": "$1 = a\\sqrt{-2 + 3}$, so $a = 1$",
         "r": "Substitute the point $(-2, 1)$.",
         "m": "M1"
        },
        {
         "w": "$g(x) = \\sqrt{x + 3}$",
         "r": "Put $a$, $h$ and $k$ into the equation.",
         "m": "A1"
        },
        {
         "k": "The third marked point fits: $\\sqrt{1 + 3} = 2$, and $(1, 2)$ is on the graph."
        }
       ],
       "ans": "$g(x) = \\sqrt{x+3}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The graph of $k$, a transformation of $\\sqrt[3]{x}$, passes through $(-1, -4)$, $(0, 0)$ and $(1, 4)$. Write a rule for $k$.\n\n[[plot -4 4 -6 6 | grid | dots -1,-4 0,0 1,4]]",
       "sol": [
        {
         "p": "The three points are symmetric about the origin, which is where an unshifted cube root has its center."
        },
        {
         "w": "Center $(0, 0)$, so there are no shifts",
         "r": "Find the middle of the S shape.",
         "m": "M1"
        },
        {
         "w": "$4 = a\\sqrt[3]{1}$",
         "r": "Substitute $(1, 4)$ into $k(x) = a\\sqrt[3]{x}$.",
         "m": "M1"
        },
        {
         "w": "$k(x) = 4\\sqrt[3]{x}$",
         "r": "Use $\\sqrt[3]{1} = 1$, so $a = 4$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 4 -6 6 | grid | root 4,0,0,3 | dots -1,-4 0,0 1,4]]",
         "c": ""
        },
        {
         "k": "Test the third point: $k(-1) = 4(-1) = -4$."
        }
       ],
       "ans": "$k(x) = 4\\sqrt[3]{x}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t2-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Reflected curve",
     "stem": "The graph of $p$ starts at $(4, 3)$, goes left and down, and passes through $(0, -1)$. $p(x) = a\\sqrt{b(x - h)} + k$ with $b = -1$.\n\n[[plot -6 6 -4 5 | grid | fn 3-2sqrt(4-x) ; -6 4 | pt 4,3 n (4, 3) | pt 0,-1 e (0, −1)]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $p(x)$.",
       "sol": [
        {
         "p": "The starting point gives $h$ and $k$, and $b$ is given. That leaves only $a$, so use the other labeled point."
        },
        {
         "w": "$h = 4$ and $k = 3$",
         "r": "Read the starting point $(4, 3)$.",
         "m": "M1A1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "$f(x) = \\sqrt{x}$ with $b = -1$, $h = 4$, $k = 3$"
          ]
         ]
        },
        {
         "w": "$-1 = a\\sqrt{-(0 - 4)} + 3$",
         "r": "Substitute the point $(0, -1)$.",
         "m": "M1"
        },
        {
         "w": "$p(x) = -2\\sqrt{4 - x} + 3$",
         "r": "Use $\\sqrt4 = 2$, so $2a = -4$ and $a = -2$. Write the equation.",
         "m": "A1"
        },
        {
         "k": "At $x = 3$ the value is $-2 + 3 = 1$, between the ends $-1$ and $3$, as the graph shows."
        }
       ],
       "ans": "$p(x) = -2\\sqrt{4-x}+3$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 10,
   "title": "Solving radical equations",
   "skills": "2.10",
   "topic": "Equations",
   "uses": [
    3,
    5
   ],
   "goal": "Isolate the root, raise to a power, and check every answer.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t2-p10-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the first step to solve $\\sqrt{2x - 1} + 3 = 8$?",
     "opts": [
      {
       "t": "Subtract $3$ from both sides",
       "fb": "Isolate the radical before squaring.",
       "ok": true
      },
      {
       "t": "Divide by $2$",
       "fb": "The $2$ is inside the root.",
       "ok": false
      },
      {
       "t": "Add $1$",
       "fb": "The $1$ is also inside.",
       "ok": false
      },
      {
       "t": "Square both sides now",
       "fb": "This leaves a middle term with a root.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt{2x - 1} = 5$",
       "r": "Isolate the root."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p10-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why must you check answers after squaring?",
     "opts": [
      {
       "t": "The calculator may be wrong",
       "fb": "The issue is in the algebra.",
       "ok": false
      },
      {
       "t": "Squaring can create solutions that do not satisfy the original",
       "fb": "$a^2 = b^2$ allows $a = -b$.",
       "ok": true
      },
      {
       "t": "Squaring loses solutions",
       "fb": "It adds them instead.",
       "ok": false
      },
      {
       "t": "Roots are always negative",
       "fb": "The principal root is never negative.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3 = -3$ is false, but $9 = 9$",
       "r": "Squaring hides the sign."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p10-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "How many solutions has $\\sqrt{x + 2} = -4$?",
     "opts": [
      {
       "t": "All $x \\ge -2$",
       "fb": "The equation is never true.",
       "ok": false
      },
      {
       "t": "None",
       "fb": "A square root is never negative.",
       "ok": true
      },
      {
       "t": "One, $x = 14$",
       "fb": "$\\sqrt{16} = 4$, not $-4$.",
       "ok": false
      },
      {
       "t": "Two",
       "fb": "A root has one value.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 10 -6 5 | root 1,-2,0 | dash 0,-4]]",
       "c": "A square root is never negative, so the graph never reaches y = −4."
      },
      {
       "w": "$\\sqrt{x+2} \\ge 0$",
       "r": "The left side cannot equal a negative number."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One root",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $3\\sqrt{x + 5} - 2 = 10$.",
       "sol": [
        {
         "w": "$\\sqrt{x + 5} = 4$",
         "r": "Add $2$ and divide by $3$.",
         "m": "M1"
        },
        {
         "w": "$x + 5 = 16$",
         "r": "Square both sides.",
         "m": "M1"
        },
        {
         "w": "$x = 11$, which checks: $3(4) - 2 = 10$",
         "r": "Substitute back.",
         "m": "A1"
        },
        {
         "f": "[[plot -7 16 -4 14 | root 3,-5,-2 | dash 0,10 | pt 11,10 n (11, 10)]]",
         "c": ""
        }
       ],
       "ans": "$x = 11$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $\\sqrt[3]{2x - 7} + 8 = 11$.",
       "sol": [
        {
         "w": "$\\sqrt[3]{2x - 7} = 3$",
         "r": "Subtract $8$.",
         "m": "M1"
        },
        {
         "w": "$2x - 7 = 27$",
         "r": "Cube both sides.",
         "m": "M1"
        },
        {
         "w": "$x = 17$",
         "r": "Add $7$, then halve.",
         "m": "A1"
        }
       ],
       "ans": "$x = 17$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t2-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Check the answers",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $\\sqrt{x + 3} = x - 3$.",
       "sol": [
        {
         "w": "$x + 3 = x^2 - 6x + 9$",
         "r": "Square both sides.",
         "m": "M1"
        },
        {
         "w": "$x^2 - 7x + 6 = 0$, so $(x - 1)(x - 6) = 0$",
         "r": "Move every term to one side and factor.",
         "m": "M1A1"
        },
        {
         "w": "$x = 6$ only; $x = 1$ gives $2 = -2$",
         "r": "Check both in the original.",
         "m": "R1"
        },
        {
         "f": "[[plot -4 9 -4 5 | grid | root 1,-3,0 | dash 1,-3 | pt 6,3 se (6, 3) | open 1,-2]]",
         "c": "The curve and the line meet only at x = 6. At x = 1 the line is below the x-axis, so x = 1 is not a solution."
        }
       ],
       "ans": "$x = 6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t2-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two roots",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Solve $\\sqrt{2x + 3} - \\sqrt{x + 1} = 1$.",
       "sol": [
        {
         "w": "$2x + 3 = 1 + 2\\sqrt{x + 1} + x + 1$",
         "r": "Write $\\sqrt{2x+3} = 1 + \\sqrt{x+1}$, then square.",
         "m": "M1"
        },
        {
         "w": "$x + 1 = 2\\sqrt{x + 1}$",
         "r": "Collect the other terms.",
         "m": "M1"
        },
        {
         "w": "$(x + 1)^2 = 4(x + 1)$",
         "r": "Square again.",
         "m": "M1"
        },
        {
         "w": "$(x + 1)(x - 3) = 0$",
         "r": "Factor out $x + 1$.",
         "m": "A1"
        },
        {
         "w": "$x = -1$ and $x = 3$ both check",
         "r": "Substitute each into the original.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 8 -1 3 | grid | fn sqrt(2x+3)-sqrt(x+1) ; -1 8 | dash 0,1 | pt -1,1 nw x = −1 | pt 3,1 n x = 3]]",
         "c": ""
        }
       ],
       "ans": "$x = -1$ or $x = 3$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 11,
   "title": "Radical inequalities",
   "skills": "2.11",
   "topic": "Equations",
   "uses": [
    10
   ],
   "goal": "Solve the inequality and keep inside the domain.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t2-p11-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Before solving $\\sqrt{x - 3} < 5$, what must you record?",
     "opts": [
      {
       "t": "That $x$ is positive",
       "fb": "Only $x - 3 \\ge 0$ matters.",
       "ok": false
      },
      {
       "t": "The domain $x \\ge 3$",
       "fb": "The radicand cannot be negative.",
       "ok": true
      },
      {
       "t": "Nothing",
       "fb": "The domain limits the answer.",
       "ok": false
      },
      {
       "t": "That $x < 5$",
       "fb": "The root equals less than $5$, not $x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 32 -1 7 | root 1,3,0 | dash 0,5 | va 3 | pt 28,5 n (28, 5)]]",
       "c": "The graph starts at x = 3 and stays below y = 5 until x = 28."
      },
      {
       "w": "$x - 3 \\ge 0$",
       "r": "Domain first."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p11-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the solution of $\\sqrt{x - 3} < 5$?",
     "opts": [
      {
       "t": "$x \\ge 3$",
       "fb": "This ignores the inequality.",
       "ok": false
      },
      {
       "t": "$x < 8$",
       "fb": "The $5$ must be squared.",
       "ok": false
      },
      {
       "t": "$3 \\le x < 28$",
       "fb": "Square to get $x < 28$ and keep $x \\ge 3$.",
       "ok": true
      },
      {
       "t": "$x < 28$",
       "fb": "This includes values where the root is undefined.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl 0 32 4 | [3,28)]]",
       "c": ""
      },
      {
       "w": "$0 \\le x - 3 < 25$",
       "r": "Combine the domain and the squared inequality."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p11-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the solution of $\\sqrt{x} > -1$?",
     "opts": [
      {
       "t": "No solution",
       "fb": "Roots are never negative, so all qualify.",
       "ok": false
      },
      {
       "t": "$x > 1$",
       "fb": "Do not square a negative right side.",
       "ok": false
      },
      {
       "t": "$x \\ge 0$",
       "fb": "Every defined root is greater than $-1$.",
       "ok": true
      },
      {
       "t": "All real $x$",
       "fb": "Negative $x$ is not in the domain.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 9 -3 4 | grid | root 1,0,0 | dash 0,-1]]",
       "c": "The whole graph is above y = −1, and it starts at x = 0."
      },
      {
       "w": "$\\sqrt{x} \\ge 0 > -1$",
       "r": "True on the whole domain."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Square both sides",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $5\\sqrt{x + 2} > 20$.",
       "sol": [
        {
         "w": "$\\sqrt{x + 2} > 4$",
         "r": "Divide by $5$.",
         "m": "M1"
        },
        {
         "w": "$x + 2 > 16$",
         "r": "Square both sides; both are positive.",
         "m": "M1"
        },
        {
         "w": "$x > 14$",
         "r": "This also satisfies $x \\ge -2$.",
         "m": "A1"
        },
        {
         "f": "[[nl 8 20 1 | (14,oo)]]",
         "c": ""
        }
       ],
       "ans": "$x > 14$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t2-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Keep the domain",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $2\\sqrt{x + 6} \\le 10$.",
       "sol": [
        {
         "w": "$\\sqrt{x + 6} \\le 5$",
         "r": "Divide by $2$.",
         "m": "M1"
        },
        {
         "w": "$x \\le 19$",
         "r": "Square: $x + 6 \\le 25$.",
         "m": "A1"
        },
        {
         "w": "$-6 \\le x \\le 19$",
         "r": "Include the domain $x \\ge -6$.",
         "m": "A1"
        },
        {
         "f": "[[nl -10 22 4 | [-6,19]]]",
         "c": ""
        }
       ],
       "ans": "$-6 \\le x \\le 19$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Use a calculator graph to solve $\\sqrt{2x + 1} \\ge x - 1$.",
       "sol": [
        {
         "w": "Graph $y = \\sqrt{2x + 1}$ and $y = x - 1$ and find the intersection",
         "r": "They meet at $x = 4$.",
         "m": "M1"
        },
        {
         "w": "The root graph is above on $-\\tfrac12 \\le x \\le 4$",
         "r": "Include the start of the domain.",
         "m": "A1A1"
        },
        {
         "f": "[[plot -2 7 -3 5 | grid | root 1.4142,-0.5,0 | dash 1,-1 | pt -0.5,0 nw (−½, 0) | pt 4,3 n (4, 3)]]",
         "c": "The curve is on or above the line from x = −½ to x = 4."
        }
       ],
       "ans": "$-\\dfrac12 \\le x \\le 4$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t2-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Cube root",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $\\sqrt[3]{x + 2} \\ge -3$ and $\\sqrt[3]{x+2} < 2$ together.",
       "sol": [
        {
         "w": "$x + 2 \\ge -27$",
         "r": "Cube the first inequality; the order stays.",
         "m": "M1"
        },
        {
         "w": "$x \\ge -29$",
         "r": "Subtract $2$.",
         "m": "A1"
        },
        {
         "w": "$x + 2 < 8$, so $x < 6$",
         "r": "Cube the second inequality.",
         "m": "M1"
        },
        {
         "w": "$-29 \\le x < 6$",
         "r": "Combine the two.",
         "m": "A1"
        },
        {
         "f": "[[nl -32 12 4 | [-29,6)]]",
         "c": ""
        }
       ],
       "ans": "$-29 \\le x < 6$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 12,
   "title": "Vertical and horizontal line tests",
   "skills": "2.12",
   "topic": "Inverses",
   "uses": [],
   "goal": "Test a graph for a function and for a one-to-one function.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t2-p12-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What does the vertical line test check?",
     "opts": [
      {
       "t": "Whether the graph is a function",
       "fb": "Each input has at most one output.",
       "ok": true
      },
      {
       "t": "Whether it is continuous",
       "fb": "Continuity is something else.",
       "ok": false
      },
      {
       "t": "Whether it is increasing",
       "fb": "A test line cannot show that.",
       "ok": false
      },
      {
       "t": "Whether it has an inverse function",
       "fb": "That is the horizontal line test.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4 6 | fn x^2/3-2 | va 2]]",
       "c": "Each vertical line meets the graph of a function at most once."
      },
      {
       "w": "One $x$, one $y$",
       "r": "A vertical line must not meet the graph twice."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p12-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which function passes the horizontal line test?",
     "opts": [
      {
       "t": "$y = 4$",
       "fb": "Every input gives the same output.",
       "ok": false
      },
      {
       "t": "$y = x^2$",
       "fb": "$2$ and $-2$ give the same output.",
       "ok": false
      },
      {
       "t": "$y = x^3$",
       "fb": "Each output comes from only one input.",
       "ok": true
      },
      {
       "t": "$y = |x|$",
       "fb": "Two inputs give each positive output.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 3 -8 8 | fn x^3 | ha 4]]",
       "c": "Each horizontal line meets y = x³ once."
      },
      {
       "w": "$x^3$ always increases",
       "r": "So no horizontal line meets it twice."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p12-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A function fails the horizontal line test. What follows?",
     "opts": [
      {
       "t": "It is not a function",
       "fb": "It may still pass the vertical test.",
       "ok": false
      },
      {
       "t": "It is linear",
       "fb": "Non-horizontal lines pass.",
       "ok": false
      },
      {
       "t": "Its inverse is not a function",
       "fb": "Swapping inputs and outputs gives two outputs for one input.",
       "ok": true
      },
      {
       "t": "It has no inverse relation",
       "fb": "The relation can always be swapped.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 4 -3 8 | fn x^2 | ha 4 | pt -2,4 nw (−2, 4) | pt 2,4 ne (2, 4)]]",
       "c": "An example: two inputs give the output 4, so the inverse would send 4 to both −2 and 2."
      },
      {
       "w": "Two inputs share an output",
       "r": "The reversed relation is not single valued."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Apply the tests",
     "stem": "Consider $y = x^2 - 4$.\n\n[[plot -5 5 -6 8 | 1,0,-4]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is it a function? Is its inverse a function? Explain.",
       "sol": [
        {
         "w": "Yes, it passes the vertical line test",
         "r": "No vertical line meets the graph twice.",
         "m": "R1"
        },
        {
         "w": "The inverse is not a function",
         "r": "Some horizontal lines meet it twice.",
         "m": "R1"
        },
        {
         "f": "[[plot -5 5 -6 8 | 1,0,-4 | ha 3 | pt -2.646,3 nw | pt 2.646,3 ne]]",
         "c": "A horizontal line meets the graph twice."
        }
       ],
       "ans": "Function, but the inverse is not a function"
      }
     ],
     "marks": 2
    },
    {
     "id": "t2-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Ordered pairs",
     "stem": "$R = \\{(1, 4), (2, 5), (3, 4), (4, 7)\\}$\n\n[[map 1 2 3 4 | 4 5 7 | 1>4 2>5 3>4 4>7 | x ; y]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is $R$ a function? Is its inverse a function?",
       "sol": [
        {
         "w": "$R$ is a function",
         "r": "No $x$-value repeats.",
         "m": "R1"
        },
        {
         "w": "The inverse is not",
         "r": "The $y$-value $4$ appears twice.",
         "m": "R1"
        }
       ],
       "ans": "$R$ is a function; its inverse is not"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Remove one pair so that the inverse is also a function.",
       "sol": [
        {
         "w": "Remove $(1, 4)$",
         "r": "The two pairs with output $4$ cannot both stay.",
         "m": "M1"
        },
        {
         "w": "$\\{(2, 5), (3, 4), (4, 7)\\}$",
         "r": "Every output is now different.",
         "m": "A1"
        }
       ],
       "ans": "Remove $(1,4)$ or $(3,4)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t2-p12-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Parameters",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "For which values of $k$ is $f(x) = kx + 3$ one-to-one? Explain.",
       "sol": [
        {
         "w": "If $k \\ne 0$, the graph is a sloping line",
         "r": "It meets each horizontal line once.",
         "m": "M1"
        },
        {
         "w": "If $k = 0$, $f(x) = 3$ for every $x$",
         "r": "It fails the horizontal line test.",
         "m": "M1"
        },
        {
         "w": "$k \\ne 0$",
         "r": "State the condition.",
         "m": "A1"
        }
       ],
       "ans": "All $k \\ne 0$"
      }
     ],
     "marks": 3
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 13,
   "title": "Finding inverse functions",
   "skills": "2.13",
   "topic": "Inverses",
   "uses": [
    3,
    12
   ],
   "goal": "Swap x and y, solve for y, and restrict the domain when needed.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t2-p13-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the first step to find the inverse of $y = 2x - 5$?",
     "opts": [
      {
       "t": "Solve $2x - 5 = 0$",
       "fb": "That gives a zero, not an inverse.",
       "ok": false
      },
      {
       "t": "Swap $x$ and $y$",
       "fb": "The inverse reverses inputs and outputs.",
       "ok": true
      },
      {
       "t": "Change the signs",
       "fb": "That gives $-f(x)$.",
       "ok": false
      },
      {
       "t": "Take $\\dfrac{1}{2x - 5}$",
       "fb": "That is the reciprocal.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x = 2y - 5$",
       "r": "Swap, then solve for $y$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p13-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the inverse of $f(x) = x + 7$?",
     "opts": [
      {
       "t": "$f^{-1}(x) = x - 7$",
       "fb": "Subtraction undoes addition.",
       "ok": true
      },
      {
       "t": "$f^{-1}(x) = -x - 7$",
       "fb": "That negates $f$.",
       "ok": false
      },
      {
       "t": "$f^{-1}(x) = 7 - x$",
       "fb": "The order of subtraction matters.",
       "ok": false
      },
      {
       "t": "$f^{-1}(x) = \\dfrac{1}{x + 7}$",
       "fb": "$f^{-1}$ is not a reciprocal.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -10 10 -9 9 | grid | line 1,7 | line 1,-7 | dash 1,0]]",
       "c": "The two graphs are reflections in the dashed line y = x."
      },
      {
       "w": "$f(f^{-1}(x)) = (x - 7) + 7 = x$",
       "r": "Check by composing."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p13-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How do the domain of $f$ and range of $f^{-1}$ compare?",
     "opts": [
      {
       "t": "They are unrelated",
       "fb": "The inverse reverses the pairs.",
       "ok": false
      },
      {
       "t": "They are equal",
       "fb": "Inputs of $f$ become outputs of $f^{-1}$.",
       "ok": true
      },
      {
       "t": "They are opposites",
       "fb": "Signs are not involved.",
       "ok": false
      },
      {
       "t": "The range is always bigger",
       "fb": "They are the same set.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
       "r": "Coordinates swap."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p13-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Linear",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the inverse of $f(x) = \\dfrac{3x - 4}{2}$.",
       "sol": [
        {
         "w": "$x = \\dfrac{3y - 4}{2}$",
         "r": "Swap $x$ and $y$.",
         "m": "M1"
        },
        {
         "w": "$2x = 3y - 4$",
         "r": "Multiply by $2$.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}(x) = \\dfrac{2x + 4}{3}$",
         "r": "Solve for $y$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 8 -6 7 | grid | line 1.5,-2 | line 0.667,1.333 | dash 1,0 | pt 4,4 nw (4, 4)]]",
         "c": "The graphs are reflections in the dashed line y = x."
        }
       ],
       "ans": "$f^{-1}(x) = \\dfrac{2x+4}{3}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t2-p13-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Square root",
     "stem": "Let $f(x) = \\sqrt{x - 5}$ for $x \\ge 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $f^{-1}(x)$.",
       "sol": [
        {
         "w": "$x = \\sqrt{y - 5}$",
         "r": "Swap.",
         "m": "M1"
        },
        {
         "w": "$x^2 = y - 5$",
         "r": "Square both sides.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}(x) = x^2 + 5$, $x \\ge 0$",
         "r": "The domain is the range of $f$.",
         "m": "A1"
        }
       ],
       "ans": "$f^{-1}(x) = x^2 + 5$, $x \\ge 0$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write down the range of $f$ and of $f^{-1}$.",
       "sol": [
        {
         "w": "Range of $f$: $y \\ge 0$",
         "r": "A square root is never negative.",
         "m": "A1"
        },
        {
         "w": "Range of $f^{-1}$: $y \\ge 5$",
         "r": "It is the domain of $f$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 12 -1 12 | grid | root 1,5,0 | fn x^2+5 ; 0 12 | dash 1,0 | pt 5,0 se (5, 0) | pt 0,5 se (0, 5)]]",
         "c": "The graphs are reflections in the dashed line y = x."
        }
       ],
       "ans": "$y \\ge 0$ and $y \\ge 5$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t2-p13-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Restrict the domain",
     "stem": "$g(x) = (x - 2)^2 + 1$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why $g$ has no inverse function on all real numbers, and give a restriction.",
       "sol": [
        {
         "w": "$g(1) = g(3) = 2$",
         "r": "Two inputs share an output.",
         "m": "R1"
        },
        {
         "w": "Restrict to $x \\ge 2$",
         "r": "This keeps one side of the vertex.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 6 -1 9 | fd (x-2)^2+1 ; -2 2 | fn (x-2)^2+1 ; 2 6 | pt 2,1 s (2, 1)]]",
         "c": "The solid half, with x ≥ 2, passes the horizontal line test."
        }
       ],
       "ans": "Not one-to-one; take $x \\ge 2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the inverse for your restriction.",
       "sol": [
        {
         "w": "$x = (y - 2)^2 + 1$",
         "r": "Swap.",
         "m": "M1"
        },
        {
         "w": "$y - 2 = \\sqrt{x - 1}$",
         "r": "Take the positive root since $y \\ge 2$.",
         "m": "M1"
        },
        {
         "w": "$g^{-1}(x) = 2 + \\sqrt{x - 1}$, $x \\ge 1$",
         "r": "Add $2$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 9 -1 9 | grid | fn (x-2)^2+1 ; 2 9 | root 1,1,2 | dash 1,0]]",
         "c": "The restricted g and its inverse are reflections in y = x."
        }
       ],
       "ans": "$g^{-1}(x) = 2 + \\sqrt{x-1}$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 14,
   "title": "Graphing an inverse",
   "skills": "2.14",
   "topic": "Inverses",
   "uses": [
    12,
    13
   ],
   "goal": "Reflect a graph in the line y = x.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t2-p14-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graph of $f^{-1}$ is the reflection of $f$ in which line?",
     "opts": [
      {
       "t": "$y = -x$",
       "fb": "That swaps and negates.",
       "ok": false
      },
      {
       "t": "The $x$-axis",
       "fb": "That changes the sign of $y$.",
       "ok": false
      },
      {
       "t": "$y = x$",
       "fb": "Reflection there swaps the coordinates.",
       "ok": true
      },
      {
       "t": "The $y$-axis",
       "fb": "That changes the sign of $x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -5 5 | grid | line 2,1 | line 0.5,-0.5 | dash 1,0]]",
       "c": "An example with a line and its inverse."
      },
      {
       "w": "$(a, b) \\to (b, a)$",
       "r": "Swapping coordinates."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p14-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The point $(2, -5)$ is on $f$. Which point is on $f^{-1}$?",
     "opts": [
      {
       "t": "$\\left(\\tfrac12, -\\tfrac15\\right)$",
       "fb": "These are reciprocals.",
       "ok": false
      },
      {
       "t": "$(-5, 2)$",
       "fb": "The coordinates swap.",
       "ok": true
      },
      {
       "t": "$(-2, 5)$",
       "fb": "Signs do not change.",
       "ok": false
      },
      {
       "t": "$(5, -2)$",
       "fb": "This negates the swapped pair.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -7 7 -7 7 | grid | dash 1,0 | pt 2,-5 e (2, −5) | pt -5,2 n (−5, 2) | guide 2,-5 -5,2]]",
       "c": ""
      },
      {
       "w": "$f(2) = -5$ so $f^{-1}(-5) = 2$",
       "r": "Swap."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p14-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Where do the graphs of $f$ and $f^{-1}$ often meet?",
     "opts": [
      {
       "t": "On the line $y = x$",
       "fb": "A point there is its own mirror image.",
       "ok": true
      },
      {
       "t": "At the $y$-axis",
       "fb": "Only special cases.",
       "ok": false
      },
      {
       "t": "They never meet",
       "fb": "Lines like $2x - 4$ show they can.",
       "ok": false
      },
      {
       "t": "At $(0, 0)$ only",
       "fb": "Other points are possible.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$f(a) = a$ means $f^{-1}(a) = a$",
       "r": "Fixed points lie on $y = x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p14-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Points",
     "stem": "The graph of $f$ passes through $(-4, 9)$, $(0, 2)$, $(2, 0)$ and $(5, -2)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write four points on $f^{-1}$.",
       "sol": [
        {
         "w": "Swap each pair",
         "r": "Reverse the coordinates.",
         "m": "M1"
        },
        {
         "w": "$(9, -4)$, $(2, 0)$, $(0, 2)$, $(-2, 5)$",
         "r": "The new points.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 10 -5 10 | grid | dash 1,0 | dots -4,9 0,2 2,0 5,-2 | open 9,-4 2,0 0,2 -2,5]]",
         "c": "Filled points are on f and open points are on its inverse. The points (0, 2) and (2, 0) are on both."
        }
       ],
       "ans": "$(9,-4)$, $(2,0)$, $(0,2)$, $(-2,5)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $f^{-1}(0)$ and $f(f^{-1}(9))$.",
       "sol": [
        {
         "w": "$f^{-1}(0) = 2$",
         "r": "$f(2) = 0$.",
         "m": "A1"
        },
        {
         "w": "$f(f^{-1}(9)) = 9$",
         "r": "A function undoes its inverse.",
         "m": "A1"
        }
       ],
       "ans": "$2$ and $9$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t2-p14-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Sketch a line",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Sketch $f(x) = 2x - 4$ and its inverse on the same axes.\n\n[[plot -6 8 -6 8 | grid]]",
       "sol": [
        {
         "w": "$f$ goes through $(0, -4)$ and $(2, 0)$",
         "r": "Plot two points.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}$ goes through $(-4, 0)$ and $(0, 2)$",
         "r": "Swap coordinates.",
         "m": "M1"
        },
        {
         "w": "[[plot -6 8 -6 8 | grid | line 2,-4 | line 0.5,2 | dash 1,0 | pt 4,4 se (4, 4)]]",
         "r": "The dashed line is $y = x$.",
         "m": "A1"
        }
       ],
       "ans": "Lines $y = 2x - 4$ and $y = \\tfrac12x + 2$, meeting at $(4, 4)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t2-p14-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A root graph",
     "stem": "$f(x) = \\sqrt{x - 1}$",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Sketch $f$ and $f^{-1}$, and state the domain of $f^{-1}$.\n\n[[plot -1 8 -1 8 | grid]]",
       "sol": [
        {
         "w": "$f$ starts at $(1, 0)$ and passes through $(5, 2)$",
         "r": "Plot points of $f$.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}(x) = x^2 + 1$ for $x \\ge 0$",
         "r": "Its points are $(0, 1)$ and $(2, 5)$.",
         "m": "M1A1"
        },
        {
         "w": "Domain $x \\ge 0$",
         "r": "It is the range of $f$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 8 -1 8 | grid | root 1,1,0 | fn x^2+1 ; 0 8 | dash 1,0 | pt 1,0 se (1, 0) | pt 0,1 nw (0, 1)]]",
         "c": ""
        }
       ],
       "ans": "$f^{-1}(x) = x^2 + 1$ on $x \\ge 0$"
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
   "title": "Composite functions",
   "skills": "2.15",
   "topic": "Inverses",
   "uses": [
    13
   ],
   "goal": "Apply one function after another and use it to test inverses.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t2-p15-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What does $(f \\circ g)(x)$ mean?",
     "opts": [
      {
       "t": "$f(g(x))$",
       "fb": "Apply $g$ first, then $f$.",
       "ok": true
      },
      {
       "t": "$g(f(x))$",
       "fb": "This is $g \\circ f$.",
       "ok": false
      },
      {
       "t": "$f(x) \\cdot g(x)$",
       "fb": "A circle is not multiplication.",
       "ok": false
      },
      {
       "t": "$f(x) + g(x)$",
       "fb": "This is a sum.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(f \\circ g)(x) = f(g(x))$",
       "r": "Work from the inside out."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p15-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$f(x) = x + 1$ and $g(x) = x^2$. What is $g(f(2))$?",
     "opts": [
      {
       "t": "$12$",
       "fb": "This multiplies the two.",
       "ok": false
      },
      {
       "t": "$5$",
       "fb": "This is $f(g(2))$.",
       "ok": false
      },
      {
       "t": "$7$",
       "fb": "This adds them.",
       "ok": false
      },
      {
       "t": "$9$",
       "fb": "$f(2) = 3$, and $3^2 = 9$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$g(3) = 9$",
       "r": "Inside first."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p15-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How do you verify that $f$ and $g$ are inverses?",
     "opts": [
      {
       "t": "Show $f(x) + g(x) = 0$",
       "fb": "That tests opposites.",
       "ok": false
      },
      {
       "t": "Show $f(x) g(x) = 1$",
       "fb": "That tests reciprocals.",
       "ok": false
      },
      {
       "t": "Show $f(g(x)) = x$ and $g(f(x)) = x$",
       "fb": "Each undoes the other.",
       "ok": true
      },
      {
       "t": "Show $f(0) = g(0)$",
       "fb": "One value proves nothing.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -5 5 | grid | line 3,-1 | line 0.333,0.333 | dash 1,0]]",
       "c": "An example of a function and its inverse, reflections in y = x."
      },
      {
       "w": "Both composites give $x$",
       "r": "This is the identity function."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p15-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Evaluate",
     "stem": "$g(x) = \\sqrt{x^2 + 4}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $g(-2)$ and $g(1)$.",
       "sol": [
        {
         "w": "$g(-2) = \\sqrt{8} = 2\\sqrt2$",
         "r": "Square first.",
         "m": "A1"
        },
        {
         "w": "$g(1) = \\sqrt{5}$",
         "r": "$1 + 4 = 5$.",
         "m": "A1"
        }
       ],
       "ans": "$2\\sqrt2$ and $\\sqrt{5}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $g(2x)$.",
       "sol": [
        {
         "w": "$\\sqrt{(2x)^2 + 4}$",
         "r": "Replace $x$ with $2x$.",
         "m": "M1"
        },
        {
         "w": "$2\\sqrt{x^2 + 1}$",
         "r": "$4x^2 + 4 = 4(x^2 + 1)$.",
         "m": "A1"
        }
       ],
       "ans": "$2\\sqrt{x^2+1}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $g(x - 3)$.",
       "sol": [
        {
         "w": "$\\sqrt{(x - 3)^2 + 4}$",
         "r": "Replace $x$ with $x - 3$.",
         "m": "M1"
        },
        {
         "w": "$\\sqrt{x^2 - 6x + 13}$",
         "r": "Expand the square.",
         "m": "A1"
        }
       ],
       "ans": "$\\sqrt{x^2-6x+13}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t2-p15-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From a table",
     "stem": "| $x$ ¦ $-3$ ¦ $1$ ¦ $3$ ¦ $6$ |\n| $f(x)$ ¦ $6$ ¦ $3$ ¦ $-3$ ¦ $1$ |\n| $g(x)$ ¦ $1$ ¦ $4$ ¦ $6$ ¦ $-5$ |",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(1)$ and $g(f(1))$.",
       "sol": [
        {
         "w": "$f(1) = 3$",
         "r": "Read the table.",
         "m": "A1"
        },
        {
         "w": "$g(3) = 6$",
         "r": "Feed the output into $g$.",
         "m": "A1"
        }
       ],
       "ans": "$3$ and $6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $g^{-1}(4)$ and $f(g^{-1}(1))$.",
       "sol": [
        {
         "w": "$g^{-1}(4) = 1$",
         "r": "Read $g$ backwards: $g(1) = 4$.",
         "m": "A1"
        },
        {
         "w": "$f(g^{-1}(1)) = f(-3) = 6$",
         "r": "$g(-3) = 1$, so $g^{-1}(1) = -3$.",
         "m": "A1"
        }
       ],
       "ans": "$1$ and $6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t2-p15-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Verify",
     "stem": "$f(x) = 3x - 5$ and $g(x) = \\dfrac{x + 5}{3}$",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Use composition to show that $f$ and $g$ are inverses.",
       "sol": [
        {
         "w": "$f(g(x)) = 3\\left(\\dfrac{x + 5}{3}\\right) - 5$",
         "r": "Put $g(x)$ into $f$.",
         "m": "M1"
        },
        {
         "w": "$= x + 5 - 5 = x$",
         "r": "The $3$ cancels.",
         "m": "A1"
        },
        {
         "w": "$g(f(x)) = \\dfrac{(3x - 5) + 5}{3}$",
         "r": "Put $f(x)$ into $g$.",
         "m": "M1"
        },
        {
         "w": "$= x$, so $f$ and $g$ are inverses",
         "r": "Both composites are the identity.",
         "m": "R1"
        },
        {
         "f": "[[plot -5 8 -5 7 | grid | line 3,-5 | line 0.333,1.667 | dash 1,0]]",
         "c": "The graphs are reflections in the dashed line y = x."
        }
       ],
       "ans": "$f(g(x)) = g(f(x)) = x$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "t2-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which is $\\sqrt[3]{-64}$?",
   "opts": [
    {
     "t": "$-8$",
     "fb": "$-8$ squared is $64$, not cubed.",
     "ok": false
    },
    {
     "t": "$4$",
     "fb": "That cubes to $+64$.",
     "ok": false
    },
    {
     "t": "$-4$",
     "fb": "$(-4)^3 = -64$.",
     "ok": true
    },
    {
     "t": "Not real",
     "fb": "Odd roots of negatives are real.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(-4)^3 = -64$",
     "r": "Check by cubing."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "t2-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is $25^{3/2}$?",
   "opts": [
    {
     "t": "$37.5$",
     "fb": "This multiplies by $\\tfrac32$.",
     "ok": false
    },
    {
     "t": "$125$",
     "fb": "$(\\sqrt{25})^3 = 5^3$.",
     "ok": true
    },
    {
     "t": "$50$",
     "fb": "This doubles.",
     "ok": false
    },
    {
     "t": "$15$",
     "fb": "$5 \\times 3$ is not $5^3$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$5^3 = 125$",
     "r": "Root then power."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "t2-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which is equal to $\\sqrt{50} - \\sqrt{8}$?",
   "opts": [
    {
     "t": "$3$",
     "fb": "The $\\sqrt2$ remains.",
     "ok": false
    },
    {
     "t": "$7\\sqrt{2}$",
     "fb": "This adds.",
     "ok": false
    },
    {
     "t": "$\\sqrt{42}$",
     "fb": "Roots do not subtract under one sign.",
     "ok": false
    },
    {
     "t": "$3\\sqrt{2}$",
     "fb": "$5\\sqrt2 - 2\\sqrt2$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$5\\sqrt2 - 2\\sqrt2 = 3\\sqrt2$",
     "r": "Simplify then subtract."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t2-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is the range of $y = \\sqrt{x} - 2$?",
   "opts": [
    {
     "t": "$y \\le -2$",
     "fb": "The root increases.",
     "ok": false
    },
    {
     "t": "$y \\ge 0$",
     "fb": "The graph is shifted down.",
     "ok": false
    },
    {
     "t": "$y \\ge -2$",
     "fb": "The smallest value of $\\sqrt x$ is $0$.",
     "ok": true
    },
    {
     "t": "All real $y$",
     "fb": "It starts at $-2$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -1 10 -3 3 | grid | root 1,0,-2 | pt 0,-2 e (0, −2)]]",
     "c": "The lowest point is (0, −2)."
    },
    {
     "w": "$\\sqrt{x} \\ge 0$, so $y \\ge -2$",
     "r": "Shift the range."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "t2-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which relation has an inverse that is a function?",
   "opts": [
    {
     "t": "$y = |x - 1|$",
     "fb": "It fails the horizontal test.",
     "ok": false
    },
    {
     "t": "$y = 7$",
     "fb": "Every input gives $7$.",
     "ok": false
    },
    {
     "t": "$y = 3x + 1$",
     "fb": "It passes the horizontal line test.",
     "ok": true
    },
    {
     "t": "$y = x^2$",
     "fb": "Two inputs give the same output.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -4 4 -5 8 | grid | line 3,1 | ha 4]]",
     "c": "Each horizontal line meets y = 3x + 1 once."
    },
    {
     "w": "A sloping line is one-to-one",
     "r": "No output repeats."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "t2-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$f(x) = \\dfrac{x}{4} - 1$. What is $f^{-1}(x)$?",
   "opts": [
    {
     "t": "$4x + 1$",
     "fb": "The $1$ must also be multiplied by $4$.",
     "ok": false
    },
    {
     "t": "$\\dfrac{4}{x} + 1$",
     "fb": "That takes a reciprocal.",
     "ok": false
    },
    {
     "t": "$4x + 4$",
     "fb": "Swap: $x = \\tfrac y4 - 1$, so $y = 4(x + 1)$.",
     "ok": true
    },
    {
     "t": "$4x - 1$",
     "fb": "Add $1$ before multiplying by $4$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x + 1 = \\dfrac{y}{4}$, so $y = 4x + 4$",
     "r": "Add $1$, then multiply by $4$."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "t2-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$f(x) = 2x$ and $g(x) = x - 3$. What is $f(g(5))$?",
   "opts": [
    {
     "t": "$4$",
     "fb": "$g(5) = 2$, then $f(2) = 4$.",
     "ok": true
    },
    {
     "t": "$20$",
     "fb": "This multiplies.",
     "ok": false
    },
    {
     "t": "$12$",
     "fb": "This adds.",
     "ok": false
    },
    {
     "t": "$7$",
     "fb": "This is $g(f(5))$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$f(2) = 4$",
     "r": "Inside first."
    }
   ],
   "marks": 1,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "t2-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Rational exponents",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Evaluate $8^{2/3} \\cdot 4^{-1/2}$.",
     "sol": [
      {
       "w": "$8^{2/3} = 4$",
       "r": "Cube root then square.",
       "m": "M1"
      },
      {
       "w": "$4^{-1/2} = \\dfrac12$",
       "r": "Reciprocal of the root.",
       "m": "A1"
      },
      {
       "w": "$2$",
       "r": "Multiply.",
       "m": "A1"
      }
     ],
     "ans": "$2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Simplify $\\dfrac{x^{3/4}\\, x^{1/2}}{x^{1/4}}$, $x > 0$.",
     "sol": [
      {
       "w": "$x^{3/4 + 1/2}$",
       "r": "Add exponents in the top.",
       "m": "M1"
      },
      {
       "w": "$x^{5/4 - 1/4}$",
       "r": "Subtract exponents.",
       "m": "M1"
      },
      {
       "w": "$x$",
       "r": "$\\tfrac44 = 1$.",
       "m": "A1"
      }
     ],
     "ans": "$x$"
    }
   ],
   "marks": 6,
   "pages": [
    2,
    4
   ],
   "calc": false
  },
  {
   "id": "t2-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Radicals",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $\\sqrt{12} \\cdot \\sqrt{27} - \\sqrt{20} \\cdot \\sqrt{5}$.",
     "sol": [
      {
       "w": "$\\sqrt{324} - \\sqrt{100}$",
       "r": "Multiply under one root.",
       "m": "M1"
      },
      {
       "w": "$18 - 10$",
       "r": "Take the roots.",
       "m": "A1"
      },
      {
       "w": "$8$",
       "r": "Subtract.",
       "m": "A1"
      }
     ],
     "ans": "$8$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Rationalize $\\dfrac{12}{5 - \\sqrt{7}}$.",
     "sol": [
      {
       "w": "$\\dfrac{12}{5 - \\sqrt7} \\cdot \\dfrac{5 + \\sqrt7}{5 + \\sqrt7}$",
       "r": "Use the conjugate.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{12(5 + \\sqrt7)}{25 - 7}$",
       "r": "Difference of squares.",
       "m": "M1A1"
      },
      {
       "w": "$\\dfrac{10 + 2\\sqrt{7}}{3}$",
       "r": "Divide $12$ and $18$ by $6$.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac{10 + 2\\sqrt7}{3}$"
    }
   ],
   "marks": 7,
   "pages": [
    5,
    6
   ],
   "calc": false
  },
  {
   "id": "t2-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A transformed root",
   "stem": "$g(x) = -\\sqrt{x - 2} + 3$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the domain and range.",
     "sol": [
      {
       "w": "Domain $x \\ge 2$",
       "r": "Radicand at least $0$.",
       "m": "A1"
      },
      {
       "w": "Range $y \\le 3$",
       "r": "The root is subtracted.",
       "m": "A1"
      }
     ],
     "ans": "$x \\ge 2$, $y \\le 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Sketch $g$.\n\n[[plot 0 12 -2 5 | grid]]",
     "sol": [
      {
       "w": "Start at $(2, 3)$ and go down to the right",
       "r": "Reflected root.",
       "m": "M1"
      },
      {
       "w": "[[plot 0 12 -2 5 | grid | root -1,2,3 | pt 2,3 ne (2, 3) | pt 6,1 ne (6, 1)]]",
       "r": "Pass through $(3, 2)$, $(6, 1)$, $(11, 0)$.",
       "m": "A1"
      }
     ],
     "ans": "Curve from $(2,3)$ through $(6,1)$"
    }
   ],
   "marks": 4,
   "pages": [
    7,
    8
   ],
   "calc": true
  },
  {
   "id": "t2-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A radical equation",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $\\sqrt{3x + 4} = x$.",
     "sol": [
      {
       "w": "$3x + 4 = x^2$",
       "r": "Square.",
       "m": "M1"
      },
      {
       "w": "$(x - 4)(x + 1) = 0$",
       "r": "Rearrange and factor.",
       "m": "M1A1"
      },
      {
       "w": "$x = 4$; reject $x = -1$ since $\\sqrt{1} \\ne -1$",
       "r": "Check each.",
       "m": "R1"
      },
      {
       "f": "[[plot -3 8 -3 7 | grid | root 1.7321,-1.3333,0 | dash 1,0 | pt 4,4 se (4, 4) | open -1,-1]]",
       "c": "The curve meets y = x only at x = 4."
      }
     ],
     "ans": "$x = 4$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "t2-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "An inverse",
   "stem": "$f(x) = 3x - 6$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $f^{-1}(x)$.",
     "sol": [
      {
       "w": "$x = 3y - 6$",
       "r": "Swap.",
       "m": "M1"
      },
      {
       "w": "$f^{-1}(x) = \\dfrac{x + 6}{3}$",
       "r": "Solve for $y$.",
       "m": "A1"
      }
     ],
     "ans": "$f^{-1}(x) = \\dfrac{x+6}{3}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Where do the graphs of $f$ and $f^{-1}$ meet?",
     "sol": [
      {
       "w": "$3x - 6 = x$",
       "r": "They meet on $y = x$.",
       "m": "M1"
      },
      {
       "w": "$(3, 3)$",
       "r": "$2x = 6$.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 8 -7 7 | grid | line 3,-6 | line 0.333,2 | dash 1,0 | pt 3,3 se (3, 3)]]",
       "c": ""
      }
     ],
     "ans": "$(3, 3)$"
    }
   ],
   "marks": 4,
   "pages": [
    13,
    14
   ],
   "calc": false
  },
  {
   "id": "t2-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Root inequality",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $\\sqrt{5 - x} \\ge 2$.",
     "sol": [
      {
       "w": "$5 - x \\ge 4$",
       "r": "Square both sides.",
       "m": "M1"
      },
      {
       "w": "$x \\le 1$",
       "r": "Subtract $5$ and divide by $-1$.",
       "m": "A1"
      },
      {
       "w": "This lies inside the domain $x \\le 5$",
       "r": "Check the domain.",
       "m": "R1"
      },
      {
       "f": "[[plot -7 7 -1 5 | grid | fn sqrt(5-x) ; -7 5 | dash 0,2 | pt 1,2 ne (1, 2)]]",
       "c": "The curve is on or above y = 2 for x ≤ 1."
      }
     ],
     "ans": "$x \\le 1$"
    }
   ],
   "marks": 3,
   "pages": [
    10,
    11
   ],
   "calc": true
  },
  {
   "id": "t2-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A cube root function",
   "stem": "$f(x) = \\sqrt[3]{x - 1}$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $f(9)$ and $f(-7)$.",
     "sol": [
      {
       "w": "$f(9) = 2$",
       "r": "$\\sqrt[3]{8} = 2$.",
       "m": "A1"
      },
      {
       "w": "$f(-7) = -2$",
       "r": "$\\sqrt[3]{-8} = -2$.",
       "m": "A1"
      }
     ],
     "ans": "$2$ and $-2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $f^{-1}(x)$.",
     "sol": [
      {
       "w": "$x = \\sqrt[3]{y - 1}$",
       "r": "Swap.",
       "m": "M1"
      },
      {
       "w": "$x^3 = y - 1$",
       "r": "Cube both sides.",
       "m": "M1"
      },
      {
       "w": "$f^{-1}(x) = x^3 + 1$",
       "r": "Add $1$.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 10 -8 10 | grid | root 1,1,0,3 | fn x^3+1 | dash 1,0]]",
       "c": "The graphs are reflections in the dashed line y = x."
      }
     ],
     "ans": "$f^{-1}(x) = x^3 + 1$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find $f^{-1}(2)$ and explain its link with part (a).",
     "sol": [
      {
       "w": "$f^{-1}(2) = 9$",
       "r": "$2^3 + 1$.",
       "m": "A1"
      },
      {
       "w": "It matches $f(9) = 2$",
       "r": "The inverse reverses the pair.",
       "m": "R1"
      }
     ],
     "ans": "$9$"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    9,
    13
   ],
   "calc": false
  },
  {
   "id": "t2-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "A skid length",
   "stem": "The speed $s$ (mph) of a car from a skid of length $d$ (feet) is $s = \\sqrt{24d}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $s$ when $d = 54$.",
     "sol": [
      {
       "w": "$s = \\sqrt{24 \\times 54} = \\sqrt{1296}$",
       "r": "Put $d = 54$ into the formula.",
       "m": "M1"
      },
      {
       "w": "$36$ mph",
       "r": "Take the root.",
       "m": "A1"
      }
     ],
     "ans": "$36$ mph"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $d$ when $s = 60$.",
     "sol": [
      {
       "w": "$60 = \\sqrt{24d}$",
       "r": "Set the speed.",
       "m": "M1"
      },
      {
       "w": "$3600 = 24d$",
       "r": "Square both sides.",
       "m": "M1"
      },
      {
       "w": "$d = 150$ feet",
       "r": "Divide by $24$.",
       "m": "A1"
      }
     ],
     "ans": "$150$ feet"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Explain how doubling $d$ changes $s$.",
     "sol": [
      {
       "w": "$\\sqrt{24 \\cdot 2d} = \\sqrt{2}\\sqrt{24d}$",
       "r": "Factor out the $2$.",
       "m": "M1"
      },
      {
       "w": "$s$ is multiplied by $\\sqrt{2}$",
       "r": "Not doubled.",
       "m": "R1"
      },
      {
       "f": "[[plot 0 220 0 80 | root 4.899,0,0 | pt 54,36 se (54, 36) | pt 150,60 se (150, 60) | xl skid length d (feet) | yl speed s (mph)]]",
       "c": ""
      }
     ],
     "ans": "Multiplied by $\\sqrt2$"
    }
   ],
   "marks": 7,
   "pages": [
    5,
    8,
    15
   ],
   "calc": false
  }
 ]
};
