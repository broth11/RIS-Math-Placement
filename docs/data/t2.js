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
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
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
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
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
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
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
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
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
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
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
         ],
         "y": "A square root is never negative: $\\sqrt{(-3)^2} = \\sqrt9 = 3$, which is $|-3|$."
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
         ],
         "y": "An even power removes the sign, so a positive and a negative number both give $k$."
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
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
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
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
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
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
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
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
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
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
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
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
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
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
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
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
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
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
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
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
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
       ],
       "y": "An even power removes the sign, so a positive and a negative number both give $k$."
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
       ],
       "y": "An odd power keeps the sign and always increases, so it reaches each value exactly once."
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
       ],
       "y": "An odd power keeps the sign and always increases, so it reaches each value exactly once."
      },
      {
       "w": "$x - 1 = 2$, so $x = 3$",
       "r": "Add $1$ to both sides."
      },
      {
       "f": "[[plot -3 5 -10 14 | fn (x-1)^3 | ha 8 | pt 3,8 se (3, 8) | step 1 4]]",
       "c": "The curve reaches the height $8$ once."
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
         ],
         "y": "An even power removes the sign, so a positive and a negative number both give $k$."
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
         ],
         "y": "An odd power keeps the sign and always increases, so it reaches each value exactly once."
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
         ],
         "y": "An even power removes the sign, so a positive and a negative number both give $k$."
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
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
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
         ],
         "y": "A sphere fills two thirds of the cylinder that just holds it, and $\\tfrac23 \\cdot \\pi r^2 \\cdot 2r = \\tfrac43 \\pi r^3$."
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
         ],
         "y": "An odd power keeps the sign and always increases, so it reaches each value exactly once."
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
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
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
       ],
       "y": "An exponent counts the factors of the base, so $a^1$ is just one factor of $a$."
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
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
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
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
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
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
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
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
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
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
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
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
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
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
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
         ],
         "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$.\n$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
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
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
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
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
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
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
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
         ],
         "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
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
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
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
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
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
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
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
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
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
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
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
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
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
         ],
         "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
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
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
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
    },
    {
     "id": "t2-p5-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Variables that stay inside",
     "stem": "All variables are positive.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\sqrt[3]{54a^4b^8}$.",
       "sol": [
        {
         "p": "A cube root lets out groups of three equal factors. Split each part into a perfect cube and what is left over."
        },
        {
         "w": "$\\sqrt[3]{27a^3b^6 \\cdot 2ab^2}$",
         "r": "Use $54 = 27 \\cdot 2$, $a^4 = a^3 \\cdot a$ and $b^8 = b^6 \\cdot b^2$.",
         "m": "M1"
        },
        {
         "w": "$\\sqrt[3]{27a^3b^6} \\cdot \\sqrt[3]{2ab^2}$",
         "r": "Separate the perfect cube.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$n = 3$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$3ab^2\\sqrt[3]{2ab^2}$",
         "r": "Take the cube root of the first part: $27a^3b^6 = (3ab^2)^3$.",
         "m": "A1"
        },
        {
         "k": "Cube the answer: $27a^3b^6 \\cdot 2ab^2 = 54a^4b^8$."
        },
        {
         "n": "The exponents left inside must be less than $3$. If one is $3$ or more, another cube can come out."
        }
       ],
       "ans": "$3ab^2\\sqrt[3]{2ab^2}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Simplify $\\dfrac{10k}{\\sqrt[4]{2k}}$ with no root in the denominator.",
       "sol": [
        {
         "p": "The bottom needs a perfect fourth power under its root. Count which factors are missing from $2k$."
        },
        {
         "w": "$\\dfrac{10k}{\\sqrt[4]{2k}} \\cdot \\dfrac{\\sqrt[4]{8k^3}}{\\sqrt[4]{8k^3}}$",
         "r": "Multiply top and bottom by $\\sqrt[4]{8k^3}$, because $2k \\cdot 8k^3 = 16k^4$.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "the multiplier is $\\sqrt[4]{8k^3}$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$\\dfrac{10k\\sqrt[4]{8k^3}}{\\sqrt[4]{16k^4}} = \\dfrac{10k\\sqrt[4]{8k^3}}{2k}$",
         "r": "Multiply the roots below, then take the fourth root.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$n = 4$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$5\\sqrt[4]{8k^3}$",
         "r": "Cancel $2k$.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "$c = 2k$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "k": "At $k = 8$ the question is $\\dfrac{80}{\\sqrt[4]{16}} = 40$, and $5\\sqrt[4]{4096} = 5 \\cdot 8 = 40$."
        }
       ],
       "ans": "$5\\sqrt[4]{8k^3}$"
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
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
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
       ],
       "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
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
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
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
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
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
         ],
         "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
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
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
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
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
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
         ],
         "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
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
         "f": "[[area 3 √5 | 3 √5 | 9 3√5 ; 3√5 5]]",
         "c": "The two middle boxes are the same."
        },
        {
         "w": "$(3 + \\sqrt5)^2 = 9 + 6\\sqrt5 + 5$",
         "r": "Square the first term, double the product, and square the second.",
         "m": "M1A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 3$, $b = \\sqrt5$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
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
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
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
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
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
       ],
       "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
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
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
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
       ],
       "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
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
         ],
         "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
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
         ],
         "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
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
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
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
     "hint": "sketch",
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
         ],
         "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
        },
        {
         "w": "Starting point $(4, 1)$",
         "r": "Put $x = 4$, where the radicand is zero, into $h$.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 6 -4 4 | grid | fn 1-sqrt(4-x) ; -8 4 | pt 4,1 n (4, 1)]]",
         "c": "The graph starts at $(4, 1)$ and goes left and down."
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
   "calc": false,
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
       "f": "[[plot -3 8 -1 9 | fd x^2 | fn (x-3)^2+2 | arr 0,0 2.8,1.9 | pt 3,2 s | tag 1.5,0 s h = 3 | tag 3.4,1 e k = 2]]",
       "c": "An example with f(x) = x². The dashed graph moves 3 right and 2 up."
      },
      {
       "w": "$h = 3$ and $k = 2$",
       "r": "Let $h$ be the shift right and $k$ the shift up in $y = f(x - h) + k$.",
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
       "r": "Let $a$ be any input of $f$. Find the input of the new graph that gives the same value $f(a)$.",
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
       "f": "[[plot -5 5 -3 3 | fd x^3/4-x | fn (2x)^3/4-2x | seg 1.25,1.406 2.5,1.406 | pt 2.5,1.406 se x = a | pt 1.25,1.406 nw x = a/2]]",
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
       ],
       "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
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
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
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
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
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
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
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
           "$(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$",
           "$a = x$, $b = 3$"
          ]
         ],
         "y": "Multiply $(a \\pm b)^2$ by $(a \\pm b)$ once more. Each middle term then appears three times."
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
       "f": "[[plot -1 9 -1 5 | grid | fn sqrt(x-2)+1 ; 2 9 | pt 2,1 sw (h, k) | pt 6,3 nw (6, 3) | tag 5.8,1.5 s y = a √(x − h) + k]]",
       "c": "Let $h$ and $k$ be the coordinates of the start, and let $a$ be the stretch. One more point gives $a$."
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
       ],
       "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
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
       ],
       "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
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
       "r": "Let $a$ be the stretch. Substitute $(4, 6)$ into $y = a\\sqrt{x}$.",
       "rules": [
        [
         "Square root graph",
         "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
         "$h = 0$, $k = 0$"
        ]
       ],
       "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
      },
      {
       "w": "$6 = 2a$, so $a = 3$",
       "r": "Replace $\\sqrt4$ with $2$ and divide by $2$."
      },
      {
       "f": "[[plot -1 9 -1 9 | grid | root 3,0,0 | pt 4,6 nw (4, 6) | pt 0,0 se | tag 5.5,7 nw y = a√x, a = 3]]",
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
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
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
         "f": "[[plot -5 6 -2 6 | root 1,-3,0 | @ -3,0 -2,1 1,2 | tag -3,-1 e start (h, k) | tag 2.5,3.2 n y = a√(x − h) + k]]",
         "c": "Let $h$ and $k$ be the coordinates of the start of the curve, and $a$ the stretch, in $g(x) = a\\sqrt{x - h} + k$."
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
         ],
         "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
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
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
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
       "ok": false,
       "y": "The $2$ is locked inside the root until the root has been removed."
      },
      {
       "t": "Add $1$",
       "fb": "The $1$ is also inside.",
       "ok": false,
       "y": "Adding $1$ cannot reach inside the root either."
      },
      {
       "t": "Square both sides now",
       "fb": "This leaves a middle term with a root.",
       "ok": false,
       "y": "Squaring now is allowed, but squaring $\\sqrt{2x - 1} + 3$ still leaves a middle term with a root."
      }
     ],
     "sol": [
      {
       "p": "The goal is to free $x$ from inside a square root. Deal with whatever is outside the root first."
      },
      {
       "w": "$\\sqrt{2x - 1} = 5$",
       "r": "Subtract $3$ from both sides."
      },
      {
       "k": "Carry on to the end: $2x - 1 = 25$ gives $x = 13$, and $\\sqrt{25} + 3 = 8$."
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
       "ok": false,
       "y": "Extra solutions come from the algebra itself, even with a perfect calculator."
      },
      {
       "t": "Squaring can create solutions that do not satisfy the original",
       "fb": "$a^2 = b^2$ allows $a = -b$.",
       "ok": true
      },
      {
       "t": "Squaring loses solutions",
       "fb": "It adds them instead.",
       "ok": false,
       "y": "Every true solution stays true after squaring, so none are lost."
      },
      {
       "t": "Roots are always negative",
       "fb": "The principal root is never negative.",
       "ok": false,
       "y": "The radical sign always means the root that is zero or more."
      }
     ],
     "sol": [
      {
       "p": "Think about what squaring does to a sign. Two different numbers can have the same square."
      },
      {
       "w": "$3 = -3$ is false, but $9 = 9$ is true",
       "r": "Square both sides of a false statement and see what happens.",
       "y": "$a^2 = b^2$ is true when $a = b$, and also when $a = -b$."
      },
      {
       "k": "A real case: $\\sqrt{x} = -2$ has no solution, yet squaring gives $x = 4$, and $\\sqrt4$ is $2$."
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
       "ok": false,
       "y": "Mixed up where the root exists with where the equation is true."
      },
      {
       "t": "None",
       "fb": "A square root is never negative.",
       "ok": true
      },
      {
       "t": "One, $x = 14$",
       "fb": "$\\sqrt{16} = 4$, not $-4$.",
       "ok": false,
       "y": "Squared without checking. $\\sqrt{16}$ is $4$, not $-4$."
      },
      {
       "t": "Two",
       "fb": "A root has one value.",
       "ok": false,
       "y": "A square root has a single value, and it is never negative."
      }
     ],
     "sol": [
      {
       "p": "Look at the right side before doing any algebra. Ask which values a square root can produce."
      },
      {
       "w": "$\\sqrt{x + 2} \\ge 0$",
       "r": "Note that the left side is never negative.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$n = 2$, so the root is not negative"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "w": "No solution, because the left side cannot equal $-4$",
       "r": "Compare this with the right side."
      },
      {
       "f": "[[plot -4 10 -6 5 | root 1,-2,0 | dash 0,-4]]",
       "c": "A square root is never negative, so the graph never reaches y = −4."
      },
      {
       "k": "Squaring anyway gives $x = 14$, but $\\sqrt{16} = 4$, not $-4$."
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
         "p": "There is one root. Get it alone by undoing the $-2$ and the $3$, then square."
        },
        {
         "w": "$\\sqrt{x + 5} = 4$",
         "r": "Add $2$ to both sides, then divide by $3$.",
         "m": "M1"
        },
        {
         "w": "$x + 5 = 16$",
         "r": "Square both sides.",
         "m": "M1"
        },
        {
         "w": "$x = 11$",
         "r": "Subtract $5$ from both sides.",
         "m": "A1"
        },
        {
         "f": "[[plot -7 16 -4 14 | root 3,-5,-2 | dash 0,10 | pt 11,10 n (11, 10)]]",
         "c": ""
        },
        {
         "k": "Substitute it back: $3\\sqrt{16} - 2 = 12 - 2 = 10$."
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
         "p": "This is a cube root, so cubing will remove it. Move the $+8$ away first."
        },
        {
         "w": "$\\sqrt[3]{2x - 7} = 3$",
         "r": "Subtract $8$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$2x - 7 = 27$",
         "r": "Cube both sides.",
         "m": "M1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$n = 3$, $a = 2x - 7$, $b = 3$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "w": "$x = 17$",
         "r": "Add $7$, then halve.",
         "m": "A1"
        },
        {
         "k": "With $x = 17$ the root is $\\sqrt[3]{27} = 3$, and $3 + 8 = 11$."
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
         "p": "A root equals $x - 3$. Squaring gives a quadratic, so expect two candidates and test both."
        },
        {
         "w": "$x + 3 = x^2 - 6x + 9$",
         "r": "Square both sides and expand $(x - 3)^2$ in full.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = -3$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$x^2 - 7x + 6 = 0$, so $(x - 1)(x - 6) = 0$",
         "r": "Move every term to one side, then factor.",
         "m": "M1A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x - 1$, $q = x - 6$, so $x = 1$ or $x = 6$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = 6$ only, because $x = 1$ gives $2 = -2$",
         "r": "Test both values in the original equation.",
         "m": "R1"
        },
        {
         "f": "[[plot -4 9 -4 5 | grid | root 1,-3,0 | dash 1,-3 | pt 6,3 se (6, 3) | open 1,-2]]",
         "c": "The curve and the line meet only at x = 6. At x = 1 the line is below the x-axis, so x = 1 is not a solution."
        },
        {
         "k": "At $x = 6$ both sides equal $3$."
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
         "p": "There are two roots, and one squaring cannot remove both. Put one root alone on each side first."
        },
        {
         "w": "$2x + 3 = 1 + 2\\sqrt{x + 1} + x + 1$",
         "r": "Write $\\sqrt{2x + 3} = 1 + \\sqrt{x + 1}$, then square both sides.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 1$, $b = \\sqrt{x + 1}$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$x + 1 = 2\\sqrt{x + 1}$",
         "r": "Subtract $x + 2$ from both sides to leave the root alone.",
         "m": "M1"
        },
        {
         "w": "$(x + 1)^2 = 4(x + 1)$",
         "r": "Square both sides a second time.",
         "m": "M1"
        },
        {
         "w": "$(x + 1)(x - 3) = 0$",
         "r": "Subtract $4(x + 1)$ and take out the common factor.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x + 1$, $q = x - 3$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = -1$ and $x = 3$ both work",
         "r": "Substitute each one into the original equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 8 -1 3 | grid | fn sqrt(2x+3)-sqrt(x+1) ; -1 8 | dash 0,1 | pt -1,1 nw x = −1 | pt 3,1 n x = 3]]",
         "c": ""
        },
        {
         "k": "At $x = -1$ the left side is $1 - 0 = 1$. At $x = 3$ it is $3 - 2 = 1$."
        }
       ],
       "ans": "$x = -1$ or $x = 3$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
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
       "ok": false,
       "y": "Being positive is not enough. The expression $x - 3$ must be zero or more."
      },
      {
       "t": "The domain $x \\ge 3$",
       "fb": "The radicand cannot be negative.",
       "ok": true
      },
      {
       "t": "Nothing",
       "fb": "The domain limits the answer.",
       "ok": false,
       "y": "Without the domain, values where the root does not exist would be counted."
      },
      {
       "t": "That $x < 5$",
       "fb": "The root equals less than $5$, not $x$.",
       "ok": false,
       "y": "The $5$ limits the value of the root, not $x$ itself."
      }
     ],
     "sol": [
      {
       "p": "An inequality with a root has a hidden condition. Ask which values of $x$ let the root exist at all."
      },
      {
       "w": "$x - 3 \\ge 0$",
       "r": "Set the radicand to be at least $0$ before squaring anything.",
       "rules": [
        [
         "Even root domain",
         "an even root needs $\\text{radicand} \\ge 0$",
         "the radicand is $x - 3$"
        ]
       ],
       "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
      },
      {
       "w": "$x \\ge 3$",
       "r": "Add $3$ to both sides."
      },
      {
       "f": "[[plot 0 32 -1 7 | root 1,3,0 | dash 0,5 | va 3 | pt 28,5 n (28, 5)]]",
       "c": "The graph starts at x = 3 and stays below y = 5 until x = 28."
      },
      {
       "k": "$x = 0$ fits $x < 28$, but $\\sqrt{-3}$ is not real, so the extra condition is needed."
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
       "ok": false,
       "y": "Gave only the domain and never used the $5$."
      },
      {
       "t": "$x < 8$",
       "fb": "The $5$ must be squared.",
       "ok": false,
       "y": "Added $3$ to $5$ without squaring the $5$ first."
      },
      {
       "t": "$3 \\le x < 28$",
       "fb": "Square to get $x < 28$ and keep $x \\ge 3$.",
       "ok": true
      },
      {
       "t": "$x < 28$",
       "fb": "This includes values where the root is undefined.",
       "ok": false,
       "y": "Forgot the domain. At $x = 0$ the radicand is $-3$."
      }
     ],
     "sol": [
      {
       "p": "Two conditions must hold together: the root must exist, and it must be less than $5$."
      },
      {
       "w": "$0 \\le x - 3 < 25$",
       "r": "Square the inequality and keep $x - 3$ at least $0$.",
       "rules": [
        [
         "Even root domain",
         "an even root needs $\\text{radicand} \\ge 0$",
         "the radicand is $x - 3$"
        ]
       ],
       "y": "Both sides are zero or more, so squaring keeps the order."
      },
      {
       "w": "$3 \\le x < 28$",
       "r": "Add $3$ to all three parts."
      },
      {
       "f": "[[nl 0 32 4 | [3,28)]]",
       "c": ""
      },
      {
       "k": "$x = 19$ gives $\\sqrt{16} = 4$, which is less than $5$, but $x = 28$ gives exactly $5$."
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
       "ok": false,
       "y": "Thought a negative right side means nothing works."
      },
      {
       "t": "$x > 1$",
       "fb": "Do not square a negative right side.",
       "ok": false,
       "y": "Squared both sides, which is not allowed when one side is negative."
      },
      {
       "t": "$x \\ge 0$",
       "fb": "Every defined root is greater than $-1$.",
       "ok": true
      },
      {
       "t": "All real $x$",
       "fb": "Negative $x$ is not in the domain.",
       "ok": false,
       "y": "Negative numbers have no real square root, so they cannot be included."
      }
     ],
     "sol": [
      {
       "p": "The right side is negative, so do not square. Compare what a square root can be with $-1$."
      },
      {
       "w": "$\\sqrt{x} \\ge 0 > -1$",
       "r": "Note that every value of $\\sqrt{x}$ is above $-1$."
      },
      {
       "w": "$x \\ge 0$",
       "r": "Keep every $x$ for which the root exists.",
       "rules": [
        [
         "Even root domain",
         "an even root needs $\\text{radicand} \\ge 0$",
         "the radicand is $x$"
        ]
       ],
       "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
      },
      {
       "f": "[[plot -3 9 -3 4 | grid | root 1,0,0 | dash 0,-1]]",
       "c": "The whole graph is above y = −1, and it starts at x = 0."
      },
      {
       "k": "$x = 0$ gives $0 > -1$, which is true, while $x = -4$ has no real root."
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
         "p": "Get the root alone. The other side is then positive, so both sides can be squared."
        },
        {
         "w": "$\\sqrt{x + 2} > 4$",
         "r": "Divide both sides by $5$.",
         "m": "M1"
        },
        {
         "w": "$x + 2 > 16$",
         "r": "Square both sides, as both are positive.",
         "m": "M1"
        },
        {
         "w": "$x > 14$",
         "r": "Subtract $2$. This already lies inside $x \\ge -2$.",
         "m": "A1",
         "rules": [
          [
           "Even root domain",
           "an even root needs $\\text{radicand} \\ge 0$",
           "the radicand is $x + 2$"
          ]
         ],
         "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
        },
        {
         "f": "[[nl 8 20 1 | (14,oo)]]",
         "c": ""
        },
        {
         "k": "$x = 23$ gives $5 \\times 5 = 25 > 20$, while $x = 14$ gives exactly $20$."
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
         "p": "The sign is \"at most\". Expect an upper limit from the inequality and a lower limit from the domain."
        },
        {
         "w": "$\\sqrt{x + 6} \\le 5$",
         "r": "Divide both sides by $2$.",
         "m": "M1"
        },
        {
         "w": "$x \\le 19$",
         "r": "Square both sides to get $x + 6 \\le 25$.",
         "m": "A1"
        },
        {
         "w": "$-6 \\le x \\le 19$",
         "r": "Add the lower limit that keeps the root real.",
         "m": "A1",
         "rules": [
          [
           "Even root domain",
           "an even root needs $\\text{radicand} \\ge 0$",
           "the radicand is $x + 6$"
          ]
         ],
         "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
        },
        {
         "f": "[[nl -10 22 4 | [-6,19]]]",
         "c": ""
        },
        {
         "k": "At the two ends the left side is $2(0) = 0$ and $2(5) = 10$, and both are allowed."
        }
       ],
       "ans": "$-6 \\le x \\le 19$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The graphs of $y = \\sqrt{2x + 1}$ and $y = x - 1$ are shown. Solve $\\sqrt{2x + 1} \\ge x - 1$.\n\n[[plot -2 7 -3 5 | grid | root 1.4142,-0.5,0 | dash 1,-1]]",
       "sol": [
        {
         "p": "The solutions are the $x$-values where the curve is on or above the line. The graph shows one meeting point, and algebra confirms where it is."
        },
        {
         "w": "$2x + 1 = (x - 1)^2$, so $x^2 - 4x = 0$",
         "r": "Square both sides of $\\sqrt{2x + 1} = x - 1$ and collect the terms.",
         "m": "M1",
         "rules": [
          [
           "Squaring both sides",
           "$A = B$ leads to $A^2 = B^2$, but not the other way round",
           "$A = \\sqrt{2x + 1}$, $B = x - 1$"
          ]
         ],
         "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
        },
        {
         "w": "$x = 4$",
         "r": "Factor $x(x - 4) = 0$. Reject $x = 0$, because it gives $1 = -1$.",
         "m": "A1"
        },
        {
         "w": "The curve is on or above the line for $-\\dfrac12 \\le x \\le 4$",
         "r": "Begin where the curve begins, at $2x + 1 = 0$.",
         "m": "A1",
         "rules": [
          [
           "Even root domain",
           "an even root needs $\\text{radicand} \\ge 0$",
           "the radicand is $2x + 1$"
          ]
         ],
         "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
        },
        {
         "f": "[[plot -2 7 -3 5 | grid | root 1.4142,-0.5,0 | dash 1,-1 | pt -0.5,0 nw (−½, 0) | pt 4,3 n (4, 3)]]",
         "c": "The curve is on or above the line from x = −½ to x = 4."
        },
        {
         "k": "$x = 0$ gives $1 \\ge -1$, which is true, but $x = 5$ gives $\\sqrt{11} \\ge 4$, which is false."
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
         "p": "A cube root has no domain limit and keeps the order, so cube each inequality and then combine."
        },
        {
         "w": "$x + 2 \\ge -27$",
         "r": "Cube both sides of the first inequality.",
         "m": "M1",
         "y": "A larger number has a larger cube, even when the numbers are negative."
        },
        {
         "w": "$x \\ge -29$",
         "r": "Subtract $2$.",
         "m": "A1"
        },
        {
         "w": "$x + 2 < 8$, so $x < 6$",
         "r": "Cube the second inequality, then subtract $2$.",
         "m": "M1"
        },
        {
         "w": "$-29 \\le x < 6$",
         "r": "Keep the values that satisfy both.",
         "m": "A1"
        },
        {
         "f": "[[nl -32 12 4 | [-29,6)]]",
         "c": ""
        },
        {
         "k": "$x = -29$ gives $\\sqrt[3]{-27} = -3$, which is allowed. $x = 6$ gives $\\sqrt[3]{8} = 2$, which is not."
        }
       ],
       "ans": "$-29 \\le x < 6$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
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
       "ok": false,
       "y": "A graph with a jump in it can still be a function."
      },
      {
       "t": "Whether it is increasing",
       "fb": "A test line cannot show that.",
       "ok": false,
       "y": "A falling graph also passes, so direction is not what the test checks."
      },
      {
       "t": "Whether it has an inverse function",
       "fb": "That is the horizontal line test.",
       "ok": false,
       "y": "That is the job of the horizontal line test, which looks for repeated outputs."
      }
     ],
     "sol": [
      {
       "p": "A vertical line picks out one input. Ask what it would mean if that line met the graph twice."
      },
      {
       "w": "One $x$, one $y$",
       "r": "A function gives each input one output, so a vertical line may meet the graph only once.",
       "rules": [
        [
         "Vertical line test",
         "a graph is a function if no vertical line meets it twice",
         ""
        ]
       ],
       "y": "A vertical line is one input. Meeting the graph twice would mean two outputs for that input."
      },
      {
       "f": "[[plot -6 6 -4 6 | fn x^2/3-2 | va 2]]",
       "c": "Each vertical line meets the graph of a function at most once."
      },
      {
       "k": "A circle fails: the line $x = 0$ meets $x^2 + y^2 = 1$ at two points."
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
       "ok": false,
       "y": "A flat line lies along one horizontal line, so that output repeats everywhere."
      },
      {
       "t": "$y = x^2$",
       "fb": "$2$ and $-2$ give the same output.",
       "ok": false,
       "y": "$x^2$ gives $4$ at both $x = 2$ and $x = -2$."
      },
      {
       "t": "$y = x^3$",
       "fb": "Each output comes from only one input.",
       "ok": true
      },
      {
       "t": "$y = |x|$",
       "fb": "Two inputs give each positive output.",
       "ok": false,
       "y": "$|x|$ gives $4$ at both $x = 4$ and $x = -4$."
      }
     ],
     "sol": [
      {
       "p": "The test fails when two inputs share an output. Look for a graph that never turns back."
      },
      {
       "w": "$x^3$ always increases",
       "r": "Check each graph for a height it reaches twice.",
       "rules": [
        [
         "Horizontal line test",
         "the inverse is a function if no horizontal line meets the graph twice",
         ""
        ]
       ],
       "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
      },
      {
       "f": "[[plot -3 3 -8 8 | fn x^3 | ha 4]]",
       "c": "Each horizontal line meets y = x³ once."
      },
      {
       "k": "Solving $x^3 = c$ gives one cube root for every $c$, so no height repeats."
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
       "ok": false,
       "y": "It was already called a function. This test says nothing against that."
      },
      {
       "t": "It is linear",
       "fb": "Non-horizontal lines pass.",
       "ok": false,
       "y": "A sloping straight line passes the horizontal line test."
      },
      {
       "t": "Its inverse is not a function",
       "fb": "Swapping inputs and outputs gives two outputs for one input.",
       "ok": true
      },
      {
       "t": "It has no inverse relation",
       "fb": "The relation can always be swapped.",
       "ok": false,
       "y": "Swapping the pairs always gives a relation, even when it is not a function."
      }
     ],
     "sol": [
      {
       "p": "An inverse swaps inputs and outputs. See what happens to two inputs that shared an output."
      },
      {
       "w": "Two inputs share an output",
       "r": "Say what a failed horizontal line test shows.",
       "rules": [
        [
         "Horizontal line test",
         "the inverse is a function if no horizontal line meets the graph twice",
         ""
        ]
       ],
       "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
      },
      {
       "w": "After swapping, one input has two outputs",
       "r": "Reverse each of the two pairs.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "f": "[[plot -4 4 -3 8 | fn x^2 | ha 4 | pt -2,4 nw (−2, 4) | pt 2,4 ne (2, 4)]]",
       "c": "An example: two inputs give the output 4, so the inverse would send 4 to both −2 and 2."
      },
      {
       "k": "With $y = x^2$, the points $(2, 4)$ and $(-2, 4)$ swap to $(4, 2)$ and $(4, -2)$."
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
         "p": "Use two different lines on the graph: a vertical one for the function and a horizontal one for the inverse."
        },
        {
         "w": "Yes, it passes the vertical line test",
         "r": "Check whether any vertical line meets the graph twice.",
         "m": "R1",
         "rules": [
          [
           "Vertical line test",
           "a graph is a function if no vertical line meets it twice",
           ""
          ]
         ],
         "y": "A vertical line is one input. Meeting the graph twice would mean two outputs for that input."
        },
        {
         "w": "The inverse is not a function",
         "r": "Check whether any horizontal line meets the graph twice.",
         "m": "R1",
         "rules": [
          [
           "Horizontal line test",
           "the inverse is a function if no horizontal line meets the graph twice",
           ""
          ]
         ],
         "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
        },
        {
         "f": "[[plot -5 5 -6 8 | 1,0,-4 | ha 3 | pt -2.646,3 nw | pt 2.646,3 ne]]",
         "c": "A horizontal line meets the graph twice."
        },
        {
         "k": "$x = 3$ and $x = -3$ both give $y = 5$, so the swapped relation sends $5$ to two values."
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
         "p": "A function needs each $x$ once. Its inverse needs each $y$ once, so look along both lists."
        },
        {
         "w": "$R$ is a function",
         "r": "See that no $x$-value is listed twice.",
         "m": "R1"
        },
        {
         "f": "[[map 4 5 7 | 1 2 3 4 | 4>1 5>2 4>3 7>4 | y ; x]]",
         "c": "Reverse every arrow. The input $4$ now has two outputs."
        },
        {
         "w": "The inverse is not a function",
         "r": "See that the $y$-value $4$ appears twice.",
         "m": "R1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "k": "Swapped, the pairs are $(4, 1)$, $(5, 2)$, $(4, 3)$ and $(7, 4)$: $4$ goes to both $1$ and $3$."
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
         "p": "Find the output that repeats. Removing either one of its pairs fixes the problem."
        },
        {
         "w": "Remove $(1, 4)$",
         "r": "Take away one of the two pairs with output $4$.",
         "m": "M1"
        },
        {
         "w": "$\\{(2, 5), (3, 4), (4, 7)\\}$",
         "r": "List what is left and confirm that every output is different.",
         "m": "A1"
        },
        {
         "f": "[[map 4 5 7 | 2 3 4 | 5>2 4>3 7>4 | y ; x]]",
         "c": "Now every input of the inverse has one output."
        },
        {
         "k": "The inverse is now $(5, 2)$, $(4, 3)$, $(7, 4)$, with no first value repeated."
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
         "p": "The value of $k$ changes the shape of the graph. Treat a sloping line and a flat line separately."
        },
        {
         "f": "[[plot -5 5 -3 9 | grid | fn 2*x+3 | fd 3 | tag 1.6,6.2 w k = 2 | tag 4,3 s k = 0]]",
         "c": "A horizontal line meets the sloping line once and lies along the flat one."
        },
        {
         "w": "If $k \\ne 0$, the graph is a sloping line",
         "r": "Check that a sloping line meets each horizontal line exactly once.",
         "m": "M1",
         "rules": [
          [
           "Horizontal line test",
           "the inverse is a function if no horizontal line meets the graph twice",
           ""
          ]
         ],
         "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
        },
        {
         "w": "If $k = 0$, $f(x) = 3$ for every $x$",
         "r": "See that the flat line fails the test.",
         "m": "M1"
        },
        {
         "w": "$k \\ne 0$",
         "r": "State the condition on $k$.",
         "m": "A1"
        },
        {
         "k": "Algebra agrees: $kx + 3 = y$ gives $x = \\dfrac{y - 3}{k}$, one value for each $y$, only when $k$ is not $0$."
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
       "ok": false,
       "y": "Solving $2x - 5 = 0$ only finds where the graph crosses the $x$-axis."
      },
      {
       "t": "Swap $x$ and $y$",
       "fb": "The inverse reverses inputs and outputs.",
       "ok": true
      },
      {
       "t": "Change the signs",
       "fb": "That gives $-f(x)$.",
       "ok": false,
       "y": "Changing the signs reflects the graph in the $x$-axis."
      },
      {
       "t": "Take $\\dfrac{1}{2x - 5}$",
       "fb": "That is the reciprocal.",
       "ok": false,
       "y": "A reciprocal divides $1$ by the value. It does not reverse the process."
      }
     ],
     "sol": [
      {
       "p": "An inverse reverses what goes in and what comes out. Ask which step makes that reversal."
      },
      {
       "w": "$x = 2y - 5$",
       "r": "Swap $x$ and $y$, so the old output becomes the new input.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "w": "$y = \\dfrac{x + 5}{2}$",
       "r": "Finish by adding $5$, then dividing by $2$."
      },
      {
       "k": "$(4, 3)$ is on $y = 2x - 5$, and $(3, 4)$ is on the inverse, since $(3 + 5) \\div 2 = 4$."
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
       "ok": false,
       "y": "Changed the sign of the whole function, which reflects it."
      },
      {
       "t": "$f^{-1}(x) = 7 - x$",
       "fb": "The order of subtraction matters.",
       "ok": false,
       "y": "Subtracted in the wrong order, which makes $x$ negative."
      },
      {
       "t": "$f^{-1}(x) = \\dfrac{1}{x + 7}$",
       "fb": "$f^{-1}$ is not a reciprocal.",
       "ok": false,
       "y": "Read $f^{-1}$ as a reciprocal. Here the $-1$ means inverse."
      }
     ],
     "sol": [
      {
       "p": "The function adds $7$. Its inverse has to undo exactly that."
      },
      {
       "w": "$x = y + 7$",
       "r": "Swap $x$ and $y$ in $y = x + 7$.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "w": "$f^{-1}(x) = x - 7$",
       "r": "Subtract $7$ from both sides."
      },
      {
       "f": "[[plot -10 10 -9 9 | grid | line 1,7 | line 1,-7 | dash 1,0]]",
       "c": "The two graphs are reflections in the dashed line y = x."
      },
      {
       "k": "Put the inverse into $f$: $(x - 7) + 7 = x$."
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
       "ok": false,
       "y": "The inverse is built from the pairs of $f$, so the two are closely linked."
      },
      {
       "t": "They are equal",
       "fb": "Inputs of $f$ become outputs of $f^{-1}$.",
       "ok": true
      },
      {
       "t": "They are opposites",
       "fb": "Signs are not involved.",
       "ok": false,
       "y": "No signs change when coordinates swap."
      },
      {
       "t": "The range is always bigger",
       "fb": "They are the same set.",
       "ok": false,
       "y": "Each input of $f$ is an output of $f^{-1}$ and nothing extra is added."
      }
     ],
     "sol": [
      {
       "p": "Follow one point from $f$ to its inverse and see where the $x$-value goes."
      },
      {
       "f": "[[plot -1 7 -1 7 | fn x^2/4+1 ; 0 4.8 | fd 2*sqrt(x-1) ; 1 7 | dash 1,0 | pt 4,5 nw (a, b) | pt 5,4 se (b, a)]]",
       "c": "Let $a$ be an input of $f$ and let $b$ be its output. The inverse is dashed."
      },
      {
       "w": "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
       "r": "Swap the coordinates of a point.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "w": "The input $a$ of $f$ becomes an output of $f^{-1}$",
       "r": "Read where $a$ ends up."
      },
      {
       "k": "$\\sqrt{x - 5}$ has domain $x \\ge 5$. Its inverse, $x^2 + 5$ with $x \\ge 0$, has range $y \\ge 5$."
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
         "p": "The function multiplies by $3$, subtracts $4$ and halves. Swap, then undo these in reverse order."
        },
        {
         "w": "$x = \\dfrac{3y - 4}{2}$",
         "r": "Swap $x$ and $y$.",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "$2x = 3y - 4$",
         "r": "Multiply both sides by $2$.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}(x) = \\dfrac{2x + 4}{3}$",
         "r": "Add $4$, then divide by $3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 8 -6 7 | grid | line 1.5,-2 | line 0.667,1.333 | dash 1,0 | pt 4,4 nw (4, 4)]]",
         "c": "The graphs are reflections in the dashed line y = x."
        },
        {
         "k": "$f(2) = 1$, and the inverse sends $1$ back: $(2 + 4) \\div 3 = 2$."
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
         "p": "Swap and solve for $y$. The range of $f$ becomes the domain of the inverse, so state it."
        },
        {
         "w": "$x = \\sqrt{y - 5}$",
         "r": "Swap $x$ and $y$.",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "$x^2 = y - 5$",
         "r": "Square both sides.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}(x) = x^2 + 5$, $x \\ge 0$",
         "r": "Add $5$, and give the range of $f$ as the domain.",
         "m": "A1"
        },
        {
         "k": "A round trip returns the start: $f(9) = 2$, then $f^{-1}(2) = 4 + 5 = 9$."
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
         "p": "The range of $f$ comes from the square root. An inverse swaps domain and range."
        },
        {
         "w": "Range of $f$: $y \\ge 0$",
         "r": "Use the fact that a square root is never negative.",
         "m": "A1"
        },
        {
         "w": "Range of $f^{-1}$: $y \\ge 5$",
         "r": "Copy the domain of $f$.",
         "m": "A1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "f": "[[plot -1 12 -1 12 | grid | root 1,5,0 | fn x^2+5 ; 0 12 | dash 1,0 | pt 5,0 se (5, 0) | pt 0,5 se (0, 5)]]",
         "c": "The graphs are reflections in the dashed line y = x."
        },
        {
         "k": "The end point $(5, 0)$ of $f$ swaps to $(0, 5)$, the lowest point of the inverse."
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
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why $g$ has no inverse function on all real numbers, and give a restriction.",
       "sol": [
        {
         "p": "A parabola gives the same height on both sides of its vertex. Keep only one side."
        },
        {
         "w": "$g(1) = g(3) = 2$",
         "r": "Find two inputs that share an output.",
         "m": "R1",
         "rules": [
          [
           "Horizontal line test",
           "the inverse is a function if no horizontal line meets the graph twice",
           ""
          ]
         ],
         "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
        },
        {
         "f": "[[plot -2 6 -1 9 | fd (x-2)^2+1 ; -2 2 | fn (x-2)^2+1 ; 2 6 | pt 2,1 s (2, 1)]]",
         "c": "The solid half, with x ≥ 2, passes the horizontal line test."
        },
        {
         "w": "Restrict to $x \\ge 2$",
         "r": "Cut the parabola at the vertex and keep the right side.",
         "m": "A1"
        },
        {
         "k": "On $x \\ge 2$ the values $g(2) = 1$, $g(3) = 2$, $g(4) = 5$ only increase."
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
         "p": "With the domain cut at the vertex, only one square root fits. Swap and solve."
        },
        {
         "w": "$x = (y - 2)^2 + 1$",
         "r": "Swap $x$ and $y$.",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "$y - 2 = \\sqrt{x - 1}$",
         "r": "Subtract $1$, then take the positive root, because $y \\ge 2$.",
         "m": "M1"
        },
        {
         "w": "$g^{-1}(x) = 2 + \\sqrt{x - 1}$, $x \\ge 1$",
         "r": "Add $2$, and take the domain from the range of $g$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 9 -1 9 | grid | fn (x-2)^2+1 ; 2 9 | root 1,1,2 | dash 1,0]]",
         "c": "The restricted g and its inverse are reflections in y = x."
        },
        {
         "k": "Send $4$ through both: $g$ gives $5$, and $g^{-1}$ brings it back as $2 + \\sqrt4 = 4$."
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
       "ok": false,
       "y": "Reflection in $y = -x$ swaps the coordinates and also changes both signs."
      },
      {
       "t": "The $x$-axis",
       "fb": "That changes the sign of $y$.",
       "ok": false,
       "y": "Reflection in the $x$-axis only changes the sign of $y$."
      },
      {
       "t": "$y = x$",
       "fb": "Reflection there swaps the coordinates.",
       "ok": true
      },
      {
       "t": "The $y$-axis",
       "fb": "That changes the sign of $x$.",
       "ok": false,
       "y": "Reflection in the $y$-axis only changes the sign of $x$."
      }
     ],
     "sol": [
      {
       "p": "An inverse swaps the coordinates of every point. Find the mirror line that does that."
      },
      {
       "w": "$(a, b) \\to (b, a)$",
       "r": "Let $a$ and $b$ be the coordinates of any point on the graph, and swap them.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "f": "[[plot -6 6 -5 5 | grid | line 2,1 | line 0.5,-0.5 | dash 1,0 | pt 1,3 nw (a, b) | pt 3,1 se (b, a)]]",
       "c": "An example with a line and its inverse."
      },
      {
       "k": "$(1, 3)$ and $(3, 1)$ have midpoint $(2, 2)$, which lies on $y = x$."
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
       "ok": false,
       "y": "Took reciprocals. The $-1$ in $f^{-1}$ means inverse."
      },
      {
       "t": "$(-5, 2)$",
       "fb": "The coordinates swap.",
       "ok": true
      },
      {
       "t": "$(-2, 5)$",
       "fb": "Signs do not change.",
       "ok": false,
       "y": "Changed the signs, which is a half turn and not a swap."
      },
      {
       "t": "$(5, -2)$",
       "fb": "This negates the swapped pair.",
       "ok": false,
       "y": "Swapped the numbers and then also changed both signs."
      }
     ],
     "sol": [
      {
       "p": "The inverse runs $f$ backwards: what $f$ gave out, the inverse takes in."
      },
      {
       "w": "$f(2) = -5$, so $f^{-1}(-5) = 2$",
       "r": "Exchange the input and the output.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "f": "[[plot -7 7 -7 7 | grid | dash 1,0 | pt 2,-5 e (2, −5) | pt -5,2 n (−5, 2) | guide 2,-5 -5,2]]",
       "c": ""
      },
      {
       "k": "Reflecting $(-5, 2)$ in the line $y = x$ returns $(2, -5)$."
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
       "ok": false,
       "y": "A point on the $y$-axis reflects to the $x$-axis, so only the origin would stay."
      },
      {
       "t": "They never meet",
       "fb": "Lines like $2x - 4$ show they can.",
       "ok": false,
       "y": "Many functions meet their inverses, as $2x - 4$ does at $(4, 4)$."
      },
      {
       "t": "At $(0, 0)$ only",
       "fb": "Other points are possible.",
       "ok": false,
       "y": "$2x - 4$ meets its inverse at $(4, 4)$, so the origin is not the only place."
      }
     ],
     "sol": [
      {
       "p": "A point shared by $f$ and its mirror image is often one that the mirror does not move."
      },
      {
       "f": "[[plot -4 6 -4 6 | grid | fn 2*x-3 | fd (x+3)/2 | dash 1,0 | pt 3,3 nw (a, a)]]",
       "c": "Here $f(x) = 2x - 3$ is solid. Let $a$ be the $x$-value where the graphs meet. The point is on the line $y = x$."
      },
      {
       "w": "$f(a) = a$ means $f^{-1}(a) = a$",
       "r": "Look for a point that reflects onto itself.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "k": "$2x - 4$ and its inverse $\\tfrac12 x + 2$ both pass through $(4, 4)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p14-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Points",
     "stem": "The points $(-3, -7)$, $(-1, -4)$, $(4, 1)$ and $(6, 5)$ are on the graph of $f$, which is one-to-one.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write four points on $f^{-1}$.",
       "sol": [
        {
         "p": "The question gives points, not a rule. Each point of the inverse is a swapped point of $f$."
        },
        {
         "w": "Swap each pair",
         "r": "Reverse the two coordinates of every point.",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "$(-7, -3)$, $(-4, -1)$, $(1, 4)$, $(5, 6)$",
         "r": "Write the new points.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -8 8 | grid | dash 1,0 | dots -3,-7 -1,-4 4,1 6,5 | open -7,-3 -4,-1 1,4 5,6]]",
         "c": "Filled points are on f and open points are on its inverse. Each pair is a reflection in the dashed line."
        },
        {
         "k": "Swapping a second time gives back the four original points."
        }
       ],
       "ans": "$(-7,-3)$, $(-4,-1)$, $(1,4)$, $(5,6)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $f^{-1}(1)$ and $f^{-1}(f(6))$.",
       "sol": [
        {
         "p": "$f^{-1}(1)$ asks which input gives $1$. $f^{-1}(f(6))$ does a step and then undoes it."
        },
        {
         "w": "$f^{-1}(1) = 4$",
         "r": "Find the point of $f$ with output $1$, which is $(4, 1)$.",
         "m": "A1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "$f^{-1}(f(6)) = 6$",
         "r": "Send $6$ through $f$, then bring the result back.",
         "m": "A1",
         "rules": [
          [
           "Inverse functions",
           "$f(g(x)) = x$ and $g(f(x)) = x$",
           ""
          ]
         ],
         "y": "Each function undoes the other, so doing both brings back the starting number."
        },
        {
         "k": "The long way agrees: $f(6) = 5$, and $f^{-1}(5) = 6$."
        }
       ],
       "ans": "$4$ and $6$"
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
         "p": "A line needs only two points. Swap them to get two points on the inverse."
        },
        {
         "w": "$f$ goes through $(0, -4)$ and $(2, 0)$",
         "r": "Find where $f$ crosses the axes.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}$ goes through $(-4, 0)$ and $(0, 2)$",
         "r": "Swap the coordinates of those points.",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "[[plot -6 8 -6 8 | grid | line 2,-4 | line 0.5,2 | dash 1,0 | pt 4,4 se (4, 4)]]",
         "r": "The dashed line is $y = x$.",
         "m": "A1"
        },
        {
         "k": "The two lines should cross on $y = x$, and both pass through $(4, 4)$."
        }
       ],
       "ans": "Lines $y = 2x - 4$ and $y = \\tfrac12x + 2$, meeting at $(4, 4)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t2-p14-f4",
     "type": "frq",
     "level": "On-level",
     "title": "No equation given",
     "stem": "The graph of $y = f(x)$ is made of three line segments, for $-5 \\le x \\le 4$.\n\n[[plot -6 6 -6 6 | grid | seg -5,4 -2,1 cc | seg -2,1 1,0 cc | seg 1,0 4,-3 cc]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Sketch the graph of $f^{-1}$.",
       "sol": [
        {
         "p": "There is no equation to work with, but the corners are easy to read. Move those points, then join them in the same order."
        },
        {
         "w": "$(-5, 4)$, $(-2, 1)$, $(1, 0)$, $(4, -3)$",
         "r": "Read the ends and the corners of $f$.",
         "m": "M1"
        },
        {
         "w": "$(4, -5)$, $(1, -2)$, $(0, 1)$, $(-3, 4)$",
         "r": "Swap the coordinates of each point.",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "[[plot -6 6 -6 6 | grid | segd -5,4 -2,1 | segd -2,1 1,0 | segd 1,0 4,-3 | seg 4,-5 1,-2 cc | seg 1,-2 0,1 cc | seg 0,1 -3,4 cc | dash 1,0]]",
         "r": "Join the new points with segments. The solid graph is $f^{-1}$, the bent dashed one is $f$, and the straight dashed line is $y = x$.",
         "m": "A1"
        },
        {
         "k": "Fold along $y = x$: the segment from $(1, 0)$ to $(4, -3)$ lands on the one from $(0, 1)$ to $(-3, 4)$."
        }
       ],
       "ans": "Segments joining $(4, -5)$, $(1, -2)$, $(0, 1)$ and $(-3, 4)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use the graph of $f$ to write the domain and the range of $f^{-1}$ in interval notation.",
       "sol": [
        {
         "p": "The inverse takes in what $f$ gave out, so its inputs can be read from the heights of the graph of $f$."
        },
        {
         "w": "Domain of $f^{-1}$: $[-3, 4]$",
         "r": "Read the lowest and highest $y$-values of $f$.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           ""
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "w": "Range of $f^{-1}$: $[-5, 4]$",
         "r": "Read the least and greatest $x$-values of $f$.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           ""
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "k": "The four new points have $x$-values from $-3$ to $4$ and $y$-values from $-5$ to $4$."
        }
       ],
       "ans": "Domain $[-3, 4]$, range $[-5, 4]$"
      }
     ],
     "marks": 5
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
         "p": "Plot a few points of $f$, swap them for the inverse, and read the domain of $f^{-1}$ from the range of $f$."
        },
        {
         "w": "$f$ starts at $(1, 0)$ and passes through $(5, 2)$",
         "r": "Choose $x$ values that make $x - 1$ a square.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}(x) = x^2 + 1$ for $x \\ge 0$",
         "r": "Swap, solve, and confirm the points $(0, 1)$ and $(2, 5)$.",
         "m": "M1A1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "Domain $x \\ge 0$",
         "r": "Use the range of $f$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 8 -1 8 | grid | root 1,1,0 | fn x^2+1 ; 0 8 | dash 1,0 | pt 1,0 se (1, 0) | pt 0,1 nw (0, 1)]]",
         "c": ""
        },
        {
         "k": "A further pair agrees: $f(10) = 3$, and $f^{-1}(3) = 10$."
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
       "ok": false,
       "y": "This applies $f$ first, which is $g \\circ f$."
      },
      {
       "t": "$f(x) \\cdot g(x)$",
       "fb": "A circle is not multiplication.",
       "ok": false,
       "y": "The small circle does not mean multiply."
      },
      {
       "t": "$f(x) + g(x)$",
       "fb": "This is a sum.",
       "ok": false,
       "y": "Nothing is added. One output is fed into the other function."
      }
     ],
     "sol": [
      {
       "p": "The small circle chains two functions. Work out which one acts on $x$ first."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 5.88,0 5.88,1.2 3.5,1.2 | name 4.69,0.6 g(x) | arr 5.98,0.6 7.68,0.6 | name 6.83,1.25 f | part 7.78,0 11.42,0 11.42,1.2 7.78,1.2 | name 9.6,0.6 f(g(x))]]",
       "c": "The inside function works first."
      },
      {
       "w": "$(f \\circ g)(x) = f(g(x))$",
       "r": "Apply $g$ to $x$ first, then apply $f$ to that result.",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         ""
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "With $f(x) = x + 1$ and $g(x) = x^2$, $f(g(3)) = 10$ but $g(f(3)) = 16$, so order matters."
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
       "ok": false,
       "y": "Multiplied $f(2)$ by $g(2)$ instead of feeding one into the other."
      },
      {
       "t": "$5$",
       "fb": "This is $f(g(2))$.",
       "ok": false,
       "y": "Applied $g$ first, which gives $f(g(2))$."
      },
      {
       "t": "$7$",
       "fb": "This adds them.",
       "ok": false,
       "y": "Added $f(2)$ and $g(2)$ instead of composing them."
      },
      {
       "t": "$9$",
       "fb": "$f(2) = 3$, and $3^2 = 9$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Work from the inside out: find $f(2)$ first, then use that number as the input of $g$."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 2 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 f | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 g | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
       "c": "Work from the inside out."
      },
      {
       "w": "$f(2) = 2 + 1 = 3$",
       "r": "Put $2$ into $f$."
      },
      {
       "w": "$g(3) = 3^2 = 9$",
       "r": "Put that result into $g$.",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "$g$ is outside and $f$ is inside"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "As a single rule, $g(f(x)) = (x + 1)^2$, and $(2 + 1)^2 = 9$."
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
       "ok": false,
       "y": "A sum of $0$ shows that two values are opposites."
      },
      {
       "t": "Show $f(x) g(x) = 1$",
       "fb": "That tests reciprocals.",
       "ok": false,
       "y": "A product of $1$ shows that two values are reciprocals."
      },
      {
       "t": "Show $f(g(x)) = x$ and $g(f(x)) = x$",
       "fb": "Each undoes the other.",
       "ok": true
      },
      {
       "t": "Show $f(0) = g(0)$",
       "fb": "One value proves nothing.",
       "ok": false,
       "y": "Matching at one input says nothing about undoing."
      }
     ],
     "sol": [
      {
       "p": "Inverses undo each other. Find the test that shows undoing in both directions."
      },
      {
       "w": "Both composites give $x$",
       "r": "Feed each function into the other and see whether $x$ comes back.",
       "rules": [
        [
         "Inverse functions",
         "$f(g(x)) = x$ and $g(f(x)) = x$",
         ""
        ]
       ],
       "y": "Each function undoes the other, so doing both brings back the starting number."
      },
      {
       "f": "[[plot -6 6 -5 5 | grid | line 3,-1 | line 0.333,0.333 | dash 1,0]]",
       "c": "An example of a function and its inverse, reflections in y = x."
      },
      {
       "k": "Try $3x - 1$ with $\\dfrac{x + 1}{3}$: both $f(g(2))$ and $g(f(2))$ return $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t2-p15-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Put one inside the other",
     "stem": "$f(x) = 2x + 5$ and $g(x) = x^2 - 3$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(g(2))$.",
       "sol": [
        {
         "p": "Start with the inside function. Its output is the next input."
        },
        {
         "w": "$g(2) = 2^2 - 3 = 1$",
         "r": "Put $2$ into $g$.",
         "m": "M1"
        },
        {
         "w": "$f(1) = 2(1) + 5 = 7$",
         "r": "Put that result into $f$.",
         "m": "A1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "$g$ is inside, with $g(2) = 1$"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "k": "The other order gives $g(f(2)) = g(9) = 78$, so the order was important."
        }
       ],
       "ans": "$7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $g(f(x))$ and expand it.",
       "sol": [
        {
         "p": "This time $f$ is inside. Write all of $2x + 5$, in brackets, where $x$ stood in $g$."
        },
        {
         "w": "$(2x + 5)^2 - 3$",
         "r": "Replace $x$ with $2x + 5$ in $g$.",
         "m": "M1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "$f$ is inside and $g$ is outside"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "w": "$4x^2 + 20x + 22$",
         "r": "Expand the square, then subtract $3$ from $25$.",
         "m": "A1",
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
         "k": "At $x = 2$ it gives $16 + 40 + 22 = 78$, which is $g(9) = 81 - 3$."
        }
       ],
       "ans": "$4x^2 + 20x + 22$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $f(f(x))$.",
       "sol": [
        {
         "p": "A function can also be put inside itself. Double and add $5$, then do the same again."
        },
        {
         "w": "$2(2x + 5) + 5$",
         "r": "Replace $x$ with $2x + 5$ in $f$.",
         "m": "M1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "$f$ is both inside and outside"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "w": "$4x + 15$",
         "r": "Expand and add.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$2(2x + 5) = 4x + 10$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "Step by step from $1$: $f(1) = 7$ and $f(7) = 19$, and $4(1) + 15 = 19$."
        }
       ],
       "ans": "$4x + 15$"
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
         "p": "There is no equation, so each value is looked up. Find $f(1)$ first and feed it into $g$."
        },
        {
         "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 1 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 f | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 g | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
         "c": "The output of $f$ is the input of $g$."
        },
        {
         "w": "$f(1) = 3$",
         "r": "Find $x = 1$ in the table and read row $f$.",
         "m": "A1"
        },
        {
         "w": "$g(3) = 6$",
         "r": "Use that output as the input of $g$.",
         "m": "A1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "$g$ is outside and $f$ is inside"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "k": "Follow the columns again: $f$ takes $1$ to $3$, and $g$ takes $3$ to $6$."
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
         "p": "An inverse reads a row backwards: find the value in row $g$, then look up to its $x$."
        },
        {
         "w": "$g^{-1}(4) = 1$",
         "r": "Find $4$ in row $g$ and read the $x$ above it.",
         "m": "A1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "$f(g^{-1}(1)) = f(-3) = 6$",
         "r": "Row $g$ shows $1$ under $x = -3$, so then find $f(-3)$.",
         "m": "A1"
        },
        {
         "k": "Reading forwards confirms both: $g(1) = 4$ and $g(-3) = 1$."
        }
       ],
       "ans": "$1$ and $6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t2-p15-f4",
     "type": "frq",
     "level": "On-level",
     "title": "From two graphs",
     "stem": "The solid graph is $y = f(x)$ and the dashed graph is $y = g(x)$.\n\n[[plot -5 6 -5 5 | grid | seg -4,4 0,-4 cc | seg 0,-4 5,1 cc | fd sqrt(x+4) ; -4 5]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(g(5))$.",
       "sol": [
        {
         "p": "Each graph is a machine: go up or down from the input to the curve, then across to the output. Begin with the inside function, $g$."
        },
        {
         "w": "$g(5) = 3$",
         "r": "Find $x = 5$ on the dashed graph and read its height.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "the input of $g$ is $5$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$f(3) = -1$",
         "r": "Use $3$ as the input on the solid graph.",
         "m": "A1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "$g$ is inside and $f$ is outside"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "f": "[[plot -5 6 -5 5 | grid | seg -4,4 0,-4 cc | seg 0,-4 5,1 cc | fd sqrt(x+4) ; -4 5 | pt 5,3 n (5, 3) | pt 3,-1 se (3, −1)]]",
         "c": "The height $3$ of the first point becomes the $x$-value of the second."
        },
        {
         "k": "The right-hand part of $f$ rises $1$ for each step across from $(0, -4)$, so after $3$ steps it is at $-1$."
        }
       ],
       "ans": "$-1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $(g \\circ f)(1)$.",
       "sol": [
        {
         "p": "The circle notation applies the function on the right first, so this time the solid graph comes first."
        },
        {
         "w": "$f(1) = -3$",
         "r": "Read the solid graph at $x = 1$.",
         "m": "M1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "$f$ is inside and $g$ is outside"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "w": "$g(-3) = 1$",
         "r": "Read the dashed graph at $x = -3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 6 -5 5 | grid | seg -4,4 0,-4 cc | seg 0,-4 5,1 cc | fd sqrt(x+4) ; -4 5 | pt 1,-3 se (1, −3) | pt -3,1 nw (−3, 1)]]",
         "c": ""
        },
        {
         "k": "The other order gives something else: $g(1)$ is a little more than $2$, so $f(g(1))$ is near $-2$, not $1$."
        }
       ],
       "ans": "$1$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t2-p15-f5",
     "type": "frq",
     "level": "On-level",
     "title": "A fraction outside",
     "stem": "$f(x) = \\dfrac{2x + 1}{x - 3}$ and $g(x) = 4 - x$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(g(0))$.",
       "sol": [
        {
         "p": "Work from the inside. $g$ turns $0$ into a number, and that number goes into the fraction."
        },
        {
         "w": "$g(0) = 4 - 0 = 4$",
         "r": "Put $0$ into $g$.",
         "m": "M1"
        },
        {
         "w": "$f(4) = \\dfrac{2(4) + 1}{4 - 3} = 9$",
         "r": "Put that result into both places where $x$ appears in $f$.",
         "m": "A1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "$g$ is inside, with $g(0) = 4$"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "k": "The other order gives $g(f(0)) = 4 + \\tfrac13$, so the order matters here."
        }
       ],
       "ans": "$9$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find and simplify $(f \\circ g)(x)$, and state the value of $x$ that is not allowed.",
       "sol": [
        {
         "p": "Replace each $x$ in the fraction with the whole of $4 - x$. Brackets keep the signs right."
        },
        {
         "w": "$\\dfrac{2(4 - x) + 1}{(4 - x) - 3}$",
         "r": "Put $4 - x$ in place of $x$, in brackets, on the top and on the bottom.",
         "m": "M1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "$f(4 - x)$"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "w": "$\\dfrac{8 - 2x + 1}{1 - x}$",
         "r": "Expand the top and collect the numbers below.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$2(4 - x) = 8 - 2x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$\\dfrac{9 - 2x}{1 - x}$",
         "r": "Collect the numbers on the top.",
         "m": "A1"
        },
        {
         "w": "$x \\ne 1$",
         "r": "Find where the new denominator is zero.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           ""
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "k": "At $x = 0$ it gives $\\dfrac91 = 9$, the value from part (a)."
        }
       ],
       "ans": "$\\dfrac{9 - 2x}{1 - x}$, $x \\ne 1$"
      }
     ],
     "marks": 6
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
         "p": "Proving that two functions are inverses needs both composites. Each one must simplify to $x$."
        },
        {
         "w": "$f(g(x)) = 3\\left(\\dfrac{x + 5}{3}\\right) - 5$",
         "r": "Put $g(x)$ into $f$.",
         "m": "M1",
         "rules": [
          [
           "Inverse functions",
           "$f(g(x)) = x$ and $g(f(x)) = x$",
           ""
          ]
         ],
         "y": "Each function undoes the other, so doing both brings back the starting number."
        },
        {
         "w": "$= x + 5 - 5 = x$",
         "r": "Cancel the $3$, then the $5$s.",
         "m": "A1"
        },
        {
         "w": "$g(f(x)) = \\dfrac{(3x - 5) + 5}{3}$",
         "r": "Put $f(x)$ into $g$.",
         "m": "M1"
        },
        {
         "w": "$= x$, so $f$ and $g$ are inverses",
         "r": "Cancel again and state the conclusion.",
         "m": "R1"
        },
        {
         "f": "[[plot -5 8 -5 7 | grid | line 3,-5 | line 0.333,1.667 | dash 1,0]]",
         "c": "The graphs are reflections in the dashed line y = x."
        },
        {
         "k": "Test a number: $f(2) = 1$, and $g(1) = 2$."
        }
       ],
       "ans": "$f(g(x)) = g(f(x)) = x$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t2-p15-f6",
     "type": "frq",
     "level": "Advanced",
     "title": "Inverses with a cube",
     "stem": "$f(x) = 2x^3 + 7$ and $g(x) = \\sqrt[3]{\\dfrac{x - 7}{2}}$",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Use composition to show that $f$ and $g$ are inverses.",
       "sol": [
        {
         "p": "A cube and a cube root undo each other once they meet. Put one function inside the other, in both orders, and look for $x$."
        },
        {
         "w": "$f(g(x)) = 2\\left(\\sqrt[3]{\\dfrac{x - 7}{2}}\\right)^3 + 7$",
         "r": "Put all of $g(x)$ in place of $x$ in $f$.",
         "m": "M1",
         "rules": [
          [
           "Inverse functions",
           "$f(g(x)) = x$ and $g(f(x)) = x$",
           ""
          ]
         ],
         "y": "Each function undoes the other, so doing both brings back the starting number."
        },
        {
         "w": "$= 2 \\cdot \\dfrac{x - 7}{2} + 7 = x$",
         "r": "Cube the cube root, cancel the $2$, then add $7$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "cubing undoes the cube root"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "w": "$g(f(x)) = \\sqrt[3]{\\dfrac{(2x^3 + 7) - 7}{2}}$",
         "r": "Put all of $f(x)$ in place of $x$ in $g$.",
         "m": "M1"
        },
        {
         "w": "$= \\sqrt[3]{x^3} = x$",
         "r": "Subtract the $7$s and cancel the $2$.",
         "m": "A1"
        },
        {
         "w": "Both composites give $x$, so $f$ and $g$ are inverses",
         "r": "State the conclusion.",
         "m": "R1"
        },
        {
         "k": "With a number: $f(1) = 9$, and $g(9) = \\sqrt[3]{1} = 1$ brings it back."
        },
        {
         "n": "An even power would not work like this for every $x$, because $\\sqrt{x^2} = |x|$."
        }
       ],
       "ans": "$f(g(x)) = g(f(x)) = x$"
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
   "id": "t2-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which is $\\sqrt[3]{-64}$?",
   "opts": [
    {
     "t": "$-4$",
     "fb": "$(-4)^3 = -64$.",
     "ok": true
    },
    {
     "t": "$-8$",
     "fb": "$-8$ squared is $64$, not cubed.",
     "ok": false,
     "y": "Confused cubing with squaring. $(-8)^2 = 64$, but $(-8)^3 = -512$."
    },
    {
     "t": "$4$",
     "fb": "That cubes to $+64$.",
     "ok": false,
     "y": "Gave the number whose cube is $+64$. The sign has to match."
    },
    {
     "t": "Not real",
     "fb": "Odd roots of negatives are real.",
     "ok": false,
     "y": "Used the rule for even roots. A cube root of a negative number is real."
    }
   ],
   "sol": [
    {
     "p": "The index is odd, so a negative number has a real cube root. Find the number whose cube is $-64$."
    },
    {
     "w": "$(-4)^3 = -64$",
     "r": "Test a negative number by cubing it.",
     "rules": [
      [
       "Meaning of an nth root",
       "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
       "$n = 3$, $a = -64$, $b = -4$"
      ]
     ],
     "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
    },
    {
     "k": "Divide step by step: $-64 \\div (-4) = 16$, and $16 \\div (-4) = -4$, so there are three equal factors."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "t2-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is $25^{3/2}$?",
   "opts": [
    {
     "t": "$50$",
     "fb": "This doubles.",
     "ok": false,
     "y": "Doubled $25$. The exponent $\\tfrac32$ means a square root, then a cube."
    },
    {
     "t": "$125$",
     "fb": "$(\\sqrt{25})^3 = 5^3$.",
     "ok": true
    },
    {
     "t": "$15$",
     "fb": "$5 \\times 3$ is not $5^3$.",
     "ok": false,
     "y": "Multiplied $5$ by $3$. Cubing means $5 \\cdot 5 \\cdot 5$."
    },
    {
     "t": "$37.5$",
     "fb": "This multiplies by $\\tfrac32$.",
     "ok": false,
     "y": "Multiplied $25$ by $\\tfrac32$. An exponent is not a multiplier."
    }
   ],
   "sol": [
    {
     "p": "The exponent $\\tfrac32$ holds two steps. Do the square root first, because $25$ is a square."
    },
    {
     "w": "$25^{3/2} = \\left(\\sqrt{25}\\right)^3 = 5^3$",
     "r": "Use the $2$ as a square root and keep the $3$ as a power.",
     "rules": [
      [
       "Rational exponent",
       "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
       "$a = 25$, $m = 3$, $n = 2$"
      ]
     ],
     "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
    },
    {
     "w": "$5^3 = 125$",
     "r": "Cube the root."
    },
    {
     "k": "Since $25 = 5^2$, the expression is $5^{2 \\times 3/2} = 5^3$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "t2-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which is equal to $\\sqrt{50} - \\sqrt{8}$?",
   "opts": [
    {
     "t": "$3\\sqrt{2}$",
     "fb": "$5\\sqrt2 - 2\\sqrt2$.",
     "ok": true
    },
    {
     "t": "$7\\sqrt{2}$",
     "fb": "This adds.",
     "ok": false,
     "y": "Added the numbers in front instead of subtracting."
    },
    {
     "t": "$\\sqrt{42}$",
     "fb": "Roots do not subtract under one sign.",
     "ok": false,
     "y": "Subtracted under one root. $\\sqrt{a} - \\sqrt{b}$ is not $\\sqrt{a - b}$."
    },
    {
     "t": "$3$",
     "fb": "The $\\sqrt2$ remains.",
     "ok": false,
     "y": "Dropped the $\\sqrt2$, which stays in every term."
    }
   ],
   "sol": [
    {
     "p": "Both $50$ and $8$ are a square number times $2$, so simplify before subtracting."
    },
    {
     "w": "$\\sqrt{50} - \\sqrt{8} = 5\\sqrt2 - 2\\sqrt2$",
     "r": "Take out the square factors $25$ and $4$.",
     "rules": [
      [
       "Product of roots",
       "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
       "$50 = 25 \\cdot 2$ and $8 = 4 \\cdot 2$"
      ]
     ],
     "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
    },
    {
     "w": "$3\\sqrt2$",
     "r": "Subtract the numbers in front.",
     "rules": [
      [
       "Like radicals",
       "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
       "$p = 5$, $q = -2$, $a = 2$"
      ]
     ],
     "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
    },
    {
     "k": "As decimals, $7.07 - 2.83 = 4.24$, and $3\\sqrt2 \\approx 4.24$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t2-a-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is the range of $y = \\sqrt{x} - 2$?",
   "opts": [
    {
     "t": "$y \\ge 0$",
     "fb": "The graph is shifted down.",
     "ok": false,
     "y": "Used the range of $\\sqrt{x}$ and forgot the shift down."
    },
    {
     "t": "$y \\le -2$",
     "fb": "The root increases.",
     "ok": false,
     "y": "Got the direction wrong. A square root graph rises from its start."
    },
    {
     "t": "All real $y$",
     "fb": "It starts at $-2$.",
     "ok": false,
     "y": "A root graph cannot go below its starting height."
    },
    {
     "t": "$y \\ge -2$",
     "fb": "The smallest value of $\\sqrt x$ is $0$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the lowest value of $\\sqrt{x}$ first, then apply the shift."
    },
    {
     "w": "$\\sqrt{x} \\ge 0$",
     "r": "Note the smallest value of the root.",
     "rules": [
      [
       "Square root graph",
       "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
       "$h = 0$, $k = -2$"
      ]
     ],
     "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
    },
    {
     "w": "$\\sqrt{x} - 2 \\ge -2$, so $y \\ge -2$",
     "r": "Subtract $2$ from both sides."
    },
    {
     "f": "[[plot -1 10 -3 3 | grid | root 1,0,-2 | pt 0,-2 e (0, −2)]]",
     "c": "The lowest point is (0, −2)."
    },
    {
     "k": "The graph begins at $(0, -2)$ and rises without limit."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "t2-a-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which relation has an inverse that is a function?",
   "opts": [
    {
     "t": "$y = 3x + 1$",
     "fb": "It passes the horizontal line test.",
     "ok": true
    },
    {
     "t": "$y = 7$",
     "fb": "Every input gives $7$.",
     "ok": false,
     "y": "A horizontal line lies along $y = 7$, so every input shares one output."
    },
    {
     "t": "$y = |x - 1|$",
     "fb": "It fails the horizontal test.",
     "ok": false,
     "y": "The absolute value graph is a V, so most heights are reached twice."
    },
    {
     "t": "$y = x^2$",
     "fb": "Two inputs give the same output.",
     "ok": false,
     "y": "$x^2$ takes the value $4$ at both $2$ and $-2$."
    }
   ],
   "sol": [
    {
     "p": "A relation has an inverse function only if no output repeats. Look for the graph that never turns or goes flat."
    },
    {
     "w": "A sloping line is one-to-one",
     "r": "Ask which graph meets each horizontal line once.",
     "rules": [
      [
       "Horizontal line test",
       "the inverse is a function if no horizontal line meets the graph twice",
       ""
      ]
     ],
     "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
    },
    {
     "f": "[[plot -4 4 -5 8 | grid | line 3,1 | ha 4]]",
     "c": "Each horizontal line meets y = 3x + 1 once."
    },
    {
     "k": "Solving $3x + 1 = c$ gives the single value $x = \\dfrac{c - 1}{3}$."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "t2-a-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$f(x) = \\dfrac{x}{4} - 1$. What is $f^{-1}(x)$?",
   "opts": [
    {
     "t": "$4x + 1$",
     "fb": "The $1$ must also be multiplied by $4$.",
     "ok": false,
     "y": "Multiplied $x$ by $4$ but not the $1$."
    },
    {
     "t": "$4x + 4$",
     "fb": "Swap: $x = \\tfrac y4 - 1$, so $y = 4(x + 1)$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{4}{x} + 1$",
     "fb": "That takes a reciprocal.",
     "ok": false,
     "y": "Read $f^{-1}$ as a reciprocal."
    },
    {
     "t": "$4x - 1$",
     "fb": "Add $1$ before multiplying by $4$.",
     "ok": false,
     "y": "Undid the steps in the wrong order: adding $1$ comes before multiplying by $4$."
    }
   ],
   "sol": [
    {
     "p": "The function divides by $4$, then subtracts $1$. Undo these in reverse order."
    },
    {
     "w": "$x = \\dfrac{y}{4} - 1$",
     "r": "Swap $x$ and $y$.",
     "rules": [
      [
       "Inverse points",
       "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
       ""
      ]
     ],
     "y": "The inverse runs the function backwards, so what went in now comes out."
    },
    {
     "w": "$x + 1 = \\dfrac{y}{4}$, so $y = 4x + 4$",
     "r": "Add $1$, then multiply every term by $4$."
    },
    {
     "k": "Run it both ways: $f$ sends $8$ to $1$, and $4x + 4$ sends $1$ back to $8$."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "t2-a-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$f(x) = 2x$ and $g(x) = x - 3$. What is $f(g(5))$?",
   "opts": [
    {
     "t": "$12$",
     "fb": "This adds.",
     "ok": false,
     "y": "Added $f(5) = 10$ and $g(5) = 2$."
    },
    {
     "t": "$4$",
     "fb": "$g(5) = 2$, then $f(2) = 4$.",
     "ok": true
    },
    {
     "t": "$7$",
     "fb": "This is $g(f(5))$.",
     "ok": false,
     "y": "Applied $f$ first, which gives $g(f(5))$."
    },
    {
     "t": "$20$",
     "fb": "This multiplies.",
     "ok": false,
     "y": "Multiplied $f(5) = 10$ by $g(5) = 2$."
    }
   ],
   "sol": [
    {
     "p": "The function written inside acts first, so start with $g(5)$."
    },
    {
     "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 5 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 f | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
     "c": "$g$ is inside, so it works first."
    },
    {
     "w": "$g(5) = 5 - 3 = 2$",
     "r": "Put $5$ into the inside function."
    },
    {
     "w": "$f(2) = 2(2) = 4$",
     "r": "Put that result into the outside function.",
     "rules": [
      [
       "Composite function",
       "$(f \\circ g)(x) = f(g(x))$",
       "$f$ is outside and $g$ is inside"
      ]
     ],
     "y": "The inside function runs first, and its output becomes the input of the outside one."
    },
    {
     "k": "As one rule, $f(g(x)) = 2(x - 3)$, and $2(5 - 3) = 4$."
    }
   ],
   "marks": 1,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "t2-a-s-f1",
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
       "p": "Two different bases, each with a fraction exponent. Find each value separately, then multiply."
      },
      {
       "w": "$8^{2/3} = \\left(\\sqrt[3]{8}\\right)^2 = 4$",
       "r": "Take the cube root first, then square.",
       "m": "M1",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$a = 8$, $m = 2$, $n = 3$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "w": "$4^{-1/2} = \\dfrac{1}{\\sqrt{4}} = \\dfrac12$",
       "r": "Turn the minus sign into a reciprocal.",
       "m": "M1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 4$, $n = 1/2$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "$4 \\times \\dfrac12 = 2$",
       "r": "Multiply the two values.",
       "m": "A1"
      },
      {
       "k": "Write both as powers of $2$: $2^2 \\cdot 2^{-1} = 2^1 = 2$."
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
       "p": "Every factor has the base $x$, so only the exponents need working out: add on top, subtract below."
      },
      {
       "w": "$x^{3/4 + 1/2} = x^{5/4}$",
       "r": "Add the exponents in the top.",
       "m": "M1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$a = x$, $m = 3/4$, $n = 1/2$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$x^{5/4 - 1/4} = x^{4/4}$",
       "r": "Subtract the bottom exponent.",
       "m": "M1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$a = x$, $m = 5/4$, $n = 1/4$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "$x$",
       "r": "Simplify the exponent $\\tfrac44$ to $1$.",
       "m": "A1",
       "rules": [
        [
         "Power of one",
         "$a^1 = a$",
         ""
        ]
       ],
       "y": "An exponent counts the factors of the base, so $a^1$ is just one factor of $a$."
      },
      {
       "k": "Test $x = 16$: $8 \\times 4 \\div 2 = 16$."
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
   "id": "t2-a-s-f2",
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
       "p": "Each product can go under one root, and both turn out to be perfect squares."
      },
      {
       "w": "$\\sqrt{324} - \\sqrt{100}$",
       "r": "Multiply the numbers under each root.",
       "m": "M1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$12 \\times 27 = 324$ and $20 \\times 5 = 100$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$18 - 10$",
       "r": "Take both square roots.",
       "m": "A1"
      },
      {
       "w": "$8$",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "Simplify first instead: $2\\sqrt3 \\cdot 3\\sqrt3 = 18$ and $2\\sqrt5 \\cdot \\sqrt5 = 10$."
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
       "p": "The bottom is a number minus a root, so its conjugate will clear the root."
      },
      {
       "w": "$\\dfrac{12}{5 - \\sqrt7} \\cdot \\dfrac{5 + \\sqrt7}{5 + \\sqrt7}$",
       "r": "Multiply top and bottom by $5 + \\sqrt7$.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{12(5 + \\sqrt7)}{25 - 7}$",
       "r": "Multiply out the bottom.",
       "m": "M1A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 5$, $b = \\sqrt7$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$\\dfrac{10 + 2\\sqrt{7}}{3}$",
       "r": "Cancel a factor of $6$ from $12$ and $18$.",
       "m": "A1"
      },
      {
       "k": "Both $12 \\div (5 - 2.646)$ and $(10 + 5.292) \\div 3$ are about $5.10$."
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
   "id": "t2-a-s-f3",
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
       "p": "The domain comes from the radicand, and the minus in front of the root decides the range."
      },
      {
       "w": "Domain $x \\ge 2$",
       "r": "Require $x - 2 \\ge 0$.",
       "m": "A1",
       "rules": [
        [
         "Even root domain",
         "an even root needs $\\text{radicand} \\ge 0$",
         "the radicand is $x - 2$"
        ]
       ],
       "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
      },
      {
       "w": "Range $y \\le 3$",
       "r": "Take away a root that is $0$ or more from $3$.",
       "m": "A1"
      },
      {
       "k": "At $x = 6$ the value is $-2 + 3 = 1$, which is below $3$."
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
       "p": "A minus in front flips the square root graph, so from its start it falls to the right."
      },
      {
       "w": "Start at $(2, 3)$ and go down to the right",
       "r": "Find where the radicand is zero.",
       "m": "M1",
       "rules": [
        [
         "Square root graph",
         "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
         "$a = -1$, $h = 2$, $k = 3$"
        ]
       ],
       "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
      },
      {
       "w": "[[plot 0 12 -2 5 | grid | root -1,2,3 | pt 2,3 ne (2, 3) | pt 6,1 ne (6, 1)]]",
       "r": "Pass through $(3, 2)$, $(6, 1)$, $(11, 0)$.",
       "m": "A1"
      },
      {
       "k": "The curve falls $1$ by $x = 3$, $2$ by $x = 6$ and $3$ by $x = 11$, so it flattens."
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
   "calc": false
  },
  {
   "id": "t2-a-s-f4",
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
       "p": "The root is already alone. Squaring gives a quadratic, so one candidate may be false."
      },
      {
       "w": "$3x + 4 = x^2$",
       "r": "Square both sides.",
       "m": "M1"
      },
      {
       "w": "$(x - 4)(x + 1) = 0$",
       "r": "Move every term to one side, then factor.",
       "m": "M1A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x - 4$, $q = x + 1$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = 4$; reject $x = -1$ since $\\sqrt{1} \\ne -1$",
       "r": "Test each value in the original equation.",
       "m": "R1"
      },
      {
       "f": "[[plot -3 8 -3 7 | grid | root 1.7321,-1.3333,0 | dash 1,0 | pt 4,4 se (4, 4) | open -1,-1]]",
       "c": "The curve meets y = x only at x = 4."
      },
      {
       "k": "At $x = 4$ both sides equal $4$."
      }
     ],
     "ans": "$x = 4$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "t2-a-s-f5",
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
       "p": "The function multiplies by $3$, then subtracts $6$. The inverse undoes these in reverse."
      },
      {
       "w": "$x = 3y - 6$",
       "r": "Swap $x$ and $y$.",
       "m": "M1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "w": "$f^{-1}(x) = \\dfrac{x + 6}{3}$",
       "r": "Add $6$, then divide by $3$.",
       "m": "A1"
      },
      {
       "k": "Test a round trip: $f(5) = 9$, and $(9 + 6) \\div 3 = 5$."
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
       "p": "The two graphs mirror each other in $y = x$. Here they meet on that line."
      },
      {
       "w": "$3x - 6 = x$",
       "r": "Set $f(x)$ equal to $x$ instead of to $f^{-1}(x)$.",
       "m": "M1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "w": "$(3, 3)$",
       "r": "Solve $2x = 6$ and write the point.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 8 -7 7 | grid | line 3,-6 | line 0.333,2 | dash 1,0 | pt 3,3 se (3, 3)]]",
       "c": ""
      },
      {
       "k": "Both $f(3) = 3$ and $f^{-1}(3) = 3$."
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
   "id": "t2-a-s-f6",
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
       "p": "Both sides are zero or more, so squaring is safe. Then check the answer against the domain."
      },
      {
       "w": "$5 - x \\ge 4$",
       "r": "Square both sides.",
       "m": "M1"
      },
      {
       "w": "$x \\le 1$",
       "r": "Subtract $5$, then divide by $-1$ and reverse the sign.",
       "m": "A1"
      },
      {
       "w": "This lies inside the domain $x \\le 5$",
       "r": "Confirm that every answer keeps the root real.",
       "m": "R1",
       "rules": [
        [
         "Even root domain",
         "an even root needs $\\text{radicand} \\ge 0$",
         "the radicand is $5 - x$"
        ]
       ],
       "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
      },
      {
       "f": "[[plot -7 7 -1 5 | grid | fn sqrt(5-x) ; -7 5 | dash 0,2 | pt 1,2 ne (1, 2)]]",
       "c": "The curve is on or above y = 2 for x ≤ 1."
      },
      {
       "k": "$x = -4$ gives $\\sqrt9 = 3 \\ge 2$, while $x = 4$ gives $\\sqrt1 = 1$, which is too small."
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
   "calc": false
  },
  {
   "id": "t2-a-s-f7",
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
       "p": "Substitute each input. Both leave a perfect cube under the root."
      },
      {
       "w": "$f(9) = 2$",
       "r": "Use $\\sqrt[3]{8} = 2$.",
       "m": "A1",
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
       "w": "$f(-7) = -2$",
       "r": "Use $\\sqrt[3]{-8} = -2$.",
       "m": "A1"
      },
      {
       "k": "Cube the outputs and add $1$: $8 + 1 = 9$ and $-8 + 1 = -7$."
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
       "p": "The function subtracts $1$, then takes a cube root. The inverse cubes first, then adds $1$."
      },
      {
       "w": "$x = \\sqrt[3]{y - 1}$",
       "r": "Swap $x$ and $y$.",
       "m": "M1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "w": "$x^3 = y - 1$",
       "r": "Cube both sides.",
       "m": "M1"
      },
      {
       "w": "$f^{-1}(x) = x^3 + 1$",
       "r": "Add $1$ to both sides.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 10 -8 10 | grid | root 1,1,0,3 | fn x^3+1 | dash 1,0]]",
       "c": "The graphs are reflections in the dashed line y = x."
      },
      {
       "k": "Put it into $f$: $\\sqrt[3]{(x^3 + 1) - 1} = x$."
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
       "p": "Use the inverse just found, then compare the two numbers with part (a)."
      },
      {
       "w": "$f^{-1}(2) = 9$",
       "r": "Cube $2$ and add $1$.",
       "m": "A1"
      },
      {
       "w": "It matches $f(9) = 2$",
       "r": "Notice the input and output have traded places.",
       "m": "R1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "k": "The graphs of part (b) show it: $(9, 2)$ on $f$ mirrors $(2, 9)$ on $f^{-1}$."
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
   "id": "t2-a-s-f8",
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
       "p": "The length is given, so put it into the model and simplify."
      },
      {
       "w": "$s = \\sqrt{24 \\times 54} = \\sqrt{1296}$",
       "r": "Put $d = 54$ into the formula.",
       "m": "M1",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$n = 2$, $a = 1296$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "w": "$36$ mph",
       "r": "Take the square root, using $36^2 = 1296$.",
       "m": "A1"
      },
      {
       "k": "Split it up: $\\sqrt{144 \\times 9} = 12 \\times 3 = 36$."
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
       "p": "Now the speed is known and the length is under the root, so square to free it."
      },
      {
       "w": "$60 = \\sqrt{24d}$",
       "r": "Set the speed equal to $60$.",
       "m": "M1"
      },
      {
       "w": "$3600 = 24d$",
       "r": "Square both sides.",
       "m": "M1"
      },
      {
       "w": "$d = 150$ feet",
       "r": "Divide both sides by $24$.",
       "m": "A1"
      },
      {
       "k": "With $d = 150$, the speed is $\\sqrt{3600} = 60$."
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
       "p": "\"Explain how\" asks for a comparison. Put $2d$ in place of $d$ and look for the old speed inside the result."
      },
      {
       "w": "$\\sqrt{24 \\cdot 2d} = \\sqrt{2}\\sqrt{24d}$",
       "r": "Split off the factor $2$ under the root.",
       "m": "M1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$a = 2$, $b = 24d$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$s$ is multiplied by $\\sqrt{2}$",
       "r": "Compare with the old speed: it is not doubled.",
       "m": "R1"
      },
      {
       "f": "[[plot 0 220 0 80 | root 4.899,0,0 | pt 54,36 se (54, 36) | pt 150,60 se (150, 60) | xl skid length d (feet) | yl speed s (mph)]]",
       "c": ""
      },
      {
       "k": "With $d = 54$ the speed is $36$, and at $d = 108$ it is about $50.9 = 36\\sqrt2$."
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
 ],
 "setb": [
  {
   "id": "t2-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which root has the same value as $\\sqrt[3]{27}$?",
   "opts": [
    {
     "t": "$\\sqrt{27}$",
     "fb": "Compare it with $\\sqrt{25}$.",
     "ok": false,
     "y": "Treated all roots of $27$ alike. $\\sqrt{27}$ is a little more than $5$."
    },
    {
     "t": "$\\sqrt[4]{27}$",
     "fb": "Which number to the power $4$ would be $27$?",
     "ok": false,
     "y": "Kept the $27$ and changed only the index. $3^4$ is $81$."
    },
    {
     "t": "$\\sqrt[6]{81}$",
     "fb": "What is $3^6$?",
     "ok": false,
     "y": "The number is right for a fourth root, but the index is $6$."
    },
    {
     "t": "$\\sqrt[4]{81}$",
     "fb": "$3^4 = 81$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the value of the first root. Then look for the option where that value, raised to the index, gives the number inside."
    },
    {
     "w": "$\\sqrt[3]{27} = 3$",
     "r": "Use $3^3 = 27$.",
     "rules": [
      [
       "Meaning of an nth root",
       "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
       "$n = 3$, $a = 27$, $b = 3$"
      ]
     ],
     "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
    },
    {
     "w": "$\\sqrt[4]{81} = 3$",
     "r": "Use $3^4 = 81$.",
     "rules": [
      [
       "Meaning of an nth root",
       "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
       "$n = 4$, $a = 81$, $b = 3$"
      ]
     ],
     "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
    },
    {
     "k": "$81 = 27 \\times 3$, and one more factor of $3$ needs an index that is one greater."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "t2-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which expression is equal to $\\dfrac19$?",
   "opts": [
    {
     "t": "$-27^{2/3}$",
     "fb": "What does a negative exponent mean?",
     "ok": false,
     "y": "A negative exponent does not give a negative number. This is $-9$."
    },
    {
     "t": "$27^{-2/3}$",
     "fb": "$27^{2/3} = 9$, and the minus sign takes the reciprocal.",
     "ok": true
    },
    {
     "t": "$27^{-1/3}$",
     "fb": "Look at the top number of the exponent.",
     "ok": false,
     "y": "Took the cube root and the reciprocal, but did not square. This is $\\tfrac13$."
    },
    {
     "t": "$27^{2/3}$",
     "fb": "Is the value more or less than $1$?",
     "ok": false,
     "y": "Left out the reciprocal. This is $9$."
    }
   ],
   "sol": [
    {
     "p": "The answer is a small positive number, so expect a negative exponent. Then match the $9$."
    },
    {
     "w": "$27^{-2/3} = \\dfrac{1}{27^{2/3}}$",
     "r": "Move the power to the bottom of a fraction.",
     "rules": [
      [
       "Negative exponent",
       "$a^{-n} = \\dfrac{1}{a^n}$",
       "$a = 27$, $n = \\tfrac23$"
      ]
     ],
     "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
    },
    {
     "w": "$= \\dfrac{1}{\\left(\\sqrt[3]{27}\\right)^2} = \\dfrac{1}{3^2} = \\dfrac19$",
     "r": "Take the cube root, then square.",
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
     "k": "In powers of $3$: $\\left(3^3\\right)^{-2/3} = 3^{-2}$, which is $\\tfrac19$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "t2-b-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "If $\\sqrt{k} + \\sqrt{12} = 5\\sqrt3$, what is $k$?",
   "opts": [
    {
     "t": "$9$",
     "fb": "The $\\sqrt3$ is part of what is left.",
     "ok": false,
     "y": "Found that $3$ is needed in front of $\\sqrt3$, but squared only the $3$."
    },
    {
     "t": "$63$",
     "fb": "Roots cannot be added under one root sign.",
     "ok": false,
     "y": "Used $75 - 12$, but $\\sqrt{a} + \\sqrt{b}$ is not $\\sqrt{a + b}$."
    },
    {
     "t": "$27$",
     "fb": "$3\\sqrt3 + 2\\sqrt3 = 5\\sqrt3$.",
     "ok": true
    },
    {
     "t": "$3$",
     "fb": "Which root has the value $3\\sqrt3$?",
     "ok": false,
     "y": "Stopped at the number in front of $\\sqrt3$."
    }
   ],
   "sol": [
    {
     "p": "Write $\\sqrt{12}$ with a $\\sqrt3$ in it. Then see how many more $\\sqrt3$ are needed to make five."
    },
    {
     "w": "$\\sqrt{12} = \\sqrt{4} \\cdot \\sqrt{3} = 2\\sqrt3$",
     "r": "Take the square factor out.",
     "rules": [
      [
       "Product of roots",
       "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
       "$12 = 4 \\times 3$"
      ]
     ],
     "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
    },
    {
     "w": "$\\sqrt{k} = 5\\sqrt3 - 2\\sqrt3 = 3\\sqrt3$",
     "r": "Subtract the like radicals.",
     "rules": [
      [
       "Like radicals",
       "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
       "$5 - 2 = 3$"
      ]
     ],
     "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
    },
    {
     "w": "$k = \\left(3\\sqrt3\\right)^2 = 9 \\times 3 = 27$",
     "r": "Square both sides.",
     "rules": [
      [
       "Squaring both sides",
       "$A = B$ leads to $A^2 = B^2$, but not the other way round",
       "$A = \\sqrt{k}$, $B = 3\\sqrt3$"
      ]
     ],
     "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
    },
    {
     "k": "As decimals, the two terms are about $5.196$ and $3.464$. Their sum, $8.660$, is $5\\sqrt3$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t2-b-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which function has the domain $x \\ge -3$ and the range $y \\ge 1$?",
   "opts": [
    {
     "t": "$y = \\sqrt{x + 1} - 3$",
     "fb": "Which number belongs inside the root?",
     "ok": false,
     "y": "Swapped the two numbers. This has domain $x \\ge -1$ and range $y \\ge -3$."
    },
    {
     "t": "$y = \\sqrt{x - 3} + 1$",
     "fb": "For which $x$ is the inside $0$?",
     "ok": false,
     "y": "The range is right, but this starts at $x = 3$. The sign inside is the opposite."
    },
    {
     "t": "$y = -\\sqrt{x + 3} + 1$",
     "fb": "Which way does the curve go from its start?",
     "ok": false,
     "y": "The start is right, but the minus sign sends the curve down, so $y \\le 1$."
    },
    {
     "t": "$y = \\sqrt{x + 3} + 1$",
     "fb": "The curve starts at $(-3, 1)$ and goes up.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Both inequalities start at an end value. Together these two values are the starting point of the curve."
    },
    {
     "w": "Starting point $(-3, 1)$",
     "r": "Take the least $x$ and the least $y$.",
     "rules": [
      [
       "Square root graph",
       "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
       "$h = -3$, $k = 1$"
      ]
     ],
     "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
    },
    {
     "w": "$y = \\sqrt{x + 3} + 1$",
     "r": "Use a positive root, because $y$ goes up from $1$."
    },
    {
     "f": "[[plot -5 8 -2 6 | root 1,-3,1 | pt -3,1 s (−3, 1)]]",
     "c": ""
    },
    {
     "k": "The input $1$ gives $\\sqrt4 + 1 = 3$, which is above $1$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "t2-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The inverse of $f(x) = x^2$ is not a function. Which change makes the inverse a function?",
   "opts": [
    {
     "t": "Use only $x \\ge -2$",
     "fb": "Are there still two inputs with the same height?",
     "ok": false,
     "y": "The inputs $-1$ and $1$ are both still allowed, and both give $1$."
    },
    {
     "t": "Use only $x \\ge 0$",
     "fb": "Then each height is reached only once.",
     "ok": true
    },
    {
     "t": "Use $f(x) = x^2 + 3$",
     "fb": "Does moving the graph up change its shape?",
     "ok": false,
     "y": "Moved the graph, but a horizontal line can still meet it twice."
    },
    {
     "t": "Use $f(x) = -x^2$",
     "fb": "Does turning the graph over change its shape?",
     "ok": false,
     "y": "Reflected the graph, but a horizontal line can still meet it twice."
    }
   ],
   "sol": [
    {
     "p": "The trouble is that two inputs share one output. Look for the change that removes one input from every pair."
    },
    {
     "f": "[[plot -3 3 -1 6 | fn x^2 ; 0 3 | fd x^2 ; -3 0 | dash 0,4 | pt 2,4 se (2, 4)]]",
     "c": "On x ≥ 0 (solid), a horizontal line meets the graph once."
    },
    {
     "w": "$x \\ge 0$ keeps only one half of the parabola",
     "r": "Test the half with a horizontal line.",
     "rules": [
      [
       "Horizontal line test",
       "the inverse is a function if no horizontal line meets the graph twice",
       "each line meets the half $x \\ge 0$ at most once"
      ]
     ],
     "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
    },
    {
     "k": "On this half the inverse is $y = \\sqrt{x}$, which gives one output for each input."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "t2-b-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The inverse of $f$ is $f^{-1}(x) = 3x - 12$. What is $f(x)$?",
   "opts": [
    {
     "t": "$\\dfrac{x}{3} + 4$",
     "fb": "Swapping and solving gives $\\dfrac{x + 12}{3}$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{x}{3} + 12$",
     "fb": "The $12$ is divided by $3$ as well.",
     "ok": false,
     "y": "Divided only the $x$ by $3$."
    },
    {
     "t": "$\\dfrac{1}{3x - 12}$",
     "fb": "$f^{-1}$ does not mean $1$ over $f$.",
     "ok": false,
     "y": "Took the reciprocal, but the $-1$ here is not an exponent."
    },
    {
     "t": "$\\dfrac{x}{3} - 4$",
     "fb": "What undoes subtracting $12$?",
     "ok": false,
     "y": "Kept the minus sign. Adding undoes subtracting."
    }
   ],
   "sol": [
    {
     "p": "Undoing the inverse brings back $f$, so use the usual method: swap the letters and solve."
    },
    {
     "w": "$x = 3y - 12$",
     "r": "Swap $x$ and $y$.",
     "rules": [
      [
       "Inverse points",
       "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
       "the input and output change places"
      ]
     ],
     "y": "The inverse runs the function backwards, so what went in now comes out."
    },
    {
     "w": "$y = \\dfrac{x + 12}{3} = \\dfrac{x}{3} + 4$",
     "r": "Add $12$, then divide every term by $3$.",
     "rules": [
      [
       "Splitting a fraction",
       "$\\dfrac{p + q}{r} = \\dfrac pr + \\dfrac qr$",
       "$p = x$, $q = 12$, $r = 3$"
      ]
     ],
     "y": "Dividing a sum by a number divides each part of the sum by it."
    },
    {
     "k": "$f(6) = 6$ from this rule, and $f^{-1}(6) = 18 - 12 = 6$."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "t2-b-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$f(x) = 2x$, and $f(g(x)) = 2x + 6$. What is $g(x)$?",
   "opts": [
    {
     "t": "$x + 6$",
     "fb": "Work out $f(x + 6)$.",
     "ok": false,
     "y": "Expected $f$ to double only the $x$. It doubles the $6$ too and gives $12$."
    },
    {
     "t": "$6$",
     "fb": "Work out $f(6)$.",
     "ok": false,
     "y": "Subtracted $f(x)$ from the result, but $g$ is inside $f$, not added to it."
    },
    {
     "t": "$x + 3$",
     "fb": "$2(x + 3) = 2x + 6$.",
     "ok": true
    },
    {
     "t": "$2x + 6$",
     "fb": "Work out $f(2x + 6)$.",
     "ok": false,
     "y": "Gave the result of the whole composition, not the inside function."
    }
   ],
   "sol": [
    {
     "p": "$g$ works first and $f$ then doubles its output. So the output of $g$ is half of the result."
    },
    {
     "w": "$2 \\cdot g(x) = 2x + 6$",
     "r": "Put $g(x)$ into $f$.",
     "rules": [
      [
       "Composite function",
       "$(f \\circ g)(x) = f(g(x))$",
       "the inside function is $g$"
      ]
     ],
     "y": "The inside function runs first, and its output becomes the input of the outside one."
    },
    {
     "w": "$g(x) = x + 3$",
     "r": "Divide both sides by $2$."
    },
    {
     "k": "With $x = 1$: $g$ gives $4$, then $f$ gives $8$, and $2 + 6 = 8$."
    }
   ],
   "marks": 1,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "t2-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Powers of ten and two letters",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Evaluate $1000^{4/3} \\cdot 100^{-1/2}$.",
     "sol": [
      {
       "p": "Both bases are powers of $10$, so each root is easy. Do the roots before the powers."
      },
      {
       "w": "$1000^{4/3} = \\left(\\sqrt[3]{1000}\\right)^4 = 10^4$",
       "r": "Take the cube root, then raise it to the power $4$.",
       "m": "A1",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$a = 1000$, $m = 4$, $n = 3$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "w": "$100^{-1/2} = \\dfrac{1}{\\sqrt{100}} = \\dfrac{1}{10}$",
       "r": "Take the reciprocal of the square root.",
       "m": "M1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 100$, $n = \\tfrac12$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "$10^4 \\times \\dfrac{1}{10} = 1000$",
       "r": "Multiply the two values.",
       "m": "A1"
      },
      {
       "k": "With exponents of $10$ only: $4 - 1 = 3$, and $10^3$ is the answer."
      }
     ],
     "ans": "$1000$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Simplify $\\dfrac{\\left(x^{1/2}\\,y^{2/3}\\right)^6}{x\\,y^5}$, with $x, y > 0$. Use no negative exponents.",
     "sol": [
      {
       "p": "The power $6$ clears both fractions in the exponents. After that, divide one letter at a time."
      },
      {
       "w": "$\\left(x^{1/2}\\,y^{2/3}\\right)^6 = x^3 y^4$",
       "r": "Multiply each exponent by $6$.",
       "m": "M1",
       "rules": [
        [
         "Power of a product",
         "$(ab)^n = a^n b^n$",
         "$n = 6$"
        ],
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$\\tfrac12 \\times 6 = 3$ and $\\tfrac23 \\times 6 = 4$"
        ]
       ],
       "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$.\n$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$\\dfrac{x^3 y^4}{x\\,y^5} = x^{3-1}\\,y^{4-5} = x^2 y^{-1}$",
       "r": "Subtract the exponents for each letter.",
       "m": "A1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$3 - 1 = 2$ for $x$, and $4 - 5 = -1$ for $y$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "$\\dfrac{x^2}{y}$",
       "r": "Write the negative exponent as a division.",
       "m": "A1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = y$, $n = 1$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "k": "With $x = 1$ and $y = 8$ the top is $4^6 = 4096$ and the bottom is $32\\,768$, which gives $\\tfrac18$."
      }
     ],
     "ans": "$\\dfrac{x^2}{y}$"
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
   "id": "t2-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Brackets and a rectangle",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Expand and simplify $\\left(2\\sqrt3 + \\sqrt5\\right)\\left(\\sqrt3 - \\sqrt5\\right)$.",
     "sol": [
      {
       "p": "Treat the roots like letters: there are four products. Two of them turn into whole numbers."
      },
      {
       "f": "[[area √3 −√5 | 2√3 √5 | 6 −2√15 ; √15 −5]]",
       "c": "Each box is one product."
      },
      {
       "w": "$2\\sqrt3\\sqrt3 - 2\\sqrt3\\sqrt5 + \\sqrt5\\sqrt3 - \\sqrt5\\sqrt5$",
       "r": "Multiply each term by each term.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2\\sqrt3$ and then $\\sqrt5$ multiply the second bracket"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$= 6 - 2\\sqrt{15} + \\sqrt{15} - 5$",
       "r": "Work out each product.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$\\sqrt3 \\cdot \\sqrt5 = \\sqrt{15}$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$= 1 - \\sqrt{15}$",
       "r": "Combine the whole numbers and the like radicals.",
       "m": "A1",
       "rules": [
        [
         "Like radicals",
         "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
         "$-2 + 1 = -1$"
        ]
       ],
       "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
      },
      {
       "k": "The brackets are about $5.700$ and $-0.504$, so the product is near $-2.873$. The answer has the same value."
      }
     ],
     "ans": "$1 - \\sqrt{15}$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "A rectangle has an area of $22$ cm$^2$ and a width of $\\left(4 + \\sqrt5\\right)$ cm. Find its length with no root in a denominator.\n\n[[geo auto 210 210 | poly 0,0 3.53,0 3.53,6.24 0,6.24 | side 3.53,0 0,0 length | side 3.53,6.24 3.53,0 4 + √5 | name 1.76,3.1 22 cm²]]",
     "sol": [
      {
       "p": "Length is area over width, which puts a root on the bottom. The conjugate removes it."
      },
      {
       "w": "$\\dfrac{22}{4 + \\sqrt5}$",
       "r": "Divide the area by the width.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$A = 22$, $w = 4 + \\sqrt5$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$= \\dfrac{22}{4 + \\sqrt5} \\cdot \\dfrac{4 - \\sqrt5}{4 - \\sqrt5}$",
       "r": "Multiply top and bottom by the conjugate, $4 - \\sqrt5$.",
       "m": "M1"
      },
      {
       "w": "$= \\dfrac{22\\left(4 - \\sqrt5\\right)}{16 - 5} = \\dfrac{22\\left(4 - \\sqrt5\\right)}{11}$",
       "r": "Multiply out the bottom. The roots cancel.",
       "m": "A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 4$, $b = \\sqrt5$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$= 8 - 2\\sqrt5$ cm",
       "r": "Divide $22$ by $11$ and expand.",
       "m": "A1"
      },
      {
       "k": "Multiply back: $\\left(8 - 2\\sqrt5\\right)\\left(4 + \\sqrt5\\right)$. The terms with $\\sqrt5$ cancel, and $32 - 10$ is $22$."
      }
     ],
     "ans": "$8 - 2\\sqrt5$ cm"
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
   "id": "t2-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A moved cube root",
   "stem": "$g(x) = \\sqrt[3]{x + 1} - 2$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe the transformations that take the graph of $y = \\sqrt[3]{x}$ to the graph of $g$.",
     "sol": [
      {
       "p": "One number is inside the root and one is outside. Inside moves sideways, outside moves up or down."
      },
      {
       "w": "$1$ unit left",
       "r": "Read the $+1$ inside the root. It works the opposite way.",
       "m": "A1",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "$h = -1$"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "w": "$2$ units down",
       "r": "Read the $-2$ outside the root.",
       "m": "A1",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "$k = -2$"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "k": "The center point $(0, 0)$ should move to $(-1, -2)$, and $\\sqrt[3]{-1 + 1} - 2 = -2$."
      }
     ],
     "ans": "$1$ left and $2$ down"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Sketch $g$.\n\n[[plot -10 9 -6 3 | grid]]",
     "sol": [
      {
       "p": "Choose inputs that make $x + 1$ a perfect cube, so that the heights are whole numbers."
      },
      {
       "w": "$(-9, -4)$, $(-2, -3)$, $(-1, -2)$, $(0, -1)$, $(7, 0)$",
       "r": "Use $x + 1 = -8, -1, 0, 1, 8$.",
       "m": "M1",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "the cube roots are $-2, -1, 0, 1, 2$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "w": "[[plot -10 9 -6 3 | grid | root 1,-1,-2,3 | pt -9,-4 s (−9, −4) | pt -1,-2 se (−1, −2) | pt 7,0 n (7, 0)]]",
       "r": "Join the points. The curve is steepest at $(-1, -2)$.",
       "m": "A1"
      },
      {
       "k": "The two sides match by a half turn about $(-1, -2)$, as they do for $y = \\sqrt[3]{x}$ about the origin."
      }
     ],
     "ans": "Curve through $(-9, -4)$, $(-1, -2)$ and $(7, 0)$"
    }
   ],
   "marks": 4,
   "pages": [
    7,
    8
   ],
   "calc": false
  },
  {
   "id": "t2-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Isolate the root",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $x - \\sqrt{x + 7} = 5$.",
     "sol": [
      {
       "p": "Squaring now would not remove the root. Get the root alone first, and test the answers at the end."
      },
      {
       "w": "$x - 5 = \\sqrt{x + 7}$",
       "r": "Subtract $5$ and add the root to both sides.",
       "m": "M1"
      },
      {
       "w": "$x^2 - 10x + 25 = x + 7$",
       "r": "Square both sides.",
       "m": "M1",
       "rules": [
        [
         "Squaring both sides",
         "$A = B$ leads to $A^2 = B^2$, but not the other way round",
         "$A = x - 5$, $B = \\sqrt{x + 7}$"
        ],
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = 5$"
        ]
       ],
       "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them.\nThe bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$x^2 - 11x + 18 = 0$, so $x = 9$ or $x = 2$",
       "r": "Collect the terms and factor: $(x - 9)(x - 2) = 0$.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -9$, $q = -2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 9$ only",
       "r": "Test both. $2 - \\sqrt9 = -1$ is not $5$, so reject $x = 2$.",
       "m": "R1"
      },
      {
       "f": "[[plot -8 13 -6 8 | grid | fn sqrt(x+7) ; -7 13 | fd x-5 | pt 9,4 se (9, 4) | step 2 2]]",
       "c": "$y = \\sqrt{x + 7}$ and $y = x - 5$ meet only at $x = 9$. At $x = 2$ the line is below the axis."
      },
      {
       "k": "$x = 9$ makes the root exactly $4$, and $9 - 4$ is the $5$ that is needed."
      }
     ],
     "ans": "$x = 9$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "t2-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A falling line and its inverse",
   "stem": "$f(x) = 8 - 2x$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $f^{-1}(x)$.",
     "sol": [
      {
       "p": "Swap the letters. Then get $y$ alone, watching the minus sign in front of $2y$."
      },
      {
       "w": "$x = 8 - 2y$",
       "r": "Swap $x$ and $y$.",
       "m": "M1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         "the input and output change places"
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "w": "$2y = 8 - x$, so $f^{-1}(x) = \\dfrac{8 - x}{2}$",
       "r": "Add $2y$, subtract $x$, then divide by $2$.",
       "m": "A1"
      },
      {
       "k": "One pair is enough to see it: $f$ takes $1$ to $6$, and the inverse takes $6$ back to $1$."
      }
     ],
     "ans": "$f^{-1}(x) = \\dfrac{8 - x}{2}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Sketch $f(x) = 8 - 2x$ and its inverse on the same axes.\n\n[[plot -2 10 -2 10 | grid]]",
     "sol": [
      {
       "p": "You do not need the rule of the inverse to draw it. Swap the coordinates of two points on $f$."
      },
      {
       "w": "$(0, 8)$ and $(4, 0)$ on $f$ give $(8, 0)$ and $(0, 4)$ on $f^{-1}$",
       "r": "Find the intercepts of $f$ and swap them.",
       "m": "M1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         "$(0, 8)$ gives $(8, 0)$, and $(4, 0)$ gives $(0, 4)$"
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "w": "[[plot -2 10 -2 10 | grid | line -2,8 | line -0.5,4 | dash 1,0 | pt 0,8 e (0, 8) | pt 8,0 ne (8, 0) | pt 4,0 sw (4, 0) | pt 0,4 w (0, 4) | name 1.7,6 f | name 6.4,1.7 f⁻¹ | name 8,9 y = x]]",
       "r": "Draw both lines. They are mirror images in $y = x$.",
       "m": "A1"
      },
      {
       "k": "They cross at $x = 8 - 2x$, which is $x = \\tfrac83$, and that point is on the line $y = x$."
      }
     ],
     "ans": "Lines $y = 8 - 2x$ and $y = \\dfrac{8 - x}{2}$, mirror images in $y = x$"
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
   "id": "t2-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Keep the domain in mind",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $3 - \\sqrt{x + 1} > 0$.",
     "sol": [
      {
       "p": "Get the root on its own side. The root also needs its inside to be at least zero, which gives a second limit."
      },
      {
       "w": "$\\sqrt{x + 1} < 3$",
       "r": "Add the root to both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "$c = \\sqrt{x + 1}$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$x + 1 < 9$, so $x < 8$",
       "r": "Square both sides. Both are at least $0$, so the order stays.",
       "m": "A1",
       "rules": [
        [
         "Roots keep order",
         "if $0 \\le a < b$, then $\\sqrt{a} < \\sqrt{b}$",
         "$a = x + 1$, $b = 9$"
        ]
       ],
       "y": "A square with more area has a longer side."
      },
      {
       "w": "$-1 \\le x < 8$",
       "r": "Add the limit from the domain, $x + 1 \\ge 0$.",
       "m": "A1",
       "rules": [
        [
         "Even root domain",
         "an even root needs $\\text{radicand} \\ge 0$",
         "the radicand is $x + 1$"
        ]
       ],
       "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
      },
      {
       "f": "[[nl -4 10 | [-1,8)]]",
       "c": ""
      },
      {
       "k": "$x = 3$ gives $3 - 2 = 1 > 0$, while $x = 8$ gives exactly $0$ and is left out."
      }
     ],
     "ans": "$-1 \\le x < 8$"
    }
   ],
   "marks": 3,
   "pages": [
    10,
    11
   ],
   "calc": false
  },
  {
   "id": "t2-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A cubic and its inverse",
   "stem": "$f(x) = (x + 2)^3 - 1$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $f(0)$ and $f(-3)$.",
     "sol": [
      {
       "p": "Work inside the bracket first. A negative number stays negative when it is cubed."
      },
      {
       "w": "$f(0) = 2^3 - 1 = 7$",
       "r": "Put in $x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "the input is $0$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$f(-3) = (-1)^3 - 1 = -2$",
       "r": "Put in $x = -3$.",
       "m": "A1",
       "rules": [
        [
         "Sign of a power",
         "an even power of a negative number is positive, an odd power is negative",
         "the exponent $3$ is odd"
        ]
       ],
       "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
      },
      {
       "k": "The graph rises from left to right, and $-2$ at $x = -3$ is lower than $7$ at $x = 0$."
      }
     ],
     "ans": "$7$ and $-2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $f^{-1}(x)$.",
     "sol": [
      {
       "p": "Swap the letters, then undo the steps from the outside in: the $-1$, the cube, the $+2$."
      },
      {
       "w": "$x = (y + 2)^3 - 1$",
       "r": "Swap $x$ and $y$.",
       "m": "M1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         "the input and output change places"
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "w": "$\\sqrt[3]{x + 1} = y + 2$",
       "r": "Add $1$ to both sides, then take the cube root.",
       "m": "M1",
       "rules": [
        [
         "Cubing both sides",
         "$A = B$ exactly when $A^3 = B^3$",
         "read backwards, with $B = y + 2$"
        ]
       ],
       "y": "Each number has only one cube, and cubing keeps the sign, so no false answers appear."
      },
      {
       "w": "$f^{-1}(x) = \\sqrt[3]{x + 1} - 2$",
       "r": "Subtract $2$.",
       "m": "A1"
      },
      {
       "k": "The input $1$ goes to $27 - 1 = 26$, and the inverse brings $26$ back to $3 - 2 = 1$."
      }
     ],
     "ans": "$f^{-1}(x) = \\sqrt[3]{x + 1} - 2$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Use $f(0) = 7$ to write down $f^{-1}(7)$. Then find $f^{-1}(-9)$.",
     "sol": [
      {
       "p": "The inverse runs backwards, so a known value of $f$ needs no new work. The second value comes from the rule."
      },
      {
       "f": "[[plot -6 10 -6 10 | fn (x+2)^3-1 ; -4 0.2 | fd cbrt(x+1)-2 ; -6 10 | dash 1,0 | pt 0,7 e (0, 7) | pt 7,0 se (7, 0) | step 2 2]]",
       "c": "The inverse is dashed. Swapping the coordinates gives a point on it."
      },
      {
       "w": "$f^{-1}(7) = 0$",
       "r": "Swap the input and the output.",
       "m": "A1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         "$(0, 7)$ is on $f$"
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "w": "$f^{-1}(-9) = \\sqrt[3]{-9 + 1} - 2 = -2 - 2 = -4$",
       "r": "Put $-9$ into the inverse.",
       "m": "A1",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$(-2)^3 = -8$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "k": "Send $-4$ forward through $f$: $(-2)^3 - 1$ is $-9$, where we started."
      }
     ],
     "ans": "$0$ and $-4$"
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
   "id": "t2-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "How far can you see?",
   "stem": "From a height of $h$ meters above the sea, the distance to the horizon is about $d = \\sqrt{13h}$ kilometers.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $d$ when $h = 52$.",
     "sol": [
      {
       "p": "$52$ is a multiple of $13$, so expect a perfect square under the root."
      },
      {
       "w": "$d = \\sqrt{13 \\times 52} = \\sqrt{13 \\times 13 \\times 4}$",
       "r": "Put in $h = 52$ and look for square factors.",
       "m": "M1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$13^2$ and $4$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$= 13 \\times 2 = 26$ km",
       "r": "Take both roots.",
       "m": "A1"
      },
      {
       "k": "$d$ is half of $h$ here, and $13$ is half of $26$: $26^2 = 13 \\times 52$, both $676$."
      }
     ],
     "ans": "$26$ km"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $h$ when $d = 39$.",
     "sol": [
      {
       "p": "Now the unknown is under the root, so square both sides to reach it."
      },
      {
       "f": "[[plot -10 140 -4 46 | fn sqrt(13*x) ; 0 140 | guide 117,0 117,39 | guide 0,39 117,39 | pt 117,39 nw (?, 39) | step 20 10 | xl h (m) | yl d (km)]]",
       "c": "Go across from $39$ to the curve, then down."
      },
      {
       "w": "$39 = \\sqrt{13h}$",
       "r": "Put in $d = 39$.",
       "m": "M1"
      },
      {
       "w": "$1521 = 13h$",
       "r": "Square both sides.",
       "m": "A1",
       "rules": [
        [
         "Squaring both sides",
         "$A = B$ leads to $A^2 = B^2$, but not the other way round",
         "$A = 39$, $B = \\sqrt{13h}$"
        ]
       ],
       "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
      },
      {
       "w": "$h = 117$ m",
       "r": "Divide by $13$.",
       "m": "A1"
      },
      {
       "k": "$13 \\times 117 = 1521$, and its root is $39$."
      }
     ],
     "ans": "$117$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A balloon is $h(t) = 2t$ meters high after $t$ seconds. Write $d$ in terms of $t$, and explain how $d$ changes when $t$ becomes $4$ times as large.",
     "sol": [
      {
       "p": "The height goes into the formula for $d$, so one function sits inside the other."
      },
      {
       "w": "$d(h(t)) = \\sqrt{13 \\times 2t} = \\sqrt{26t}$",
       "r": "Replace $h$ with $2t$.",
       "m": "A1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "the inside function is $h(t) = 2t$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "w": "$\\sqrt{26 \\times 4t} = 2\\sqrt{26t}$, so $d$ is doubled",
       "r": "Take the factor $4$ out of the root.",
       "m": "R1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$\\sqrt4 = 2$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "k": "At $t = 26$ the distance is $26$ km, and at $t = 104$ it is $\\sqrt{2704} = 52$ km."
      }
     ],
     "ans": "$d = \\sqrt{26t}$; it is doubled"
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
