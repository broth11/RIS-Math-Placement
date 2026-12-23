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
       "ok": false
      },
      {
       "t": "$7$ and $-7$",
       "fb": "Both square to $49$.",
       "ok": true
      },
      {
       "t": "only $7$",
       "fb": "$(-7)^2 = 49$ too.",
       "ok": false
      },
      {
       "t": "$24.5$",
       "fb": "A square root is not half.",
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
       "ok": false
      },
      {
       "t": "$-8$",
       "fb": "$(-8)^3 = -512$.",
       "ok": false
      },
      {
       "t": "not a real number",
       "fb": "Cube roots of negative numbers are real.",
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
     "id": "e7-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $\\sqrt{9 + 16} = 3 + 4 = 7$. What is wrong?",
     "opts": [
      {
       "t": "Square roots cannot be taken of sums",
       "fb": "They can, after adding.",
       "ok": false
      },
      {
       "t": "The answer should be $12$",
       "fb": "$3 \\times 4$ is not right either.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$\\sqrt{25} = 5$, not $7$.",
       "ok": false
      },
      {
       "t": "Add inside the root first",
       "fb": "$\\sqrt{25} = 5$.",
       "ok": true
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
     "id": "e7-p1-m4",
     "type": "mcq",
     "kind": "Evaluate",
     "stem": "What is $20 - 3\\sqrt{25} + \\sqrt[3]{-27}$?",
     "opts": [
      {
       "t": "$-58$",
       "fb": "$\\sqrt{25}$ is $5$, not $25$.",
       "ok": false
      },
      {
       "t": "$82$",
       "fb": "Multiply before subtracting.",
       "ok": false
      },
      {
       "t": "$2$",
       "fb": "$20 - 15 - 3 = 2$.",
       "ok": true
      },
      {
       "t": "$8$",
       "fb": "The cube root of $-27$ is $-3$, not $3$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$20 - 3(5) + (-3) = 2$",
       "r": "Find the roots, then follow the order of operations."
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
         "w": "$x = \\pm\\sqrt{\\dfrac{49}{100}}$",
         "r": "Take both square roots.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm \\dfrac{7}{10}$",
         "r": "Take the root of top and bottom.",
         "m": "A1"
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
         "w": "Side $= \\sqrt[3]{216} = 6$ cm",
         "r": "Take the cube root.",
         "m": "M1"
        },
        {
         "w": "Face area $= 36$ cm²",
         "r": "Square the side.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$\\dfrac{4}{9}$",
       "fb": "$4 \\div 9 = 0.444\\ldots$",
       "ok": true
      },
      {
       "t": "$\\dfrac{1}{4}$",
       "fb": "This is $0.25$.",
       "ok": false
      },
      {
       "t": "$\\dfrac{4}{10}$",
       "fb": "This is $0.4$, which stops.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$10x - x = 4$, so $x = \\dfrac49$",
       "r": "Let $x = 0.444\\ldots$ and subtract."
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
       "ok": false
      },
      {
       "t": "$5$ and $6$",
       "fb": "$36$ is larger than $40$ is not true.",
       "ok": false
      },
      {
       "t": "$19$ and $21$",
       "fb": "A root is not half.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl 5 8 | √40: {6.325}]]",
       "c": "√40 is between √36 = 6 and √49 = 7."
      },
      {
       "w": "$6^2 = 36$ and $7^2 = 49$",
       "r": "Find perfect squares on each side."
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
       "ok": false
      },
      {
       "t": "$0.\\overline{3}$",
       "fb": "This equals $\\tfrac13$.",
       "ok": false
      },
      {
       "t": "$\\sqrt{81}$",
       "fb": "This equals $9$.",
       "ok": false
      },
      {
       "t": "$\\sqrt{7}$",
       "fb": "$7$ is not a perfect square.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt7$ is not a whole number or fraction",
       "r": "Check for a perfect square."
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
       "ok": false
      },
      {
       "t": "$\\sqrt{20}$ is $4$",
       "fb": "$4^2 = 16$.",
       "ok": false
      },
      {
       "t": "A square root is not half the number",
       "fb": "$10^2 = 100$, not $20$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{20}$ is $5$",
       "fb": "$5^2 = 25$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl 3 6 | √20: {4.472}]]",
       "c": "√20 is between √16 = 4 and √25 = 5."
      },
      {
       "w": "$4^2 < 20 < 5^2$, so $\\sqrt{20}$ is between $4$ and $5$",
       "r": "Test with squares."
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
         "f": "[[nl 6 9 | √60: {7.746}]]",
         "c": "√60 is between 7 and 8, and closer to 8."
        },
        {
         "w": "$7^2 = 49$ and $8^2 = 64$",
         "r": "Find the squares around $60$.",
         "m": "M1"
        },
        {
         "w": "$8$, because $60$ is closer to $64$",
         "r": "Compare the distances.",
         "m": "A1"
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
         "f": "[[nl 5 6 0.5 | √28: {5.292} | 5.5: {5.5} | √33: {5.745}]]",
         "c": ""
        },
        {
         "w": "$5.5^2 = 30.25$",
         "r": "Compare squares.",
         "m": "M1"
        },
        {
         "w": "$\\sqrt{28}, 5.5, \\sqrt{33}$",
         "r": "Since $28 < 30.25 < 33$.",
         "m": "A1"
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
         "w": "$3.4^2 = 11.56$ and $3.5^2 = 12.25$",
         "r": "Test tenths on both sides.",
         "m": "M1"
        },
        {
         "w": "$3.5$",
         "r": "$12$ is closer to $12.25$.",
         "m": "A1"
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
         "w": "$5.5^2 = 30.25$",
         "r": "Square $5.5$.",
         "m": "M1"
        },
        {
         "w": "Less, because $30 < 30.25$",
         "r": "Compare the areas.",
         "m": "A1"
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
         "w": "$x = 0.2727\\ldots$ and $100x = 27.2727\\ldots$",
         "r": "Shift the decimal point by one full block.",
         "m": "M1"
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
         "w": "$\\sqrt{10} > 3$",
         "r": "Compare with $\\sqrt9$.",
         "m": "M1"
        },
        {
         "w": "$\\sqrt{10} + 1 > 4$",
         "r": "Add $1$ to both sides.",
         "m": "R1"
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
       "ok": false
      },
      {
       "t": "The shortest side",
       "fb": "The shortest side is a leg.",
       "ok": false
      },
      {
       "t": "The side next to the right angle",
       "fb": "Sides next to it are legs.",
       "ok": false
      },
      {
       "t": "The hypotenuse",
       "fb": "It is opposite the right angle and is the longest side.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$c$ faces the right angle",
       "r": "The hypotenuse is always the longest side."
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
       "ok": false
      },
      {
       "t": "$100$",
       "fb": "Take the square root at the end.",
       "ok": false
      },
      {
       "t": "$10$",
       "fb": "$36 + 64 = 100$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{28}$",
       "fb": "Add the squares, do not subtract.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$c^2 = 6^2 + 8^2 = 100$",
       "r": "Add the squares of the legs."
      },
      {
       "w": "$c = 10$",
       "r": "Take the square root."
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
       "ok": false
      },
      {
       "t": "They should add $13 + 5$",
       "fb": "Use the squares.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "The answer would be longer than the hypotenuse.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$b^2 = 13^2 - 5^2 = 144$, so $b = 12$",
       "r": "Subtract the known leg squared from the hypotenuse squared."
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
         "w": "$c^2 = 9^2 + 12^2 = 225$",
         "r": "Add the squares of the legs.",
         "m": "M1"
        },
        {
         "w": "$c = 15$ cm",
         "r": "Take the positive square root.",
         "m": "A1"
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
         "w": "$b^2 = 17^2 - 8^2 = 225$",
         "r": "Subtract the known leg squared.",
         "m": "M1"
        },
        {
         "w": "$b = 15$ cm",
         "r": "Take the square root.",
         "m": "A1"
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
         "w": "$d^2 = 24^2 + 10^2 = 676$",
         "r": "The diagonal is the hypotenuse of a right triangle.",
         "m": "M1"
        },
        {
         "w": "$d = 26$ cm",
         "r": "Take the square root.",
         "m": "A1"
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
         "w": "$24 + 10 = 34$ cm",
         "r": "Add the two sides.",
         "m": "M1"
        },
        {
         "w": "$34 - 26 = 8$ cm",
         "r": "Subtract the diagonal.",
         "m": "A1"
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
         "w": "$h^2 + 2^2 = 6^2$",
         "r": "The ladder is the hypotenuse.",
         "m": "M1"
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
         "w": "Closer, because a smaller base gives a greater height",
         "r": "Use $h^2 = 36 - b^2$.",
         "m": "R1"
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
       "ok": false
      },
      {
       "t": "$4, 5, 6$",
       "fb": "$16 + 25 = 41 \\ne 36$.",
       "ok": false
      },
      {
       "t": "$7, 24, 25$",
       "fb": "$49 + 576 = 625$.",
       "ok": true
      },
      {
       "t": "$8, 9, 10$",
       "fb": "$64 + 81 = 145 \\ne 100$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[geo auto | poly 0,0 24,0 24,7 | rt 24,0 0,0 24,7 | side 24,0 0,0 24 | side 24,7 24,0 7 | side 0,0 24,7 25]]",
       "c": ""
      },
      {
       "w": "$7^2 + 24^2 = 625 = 25^2$",
       "r": "Test the two shorter squares against the longest."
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
       "ok": false
      },
      {
       "t": "Add all three sides",
       "fb": "A perimeter does not test the angle.",
       "ok": false
      },
      {
       "t": "Square only the longest side",
       "fb": "Both sides of the equation are needed.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$c = 41$",
       "r": "Choose the longest side as the hypotenuse."
      },
      {
       "w": "$81 + 1600 = 1681 = 41^2$",
       "r": "Compare."
      }
     ],
     "marks": 1
    },
    {
     "id": "e7-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "To find the distance between $(1, 2)$ and $(4, 6)$, a student writes $3 + 4 = 7$. What is wrong?",
     "opts": [
      {
       "t": "Use $3 \\times 4$",
       "fb": "That is not a distance.",
       "ok": false
      },
      {
       "t": "Use $4^2 - 3^2$",
       "fb": "The distance is a hypotenuse, so add the squares.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$7$ is the walk along the grid lines.",
       "ok": false
      },
      {
       "t": "Use $\\sqrt{3^2 + 4^2}$",
       "fb": "The distance is the hypotenuse, $5$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 7 -1 7 | grid | seg 1,2 4,6 | slope 1,2 4,6 | pt 1,2 w (1, 2) | pt 4,6 n (4, 6)]]",
       "c": "The run is 3 and the rise is 4. The distance is the hypotenuse."
      },
      {
       "w": "$d = \\sqrt{(4-1)^2 + (6-2)^2} = 5$",
       "r": "Use the Pythagorean theorem on the differences."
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
         "f": "[[geo auto | poly 0,0 16,0 16,12 | rt 16,0 0,0 16,12 | side 16,0 0,0 16 | side 16,12 16,0 12 | side 0,0 16,12 20]]",
         "c": "The longest side has to be the hypotenuse."
        },
        {
         "w": "$12^2 + 16^2 = 400$ and $20^2 = 400$",
         "r": "Compare the sum of the squares with the longest side squared.",
         "m": "M1"
        },
        {
         "w": "Yes",
         "r": "The two values are equal.",
         "m": "A1"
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
         "w": "$6^2 + 9^2 = 117$ and $11^2 = 121$",
         "r": "Compare the squares.",
         "m": "M1"
        },
        {
         "w": "No",
         "r": "$117 \\ne 121$.",
         "m": "A1"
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
         "r": "Use the Pythagorean theorem.",
         "m": "M1"
        },
        {
         "w": "$AB = 10$",
         "r": "Take the square root.",
         "m": "A1"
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
         "f": "[[geo auto | poly 0,0 4,0 4,3 | rt 4,0 0,0 4,3 | side 4,0 0,0 4 cm | side 4,3 4,0 3 cm | side 0,0 4,3 ?]]",
         "c": "The base seen from above: its diagonal is the hypotenuse of a right triangle."
        },
        {
         "w": "$d^2 = 3^2 + 4^2 = 25$",
         "r": "Use the two sides of the base.",
         "m": "M1"
        },
        {
         "w": "$d = 5$ cm",
         "r": "Take the square root.",
         "m": "A1"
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
         "f": "[[geo auto | poly 0,0 5,0 5,12 | rt 5,0 0,0 5,12 | side 5,0 0,0 5 cm | side 5,12 5,0 12 cm | side 0,0 5,12 ?]]",
         "c": "Stand this triangle inside the box, with the base diagonal along the bottom."
        },
        {
         "w": "$D^2 = 5^2 + 12^2 = 169$",
         "r": "Use the base diagonal and the height as legs.",
         "m": "M1"
        },
        {
         "w": "$D = 13$ cm",
         "r": "Take the square root.",
         "m": "A1"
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
  }
 ],
 "set": [
  {
   "id": "e7-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Between which two whole numbers is $\\sqrt{70}$?",
   "opts": [
    {
     "t": "$7$ and $8$",
     "fb": "$\\sqrt{64}$ is already $8$.",
     "ok": false
    },
    {
     "t": "$8$ and $9$",
     "fb": "$64 < 70 < 81$.",
     "ok": true
    },
    {
     "t": "$35$ and $36$",
     "fb": "A square root is not half.",
     "ok": false
    },
    {
     "t": "$9$ and $10$",
     "fb": "$9^2 = 81 > 70$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[nl 7 10 | √70: {8.367}]]",
     "c": "√70 is between √64 = 8 and √81 = 9."
    },
    {
     "w": "$8^2 = 64$ and $9^2 = 81$",
     "r": "Find the squares on both sides."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e7-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A ladder",
   "stem": "A ladder $6.5$ m long leans against a wall. Its foot is $2.5$ m from the wall.\n\n[[geo auto | seg -1,0 3.125,0 | seg 2.5,0 2.5,6.72 | bold 0,0 2.5,6 | rt 2.5,0 0,0 2.5,6 | side 2.5,0 0,0 2.5 m | side 2.5,6 2.5,0 h | side 0,0 2.5,6 6.5 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "How high up the wall does it reach?",
     "sol": [
      {
       "w": "$h^2 + 2.5^2 = 6.5^2$",
       "r": "The ladder is the hypotenuse.",
       "m": "M1"
      },
      {
       "w": "$h^2 = 36$",
       "r": "Subtract the squares.",
       "m": "M1"
      },
      {
       "w": "$h = 6$ m",
       "r": "Take the square root.",
       "m": "A1"
      }
     ],
     "ans": "$6$ m"
    }
   ],
   "marks": 3,
   "pages": [
    3,
    4
   ],
   "calc": true
  },
  {
   "id": "e7-s-f2",
   "type": "frq",
   "level": "Advanced",
   "title": "Three points",
   "stem": "The points are $P(-3, 1)$, $Q(5, 7)$ and $T(8, 3)$.\n\n[[plot -5 11 -2 10 | grid | poly -3,1 5,7 8,3 | pt -3,1 w P | pt 5,7 n Q | pt 8,3 e T]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the length of $PQ$.",
     "sol": [
      {
       "w": "$\\sqrt{8^2 + 6^2}$",
       "r": "Use the distance formula.",
       "m": "M1"
      },
      {
       "w": "$10$",
       "r": "Work out the root.",
       "m": "A1"
      }
     ],
     "ans": "$10$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Show that triangle $PQT$ has a right angle at $Q$.",
     "sol": [
      {
       "w": "$QT = 5$ and $PT = \\sqrt{125}$",
       "r": "Find the other two sides.",
       "m": "M1"
      },
      {
       "w": "$10^2 + 5^2 = 125$",
       "r": "Compare the squares of the sides.",
       "m": "M1"
      },
      {
       "w": "The converse of the theorem gives a right angle at $Q$",
       "r": "State the conclusion.",
       "m": "R1"
      }
     ],
     "ans": "Shown"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e7-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$\\sqrt[3]{-64}$ equals",
   "opts": [
    {
     "t": "$-8$",
     "fb": "That is a square root idea, not a cube root.",
     "ok": false
    },
    {
     "t": "$-4$",
     "fb": "$(-4)^3 = -64$.",
     "ok": true
    },
    {
     "t": "not a real number",
     "fb": "Cube roots of negatives are real.",
     "ok": false
    },
    {
     "t": "$4$",
     "fb": "$4^3$ is $+64$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(-4)(-4)(-4) = -64$",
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
   "id": "e7-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A square garden",
   "stem": "A square garden has area $90$ m².\n\n[[geo auto 130 130 | poly 0,0 5,0 5,5 0,5 | rt 0,0 0,5 5,0 | rt 5,0 0,0 5,5 | rt 5,5 5,0 0,5 | rt 0,5 5,5 0,0 | side 5,0 0,0 s | name 2.5,2.5 90 m²]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Estimate its side to the nearest tenth.",
     "sol": [
      {
       "w": "$9.4^2 = 88.36$ and $9.5^2 = 90.25$",
       "r": "Test tenths on both sides.",
       "m": "M1"
      },
      {
       "w": "$9.5$ m",
       "r": "$90$ is closer to $90.25$.",
       "m": "A1"
      }
     ],
     "ans": "$9.5$ m"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Is the side length rational? Explain.",
     "sol": [
      {
       "w": "No, because $90$ is not a perfect square",
       "r": "Name the type of root.",
       "m": "R1"
      }
     ],
     "ans": "Irrational"
    }
   ],
   "marks": 3,
   "pages": [
    1,
    2
   ],
   "calc": true
  }
 ]
};
