window.UNITS=window.UNITS||{};
window.UNITS.e7={
 "id": "e7",
 "no": 7,
 "title": "Real Numbers and the Pythagorean Theorem",
 "pages": [
  {
   "n": 1,
   "title": "Square roots and cube roots",
   "skills": "Finding square roots; finding cube roots",
   "topic": "Roots and real numbers",
   "uses": [],
   "goal": "Find square and cube roots and use them to solve.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e7-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What are the square roots of $49$?",
     "opts": [
      {
       "t": "$49^2$",
       "fb": "Squaring is the opposite operation.",
       "ok": false,
       "y": "Squared, which is the opposite of what a square root does."
      },
      {
       "t": "$7$ and $-7$",
       "fb": "Both square to $49$.",
       "ok": true
      },
      {
       "t": "only $7$",
       "fb": "$(-7)^2 = 49$ too.",
       "ok": false,
       "y": "Left out the negative number that also squares to $49$."
      },
      {
       "t": "$24.5$",
       "fb": "A square root is not half.",
       "ok": false,
       "y": "Halved the number instead of finding its square root."
      }
     ],
     "sol": [
      {
       "p": "Ask which numbers give $49$ when multiplied by themselves. Think about signs."
      },
      {
       "f": "[[nl -8 8 2 | {-7} U {7}]]",
       "c": "Both numbers are $7$ from zero, so both have square $49$."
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
     "id": "e7-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $\\sqrt[3]{-64}$?",
     "opts": [
      {
       "t": "$-4$",
       "fb": "$(-4)^3 = -64$.",
       "ok": true
      },
      {
       "t": "$4$",
       "fb": "$4^3 = 64$, not $-64$.",
       "ok": false,
       "y": "That cube is positive, so the sign is wrong."
      },
      {
       "t": "$-8$",
       "fb": "$(-8)^3 = -512$.",
       "ok": false,
       "y": "Divided $64$ by $8$ instead of finding the cube root."
      },
      {
       "t": "not a real number",
       "fb": "Cube roots of negative numbers are real.",
       "ok": false,
       "y": "Odd roots of negative numbers do exist."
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
     "id": "e7-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $\\sqrt{9 + 16} = 3 + 4 = 7$. What is wrong?",
     "opts": [
      {
       "t": "Square roots cannot be taken of sums",
       "fb": "They can, after adding.",
       "ok": false,
       "y": "A sum can be rooted once it has been added."
      },
      {
       "t": "The answer should be $12$",
       "fb": "$3 \\times 4$ is not right either.",
       "ok": false,
       "y": "Multiplying $3$ by $4$ gets no closer to the value."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$\\sqrt{25} = 5$, not $7$.",
       "ok": false,
       "y": "Splitting a root across a sum changes the value."
      },
      {
       "t": "Add inside the root first",
       "fb": "$\\sqrt{25} = 5$.",
       "ok": true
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
     "id": "e7-p1-f1",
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
     "id": "e7-p1-f2",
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
     "id": "e7-p1-m4",
     "type": "mcq",
     "kind": "Evaluate",
     "stem": "What is $20 - 3\\sqrt{25} + \\sqrt[3]{-27}$?",
     "opts": [
      {
       "t": "$-58$",
       "fb": "$\\sqrt{25}$ is $5$, not $25$.",
       "ok": false,
       "y": "Squared $5$ where a square root was asked for."
      },
      {
       "t": "$82$",
       "fb": "Multiply before subtracting.",
       "ok": false,
       "y": "Subtracted $3$ from $20$ before multiplying."
      },
      {
       "t": "$2$",
       "fb": "$20 - 15 - 3 = 2$.",
       "ok": true
      },
      {
       "t": "$8$",
       "fb": "The cube root of $-27$ is $-3$, not $3$.",
       "ok": false,
       "y": "Took the cube root of a negative number to be positive."
      }
     ],
     "sol": [
      {
       "p": "Deal with the two roots first, then multiply, then add and subtract from left to right."
      },
      {
       "w": "$20 - 3(5) + (-3) = 2$",
       "r": "Find the roots, then follow the order of operations.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$5^2 = 25$ and $(-3)^3 = -27$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "k": "In order: $20$, take $15$ to get $5$, then take $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e7-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Fractions and equations",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $x^2 = \\dfrac{49}{100}$.",
       "sol": [
        {
         "p": "Undo the squaring with a square root, remembering that two numbers have the same square."
        },
        {
         "w": "$x = \\pm\\sqrt{\\dfrac{49}{100}}$",
         "r": "Take both square roots.",
         "m": "M1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = \\dfrac{49}{100}$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$x = \\pm \\dfrac{7}{10}$",
         "r": "Take the root of top and bottom.",
         "m": "A1",
         "rules": [
          [
           "Quotient of roots",
           "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
           "$\\sqrt{49} = 7$ and $\\sqrt{100} = 10$"
          ]
         ],
         "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
        },
        {
         "k": "Squaring $-0.7$ gives $0.49$, the same as squaring $0.7$."
        }
       ],
       "ans": "$x = \\pm \\dfrac{7}{10}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A cube has volume $216$ cm³. Find the area of one face.\n\n[[solid box 6 6 6 | cap volume 216 cm³]]",
       "sol": [
        {
         "p": "Volume gives the edge of the cube, and the edge gives the face area."
        },
        {
         "w": "Side $= \\sqrt[3]{216} = 6$ cm",
         "r": "Take the cube root.",
         "m": "M1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$6^3 = 216$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "w": "Face area $= 36$ cm²",
         "r": "Square the side.",
         "m": "A1"
        },
        {
         "k": "Six layers of $36$ unit cubes make $216$."
        }
       ],
       "ans": "$36$ cm²"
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
   "title": "Approximating square roots",
   "skills": "Approximating square roots; real numbers",
   "topic": "Roots and real numbers",
   "uses": [
    1
   ],
   "goal": "Estimate a square root between whole numbers, classify real numbers, and write repeating decimals as fractions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e7-p2-m1",
     "type": "mcq",
     "kind": "Repeating decimal",
     "stem": "Which fraction equals $0.\\overline{4}$?",
     "opts": [
      {
       "t": "$\\dfrac{44}{100}$",
       "fb": "This is $0.44$, which stops.",
       "ok": false,
       "y": "Stopped the decimal after two places."
      },
      {
       "t": "$\\dfrac{4}{9}$",
       "fb": "$4 \\div 9 = 0.444\\ldots$",
       "ok": true
      },
      {
       "t": "$\\dfrac{1}{4}$",
       "fb": "This is $0.25$.",
       "ok": false,
       "y": "Took the digit $4$ to mean a quarter."
      },
      {
       "t": "$\\dfrac{4}{10}$",
       "fb": "This is $0.4$, which stops.",
       "ok": false,
       "y": "Read the repeating decimal as if it stopped after one place."
      }
     ],
     "sol": [
      {
       "p": "Call the decimal $x$. Multiplying by $10$ moves one digit and leaves the same endless tail."
      },
      {
       "w": "$10x - x = 4$, so $x = \\dfrac49$",
       "r": "Let $x = 0.444\\ldots$ and subtract.",
       "rules": [
        [
         "Repeating decimal",
         "if a block of $n$ digits repeats, $10^n x - x$ is a whole number",
         "the block is one digit, so $n = 1$"
        ]
       ],
       "y": "Moving one full block lines up the endless tails, so subtracting removes them."
      },
      {
       "k": "Dividing $4$ by $9$ leaves remainder $4$ each time, so the digit $4$ repeats for ever."
      }
     ],
     "marks": 1
    },
    {
     "id": "e7-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Between which two whole numbers is $\\sqrt{40}$?",
     "opts": [
      {
       "t": "$6$ and $7$",
       "fb": "$36 < 40 < 49$.",
       "ok": true
      },
      {
       "t": "$39$ and $41$",
       "fb": "That is $40$, not its root.",
       "ok": false,
       "y": "Looked for numbers around $40$ and ignored the root sign."
      },
      {
       "t": "$5$ and $6$",
       "fb": "$36$ is larger than $40$ is not true.",
       "ok": false,
       "y": "Chose an interval that ends before reaching $40$."
      },
      {
       "t": "$19$ and $21$",
       "fb": "A root is not half.",
       "ok": false,
       "y": "Halved $40$ and chose numbers around it."
      }
     ],
     "sol": [
      {
       "p": "Find the two perfect squares on each side of $40$."
      },
      {
       "f": "[[nl 5 8 | √40: {6.325}]]",
       "c": "√40 is between √36 = 6 and √49 = 7."
      },
      {
       "w": "$6^2 = 36$ and $7^2 = 49$",
       "r": "Find perfect squares on each side.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$36 < 40 < 49$, so take roots of all three"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "k": "Since $40$ is near $36$, the root should be just above $6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e7-p2-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which number is irrational?",
     "opts": [
      {
       "t": "$-\\dfrac{5}{8}$",
       "fb": "This is a fraction.",
       "ok": false,
       "y": "Took the minus sign to mean it is not an ordinary fraction."
      },
      {
       "t": "$0.\\overline{3}$",
       "fb": "This equals $\\tfrac13$.",
       "ok": false,
       "y": "Thought an endless decimal must be irrational, even a repeating one."
      },
      {
       "t": "$\\sqrt{81}$",
       "fb": "This equals $9$.",
       "ok": false,
       "y": "Did not notice that $81$ is a perfect square."
      },
      {
       "t": "$\\sqrt{7}$",
       "fb": "$7$ is not a perfect square.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Try to write each number as a whole number or a fraction. The one that cannot be is irrational."
      },
      {
       "f": "[[geo auto 330 170 | plain 0,0 10,0 10,5 0,5 | poly 0.35,0.35 6.75,0.35 6.75,4.05 0.35,4.05 | part 0.7,0.7 3.7,0.7 3.7,3.1 0.7,3.1 | plain 10.6,0 15,0 15,5 10.6,5 | name 5,4.5 rational | name 3.5,3.5 integer | name 2.2,2.6 natural | name 12.8,4.5 irrational | dot 1.85,1.5 | tag 1.85,1.5 e 3 | dot 4.95,1.9 | tag 4.95,1.9 e −2 | dot 8.05,2.4 | tag 8.05,2.4 e ½ | dot 12.45,2.4 | tag 12.45,2.4 e √7]]",
       "c": ""
      },
      {
       "w": "$\\sqrt7$ is not a whole number or fraction",
       "r": "Check for a perfect square.",
       "rules": [
        [
         "Irrational number",
         "cannot be written as a fraction of whole numbers: its decimal never ends and never repeats",
         "$7$ lies between the squares $4$ and $9$"
        ]
       ],
       "y": "A fraction's long division has only so many remainders, so its decimal must stop or repeat."
      },
      {
       "k": "On a calculator $\\sqrt7 = 2.6457513\\ldots$ shows no repeating block."
      }
     ],
     "marks": 1
    },
    {
     "id": "e7-p2-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $\\sqrt{20}$ is $10$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "Check by squaring.",
       "ok": false,
       "y": "Accepted halving as the meaning of a square root."
      },
      {
       "t": "$\\sqrt{20}$ is $4$",
       "fb": "$4^2 = 16$.",
       "ok": false,
       "y": "Picked $4$ because $16$ is near $20$, although it is not exact."
      },
      {
       "t": "A square root is not half the number",
       "fb": "$10^2 = 100$, not $20$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{20}$ is $5$",
       "fb": "$5^2 = 25$.",
       "ok": false,
       "y": "Guessed a root without squaring it back."
      }
     ],
     "sol": [
      {
       "p": "Test a square root by squaring the answer and comparing with $20$."
      },
      {
       "f": "[[nl 3 6 | √20: {4.472}]]",
       "c": "√20 is between √16 = 4 and √25 = 5."
      },
      {
       "w": "$4^2 < 20 < 5^2$, so $\\sqrt{20}$ is between $4$ and $5$",
       "r": "Test with squares.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$\\sqrt{20}$ squared must be $20$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "k": "Squaring the claim gives $10^2 = 100$, five times too big."
      }
     ],
     "marks": 1
    },
    {
     "id": "e7-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Nearest whole number",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Estimate $\\sqrt{60}$ to the nearest whole number.",
       "sol": [
        {
         "p": "Trap $60$ between two perfect squares, then see which is nearer."
        },
        {
         "f": "[[nl 6 9 | √60: {7.746}]]",
         "c": "√60 is between 7 and 8, and closer to 8."
        },
        {
         "w": "$7^2 = 49$ and $8^2 = 64$",
         "r": "Find the squares around $60$.",
         "m": "M1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$49 < 60 < 64$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "w": "$8$, because $60$ is closer to $64$",
         "r": "Compare the distances.",
         "m": "A1"
        },
        {
         "k": "The halfway value $7.5$ squares to $56.25$, and $60$ is beyond it."
        }
       ],
       "ans": "$8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Order $5.5$, $\\sqrt{28}$ and $\\sqrt{33}$ from smallest.",
       "sol": [
        {
         "p": "All three are positive, so their squares are in the same order as the numbers."
        },
        {
         "f": "[[nl 5 6 0.5 | √28: {5.292} | 5.5: {5.5} | √33: {5.745}]]",
         "c": ""
        },
        {
         "w": "$5.5^2 = 30.25$",
         "r": "Compare squares.",
         "m": "M1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "squaring the roots gives $28$ and $33$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "w": "$\\sqrt{28}, 5.5, \\sqrt{33}$",
         "r": "Since $28 < 30.25 < 33$.",
         "m": "A1"
        },
        {
         "k": "On the number line $\\sqrt{28}$ is near $5.3$ and $\\sqrt{33}$ near $5.7$."
        }
       ],
       "ans": "$\\sqrt{28}, 5.5, \\sqrt{33}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "e7-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "To one decimal place",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Estimate $\\sqrt{12}$ to the nearest tenth.",
       "sol": [
        {
         "p": "First find the tenths whose squares surround $12$, then choose the nearer one."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 3.4 | seg 1.2,-0.15 1.2,0.15 | seg 2.4,-0.15 2.4,0.15 | seg 3.6,-0.15 3.6,0.15 | seg 4.8,-0.15 4.8,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 3.45 | seg 7.2,-0.15 7.2,0.15 | seg 8.4,-0.15 8.4,0.15 | seg 9.6,-0.15 9.6,0.15 | seg 10.8,-0.15 10.8,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 3.5 | dot 7.692,0 | name 7.692,0.7 √12]]",
         "c": "$\\sqrt{12}$ is past the middle, so it is nearer to $3.5$."
        },
        {
         "w": "$3.4^2 = 11.56$ and $3.5^2 = 12.25$",
         "r": "Test tenths on both sides.",
         "m": "M1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$11.56 < 12 < 12.25$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "w": "$3.5$",
         "r": "$12$ is closer to $12.25$.",
         "m": "A1"
        },
        {
         "k": "The gaps are $0.44$ below and $0.25$ above."
        }
       ],
       "ans": "$3.5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A square has area $30$ m². Is its side more or less than $5.5$ m?\n\n[[geo auto 130 130 | poly 0,0 5,0 5,5 0,5 | rt 0,0 0,5 5,0 | rt 5,0 0,0 5,5 | rt 5,5 5,0 0,5 | rt 0,5 5,5 0,0 | side 5,0 0,0 s | name 2.5,2.5 30 m²]]",
       "sol": [
        {
         "p": "The side is $\\sqrt{30}$. Instead of finding it, compare areas: square $5.5$."
        },
        {
         "w": "$5.5^2 = 30.25$",
         "r": "Square $5.5$.",
         "m": "M1",
         "rules": [
          [
           "Square",
           "$P = 4s$ and $A = s^2$",
           "side $5.5$ m"
          ]
         ],
         "y": "A square has four equal sides, and its inside fills with $s$ rows of $s$ unit squares."
        },
        {
         "w": "Less, because $30 < 30.25$",
         "r": "Compare the areas.",
         "m": "A1"
        },
        {
         "k": "A side of $5.5$ m would give $0.25$ m² more than the square has."
        }
       ],
       "ans": "Less"
      }
     ],
     "marks": 4
    },
    {
     "id": "e7-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Fractions from decimals",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $0.\\overline{27}$ as a fraction in simplest form.",
       "sol": [
        {
         "p": "Two copies of the decimal with the same tail can be subtracted to remove the tail."
        },
        {
         "w": "$x = 0.2727\\ldots$ and $100x = 27.2727\\ldots$",
         "r": "Shift the decimal point by one full block.",
         "m": "M1",
         "rules": [
          [
           "Repeating decimal",
           "if a block of $n$ digits repeats, $10^n x - x$ is a whole number",
           "the block $27$ has $n = 2$"
          ]
         ],
         "y": "Moving one full block lines up the endless tails, so subtracting removes them."
        },
        {
         "w": "$99x = 27$",
         "r": "Subtract the first equation from the second.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{3}{11}$",
         "r": "Divide by $99$ and simplify.",
         "m": "A1"
        },
        {
         "k": "Dividing $3$ by $11$ gives $0.272727\\ldots$ again."
        }
       ],
       "ans": "$\\dfrac{3}{11}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which is greater: $\\sqrt{10} + 1$ or $4$?",
       "sol": [
        {
         "p": "Compare $\\sqrt{10}$ with a root you know exactly."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 3 | seg 0.6,-0.15 0.6,0.15 | seg 1.2,-0.15 1.2,0.15 | seg 1.8,-0.15 1.8,0.15 | seg 2.4,-0.15 2.4,0.15 | seg 3,-0.15 3,0.15 | seg 3.6,-0.15 3.6,0.15 | seg 4.2,-0.15 4.2,0.15 | seg 4.8,-0.15 4.8,0.15 | seg 5.4,-0.15 5.4,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 4 | seg 6.6,-0.15 6.6,0.15 | seg 7.2,-0.15 7.2,0.15 | seg 7.8,-0.15 7.8,0.15 | seg 8.4,-0.15 8.4,0.15 | seg 9,-0.15 9,0.15 | seg 9.6,-0.15 9.6,0.15 | seg 10.2,-0.15 10.2,0.15 | seg 10.8,-0.15 10.8,0.15 | seg 11.4,-0.15 11.4,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 5 | arr 0.974,0.75 6.974,0.75 | name 3.974,1.25 +1 | dot 0.974,0 | name 0.974,-1.4 √10]]",
         "c": "$\\sqrt{10}$ is a little more than $3$."
        },
        {
         "w": "$\\sqrt{10} > 3$",
         "r": "Compare with $\\sqrt9$.",
         "m": "M1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$10 > 9$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "w": "$\\sqrt{10} + 1 > 4$",
         "r": "Add $1$ to both sides.",
         "m": "R1"
        },
        {
         "k": "Roughly, $\\sqrt{10}$ is $3.16$, so the left side is about $4.16$."
        }
       ],
       "ans": "$\\sqrt{10} + 1$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "The Pythagorean theorem",
   "skills": "The Pythagorean theorem",
   "topic": "Pythagorean theorem",
   "uses": [
    1
   ],
   "goal": "Find a missing side of a right triangle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e7-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "In $a^2 + b^2 = c^2$, which side is $c$?\n\n[[geo auto | poly 0,0 4,0 4,3 | rt 4,0 0,0 4,3 | side 4,0 0,0 b | side 4,3 4,0 a | side 0,0 4,3 c]]",
     "opts": [
      {
       "t": "Either leg",
       "fb": "The legs are $a$ and $b$.",
       "ok": false,
       "y": "Those two letters are the legs."
      },
      {
       "t": "The shortest side",
       "fb": "The shortest side is a leg.",
       "ok": false,
       "y": "A leg is shorter than the side across from the right angle."
      },
      {
       "t": "The side next to the right angle",
       "fb": "Sides next to it are legs.",
       "ok": false,
       "y": "The sides that meet at the right angle are the legs."
      },
      {
       "t": "The hypotenuse",
       "fb": "It is opposite the right angle and is the longest side.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find the right angle in the picture first, then look across from it."
      },
      {
       "w": "$c$ faces the right angle",
       "r": "The hypotenuse is always the longest side.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$c$ stands alone on its side of the equation"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "k": "With legs $3$ and $4$ the value of $c$ is $5$, longer than both."
      }
     ],
     "marks": 1
    },
    {
     "id": "e7-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A right triangle has legs $6$ and $8$. What is the hypotenuse?\n\n[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 8 | side 8,6 8,0 6 | side 0,0 8,6 ?]]",
     "opts": [
      {
       "t": "$14$",
       "fb": "The legs are squared before adding.",
       "ok": false,
       "y": "Added the sides without squaring them."
      },
      {
       "t": "$100$",
       "fb": "Take the square root at the end.",
       "ok": false,
       "y": "Stopped before taking the square root."
      },
      {
       "t": "$10$",
       "fb": "$36 + 64 = 100$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{28}$",
       "fb": "Add the squares, do not subtract.",
       "ok": false,
       "y": "Subtracted the squares, which is how a leg is found."
      }
     ],
     "sol": [
      {
       "p": "The unknown side is across from the right angle, so square the two known sides and add."
      },
      {
       "f": "[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 8 | side 8,6 8,0 6 | side 0,0 8,6 c]]",
       "c": ""
      },
      {
       "w": "$c^2 = 6^2 + 8^2 = 100$",
       "r": "Let $c$ be the hypotenuse, and add the squares of the legs.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$a = 6$, $b = 8$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$c = 10$",
       "r": "Take the square root."
      },
      {
       "k": "The result is longer than $8$ and shorter than $6 + 8$, as a hypotenuse must be."
      }
     ],
     "marks": 1
    },
    {
     "id": "e7-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A right triangle has hypotenuse $13$ and one leg $5$. A student finds the other leg with $13^2 + 5^2$. What is wrong?\n\n[[geo auto | poly 0,0 12,0 12,5 | rt 12,0 0,0 12,5 | side 12,0 0,0 ? | side 12,5 12,0 5 | side 0,0 12,5 13]]",
     "opts": [
      {
       "t": "They should subtract: $13^2 - 5^2$",
       "fb": "The unknown is a leg, not the hypotenuse.",
       "ok": true
      },
      {
       "t": "The leg is the longest side",
       "fb": "The hypotenuse is longest.",
       "ok": false,
       "y": "The longest side is already known here."
      },
      {
       "t": "They should add $13 + 5$",
       "fb": "Use the squares.",
       "ok": false,
       "y": "Adding the squares is right only when the hypotenuse is missing."
      },
      {
       "t": "Nothing is wrong",
       "fb": "The answer would be longer than the hypotenuse.",
       "ok": false,
       "y": "That sum gives a side longer than the hypotenuse, which a leg cannot be."
      }
     ],
     "sol": [
      {
       "p": "Use the picture to decide whether the unknown side is a leg or the hypotenuse."
      },
      {
       "f": "[[geo auto | poly 0,0 12,0 12,5 | rt 12,0 0,0 12,5 | side 12,0 0,0 b | side 12,5 12,0 5 | side 0,0 12,5 13]]",
       "c": ""
      },
      {
       "w": "$b^2 = 13^2 - 5^2 = 144$, so $b = 12$",
       "r": "Let $b$ be the unknown leg, and subtract the known leg squared.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$c = 13$, $a = 5$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "k": "Adding back, $5^2 + 12^2 = 169 = 13^2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e7-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find the hypotenuse",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A right triangle has legs $9$ cm and $12$ cm. Find the hypotenuse.\n\n[[geo auto | poly 0,0 12,0 12,9 | rt 12,0 0,0 12,9 | side 12,0 0,0 12 cm | side 12,9 12,0 9 cm | side 0,0 12,9 ?]]",
       "sol": [
        {
         "p": "Both known sides are legs, so the missing side is the hypotenuse."
        },
        {
         "f": "[[geo auto | poly 0,0 12,0 12,9 | rt 12,0 0,0 12,9 | side 12,0 0,0 12 cm | side 12,9 12,0 9 cm | side 0,0 12,9 c]]",
         "c": ""
        },
        {
         "w": "$c^2 = 9^2 + 12^2 = 225$",
         "r": "Let $c$ be the hypotenuse, and add the squares of the legs.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "$a = 9$, $b = 12$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$c = 15$ cm",
         "r": "Take the positive square root.",
         "m": "A1"
        },
        {
         "k": "It is a $3$, $4$, $5$ triangle made three times as big."
        }
       ],
       "ans": "$15$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A right triangle has hypotenuse $17$ cm and one leg $8$ cm. Find the other leg.\n\n[[geo auto | poly 0,0 15,0 15,8 | rt 15,0 0,0 15,8 | side 15,0 0,0 ? | side 15,8 15,0 8 cm | side 0,0 15,8 17 cm]]",
       "sol": [
        {
         "p": "The longest side is given, so this time a leg is missing."
        },
        {
         "f": "[[geo auto | poly 0,0 15,0 15,8 | rt 15,0 0,0 15,8 | side 15,0 0,0 b | side 15,8 15,0 8 cm | side 0,0 15,8 17 cm]]",
         "c": ""
        },
        {
         "w": "$b^2 = 17^2 - 8^2 = 225$",
         "r": "Let $b$ be the other leg, and subtract the known leg squared.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "$c = 17$, $a = 8$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$b = 15$ cm",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "Putting the legs back, $64 + 225 = 289$, which is $17^2$."
        }
       ],
       "ans": "$15$ cm"
      }
     ],
     "marks": 4
    },
    {
     "id": "e7-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "In a rectangle",
     "stem": "A rectangle is $24$ cm long and $10$ cm wide.\n\n[[geo auto | poly 0,0 24,0 24,10 0,10 | side 24,0 0,0 24 cm | side 24,10 24,0 10 cm | dash 0,0 24,10]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the length of its diagonal.",
       "sol": [
        {
         "p": "The diagonal cuts the rectangle into two right triangles, with the sides as legs."
        },
        {
         "f": "[[geo auto | plain 0,0 24,0 24,10 0,10 | poly 0,0 24,0 24,10 | rt 24,0 0,0 24,10 | side 24,0 0,0 24 cm | side 24,10 24,0 10 cm | side 0,0 24,10 d]]",
         "c": "Use the shaded triangle. Its right angle is at the corner, so $d$ is the hypotenuse."
        },
        {
         "w": "$d^2 = 24^2 + 10^2 = 676$",
         "r": "Let $d$ be the length of the diagonal, the hypotenuse of a right triangle.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "$a = 24$, $b = 10$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$d = 26$ cm",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "The diagonal is longer than either side and shorter than the two together."
        }
       ],
       "ans": "$26$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How much longer is walking along two sides than along the diagonal?",
       "sol": [
        {
         "p": "Compare two routes between the same corners: along the edges, or straight across."
        },
        {
         "w": "$24 + 10 = 34$ cm",
         "r": "Add the two sides.",
         "m": "M1"
        },
        {
         "w": "$34 - 26 = 8$ cm",
         "r": "Subtract the diagonal.",
         "m": "A1"
        },
        {
         "k": "The straight route is the shorter one, and $26 + 8 = 34$."
        }
       ],
       "ans": "$8$ cm"
      }
     ],
     "marks": 4
    },
    {
     "id": "e7-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Ladder",
     "stem": "A $6$ m ladder leans against a wall. Its foot is $2$ m from the wall.\n\n[[geo auto | seg -0.8,0 2.5,0 | seg 2,0 2,6.339 | bold 0,0 2,5.66 | rt 2,0 0,0 2,5.66 | side 2,0 0,0 2 m | side 2,5.66 2,0 h | side 0,0 2,5.66 6 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How high up the wall does it reach? Give the answer to $3$ significant figures.",
       "sol": [
        {
         "p": "The wall and ground meet at a right angle, so the ladder is the longest side of a right triangle."
        },
        {
         "w": "$h^2 + 2^2 = 6^2$",
         "r": "The ladder is the hypotenuse.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "legs $h$ and $2$, hypotenuse $6$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$h^2 = 32$",
         "r": "Subtract $4$.",
         "m": "M1"
        },
        {
         "w": "$h = \\sqrt{32} = 5.66$ m",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "The height must be less than the $6$ m ladder."
        }
       ],
       "ans": "$5.66$ m"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "To reach $5.8$ m, should the foot move closer or further?",
       "sol": [
        {
         "p": "The ladder stays $6$ m long, so the height and the base trade off."
        },
        {
         "f": "[[geo auto 230 200 | seg -0.4,0 2.4,0 | seg 2,0 2,6.3 | bold 0.464,0 2,5.8 | dash 0,0 2,5.657 | side 2,5.8 2,0 5.8 m | tag 1.232,2.9 w 6 m | tag 1.232,0 s ? ]]",
         "c": "The dashed ladder is the old position. The new one is steeper."
        },
        {
         "w": "Closer, because a smaller base gives a greater height",
         "r": "A smaller base leaves more of the $6^2$ for the height.",
         "m": "R1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "the two squares always add to $36$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "k": "At $5.8$ m the base would be $\\sqrt{36 - 33.64} \\approx 1.5$ m, less than $2$ m."
        }
       ],
       "ans": "Closer"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Using the theorem",
   "skills": "Using the Pythagorean theorem",
   "topic": "Pythagorean theorem",
   "uses": [
    3
   ],
   "goal": "Test for right angles and find distances.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e7-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which side lengths make a right triangle?",
     "opts": [
      {
       "t": "$5, 10, 12$",
       "fb": "$25 + 100 = 125 \\ne 144$.",
       "ok": false,
       "y": "The smaller squares fall short here, so the angle is wider than a right angle."
      },
      {
       "t": "$4, 5, 6$",
       "fb": "$16 + 25 = 41 \\ne 36$.",
       "ok": false,
       "y": "The two smaller squares come to more than the largest one."
      },
      {
       "t": "$7, 24, 25$",
       "fb": "$49 + 576 = 625$.",
       "ok": true
      },
      {
       "t": "$8, 9, 10$",
       "fb": "$64 + 81 = 145 \\ne 100$.",
       "ok": false,
       "y": "The smaller squares overshoot by a long way, so no angle is a right angle."
      }
     ],
     "sol": [
      {
       "p": "Only the longest side can be a hypotenuse. Test each set of sides by squaring."
      },
      {
       "f": "[[geo auto | poly 0,0 24,0 24,7 | rt 24,0 0,0 24,7 | side 24,0 0,0 24 | side 24,7 24,0 7 | side 0,0 24,7 25]]",
       "c": ""
      },
      {
       "w": "$7^2 + 24^2 = 625 = 25^2$",
       "r": "Test the two shorter squares against the longest.",
       "rules": [
        [
         "Pythagorean converse",
         "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
         "$a = 7$, $b = 24$, $c = 25$"
        ]
       ],
       "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
      },
      {
       "k": "Working backwards, $625 - 576 = 49$, the square of the third side."
      }
     ],
     "marks": 1
    },
    {
     "id": "e7-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To test if $9, 40, 41$ make a right triangle, what should you do first?",
     "opts": [
      {
       "t": "Find the longest side and use it as $c$",
       "fb": "Then check $a^2 + b^2 = c^2$.",
       "ok": true
      },
      {
       "t": "Multiply $9$ and $40$",
       "fb": "This is not the test.",
       "ok": false,
       "y": "A product of two sides is no part of the test."
      },
      {
       "t": "Add all three sides",
       "fb": "A perimeter does not test the angle.",
       "ok": false,
       "y": "A perimeter says nothing about an angle."
      },
      {
       "t": "Square only the longest side",
       "fb": "Both sides of the equation are needed.",
       "ok": false,
       "y": "One square alone has nothing to be compared with."
      }
     ],
     "sol": [
      {
       "p": "The test compares one side with the other two. Decide which side stands alone."
      },
      {
       "f": "[[geo auto 260 110 | poly 0,0 40,0 40,9 | side 40,0 0,0 40 | side 40,9 40,0 9 | side 0,0 40,9 41]]",
       "c": "The longest side has to be $c$. Is the angle opposite it a right angle?"
      },
      {
       "w": "$c = 41$",
       "r": "Choose the longest side as the hypotenuse."
      },
      {
       "w": "$81 + 1600 = 1681 = 41^2$",
       "r": "Compare the squares.",
       "rules": [
        [
         "Pythagorean converse",
         "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
         "$a = 9$, $b = 40$, $c = 41$"
        ]
       ],
       "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
      },
      {
       "k": "The difference $41^2 - 40^2$ is $81$, which is $9^2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e7-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "To find the distance between $(1, 2)$ and $(4, 6)$, a student writes $3 + 4 = 7$. What is wrong?",
     "hint": "sketch",
     "opts": [
      {
       "t": "Use $3 \\times 4$",
       "fb": "That is not a distance.",
       "ok": false,
       "y": "A product of the differences is not a length."
      },
      {
       "t": "Use $4^2 - 3^2$",
       "fb": "The distance is a hypotenuse, so add the squares.",
       "ok": false,
       "y": "Subtracting squares is how a leg is found."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$7$ is the walk along the grid lines.",
       "ok": false,
       "y": "That adds the two differences, which measures the walk round the corner."
      },
      {
       "t": "Use $\\sqrt{3^2 + 4^2}$",
       "fb": "The distance is the hypotenuse, $5$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The walk along the grid lines turns a corner. The distance asked for is the straight line."
      },
      {
       "f": "[[plot -1 7 -1 7 | grid | seg 1,2 4,6 | slope 1,2 4,6 | pt 1,2 w (1, 2) | pt 4,6 n (4, 6)]]",
       "c": "The run is 3 and the rise is 4. The distance is the hypotenuse."
      },
      {
       "w": "$\\text{distance} = \\sqrt{(4-1)^2 + (6-2)^2} = 5$",
       "r": "Put the two differences into the theorem.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "the legs are $3$ and $4$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "k": "The straight line must be shorter than the walk of $7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e7-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Right or not",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Do $12, 16, 20$ make a right triangle?",
       "sol": [
        {
         "p": "Take the longest side as the possible hypotenuse and see whether the squares balance."
        },
        {
         "f": "[[geo auto | poly 0,0 16,0 16,12 | rt 16,0 0,0 16,12 | side 16,0 0,0 16 | side 16,12 16,0 12 | side 0,0 16,12 20]]",
         "c": "The longest side has to be the hypotenuse."
        },
        {
         "w": "$12^2 + 16^2 = 400$ and $20^2 = 400$",
         "r": "Compare the sum of the squares with the longest side squared.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean converse",
           "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
           "$a = 12$, $b = 16$, $c = 20$"
          ]
         ],
         "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
        },
        {
         "w": "Yes",
         "r": "The two values are equal.",
         "m": "A1"
        },
        {
         "k": "Dividing each side by $4$ gives $3$, $4$, $5$."
        }
       ],
       "ans": "Yes"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Do $6, 9, 11$ make a right triangle?",
       "sol": [
        {
         "p": "Apply the same test: square the two shorter sides and compare with the longest squared."
        },
        {
         "w": "$6^2 + 9^2 = 117$ and $11^2 = 121$",
         "r": "Compare the squares.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean converse",
           "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
           "$a = 6$, $b = 9$, $c = 11$"
          ]
         ],
         "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
        },
        {
         "w": "No",
         "r": "The two values differ.",
         "m": "A1"
        },
        {
         "k": "With a right angle between $6$ and $9$ the third side would be $\\sqrt{117}$, about $10.8$, not $11$."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 4
    },
    {
     "id": "e7-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Distance on a grid",
     "stem": "Points $A(-2, 1)$ and $B(4, 9)$ are on a grid.\n\n[[plot -6 8 -1 10 | grid | seg -2,1 4,9 | pt -2,1 w A | pt 4,9 e B]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the distance $AB$.",
       "sol": [
        {
         "p": "Turn the slanted segment into a right triangle whose legs follow the grid lines."
        },
        {
         "f": "[[plot -6 8 -1 10 | grid | seg -2,1 4,9 | slope -2,1 4,9 | pt -2,1 w A | pt 4,9 n B]]",
         "c": "AB is the hypotenuse of a right triangle with legs 6 and 8."
        },
        {
         "w": "Horizontal $4 - (-2) = 6$, vertical $9 - 1 = 8$",
         "r": "Find the two legs.",
         "m": "M1"
        },
        {
         "w": "$AB^2 = 6^2 + 8^2 = 100$",
         "r": "Put the legs into the theorem.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "$a = 6$, $b = 8$, $c = AB$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$AB = 10$",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "It is a $6$, $8$, $10$ triangle, which is $3$, $4$, $5$ doubled."
        }
       ],
       "ans": "$10$ units"
      }
     ],
     "marks": 3
    },
    {
     "id": "e7-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Diagonal of a box",
     "stem": "A box is $3$ cm by $4$ cm by $12$ cm.\n\n[[solid box 5 5 9 | w 4 cm | d 3 cm | h 12 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the diagonal of the $3$ by $4$ base.",
       "sol": [
        {
         "p": "The base is a rectangle, and its diagonal cuts it into two right triangles."
        },
        {
         "f": "[[geo auto | poly 0,0 4,0 4,3 | rt 4,0 0,0 4,3 | side 4,0 0,0 4 cm | side 4,3 4,0 3 cm | side 0,0 4,3 d]]",
         "c": "The base diagonal d is the hypotenuse of this right triangle."
        },
        {
         "w": "$d^2 = 3^2 + 4^2 = 25$",
         "r": "Let $d$ be the base diagonal, and use the two sides of the base.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "legs $3$ and $4$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$d = 5$ cm",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "The diagonal is longer than $4$ cm but shorter than $3 + 4$ cm."
        }
       ],
       "ans": "$5$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the diagonal from one corner to the opposite corner of the box.",
       "sol": [
        {
         "p": "The base diagonal and an upright edge meet at a right angle, so use the theorem a second time."
        },
        {
         "f": "[[geo auto | poly 0,0 5,0 5,12 | rt 5,0 0,0 5,12 | side 5,0 0,0 5 cm | side 5,12 5,0 12 cm | side 0,0 5,12 D]]",
         "c": "This triangle stands upright on the base diagonal."
        },
        {
         "w": "$D^2 = 5^2 + 12^2 = 169$",
         "r": "Let $D$ be the box diagonal, with the base diagonal and height as legs.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "legs $5$ and $12$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$D = 13$ cm",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "All three edges at once give $9 + 16 + 144 = 169$."
        }
       ],
       "ans": "$13$ cm"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Real numbers and repeating decimals",
   "skills": "Classifying real numbers; writing repeating decimals as fractions",
   "topic": "Roots and real numbers",
   "uses": [
    1
   ],
   "goal": "Sort numbers into natural, integer, rational and irrational, and turn repeating decimals into fractions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e7-p5-m1",
     "type": "mcq",
     "kind": "Smallest set",
     "stem": "Which is the smallest set that contains $-\\sqrt{16}$?",
     "opts": [
      {
       "t": "Natural numbers",
       "fb": "Natural numbers start at $1$.",
       "ok": false,
       "y": "Ignored the minus sign in front of the root."
      },
      {
       "t": "Irrational numbers",
       "fb": "$16$ is a perfect square.",
       "ok": false,
       "y": "Took any number with a root sign to be irrational."
      },
      {
       "t": "Integers",
       "fb": "$-\\sqrt{16} = -4$.",
       "ok": true
      },
      {
       "t": "Rational numbers",
       "fb": "True, but a smaller set also contains it.",
       "ok": false,
       "y": "Stopped at a set that is correct but not the smallest."
      }
     ],
     "sol": [
      {
       "p": "Write the number as simply as you can before deciding where it belongs."
      },
      {
       "w": "$-\\sqrt{16} = -4$",
       "r": "Take the square root of $16$ and keep the minus sign.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$4^2 = 16$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "f": "[[geo auto 330 170 | plain 0,0 10,0 10,5 0,5 | poly 0.35,0.35 6.75,0.35 6.75,4.05 0.35,4.05 | part 0.7,0.7 3.7,0.7 3.7,3.1 0.7,3.1 | plain 10.6,0 15,0 15,5 10.6,5 | name 5,4.5 rational | name 3.5,3.5 integer | name 2.2,2.6 natural | name 12.8,4.5 irrational | dot 4.95,1.9 | tag 4.95,1.9 e −4]]",
       "c": "Each set is inside the next one. Place $-4$ in the smallest set that holds it."
      },
      {
       "w": "Integer, not natural",
       "r": "Place $-4$ in the smallest set that holds it.",
       "rules": [
        [
         "Sets of numbers",
         "natural numbers $1, 2, 3, \\ldots$ are integers, and integers are rational",
         "$-4$ is below $1$"
        ]
       ],
       "y": "Integers add $0$ and the negatives, and rationals add the fractions, so a number in a smaller set is also in every larger one."
      },
      {
       "k": "$-4 = \\dfrac{-4}{1}$, so it is also rational, as every integer is."
      }
     ],
     "marks": 1
    },
    {
     "id": "e7-p5-m2",
     "type": "mcq",
     "kind": "Rational or not",
     "stem": "Which number is rational?",
     "opts": [
      {
       "t": "$9.\\overline{63}$",
       "fb": "A block that repeats makes a fraction.",
       "ok": true
      },
      {
       "t": "$\\sqrt{12}$",
       "fb": "$12$ is not a perfect square.",
       "ok": false,
       "y": "Treated every square root as rational."
      },
      {
       "t": "$0.1010010001\\ldots$",
       "fb": "The groups keep growing, so no block repeats.",
       "ok": false,
       "y": "Took a visible pattern to be the same as a repeating block."
      },
      {
       "t": "$\\dfrac{3\\pi}{2}$",
       "fb": "The digits of $\\pi$ never end or repeat.",
       "ok": false,
       "y": "Took anything written with a fraction bar to be rational."
      }
     ],
     "sol": [
      {
       "p": "A rational number has a decimal that either stops or repeats one fixed block."
      },
      {
       "w": "$9.\\overline{63} = 9.636363\\ldots$",
       "r": "Write out the decimal to see the block.",
       "rules": [
        [
         "Rational number",
         "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
         "the block $63$ repeats"
        ]
       ],
       "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
      },
      {
       "k": "$106 \\div 11 = 9.6363\\ldots$, so the number is the fraction $\\dfrac{106}{11}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e7-p5-m3",
     "type": "mcq",
     "kind": "Fraction from a decimal",
     "stem": "Which fraction equals $0.\\overline{12}$?",
     "opts": [
      {
       "t": "$\\dfrac{3}{25}$",
       "fb": "That is $0.12$, which stops.",
       "ok": false,
       "y": "Read the decimal as ending after two places."
      },
      {
       "t": "$\\dfrac{1}{12}$",
       "fb": "That is $0.0833\\ldots$",
       "ok": false,
       "y": "Used the repeating block as a denominator."
      },
      {
       "t": "$\\dfrac{4}{3}$",
       "fb": "That is larger than $1$.",
       "ok": false,
       "y": "Divided the block by $9$ instead of $99$."
      },
      {
       "t": "$\\dfrac{4}{33}$",
       "fb": "$\\dfrac{12}{99} = \\dfrac{4}{33}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The block has two digits, so move the point two places before subtracting."
      },
      {
       "w": "$100x - x = 12$",
       "r": "Let $x = 0.1212\\ldots$ and subtract it from $100x$.",
       "rules": [
        [
         "Repeating decimal",
         "if a block of $n$ digits repeats, $10^n x - x$ is a whole number",
         "the block $12$ has $n = 2$"
        ]
       ],
       "y": "Moving one full block lines up the endless tails, so subtracting removes them."
      },
      {
       "w": "$x = \\dfrac{12}{99} = \\dfrac{4}{33}$",
       "r": "Divide by $99$ and simplify."
      },
      {
       "k": "Long division of $4$ by $33$ gives the digits $12$ over and over."
      }
     ],
     "marks": 1
    },
    {
     "id": "e7-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Name the sets",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "List every set (natural, integer, rational, irrational) that contains $\\dfrac{18}{3}$.",
       "sol": [
        {
         "p": "Simplify first, because the way a number is written can hide what it is."
        },
        {
         "w": "$\\dfrac{18}{3} = 6$",
         "r": "Divide $18$ by $3$.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 330 170 | plain 0,0 10,0 10,5 0,5 | poly 0.35,0.35 6.75,0.35 6.75,4.05 0.35,4.05 | part 0.7,0.7 3.7,0.7 3.7,3.1 0.7,3.1 | plain 10.6,0 15,0 15,5 10.6,5 | name 5,4.5 rational | name 3.5,3.5 integer | name 2.2,2.6 natural | name 12.8,4.5 irrational | dot 1.85,1.5 | tag 1.85,1.5 e 6]]",
         "c": "A natural number is also an integer and a rational number."
        },
        {
         "w": "Natural, integer and rational",
         "r": "Name the smallest set, then every set that contains it.",
         "m": "A1",
         "rules": [
          [
           "Sets of numbers",
           "natural numbers $1, 2, 3, \\ldots$ are integers, and integers are rational",
           "$6$ is natural"
          ]
         ],
         "y": "Integers add $0$ and the negatives, and rationals add the fractions, so a number in a smaller set is also in every larger one."
        },
        {
         "k": "$6 = \\dfrac{6}{1}$ is a ratio of integers, so it cannot be irrational."
        }
       ],
       "ans": "Natural, integer, rational"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is $\\sqrt{20}$ rational or irrational? Give a reason.",
       "sol": [
        {
         "p": "The square root of a whole number is rational only when the number is a perfect square."
        },
        {
         "w": "$4^2 = 16$ and $5^2 = 25$",
         "r": "Look for a whole number whose square is $20$.",
         "m": "M1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$16 < 20 < 25$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "w": "Irrational, because $20$ is not a perfect square",
         "r": "State the conclusion with its reason.",
         "m": "R1",
         "rules": [
          [
           "Irrational number",
           "cannot be written as a fraction of whole numbers: its decimal never ends and never repeats",
           "$\\sqrt{20} = 4.4721\\ldots$"
          ]
         ],
         "y": "A fraction's long division has only so many remainders, so its decimal must stop or repeat."
        },
        {
         "k": "$4.4721^2$ is very close to $20$ but not exactly $20$."
        }
       ],
       "ans": "Irrational"
      }
     ],
     "marks": 4
    },
    {
     "id": "e7-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Repeating decimals",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $2.\\overline{4}$ as a mixed number.",
       "sol": [
        {
         "p": "One digit repeats, so multiplying by $10$ lines up the endless tails."
        },
        {
         "w": "$x = 2.444\\ldots$ and $10x = 24.444\\ldots$",
         "r": "Move the decimal point one place.",
         "m": "M1",
         "rules": [
          [
           "Repeating decimal",
           "if a block of $n$ digits repeats, $10^n x - x$ is a whole number",
           "the block $4$ has $n = 1$"
          ]
         ],
         "y": "Moving one full block lines up the endless tails, so subtracting removes them."
        },
        {
         "w": "$9x = 22$",
         "r": "Subtract the first equation from the second.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{22}{9} = 2\\dfrac49$",
         "r": "Divide by $9$ and write a mixed number.",
         "m": "A1"
        },
        {
         "k": "The answer is between $2$ and $2.5$, just as $2.444\\ldots$ is."
        }
       ],
       "ans": "$2\\dfrac49$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $-0.\\overline{45}$ as a fraction in simplest form.",
       "sol": [
        {
         "p": "Work with the positive decimal, then put the minus sign back."
        },
        {
         "w": "$x = 0.4545\\ldots$, so $99x = 45$",
         "r": "Subtract $x$ from $100x$.",
         "m": "M1",
         "rules": [
          [
           "Repeating decimal",
           "if a block of $n$ digits repeats, $10^n x - x$ is a whole number",
           "the block $45$ has $n = 2$"
          ]
         ],
         "y": "Moving one full block lines up the endless tails, so subtracting removes them."
        },
        {
         "w": "$-\\dfrac{45}{99} = -\\dfrac{5}{11}$",
         "r": "Simplify and attach the minus sign.",
         "m": "A1"
        },
        {
         "k": "A calculator shows $\\dfrac{5}{11}$ as $0.454545\\ldots$, with $45$ repeating."
        }
       ],
       "ans": "$-\\dfrac{5}{11}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "e7-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A late repeat",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $0.1\\overline{6}$ as a fraction in simplest form.",
       "sol": [
        {
         "p": "Only the $6$ repeats. Make two numbers whose digits after the point are all sixes."
        },
        {
         "w": "$10x = 1.666\\ldots$ and $100x = 16.666\\ldots$",
         "r": "Let $x = 0.1666\\ldots$, move the point past the $1$, then one place more.",
         "m": "M1",
         "rules": [
          [
           "Repeating decimal",
           "if a block of $n$ digits repeats, $10^n x - x$ is a whole number",
           "the block $6$ has $n = 1$"
          ]
         ],
         "y": "Both numbers have the same endless tail of sixes, so subtracting removes it."
        },
        {
         "w": "$90x = 15$",
         "r": "Subtract $10x$ from $100x$.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{15}{90} = \\dfrac16$",
         "r": "Divide by $90$ and simplify.",
         "m": "A1"
        },
        {
         "k": "Halve $\\dfrac13 = 0.333\\ldots$ and you get $0.1666\\ldots$, which matches."
        }
       ],
       "ans": "$\\dfrac16$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A student says the sum of two irrational numbers is always irrational. Give an example that shows this is false.",
       "sol": [
        {
         "p": "Look for two irrational numbers whose irrational parts cancel."
        },
        {
         "w": "$\\sqrt2 + \\left(-\\sqrt2\\right) = 0$",
         "r": "Add an irrational number to its opposite.",
         "m": "M1",
         "rules": [
          [
           "Irrational number",
           "cannot be written as a fraction of whole numbers: its decimal never ends and never repeats",
           "$\\sqrt2$ and $-\\sqrt2$"
          ]
         ],
         "y": "A fraction's long division has only so many remainders, so its decimal must stop or repeat."
        },
        {
         "w": "$0$ is rational, so the claim is false",
         "r": "Say why the example breaks the claim.",
         "m": "R1",
         "rules": [
          [
           "Rational number",
           "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
           "$0 = \\dfrac01$"
          ]
         ],
         "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
        },
        {
         "k": "Other pairs work too: $(3 + \\sqrt5) + (3 - \\sqrt5) = 6$."
        }
       ],
       "ans": "$\\sqrt2 + \\left(-\\sqrt2\\right) = 0$"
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
   "id": "e7-a-s-m1",
   "type": "mcq",
   "kind": "Evaluate",
   "stem": "What is $\\sqrt{121} - \\sqrt[3]{-64}$?",
   "opts": [
    {
     "t": "$19$",
     "fb": "The cube root of $-64$ is $-4$, not $-8$.",
     "ok": false,
     "y": "Found the cube root wrongly."
    },
    {
     "t": "$15$",
     "fb": "$11 - (-4) = 15$.",
     "ok": true
    },
    {
     "t": "$-7$",
     "fb": "The square root of $121$ is positive.",
     "ok": false,
     "y": "Took the square root to be negative."
    },
    {
     "t": "$7$",
     "fb": "The cube root of $-64$ is $-4$, and subtracting it adds $4$.",
     "ok": false,
     "y": "Subtracted $4$ where the minus signs make it an addition."
    }
   ],
   "sol": [
    {
     "p": "Find each root separately, then deal with the two minus signs."
    },
    {
     "w": "$\\sqrt{121} = 11$ and $\\sqrt[3]{-64} = -4$",
     "r": "Find each root.",
     "rules": [
      [
       "Meaning of an nth root",
       "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
       "$11^2 = 121$ and $(-4)^3 = -64$"
      ]
     ],
     "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
    },
    {
     "w": "$11 - (-4) = 15$",
     "r": "Subtracting a negative adds."
    },
    {
     "k": "The answer is bigger than $11$, since taking away a negative increases it."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e7-a-s-m2",
   "type": "mcq",
   "kind": "Estimate",
   "stem": "Which is closest to $\\sqrt{70}$?\n\n[[nl 7 10 1 | (7,10) ]]",
   "opts": [
    {
     "t": "$35$",
     "fb": "A square root is not half.",
     "ok": false,
     "y": "Halved $70$ instead of taking its root."
    },
    {
     "t": "$8.4$",
     "fb": "$8.4^2 = 70.56$.",
     "ok": true
    },
    {
     "t": "$8.1$",
     "fb": "$8.1^2 = 65.61$.",
     "ok": false,
     "y": "Stopped at the lower square without testing which tenth fits best."
    },
    {
     "t": "$8.9$",
     "fb": "$8.9^2 = 79.21$.",
     "ok": false,
     "y": "Went too far toward $9$, although $70$ is nearer $64$."
    }
   ],
   "sol": [
    {
     "p": "Narrow it to two whole numbers, then square the choices and compare with $70$."
    },
    {
     "w": "$8^2 = 64$ and $9^2 = 81$, so it is between $8$ and $9$",
     "r": "Find the nearby perfect squares.",
     "rules": [
      [
       "Meaning of an nth root",
       "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
       "$64 < 70 < 81$"
      ]
     ],
     "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 8 | seg 1.2,-0.15 1.2,0.15 | seg 2.4,-0.15 2.4,0.15 | seg 3.6,-0.15 3.6,0.15 | seg 4.8,-0.15 4.8,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 8.5 | seg 7.2,-0.15 7.2,0.15 | seg 8.4,-0.15 8.4,0.15 | seg 9.6,-0.15 9.6,0.15 | seg 10.8,-0.15 10.8,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 9 | dot 4.399,0 | name 4.399,0.7 √70]]",
     "c": ""
    },
    {
     "w": "$8.4^2 = 70.56$ is closest",
     "r": "Square the choices."
    },
    {
     "k": "The misses are $0.56$ for $8.4$ against $4.39$ for $8.1$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e7-a-s-m3",
   "type": "mcq",
   "kind": "Hypotenuse",
   "stem": "A right triangle has legs $9$ cm and $40$ cm. The hypotenuse is\n\n[[geo auto 200 150 | poly 0,0 8,0 0,3 | rt 0,0 8,0 0,3 | side 8,0 0,0 40 cm | side 0,0 0,3 9 cm | side 0,3 8,0 c]]",
   "opts": [
    {
     "t": "$31$ cm",
     "fb": "The legs are not subtracted.",
     "ok": false,
     "y": "Took the difference of the legs."
    },
    {
     "t": "$49$ cm",
     "fb": "The legs are not added.",
     "ok": false,
     "y": "Added the two legs together."
    },
    {
     "t": "$41$ cm",
     "fb": "$81 + 1600 = 1681 = 41^2$.",
     "ok": true
    },
    {
     "t": "$1681$ cm",
     "fb": "Take the square root.",
     "ok": false,
     "y": "Stopped before taking the square root."
    }
   ],
   "sol": [
    {
     "p": "The hypotenuse faces the right angle, so square the legs and add."
    },
    {
     "w": "$c^2 = 9^2 + 40^2 = 1681$",
     "r": "Add the squares of the legs.",
     "rules": [
      [
       "Pythagorean theorem",
       "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
       "$a = 9$, $b = 40$"
      ]
     ],
     "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
    },
    {
     "w": "$c = 41$",
     "r": "Take the square root."
    },
    {
     "k": "It is longer than $40$ and shorter than $9 + 40$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e7-a-s-m4",
   "type": "mcq",
   "kind": "Ladder",
   "stem": "A ladder $5$ m long leans on a wall. Its foot is $1.4$ m from the wall. How high up the wall does it reach?\n\n[[geo auto 150 190 | poly 0,0 2,0 0,7 | rt 0,0 2,0 0,7 | side 2,0 0,0 1.4 m | side 0,7 2,0 5 m | side 0,0 0,7 h]]",
   "opts": [
    {
     "t": "$23.04$ m",
     "fb": "Take the square root.",
     "ok": false,
     "y": "Stopped at the square of the height."
    },
    {
     "t": "$5.2$ m",
     "fb": "The ladder is the hypotenuse, so subtract.",
     "ok": false,
     "y": "Added where a leg is wanted."
    },
    {
     "t": "$4.8$ m",
     "fb": "$25 - 1.96 = 23.04 = 4.8^2$.",
     "ok": true
    },
    {
     "t": "$3.6$ m",
     "fb": "The sides are not subtracted.",
     "ok": false,
     "y": "Subtracted the lengths instead of the squares."
    }
   ],
   "sol": [
    {
     "p": "The ladder faces the right angle between wall and ground, so it is the hypotenuse."
    },
    {
     "w": "$h^2 = 5^2 - 1.4^2 = 23.04$",
     "r": "Subtract the square of the known leg.",
     "rules": [
      [
       "Pythagorean theorem",
       "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
       "$c = 5$, $a = 1.4$"
      ]
     ],
     "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
    },
    {
     "w": "$h = 4.8$",
     "r": "Take the square root."
    },
    {
     "k": "The height is less than the length of the ladder."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e7-a-s-m5",
   "type": "mcq",
   "kind": "Which set",
   "stem": "Which number is a natural number?",
   "opts": [
    {
     "t": "$\\dfrac{7}{2}$",
     "fb": "This is $3.5$.",
     "ok": false,
     "y": "Accepted a number that is not whole."
    },
    {
     "t": "$\\sqrt{49}$",
     "fb": "$\\sqrt{49} = 7$, a counting number.",
     "ok": true
    },
    {
     "t": "$0$",
     "fb": "Natural numbers start at $1$.",
     "ok": false,
     "y": "Counted zero as a counting number."
    },
    {
     "t": "$-3$",
     "fb": "Natural numbers are positive.",
     "ok": false,
     "y": "Mixed up natural numbers with integers."
    }
   ],
   "sol": [
    {
     "p": "Simplify each number and look for a counting number."
    },
    {
     "w": "$\\sqrt{49} = 7$",
     "r": "Take the square root.",
     "rules": [
      [
       "Meaning of an nth root",
       "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
       "$7^2 = 49$"
      ]
     ],
     "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
    },
    {
     "f": "[[geo auto 330 170 | plain 0,0 10,0 10,5 0,5 | poly 0.35,0.35 6.75,0.35 6.75,4.05 0.35,4.05 | part 0.7,0.7 3.7,0.7 3.7,3.1 0.7,3.1 | plain 10.6,0 15,0 15,5 10.6,5 | name 5,4.5 rational | name 3.5,3.5 integer | name 2.2,2.6 natural | name 12.8,4.5 irrational | dot 1.85,1.5 | tag 1.85,1.5 e 7]]",
     "c": ""
    },
    {
     "w": "$7$ is natural",
     "r": "Match it to the counting numbers.",
     "rules": [
      [
       "Sets of numbers",
       "natural numbers $1, 2, 3, \\ldots$ are integers, and integers are rational",
       "$7$ is one of $1, 2, 3, \\ldots$"
      ]
     ],
     "y": "Integers add $0$ and the negatives, and rationals add the fractions, so a number in a smaller set is also in every larger one."
    },
    {
     "k": "You can count seven objects, but not $-3$ or $3.5$ of them."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "e7-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Solve with roots",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $x^2 = 144$.",
     "sol": [
      {
       "p": "Undo the square, and remember that two numbers have the same square."
      },
      {
       "w": "$x = \\pm\\sqrt{144}$",
       "r": "Take the square root of both sides.",
       "m": "M1",
       "rules": [
        [
         "Solving with even powers",
         "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
         "$n = 2$, $k = 144$"
        ]
       ],
       "y": "An even power removes the sign, so a positive and a negative number both give $k$."
      },
      {
       "f": "[[nl -14 14 2 | {-12} U {12}]]",
       "c": "Both numbers have the square $144$."
      },
      {
       "w": "$x = \\pm12$",
       "r": "Both a positive and a negative number work.",
       "m": "A1"
      },
      {
       "k": "Both $12^2$ and $(-12)^2$ equal $144$."
      }
     ],
     "ans": "$x = \\pm12$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $4y^3 = -500$.",
     "sol": [
      {
       "p": "Get the power alone before taking a root."
      },
      {
       "w": "$y^3 = -125$",
       "r": "Divide both sides by $4$.",
       "m": "M1"
      },
      {
       "w": "$y = -5$",
       "r": "Take the cube root.",
       "m": "A1",
       "rules": [
        [
         "Solving with odd powers",
         "if $x^n = k$ and $n$ is odd, then $x = \\sqrt[n]{k}$",
         "$n = 3$, $k = -125$"
        ]
       ],
       "y": "An odd power keeps the sign and always increases, so it reaches each value exactly once."
      },
      {
       "k": "Four times $-125$ is $-500$."
      }
     ],
     "ans": "$y = -5$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e7-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Order the numbers",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Estimate $\\sqrt{45}$ to the nearest integer and then to the nearest tenth.",
     "sol": [
      {
       "p": "Find the whole numbers around $\\sqrt{45}$ first, then refine to tenths."
      },
      {
       "w": "$6^2 = 36$ and $7^2 = 49$, so about $7$",
       "r": "Find the closest perfect squares.",
       "m": "M1",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$45$ is nearer $49$ than $36$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "w": "$\\sqrt{45} \\approx 6.7$",
       "r": "$6.7^2 = 44.89$.",
       "m": "A1"
      },
      {
       "k": "The next tenth, $6.8$, squares to $46.24$, which is farther from $45$."
      }
     ],
     "ans": "$7$; $6.7$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $\\sqrt{45}$, $6.5$ and $\\dfrac{27}{4}$ in order from least to greatest.",
     "sol": [
      {
       "p": "Change all three numbers to decimals, then they are easy to compare."
      },
      {
       "w": "$\\sqrt{45} \\approx 6.71$ and $\\dfrac{27}{4} = 6.75$",
       "r": "Write each as a decimal.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 6.4 | seg 1.5,-0.15 1.5,0.15 | seg 3,-0.15 3,0.15 | name 3,-0.65 6.5 | seg 4.5,-0.15 4.5,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 6.6 | seg 7.5,-0.15 7.5,0.15 | seg 9,-0.15 9,0.15 | name 9,-0.65 6.7 | seg 10.5,-0.15 10.5,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 6.8 | dot 3,0 | name 3,0.7 6.5 | dot 9.246,0 | name 9.246,1.4 √45 | dot 10.5,0 | name 10.5,0.7 27/4]]",
       "c": ""
      },
      {
       "w": "$6.5, \\sqrt{45}, \\dfrac{27}{4}$",
       "r": "Put them in order.",
       "m": "A1"
      },
      {
       "k": "Squared, the three are $42.25$, $45$ and $45.5625$."
      }
     ],
     "ans": "$6.5, \\sqrt{45}, \\dfrac{27}{4}$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e7-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Is it a right triangle",
   "stem": "A triangle has sides $8$ cm, $15$ cm and $17$ cm.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that it is a right triangle.",
     "sol": [
      {
       "p": "Test whether the two shorter squares add up to the longest one."
      },
      {
       "w": "$8^2 + 15^2 = 64 + 225 = 289$",
       "r": "Add the squares of the two shorter sides.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean converse",
         "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
         "$a = 8$, $b = 15$, $c = 17$"
        ]
       ],
       "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
      },
      {
       "w": "$17^2 = 289$, so yes",
       "r": "It equals the square of the longest side.",
       "m": "R1"
      },
      {
       "k": "Working backwards, $289 - 225 = 64 = 8^2$."
      }
     ],
     "ans": "Yes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its area.",
     "sol": [
      {
       "p": "The two shorter sides meet at the right angle, so one is the base and the other the height."
      },
      {
       "f": "[[geo auto 300 180 | poly 0,0 15,0 0,8 | rt 0,0 15,0 0,8 | side 15,0 0,0 15 cm | side 0,0 0,8 8 cm | side 0,8 15,0 17 cm]]",
       "c": "The right angle is opposite the longest side."
      },
      {
       "w": "$\\dfrac12 \\times 8 \\times 15$",
       "r": "Use the legs as base and height.",
       "m": "M1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "base $8$, height $15$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "$60$ cm²",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "Half of an $8$ by $15$ rectangle of area $120$ is $60$."
      }
     ],
     "ans": "$60$ cm²"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e7-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A screen",
   "stem": "A screen is $32$ inches wide and $24$ inches tall.\n\n[[geo auto 220 170 | poly 0,0 8,0 8,6 0,6 | dash 0,0 8,6 | side 8,0 0,0 32 | side 0,6 0,0 24]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the length of its diagonal.",
     "sol": [
      {
       "p": "The diagonal splits the screen into two right triangles."
      },
      {
       "f": "[[geo auto 220 170 | poly 0,0 8,0 8,6 0,6 | dash 0,0 8,6 | side 8,0 0,0 32 | side 0,6 0,0 24 | name 3.2,3.2 d]]",
       "c": ""
      },
      {
       "w": "$d^2 = 32^2 + 24^2 = 1600$",
       "r": "Let $d$ be the diagonal, the hypotenuse.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$a = 32$, $b = 24$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$d = 40$ inches",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "The sides $32$, $24$, $40$ are $3$, $4$, $5$ with each side taken $8$ times."
      }
     ],
     "ans": "$40$ inches"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A second screen has a diagonal of $50$ inches and is $40$ inches wide. Which screen has the greater area?",
     "sol": [
      {
       "p": "Find the missing side of the second screen, then compare the two areas."
      },
      {
       "w": "height $= \\sqrt{2500 - 1600} = 30$ and area $1200$",
       "r": "Find the missing side.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$c = 50$, $a = 40$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "The second screen",
       "r": "$1200$ is more than $32 \\times 24 = 768$.",
       "m": "R1"
      },
      {
       "k": "The sides $30$, $40$, $50$ form a right triangle."
      }
     ],
     "ans": "the second screen"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e7-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Sort and convert",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "List every set (natural, integer, rational, irrational) that contains $-\\dfrac{12}{4}$.",
     "sol": [
      {
       "p": "Simplify the fraction before naming its sets."
      },
      {
       "w": "$-\\dfrac{12}{4} = -3$",
       "r": "Divide $12$ by $4$ and keep the minus sign.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 330 170 | plain 0,0 10,0 10,5 0,5 | poly 0.35,0.35 6.75,0.35 6.75,4.05 0.35,4.05 | part 0.7,0.7 3.7,0.7 3.7,3.1 0.7,3.1 | plain 10.6,0 15,0 15,5 10.6,5 | name 5,4.5 rational | name 3.5,3.5 integer | name 2.2,2.6 natural | name 12.8,4.5 irrational | dot 4.95,1.9 | tag 4.95,1.9 e −3]]",
       "c": "An integer is also a rational number."
      },
      {
       "w": "Integer and rational",
       "r": "A negative whole number is not natural.",
       "m": "A1",
       "rules": [
        [
         "Sets of numbers",
         "natural numbers $1, 2, 3, \\ldots$ are integers, and integers are rational",
         "$-3$ is below $1$"
        ]
       ],
       "y": "Integers add $0$ and the negatives, and rationals add the fractions, so a number in a smaller set is also in every larger one."
      },
      {
       "k": "$-3 = \\dfrac{-3}{1}$, a ratio of integers."
      }
     ],
     "ans": "Integer, rational"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Write $1.\\overline{3}$ as a mixed number.",
     "sol": [
      {
       "p": "One digit repeats, so compare $10x$ with $x$."
      },
      {
       "w": "$x = 1.333\\ldots$ and $10x = 13.333\\ldots$",
       "r": "Move the decimal point one place.",
       "m": "M1",
       "rules": [
        [
         "Repeating decimal",
         "if a block of $n$ digits repeats, $10^n x - x$ is a whole number",
         "the block $3$ has $n = 1$"
        ]
       ],
       "y": "Moving one full block lines up the endless tails, so subtracting removes them."
      },
      {
       "w": "$9x = 12$",
       "r": "Subtract the first equation from the second.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac{12}{9} = 1\\dfrac13$",
       "r": "Divide by $9$ and simplify.",
       "m": "A1"
      },
      {
       "k": "Three lots of $0.333\\ldots$ make one whole, so this is one whole and one third."
      }
     ],
     "ans": "$1\\dfrac13$"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "e7-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A square and its diagonal",
   "stem": "A square has an area of $72$ cm².\n\n[[geo auto 170 160 | poly 0,0 5,0 5,5 0,5 | dash 0,0 5,5 | name 2.5,1.2 72 cm²]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the side length as a square root and estimate it to the nearest tenth.",
     "sol": [
      {
       "p": "A square's area is side times side, so the side is the square root of the area."
      },
      {
       "w": "$s = \\sqrt{72}$",
       "r": "Let $s$ be the side length in cm, marked below.",
       "m": "M1",
       "rules": [
        [
         "Square",
         "$P = 4s$ and $A = s^2$",
         "$s^2 = 72$"
        ]
       ],
       "y": "A square has four equal sides, and its inside fills with $s$ rows of $s$ unit squares."
      },
      {
       "f": "[[geo auto 170 160 | poly 0,0 5,0 5,5 0,5 | side 5,0 0,0 s | side 5,5 5,0 s | name 2.5,2.5 72 cm²]]",
       "c": "Each side of the square has length s."
      },
      {
       "w": "$s \\approx 8.5$ cm",
       "r": "$8.5^2 = 72.25$.",
       "m": "A1"
      },
      {
       "k": "A side of $8$ would give $64$ and a side of $9$ would give $81$."
      }
     ],
     "ans": "$\\sqrt{72} \\approx 8.5$ cm"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the length of the diagonal.",
     "sol": [
      {
       "p": "The diagonal splits the square into two right triangles with the sides as legs."
      },
      {
       "f": "[[geo auto 170 160 | poly 0,0 5,0 5,5 | rt 5,0 0,0 5,5 | side 5,0 0,0 s | side 5,5 5,0 s | side 0,0 5,5 d]]",
       "c": "The diagonal d cuts the square into two right triangles."
      },
      {
       "w": "$d^2 = s^2 + s^2 = 72 + 72$",
       "r": "Let $d$ be the diagonal, the hypotenuse with both sides as legs.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "both legs are $s$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$d^2 = 144$",
       "r": "Add the two squares.",
       "m": "A1"
      },
      {
       "w": "$d = 12$ cm",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "The diagonal $12$ cm is longer than the side of about $8.5$ cm."
      }
     ],
     "ans": "$12$ cm"
    }
   ],
   "marks": 5,
   "pages": [
    3,
    1
   ],
   "calc": true
  },
  {
   "id": "e7-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A cable",
   "stem": "A vertical pole is $9$ m tall. A cable runs from the top of the pole to a point on the ground $7$ m from its base.\n\n[[geo auto 190 190 | poly 0,0 7,0 0,9 | rt 0,0 7,0 0,9 | side 0,0 7,0 7 m | side 7,0 0,9 c | side 0,9 0,0 9 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the length of the cable to the nearest tenth of a meter.",
     "sol": [
      {
       "p": "The pole is upright on flat ground, so the cable is a hypotenuse."
      },
      {
       "w": "$c^2 = 9^2 + 7^2$",
       "r": "Use the Pythagorean theorem.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $9$ and $7$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$c^2 = 130$",
       "r": "Add the squares.",
       "m": "A1"
      },
      {
       "w": "$c \\approx 11.4$ m",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "The cable is longer than the pole but shorter than $9 + 7$ m."
      }
     ],
     "ans": "$11.4$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A cable of $12$ m is used instead, with the same pole. How far from the base is it fixed, to the nearest tenth?",
     "sol": [
      {
       "p": "Now the cable and pole are known and the ground distance is the missing leg."
      },
      {
       "f": "[[geo auto 190 190 | poly 0,0 7.9,0 0,9 | rt 0,0 7.9,0 0,9 | side 0,0 7.9,0 x | side 0,9 7.9,0 12 m | side 0,0 0,9 9 m]]",
       "c": "The 12 m cable is fixed x meters from the base of the pole."
      },
      {
       "w": "$x^2 = 12^2 - 9^2 = 63$",
       "r": "Let $x$ be the ground distance, and subtract the pole's square.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$x^2 + 9^2 = 12^2$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$x \\approx 7.9$ m",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "A longer cable than in (a) lands farther than $7$ m out."
      }
     ],
     "ans": "$7.9$ m"
    }
   ],
   "marks": 5,
   "pages": [
    4,
    2
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "e7-b-s-m1",
   "type": "mcq",
   "kind": "Work backward",
   "stem": "A cube has a volume of $216$ cm³. Its surface area is\n\n[[solid box 6 6 6 | w ?]]",
   "opts": [
    {
     "t": "$72$ cm²",
     "fb": "A cube has six faces.",
     "ok": false,
     "y": "Counted too few faces."
    },
    {
     "t": "$1296$ cm²",
     "fb": "Take the cube root first.",
     "ok": false,
     "y": "Used the volume as if it were an area."
    },
    {
     "t": "$36$ cm²",
     "fb": "That is one face.",
     "ok": false,
     "y": "Stopped at the area of a single face."
    },
    {
     "t": "$216$ cm²",
     "fb": "The side is $6$, and $6 \\times 6^2 = 216$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A cube's surface is six equal squares. First find the side from the volume."
    },
    {
     "f": "[[solid box 6 6 6 | w s = 6 cm]]",
     "c": ""
    },
    {
     "w": "$s = \\sqrt[3]{216} = 6$",
     "r": "Let $s$ be the side length of the cube.",
     "rules": [
      [
       "Meaning of an nth root",
       "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
       "$a = 216$, $n = 3$"
      ]
     ],
     "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
    },
    {
     "w": "$6 s^2 = 6 \\times 36 = 216$ cm²",
     "r": "Six faces, each $6 \\times 6$."
    },
    {
     "k": "A side of $6$ gives back the volume $6^3 = 216$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e7-b-s-m2",
   "type": "mcq",
   "kind": "Irrational",
   "stem": "Which number is irrational?",
   "opts": [
    {
     "t": "$\\dfrac{22}{7}$",
     "fb": "A fraction of integers is rational.",
     "ok": false,
     "y": "Mistook $\\dfrac{22}{7}$ for $\\pi$, which it only approximates."
    },
    {
     "t": "$0.\\overline{36}$",
     "fb": "A repeating decimal is rational.",
     "ok": false,
     "y": "Took an endless repeating decimal to be irrational."
    },
    {
     "t": "$\\sqrt{8}$",
     "fb": "$8$ is not a perfect square.",
     "ok": true
    },
    {
     "t": "$\\sqrt{81}$",
     "fb": "It equals $9$.",
     "ok": false,
     "y": "Saw a root sign and did not test for a perfect square."
    }
   ],
   "sol": [
    {
     "p": "A number is irrational when no fraction of whole numbers equals it."
    },
    {
     "w": "$\\sqrt8 = 2.828\\ldots$ never ends and never repeats",
     "r": "An irrational number cannot be written as a fraction.",
     "rules": [
      [
       "Irrational number",
       "cannot be written as a fraction of whole numbers: its decimal never ends and never repeats",
       "$8$ is not a perfect square"
      ]
     ],
     "y": "A fraction's long division has only so many remainders, so its decimal must stop or repeat."
    },
    {
     "k": "Each of the other three can be written as a fraction: $\\dfrac91$, $\\dfrac{4}{11}$ and $\\dfrac{22}{7}$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e7-b-s-m3",
   "type": "mcq",
   "kind": "Missing leg",
   "stem": "A right triangle has a hypotenuse of $25$ cm and one leg of $7$ cm. The other leg is\n\n[[geo auto 200 150 | poly 0,0 8,0 0,3 | rt 0,0 8,0 0,3 | side 8,0 0,0 x | side 0,0 0,3 7 cm | side 0,3 8,0 25 cm]]",
   "opts": [
    {
     "t": "$26$ cm",
     "fb": "The hypotenuse is the longest side.",
     "ok": false,
     "y": "A leg cannot be longer than the hypotenuse."
    },
    {
     "t": "$18$ cm",
     "fb": "The sides are not subtracted.",
     "ok": false,
     "y": "Subtracted the lengths without squaring."
    },
    {
     "t": "$576$ cm",
     "fb": "Take the square root.",
     "ok": false,
     "y": "Forgot the square root."
    },
    {
     "t": "$24$ cm",
     "fb": "$625 - 49 = 576 = 24^2$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The unknown side is a leg, so subtract the known leg squared from the hypotenuse squared."
    },
    {
     "w": "$x^2 = 25^2 - 7^2 = 576$",
     "r": "Subtract the squares.",
     "rules": [
      [
       "Pythagorean theorem",
       "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
       "$c = 25$, $a = 7$"
      ]
     ],
     "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
    },
    {
     "w": "$x = 24$",
     "r": "Take the square root."
    },
    {
     "k": "Adding back, $49 + 576 = 625$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e7-b-s-m4",
   "type": "mcq",
   "kind": "Which is right",
   "stem": "Which set of side lengths gives a right triangle?",
   "opts": [
    {
     "t": "$12, 35, 37$",
     "fb": "$144 + 1225 = 1369 = 37^2$.",
     "ok": true
    },
    {
     "t": "$6, 7, 9$",
     "fb": "$36 + 49 = 85$, but $9^2 = 81$.",
     "ok": false,
     "y": "The sum of the smaller squares is a little too big here."
    },
    {
     "t": "$10, 11, 14$",
     "fb": "$100 + 121 = 221$, but $14^2 = 196$.",
     "ok": false,
     "y": "These squares do not balance, the sum being too large."
    },
    {
     "t": "$5, 9, 11$",
     "fb": "$25 + 81 = 106$, but $11^2 = 121$.",
     "ok": false,
     "y": "The two smaller squares fall short."
    }
   ],
   "sol": [
    {
     "p": "Test each set by comparing the two shorter squares with the longest."
    },
    {
     "f": "[[geo auto 240 120 | poly 0,0 35,0 35,12 | side 35,0 0,0 35 | side 35,12 35,0 12 | side 0,0 35,12 37 | rt 35,0 0,0 35,12]]",
     "c": "The two shorter sides are the legs."
    },
    {
     "w": "$12^2 + 35^2 = 1369 = 37^2$",
     "r": "Test the two shorter sides against the longest.",
     "rules": [
      [
       "Pythagorean converse",
       "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
       "$a = 12$, $b = 35$, $c = 37$"
      ]
     ],
     "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
    },
    {
     "k": "The difference $1369 - 1225 = 144$ is $12^2$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e7-b-s-m5",
   "type": "mcq",
   "kind": "Always true",
   "stem": "Which statement is true?",
   "opts": [
    {
     "t": "Every integer is a rational number",
     "fb": "Any integer $n$ equals $\\dfrac n1$.",
     "ok": true
    },
    {
     "t": "Zero is a natural number",
     "fb": "Natural numbers start at $1$.",
     "ok": false,
     "y": "Counted zero as a counting number."
    },
    {
     "t": "Every square root is irrational",
     "fb": "$\\sqrt9 = 3$.",
     "ok": false,
     "y": "Forgot the perfect squares."
    },
    {
     "t": "Every rational number is an integer",
     "fb": "$\\dfrac12$ is rational and not an integer.",
     "ok": false,
     "y": "Read the link between the sets backwards."
    }
   ],
   "sol": [
    {
     "p": "Test each statement by looking for one number that breaks it."
    },
    {
     "w": "$n = \\dfrac n1$",
     "r": "Write an integer as a ratio of integers.",
     "rules": [
      [
       "Rational number",
       "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
       "$p = n$, $q = 1$"
      ]
     ],
     "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
    },
    {
     "k": "For example $-5 = \\dfrac{-5}{1}$, and the same works for any integer."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "e7-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A square garden",
   "stem": "A square garden has an area of $196$ m².\n\n[[geo auto 170 160 | poly 0,0 5,0 5,5 0,5 | name 2.5,2.5 196 m² | side 5,0 0,0 s]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the length of one side.",
     "sol": [
      {
       "p": "A square has equal sides, so the side is the square root of the area."
      },
      {
       "w": "$s^2 = 196$",
       "r": "Use the area of a square.",
       "m": "M1"
      },
      {
       "w": "$s = 14$ m",
       "r": "Take the positive root, because a length is positive.",
       "m": "A1",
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
       "k": "Multiplying $14$ by $14$ returns $196$."
      }
     ],
     "ans": "$14$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Fencing costs $90$ baht for each meter. How much does it cost to fence all four sides?",
     "sol": [
      {
       "p": "Fencing goes around the edge, so find the perimeter and then price it."
      },
      {
       "w": "$4 \\times 14 = 56$ m",
       "r": "Find the perimeter.",
       "m": "M1"
      },
      {
       "w": "$56 \\times 90 = 5040$ baht",
       "r": "Multiply the perimeter by the price.",
       "m": "A1"
      },
      {
       "k": "Each side costs $1260$ baht, and four sides make $5040$ baht."
      }
     ],
     "ans": "$5040$ baht"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e7-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Between two integers",
   "stem": "A square tile has an area of $150$ cm².",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Between which two whole numbers is its side length?",
     "sol": [
      {
       "p": "Trap $150$ between the squares of two whole numbers next to each other."
      },
      {
       "w": "$12^2 = 144$ and $13^2 = 169$",
       "r": "Find the perfect squares around $150$.",
       "m": "M1",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$144 < 150 < 169$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 11 | seg 0.4,-0.15 0.4,0.15 | seg 0.8,-0.15 0.8,0.15 | seg 1.2,-0.15 1.2,0.15 | seg 1.6,-0.15 1.6,0.15 | seg 2,-0.15 2,0.15 | seg 2.4,-0.15 2.4,0.15 | seg 2.8,-0.15 2.8,0.15 | seg 3.2,-0.15 3.2,0.15 | seg 3.6,-0.15 3.6,0.15 | seg 4,-0.15 4,0.15 | name 4,-0.65 12 | seg 4.4,-0.15 4.4,0.15 | seg 4.8,-0.15 4.8,0.15 | seg 5.2,-0.15 5.2,0.15 | seg 5.6,-0.15 5.6,0.15 | seg 6,-0.15 6,0.15 | seg 6.4,-0.15 6.4,0.15 | seg 6.8,-0.15 6.8,0.15 | seg 7.2,-0.15 7.2,0.15 | seg 7.6,-0.15 7.6,0.15 | seg 8,-0.15 8,0.15 | name 8,-0.65 13 | seg 8.4,-0.15 8.4,0.15 | seg 8.8,-0.15 8.8,0.15 | seg 9.2,-0.15 9.2,0.15 | seg 9.6,-0.15 9.6,0.15 | seg 10,-0.15 10,0.15 | seg 10.4,-0.15 10.4,0.15 | seg 10.8,-0.15 10.8,0.15 | seg 11.2,-0.15 11.2,0.15 | seg 11.6,-0.15 11.6,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 14 | dot 4.99,0 | name 4.99,0.7 √150]]",
       "c": ""
      },
      {
       "w": "Between $12$ and $13$",
       "r": "$144 < 150 < 169$.",
       "m": "A1"
      },
      {
       "k": "Since $150$ is close to $144$, the side is only a little over $12$ cm."
      }
     ],
     "ans": "between $12$ and $13$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Estimate the side to the nearest tenth and say if it is rational.",
     "sol": [
      {
       "p": "Test the tenths just above $12$, then ask whether $150$ is a perfect square."
      },
      {
       "w": "$12.2^2 = 148.84$ and $12.3^2 = 151.29$, so $12.2$",
       "r": "Check which is closer.",
       "m": "M1",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "the side is $\\sqrt{150}$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "w": "Irrational",
       "r": "$150$ is not a perfect square.",
       "m": "R1",
       "rules": [
        [
         "Irrational number",
         "cannot be written as a fraction of whole numbers: its decimal never ends and never repeats",
         "no whole number squares to $150$"
        ]
       ],
       "y": "A fraction's long division has only so many remainders, so its decimal must stop or repeat."
      },
      {
       "k": "The misses are $1.16$ for $12.2$ and $1.29$ for $12.3$."
      }
     ],
     "ans": "$12.2$ cm; irrational"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e7-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Distance on a grid",
   "stem": "The points $A(-2, 1)$ and $B(4, 9)$ are on a coordinate plane.\n\n[[plot -4 8 -1 11 | grid | seg -2,1 4,9 cc | dash 0,1 | pt -2,1 sw A | pt 4,9 ne B | guide -2,1 4,1 | guide 4,1 4,9]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the horizontal and vertical distances from $A$ to $B$.",
     "sol": [
      {
       "p": "Move across and then up, and measure each move with the coordinates."
      },
      {
       "w": "Horizontal $4 - (-2) = 6$",
       "r": "Subtract the $x$-values.",
       "m": "A1"
      },
      {
       "w": "Vertical $9 - 1 = 8$",
       "r": "Subtract the $y$-values.",
       "m": "A1"
      },
      {
       "k": "Counting grid squares gives the same $6$ and $8$."
      }
     ],
     "ans": "$6$ and $8$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the distance $AB$.",
     "sol": [
      {
       "p": "The two distances are the legs of a right triangle, and $AB$ is its hypotenuse."
      },
      {
       "w": "$AB^2 = 6^2 + 8^2 = 100$",
       "r": "Add the squares of the two distances.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$a = 6$, $b = 8$, $c = AB$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$AB = 10$",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "The straight route is shorter than $6 + 8 = 14$."
      }
     ],
     "ans": "$10$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e7-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A short cut",
   "stem": "A park is a rectangle $60$ m by $45$ m. Ming walks straight across from one corner to the opposite corner.\n\n[[geo auto 220 170 | poly 0,0 8,0 8,6 0,6 | dash 0,0 8,6 | side 8,0 0,0 60 m | side 0,6 0,0 45 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How long is the path across?",
     "sol": [
      {
       "p": "The path is the diagonal of the rectangle, a hypotenuse."
      },
      {
       "f": "[[geo auto 220 170 | poly 0,0 8,0 8,6 0,6 | dash 0,0 8,6 | side 8,0 0,0 60 m | side 0,6 0,0 45 m | name 3,3.2 d]]",
       "c": ""
      },
      {
       "w": "$d^2 = 60^2 + 45^2 = 5625$",
       "r": "Let $d$ be the length of the path.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$a = 60$, $b = 45$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$d = 75$ m",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "It is $3$, $4$, $5$ scaled by $15$."
      }
     ],
     "ans": "$75$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How much shorter is it than walking along two sides?",
     "sol": [
      {
       "p": "Compare the walk along two edges with the straight path."
      },
      {
       "w": "$60 + 45 - 75$",
       "r": "Subtract the path from the two sides.",
       "m": "M1"
      },
      {
       "w": "$30$ m",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "The walk along the edges is $105$ m, and $105 - 30 = 75$."
      }
     ],
     "ans": "$30$ m"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e7-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Sides and ribbons",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "A square has area $81$ cm². List every set (natural, integer, rational, irrational) that contains its side length in centimeters.",
     "sol": [
      {
       "p": "Find the side first, then name the sets that contain it."
      },
      {
       "w": "$\\sqrt{81} = 9$",
       "r": "Take the square root of the area.",
       "m": "M1",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$9^2 = 81$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "f": "[[geo auto 330 170 | plain 0,0 10,0 10,5 0,5 | poly 0.35,0.35 6.75,0.35 6.75,4.05 0.35,4.05 | part 0.7,0.7 3.7,0.7 3.7,3.1 0.7,3.1 | plain 10.6,0 15,0 15,5 10.6,5 | name 5,4.5 rational | name 3.5,3.5 integer | name 2.2,2.6 natural | name 12.8,4.5 irrational | dot 1.85,1.5 | tag 1.85,1.5 e 9]]",
       "c": "Every natural number is also an integer and a rational number."
      },
      {
       "w": "Natural, integer and rational",
       "r": "A counting number is also in the larger sets.",
       "m": "A1",
       "rules": [
        [
         "Sets of numbers",
         "natural numbers $1, 2, 3, \\ldots$ are integers, and integers are rational",
         "$9$ is natural"
        ]
       ],
       "y": "Integers add $0$ and the negatives, and rationals add the fractions, so a number in a smaller set is also in every larger one."
      },
      {
       "k": "A $9$ by $9$ square covers $81$ cm²."
      }
     ],
     "ans": "Natural, integer, rational"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "A ribbon is $3.\\overline{2}$ m long. Write its length as a mixed number of meters.",
     "sol": [
      {
       "p": "One digit repeats, so compare $10x$ with $x$."
      },
      {
       "w": "$x = 3.222\\ldots$ and $10x = 32.222\\ldots$",
       "r": "Move the decimal point one place.",
       "m": "M1",
       "rules": [
        [
         "Repeating decimal",
         "if a block of $n$ digits repeats, $10^n x - x$ is a whole number",
         "the block $2$ has $n = 1$"
        ]
       ],
       "y": "Moving one full block lines up the endless tails, so subtracting removes them."
      },
      {
       "w": "$9x = 29$",
       "r": "Subtract the first equation from the second.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac{29}{9} = 3\\dfrac29$ m",
       "r": "Divide by $9$ and write a mixed number.",
       "m": "A1"
      },
      {
       "k": "$2 \\div 9 = 0.222\\ldots$, so $3\\dfrac29 = 3.222\\ldots$"
      }
     ],
     "ans": "$3\\dfrac29$ m"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "e7-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "An isosceles roof",
   "stem": "A roof is an isosceles triangle with base $16$ m and two equal sides of $10$ m.\n\n[[geo auto 260 150 | poly 0,0 16,0 8,6 | dash 8,6 8,0 | rt 8,0 16,0 8,6 | side 16,0 0,0 16 m | side 8,6 16,0 10 m | side 0,0 8,6 10 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the height of the roof.",
     "sol": [
      {
       "p": "The height from the top drops to the middle of the base and makes a right triangle."
      },
      {
       "w": "The height splits the base into two parts of $8$ m",
       "r": "An isosceles triangle is symmetric.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 260 150 | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 8 m | side 8,6 8,0 h | side 0,0 8,6 10 m]]",
       "c": "This is the left half of the roof, with height h."
      },
      {
       "w": "$h^2 = 10^2 - 8^2 = 36$",
       "r": "Let $h$ be the height, a leg of each half.",
       "m": "A1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "hypotenuse $10$, leg $8$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$h = 6$ m",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "The sides $6$, $8$, $10$ are twice the familiar $3$, $4$, $5$."
      }
     ],
     "ans": "$6$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area of the triangle.",
     "sol": [
      {
       "p": "The whole base and the height just found give the area."
      },
      {
       "w": "$\\dfrac12 \\times 16 \\times 6$",
       "r": "Use half of base times height.",
       "m": "M1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 16$ and height $6$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "$48$ m²",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "Each half of the roof is $24$ m²."
      }
     ],
     "ans": "$48$ m²"
    }
   ],
   "marks": 5,
   "pages": [
    3,
    1
   ],
   "calc": true
  },
  {
   "id": "e7-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Inside a box",
   "stem": "A box is $12$ cm long, $4$ cm wide and $3$ cm high.\n\n[[solid box 12 4 3 | w 12 cm | d 4 cm | h 3 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the length of the diagonal of the base, to the nearest tenth.",
     "sol": [
      {
       "p": "The base of the box is a rectangle, so its diagonal is a hypotenuse."
      },
      {
       "f": "[[geo auto | poly 0,0 12,0 12,4 | rt 12,0 0,0 12,4 | side 12,0 0,0 12 cm | side 12,4 12,0 4 cm | side 0,0 12,4 b]]",
       "c": "The diagonal b of the base rectangle."
      },
      {
       "w": "$b^2 = 12^2 + 4^2 = 160$",
       "r": "Let $b$ be the base diagonal of the rectangle.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $12$ and $4$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$b \\approx 12.6$ cm",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "The diagonal is just over the $12$ cm length."
      }
     ],
     "ans": "$12.6$ cm"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "A thin rod is $13$ cm long. Does it fit from one corner to the opposite corner?",
     "sol": [
      {
       "p": "Stand a second right triangle on the base diagonal, with the height as its other leg."
      },
      {
       "f": "[[geo auto | poly 0,0 12.6,0 12.6,3 | rt 12.6,0 0,0 12.6,3 | side 12.6,0 0,0 b | side 12.6,3 12.6,0 3 cm | side 0,0 12.6,3 d]]",
       "c": "The right triangle that stands on the base diagonal."
      },
      {
       "w": "$d^2 = 160 + 3^2 = 169$",
       "r": "Let $d$ be the space diagonal, with $b$ and the height as legs.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$b^2 = 160$ and height $3$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$d = 13$ cm",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "w": "Yes, exactly",
       "r": "The rod is as long as the diagonal.",
       "m": "R1"
      },
      {
       "k": "A rod thicker than a line would not quite fit, since there is no spare length."
      }
     ],
     "ans": "Yes"
    }
   ],
   "marks": 5,
   "pages": [
    4,
    2
   ],
   "calc": true
  }
 ]
};
