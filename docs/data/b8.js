window.UNITS=window.UNITS||{};
window.UNITS.b8={
 "id": "b8",
 "no": 8,
 "title": "Quadratic Equations",
 "pages": [
  {
   "n": 1,
   "title": "Simplifying radicals",
   "skills": "Simplifying radicals",
   "topic": "Radicals",
   "uses": [],
   "goal": "Take square factors out of a root, with numbers and with variables.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b8-p1-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step to simplify $\\sqrt{200}$?",
     "opts": [
      {
       "t": "Divide $200$ by $2$",
       "fb": "A square root is not half of a number.",
       "ok": false,
       "y": "Treated taking a square root like halving the number."
      },
      {
       "t": "Write it as $\\sqrt{198} + \\sqrt{2}$",
       "fb": "A root cannot be split over addition.",
       "ok": false,
       "y": "Split the number into a sum, although only a product can be split."
      },
      {
       "t": "Write it as $\\sqrt{100 \\times 2}$",
       "fb": "$100$ is the greatest square that divides $200$.",
       "ok": true
      },
      {
       "t": "Write it as $\\sqrt{25 \\times 8}$ and stop at $5\\sqrt{8}$",
       "fb": "$8$ still contains the square factor $4$.",
       "ok": false,
       "y": "Took out a square factor, but not the greatest one, so a square is still left under the root."
      }
     ],
     "sol": [
      {
       "p": "A first step should pull out a perfect square, so look for the greatest square that divides $200$."
      },
      {
       "w": "$\\sqrt{200} = \\sqrt{100 \\times 2}$",
       "r": "Write $200$ with its greatest square factor."
      },
      {
       "w": "$= \\sqrt{100} \\times \\sqrt{2}$",
       "r": "Split the root of the product.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$n = 2$, $a = 100$ and $b = 2$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$= 10\\sqrt{2}$",
       "r": "Put in $\\sqrt{100} = 10$."
      },
      {
       "k": "Squaring the result gives $100 \\times 2 = 200$, the number we started with."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $\\sqrt{9 + 16} = 3 + 4 = 7$. What is wrong?",
     "opts": [
      {
       "t": "A root cannot be split over a sum",
       "fb": "$\\sqrt{9 + 16} = \\sqrt{25} = 5$.",
       "ok": true
      },
      {
       "t": "The answer should be $\\sqrt{7}$",
       "fb": "Add the numbers under the root first.",
       "ok": false,
       "y": "Added $3$ and $4$, then took a root again, which mixes two different methods."
      },
      {
       "t": "$\\sqrt{9}$ is not $3$",
       "fb": "$\\sqrt9 = 3$ is right.",
       "ok": false,
       "y": "Doubted a square root that is correct, and missed the step that is wrong."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$7^2 = 49$, but $9 + 16 = 25$.",
       "ok": false,
       "y": "Accepted splitting a root over a plus sign."
      }
     ],
     "sol": [
      {
       "p": "The student took the root of each term. Compare that with doing the addition under the root first."
      },
      {
       "f": "[[geo auto 200 160 | poly 0,0 4,0 4,3 | rt 4,0 0,0 4,3 | side 4,0 0,0 4 | side 4,3 4,0 3 | side 0,0 4,3 √(9 + 16)]]",
       "c": "Going straight is shorter than walking along both legs, so the root is less than $3 + 4$."
      },
      {
       "w": "$\\sqrt{9 + 16} = \\sqrt{25}$",
       "r": "Add under the root first."
      },
      {
       "w": "$= 5$, not $3 + 4 = 7$",
       "r": "Take the root of the total.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "it splits a product $ab$, never a sum such as $9 + 16$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "k": "The squares disagree: $5^2 = 25$ matches $9 + 16$, but $7^2 = 49$ does not."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p1-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which expression is in simplest form?",
     "opts": [
      {
       "t": "$\\sqrt{45}$",
       "fb": "$45 = 9 \\times 5$, so this is $3\\sqrt5$.",
       "ok": false,
       "y": "Missed that $45$ contains the square factor $9$."
      },
      {
       "t": "$2\\sqrt{12}$",
       "fb": "$12 = 4 \\times 3$, so this is $4\\sqrt3$.",
       "ok": false,
       "y": "Stopped while $12$ still had the square factor $4$ under the root."
      },
      {
       "t": "$5\\sqrt{6}$",
       "fb": "$6$ has no square factor other than $1$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{\\dfrac{3}{4}}$",
       "fb": "A simplified radical has no fraction under the root. This is $\\tfrac{\\sqrt3}{2}$.",
       "ok": false,
       "y": "Left a fraction under the root."
      }
     ],
     "sol": [
      {
       "p": "Test each choice for a square factor under the root, or a fraction under it."
      },
      {
       "w": "$6 = 2 \\times 3$",
       "r": "Factor the number under the root of $5\\sqrt6$."
      },
      {
       "w": "No square factor, no fraction, no root below",
       "r": "Test the three conditions.",
       "rules": [
        [
         "Simplest radical form",
         "no square factor under a root, no fraction under a root and no root in a denominator",
         ""
        ]
       ],
       "y": "With one agreed way to write a number, equal values look alike and like roots are easy to spot."
      },
      {
       "w": "$5\\sqrt{6}$ is in simplest form",
       "r": "The other three each fail one condition."
      },
      {
       "k": "The only square between $2$ and $6$ is $4$, and $4$ does not divide $6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Square factors",
     "stem": "Simplify.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\sqrt{50}$",
       "sol": [
        {
         "p": "$50$ is not a square, but it has a square factor. Find the greatest one."
        },
        {
         "w": "$\\sqrt{25 \\times 2}$",
         "r": "Write $50$ with its greatest square factor.",
         "m": "M1"
        },
        {
         "w": "$5\\sqrt{2}$",
         "r": "Take the root of $25$.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$n = 2$, $a = 25$ and $b = 2$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "k": "On a calculator both $\\sqrt{50}$ and $5\\sqrt2$ are $7.071$."
        }
       ],
       "ans": "$5\\sqrt{2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$3\\sqrt{48}$",
       "sol": [
        {
         "p": "Simplify the root alone, and keep the $3$ waiting in front."
        },
        {
         "w": "$3\\sqrt{16 \\times 3}$",
         "r": "Write $48$ with its greatest square factor.",
         "m": "M1"
        },
        {
         "w": "$3 \\times 4\\sqrt{3} = 12\\sqrt{3}$",
         "r": "Take the root of $16$, then multiply the numbers outside.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$n = 2$, $a = 16$ and $b = 3$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "k": "Square both forms: $9 \\times 48 = 432$ and $144 \\times 3 = 432$."
        }
       ],
       "ans": "$12\\sqrt{3}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$\\sqrt{\\dfrac{7}{16}}$",
       "sol": [
        {
         "p": "The root of a fraction can be split into a root on top and a root below, and $16$ is a square."
        },
        {
         "w": "$\\dfrac{\\sqrt{7}}{\\sqrt{16}}$",
         "r": "Take the root of the top and of the bottom.",
         "m": "M1",
         "rules": [
          [
           "Quotient of roots",
           "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
           "$n = 2$, $a = 7$ and $b = 16$"
          ]
         ],
         "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
        },
        {
         "w": "$\\dfrac{\\sqrt{7}}{4}$",
         "r": "Put in $\\sqrt{16} = 4$.",
         "m": "A1"
        },
        {
         "k": "Squaring $\\tfrac{\\sqrt7}{4}$ gives $\\tfrac{7}{16}$, the fraction under the root."
        }
       ],
       "ans": "$\\dfrac{\\sqrt{7}}{4}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "b8-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "With variables",
     "stem": "Simplify. All the variables are positive.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\sqrt{20x^2y}$",
       "sol": [
        {
         "p": "Look for squares in the number and in each letter separately."
        },
        {
         "w": "$\\sqrt{4 \\times 5 \\times x^2 \\times y}$",
         "r": "Sort the factors into squares and the rest.",
         "m": "M1"
        },
        {
         "w": "$2x\\sqrt{5y}$",
         "r": "Take out $\\sqrt4 = 2$ and $\\sqrt{x^2} = x$.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$n = 2$, with the squares $4$ and $x^2$ and the rest $5y$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "k": "With $x = 3$ and $y = 7$, both forms are about $35.5$."
        }
       ],
       "ans": "$2x\\sqrt{5y}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\sqrt{98a^3}$",
       "sol": [
        {
         "p": "Odd powers hide a square: $a^3$ is $a^2$ times $a$."
        },
        {
         "w": "$\\sqrt{49 \\times 2 \\times a^2 \\times a}$",
         "r": "Write $98$ and $a^3$ with their square factors.",
         "m": "M1"
        },
        {
         "w": "$\\sqrt{49} \\times \\sqrt{a^2} \\times \\sqrt{2a}$",
         "r": "Give each square its own root.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$n = 2$, with factors $49$, $a^2$ and $2a$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$7a\\sqrt{2a}$",
         "r": "Take the root of each square.",
         "m": "A1"
        },
        {
         "k": "Multiplying $7a\\sqrt{2a}$ by itself gives $49a^2 \\times 2a = 98a^3$."
        }
       ],
       "ans": "$7a\\sqrt{2a}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$\\sqrt{\\dfrac{5x}{45x^3}}$",
       "sol": [
        {
         "p": "Cancel inside the root first, because $5x$ divides both parts."
        },
        {
         "w": "$\\sqrt{\\dfrac{1}{9x^2}}$",
         "r": "Divide the top and the bottom by $5x$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{1}{3x}$",
         "r": "Take the root of the top and of the bottom.",
         "m": "A1",
         "rules": [
          [
           "Quotient of roots",
           "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
           "$n = 2$, $a = 1$ and $b = 9x^2$"
          ]
         ],
         "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
        },
        {
         "k": "At $x = 2$ the fraction is $\\tfrac{10}{360} = \\tfrac{1}{36}$, and its root $\\tfrac16$ equals $\\tfrac{1}{3x}$."
        }
       ],
       "ans": "$\\dfrac{1}{3x}$"
      }
     ],
     "marks": 7
    },
    {
     "id": "b8-p1-f4",
     "type": "frq",
     "level": "On-level",
     "title": "A number in front of the root",
     "stem": "Simplify. The variable is positive.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$5\\sqrt{28}$",
       "sol": [
        {
         "p": "The $5$ waits outside. Simplify $\\sqrt{28}$ on its own, then multiply."
        },
        {
         "w": "$5\\sqrt{4 \\times 7} = 5 \\times 2\\sqrt{7}$",
         "r": "The greatest square that divides $28$ is $4$.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$n = 2$, $a = 4$, $b = 7$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$= 10\\sqrt{7}$",
         "r": "Multiply the numbers outside the root.",
         "m": "A1"
        },
        {
         "k": "Square both forms: $25 \\times 28 = 700$ and $100 \\times 7 = 700$."
        }
       ],
       "ans": "$10\\sqrt{7}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$3\\sqrt{20x^5}$",
       "sol": [
        {
         "p": "Split the number and the letter into a square part and a part that is left over. An odd power leaves one $x$ inside."
        },
        {
         "w": "$3\\sqrt{4 \\times 5 \\times x^4 \\times x}$",
         "r": "Write $20 = 4 \\times 5$ and $x^5 = x^4 \\times x$.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$x^4 \\cdot x = x^5$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$= 3 \\times 2 \\times x^2\\sqrt{5x}$",
         "r": "Take the root of each square: $\\sqrt4 = 2$ and $\\sqrt{x^4} = x^2$.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 4x^4$, $b = 5x$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$= 6x^2\\sqrt{5x}$",
         "r": "Multiply the numbers outside the root.",
         "m": "A1"
        },
        {
         "k": "Square both forms: $9 \\times 20x^5 = 180x^5$ and $36x^4 \\times 5x = 180x^5$."
        }
       ],
       "ans": "$6x^2\\sqrt{5x}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b8-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Compare and explain",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Put $4\\sqrt{3}$, $\\; 7$ and $3\\sqrt{5}$ in order, from least to greatest, without a calculator.",
       "sol": [
        {
         "p": "Roots are hard to compare, so move each number completely under one root."
        },
        {
         "w": "$4\\sqrt{3} = \\sqrt{16 \\times 3} = \\sqrt{48}$",
         "r": "Square the $4$ to take it under the root.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$n = 2$, $a = 16$ and $b = 3$, read from right to left"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$7 = \\sqrt{49}$ and $3\\sqrt{5} = \\sqrt{45}$",
         "r": "Write the other two numbers in the same way.",
         "m": ""
        },
        {
         "w": "$\\sqrt{45} < \\sqrt{48} < \\sqrt{49}$, so $3\\sqrt{5} < 4\\sqrt{3} < 7$",
         "r": "Order the numbers under the roots.",
         "m": "A1"
        },
        {
         "k": "Estimates agree: $3\\sqrt5 \\approx 6.71$, $4\\sqrt3 \\approx 6.93$, then $7$."
        }
       ],
       "ans": "$3\\sqrt{5}$, $4\\sqrt{3}$, $7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The area of a square is $108$ cm$^2$. Find its perimeter in simplest radical form.\n\n[[geo auto 130 130 | poly 0,0 5,0 5,5 0,5 | name 2.5,2.5 108 cm²]]",
       "sol": [
        {
         "p": "The area of a square gives its side by a square root. The perimeter is four of those sides."
        },
        {
         "f": "[[geo auto 150 150 | poly 0,0 5,0 5,5 0,5 | name 2.5,2.5 108 cm² | side 5,0 0,0 √108 | side 5,5 5,0 √108]]",
         "c": "The side is the square root of the area."
        },
        {
         "w": "Side $= \\sqrt{108} = \\sqrt{36 \\times 3} = 6\\sqrt{3}$ cm",
         "r": "Take the square root of the area.",
         "m": "M1",
         "rules": [
          [
           "Square",
           "$P = 4s$ and $A = s^2$",
           "the area is $108$, so the side is $\\sqrt{108}$"
          ]
         ],
         "y": "A square has four equal sides, and its inside fills with $s$ rows of $s$ unit squares."
        },
        {
         "w": "Perimeter $= 4 \\times 6\\sqrt{3} = 24\\sqrt{3}$ cm",
         "r": "Add the four equal sides.",
         "m": "A1",
         "rules": [
          [
           "Square",
           "$P = 4s$ and $A = s^2$",
           "the side $s$ is $6\\sqrt3$"
          ]
         ],
         "y": "A square has four equal sides, and its inside fills with $s$ rows of $s$ unit squares."
        },
        {
         "k": "The side is about $10.39$ cm, and $10.39^2$ is close to $108$."
        }
       ],
       "ans": "$24\\sqrt{3}$ cm"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the smallest whole number $n > 1$ for which $\\sqrt{18n}$ is a whole number, and the next one.",
       "sol": [
        {
         "p": "First strip the square factor from $18n$, then ask what is still missing to complete a square."
        },
        {
         "w": "$18n = 9 \\times 2n$, so $\\sqrt{18n} = 3\\sqrt{2n}$",
         "r": "Take out the square factor $9$.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$n = 2$, $a = 9$ and $b$ is twice the unknown number"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$2n = 4$ gives $n = 2$, with $\\sqrt{36} = 6$",
         "r": "Make $2n$ a perfect square.",
         "m": "A1"
        },
        {
         "w": "$2n = 16$ gives $n = 8$, with $\\sqrt{144} = 12$",
         "r": "Use the next even square.",
         "m": "A1"
        },
        {
         "k": "No value from $3$ to $7$ works, since $54$, $72$, $90$, $108$ and $126$ are not squares."
        }
       ],
       "ans": "$n = 2$, then $n = 8$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 2,
   "title": "Operations with radicals",
   "skills": "Rationalizing denominators",
   "topic": "Radicals",
   "uses": [
    1
   ],
   "goal": "Add, multiply and divide radicals, and write a fraction with no root in the denominator.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b8-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which can be combined into one term?",
     "opts": [
      {
       "t": "$5\\sqrt{3} + 2\\sqrt{3}$",
       "fb": "The roots are the same, so add the numbers in front: $7\\sqrt3$.",
       "ok": true
      },
      {
       "t": "$5\\sqrt{3} + 2\\sqrt{5}$",
       "fb": "The roots are different and already simple.",
       "ok": false,
       "y": "Added roots of different numbers as if they were like terms."
      },
      {
       "t": "$5 + 2\\sqrt{3}$",
       "fb": "A whole number and a root are not like terms.",
       "ok": false,
       "y": "Added a plain number to a root term, although their parts differ."
      },
      {
       "t": "$\\sqrt{3} + \\sqrt{7}$",
       "fb": "This is not $\\sqrt{10}$.",
       "ok": false,
       "y": "Added the numbers under the two roots."
      }
     ],
     "sol": [
      {
       "p": "Terms can be joined only when the root part is exactly the same."
      },
      {
       "w": "$5\\sqrt{3} + 2\\sqrt{3} = (5 + 2)\\sqrt{3}$",
       "r": "Count the copies of $\\sqrt3$.",
       "rules": [
        [
         "Like radicals",
         "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
         "$p = 5$, $q = 2$ and $a = 3$"
        ]
       ],
       "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
      },
      {
       "w": "$7\\sqrt{3}$",
       "r": "Add the numbers in front."
      },
      {
       "k": "Using $\\sqrt3 \\approx 1.732$, five of them plus two of them make $8.66 + 3.464$, the same as seven."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p2-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What do you multiply by to rationalize the denominator of $\\dfrac{4}{\\sqrt{6}}$?",
     "opts": [
      {
       "t": "$\\dfrac{\\sqrt{6}}{\\sqrt{6}}$",
       "fb": "This equals $1$, and $\\sqrt6 \\times \\sqrt6 = 6$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{6}$",
       "fb": "Multiplying only the top changes the value.",
       "ok": false,
       "y": "Changed only the denominator or only the numerator, which gives a different number."
      },
      {
       "t": "$\\dfrac{6}{6}$",
       "fb": "The root would stay in the denominator.",
       "ok": false,
       "y": "Multiplied by $1$ in a form that leaves the root below."
      },
      {
       "t": "$\\dfrac{4}{4}$",
       "fb": "This does not remove the root.",
       "ok": false,
       "y": "Chose the fraction built from the numerator, which contains no root."
      }
     ],
     "sol": [
      {
       "p": "The root sits in the denominator, so multiply by a form of $1$ that turns it into a whole number there."
      },
      {
       "w": "$\\dfrac{4}{\\sqrt{6}} \\times \\dfrac{\\sqrt{6}}{\\sqrt{6}} = \\dfrac{4\\sqrt{6}}{6}$",
       "r": "Multiply the top and the bottom by the root below.",
       "rules": [
        [
         "Rationalizing a denominator",
         "$\\dfrac{a}{\\sqrt{b}} \\times \\dfrac{\\sqrt{b}}{\\sqrt{b}} = \\dfrac{a\\sqrt{b}}{b}$",
         "$a = 4$ and $b = 6$"
        ]
       ],
       "y": "The new factor equals $1$, so the value stays, and $\\sqrt{b} \\times \\sqrt{b} = b$ clears the root from the bottom."
      },
      {
       "w": "$\\dfrac{2\\sqrt{6}}{3}$",
       "r": "Divide $4$ and $6$ by $2$."
      },
      {
       "k": "Before and after, the value is about $1.633$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $\\sqrt{8} + \\sqrt{2} = \\sqrt{10}$. What is the correct value?",
     "opts": [
      {
       "t": "$5\\sqrt{2}$",
       "fb": "$\\sqrt8$ is $2\\sqrt2$, not $4\\sqrt2$.",
       "ok": false,
       "y": "Simplified $\\sqrt8$ with the wrong number in front."
      },
      {
       "t": "$\\sqrt{10}$",
       "fb": "Roots do not add in this way.",
       "ok": false,
       "y": "Added the numbers under two different roots."
      },
      {
       "t": "$3\\sqrt{2}$",
       "fb": "$\\sqrt8 = 2\\sqrt2$, and $2\\sqrt2 + \\sqrt2 = 3\\sqrt2$.",
       "ok": true
      },
      {
       "t": "$4$",
       "fb": "This is $\\sqrt8 \\times \\sqrt2$.",
       "ok": false,
       "y": "Multiplied the two roots instead of adding them."
      }
     ],
     "sol": [
      {
       "p": "The roots look different, but one of them may hide the other. Simplify before adding."
      },
      {
       "w": "$\\sqrt{8} = \\sqrt{4 \\times 2} = 2\\sqrt{2}$",
       "r": "Take the square factor out of $8$.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$n = 2$, $a = 4$ and $b = 2$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$2\\sqrt{2} + \\sqrt{2} = 3\\sqrt{2}$",
       "r": "Combine the two terms.",
       "rules": [
        [
         "Like radicals",
         "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
         "$p = 2$, $q = 1$ and $a = 2$"
        ]
       ],
       "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
      },
      {
       "k": "Decimals give $2.828 + 1.414 = 4.243$, while $\\sqrt{10}$ is only $3.16$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Add, subtract, multiply",
     "stem": "Simplify.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\sqrt{27} + 4\\sqrt{3}$",
       "sol": [
        {
         "p": "$\\sqrt{27}$ can be simplified, and it then matches $\\sqrt3$."
        },
        {
         "w": "$\\sqrt{9 \\times 3} + 4\\sqrt{3} = 3\\sqrt{3} + 4\\sqrt{3}$",
         "r": "Simplify the first root.",
         "m": "M1"
        },
        {
         "w": "$7\\sqrt{3}$",
         "r": "Combine the two terms.",
         "m": "A1",
         "rules": [
          [
           "Like radicals",
           "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
           "$p = 3$, $q = 4$ and $a = 3$"
          ]
         ],
         "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
        },
        {
         "k": "Numerically $5.196 + 6.928 = 12.124$, which is $7 \\times 1.732$."
        }
       ],
       "ans": "$7\\sqrt{3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\sqrt{6} \\times \\sqrt{10}$",
       "sol": [
        {
         "p": "For a product of roots, put everything under one root and then look for a square."
        },
        {
         "w": "$\\sqrt{60} = \\sqrt{4 \\times 15}$",
         "r": "Multiply under one root, then find a square factor.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$n = 2$, $a = 6$ and $b = 10$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$2\\sqrt{15}$",
         "r": "Take the root of $4$.",
         "m": "A1"
        },
        {
         "k": "Squaring gives $4 \\times 15 = 60$, the same as $6 \\times 10$."
        }
       ],
       "ans": "$2\\sqrt{15}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "b8-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Rationalize and expand",
     "stem": "Simplify.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\dfrac{10}{\\sqrt{5}}$",
       "sol": [
        {
         "p": "A root below the line is removed by multiplying by it on top and bottom."
        },
        {
         "w": "$\\dfrac{10}{\\sqrt{5}} \\times \\dfrac{\\sqrt{5}}{\\sqrt{5}} = \\dfrac{10\\sqrt{5}}{5}$",
         "r": "Multiply the top and the bottom by $\\sqrt5$.",
         "m": "M1",
         "rules": [
          [
           "Rationalizing a denominator",
           "$\\dfrac{a}{\\sqrt{b}} \\times \\dfrac{\\sqrt{b}}{\\sqrt{b}} = \\dfrac{a\\sqrt{b}}{b}$",
           "$a = 10$ and $b = 5$"
          ]
         ],
         "y": "The new factor equals $1$, so the value stays, and $\\sqrt{b} \\times \\sqrt{b} = b$ clears the root from the bottom."
        },
        {
         "w": "$2\\sqrt{5}$",
         "r": "Divide $10$ by $5$.",
         "m": "A1"
        },
        {
         "k": "Multiplying back, $2\\sqrt5 \\times \\sqrt5 = 10$, the original numerator."
        }
       ],
       "ans": "$2\\sqrt{5}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\sqrt{\\dfrac{9}{8}}$",
       "sol": [
        {
         "p": "Split the root over the fraction, then clear the root that is left below."
        },
        {
         "w": "$\\dfrac{\\sqrt{9}}{\\sqrt{8}} = \\dfrac{3}{2\\sqrt{2}}$",
         "r": "Take the root of each part and simplify.",
         "m": "M1",
         "rules": [
          [
           "Quotient of roots",
           "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
           "$n = 2$, $a = 9$ and $b = 8$"
          ]
         ],
         "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
        },
        {
         "w": "$\\dfrac{3}{2\\sqrt{2}} \\times \\dfrac{\\sqrt{2}}{\\sqrt{2}}$",
         "r": "Multiply by $\\tfrac{\\sqrt2}{\\sqrt2}$.",
         "m": "M1",
         "rules": [
          [
           "Rationalizing a denominator",
           "$\\dfrac{a}{\\sqrt{b}} \\times \\dfrac{\\sqrt{b}}{\\sqrt{b}} = \\dfrac{a\\sqrt{b}}{b}$",
           "$a = \\tfrac32$ and $b = 2$"
          ]
         ],
         "y": "The new factor equals $1$, so the value stays, and $\\sqrt{b} \\times \\sqrt{b} = b$ clears the root from the bottom."
        },
        {
         "w": "$\\dfrac{3\\sqrt{2}}{4}$",
         "r": "Use $2\\sqrt2 \\times \\sqrt2 = 4$ on the bottom.",
         "m": "A1"
        },
        {
         "k": "Running it backward, the square of $\\tfrac{3\\sqrt2}{4}$ is $\\tfrac{18}{16} = \\tfrac98$."
        }
       ],
       "ans": "$\\dfrac{3\\sqrt{2}}{4}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$\\sqrt{2}\\left(5 - \\sqrt{8}\\right)$",
       "sol": [
        {
         "p": "Multiply the outer root into both terms, then see whether either product simplifies."
        },
        {
         "w": "$5\\sqrt{2} - \\sqrt{16}$",
         "r": "Multiply both terms by $\\sqrt2$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "with $\\sqrt2$ outside"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$5\\sqrt{2} - 4$",
         "r": "Take the root of $16$.",
         "m": "A1"
        },
        {
         "k": "Estimated, $1.414 \\times (5 - 2.828) = 3.07$, and $7.07 - 4 = 3.07$."
        }
       ],
       "ans": "$5\\sqrt{2} - 4$"
      }
     ],
     "marks": 7
    },
    {
     "id": "b8-p2-f4",
     "type": "frq",
     "level": "On-level",
     "title": "Simplify both, then combine",
     "stem": "Simplify.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$\\sqrt{75} - \\sqrt{12}$",
       "sol": [
        {
         "p": "The numbers under the roots are different, so the terms cannot be combined yet. Simplify each root and look again."
        },
        {
         "w": "$\\sqrt{75} = \\sqrt{25 \\times 3} = 5\\sqrt{3}$",
         "r": "Take the square factor $25$ out of $75$.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 25$, $b = 3$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$\\sqrt{12} = \\sqrt{4 \\times 3} = 2\\sqrt{3}$",
         "r": "Take the square factor $4$ out of $12$.",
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
         "w": "$5\\sqrt{3} - 2\\sqrt{3} = 3\\sqrt{3}$",
         "r": "The roots now match, so subtract.",
         "m": "A1",
         "rules": [
          [
           "Like radicals",
           "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
           "$p = 5$, $q = -2$"
          ]
         ],
         "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
        },
        {
         "k": "With decimals, $8.660 - 3.464 = 5.196$, and $3\\sqrt3 \\approx 5.196$."
        }
       ],
       "ans": "$3\\sqrt{3}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$2\\sqrt{45} - 3\\sqrt{80}$",
       "sol": [
        {
         "p": "Both roots hide a $\\sqrt5$. Simplify each one, and keep the numbers in front."
        },
        {
         "w": "$2\\sqrt{9 \\times 5} = 2 \\times 3\\sqrt{5} = 6\\sqrt{5}$",
         "r": "Take $9$ out of $45$, then multiply by $2$.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 9$, $b = 5$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$3\\sqrt{16 \\times 5} = 3 \\times 4\\sqrt{5} = 12\\sqrt{5}$",
         "r": "Take $16$ out of $80$, then multiply by $3$.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 16$, $b = 5$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$6\\sqrt{5} - 12\\sqrt{5} = -6\\sqrt{5}$",
         "r": "Subtract the numbers in front of $\\sqrt5$.",
         "m": "A1",
         "rules": [
          [
           "Like radicals",
           "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
           "$p = 6$, $q = -12$"
          ]
         ],
         "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
        },
        {
         "k": "With decimals, $13.416 - 26.833 = -13.416$, and $-6\\sqrt5 \\approx -13.416$."
        }
       ],
       "ans": "$-6\\sqrt{5}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "b8-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two-term brackets",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Expand and simplify $(3 + \\sqrt{7})(3 - \\sqrt{7})$.",
       "sol": [
        {
         "p": "The two brackets differ only in the sign, so the root terms will cancel."
        },
        {
         "w": "$3^2 - (\\sqrt{7})^2$",
         "r": "Square the two terms and subtract.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 3$ and $b = \\sqrt7$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$9 - 7 = 2$",
         "r": "Work out each square.",
         "m": "A1"
        },
        {
         "k": "Expanding term by term gives $9 - 3\\sqrt7 + 3\\sqrt7 - 7$, which is $2$."
        }
       ],
       "ans": "$2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Use part (a) to rationalize the denominator of $\\dfrac{4}{3 + \\sqrt{7}}$.",
       "sol": [
        {
         "p": "Part (a) showed that $(3 + \\sqrt7)(3 - \\sqrt7)$ is a whole number, so multiply by the partner bracket."
        },
        {
         "w": "$\\dfrac{4}{3 + \\sqrt{7}} \\times \\dfrac{3 - \\sqrt{7}}{3 - \\sqrt{7}}$",
         "r": "Multiply the top and the bottom by $3 - \\sqrt7$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{4(3 - \\sqrt{7})}{2}$",
         "r": "Put the value $2$ from part (a) in the denominator.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 3$ and $b = \\sqrt7$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$2(3 - \\sqrt{7}) = 6 - 2\\sqrt{7}$",
         "r": "Divide by $2$, then expand.",
         "m": "A1"
        },
        {
         "k": "Both the fraction and $6 - 2\\sqrt7$ are about $0.708$."
        }
       ],
       "ans": "$6 - 2\\sqrt{7}$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "A rectangle has sides $(\\sqrt{12} + 1)$ cm and $(\\sqrt{12} - 1)$ cm. Find its area and its perimeter.\n\n[[geo auto 220 120 | poly 0,0 8,0 8,4.6 0,4.6 | side 8,0 0,0 √12 + 1 | side 8,4.6 8,0 √12 − 1]]",
       "sol": [
        {
         "p": "The sides are partner brackets, so the area simplifies neatly. The perimeter is two of each side."
        },
        {
         "w": "Area $= (\\sqrt{12} + 1)(\\sqrt{12} - 1) = 12 - 1 = 11$ cm$^2$",
         "r": "Multiply the two sides.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = \\sqrt{12}$ and $b = 1$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "Perimeter $= 2(\\sqrt{12} + 1) + 2(\\sqrt{12} - 1) = 4\\sqrt{12}$",
         "r": "Add two of each side, so $+2$ and $-2$ cancel.",
         "m": "M1",
         "rules": [
          [
           "Perimeter of a rectangle",
           "$P = 2(l + w)$",
           "$l = \\sqrt{12} + 1$ and $w = \\sqrt{12} - 1$"
          ]
         ],
         "y": "Going once round the rectangle passes two lengths and two widths."
        },
        {
         "w": "$4\\sqrt{12} = 4 \\times 2\\sqrt{3} = 8\\sqrt{3}$ cm",
         "r": "Simplify the root.",
         "m": "A1"
        },
        {
         "k": "The sides are about $4.46$ and $2.46$. Their product is near $11$ and twice their sum is near $13.9$."
        }
       ],
       "ans": "Area $11$ cm$^2$, perimeter $8\\sqrt{3}$ cm"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Solving by graphing",
   "skills": "8.01, 8.02, 8.08",
   "topic": "Quadratic graphs",
   "uses": [
    "b3.3"
   ],
   "goal": "Find the zeros and the vertex from a graph, by eye or with a calculator.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b8-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What are the $x$-intercepts of $y = f(x)$ also called?",
     "opts": [
      {
       "t": "The vertex of $f$",
       "fb": "The vertex is the highest or lowest point.",
       "ok": false,
       "y": "Named the turning point, which is not where the graph crosses the axis."
      },
      {
       "t": "The maximum values of $f$",
       "fb": "These are $y$-values.",
       "ok": false,
       "y": "Confused inputs with output values."
      },
      {
       "t": "The zeros of $f$, or the solutions of $f(x) = 0$",
       "fb": "At an $x$-intercept the output is $0$.",
       "ok": true
      },
      {
       "t": "The axis of symmetry",
       "fb": "This is the vertical line through the vertex.",
       "ok": false,
       "y": "Named a line that runs through the middle of the graph."
      }
     ],
     "sol": [
      {
       "p": "Ask what is true about every point on the $x$-axis, and put that into $y = f(x)$."
      },
      {
       "f": "[[plot -4 6 -6 7 | fn x^2-2x-3 | pt -1,0 sw zero | pt 3,0 se zero]]",
       "c": "An example. The zeros are where the graph crosses the x-axis."
      },
      {
       "w": "On the $x$-axis, $y = 0$, so $f(x) = 0$ there",
       "r": "Write what a point on the axis means.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         ""
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "Zeros, roots, or solutions of $f(x) = 0$",
       "r": "Collect the usual names for these $x$-values."
      },
      {
       "k": "In the example graph, $x^2 - 2x - 3$ is $0$ at $-1$ and at $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p3-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A parabola opens upward and its vertex is $(3, 5)$. How many solutions does $f(x) = 0$ have?",
     "hint": "sketch",
     "opts": [
      {
       "t": "Two",
       "fb": "The graph would have to go below the $x$-axis.",
       "ok": false,
       "y": "Pictured a parabola that opens downward."
      },
      {
       "t": "None",
       "fb": "The lowest point is above the $x$-axis.",
       "ok": true
      },
      {
       "t": "One",
       "fb": "The vertex would have to be on the $x$-axis.",
       "ok": false,
       "y": "Counted a graph that only touches the axis, which would need the vertex at height $0$."
      },
      {
       "t": "Five",
       "fb": "$5$ is the least value of $f$.",
       "ok": false,
       "y": "Read the least value as the number of solutions."
      }
     ],
     "sol": [
      {
       "p": "Picture where the lowest point is compared with the $x$-axis."
      },
      {
       "f": "[[plot -1 7 -2 11 | fn (x-3)^2+5 | pt 3,5 s (3, 5)]]",
       "c": "The whole graph is above the x-axis."
      },
      {
       "w": "The least value of $f$ is $5$",
       "r": "Read the height of the vertex, since it opens upward.",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "it opens upward, so $(3, 5)$ is the lowest point"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$f(x)$ is never $0$, so there are no solutions",
       "r": "Compare $5$ with $0$.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "a solution would need a point at height $0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "k": "An example, $(x - 3)^2 + 5 = 0$, needs a square equal to $-5$, which cannot happen."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p3-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which G-Solv command finds the $x$-intercepts of a graph on the calculator?",
     "opts": [
      {
       "t": "ROOT",
       "fb": "A root is an input that gives $y = 0$.",
       "ok": true
      },
      {
       "t": "MAX",
       "fb": "This finds the highest point.",
       "ok": false,
       "y": "Confused the intercepts with the turning point."
      },
      {
       "t": "ISCT",
       "fb": "This finds where two graphs cross.",
       "ok": false,
       "y": "Used the command for two graphs on one."
      },
      {
       "t": "Y-CAL",
       "fb": "This finds $y$ for a chosen $x$.",
       "ok": false,
       "y": "Chose the command that goes from $x$ to $y$."
      }
     ],
     "sol": [
      {
       "p": "An intercept on the $x$-axis is where the function equals zero."
      },
      {
       "f": "[[plot -3 6 -6 6 | grid | fn (x+1)*(x-4)*0.7 | pt -1,0 ne ROOT | pt 4,0 nw ROOT]]",
       "c": "ROOT finds the points where a graph crosses the $x$-axis."
      },
      {
       "w": "Use ROOT",
       "r": "It finds the inputs with output zero.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "ROOT looks for $f(x) = 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "k": "For $y = x - 3$ the command reports $x = 3$, its only intercept."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Key features",
     "stem": "The graph shows $y = f(x)$.\n\n[[plot -8 8 -6 6 | grid | 1,-2,-3]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the $x$-intercepts, the $y$-intercept and the vertex.",
       "sol": [
        {
         "p": "Each feature is a special point on the graph, so read where it crosses the axes and where it turns."
        },
        {
         "w": "$(-1, 0)$ and $(3, 0)$",
         "r": "Read where the graph meets the $x$-axis.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $x$-axis $y = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$(0, -3)$",
         "r": "Read where the graph meets the $y$-axis.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $y$-axis $x = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$(1, -4)$",
         "r": "Read the lowest point.",
         "m": "A1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens upward"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | 1,-2,-3 | pt -1,0 sw (−1, 0) | pt 3,0 se (3, 0) | pt 0,-3 w (0, −3) | pt 1,-4 s (1, −4)]]",
         "c": ""
        },
        {
         "k": "The axis halfway between $-1$ and $3$ is $x = 1$, which passes through $(1, -4)$."
        }
       ],
       "ans": "$(-1, 0)$, $(3, 0)$; $(0, -3)$; $(1, -4)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the solutions of $f(x) = 0$ and the minimum value of $f$.",
       "sol": [
        {
         "p": "Solutions of $f(x) = 0$ come from the $x$-axis, and the least value comes from the lowest point."
        },
        {
         "w": "$x = -1$ and $x = 3$",
         "r": "Use the $x$-coordinates of the crossing points.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           ""
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "Minimum value $-4$",
         "r": "Use the $y$-coordinate of the vertex.",
         "m": "A1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "the graph opens upward"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "k": "No grid point of the curve lies below $-4$, and the curve is at $-3$ on both sides of the vertex."
        }
       ],
       "ans": "$x = -1$, $x = 3$; minimum $-4$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b8-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Other heights",
     "stem": "The graph shows $y = g(x)$.\n\n[[plot -8 8 -6 6 | grid | -1,-4,1]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the vertex and say if it is a maximum or a minimum.",
       "sol": [
        {
         "p": "The graph turns at its top, so the turning point is a greatest value."
        },
        {
         "w": "$(-2, 5)$",
         "r": "Read the highest point.",
         "m": "A1"
        },
        {
         "w": "Maximum",
         "r": "Look at which way the parabola opens.",
         "m": "A1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens downward"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "k": "At $x = -3$ and $x = -1$ the height is $4$, lower than $5$ on both sides."
        }
       ],
       "ans": "$(-2, 5)$, a maximum"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $g(x) = 4$ from the graph.",
       "sol": [
        {
         "p": "The number $4$ is an output, so look along the horizontal line at that height."
        },
        {
         "w": "Draw the line $y = 4$",
         "r": "Mark height $4$ on the graph.",
         "m": "M1"
        },
        {
         "w": "$x = -3$ and $x = -1$",
         "r": "Read where the line meets the graph, at $(-3, 4)$ and $(-1, 4)$.",
         "m": "A1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$g(x) = 4$ where the parabola meets the line $y = 4$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | -1,-4,1 | ha 4 | pt -3,4 nw (−3, 4) | pt -1,4 ne (−1, 4)]]",
         "c": ""
        },
        {
         "k": "The two points are the same distance from the axis $x = -2$, as they should be."
        }
       ],
       "ans": "$x = -3$ and $x = -1$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The rule is $g(x) = -x^2 - 4x + 1$. Use a calculator to solve $g(x) = 0$ to $2$ decimal places.",
       "sol": [
        {
         "p": "The crossings are not on grid lines, so use technology or solve exactly, then round."
        },
        {
         "h": "Method 1: Graphing calculator"
        },
        {
         "w": "$y = -x^2 - 4x + 1$",
         "r": "Enter the function and draw the graph.",
         "m": "M1"
        },
        {
         "w": "$x = -4.24$ $(-4.2360\\ldots)$ and $x = 0.24$ $(0.23606\\ldots)$",
         "r": "Use G-Solv, then ROOT, for each intercept.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "the roots are the $x$-intercepts"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "h": "Method 2: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{-(-4) \\pm \\sqrt{(-4)^2 - 4(-1)(1)}}{2(-1)} = \\dfrac{4 \\pm \\sqrt{20}}{-2}$",
         "r": "Substitute into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = -1$, $b = -4$ and $c = 1$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = -4.24$ and $x = 0.24$",
         "r": "Evaluate both values.",
         "m": "A1"
        },
        {
         "k": "The two roots average to $-2$, the axis of symmetry seen on the graph."
        }
       ],
       "ans": "$x = -4.24$ and $x = 0.24$"
      }
     ],
     "marks": 6
    },
    {
     "id": "b8-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A thrown ball",
     "stem": "The height of a ball in meters after $t$ seconds is $h(t) = -4.9t^2 + 14t + 1.5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the maximum height of the ball and when it occurs.",
       "sol": [
        {
         "p": "The highest point of the graph gives both numbers at once."
        },
        {
         "w": "Graph $h$ with $t$ from $0$ to $4$ and use G-Solv, MAX",
         "r": "Choose a window that shows the peak.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "$a < 0$, so the vertex is a maximum"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "$11.5$ m at $t = 1.43$ s",
         "r": "Read the point.",
         "m": "A1"
        },
        {
         "k": "The formula gives $t = \\tfrac{14}{9.8}$, the same time."
        }
       ],
       "ans": "$11.5$ m after $1.43$ s"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "When does the ball hit the ground? Round to two decimal places.",
       "sol": [
        {
         "p": "The ground is height zero, and only a positive time makes sense."
        },
        {
         "w": "Use G-Solv, ROOT: $t = -0.104$ or $t = 2.96$ $(2.96059\\ldots)$",
         "r": "Find where the height is $0$.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$h(t) = 0$ at ground level"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$t = 2.96$ s; reject the negative time",
         "r": "The ball is thrown at $t = 0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -0.5 3.5 -2 14 | fn -4.9x^2+14x+1.5 ; 0 2.96 | pt 1.4286,11.5 n (1.43, 11.5) | pt 2.96,0 ne 2.96 | xl t (s) | yl h (m) | step 1 2]]",
         "c": ""
        },
        {
         "k": "Putting $t = 2.96$ into the formula gives a height near $0$."
        }
       ],
       "ans": "$2.96$ s"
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
   "title": "Solving with square roots",
   "skills": "8.04, 8.05",
   "topic": "Solving quadratic equations",
   "uses": [
    1
   ],
   "goal": "Isolate the square, take both square roots, and round when you are asked to.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b8-p4-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $x^2 = 49$ and writes $x = 7$. What is missing?",
     "opts": [
      {
       "t": "Nothing is missing",
       "fb": "$\\sqrt{49} = 7$, but the equation has two solutions.",
       "ok": false,
       "y": "Found the positive root only and did not think of negative numbers."
      },
      {
       "t": "$x = 0$",
       "fb": "$0^2 = 0$, not $49$.",
       "ok": false,
       "y": "Included a number that does not square to $49$."
      },
      {
       "t": "$x = -7$",
       "fb": "$(-7)^2 = 49$ too.",
       "ok": true
      },
      {
       "t": "$x = 24.5$",
       "fb": "A square root is not half.",
       "ok": false,
       "y": "Read the square root as halving $49$."
      }
     ],
     "sol": [
      {
       "p": "Ask how many numbers have the square $49$, keeping negatives in mind."
      },
      {
       "f": "[[plot -10 10 -10 65 | fn x^2 | dash 0,49 | pt -7,49 ne (−7, 49) | pt 7,49 nw (7, 49)]]",
       "c": ""
      },
      {
       "w": "$x = \\pm\\sqrt{49}$",
       "r": "Take both square roots.",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$a = 49$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$x = 7$ or $x = -7$",
       "r": "Write both."
      },
      {
       "k": "Putting $-7$ back gives $(-7) \\times (-7) = 49$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the first step to solve $3(x - 2)^2 = 48$?",
     "opts": [
      {
       "t": "Expand the bracket",
       "fb": "This works, but it is longer.",
       "ok": false,
       "y": "Chose a long route when the bracket can stay together."
      },
      {
       "t": "Add $2$ to both sides",
       "fb": "The $2$ is inside the square.",
       "ok": false,
       "y": "Moved a number that is locked inside the bracket."
      },
      {
       "t": "Take the square root of both sides",
       "fb": "The $3$ would then become $\\sqrt3$, which is harder.",
       "ok": false,
       "y": "Took the root while the $3$ was still attached, which gives awkward roots."
      },
      {
       "t": "Divide both sides by $3$",
       "fb": "This leaves the square alone: $(x - 2)^2 = 16$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The equation has one squared bracket, so try to get that bracket alone."
      },
      {
       "w": "$(x - 2)^2 = 16$",
       "r": "Divide both sides by $3$."
      },
      {
       "w": "$x - 2 = \\pm 4$",
       "r": "Take both square roots.",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "the squared quantity is $x - 2$ and $a = 16$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −4 | seg 1,-0.15 1,0.15 | name 1,-0.65 −3 | seg 2,-0.15 2,0.15 | name 2,-0.65 −2 | seg 3,-0.15 3,0.15 | name 3,-0.65 −1 | seg 4,-0.15 4,0.15 | name 4,-0.65 0 | seg 5,-0.15 5,0.15 | name 5,-0.65 1 | seg 6,-0.15 6,0.15 | name 6,-0.65 2 | seg 7,-0.15 7,0.15 | name 7,-0.65 3 | seg 8,-0.15 8,0.15 | name 8,-0.65 4 | seg 9,-0.15 9,0.15 | name 9,-0.65 5 | seg 10,-0.15 10,0.15 | name 10,-0.65 6 | seg 11,-0.15 11,0.15 | name 11,-0.65 7 | seg 12,-0.15 12,0.15 | name 12,-0.65 8 | arr 6,0.75 10,0.75 | name 8,1.25 4 | dot 6,0 | dot 10,0 | dot 2,0 | arr 6,0.75 2,0.75 | name 4,1.25 4]]",
       "c": "$x$ is $4$ away from $2$, on either side."
      },
      {
       "w": "$x = 6$ or $x = -2$",
       "r": "Add $2$ in each case."
      },
      {
       "k": "Both values give $3 \\times 16 = 48$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How many real solutions does $x^2 + 10 = 3$ have?",
     "opts": [
      {
       "t": "Two",
       "fb": "This needs $x^2$ to equal a positive number.",
       "ok": false,
       "y": "Expected a positive number after moving the $10$."
      },
      {
       "t": "Two, $x = \\pm\\sqrt{7}$",
       "fb": "$(\\sqrt7)^2 + 10 = 17$, not $3$.",
       "ok": false,
       "y": "Put the root of $7$ back, forgetting that the sign of $-7$ was negative."
      },
      {
       "t": "None",
       "fb": "$x^2 = -7$, and a square is never negative.",
       "ok": true
      },
      {
       "t": "One",
       "fb": "This happens when $x^2 = 0$.",
       "ok": false,
       "y": "Thought of $x^2 = 0$, but the right side is not zero here."
      }
     ],
     "sol": [
      {
       "p": "Isolate $x^2$ first and look at the sign of what is left."
      },
      {
       "f": "[[plot -5 5 -1 30 | fn x^2+10 | dash 0,3]]",
       "c": "The graph of y = x² + 10 never reaches y = 3."
      },
      {
       "w": "$x^2 = 3 - 10 = -7$",
       "r": "Subtract $10$ from both sides."
      },
      {
       "w": "No real solution",
       "r": "Compare $-7$ with what a square can be.",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$u = x$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "k": "The least value of $x^2 + 10$ is $10$, so it can never equal $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Isolate and root",
     "stem": "Solve each equation. Give exact answers.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$x^2 - 121 = 0$",
       "sol": [
        {
         "p": "There is no single $x$ term, so get $x^2$ alone and take roots."
        },
        {
         "w": "$x^2 = 121$",
         "r": "Add $121$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm 11$",
         "r": "Take both square roots.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 121$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "f": "[[plot -14 14 -140 40 | fn x^2-121 | pt -11,0 ne (−11, 0) | pt 11,0 nw (11, 0)]]",
         "c": ""
        },
        {
         "k": "Factored, the left side is $(x - 11)(x + 11)$, which is $0$ at the two values."
        }
       ],
       "ans": "$x = 11$ or $x = -11$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$4x^2 - 5 = 67$",
       "sol": [
        {
         "p": "Undo the $-5$, then the $4$, so that $x^2$ stands alone before the roots."
        },
        {
         "w": "$4x^2 = 72$, so $x^2 = 18$",
         "r": "Add $5$, then divide by $4$.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm\\sqrt{18}$",
         "r": "Take both square roots.",
         "m": "M1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 18$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$x = \\pm 3\\sqrt{2}$",
         "r": "Simplify with $18 = 9 \\times 2$.",
         "m": "A1"
        },
        {
         "k": "Since $x^2 = 18$, the left side is $72 - 5 = 67$."
        }
       ],
       "ans": "$x = \\pm 3\\sqrt{2}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b8-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Brackets",
     "stem": "Solve each equation. If there is no real solution, say so.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$(x + 5)^2 = 12$. Give exact answers.",
       "sol": [
        {
         "p": "The square is already alone, so take both roots of $12$ and only then move the $5$."
        },
        {
         "w": "$x + 5 = \\pm\\sqrt{12}$",
         "r": "Take both square roots.",
         "m": "M1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "the squared quantity is $x + 5$ and $a = 12$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$x + 5 = \\pm 2\\sqrt{3}$",
         "r": "Simplify with $12 = 4 \\times 3$.",
         "m": "A1"
        },
        {
         "w": "$x = -5 \\pm 2\\sqrt{3}$",
         "r": "Subtract $5$ from both sides.",
         "m": "A1"
        },
        {
         "k": "Adding $5$ back and squaring gives $(\\pm 2\\sqrt3)^2 = 12$."
        }
       ],
       "ans": "$x = -5 \\pm 2\\sqrt{3}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$2(3x - 1)^2 - 7 = 43$",
       "sol": [
        {
         "p": "Peel off the $-7$ and the $2$ to leave the squared bracket alone."
        },
        {
         "w": "$2(3x - 1)^2 = 50$, so $(3x - 1)^2 = 25$",
         "r": "Add $7$, then divide by $2$.",
         "m": "M1"
        },
        {
         "w": "$3x - 1 = 5$ or $3x - 1 = -5$",
         "r": "Take both square roots.",
         "m": "M1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "the squared quantity is $3x - 1$ and $a = 25$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$x = 2$ or $x = -\\dfrac{4}{3}$",
         "r": "Add $1$, then divide by $3$.",
         "m": "A1"
        },
        {
         "k": "At $x = 2$: $2 \\times 25 - 7 = 43$. At $x = -\\tfrac43$ the bracket is $-5$, so the same result follows."
        }
       ],
       "ans": "$x = 2$ or $x = -\\dfrac{4}{3}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$(x - 4)^2 + 9 = 0$",
       "sol": [
        {
         "p": "Move the $9$ first and check the sign of what the square must equal."
        },
        {
         "w": "$(x - 4)^2 = -9$",
         "r": "Subtract $9$ from both sides.",
         "m": "M1"
        },
        {
         "w": "No real solution",
         "r": "Ask which real number could square to $-9$.",
         "m": "R1",
         "rules": [
          [
           "A square is never negative",
           "$u^2 \\ge 0$ for every real number $u$",
           "$u = x - 4$"
          ]
         ],
         "y": "A positive times a positive is positive, and so is a negative times a negative."
        },
        {
         "f": "[[plot 0 8 -1 20 | fn (x-4)^2+9 | pt 4,9 s (4, 9)]]",
         "c": "The graph of y = (x − 4)² + 9 never meets the x-axis."
        },
        {
         "k": "The smallest possible value of the left side is $9$, not $0$."
        }
       ],
       "ans": "No real solution"
      }
     ],
     "marks": 8
    },
    {
     "id": "b8-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Falling and growing",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "A stone falls from a bridge. Its height after $t$ seconds is $h = 45 - 4.9t^2$ meters. When does it reach the water, at $h = 0$? Give your answer to $2$ decimal places.",
       "sol": [
        {
         "p": "Reaching the water means height $0$. Only the squared term has the time in it."
        },
        {
         "h": "Method 1: Square roots"
        },
        {
         "w": "$4.9t^2 = 45$, so $t^2 = \\dfrac{45}{4.9}$",
         "r": "Set $h = 0$ and isolate the square.",
         "m": "M1"
        },
        {
         "w": "$t = \\pm\\sqrt{\\dfrac{45}{4.9}} = \\pm 3.03$ $(3.0304\\ldots)$",
         "r": "Take both square roots.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = \\tfrac{45}{4.9}$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$t = 3.03$ s",
         "r": "Reject the negative value, because time is positive.",
         "m": "R1"
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$y = 45 - 4.9x^2$",
         "r": "Graph the height.",
         "m": "M1"
        },
        {
         "w": "$x = 3.03$ $(3.0304\\ldots)$",
         "r": "Use G-Solv, then ROOT, and move to the positive root.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "the roots are where the height is $0$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$t = 3.03$ s",
         "r": "Ignore the negative root, as time is positive.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 4 0 50 | fn 45-4.9x^2 ; 0 3.0305 | pt 0,45 ne (0, 45) | pt 3.03,0 ne (3.03, 0) | xl time (s) | yl height (m)]]",
         "c": ""
        },
        {
         "k": "After $3$ s the stone is at $45 - 44.1 = 0.9$ m, so it lands just after."
        }
       ],
       "ans": "$3.03$ seconds"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "A square garden is made $3$ m longer on every side. The new garden has an area of $200$ m$^2$. Find the side of the first garden, exactly and to $3$ significant figures.\n\n[[geo auto 180 180 | poly 0,0 9,0 9,9 0,9 | part 0,3 6,3 6,9 0,9 | name 3,6 s by s | side 6,9 9,9 3 m | side 0,0 0,3 3 m]]",
       "sol": [
        {
         "p": "The new side is $3$ m more than the first side, and squaring it gives the area."
        },
        {
         "w": "$(s + 3)^2 = 200$",
         "r": "Use $s$, the side of the first garden in meters, from the diagram. The new side is $s + 3$.",
         "m": "M1",
         "rules": [
          [
           "Square",
           "$P = 4s$ and $A = s^2$",
           "the new side $s + 3$ has area $200$"
          ]
         ],
         "y": "A square has four equal sides, and its inside fills with $s$ rows of $s$ unit squares."
        },
        {
         "w": "$s + 3 = \\pm\\sqrt{200} = \\pm 10\\sqrt{2}$",
         "r": "Take both square roots, using $200 = 100 \\times 2$.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 200$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$s = 10\\sqrt{2} - 3$",
         "r": "Subtract $3$, and reject the negative value.",
         "m": "A1"
        },
        {
         "w": "$s = 11.1$ $(11.142\\ldots)$ m",
         "r": "Evaluate and round.",
         "m": "A1"
        },
        {
         "k": "Adding the $3$ m gives about $14.14$ m, and $14.14^2 \\approx 200$."
        }
       ],
       "ans": "$10\\sqrt{2} - 3 \\approx 11.1$ m"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Completing the square",
   "skills": "Completing the square",
   "topic": "Solving quadratic equations",
   "uses": [
    4,
    "b7.8"
   ],
   "goal": "Make a perfect square on one side, then take square roots.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b8-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which number makes $x^2 + 14x + \\square$ a perfect square?",
     "opts": [
      {
       "t": "$28$",
       "fb": "Halve and square. Do not double.",
       "ok": false,
       "y": "Doubled $14$ instead of halving and squaring."
      },
      {
       "t": "$196$",
       "fb": "Halve $14$ before you square it.",
       "ok": false,
       "y": "Squared $14$ without halving it first."
      },
      {
       "t": "$49$",
       "fb": "Half of $14$ is $7$, and $7^2 = 49$.",
       "ok": true
      },
      {
       "t": "$7$",
       "fb": "Square the half as well.",
       "ok": false,
       "y": "Used half of $14$ but did not square it."
      }
     ],
     "sol": [
      {
       "p": "A square trinomial splits its $x$ term into two equal strips. Find the missing corner."
      },
      {
       "f": "[[area x 7 | x 7 | x² 7x ; 7x 49]]",
       "c": "Half of 14 goes on each side. The missing corner is 7 × 7 = 49."
      },
      {
       "w": "$\\dfrac{14}{2} = 7$",
       "r": "Halve the coefficient of $x$."
      },
      {
       "w": "$7^2 = 49$, so $x^2 + 14x + 49 = (x + 7)^2$",
       "r": "Square the half.",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = 14$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "k": "Expanding $(x + 7)^2$ gives a middle term $14x$ and the constant $49$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $x^2 - 6x = 2$, then $x^2 - 6x + 9 = 2$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "The left side went up by $9$, so the equation is no longer balanced.",
       "ok": false,
       "y": "Missed that changing one side only breaks the equation."
      },
      {
       "t": "$9$ must be added to both sides",
       "fb": "The right side should be $11$.",
       "ok": true
      },
      {
       "t": "$9$ should be $36$",
       "fb": "Halve $-6$ before you square it.",
       "ok": false,
       "y": "Squared the whole $-6$ instead of its half."
      },
      {
       "t": "$9$ should be $-9$",
       "fb": "$(-3)^2 = 9$ is positive.",
       "ok": false,
       "y": "Misread the sign of the square of a negative half."
      }
     ],
     "sol": [
      {
       "p": "Watch both sides: what was added to the left but not to the right?"
      },
      {
       "f": "[[area x −3 | x −3 | x² −3x ; −3x 9]]",
       "c": ""
      },
      {
       "w": "$x^2 - 6x + 9 = 2 + 9$",
       "r": "Add $9$ to both sides.",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = -6$, so the corner is $9$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$(x - 3)^2 = 11$",
       "r": "Write the left side as a square."
      },
      {
       "w": "$x = 3 \\pm \\sqrt{11}$",
       "r": "Take both roots, then add $3$.",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "the squared quantity is $x - 3$ and $a = 11$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "k": "The sum of these two roots is $6$, as $x^2 - 6x - 2 = 0$ requires."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p5-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation is equivalent to $x^2 + 8x - 5 = 0$?",
     "opts": [
      {
       "t": "$(x + 4)^2 = 21$",
       "fb": "Add $5$, then add $16$ to both sides.",
       "ok": true
      },
      {
       "t": "$(x + 4)^2 = 11$",
       "fb": "$5 + 16 = 21$, not $16 - 5$.",
       "ok": false,
       "y": "Subtracted $5$ from $16$ instead of adding the two."
      },
      {
       "t": "$(x + 8)^2 = 69$",
       "fb": "Halve $8$ first.",
       "ok": false,
       "y": "Used $8$ inside the bracket without halving it."
      },
      {
       "t": "$(x + 4)^2 = 5$",
       "fb": "The $16$ must be added on the right too.",
       "ok": false,
       "y": "Forgot to add the completing number to the right side."
      }
     ],
     "sol": [
      {
       "p": "Move the constant across, then add the number that completes the square on both sides."
      },
      {
       "f": "[[area x 4 | x 4 | x² 4x ; 4x 16]]",
       "c": "The corner that completes the square is 16, and 5 + 16 = 21."
      },
      {
       "w": "$x^2 + 8x = 5$",
       "r": "Add $5$ to both sides."
      },
      {
       "w": "$x^2 + 8x + 16 = 21$",
       "r": "Add $4^2 = 16$ to both sides.",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = 8$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$(x + 4)^2 = 21$",
       "r": "Write the left side as a square."
      },
      {
       "k": "Expanding gives $x^2 + 8x + 16 - 21$, the original left side $x^2 + 8x - 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Square and solve",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $c$ so that $x^2 - 18x + c$ is a perfect square, and factor it.",
       "sol": [
        {
         "p": "The number needed is the square of half the $x$ coefficient, and the half goes in the bracket."
        },
        {
         "w": "$c = \\left(\\dfrac{-18}{2}\\right)^2 = 81$",
         "r": "Halve $-18$ and square it.",
         "m": "A1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -18$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$x^2 - 18x + 81 = (x - 9)^2$",
         "r": "Put the half, $-9$, in the bracket.",
         "m": "A1"
        },
        {
         "f": "[[area x −9 | x −9 | x² −9x ; −9x 81]]",
         "c": ""
        },
        {
         "k": "At $x = 9$ the trinomial is $81 - 162 + 81 = 0$, so $(x - 9)$ is a repeated factor."
        }
       ],
       "ans": "$c = 81$, $(x - 9)^2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $x^2 + 4x = 21$ by completing the square.",
       "sol": [
        {
         "p": "The left side has $x^2 + 4x$, so complete it to a square on both sides."
        },
        {
         "f": "[[area x 2 | x 2 | x² 2x ; 2x 4]]",
         "c": ""
        },
        {
         "w": "$x^2 + 4x + 4 = 21 + 4$",
         "r": "Add $\\left(\\tfrac42\\right)^2 = 4$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = 4$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$(x + 2)^2 = 25$",
         "r": "Write the left side as a square.",
         "m": "A1"
        },
        {
         "w": "$x + 2 = \\pm 5$, so $x = 3$ or $x = -7$",
         "r": "Take both square roots, then subtract $2$.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 25$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "k": "Factoring agrees: $x^2 + 4x - 21 = (x - 3)(x + 7)$."
        }
       ],
       "ans": "$x = 3$ or $x = -7$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b8-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Exact answers",
     "stem": "Solve by completing the square. Give exact answers.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "$x^2 - 10x + 7 = 0$",
       "sol": [
        {
         "p": "This does not factor with whole numbers, so move the constant and complete the square."
        },
        {
         "w": "$x^2 - 10x = -7$",
         "r": "Subtract $7$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$x^2 - 10x + 25 = -7 + 25$",
         "r": "Halve $-10$, square it, and add $25$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -10$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$(x - 5)^2 = 18$",
         "r": "Write the left side as a square.",
         "m": "A1"
        },
        {
         "w": "$x = 5 \\pm \\sqrt{18} = 5 \\pm 3\\sqrt{2}$",
         "r": "Take both roots, add $5$, and simplify.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 18$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "f": "[[plot -2 12 -20 12 | fn x^2-10x+7 | pt 0.757,0 ne 5 − 3√2 | pt 9.243,0 se 5 + 3√2]]",
         "c": ""
        },
        {
         "k": "The two solutions add to $10$ and multiply to $25 - 18 = 7$, matching the equation."
        }
       ],
       "ans": "$x = 5 \\pm 3\\sqrt{2}$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "$2x^2 + 12x - 8 = 0$",
       "sol": [
        {
         "p": "The leading coefficient is $2$, so divide it out before completing the square."
        },
        {
         "w": "$x^2 + 6x - 4 = 0$, so $x^2 + 6x = 4$",
         "r": "Divide every term by $2$, then add $4$.",
         "m": "M1"
        },
        {
         "w": "$x^2 + 6x + 9 = 4 + 9$",
         "r": "Halve $6$, square it, and add $9$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = 6$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$(x + 3)^2 = 13$",
         "r": "Write the left side as a square.",
         "m": "A1"
        },
        {
         "w": "$x = -3 \\pm \\sqrt{13}$",
         "r": "Take both roots, then subtract $3$.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 13$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "k": "Their product is $9 - 13 = -4$, the constant after dividing by $2$."
        }
       ],
       "ans": "$x = -3 \\pm \\sqrt{13}$"
      }
     ],
     "marks": 8
    },
    {
     "id": "b8-p5-f3",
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
         "p": "Make the leading coefficient $1$ first. The fractions that follow are the price."
        },
        {
         "w": "$x^2 + 4x = \\tfrac{4}{3}$",
         "r": "Divide every term by $3$, then add $\\tfrac{4}{3}$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$x^2 + 4x + 4 = \\tfrac{4}{3} + 4$",
         "r": "Half of $4$ is $2$, and $2^2 = 4$. Add it to both sides.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = 4$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$(x + 2)^2 = \\tfrac{4}{3} + \\tfrac{12}{3} = \\tfrac{16}{3}$",
         "r": "Write the left side as a square and add the fractions.",
         "m": "A1"
        },
        {
         "w": "$x + 2 = \\pm\\sqrt{\\tfrac{16}{3}} = \\pm\\dfrac{4}{\\sqrt{3}}$",
         "r": "Take both square roots.",
         "m": "A1",
         "rules": [
          [
           "Quotient of roots",
           "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
           "$a = 16$, $b = 3$"
          ]
         ],
         "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
        },
        {
         "w": "$x = -2 \\pm \\dfrac{4\\sqrt{3}}{3}$",
         "r": "Subtract $2$. Multiply the top and bottom of the fraction by $\\sqrt{3}$.",
         "m": "A1",
         "rules": [
          [
           "Rationalizing a denominator",
           "$\\dfrac{a}{\\sqrt{b}} \\times \\dfrac{\\sqrt{b}}{\\sqrt{b}} = \\dfrac{a\\sqrt{b}}{b}$",
           "$a = 4$, $b = 3$"
          ]
         ],
         "y": "The new factor equals $1$, so the value stays, and $\\sqrt{b} \\times \\sqrt{b} = b$ clears the root from the bottom."
        },
        {
         "n": "$-2 \\pm \\dfrac{4}{\\sqrt{3}}$ is also correct."
        },
        {
         "f": "[[plot -6 2 -18 12 | fn 3x^2+12x-4 | va -2 | pt -4.309,0 sw −4.31 | pt 0.309,0 se 0.309]]",
         "c": ""
        },
        {
         "k": "Their sum is $-4$ and their product $4 - \\tfrac{16}{3} = -\\tfrac43$, which fits $x^2 + 4x - \\tfrac43$."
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
   "n": 6,
   "title": "The quadratic formula",
   "skills": "8.05, 8.06",
   "topic": "Solving quadratic equations",
   "uses": [
    1
   ],
   "goal": "Write the equation as $ax^2 + bx + c = 0$, then substitute into the formula.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b8-p6-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What are $a$, $b$ and $c$ for $2x^2 = 7x - 3$?",
     "opts": [
      {
       "t": "$a = 2$, $b = 7$, $c = -3$",
       "fb": "Move all the terms to one side first.",
       "ok": false,
       "y": "Read the numbers without first moving every term to one side."
      },
      {
       "t": "$a = 2$, $b = -7$, $c = -3$",
       "fb": "Adding $3$ to both sides gives $+3$.",
       "ok": false,
       "y": "Moved $3$ but kept its old sign."
      },
      {
       "t": "$a = 2$, $b = -7$, $c = 3$",
       "fb": "In standard form it is $2x^2 - 7x + 3 = 0$.",
       "ok": true
      },
      {
       "t": "$a = -2$, $b = -7$, $c = 3$",
       "fb": "If $a = -2$, then $b = 7$ and $c = -3$.",
       "ok": false,
       "y": "Changed the sign of $a$ without changing the signs of $b$ and $c$ as well."
      }
     ],
     "sol": [
      {
       "p": "The formula needs the form $ax^2 + bx + c = 0$, so rearrange first."
      },
      {
       "w": "$2x^2 - 7x + 3 = 0$",
       "r": "Subtract $7x$ and add $3$ on both sides."
      },
      {
       "w": "$a = 2$, $b = -7$, $c = 3$",
       "r": "Read each coefficient with its sign.",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 2$, $b = -7$ and $c = 3$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "k": "Multiplying through by $-1$ gives $a = -2$, $b = 7$, $c = -3$, the same equation."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student uses the quadratic formula for $x^2 - 4x - 1 = 0$ and writes $x = \\dfrac{-4 \\pm \\sqrt{16 + 4}}{2}$. What is wrong?",
     "opts": [
      {
       "t": "$-b$ should be $+4$",
       "fb": "$b = -4$, so $-b = 4$.",
       "ok": true
      },
      {
       "t": "The $+4$ should be $-4$",
       "fb": "$-4(1)(-1) = +4$ is right.",
       "ok": false,
       "y": "Changed the sign of a term that was already correct."
      },
      {
       "t": "The denominator should be $1$",
       "fb": "$2a = 2$ is right.",
       "ok": false,
       "y": "Questioned the denominator, which is correct here."
      },
      {
       "t": "The $16$ should be $-16$",
       "fb": "$(-4)^2 = 16$ is right.",
       "ok": false,
       "y": "Saw a problem with $16$, but the square of a negative number is positive."
      }
     ],
     "sol": [
      {
       "p": "Compare the written numbers with $-b$, $b^2 - 4ac$ and $2a$, one at a time."
      },
      {
       "w": "$x = \\dfrac{-(-4) \\pm \\sqrt{(-4)^2 - 4(1)(-1)}}{2(1)}$",
       "r": "Put each value in brackets with its sign.",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -4$ and $c = -1$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{4 \\pm \\sqrt{20}}{2} = 2 \\pm \\sqrt{5}$",
       "r": "Simplify $\\sqrt{20}$, then divide both terms by $2$."
      },
      {
       "k": "The two roots add to $4$ and multiply to $-1$, matching $x^2 - 4x - 1 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p6-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The formula gives $x = \\dfrac{3 \\pm \\sqrt{29}}{2}$. What are the solutions to the nearest tenth?",
     "opts": [
      {
       "t": "$x = 4.2$ and $x = -1.2$",
       "fb": "Work out the top first, then divide by $2$.",
       "ok": true
      },
      {
       "t": "$x = 5.7$ and $x = 0.3$",
       "fb": "Here only the root was divided by $2$.",
       "ok": false,
       "y": "Did not divide the whole top by $2$."
      },
      {
       "t": "$x = 4.2$ only",
       "fb": "The sign $\\pm$ gives two solutions.",
       "ok": false,
       "y": "Used only the plus sign."
      },
      {
       "t": "$x = 16.0$ and $x = -13.0$",
       "fb": "$\\sqrt{29}$ is about $5.4$, not $29$.",
       "ok": false,
       "y": "Forgot the square root."
      }
     ],
     "sol": [
      {
       "p": "The sign $\\pm$ means two calculations. Put brackets around the top on your calculator."
      },
      {
       "w": "$\\dfrac{3 + \\sqrt{29}}{2} \\approx 4.19$",
       "r": "Use the plus sign."
      },
      {
       "w": "$\\dfrac{3 - \\sqrt{29}}{2} \\approx -1.19$",
       "r": "Use the minus sign.",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$-b = 3$, $b^2 - 4ac = 29$, $2a = 2$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "k": "$\\sqrt{29}$ is a little more than $5$, so the answers are near $\\dfrac{8}{2} = 4$ and $\\dfrac{-2}{2} = -1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two clean roots",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Use the quadratic formula to solve $x^2 + 5x + 4 = 0$.",
       "sol": [
        {
         "p": "Use the formula with care. A perfect square under the root will signal tidy answers."
        },
        {
         "w": "$x = \\dfrac{-5 \\pm \\sqrt{5^2 - 4(1)(4)}}{2(1)}$",
         "r": "Substitute the three coefficients into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 1$, $b = 5$, $c = 4$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{-5 \\pm \\sqrt{9}}{2} = \\dfrac{-5 \\pm 3}{2}$",
         "r": "$25 - 16 = 9$.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{-2}{2} = -1$ or $x = \\dfrac{-8}{2} = -4$",
         "r": "Use $+$ and then $-$.",
         "m": "A1"
        },
        {
         "f": "[[plot -7 2 -4 8 | fn x^2+5x+4 | pt -4,0 sw (−4, 0) | pt -1,0 se (−1, 0)]]",
         "c": ""
        },
        {
         "k": "Factoring instead gives $(x + 1)(x + 4) = 0$, with the same two roots."
        }
       ],
       "ans": "$x = -1$ or $x = -4$"
      }
     ],
     "marks": 3
    },
    {
     "id": "b8-p6-f2",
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
         "p": "Either the formula or completing the square will do. Each should end in the same form."
        },
        {
         "h": "Method 1: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{6 \\pm \\sqrt{(-6)^2 - 4(3)(1)}}{2(3)}$",
         "r": "Substitute the three coefficients into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 3$, $b = -6$, $c = 1$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{6 \\pm \\sqrt{24}}{6}$",
         "r": "$36 - 12 = 24$.",
         "m": "A1"
        },
        {
         "w": "$\\sqrt{24} = \\sqrt{4 \\times 6} = 2\\sqrt{6}$",
         "r": "Take out the perfect square.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 4$, $b = 6$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$x = \\dfrac{6 \\pm 2\\sqrt{6}}{6} = \\dfrac{3 \\pm \\sqrt{6}}{3}$",
         "r": "Divide every term by $2$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Complete the square"
        },
        {
         "w": "$x^2 - 2x = -\\tfrac{1}{3}$",
         "r": "Divide every term by $3$, then subtract $\\tfrac{1}{3}$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$(x - 1)^2 = -\\tfrac{1}{3} + 1 = \\tfrac{2}{3}$",
         "r": "Add $(-1)^2 = 1$ to both sides.",
         "m": "A1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -2$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$x - 1 = \\pm\\sqrt{\\tfrac{2}{3}} = \\pm\\dfrac{\\sqrt{6}}{3}$",
         "r": "Take both square roots. Write $\\tfrac{2}{3}$ as $\\tfrac{6}{9}$.",
         "m": "M1",
         "rules": [
          [
           "Quotient of roots",
           "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
           "$a = 6$, $b = 9$"
          ]
         ],
         "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
        },
        {
         "w": "$x = 1 \\pm \\dfrac{\\sqrt{6}}{3} = \\dfrac{3 \\pm \\sqrt{6}}{3}$",
         "r": "Add $1$ to both sides.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -1 3 -3 6 | fn 3x^2-6x+1 | pt 0.184,0 sw 0.184 | pt 1.816,0 se 1.82]]",
         "c": ""
        },
        {
         "k": "The roots add to $2$ and multiply to $\\tfrac{9 - 6}{9} = \\tfrac13$, matching $x^2 - 2x + \\tfrac13$."
        }
       ],
       "ans": "$x = \\dfrac{3 \\pm \\sqrt{6}}{3}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "b8-p6-f3",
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
         "p": "On the ground the height is zero. Of the two times the formula gives, keep the one that can happen."
        },
        {
         "w": "$-5t^2 + 10t + 2 = 0$, so $5t^2 - 10t - 2 = 0$",
         "r": "At the ground $h = 0$. Multiply every term by $-1$.",
         "m": "M1"
        },
        {
         "w": "$t = \\dfrac{10 \\pm \\sqrt{(-10)^2 - 4(5)(-2)}}{2(5)}$",
         "r": "Substitute the three coefficients into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 5$, $b = -10$, $c = -2$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$t = \\dfrac{10 \\pm \\sqrt{140}}{10} = \\dfrac{10 \\pm 2\\sqrt{35}}{10}$",
         "r": "$100 + 40 = 140$, and $\\sqrt{140} = \\sqrt{4 \\times 35} = 2\\sqrt{35}$.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 4$, $b = 35$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$t = \\dfrac{5 + \\sqrt{35}}{5}$ seconds",
         "r": "Divide every term by $2$. Reject the value with $-$, because it is negative.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 3 0 10 | fn -5x^2+10x+2 ; 0 2.183 | pt 0,2 ne (0, 2) | pt 2.183,0 ne 2.18 | xl time t (s) | yl height h (m)]]",
         "c": ""
        },
        {
         "k": "The time is about $2.18$ s, and $-5(2.18)^2 + 10(2.18) + 2$ is very close to $0$."
        }
       ],
       "ans": "$t = \\dfrac{5 + \\sqrt{35}}{5}$ seconds"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Does the stone ever reach $8$ meters? Show how you know.",
       "sol": [
        {
         "p": "\"Does it ever reach $8$\" asks whether the height equation with $8$ on the right has a real solution."
        },
        {
         "h": "Method 1: Discriminant"
        },
        {
         "w": "$-5t^2 + 10t + 2 = 8$, so $-5t^2 + 10t - 6 = 0$",
         "r": "Set $h = 8$, then subtract $8$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$10^2 - 4(-5)(-6) = 100 - 120 = -20 < 0$, so no",
         "r": "The discriminant is negative, so there is no real time.",
         "m": "R1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = -5$, $b = 10$, $c = -6$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "h": "Method 2: Greatest height"
        },
        {
         "w": "$h = -5(t^2 - 2t) + 2 = -5(t - 1)^2 + 7$",
         "r": "Complete the square. Adding and subtracting $1$ inside gives $-5(-1) = +5$ outside.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "inside the bracket, with $b = -2$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "The greatest height is $7$ m, and $7 < 8$, so no",
         "r": "The squared term is never positive.",
         "m": "R1",
         "rules": [
          [
           "A square is never negative",
           "$u^2 \\ge 0$ for every real number $u$",
           "so $-5(t - 1)^2$ is never positive"
          ]
         ],
         "y": "A positive times a positive is positive, and so is a negative times a negative."
        },
        {
         "f": "[[plot 0 3 0 10 | fn -5x^2+10x+2 ; 0 2.183 | dash 0,8 | pt 1,7 n | tag 1,6.7 s (1, 7) | xl time t (s) | yl height h (m)]]",
         "c": "The highest point is 7 m, which is below 8 m."
        },
        {
         "h": "Then"
        },
        {
         "k": "Half a second either side of $t = 1$ the height is $5.75$ m, below the peak of $7$ m."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "The discriminant",
   "skills": "The discriminant",
   "topic": "Solving quadratic equations",
   "uses": [
    6
   ],
   "goal": "Use $b^2 - 4ac$ to say how many real solutions an equation has.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b8-p7-m1",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The discriminant of a quadratic equation is $0$. What does this mean?",
     "opts": [
      {
       "t": "There is no real solution",
       "fb": "This needs a negative discriminant.",
       "ok": false,
       "y": "Confused a zero discriminant with a negative one."
      },
      {
       "t": "There are two real solutions",
       "fb": "This needs a positive discriminant.",
       "ok": false,
       "y": "Confused a zero discriminant with a positive one."
      },
      {
       "t": "The solution is $x = 0$",
       "fb": "The solution is $-\\tfrac{b}{2a}$, which is $0$ only when $b = 0$.",
       "ok": false,
       "y": "Took the discriminant to be the solution itself."
      },
      {
       "t": "There is exactly one real solution",
       "fb": "The $\\pm$ part adds and subtracts $0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The discriminant sits under the root, after the $\\pm$ sign. See what $\\pm$ does with it."
      },
      {
       "f": "[[plot -2 6 -1 8 | fn (x-2)^2 | pt 2,0 se (2, 0)]]",
       "c": "An example. The graph touches the x-axis once."
      },
      {
       "w": "$\\pm\\sqrt{0} = \\pm 0$",
       "r": "Look at the part after the $\\pm$ sign."
      },
      {
       "w": "Both signs give the same value, so there is one solution",
       "r": "Compare the two answers.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "the discriminant is $0$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "k": "The example $(x - 2)^2 = 0$ has only the solution $2$, and its graph touches once."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p7-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many real solutions does $x^2 + 4x + 7 = 0$ have?",
     "opts": [
      {
       "t": "Cannot tell without solving",
       "fb": "The discriminant tells you.",
       "ok": false,
       "y": "Did not know that the discriminant counts the roots."
      },
      {
       "t": "One",
       "fb": "That needs a discriminant of zero.",
       "ok": false,
       "y": "Expected a single root without testing for zero."
      },
      {
       "t": "None",
       "fb": "The discriminant is $16 - 28 = -12$.",
       "ok": true
      },
      {
       "t": "Two",
       "fb": "That needs a positive discriminant.",
       "ok": false,
       "y": "Assumed that every quadratic has two real roots."
      }
     ],
     "sol": [
      {
       "p": "Only the number of solutions is asked, so the part under the root is enough."
      },
      {
       "f": "[[plot -6 2 -2 12 | fn x^2+4x+7 | pt -2,3 s (−2, 3)]]",
       "c": "The graph never meets the x-axis."
      },
      {
       "w": "$4^2 - 4(1)(7)$",
       "r": "Work out the discriminant from the three coefficients.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = 4$, $c = 7$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$= 16 - 28 = -12 < 0$",
       "r": "It is negative, so there are no real solutions."
      },
      {
       "k": "Completing the square gives $(x + 2)^2 + 3$, which is never less than $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For which $k$ does $x^2 - 8x + k = 0$ have exactly one solution?",
     "opts": [
      {
       "t": "$k = 64$",
       "fb": "The discriminant is negative.",
       "ok": false,
       "y": "Set $k$ equal to the square of the middle coefficient."
      },
      {
       "t": "$k = -16$",
       "fb": "The discriminant is $128$.",
       "ok": false,
       "y": "Lost the minus sign in front of $4k$."
      },
      {
       "t": "$k = 16$",
       "fb": "Then the discriminant is $64 - 64 = 0$.",
       "ok": true
      },
      {
       "t": "$k = 8$",
       "fb": "The discriminant is $32$, which gives two solutions.",
       "ok": false,
       "y": "Picked a number linked to $8$ without using the discriminant."
      }
     ],
     "sol": [
      {
       "p": "One solution means the part under the root vanishes, and that is an equation for $k$."
      },
      {
       "f": "[[plot -1 9 -3 14 | fn x^2-8x+16 | pt 4,0 s (4, 0)]]",
       "c": "With k = 16 the graph touches the x-axis once."
      },
      {
       "w": "Discriminant $= 0$",
       "r": "Exactly one solution means that the discriminant is zero.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "the case with one solution"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$(-8)^2 - 4(1)(k) = 0$, so $64 - 4k = 0$",
       "r": "Substitute the coefficients $1$, $-8$ and $k$."
      },
      {
       "w": "$4k = 64$, so $k = 16$",
       "r": "Add $4k$ to both sides, then divide by $4$."
      },
      {
       "k": "With $k = 16$ the left side is $(x - 4)^2$, which has one root."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "How many solutions?",
     "stem": "Find the discriminant, and say how many real solutions the equation has.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$x^2 + 6x + 9 = 0$",
       "sol": [
        {
         "p": "Read $a$, $b$ and $c$. You only need the part of the formula that is under the root."
        },
        {
         "w": "$6^2 - 4(1)(9) = 0$",
         "r": "Substitute $a = 1$, $b = 6$ and $c = 9$.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 1$, $b = 6$, $c = 9$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "One real solution",
         "r": "The discriminant is $0$.",
         "m": "A1"
        },
        {
         "k": "The left side is $(x + 3)^2$, so the only solution is $x = -3$."
        }
       ],
       "ans": "$0$; one real solution"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$2x^2 - 3x + 4 = 0$",
       "sol": [
        {
         "p": "Do the same. Square $-3$ with its sign."
        },
        {
         "w": "$(-3)^2 - 4(2)(4) = -23$",
         "r": "Substitute $a = 2$, $b = -3$ and $c = 4$.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 2$, $b = -3$, $c = 4$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "No real solution",
         "r": "The discriminant is negative.",
         "m": "A1"
        },
        {
         "k": "The graph of $y = 2x^2 - 3x + 4$ opens upward and its lowest value is about $2.9$, so it never reaches the $x$-axis."
        }
       ],
       "ans": "$-23$; no real solution"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$x^2 - 5x - 2 = 0$",
       "sol": [
        {
         "p": "Do the same. The product $4ac$ is negative here, so take care with the signs."
        },
        {
         "w": "$(-5)^2 - 4(1)(-2) = 33$",
         "r": "Substitute $a = 1$, $b = -5$ and $c = -2$.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 1$, $b = -5$, $c = -2$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "Two real solutions",
         "r": "The discriminant is positive.",
         "m": "A1"
        },
        {
         "k": "The formula gives $\\dfrac{5 \\pm \\sqrt{33}}{2}$, which are two different numbers: about $5.4$ and $-0.4$."
        }
       ],
       "ans": "$33$; two real solutions"
      }
     ],
     "marks": 6
    },
    {
     "id": "b8-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Equations and graphs",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How many real solutions does $4x^2 = 12x - 9$ have?",
       "sol": [
        {
         "p": "The formula needs $0$ on one side. Rearrange first, then find the discriminant."
        },
        {
         "w": "$4x^2 - 12x + 9 = 0$",
         "r": "Subtract $12x$ and add $9$.",
         "m": "M1",
         "rules": [
          [
           "Standard form",
           "terms in order from the greatest power to the least",
           "$a = 4$, $b = -12$, $c = 9$"
          ]
         ],
         "y": "Adding in a different order does not change the value, and this order puts the leading term first."
        },
        {
         "w": "$(-12)^2 - 4(4)(9) = 144 - 144 = 0$",
         "r": "Substitute into $b^2 - 4ac$.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 4$, $b = -12$, $c = 9$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "One real solution",
         "r": "The discriminant is $0$.",
         "m": "A1"
        },
        {
         "k": "$4x^2 - 12x + 9 = (2x - 3)^2$, so $x = \\dfrac32$ is the only solution."
        }
       ],
       "ans": "One real solution"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Which graph could be $y = x^2 - 2x + 3$? Use the discriminant to decide.\n\n[[plot -4 6 -2.5 5 | grid | step 1 1 | 1,-2,-1 | name 3.9,3 P]]\n\n[[plot -4 6 -0.5 7 | grid | step 1 1 | 1,-2,3 | name 3.3,4.4 Q]]",
       "sol": [
        {
         "p": "The discriminant tells you how many times the graph meets the $x$-axis. Compare that with $P$ and $Q$."
        },
        {
         "w": "$(-2)^2 - 4(1)(3) = -8$",
         "r": "Substitute $a = 1$, $b = -2$ and $c = 3$.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 1$, $b = -2$, $c = 3$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "The graph does not meet the $x$-axis",
         "r": "A negative discriminant means no real zeros.",
         "m": "M1"
        },
        {
         "w": "Graph $Q$",
         "r": "$P$ crosses the axis twice.",
         "m": "A1"
        },
        {
         "k": "The $y$-intercept of $Q$ is $3$, which is the constant term."
        }
       ],
       "ans": "Graph $Q$"
      }
     ],
     "marks": 6
    },
    {
     "id": "b8-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Unknown coefficients",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the values of $k$ for which $x^2 + kx + 16 = 0$ has exactly one real solution.",
       "sol": [
        {
         "p": "\"Exactly one real solution\" fixes the discriminant at $0$, giving an equation for $k$."
        },
        {
         "w": "$k^2 - 4(1)(16) = 0$",
         "r": "Set the discriminant equal to $0$.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 1$, $b = k$ and $c = 16$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "$k^2 = 64$",
         "r": "Add $64$ to both sides.",
         "m": "A1"
        },
        {
         "w": "$k = 8$ or $k = -8$",
         "r": "Take both square roots.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "the squared quantity is $k$ and $a = 64$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "k": "With $k = 8$ the equation is $(x + 4)^2 = 0$, and with $-8$ it is $(x - 4)^2 = 0$."
        }
       ],
       "ans": "$k = \\pm 8$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "For which values of $m$ does $3x^2 - 6x + m = 0$ have two real solutions?",
       "sol": [
        {
         "p": "Two real solutions means a positive discriminant, which turns into an inequality for $m$."
        },
        {
         "w": "$(-6)^2 - 4(3)(m) > 0$",
         "r": "Require the discriminant to be positive.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 3$, $b = -6$ and $c = m$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "$36 - 12m > 0$",
         "r": "Work out each product.",
         "m": "A1"
        },
        {
         "w": "$-12m > -36$, so $m < 3$",
         "r": "Subtract $36$, then divide by $-12$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "dividing by $-12$ turns $>$ into $<$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "f": "[[plot -2 4 -5 9 | fn 3x^2-6x | fd 3x^2-6x+3 | fd 3x^2-6x+6]]",
         "c": "The solid graph has m = 0. The dashed graphs have m = 3 and m = 6. Only values of m less than 3 give two x-intercepts."
        },
        {
         "k": "A value below $3$, such as $m = 0$, gives $3x^2 - 6x = 0$ with roots $0$ and $2$."
        }
       ],
       "ans": "$m < 3$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Explain why $x^2 + bx - 7 = 0$ has two real solutions for every value of $b$.",
       "sol": [
        {
         "p": "Here the constant is negative, so look at what that does to $b^2 - 4ac$ for any $b$."
        },
        {
         "w": "$b^2 - 4(1)(-7) = b^2 + 28$",
         "r": "Find the discriminant.",
         "m": "M1"
        },
        {
         "w": "$b^2 \\ge 0$, so $b^2 + 28 > 0$",
         "r": "Use that a square is never negative.",
         "m": "R1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 1$ and $c = -7$, and the discriminant is always positive"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "k": "Even the smallest case, $b = 0$, gives $x^2 = 7$ with two solutions."
        }
       ],
       "ans": "The discriminant, $b^2 + 28$, is always positive."
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Vertex form, maximum and minimum",
   "skills": "Vertex form",
   "topic": "Quadratic functions",
   "uses": [
    5
   ],
   "goal": "Complete the square to write $y = a(x - h)^2 + k$, and read the highest or lowest value.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b8-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the axis of symmetry of $y = 4(x + 7)^2 - 1$?",
     "opts": [
      {
       "t": "$y = -1$",
       "fb": "The axis of symmetry is a vertical line.",
       "ok": false,
       "y": "Gave the height of the vertex as a line, which is not the axis."
      },
      {
       "t": "$x = -7$",
       "fb": "The square is $0$ when $x = -7$.",
       "ok": true
      },
      {
       "t": "$x = 7$",
       "fb": "$x + 7 = 0$ gives $x = -7$.",
       "ok": false,
       "y": "Took the sign of the number inside the bracket as it stands."
      },
      {
       "t": "$x = -1$",
       "fb": "$-1$ is the height of the vertex.",
       "ok": false,
       "y": "Used the outside constant for the input value."
      }
     ],
     "sol": [
      {
       "p": "The axis passes through the vertex, where the squared part is $0$."
      },
      {
       "f": "[[plot -10 2 -3 8 | fn 4(x+7)^2-1 | va -7 | pt -7,-1 se (−7, −1)]]",
       "c": ""
      },
      {
       "w": "$x + 7 = x - (-7)$",
       "r": "Match the bracket with $x - h$.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "the vertex is $(-7, -1)$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "The axis is the line $x = -7$",
       "r": "Write it as an equation."
      },
      {
       "k": "At $x = -6$ and $x = -8$ the value is $4 - 1 = 3$ both times."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which form shows the maximum or minimum value directly?",
     "opts": [
      {
       "t": "$y = -2(x - 3)^2 + 8$",
       "fb": "Vertex form shows that the maximum is $8$.",
       "ok": true
      },
      {
       "t": "$y = -2x^2 + 12x - 10$",
       "fb": "Standard form shows the $y$-intercept, $-10$.",
       "ok": false,
       "y": "Chose the form that shows where the graph meets the $y$-axis."
      },
      {
       "t": "$y = -2(x - 1)(x - 5)$",
       "fb": "Intercept form shows the zeros, $1$ and $5$.",
       "ok": false,
       "y": "Chose the form that shows the zeros."
      },
      {
       "t": "$y + 10 = -2x^2 + 12x$",
       "fb": "This is standard form with the constant moved.",
       "ok": false,
       "y": "Saw a constant moved and took it for a new form."
      }
     ],
     "sol": [
      {
       "p": "Ask which form has the turning height as a visible number."
      },
      {
       "f": "[[plot -1 7 -10 11 | fn -2(x-3)^2+8 | pt 3,8 n (3, 8)]]",
       "c": "The vertex (3, 8) can be read from the vertex form."
      },
      {
       "w": "$-2(x - 3)^2 \\le 0$",
       "r": "Note that the squared part never helps the value go up.",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$u = x - 3$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "w": "$y \\le 8$",
       "r": "Add $8$, the number outside the square.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "the maximum $8$ occurs at $x = 3$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "At $x = 2$ and $x = 4$ the value is $6$, below $8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $x^2 + 6x + 1 = (x + 3)^2 + 1$. What is missing?",
     "opts": [
      {
       "t": "Subtracting $9$",
       "fb": "$(x + 3)^2$ has an extra $9$, so the answer is $(x + 3)^2 - 8$.",
       "ok": true
      },
      {
       "t": "Multiplying by $2$",
       "fb": "The coefficient of $x^2$ is $1$.",
       "ok": false,
       "y": "Doubled a coefficient that is already $1$."
      },
      {
       "t": "Adding $9$",
       "fb": "The $9$ is already inside the square.",
       "ok": false,
       "y": "Added $9$ a second time."
      },
      {
       "t": "Nothing is missing",
       "fb": "At $x = 0$ the left side is $1$, but the right side is $10$.",
       "ok": false,
       "y": "Did not test a value."
      }
     ],
     "sol": [
      {
       "p": "Expand the student's square and see what is extra."
      },
      {
       "f": "[[plot -7 1 -9 6 | fn x^2+6x+1 | pt -3,-8 se (−3, −8)]]",
       "c": ""
      },
      {
       "w": "$x^2 + 6x + 9 - 9 + 1$",
       "r": "Add $9$ to make the square, then subtract it.",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = 6$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$(x + 3)^2 - 8$",
       "r": "Combine $-9$ and $1$."
      },
      {
       "k": "Putting $-3$ into $x^2 + 6x + 1$ gives $-8$, the lowest value of the corrected form."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Leading coefficient 1",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $y = x^2 - 8x + 3$ in vertex form, and state the vertex.",
       "sol": [
        {
         "p": "The leading coefficient is $1$, so complete the square directly, or find the vertex first."
        },
        {
         "h": "Method 1: Complete the square"
        },
        {
         "w": "$y = x^2 - 8x + 16 - 16 + 3$",
         "r": "Add and subtract the square of half of $-8$.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -8$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$y = (x - 4)^2 - 13$",
         "r": "Write the square, then combine $-16 + 3$.",
         "m": "A1"
        },
        {
         "w": "Vertex $(4, -13)$",
         "r": "Read it from the form.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = 4$ and $k = -13$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "h": "Method 2: Find the vertex first"
        },
        {
         "w": "$x = -\\dfrac{-8}{2(1)} = 4$",
         "r": "Find the axis.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = 1$ and $b = -8$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$y = 4^2 - 8(4) + 3 = -13$, so the vertex is $(4, -13)$",
         "r": "Substitute $x = 4$.",
         "m": "A1"
        },
        {
         "w": "$y = (x - 4)^2 - 13$",
         "r": "Use the factor $1$ with this vertex.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 10 -15 8 | fn x^2-8x+3 | pt 4,-13 se (4, −13)]]",
         "c": ""
        },
        {
         "k": "Expanding gives $x^2 - 8x + 16 - 13$, which is the original."
        }
       ],
       "ans": "$y = (x - 4)^2 - 13$; $(4, -13)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $y = (x + 2)(x - 6)$ in standard form.",
       "sol": [
        {
         "p": "Intercept form becomes standard form by multiplying out the two brackets."
        },
        {
         "w": "$y = x^2 - 6x + 2x - 12$",
         "r": "Write all four products.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "each term of one bracket takes both of the other"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$y = x^2 - 4x - 12$",
         "r": "Combine the middle terms.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           ""
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "The factor $x - 6$ means zero at $6$, and $36 - 24 - 12$ confirms it."
        }
       ],
       "ans": "$y = x^2 - 4x - 12$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b8-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A common factor",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Write $y = -2x^2 - 12x - 11$ in vertex form.",
       "sol": [
        {
         "p": "A leading coefficient other than $1$ must be taken out of the $x$ terms first."
        },
        {
         "h": "Method 1: Complete the square"
        },
        {
         "w": "$y = -2(x^2 + 6x) - 11$",
         "r": "Take $-2$ out of the first two terms.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-2(x^2 + 6x) = -2x^2 - 12x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$y = -2(x^2 + 6x + 9 - 9) - 11$",
         "r": "Halve $6$, square it, and add and subtract $9$.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = 6$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$y = -2(x + 3)^2 + 18 - 11$",
         "r": "Multiply $-9$ by $-2$.",
         "m": "A1"
        },
        {
         "w": "$y = -2(x + 3)^2 + 7$",
         "r": "Combine the numbers.",
         "m": "A1"
        },
        {
         "h": "Method 2: Find the vertex first"
        },
        {
         "w": "$x = -\\dfrac{-12}{2(-2)} = -3$",
         "r": "Find the axis.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -2$ and $b = -12$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$y = -2(-3)^2 - 12(-3) - 11$",
         "r": "Substitute $x = -3$.",
         "m": "M1"
        },
        {
         "w": "$y = -18 + 36 - 11 = 7$, so the vertex is $(-3, 7)$",
         "r": "Work out each term.",
         "m": "A1"
        },
        {
         "w": "$y = -2(x + 3)^2 + 7$",
         "r": "Use the factor $-2$ with this vertex.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "vertex $(-3, 7)$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "f": "[[plot -6 1 -12 9 | fn -2x^2-12x-11 | pt -3,7 n (−3, 7)]]",
         "c": ""
        },
        {
         "k": "At $x = 0$ the new form gives $-18 + 7 = -11$, the constant of the original."
        }
       ],
       "ans": "$y = -2(x + 3)^2 + 7$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Three forms of one function are $y = x^2 - 2x - 15$, $\\; y = (x - 5)(x + 3)$ and $y = (x - 1)^2 - 16$. Say which form shows (i) the zeros, (ii) the $y$-intercept and (iii) the minimum, and give each one.",
       "sol": [
        {
         "p": "Each form shows one feature without extra work, so match each feature with its form."
        },
        {
         "w": "(i) $y = (x - 5)(x + 3)$: the zeros are $5$ and $-3$",
         "r": "Read the zeros from the factors.",
         "m": "A1",
         "rules": [
          [
           "Intercept form",
           "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
           "$p = 5$ and $q = -3$"
          ]
         ],
         "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
        },
        {
         "w": "(ii) $y = x^2 - 2x - 15$: the $y$-intercept is $-15$",
         "r": "Read the constant.",
         "m": "A1",
         "rules": [
          [
           "Constant term",
           "$f(0)$ is the constant term",
           "the constant is $-15$"
          ]
         ],
         "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
        },
        {
         "w": "(iii) $y = (x - 1)^2 - 16$: the minimum is $-16$",
         "r": "Read the number outside the square.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "vertex $(1, -16)$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "f": "[[plot -6 8 -18 8 | fn x^2-2x-15 | pt -3,0 ne (−3, 0) | pt 5,0 nw (5, 0) | pt 0,-15 w (0, −15) | pt 1,-16 se (1, −16)]]",
         "c": ""
        },
        {
         "k": "The middle of $5$ and $-3$ is $1$, matching the vertex."
        }
       ],
       "ans": "Zeros $5$ and $-3$; $y$-intercept $-15$; minimum $-16$"
      }
     ],
     "marks": 7
    },
    {
     "id": "b8-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A pen for goats",
     "stem": "A farmer has $36$ m of fence for a rectangular pen. One side of the pen is $x$ meters long.\n\n[[geo auto 240 150 | poly 0,0 9,0 9,5 0,5 | side 9,0 0,0 x | name 4.5,2.5 pen]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that the area of the pen is $A = -x^2 + 18x$.",
       "sol": [
        {
         "p": "The fence goes around all four sides. Use it to write the other side with $x$."
        },
        {
         "w": "The two different sides add to $36 \\div 2 = 18$",
         "r": "Take half of the perimeter.",
         "m": "M1",
         "rules": [
          [
           "Perimeter of a rectangle",
           "$P = 2(l + w)$",
           "$P = 36$"
          ]
         ],
         "y": "Going once round the rectangle passes two lengths and two widths."
        },
        {
         "w": "The other side is $18 - x$",
         "r": "Subtract the side that you know.",
         "m": "M1"
        },
        {
         "w": "$A = x(18 - x) = -x^2 + 18x$",
         "r": "Multiply the two sides.",
         "m": "AG",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "sides $x$ and $18 - x$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "The form is the one in the question",
         "r": "Compare with the given area.",
         "m": "A1"
        },
        {
         "k": "Try $x = 4$: the sides are $4$ and $14$, the area is $56$, and $-16 + 72 = 56$."
        }
       ],
       "ans": "$A = -x^2 + 18x$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write $A = -x^2 + 18x$ in vertex form.",
       "sol": [
        {
         "p": "Take out $-1$, complete the square in the bracket, then multiply back."
        },
        {
         "w": "$A = -(x^2 - 18x)$",
         "r": "Take out $-1$.",
         "m": "M1"
        },
        {
         "w": "$A = -(x^2 - 18x + 81) + 81$",
         "r": "Half of $-18$ is $-9$, and its square is $81$. Inside the bracket $81$ counts as $-81$, so add $81$ outside.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "half of $-18$ is $-9$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$A = -(x - 9)^2 + 81$",
         "r": "Write the bracket as a square.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$a = -1$, $h = 9$, $k = 81$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "k": "At $x = 0$ the area is $0$, and $-(0 - 9)^2 + 81 = 0$."
        }
       ],
       "ans": "$A = -(x - 9)^2 + 81$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "What is the largest possible area, and what shape is the pen then?",
       "sol": [
        {
         "p": "$a$ is negative, so the vertex is the highest point. Read it from the vertex form."
        },
        {
         "w": "$81$ m$^2$, when $x = 9$",
         "r": "Read the vertex, $(9, 81)$.",
         "m": "A1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "vertex $(9, 81)$"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "The other side is $18 - 9 = 9$ m, so the pen is a square",
         "r": "Find the other side.",
         "m": "A1"
        },
        {
         "k": "Sides of $8$ m and $10$ m use the same fence, and their area is only $80$ m$^2$."
        }
       ],
       "ans": "$81$ m$^2$; a square with sides of $9$ m"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 9,
   "title": "Drawing a quadratic graph",
   "skills": "Graphing a quadratic from its key points",
   "topic": "Quadratic functions",
   "uses": [
    3,
    8
   ],
   "goal": "Use the vertex, the zeros, the $y$-intercept and symmetry to draw a parabola.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b8-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What are the $x$-intercepts of $y = 2(x - 3)(x + 8)$?",
     "opts": [
      {
       "t": "$2$, $3$ and $-8$",
       "fb": "$2$ is a stretch factor, not an intercept.",
       "ok": false,
       "y": "Counted the stretch factor as an intercept."
      },
      {
       "t": "$-3$ and $8$",
       "fb": "The signs change: $x - 3 = 0$ gives $x = 3$.",
       "ok": false,
       "y": "Kept the signs that appear inside the brackets."
      },
      {
       "t": "$3$ and $-8$",
       "fb": "Each factor is $0$ at one of these values.",
       "ok": true
      },
      {
       "t": "$6$ and $-16$",
       "fb": "The $2$ does not change where $y = 0$.",
       "ok": false,
       "y": "Multiplied each intercept by the stretch factor."
      }
     ],
     "sol": [
      {
       "p": "On the $x$-axis the whole product is $0$, so find what makes each factor $0$."
      },
      {
       "f": "[[plot -11 6 -70 25 | fn 2(x-3)(x+8) | pt 3,0 nw 3 | pt -8,0 ne −8]]",
       "c": ""
      },
      {
       "w": "$2(x - 3)(x + 8) = 0$",
       "r": "Set the height equal to $0$.",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "$p = 3$ and $q = -8$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "w": "$x = 3$ or $x = -8$",
       "r": "Solve each factor that holds $x$."
      },
      {
       "k": "At $x = 3$ the first bracket is $0$, and at $x = -8$ the second one is."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p9-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "You know the intercepts of a parabola from $y = a(x - p)(x - q)$. How do you find the vertex?",
     "opts": [
      {
       "t": "Put $x = 0$",
       "fb": "This gives the $y$-intercept.",
       "ok": false,
       "y": "Used the input $0$, which gives the other axis."
      },
      {
       "t": "Multiply $p$ and $q$",
       "fb": "This gives the $y$-intercept when $a = 1$.",
       "ok": false,
       "y": "Multiplied the intercepts, which belongs to the constant term."
      },
      {
       "t": "Use $(p, q)$",
       "fb": "$p$ and $q$ are both $x$-values.",
       "ok": false,
       "y": "Treated two input values as the coordinates of one point."
      },
      {
       "t": "Find the mean of $p$ and $q$, then substitute it",
       "fb": "The axis of symmetry is halfway between the intercepts.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The vertex is on the axis of symmetry, and the axis lies midway between the intercepts."
      },
      {
       "f": "[[plot -1 7 -6 8 | fn (x-1)(x-5) | va 3 | pt 1,0 ne p | pt 5,0 nw q | pt 3,-4 se vertex]]",
       "c": "The vertex is halfway between p and q."
      },
      {
       "w": "$x = \\dfrac{p + q}{2}$",
       "r": "Find the middle of the two intercepts.",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "both intercepts have height $0$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "Substitute this $x$ into the equation",
       "r": "The result is the height of the vertex."
      },
      {
       "k": "In the example, the middle of $1$ and $5$ is $3$, the $x$-coordinate of the vertex."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p9-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graph of $y = x^2 - 4x + 1$ has the axis $x = 2$. Which point is the reflection of the $y$-intercept?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$(0, -1)$",
       "fb": "Reflect across a vertical line, so the height stays $1$.",
       "ok": false,
       "y": "Flipped the point upside down."
      },
      {
       "t": "$(2, 1)$",
       "fb": "This is on the axis itself.",
       "ok": false,
       "y": "Stayed on the axis instead of crossing it."
      },
      {
       "t": "$(4, 1)$",
       "fb": "$(0, 1)$ is $2$ units left of the axis, so its partner is $2$ units right.",
       "ok": true
      },
      {
       "t": "$(-4, 1)$",
       "fb": "The axis is $x = 2$, not $x = -2$.",
       "ok": false,
       "y": "Used $x = -2$ as the axis."
      }
     ],
     "sol": [
      {
       "p": "A reflected point sits the same distance on the other side of the axis, at the same height."
      },
      {
       "f": "[[plot -2 6 -4 7 | fn x^2-4x+1 | va 2 | ha 1 | pt 0,1 nw (0, 1) | pt 4,1 ne (4, 1)]]",
       "c": ""
      },
      {
       "w": "The $y$-intercept is $(0, 1)$",
       "r": "Put $x = 0$ into the equation.",
       "rules": [
        [
         "Constant term",
         "$f(0)$ is the constant term",
         "the constant is $1$"
        ]
       ],
       "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
      },
      {
       "w": "$2 + 2 = 4$, so $(4, 1)$",
       "r": "Go the same distance past $x = 2$.",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "the axis is $x = 2$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "k": "Height $1$ at $x = 4$ follows from $16 - 16 + 1$, so the two points are level."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Graph it",
     "stem": "Let $f(x) = (x + 4)(x - 2)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the $x$-intercepts and the axis of symmetry.",
       "sol": [
        {
         "p": "Each factor gives an intercept, and the axis is halfway between them."
        },
        {
         "w": "$(-4, 0)$ and $(2, 0)$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Intercept form",
           "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
           "$p = -4$ and $q = 2$"
          ]
         ],
         "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
        },
        {
         "w": "$x = \\dfrac{-4 + 2}{2} = -1$",
         "r": "Average the intercepts.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "$p = -4$ and $q = 2$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "k": "The point $x = -1$ is $3$ units from both intercepts."
        }
       ],
       "ans": "$(-4, 0)$, $(2, 0)$; $x = -1$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the vertex and draw the graph.",
       "sol": [
        {
         "p": "The vertex is on the axis, so substitute that $x$-value."
        },
        {
         "w": "$f(-1) = (-1 + 4)(-1 - 2) = 3(-3) = -9$",
         "r": "Put the axis value into the function.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$f(-1)$ is the height at $x = -1$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "Vertex $(-1, -9)$",
         "r": "Write both coordinates.",
         "m": "A1"
        },
        {
         "w": "[[plot -6 4 -10 6 | fn (x+4)(x-2) | va -1 | pt -4,0 sw (−4, 0) | pt 2,0 se (2, 0) | pt -1,-9 se (−1, −9)]]",
         "r": "Draw a smooth curve through the three points and $(0, -8)$.",
         "m": "A1"
        },
        {
         "k": "Expanded, $f(x) = x^2 + 2x - 8$, and $1 - 2 - 8 = -9$."
        }
       ],
       "ans": "Vertex $(-1, -9)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b8-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Key points",
     "stem": "Let $y = x^2 + 4x - 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the axis of symmetry and the vertex.",
       "sol": [
        {
         "p": "The axis comes from $a$ and $b$, and the vertex height from substituting that $x$."
        },
        {
         "w": "$x = -\\dfrac{4}{2(1)} = -2$",
         "r": "Substitute $a = 1$ and $b = 4$.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = 1$ and $b = 4$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$y = (-2)^2 + 4(-2) - 1 = 4 - 8 - 1 = -5$",
         "r": "Put $x = -2$ into the equation.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x = -2$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "Axis $x = -2$, vertex $(-2, -5)$",
         "r": "Write the axis as an equation.",
         "m": "A1"
        },
        {
         "k": "Completing the square gives $(x + 2)^2 - 5$, the same vertex."
        }
       ],
       "ans": "$x = -2$; $(-2, -5)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the $y$-intercept and its reflection. Draw the graph.",
       "sol": [
        {
         "p": "The $y$-intercept and its mirror image give two easy points besides the vertex."
        },
        {
         "w": "$(0, -1)$",
         "r": "Read the constant.",
         "m": "A1",
         "rules": [
          [
           "Constant term",
           "$f(0)$ is the constant term",
           "the constant is $-1$"
          ]
         ],
         "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
        },
        {
         "w": "$(-4, -1)$",
         "r": "Go $2$ units to the other side of the axis.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "the axis is $x = -2$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "[[plot -6 3 -6 6 | grid | fn x^2+4x-1 | va -2 | pt -2,-5 se (−2, −5) | pt 0,-1 e (0, −1) | pt -4,-1 w (−4, −1)]]",
         "r": "Draw a smooth curve through the three points.",
         "m": "A1"
        },
        {
         "k": "The mirror point really lies on the curve, because $(-4)^2 - 16 - 1$ equals $-1$."
        }
       ],
       "ans": "$(0, -1)$ and $(-4, -1)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "b8-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "All the key points",
     "stem": "Let $y = -x^2 + 2x + 8$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the zeros.",
       "sol": [
        {
         "p": "The graph crosses the $x$-axis where $y = 0$. Take out $-1$, then factor."
        },
        {
         "w": "$-(x^2 - 2x - 8) = -(x - 4)(x + 2)$",
         "r": "Find two numbers with product $-8$ and sum $-2$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "product $-8$, sum $-2$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 4$ and $x = -2$",
         "r": "Set each bracket equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "$-16 + 8 + 8 = 0$ and $-4 - 4 + 8 = 0$."
        }
       ],
       "ans": "$x = 4$ and $x = -2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the axis of symmetry, the vertex and the $y$-intercept.",
       "sol": [
        {
         "p": "The axis is halfway between the zeros, and the vertex is on it."
        },
        {
         "w": "$x = \\dfrac{4 + (-2)}{2} = 1$",
         "r": "Take the mean of the zeros.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "zeros $4$ and $-2$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "$y = -1 + 2 + 8 = 9$, so the vertex is $(1, 9)$",
         "r": "Put $x = 1$ into the equation.",
         "m": "A1"
        },
        {
         "w": "The $y$-intercept is $(0, 8)$",
         "r": "Put $x = 0$ into the equation.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $y$-axis $x = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "k": "The coefficient of $x^2$ is negative, so the vertex is the highest point, and $9$ is greater than $8$."
        }
       ],
       "ans": "$x = 1$; $(1, 9)$; $(0, 8)$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the reflection of the $y$-intercept in the axis of symmetry, and draw the graph.",
       "sol": [
        {
         "p": "A parabola is the same on both sides of its axis. Move the same distance to the other side."
        },
        {
         "w": "$(0, 8)$ is $1$ unit left of the axis, so its reflection is $(2, 8)$",
         "r": "Go $1$ unit right of $x = 1$.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "axis $x = 1$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "Plot $(-2, 0)$, $(0, 8)$, $(1, 9)$, $(2, 8)$ and $(4, 0)$",
         "r": "Use all five points.",
         "m": "M1"
        },
        {
         "w": "[[plot -5 7 -4 11 | grid | step 1 2 | -1,2,8 | pt -2,0 nw (−2, 0) | pt 0,8 w (0, 8) | pt 1,9 n (1, 9) | pt 2,8 e (2, 8) | pt 4,0 ne (4, 0)]]",
         "r": "Join the points with a smooth curve.",
         "m": "A1"
        },
        {
         "k": "$x = 2$ gives $-4 + 4 + 8 = 8$, so the reflected point is on the graph."
        }
       ],
       "ans": "$(2, 8)$; a parabola that opens downward through the five points"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 10,
   "title": "Choosing a method and real-life problems",
   "skills": "8.03, 8.07",
   "topic": "Solving quadratic equations",
   "uses": [
    4,
    5,
    6,
    "b7.10"
   ],
   "goal": "Pick the quickest method, and answer a real question with the solutions that make sense.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b8-p10-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which method is quickest for $(x - 9)^2 = 20$?",
     "opts": [
      {
       "t": "Complete the square",
       "fb": "The square is already complete.",
       "ok": false,
       "y": "Treated a finished square as unfinished."
      },
      {
       "t": "Use the quadratic formula",
       "fb": "This works, but you must expand first.",
       "ok": false,
       "y": "Chose a general method that first needs the bracket expanded."
      },
      {
       "t": "Take square roots",
       "fb": "The square is already alone on one side.",
       "ok": true
      },
      {
       "t": "Factor",
       "fb": "You would have to expand, and $x^2 - 18x + 61$ does not factor.",
       "ok": false,
       "y": "Chose a method that would undo the square that is already there."
      }
     ],
     "sol": [
      {
       "p": "Look at the shape of the equation before picking a method."
      },
      {
       "w": "$x - 9 = \\pm\\sqrt{20}$",
       "r": "Take both square roots.",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "the squared quantity is $x - 9$ and $a = 20$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 3 | seg 1,-0.15 1,0.15 | name 1,-0.65 4 | seg 2,-0.15 2,0.15 | name 2,-0.65 5 | seg 3,-0.15 3,0.15 | name 3,-0.65 6 | seg 4,-0.15 4,0.15 | name 4,-0.65 7 | seg 5,-0.15 5,0.15 | name 5,-0.65 8 | seg 6,-0.15 6,0.15 | name 6,-0.65 9 | seg 7,-0.15 7,0.15 | name 7,-0.65 10 | seg 8,-0.15 8,0.15 | name 8,-0.65 11 | seg 9,-0.15 9,0.15 | name 9,-0.65 12 | seg 10,-0.15 10,0.15 | name 10,-0.65 13 | seg 11,-0.15 11,0.15 | name 11,-0.65 14 | seg 12,-0.15 12,0.15 | name 12,-0.65 15 | arr 6,0.75 10.472,0.75 | name 8.236,1.25 2√5 | dot 6,0 | dot 10.472,0 | dot 1.528,0 | arr 6,0.75 1.528,0.75 | name 3.764,1.25 2√5]]",
       "c": "$x$ is $2\\sqrt{5}$ away from $9$, on either side."
      },
      {
       "w": "$x = 9 \\pm 2\\sqrt{5}$",
       "r": "Add $9$ and simplify the root."
      },
      {
       "k": "Expanding first gives $x^2 - 18x + 61 = 0$, whose discriminant $80$ is not a square."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p10-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For $5x^2 + 3x - 4 = 0$ the discriminant is $89$. What does this tell you about which method to use?",
     "opts": [
      {
       "t": "There is no solution",
       "fb": "$89$ is positive, so there are two real solutions.",
       "ok": false,
       "y": "Read a positive discriminant as having no real roots."
      },
      {
       "t": "Factoring with whole numbers will not work, so use the formula",
       "fb": "$89$ is not a perfect square.",
       "ok": true
      },
      {
       "t": "Factoring is quickest",
       "fb": "Factoring needs a discriminant that is a perfect square.",
       "ok": false,
       "y": "Expected factors with whole numbers from a discriminant that is not a square."
      },
      {
       "t": "Square roots alone are enough",
       "fb": "There is an $x$-term.",
       "ok": false,
       "y": "Ignored the $3x$ term, which square roots cannot handle alone."
      }
     ],
     "sol": [
      {
       "p": "Work out whether $89$ is a perfect square, since that decides whether whole-number factors exist."
      },
      {
       "w": "$3^2 - 4(5)(-4) = 9 + 80 = 89$",
       "r": "Confirm the discriminant.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 5$, $b = 3$ and $c = -4$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$\\sqrt{89}$ is not a whole number, so use the quadratic formula",
       "r": "Test whether $89$ is a square.",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 5$, $b = 3$ and $c = -4$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "k": "The squares near $89$ are $81$ and $100$, so it is not a square."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p10-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "An equation for the width of a path gives $x = 2$ and $x = -15$. What should the answer be?",
     "opts": [
      {
       "t": "$-15$ only",
       "fb": "This is the value to reject.",
       "ok": false,
       "y": "Kept the value that makes no sense as a length."
      },
      {
       "t": "$2$ and $15$",
       "fb": "You cannot change the sign of a solution.",
       "ok": false,
       "y": "Changed the sign of a solution to get a second value."
      },
      {
       "t": "$2$ only",
       "fb": "A width cannot be negative.",
       "ok": true
      },
      {
       "t": "Both $2$ and $-15$",
       "fb": "Both solve the equation, but only one fits the situation.",
       "ok": false,
       "y": "Kept both values without asking what a width can be."
      }
     ],
     "sol": [
      {
       "p": "The solutions solve the equation, but only some of them may make sense as a width."
      },
      {
       "w": "A width must be positive",
       "r": "Compare each value with what it measures."
      },
      {
       "w": "$x = 2$, and $x = -15$ is rejected",
       "r": "Keep only the positive value, and say why."
      },
      {
       "k": "A path $-15$ wide cannot be drawn, while one $2$ wide can."
      }
     ],
     "marks": 1
    },
    {
     "id": "b8-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Which method?",
     "stem": "Solve each equation. Say which method you use.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$x^2 - 5x = 0$",
       "sol": [
        {
         "p": "There is no constant term, so both terms share $x$."
        },
        {
         "w": "$x(x - 5) = 0$",
         "r": "Take out the common factor $x$, so factoring is quickest.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$x$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$x = 0$ or $x = 5$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x$ and $q = x - 5$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -2 7 -8 8 | fn x^2-5x | pt 0,0 ne (0, 0) | pt 5,0 nw (5, 0)]]",
         "c": ""
        },
        {
         "k": "At $5$: $25 - 25 = 0$, and at $0$ both terms vanish."
        }
       ],
       "ans": "$x = 0$ or $x = 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$2x^2 = 90$",
       "sol": [
        {
         "p": "There is no $x$ term, so isolate $x^2$ and use square roots."
        },
        {
         "w": "$x^2 = 45$",
         "r": "Divide both sides by $2$.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm\\sqrt{45} = \\pm 3\\sqrt{5}$",
         "r": "Take both square roots and simplify.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 45$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "k": "Each value squared is $45$, and $2 \\times 45 = 90$."
        }
       ],
       "ans": "$x = \\pm 3\\sqrt{5}$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "$x^2 + 3x - 5 = 0$. Give answers to $2$ decimal places.",
       "sol": [
        {
         "p": "No two whole numbers have product $-5$ and sum $3$, so factoring fails. Decimals are wanted, so solve with the formula or a graph."
        },
        {
         "h": "Method 1: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{-3 \\pm \\sqrt{3^2 - 4(1)(-5)}}{2(1)}$",
         "r": "Substitute into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 1$, $b = 3$ and $c = -5$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{-3 \\pm \\sqrt{29}}{2}$",
         "r": "Work out $9 + 20 = 29$.",
         "m": "A1"
        },
        {
         "w": "$x = 1.19$ $(1.1925\\ldots)$ or $x = -4.19$ $(-4.1925\\ldots)$",
         "r": "Evaluate both values.",
         "m": "A1"
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$y = x^2 + 3x - 5$",
         "r": "Graph the left side.",
         "m": "M1"
        },
        {
         "w": "$x = 1.19$ $(1.1925\\ldots)$",
         "r": "Use G-Solv, then ROOT.",
         "m": "A1"
        },
        {
         "w": "$x = -4.19$ $(-4.1925\\ldots)$",
         "r": "Move to the other root.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "each root is a solution"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "f": "[[plot -6 3 -9 7 | fn x^2+3x-5 | pt 1.193,0 se 1.19 | pt -4.193,0 sw −4.19]]",
         "c": ""
        },
        {
         "k": "The two roots add to $1.19 - 4.19 = -3$, the negative of the $x$ coefficient."
        }
       ],
       "ans": "$x = 1.19$ or $x = -4.19$"
      }
     ],
     "marks": 7
    },
    {
     "id": "b8-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A ball in the air",
     "stem": "The height of a ball is $h(t) = -5t^2 + 18t + 2$ meters after $t$ seconds.\n\n[[plot 0 4.5 0 21 | noxt | noyt | fn -5x^2+18x+2 ; 0 3.708 | xl time (s) | yl height (m)]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "What is its height when it is thrown?",
       "sol": [
        {
         "p": "\"When it is thrown\" means the time is zero."
        },
        {
         "w": "$h(0) = 2$ m",
         "r": "Substitute $t = 0$.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$h(0)$ is the height at time $0$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "k": "Every other term has a factor $t$, so only the constant $2$ is left."
        }
       ],
       "ans": "$2$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "When does it hit the ground? Give your answer to $3$ significant figures.",
       "sol": [
        {
         "p": "On the ground the height is $0$, and the quadratic does not factor nicely."
        },
        {
         "h": "Method 1: Quadratic formula"
        },
        {
         "w": "$t = \\dfrac{-18 \\pm \\sqrt{18^2 - 4(-5)(2)}}{2(-5)}$",
         "r": "Set $h = 0$, then substitute into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = -5$, $b = 18$ and $c = 2$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$t = 3.71$ $(3.7078\\ldots)$ or $t = -0.108$ $(-0.10787\\ldots)$",
         "r": "Use $\\sqrt{364}$ and evaluate both values.",
         "m": "A1"
        },
        {
         "w": "$t = 3.71$ s",
         "r": "Reject the negative time.",
         "m": "R1"
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$y = -5x^2 + 18x + 2$",
         "r": "Graph the height for $0 \\le x \\le 5$ and $-5 \\le y \\le 20$.",
         "m": "M1"
        },
        {
         "w": "$x = 3.71$ $(3.7078\\ldots)$",
         "r": "Use G-Solv, then ROOT.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "the ball is at height $0$ there"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$t = 3.71$ s",
         "r": "Use the positive root, because time is positive.",
         "m": "R1"
        },
        {
         "k": "At $t = 3.7$ the height is $0.15$ m, just above the ground, so landing comes slightly later."
        }
       ],
       "ans": "$3.71$ seconds"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "At what times is the ball $15$ m above the ground?",
       "sol": [
        {
         "p": "Set the height equal to $15$. A ball passes most heights twice, so expect two times."
        },
        {
         "w": "$-5t^2 + 18t + 2 = 15$, so $5t^2 - 18t + 13 = 0$",
         "r": "Set $h = 15$, then move all the terms to one side.",
         "m": "M1"
        },
        {
         "w": "$(5t - 13)(t - 1) = 0$",
         "r": "Split the middle term, using $-13 \\times (-5) = 65$.",
         "m": "M1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$a = 5$, $b = -18$ and $c = 13$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$t = 1$ s and $t = 2.6$ s",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = 5t - 13$ and $q = t - 1$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot 0 4.5 0 21 | fn -5x^2+18x+2 ; 0 3.708 | ha 15 | pt 1,15 nw (1, 15) | pt 2.6,15 ne (2.6, 15) | pt 0,2 e (0, 2) | pt 3.708,0 ne (3.71, 0) | xl time (s) | yl height (m)]]",
         "c": ""
        },
        {
         "k": "The midpoint time $1.8$ s is when the ball is highest, exactly halfway between $1$ and $2.6$."
        }
       ],
       "ans": "$t = 1$ s and $t = 2.6$ s"
      }
     ],
     "marks": 7
    },
    {
     "id": "b8-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Area and speed",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "The length of a rectangle is $4$ m more than its width. Its area is $50$ m$^2$. Find the width, exactly and to $3$ significant figures.\n\n[[geo auto 220 130 | poly 0,0 9.35,0 9.35,5.35 0,5.35 | side 9.35,0 0,0 w + 4 | side 9.35,5.35 9.35,0 w | name 4.7,2.7 50 m²]]",
       "sol": [
        {
         "p": "The diagram gives the sides as $w$ and $w + 4$, so their product is the area."
        },
        {
         "w": "$w(w + 4) = 50$",
         "r": "Write the area, with $w$ the width in meters as in the diagram.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$l = w + 4$ and $w$ is the width"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "f": "[[area w 2 | w 2 | w² 2w ; 2w ?]]",
         "c": "Share $4w$ between two boxes. The missing corner is $2 \\times 2$."
        },
        {
         "w": "$w^2 + 4w + 4 = 54$, so $(w + 2)^2 = 54$",
         "r": "Add $4$ to both sides, since the coefficient of $w$ is even.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "the $x$ is $w$ and $b = 4$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$w = -2 \\pm \\sqrt{54} = -2 \\pm 3\\sqrt{6}$",
         "r": "Take both roots, then subtract $2$.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 54$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$w = 3\\sqrt{6} - 2 = 5.35$ $(5.3484\\ldots)$ m",
         "r": "Reject the negative value.",
         "m": "A1"
        },
        {
         "k": "The other side is about $9.35$ m, and $5.35 \\times 9.35$ is close to $50$."
        }
       ],
       "ans": "$3\\sqrt{6} - 2 \\approx 5.35$ m"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "The sides of a right triangle are $x$, $x + 7$ and $x + 8$. Find $x$.\n\n[[geo auto 170 200 | poly 0,0 5,0 5,12 | rt 5,0 0,0 5,12 | side 5,0 0,0 x | side 5,12 5,0 x + 7 | side 0,0 5,12 x + 8]]",
       "sol": [
        {
         "p": "The triangle is right-angled and $x + 8$ is the longest side, so the Pythagorean theorem gives an equation."
        },
        {
         "w": "$x^2 + (x + 7)^2 = (x + 8)^2$",
         "r": "Put the sides into the Pythagorean theorem.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "the legs are $x$ and $x + 7$, and $c = x + 8$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$2x^2 + 14x + 49 = x^2 + 16x + 64$, so $x^2 - 2x - 15 = 0$",
         "r": "Expand both sides, then make one side $0$.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$b = 7$ on the left and $b = 8$ on the right"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$(x - 5)(x + 3) = 0$",
         "r": "Find two numbers with product $-15$ and sum $-2$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -5$ and $q = 3$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 5$",
         "r": "Reject $-3$, because a length is positive.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x - 5$ and $q = x + 3$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "The sides are $5$, $12$ and $13$, and $25 + 144 = 169$."
        }
       ],
       "ans": "$x = 5$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "b8-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which is equal to $2\\sqrt{7}$?",
   "opts": [
    {
     "t": "$\\sqrt{28}$",
     "fb": "$2\\sqrt7 = \\sqrt4 \\times \\sqrt7$.",
     "ok": true
    },
    {
     "t": "$\\sqrt{9}$",
     "fb": "Do not add the numbers.",
     "ok": false,
     "y": "Added the $2$ to the $7$."
    },
    {
     "t": "$\\sqrt{49}$",
     "fb": "This is $7$.",
     "ok": false,
     "y": "Simplified the product into the root of the square of $7$."
    },
    {
     "t": "$\\sqrt{14}$",
     "fb": "The $2$ must be squared before it goes under the root.",
     "ok": false,
     "y": "Moved the $2$ under the root without squaring it."
    }
   ],
   "sol": [
    {
     "p": "To compare, move the whole number in front under the root."
    },
    {
     "w": "$2 = \\sqrt{4}$",
     "r": "Write $2$ as a square root."
    },
    {
     "w": "$\\sqrt{4} \\times \\sqrt{7} = \\sqrt{28}$",
     "r": "Multiply under one root.",
     "rules": [
      [
       "Product of roots",
       "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
       "$n = 2$, $a = 4$ and $b = 7$"
      ]
     ],
     "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
    },
    {
     "k": "Squaring $2\\sqrt7$ gives $4 \\times 7 = 28$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "b8-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student says $\\dfrac{6}{\\sqrt{3}} = \\sqrt{2}$. What is the correct value?",
   "opts": [
    {
     "t": "$2\\sqrt{3}$",
     "fb": "Multiply the top and the bottom by $\\sqrt3$: $\\tfrac{6\\sqrt3}{3}$.",
     "ok": true
    },
    {
     "t": "$3\\sqrt{2}$",
     "fb": "$\\sqrt3 \\times \\sqrt3 = 3$, so the root left on top is $\\sqrt3$.",
     "ok": false,
     "y": "Simplified with a different root on top than the one that appears."
    },
    {
     "t": "$2$",
     "fb": "This divides by $3$, not by $\\sqrt3$.",
     "ok": false,
     "y": "Cancelled the root as if it were not there."
    },
    {
     "t": "$\\sqrt{2}$",
     "fb": "$6$ is not $\\sqrt6$, so you cannot divide the numbers like this.",
     "ok": false,
     "y": "Divided $6$ by the number under the root."
    }
   ],
   "sol": [
    {
     "p": "The student treated $\\sqrt3$ like $3$. Clear the root from the bottom properly."
    },
    {
     "w": "$\\dfrac{6}{\\sqrt{3}} \\times \\dfrac{\\sqrt{3}}{\\sqrt{3}} = \\dfrac{6\\sqrt{3}}{3}$",
     "r": "Multiply the top and the bottom by $\\sqrt3$.",
     "rules": [
      [
       "Rationalizing a denominator",
       "$\\dfrac{a}{\\sqrt{b}} \\times \\dfrac{\\sqrt{b}}{\\sqrt{b}} = \\dfrac{a\\sqrt{b}}{b}$",
       "$a = 6$ and $b = 3$"
      ]
     ],
     "y": "The new factor equals $1$, so the value stays, and $\\sqrt{b} \\times \\sqrt{b} = b$ clears the root from the bottom."
    },
    {
     "w": "$2\\sqrt{3}$",
     "r": "Divide $6$ by $3$."
    },
    {
     "k": "Multiplying back, $2\\sqrt3 \\times \\sqrt3 = 6$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "b8-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The graph shows $y = f(x)$. How many solutions does $f(x) = 4$ have?\n\n[[plot -8 8 -6 6 | grid | -1,2,3]]",
   "opts": [
    {
     "t": "Two",
     "fb": "This is true for heights below $4$.",
     "ok": false,
     "y": "Counted the two crossings that lines below the top have."
    },
    {
     "t": "None",
     "fb": "The graph reaches the height $4$.",
     "ok": false,
     "y": "Read the highest value as out of reach."
    },
    {
     "t": "Three",
     "fb": "A line meets a parabola at most twice.",
     "ok": false,
     "y": "Expected more crossings than a parabola can give."
    },
    {
     "t": "One",
     "fb": "The highest point is $(1, 4)$, so the line $y = 4$ touches the graph once.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Draw the horizontal line at height $4$ and compare it with the top of the graph."
    },
    {
     "f": "[[plot -8 8 -6 6 | grid | -1,2,3 | ha 4 | pt 1,4 n (1, 4)]]",
     "c": "The line y = 4 touches the graph only at the vertex."
    },
    {
     "w": "Vertex $(1, 4)$",
     "r": "Read the highest point."
    },
    {
     "w": "$y = 4$ meets the graph only at $x = 1$, so one solution",
     "r": "Count the common points.",
     "rules": [
      [
       "Intersections",
       "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
       "$f(x) = 4$ where the graph meets $y = 4$"
      ]
     ],
     "y": "At a meeting point both graphs have the same height for the same input."
    },
    {
     "k": "At heights just below $4$ there are two crossings, and they merge into one at $x = 1$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b8-a-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is the first step to solve $5x^2 + 2 = 47$ with square roots?",
   "opts": [
    {
     "t": "Subtract $5$ from both sides",
     "fb": "The $5$ multiplies $x^2$.",
     "ok": false,
     "y": "Subtracted the number that multiplies $x^2$."
    },
    {
     "t": "Divide only $5x^2$ by $5$",
     "fb": "Every term must be divided.",
     "ok": false,
     "y": "Divided one term but not the others."
    },
    {
     "t": "Subtract $2$ from both sides",
     "fb": "Then divide by $5$ to isolate $x^2$.",
     "ok": true
    },
    {
     "t": "Take the square root of every term",
     "fb": "A root cannot be split over a sum.",
     "ok": false,
     "y": "Tried to take the root of each term separately."
    }
   ],
   "sol": [
    {
     "p": "The goal is to get $x^2$ alone, so remove what is added first."
    },
    {
     "w": "$5x^2 = 45$, so $x^2 = 9$",
     "r": "Subtract $2$, then divide by $5$."
    },
    {
     "w": "$x = \\pm 3$",
     "r": "Take both square roots.",
     "rules": [
      [
       "Square roots of a number",
       "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
       "$a = 9$"
      ]
     ],
     "y": "A negative number squared is positive, so both signs give back $a$."
    },
    {
     "f": "[[nl -5 5 1 | {-3} U {3}]]",
     "c": "Two numbers have the square $9$."
    },
    {
     "k": "With $x^2 = 9$ the left side is $45 + 2$, which is the $47$ we need."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b8-a-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Completing the square turns $x^2 - 2x - 8 = 0$ into which equation?",
   "opts": [
    {
     "t": "$(x + 1)^2 = 9$",
     "fb": "Half of $-2$ is $-1$.",
     "ok": false,
     "y": "Halved $-2$ but lost the minus sign."
    },
    {
     "t": "$(x - 2)^2 = 12$",
     "fb": "Halve $-2$ first.",
     "ok": false,
     "y": "Used $2$ in the bracket without halving it."
    },
    {
     "t": "$(x - 1)^2 = 9$",
     "fb": "Add $8$, then add $1$ to both sides.",
     "ok": true
    },
    {
     "t": "$(x - 1)^2 = 8$",
     "fb": "The $1$ must be added on the right too.",
     "ok": false,
     "y": "Added $1$ on the left only."
    }
   ],
   "sol": [
    {
     "p": "Move the constant across, then add the number that completes the square on both sides."
    },
    {
     "f": "[[area x −1 | x −1 | x² −x ; −x 1]]",
     "c": ""
    },
    {
     "w": "$x^2 - 2x + 1 = 8 + 1$",
     "r": "Add $8$, then add $1$ to both sides.",
     "rules": [
      [
       "Completing the square",
       "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
       "$b = -2$"
      ]
     ],
     "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
    },
    {
     "w": "$(x - 1)^2 = 9$",
     "r": "Write the left side as a square."
    },
    {
     "k": "Expanding gives $x^2 - 2x - 8 = 0$ again."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "b8-a-s-m6",
   "type": "mcq",
   "kind": "First step",
   "stem": "You want to use the quadratic formula for $x(x + 3) = 5$. What do you do first?",
   "opts": [
    {
     "t": "Set $x = 5$ and $x + 3 = 5$",
     "fb": "This works only when the product is $0$.",
     "ok": false,
     "y": "Used the zero product property in the wrong place."
    },
    {
     "t": "Take the square root of both sides",
     "fb": "The left side is not a square.",
     "ok": false,
     "y": "Chose a method that does not fit."
    },
    {
     "t": "Use $a = 1$, $b = 3$ and $c = 5$",
     "fb": "The $5$ must move to the other side, and its sign changes.",
     "ok": false,
     "y": "Read $c$ before one side was $0$."
    },
    {
     "t": "Write it as $x^2 + 3x - 5 = 0$",
     "fb": "Then $a = 1$, $b = 3$ and $c = -5$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The formula works for $ax^2 + bx + c = 0$, so make one side $0$ before you read the numbers."
    },
    {
     "w": "$x^2 + 3x = 5$",
     "r": "Expand the bracket.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$x$ times $x$ and $x$ times $3$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "w": "$x^2 + 3x - 5 = 0$",
     "r": "Subtract $5$ from both sides.",
     "rules": [
      [
       "Standard form",
       "terms in order from the greatest power to the least",
       "$a = 1$, $b = 3$, $c = -5$"
      ]
     ],
     "y": "Adding in a different order does not change the value, and this order puts the leading term first."
    },
    {
     "k": "The formula then gives $x \\approx 1.19$, and $1.19(1.19 + 3) \\approx 4.99$, close to $5$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b8-a-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which equation has two real solutions?",
   "opts": [
    {
     "t": "$x^2 + 6x + 9 = 0$",
     "fb": "$36 - 36 = 0$, so there is one solution.",
     "ok": false,
     "y": "Picked an equation with a repeated root."
    },
    {
     "t": "$x^2 + 3x - 1 = 0$",
     "fb": "$9 + 4 = 13$ is positive.",
     "ok": true
    },
    {
     "t": "$x^2 + 3x + 4 = 0$",
     "fb": "$9 - 16 = -7$ is negative.",
     "ok": false,
     "y": "Picked a negative discriminant."
    },
    {
     "t": "$x^2 + 5 = 0$",
     "fb": "$0 - 20 = -20$ is negative.",
     "ok": false,
     "y": "Missed that a negative number cannot be the square in $x^2 = -5$."
    }
   ],
   "sol": [
    {
     "p": "Two real solutions means a positive discriminant, so test each equation."
    },
    {
     "w": "$3^2 - 4(1)(-1) = 13$",
     "r": "Find the discriminant of $x^2 + 3x - 1 = 0$.",
     "rules": [
      [
       "Discriminant test",
       "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
       "$a = 1$, $b = 3$ and $c = -1$"
      ]
     ],
     "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
    },
    {
     "w": "$13 > 0$, so there are two real solutions",
     "r": "Compare with $0$."
    },
    {
     "k": "The graph of $x^2 + 3x - 1$ opens upward and is at $-1$ when $x = 0$, so it crosses the axis twice."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b8-a-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What can you read from $f(x) = (x - 4)^2 - 9$ without any more working?",
   "opts": [
    {
     "t": "The least value of $f$ is $-9$",
     "fb": "The square is never negative, so $-9$ is the lowest.",
     "ok": true
    },
    {
     "t": "The $y$-intercept is $-9$",
     "fb": "Put $x = 0$ into the rule.",
     "ok": false,
     "y": "The $-9$ is the constant only in standard form. Here $f(0) = 7$."
    },
    {
     "t": "The greatest value of $f$ is $-9$",
     "fb": "Does this graph open upward or downward?",
     "ok": false,
     "y": "The vertex is right, but with $a = 1$ it is the lowest point."
    },
    {
     "t": "The zeros are $4$ and $-9$",
     "fb": "Put $x = 4$ into the rule.",
     "ok": false,
     "y": "Read the numbers as if this were intercept form."
    }
   ],
   "sol": [
    {
     "p": "Recognize the form first. Each form shows one feature directly."
    },
    {
     "f": "[[plot -1 9 -11 8 | grid | fn (x-4)^2-9 | pt 4,-9 e (4, −9)]]",
     "c": "The vertex is the lowest point."
    },
    {
     "w": "This is vertex form, with vertex $(4, -9)$",
     "r": "Compare with the general form.",
     "rules": [
      [
       "Vertex form",
       "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
       "$a = 1$, $h = 4$, $k = -9$"
      ]
     ],
     "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
    },
    {
     "w": "The graph opens upward, so $-9$ is the least value",
     "r": "Use the sign of $a$.",
     "rules": [
      [
       "Which way a parabola opens",
       "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
       "$a = 1$ is positive"
      ]
     ],
     "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
    },
    {
     "k": "$f(3)$ and $f(5)$ are both $-8$, a little higher than $-9$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "b8-a-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is the axis of symmetry of $y = -5(x + 2)(x - 10)$?",
   "opts": [
    {
     "t": "$x = -5$",
     "fb": "$-5$ is the stretch factor.",
     "ok": false,
     "y": "Read the factor in front as the axis."
    },
    {
     "t": "$x = -4$",
     "fb": "The intercepts are $-2$ and $10$, not $2$ and $-10$.",
     "ok": false,
     "y": "Changed both signs of the intercepts."
    },
    {
     "t": "$x = 4$",
     "fb": "Halfway between $-2$ and $10$.",
     "ok": true
    },
    {
     "t": "$x = 6$",
     "fb": "This is half of the distance between the intercepts.",
     "ok": false,
     "y": "Took the distance between intercepts and halved it."
    }
   ],
   "sol": [
    {
     "p": "Read the two intercepts from the factors, then find the middle."
    },
    {
     "f": "[[plot -4 12 -40 210 | fn -5(x+2)(x-10) | va 4 | pt -2,0 nw −2 | pt 10,0 ne 10]]",
     "c": ""
    },
    {
     "w": "The intercepts are $-2$ and $10$",
     "r": "Set each factor equal to $0$.",
     "rules": [
      [
       "Intercept form",
       "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
       "$p = -2$ and $q = 10$"
      ]
     ],
     "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
    },
    {
     "w": "$x = \\dfrac{-2 + 10}{2} = 4$",
     "r": "Average the two.",
     "rules": [
      [
       "Symmetry of a parabola",
       "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
       "$p = -2$ and $q = 10$"
      ]
     ],
     "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
    },
    {
     "k": "The middle $4$ is $6$ units from each intercept."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "b8-a-s-m10",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which method is quickest for $(x - 7)^2 = 12$?",
   "opts": [
    {
     "t": "Expand, then factor",
     "fb": "The result does not factor with integers.",
     "ok": false,
     "y": "Undoes a square that is ready to be rooted."
    },
    {
     "t": "Cross multiply",
     "fb": "There is no proportion.",
     "ok": false,
     "y": "Needs one fraction on each side, and there is none."
    },
    {
     "t": "Divide by $x$",
     "fb": "That loses structure and does not isolate $x$.",
     "ok": false,
     "y": "Spreads $x$ through both sides without isolating it."
    },
    {
     "t": "Take square roots of both sides",
     "fb": "The square is already isolated.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Look for what is already alone: here it is the whole square."
    },
    {
     "f": "[[plot 0 14 -3 20 | fn (x-7)^2 | dash 0,12 | pt 3.536,12 sw | pt 10.464,12 se]]",
     "c": "The solutions are the same distance on each side of 7."
    },
    {
     "w": "$x - 7 = \\pm\\sqrt{12}$",
     "r": "Take both square roots.",
     "rules": [
      [
       "Square roots of a number",
       "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
       "the squared quantity is $x - 7$, and it equals $12$"
      ]
     ],
     "y": "A negative number squared is positive, so both signs give back $a$."
    },
    {
     "w": "$x - 7 = \\pm 2\\sqrt{3}$",
     "r": "Simplify the root.",
     "rules": [
      [
       "Product of roots",
       "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
       "$\\sqrt{12} = \\sqrt{4 \\times 3}$"
      ]
     ],
     "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
    },
    {
     "w": "$x = 7 \\pm 2\\sqrt{3}$",
     "r": "Add $7$ to both sides."
    },
    {
     "k": "The two answers add to $14$, so they sit evenly around $7$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "b8-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Simplify",
   "stem": "Simplify. $x$ is positive.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$\\sqrt{75x^2}$",
     "sol": [
      {
       "p": "Split $75x^2$ into a square part and what is left."
      },
      {
       "w": "$\\sqrt{25 \\times 3 \\times x^2}$",
       "r": "Find the square factors.",
       "m": "M1"
      },
      {
       "w": "$5x\\sqrt{3}$",
       "r": "Take out $\\sqrt{25} = 5$ and $\\sqrt{x^2} = x$.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$n = 2$, with the squares $25$ and $x^2$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "k": "With $x = 2$ both forms are about $17.32$."
      }
     ],
     "ans": "$5x\\sqrt{3}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$\\sqrt{\\dfrac{32}{49}}$",
     "sol": [
      {
       "p": "The bottom is a square, so split the root and simplify the top."
      },
      {
       "w": "$\\dfrac{\\sqrt{16 \\times 2}}{\\sqrt{49}}$",
       "r": "Take the root of the top and of the bottom.",
       "m": "M1",
       "rules": [
        [
         "Quotient of roots",
         "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
         "$n = 2$, $a = 32$ and $b = 49$"
        ]
       ],
       "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
      },
      {
       "w": "$\\dfrac{4\\sqrt{2}}{7}$",
       "r": "Put in $\\sqrt{16} = 4$ and $\\sqrt{49} = 7$.",
       "m": "A1"
      },
      {
       "k": "Square it: $\\tfrac{16 \\times 2}{49} = \\tfrac{32}{49}$."
      }
     ],
     "ans": "$\\dfrac{4\\sqrt{2}}{7}$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "b8-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Clear the roots",
   "stem": "Write each with a rational denominator, in simplest form.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$\\dfrac{15}{\\sqrt{5}}$",
     "sol": [
      {
       "p": "One root below is cleared by multiplying by itself."
      },
      {
       "w": "$\\dfrac{15\\sqrt{5}}{5}$",
       "r": "Multiply top and bottom by $\\sqrt{5}$.",
       "m": "M1",
       "rules": [
        [
         "Rationalizing a denominator",
         "$\\dfrac{a}{\\sqrt{b}} \\times \\dfrac{\\sqrt{b}}{\\sqrt{b}} = \\dfrac{a\\sqrt{b}}{b}$",
         "$a = 15$, $b = 5$"
        ]
       ],
       "y": "The new factor equals $1$, so the value stays, and $\\sqrt{b} \\times \\sqrt{b} = b$ clears the root from the bottom."
      },
      {
       "w": "$3\\sqrt{5}$",
       "r": "Divide $15$ by $5$.",
       "m": "A1"
      },
      {
       "k": "Squaring both gives $45$."
      }
     ],
     "ans": "$3\\sqrt{5}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "$\\dfrac{6}{\\sqrt{7} + 1}$",
     "sol": [
      {
       "p": "The bottom has two terms, so use its conjugate."
      },
      {
       "w": "$\\dfrac{6(\\sqrt{7} - 1)}{(\\sqrt{7} + 1)(\\sqrt{7} - 1)}$",
       "r": "Multiply by the conjugate.",
       "m": "M1",
       "rules": [
        [
         "Rationalizing with a conjugate",
         "multiply top and bottom by the conjugate: $(p + q)(p - q) = p^2 - q^2$",
         "$p = \\sqrt{7}$, $q = 1$"
        ]
       ],
       "y": "The new factor equals $1$, so the value stays. The two middle terms cancel, which leaves only the squares, and squaring removes a square root."
      },
      {
       "w": "$\\dfrac{6(\\sqrt{7} - 1)}{6}$",
       "r": "Expand the bottom.",
       "m": "A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = \\sqrt{7}$, $b = 1$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$\\sqrt{7} - 1$",
       "r": "Cancel the $6$.",
       "m": "A1"
      },
      {
       "k": "Multiplying back, $(\\sqrt{7} - 1)(\\sqrt{7} + 1) = 6$."
      }
     ],
     "ans": "$\\sqrt{7} - 1$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "b8-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "From a graph",
   "stem": "The graph shows $y = f(x)$.\n\n[[plot -8 8 -6 6 | grid | 0.5,2,-2.5]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write the zeros, the axis of symmetry and the minimum value.",
     "sol": [
      {
       "p": "Read where the graph crosses the $x$-axis, then use symmetry and the lowest point."
      },
      {
       "w": "$x = -5$ and $x = 1$",
       "r": "Read the $x$-intercepts.",
       "m": "A1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         ""
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$x = -2$",
       "r": "Average the two zeros.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$p = -5$ and $q = 1$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "$-4.5$",
       "r": "Read the height of the vertex, halfway between $-4$ and $-5$.",
       "m": "A1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "it opens upward, so this is the least value"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "k": "The graph's formula $\\tfrac12 x^2 + 2x - \\tfrac52$ gives $2 - 4 - 2.5 = -4.5$ at $x = -2$."
      }
     ],
     "ans": "$-5$ and $1$; $x = -2$; $-4.5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For which values of $k$ does $f(x) = k$ have no solution?",
     "sol": [
      {
       "p": "A line $y = k$ misses the graph only when it lies under the lowest point."
      },
      {
       "w": "The least value of $f$ is $-4.5$",
       "r": "Compare the line $y = k$ with the vertex.",
       "m": "M1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "the graph opens upward"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$k < -4.5$",
       "r": "At $k = -4.5$ there is still one solution.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 8 -6 6 | grid | 0.5,2,-2.5 | pt -5,0 sw (−5, 0) | pt 1,0 se (1, 0) | pt -2,-4.5 s (−2, −4.5)]]",
       "c": ""
      },
      {
       "k": "For instance $k = -5$ lies under the whole curve, while $k = -4$ cuts it twice."
      }
     ],
     "ans": "$k < -4.5$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b8-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Square roots",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $3(x + 1)^2 = 60$. Give exact answers.",
     "sol": [
      {
       "p": "Get the squared bracket alone, then take both square roots."
      },
      {
       "w": "$(x + 1)^2 = 20$",
       "r": "Divide both sides by $3$.",
       "m": "M1"
      },
      {
       "w": "$x + 1 = \\pm\\sqrt{20} = \\pm 2\\sqrt{5}$",
       "r": "Take both square roots and simplify.",
       "m": "M1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "the squared quantity is $x + 1$ and $a = 20$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −7 | seg 1,-0.15 1,0.15 | name 1,-0.65 −6 | seg 2,-0.15 2,0.15 | name 2,-0.65 −5 | seg 3,-0.15 3,0.15 | name 3,-0.65 −4 | seg 4,-0.15 4,0.15 | name 4,-0.65 −3 | seg 5,-0.15 5,0.15 | name 5,-0.65 −2 | seg 6,-0.15 6,0.15 | name 6,-0.65 −1 | seg 7,-0.15 7,0.15 | name 7,-0.65 0 | seg 8,-0.15 8,0.15 | name 8,-0.65 1 | seg 9,-0.15 9,0.15 | name 9,-0.65 2 | seg 10,-0.15 10,0.15 | name 10,-0.65 3 | seg 11,-0.15 11,0.15 | name 11,-0.65 4 | seg 12,-0.15 12,0.15 | name 12,-0.65 5 | arr 6,0.75 10.472,0.75 | name 8.236,1.25 2√5 | dot 6,0 | dot 10.472,0 | dot 1.528,0 | arr 6,0.75 1.528,0.75 | name 3.764,1.25 2√5]]",
       "c": "$x$ is $2\\sqrt{5}$ away from $-1$, on either side."
      },
      {
       "w": "$x = -1 \\pm 2\\sqrt{5}$",
       "r": "Subtract $1$ from both sides.",
       "m": "A1"
      },
      {
       "k": "Since $(\\pm 2\\sqrt5)^2 = 20$, the left side is $3 \\times 20 = 60$."
      }
     ],
     "ans": "$x = -1 \\pm 2\\sqrt{5}$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Write the greater solution to $1$ decimal place.",
     "sol": [
      {
       "p": "The greater value comes from adding the positive root."
      },
      {
       "w": "$-1 + 2\\sqrt{5} = 3.5$ $(3.4721\\ldots)$",
       "r": "Evaluate with the plus sign.",
       "m": "A1"
      },
      {
       "k": "$3 \\times 4.4721^2$ is close to $60$, so the value fits."
      }
     ],
     "ans": "$3.5$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b8-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Complete the square",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $x^2 + 12x + 8 = 0$ by completing the square.",
     "sol": [
      {
       "p": "Half of $12$ is a whole number, so completing the square is neat."
      },
      {
       "f": "[[area x 6 | x 6 | x² 6x ; 6x 36]]",
       "c": ""
      },
      {
       "w": "$x^2 + 12x = -8$",
       "r": "Subtract $8$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$x^2 + 12x + 36 = -8 + 36$",
       "r": "Add the square of half of $12$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = 12$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$(x + 6)^2 = 28$",
       "r": "Write the left side as a square.",
       "m": "A1"
      },
      {
       "w": "$x = -6 \\pm \\sqrt{28} = -6 \\pm 2\\sqrt{7}$",
       "r": "Take both roots, subtract $6$, and simplify.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$a = 28$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "k": "Their product is $36 - 28 = 8$, the constant term."
      }
     ],
     "ans": "$x = -6 \\pm 2\\sqrt{7}$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "b8-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "The formula",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $4x^2 + 5x - 3 = 0$ to $3$ significant figures.",
     "sol": [
      {
       "p": "The answers are wanted as decimals and the trinomial does not factor, so use the formula or a graph."
      },
      {
       "h": "Method 1: Quadratic formula"
      },
      {
       "w": "$x = \\dfrac{-5 \\pm \\sqrt{5^2 - 4(4)(-3)}}{2(4)}$",
       "r": "Substitute into the formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 4$, $b = 5$ and $c = -3$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{-5 \\pm \\sqrt{73}}{8}$",
       "r": "Work out $25 + 48 = 73$.",
       "m": "A1"
      },
      {
       "w": "$x = 0.443$ $(0.44300\\ldots)$",
       "r": "Use the plus sign.",
       "m": "A1"
      },
      {
       "w": "$x = -1.69$ $(-1.6930\\ldots)$",
       "r": "Use the minus sign.",
       "m": "A1"
      },
      {
       "h": "Method 2: Graphing calculator"
      },
      {
       "w": "$y = 4x^2 + 5x - 3$",
       "r": "Graph the left side.",
       "m": "M1"
      },
      {
       "w": "G-Solv, then ROOT",
       "r": "Find where the graph meets the $x$-axis.",
       "m": "M1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "each $x$-intercept is a solution"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$x = -1.69$ $(-1.6930\\ldots)$",
       "r": "Read the first root.",
       "m": "A1"
      },
      {
       "w": "$x = 0.443$ $(0.44300\\ldots)$",
       "r": "Move right to the second root.",
       "m": "A1"
      },
      {
       "f": "[[plot -3 2 -6 6 | fn 4x^2+5x-3 | pt 0.443,0 se 0.443 | pt -1.693,0 sw −1.69]]",
       "c": ""
      },
      {
       "k": "The roots add to about $-1.25$, which is $-\\tfrac54$."
      }
     ],
     "ans": "$x = 0.443$ or $x = -1.69$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b8-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "One, two or none",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the number of real solutions of $3x^2 + 2 = 4x$.",
     "sol": [
      {
       "p": "Get $0$ on one side, then find the discriminant."
      },
      {
       "w": "$3x^2 - 4x + 2 = 0$",
       "r": "Subtract $4x$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Standard form",
         "terms in order from the greatest power to the least",
         "$a = 3$, $b = -4$, $c = 2$"
        ]
       ],
       "y": "Adding in a different order does not change the value, and this order puts the leading term first."
      },
      {
       "w": "$(-4)^2 - 4(3)(2) = -8$",
       "r": "Substitute into $b^2 - 4ac$.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 3$, $b = -4$, $c = 2$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "No real solution",
       "r": "The discriminant is negative.",
       "m": "A1"
      },
      {
       "k": "The graph of $y = 3x^2 - 4x + 2$ has its lowest point at $x = \\dfrac23$, with height $\\dfrac23$, so it stays above the axis."
      }
     ],
     "ans": "No real solution"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The equation $x^2 + 10x + c = 0$ has exactly one real solution. Find $c$.",
     "sol": [
      {
       "p": "\"Exactly one\" means that the discriminant is $0$."
      },
      {
       "w": "$10^2 - 4(1)c = 0$",
       "r": "Set the discriminant equal to $0$.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = 10$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$c = 25$",
       "r": "Solve $100 = 4c$.",
       "m": "A1"
      },
      {
       "k": "$x^2 + 10x + 25 = (x + 5)^2$, which is $0$ only at $x = -5$."
      }
     ],
     "ans": "$c = 25$"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b8-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Change the form",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Write $y = 4x^2 + 8x - 1$ in vertex form.",
     "sol": [
      {
       "p": "A leading coefficient of $4$ is taken out of the $x$ terms first."
      },
      {
       "h": "Method 1: Complete the square"
      },
      {
       "w": "$y = 4(x^2 + 2x) - 1$",
       "r": "Take $4$ out of the first two terms.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$4(x^2 + 2x) = 4x^2 + 8x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$y = 4(x^2 + 2x + 1 - 1) - 1$",
       "r": "Halve $2$, square it, and add and subtract $1$.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = 2$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$y = 4(x + 1)^2 - 4 - 1$",
       "r": "Multiply $-1$ by $4$.",
       "m": "A1"
      },
      {
       "w": "$y = 4(x + 1)^2 - 5$",
       "r": "Combine the numbers.",
       "m": "A1"
      },
      {
       "h": "Method 2: Find the vertex first"
      },
      {
       "w": "$x = -\\dfrac{8}{2(4)} = -1$",
       "r": "Find the axis.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = 4$ and $b = 8$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$y = 4(-1)^2 + 8(-1) - 1$",
       "r": "Substitute $x = -1$.",
       "m": "M1"
      },
      {
       "w": "$y = 4 - 8 - 1 = -5$",
       "r": "Work out each term.",
       "m": "A1"
      },
      {
       "w": "$y = 4(x + 1)^2 - 5$",
       "r": "Use the factor $4$ with the vertex $(-1, -5)$.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "vertex $(-1, -5)$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "f": "[[plot -4 2 -6 8 | fn 4(x+1)^2-5 | pt -1,-5 se (−1, −5)]]",
       "c": ""
      },
      {
       "k": "At $x = 0$ the new form gives $4 - 5 = -1$, the original constant."
      }
     ],
     "ans": "$y = 4(x + 1)^2 - 5$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "b8-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Standard form",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 5,
     "text": "Find the axis, the vertex, the $y$-intercept and its reflection for $y = x^2 - 6x + 4$. Then draw the graph.",
     "sol": [
      {
       "p": "Standard form gives the axis, and the other points follow from it."
      },
      {
       "w": "$x = -\\dfrac{-6}{2(1)} = 3$",
       "r": "Find the axis.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = 1$ and $b = -6$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$y = 3^2 - 6(3) + 4 = -5$",
       "r": "Find the height of the vertex.",
       "m": "M1"
      },
      {
       "w": "Vertex $(3, -5)$",
       "r": "Write both coordinates.",
       "m": "A1"
      },
      {
       "w": "$(0, 4)$ and $(6, 4)$",
       "r": "Use the constant, then reflect across $x = 3$.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "the axis is $x = 3$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "[[plot -2 8 -6 7 | grid | fn x^2-6x+4 | va 3 | pt 3,-5 se (3, −5) | pt 0,4 w (0, 4) | pt 6,4 e (6, 4)]]",
       "r": "Draw a smooth curve through the points.",
       "m": "A1"
      },
      {
       "k": "The reflected point is on the curve: $36 - 36 + 4$ comes back to the $y$-intercept height $4$."
      }
     ],
     "ans": "$x = 3$; $(3, -5)$; $(0, 4)$; $(6, 4)$"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "b8-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "A sports field",
   "stem": "A field is $80$ m by $50$ m. A path of equal width $x$ m is built all around the outside. The total area of the field and path is $4600$ m$^2$.\n\n[[geo auto 280 190 | poly 0,0 90,0 90,60 0,60 | part 5,5 85,5 85,55 5,55 | side 5,5 85,5 80 m | side 85,5 85,55 50 m | name 45,2.5 x | name 45,30 field]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation for $x$ in the form $ax^2 + bx + c = 0$.",
     "sol": [
      {
       "p": "The path adds its width to both ends of each side of the field."
      },
      {
       "f": "[[geo auto 290 210 | poly 0,0 90,0 90,60 0,60 | part 8,8 82,8 82,52 8,52 | name 45,30 field | dim 8,0 0,0 x | dim 82,0 8,0 80 | dim 90,0 82,0 x | dim 90,8 90,0 x | dim 90,52 90,8 50 | dim 90,60 90,52 x | seg 4,-10.552 4,-10.552 | seg 45,-10.552 45,-10.552 | seg 86,-10.552 86,-10.552 | seg 100.552,4 100.552,4 | seg 100.552,30 100.552,30 | seg 100.552,56 100.552,56]]",
       "c": "The path adds $x$ at both ends of each side."
      },
      {
       "w": "$(80 + 2x)(50 + 2x) = 4600$",
       "r": "Write the area of the larger rectangle.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = 80 + 2x$ and $w = 50 + 2x$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$4x^2 + 260x - 600 = 0$",
       "r": "Expand, then subtract $4600$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each term of one bracket takes both of the other"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "n": "Dividing by $4$ gives $x^2 + 65x - 150 = 0$, which is also correct."
      },
      {
       "k": "At $x = 0$ the outer area is $4000$, and $-600$ is how far that is below $4600$."
      }
     ],
     "ans": "$4x^2 + 260x - 600 = 0$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the width of the path to $3$ significant figures.",
     "sol": [
      {
       "p": "The equation has large numbers, so divide by $4$ first and then solve."
      },
      {
       "h": "Method 1: Quadratic formula"
      },
      {
       "w": "$x = \\dfrac{-65 \\pm \\sqrt{65^2 - 4(1)(-150)}}{2(1)}$",
       "r": "Divide by $4$, then substitute.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = 65$ and $c = -150$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{-65 \\pm \\sqrt{4825}}{2}$",
       "r": "Work out $4225 + 600 = 4825$.",
       "m": "A1"
      },
      {
       "w": "$x = 2.23$ $(2.2311\\ldots)$ m",
       "r": "Reject the negative value, because a width is positive.",
       "m": "A1"
      },
      {
       "h": "Method 2: Graphing calculator"
      },
      {
       "w": "$y = x^2 + 65x - 150$",
       "r": "Graph the left side near $x = 0$.",
       "m": "M1"
      },
      {
       "w": "$x = 2.23$ $(2.2311\\ldots)$",
       "r": "Use G-Solv, then ROOT.",
       "m": "A1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "the positive $x$-intercept is the width"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "Width $2.23$ m",
       "r": "Ignore the negative root.",
       "m": "A1"
      },
      {
       "k": "The outside is about $84.46$ by $54.46$ m, an area close to $4600$ m$^2$."
      }
     ],
     "ans": "$2.23$ m"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "b8-a-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "One equation, three methods",
   "stem": "Consider $x^2 - 6x + k = 0$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve it when $k = 5$ by factoring.",
     "sol": [
      {
       "p": "With $k = 5$, the trinomial factors with whole numbers."
      },
      {
       "w": "$(x - 1)(x - 5) = 0$",
       "r": "Find two numbers with product $5$ and sum $-6$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -1$ and $q = -5$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 1$ or $x = 5$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x - 1$ and $q = x - 5$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "At $x = 1$: $1 - 6 + 5 = 0$, and at $5$: $25 - 30 + 5 = 0$."
      }
     ],
     "ans": "$x = 1$ or $x = 5$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve it when $k = 1$ by completing the square.",
     "sol": [
      {
       "p": "With $k = 1$ there are no whole-number factors, but half of $-6$ is neat."
      },
      {
       "w": "$x^2 - 6x + 9 = -1 + 9$",
       "r": "Subtract $1$, then add $9$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = -6$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$(x - 3)^2 = 8$",
       "r": "Write the left side as a square.",
       "m": "A1"
      },
      {
       "w": "$x = 3 \\pm \\sqrt{8} = 3 \\pm 2\\sqrt{2}$",
       "r": "Take both roots, add $3$, and simplify.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$a = 8$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "k": "The two roots add to $6$ and multiply to $9 - 8 = 1$."
      }
     ],
     "ans": "$x = 3 \\pm 2\\sqrt{2}$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "For which values of $k$ are there two, one and no real solutions?",
     "sol": [
      {
       "p": "The number of solutions depends on the sign of the discriminant, which now contains $k$."
      },
      {
       "w": "$(-6)^2 - 4(1)(k) = 36 - 4k$",
       "r": "Find the discriminant.",
       "m": "M1"
      },
      {
       "w": "Two solutions if $36 - 4k > 0$, so $k < 9$",
       "r": "Solve for $k$, turning the symbol when you divide by $-4$.",
       "m": "A1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = -6$ and $c = k$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "One if $k = 9$, and none if $k > 9$",
       "r": "Use zero and negative values of the discriminant.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 7 -6 10 | fn x^2-6x+5 | fd x^2-6x+9 | fd x^2-6x+13 | tag 3,-4 s k = 5 | tag 3,0 n k = 9 | tag 3,4 n k = 13]]",
       "c": ""
      },
      {
       "k": "The graph $y = x^2 - 6x + k$ has its lowest point at height $k - 9$, so this agrees."
      }
     ],
     "ans": "Two for $k < 9$, one for $k = 9$, none for $k > 9$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Show that the two solutions always add to $6$.",
     "sol": [
      {
       "p": "Write both solutions with the $\\pm$ sign and add them, so the root parts can cancel."
      },
      {
       "w": "$x = \\dfrac{6 \\pm \\sqrt{36 - 4k}}{2} = 3 \\pm \\dfrac{\\sqrt{36 - 4k}}{2}$",
       "r": "Solve in general.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -6$ and $c = k$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "Sum $= 3 + 3 = 6$",
       "r": "Add the $+$ solution and the $-$ solution.",
       "m": "A1"
      },
      {
       "k": "Parts (a) and (b) agree: $1 + 5 = 6$, and $(3 + 2\\sqrt2) + (3 - 2\\sqrt2) = 6$."
      }
     ],
     "ans": "$3 + 3 = 6$ (AG)"
    }
   ],
   "marks": 10,
   "pages": [
    5,
    7,
    10
   ],
   "calc": true
  },
  {
   "id": "b8-a-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "A fountain",
   "stem": "Water from a fountain has height $h = -x^2 + 4x + 5$ meters at horizontal distance $x$ meters.\n\n[[plot 0 6 0 11 | fn -x^2+4x+5 ; 0 5 | xl distance x (m) | yl height h (m) | noxt | noyt]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "At what distance does the water land?",
     "sol": [
      {
       "p": "Landing means height zero, so solve for where the curve meets the ground."
      },
      {
       "w": "$-(x^2 - 4x - 5) = -(x - 5)(x + 1) = 0$",
       "r": "Take out $-1$, then factor.",
       "m": "M1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "the ground is $h = 0$"
        ],
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -5$, $q = 1$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis.\nMultiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 5$ m",
       "r": "A distance behind the fountain, $-1$, is rejected.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "either bracket may be zero"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot 0 6 0 11 | fn -x^2+4x+5 ; 0 5 | pt 5,0 ne (5, 0) | xl distance x (m) | yl height h (m)]]",
       "c": ""
      },
      {
       "k": "At $x = 5$ the height is $-25 + 20 + 5 = 0$."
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
       "p": "Rewrite the height as a number minus a square, so the largest value can be read."
      },
      {
       "w": "$h = -(x^2 - 4x) + 5$",
       "r": "Take $-1$ out of the first two terms.",
       "m": "M1"
      },
      {
       "w": "$h = -(x^2 - 4x + 4 - 4) + 5 = -(x - 2)^2 + 9$",
       "r": "Add and subtract $4$ inside.",
       "m": "A1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "half of $-4$ is $-2$"
        ],
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "the vertex is $(2, 9)$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$.\n$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$9$ m",
       "r": "The square is never negative, so it can only lower $9$.",
       "m": "A1",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$(x - 2)^2 \\ge 0$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "n": "Check with $x = -\\tfrac{b}{2a} = 2$ and $h = -4 + 8 + 5 = 9$."
      },
      {
       "f": "[[plot 0 6 0 11 | fn -x^2+4x+5 ; 0 5 | pt 2,9 n (2, 9) | xl distance x (m) | yl height h (m)]]",
       "c": ""
      },
      {
       "k": "Heights at $x = 1$ and $x = 3$ are both $8$, a little under the top."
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
       "p": "Set the height equal to the height of the sign and solve."
      },
      {
       "h": "Method 1: Factor"
      },
      {
       "w": "$-x^2 + 4x + 5 = 8$, so $-x^2 + 4x - 3 = 0$",
       "r": "Make one side zero.",
       "m": "M1"
      },
      {
       "w": "$x^2 - 4x + 3 = 0$, so $(x - 1)(x - 3) = 0$",
       "r": "Change all signs, then factor.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -1$, $q = -3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 1$ m and $x = 3$ m",
       "r": "Both lie on the path of the water.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "there are two brackets"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "h": "Method 2: Use the completed square"
      },
      {
       "w": "$-(x - 2)^2 + 9 = 8$",
       "r": "Use the form found before.",
       "m": "M1"
      },
      {
       "w": "$(x - 2)^2 = 1$, so $x - 2 = \\pm 1$",
       "r": "Isolate the square and take both roots.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "the number is $1$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$x = 3$ m and $x = 1$ m",
       "r": "Add $2$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 6 0 11 | fn -x^2+4x+5 ; 0 5 | ha 8 | pt 1,8 nw 1 | pt 3,8 ne 3 | xl distance x (m) | yl height h (m)]]",
       "c": ""
      },
      {
       "k": "The two distances are equally far from the highest point at $2$."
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
       "p": "Compare the wanted height with the greatest height."
      },
      {
       "w": "The greatest height is $9$ m",
       "r": "Read it from the completed square.",
       "m": "M1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "this one opens downward"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$10 > 9$, so the water cannot reach $10$ m",
       "r": "Solving for $10$ would need $(x - 2)^2 = -1$.",
       "m": "R1",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "no real number squares to $-1$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "k": "The discriminant of $-x^2 + 4x - 5 = 0$ is $-4$, so there is no real distance."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 10,
   "pages": [
    3,
    8,
    10
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "b8-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which expression is **not** equal to $\\sqrt{48}$?",
   "opts": [
    {
     "t": "$16\\sqrt{3}$",
     "fb": "$16$ is the square factor. Its root, $4$, comes outside.",
     "ok": true
    },
    {
     "t": "$\\sqrt{16} \\times \\sqrt{3}$",
     "fb": "Multiply the numbers under the roots.",
     "ok": false,
     "y": "This is the first step of simplifying $\\sqrt{48}$, so it is equal."
    },
    {
     "t": "$4\\sqrt{3}$",
     "fb": "Square it: $16 \\times 3 = 48$.",
     "ok": false,
     "y": "This is the simplest form of $\\sqrt{48}$, so it is equal."
    },
    {
     "t": "$2\\sqrt{12}$",
     "fb": "Square it: $4 \\times 12 = 48$.",
     "ok": false,
     "y": "This is equal, but it is not finished, because $12$ still has a square factor."
    }
   ],
   "sol": [
    {
     "p": "All four numbers are positive, so square each one. The odd one out does not give $48$."
    },
    {
     "w": "$\\left(16\\sqrt{3}\\right)^2 = 256 \\times 3 = 768$",
     "r": "Square the number outside and the root separately.",
     "rules": [
      [
       "Power of a product",
       "$(ab)^n = a^n b^n$",
       "$a = 16$, $b = \\sqrt{3}$, $n = 2$"
      ]
     ],
     "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
    },
    {
     "w": "$\\sqrt{48} = \\sqrt{16} \\times \\sqrt{3} = 4\\sqrt{3}$",
     "r": "Take the root of the square factor.",
     "rules": [
      [
       "Product of roots",
       "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
       "$48 = 16 \\times 3$"
      ]
     ],
     "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
    },
    {
     "k": "$\\sqrt{48}$ is just below $\\sqrt{49} = 7$, but $16\\sqrt{3}$ is more than $16$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "b8-b-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is $\\sqrt{50} - \\sqrt{8}$ in simplest form?",
   "opts": [
    {
     "t": "$21\\sqrt{2}$",
     "fb": "Take the square root of the square factor.",
     "ok": false,
     "y": "Took $25$ and $4$ outside without taking their roots."
    },
    {
     "t": "$3$",
     "fb": "Keep the root when you combine like radicals.",
     "ok": false,
     "y": "Subtracted $5 - 2$ but dropped the $\\sqrt{2}$ that was being counted."
    },
    {
     "t": "$\\sqrt{42}$",
     "fb": "A root cannot be split over a difference.",
     "ok": false,
     "y": "Subtracted under one root. For example, $\\sqrt{25} - \\sqrt{9} = 2$, not $\\sqrt{16}$."
    },
    {
     "t": "$3\\sqrt{2}$",
     "fb": "$5\\sqrt{2} - 2\\sqrt{2} = 3\\sqrt{2}$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The two roots look different, but each hides the same smaller root. Simplify before you subtract."
    },
    {
     "w": "$\\sqrt{25 \\times 2} - \\sqrt{4 \\times 2} = 5\\sqrt{2} - 2\\sqrt{2}$",
     "r": "Take the square factor out of each root.",
     "rules": [
      [
       "Product of roots",
       "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
       "$50 = 25 \\times 2$ and $8 = 4 \\times 2$"
      ]
     ],
     "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
    },
    {
     "w": "$= 3\\sqrt{2}$",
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
     "k": "By decimals, $7.07 - 2.83 = 4.24$, and $3 \\times 1.414 = 4.24$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "b8-b-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A parabola opens downward and its vertex is $(2, 4)$. The function is $f$. How many solutions does $f(x) = -1$ have?",
   "hint": "sketch",
   "opts": [
    {
     "t": "It cannot be found without the equation",
     "fb": "Draw a sketch with the vertex and the direction.",
     "ok": false,
     "y": "The number of crossings depends only on the vertex and the direction, and both are given."
    },
    {
     "t": "Two",
     "fb": "The line $y = -1$ is below the highest point, so it cuts both sides.",
     "ok": true
    },
    {
     "t": "One",
     "fb": "Only the height of the vertex is reached once.",
     "ok": false,
     "y": "Mixed this up with $f(x) = 4$, where the line touches the top."
    },
    {
     "t": "None",
     "fb": "Compare $-1$ with the greatest value of $f$.",
     "ok": false,
     "y": "Reasoned that the output is negative, but the graph goes down forever on both sides."
    }
   ],
   "sol": [
    {
     "p": "Picture the graph and a horizontal line at height $-1$. Count how often they meet."
    },
    {
     "f": "[[plot -4 8 -6 6 | fn -0.5*(x-2)^2+4 | dash 0,-1 | pt 2,4 n (2, 4)]]",
     "c": "An example: the dashed line is y = −1."
    },
    {
     "w": "$-1 < 4$, so there are two solutions",
     "r": "Compare the height of the line with the highest point.",
     "rules": [
      [
       "Vertex of a parabola",
       "opens upward: the vertex is the lowest point; opens downward: the highest",
       "it opens downward, so $4$ is the greatest value"
      ]
     ],
     "y": "A parabola turns only once, and it turns at its vertex."
    },
    {
     "k": "At height $4$ there is one point, above it there are none, and below it there are always two."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b8-b-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student solves $2(x - 3)^2 = 50$. They write $(x - 3)^2 = 25$, then $x - 3 = 5$, so $x = 8$. What is missing?",
   "opts": [
    {
     "t": "The solution $x = -2$",
     "fb": "$x - 3$ can also be $-5$.",
     "ok": true
    },
    {
     "t": "The division by $2$",
     "fb": "Look at the second line again.",
     "ok": false,
     "y": "The division was done: $50 \\div 2 = 25$."
    },
    {
     "t": "The solution $x = -8$",
     "fb": "The $\\pm$ belongs to $x - 3$, not to $x$.",
     "ok": false,
     "y": "Changed the sign of the final answer instead of the sign of the root."
    },
    {
     "t": "Nothing is missing",
     "fb": "How many numbers have the square $25$?",
     "ok": false,
     "y": "Accepted only the positive root. A square loses its sign, so both signs are possible."
    }
   ],
   "sol": [
    {
     "p": "Follow the lines and look for the step where a square was removed. That step has two answers."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −4 | seg 0.857,-0.15 0.857,0.15 | name 0.857,-0.65 −3 | seg 1.714,-0.15 1.714,0.15 | name 1.714,-0.65 −2 | seg 2.571,-0.15 2.571,0.15 | name 2.571,-0.65 −1 | seg 3.429,-0.15 3.429,0.15 | name 3.429,-0.65 0 | seg 4.286,-0.15 4.286,0.15 | name 4.286,-0.65 1 | seg 5.143,-0.15 5.143,0.15 | name 5.143,-0.65 2 | seg 6,-0.15 6,0.15 | name 6,-0.65 3 | seg 6.857,-0.15 6.857,0.15 | name 6.857,-0.65 4 | seg 7.714,-0.15 7.714,0.15 | name 7.714,-0.65 5 | seg 8.571,-0.15 8.571,0.15 | name 8.571,-0.65 6 | seg 9.429,-0.15 9.429,0.15 | name 9.429,-0.65 7 | seg 10.286,-0.15 10.286,0.15 | name 10.286,-0.65 8 | seg 11.143,-0.15 11.143,0.15 | name 11.143,-0.65 9 | seg 12,-0.15 12,0.15 | name 12,-0.65 10 | arr 6,0.75 10.286,0.75 | name 8.143,1.25 5 | dot 6,0 | dot 10.286,0 | dot 1.714,0 | arr 6,0.75 1.714,0.75 | name 3.857,1.25 5]]",
     "c": "$x$ is $5$ away from $3$, on either side."
    },
    {
     "w": "$x - 3 = 5$ or $x - 3 = -5$",
     "r": "Take both square roots of $25$.",
     "rules": [
      [
       "Square roots of a number",
       "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
       "$x - 3$ stands in place of $x$, and $a = 25$"
      ]
     ],
     "y": "A negative number squared is positive, so both signs give back $a$."
    },
    {
     "w": "$x = 8$ or $x = -2$",
     "r": "Add $3$ in both cases."
    },
    {
     "k": "For $x = -2$: $2(-5)^2 = 2 \\times 25 = 50$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b8-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Completing the square gave $(x + 5)^2 = 18$. What was the equation at the start?",
   "opts": [
    {
     "t": "$x^2 + 10x + 7 = 0$",
     "fb": "$x^2 + 10x + 25 = 18$.",
     "ok": true
    },
    {
     "t": "$x^2 + 25 = 18$",
     "fb": "A squared bracket has a middle term.",
     "ok": false,
     "y": "Squared each term and lost the middle one."
    },
    {
     "t": "$x^2 + 10x - 7 = 0$",
     "fb": "Subtract $18$ from both sides.",
     "ok": false,
     "y": "Subtracted the wrong way round: $25 - 18$ is $+7$."
    },
    {
     "t": "$x^2 + 5x + 7 = 0$",
     "fb": "Expand $(x + 5)^2$ again.",
     "ok": false,
     "y": "Forgot to double the middle term."
    }
   ],
   "sol": [
    {
     "p": "Undo the work: expand the square, then bring the number on the right back to the left."
    },
    {
     "f": "[[area x 5 | x 5 | x² 5x ; 5x 25]]",
     "c": "The square $(x + 5)^2$ has four parts."
    },
    {
     "w": "$x^2 + 10x + 25 = 18$",
     "r": "Expand the square.",
     "rules": [
      [
       "Square of a binomial",
       "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
       "$a = x$, $b = 5$"
      ]
     ],
     "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
    },
    {
     "w": "$x^2 + 10x + 7 = 0$",
     "r": "Subtract $18$ from both sides."
    },
    {
     "k": "Go forward again: half of $10$ is $5$, and $x^2 + 10x = -7$ becomes $(x + 5)^2 = -7 + 25 = 18$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "b8-b-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "In $x^2 - 6x + 2 = 0$, what is $-b$?",
   "opts": [
    {
     "t": "$6$",
     "fb": "$b = -6$, so $-b = 6$.",
     "ok": true
    },
    {
     "t": "$36$",
     "fb": "That is $b^2$.",
     "ok": false,
     "y": "Squared $b$ instead of taking its opposite."
    },
    {
     "t": "$-6$",
     "fb": "That is $b$, not $-b$.",
     "ok": false,
     "y": "Gave $b$ itself."
    },
    {
     "t": "$2$",
     "fb": "That is $c$.",
     "ok": false,
     "y": "Confused $b$ with the constant."
    }
   ],
   "sol": [
    {
     "p": "Read $b$ together with its sign, then take the opposite."
    },
    {
     "w": "$b = -6$",
     "r": "Read the coefficient of $x$ with its sign."
    },
    {
     "w": "$-b = -(-6) = 6$",
     "r": "The opposite of a negative number is positive."
    },
    {
     "k": "A number and its opposite add to zero, and $-6 + 6 = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b8-b-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which graph does **not** meet the $x$-axis?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$y = x^2 + 4x - 5$",
     "fb": "Work out $b^2 - 4ac$.",
     "ok": false,
     "y": "The discriminant is $36$. A negative constant always gives two crossings here."
    },
    {
     "t": "$y = x^2 + 4x + 4$",
     "fb": "Work out $b^2 - 4ac$.",
     "ok": false,
     "y": "The discriminant is $0$, so the graph touches the axis once."
    },
    {
     "t": "$y = x^2 + 4x + 3$",
     "fb": "Work out $b^2 - 4ac$.",
     "ok": false,
     "y": "The discriminant is $4$, so the graph crosses the axis twice."
    },
    {
     "t": "$y = x^2 + 4x + 5$",
     "fb": "$16 - 20 = -4$ is negative.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The graph meets the $x$-axis where the quadratic equals $0$, so count real solutions. Only the constant changes from option to option."
    },
    {
     "f": "[[plot -6 3 -1 8 | fn x^2+4x+5 | pt -2,1 s (−2, 1)]]",
     "c": "The lowest point is above the $x$-axis, so expect a negative discriminant."
    },
    {
     "w": "$b^2 - 4ac = 4^2 - 4(1)(5) = -4$",
     "r": "Substitute the coefficients of $x^2 + 4x + 5$.",
     "rules": [
      [
       "Discriminant test",
       "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
       "$a = 1$, $b = 4$, $c = 5$"
      ]
     ],
     "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
    },
    {
     "k": "$x^2 + 4x + 5 = (x + 2)^2 + 1$, which is never less than $1$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b8-b-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is the greatest value of $y = -4(x + 3)^2 + 11$?",
   "opts": [
    {
     "t": "$11$",
     "fb": "The square is never negative, so the first term is at most $0$.",
     "ok": true
    },
    {
     "t": "$-4$",
     "fb": "This number tells you that the graph opens downward.",
     "ok": false,
     "y": "Read $a$ in place of $k$."
    },
    {
     "t": "There is no greatest value",
     "fb": "The graph opens downward, so it has a highest point.",
     "ok": false,
     "y": "Thought of a graph that opens upward."
    },
    {
     "t": "$-3$",
     "fb": "This is the $x$-value where the greatest value happens.",
     "ok": false,
     "y": "Gave $x$ in place of $y$."
    }
   ],
   "sol": [
    {
     "p": "The equation is in vertex form. $a$ is negative, so the vertex is the highest point."
    },
    {
     "w": "The vertex is $(-3, 11)$",
     "r": "Read $h$ and $k$.",
     "rules": [
      [
       "Vertex form",
       "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
       "$a = -4$, $h = -3$, $k = 11$"
      ]
     ],
     "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
    },
    {
     "w": "The greatest value of $y$ is $11$",
     "r": "The height of the vertex is $k$."
    },
    {
     "k": "At $x = -2$, $y = -4 + 11 = 7$, which is less than $11$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "b8-b-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which parabola has the axis of symmetry $x = -2$?",
   "opts": [
    {
     "t": "$y = 3x^2 - 2$",
     "fb": "What is $b$ here?",
     "ok": false,
     "y": "The $-2$ only moves the graph down. Without an $x$-term the axis is $x = 0$."
    },
    {
     "t": "$y = 3x^2 - 12x - 1$",
     "fb": "Watch the minus sign in the formula.",
     "ok": false,
     "y": "Its axis is $x = 2$. A positive $b$ and a positive $a$ put the axis on the left."
    },
    {
     "t": "$y = 3x^2 + 12x - 1$",
     "fb": "$-\\dfrac{12}{2(3)} = -2$.",
     "ok": true
    },
    {
     "t": "$y = 3x^2 + 6x - 1$",
     "fb": "Divide by $2a$, not by $a$.",
     "ok": false,
     "y": "Its axis is $x = -1$. The $2$ in the formula was left out."
    }
   ],
   "sol": [
    {
     "p": "All the options have $a = 3$. Use the formula backwards to find which $b$ is needed."
    },
    {
     "w": "$-\\dfrac{b}{2(3)} = -2$, so $b = 12$",
     "r": "Set the axis equal to $-2$ and multiply both sides by $-6$.",
     "rules": [
      [
       "Axis of symmetry",
       "$x = -\\dfrac{b}{2a}$",
       "$a = 3$, axis $x = -2$"
      ]
     ],
     "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
    },
    {
     "f": "[[plot -6 2 -14 8 | grid | fn 3*x^2+12*x | vd -2 | pt -2,-12 e (−2, −12)]]",
     "c": "The dashed line $x = -2$ cuts this graph in half."
    },
    {
     "k": "For $3x^2 + 12x - 1$ the inputs $0$ and $-4$ give the same height, $-1$, and $-2$ is halfway."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "b8-b-s-m10",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which equation has the same solutions as $x^2 - 6x + 4 = 0$?",
   "opts": [
    {
     "t": "$(x - 6)^2 = 32$",
     "fb": "Which number is half of $6$?",
     "ok": false,
     "y": "Used the whole coefficient $6$ instead of half of it."
    },
    {
     "t": "$(x - 3)^2 = 5$",
     "fb": "Add $9$ to both sides of $x^2 - 6x = -4$.",
     "ok": true
    },
    {
     "t": "$(x - 3)^2 = -4$",
     "fb": "What did you add to the left side?",
     "ok": false,
     "y": "Added $9$ only on the left side."
    },
    {
     "t": "$(x - 3)^2 = 13$",
     "fb": "Which sign does the $4$ have after it moves?",
     "ok": false,
     "y": "Added $9$ to $4$ instead of $-4$."
    }
   ],
   "sol": [
    {
     "p": "The options are written as squares. Build a square on the left side and keep the equation balanced."
    },
    {
     "w": "$x^2 - 6x = -4$",
     "r": "Subtract $4$ from both sides."
    },
    {
     "f": "[[area x −3 | x −3 | x² −3x ; −3x 9]]",
     "c": "Share $-6x$ between two boxes. The missing corner is $9$."
    },
    {
     "w": "$x^2 - 6x + 9 = 5$, so $(x - 3)^2 = 5$",
     "r": "Add $9$ to both sides.",
     "rules": [
      [
       "Completing the square",
       "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
       "half of $-6$ is $-3$, and $(-3)^2 = 9$"
      ]
     ],
     "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
    },
    {
     "k": "Expand the answer: $x^2 - 6x + 9 = 5$ gives $x^2 - 6x + 4 = 0$ again."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "b8-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Compare and simplify",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $6\\sqrt{2}$ and $5\\sqrt{3}$ each as the square root of one whole number. Which is greater?",
     "sol": [
      {
       "p": "Two roots are easy to compare when nothing stands in front of them. Move each number under its root."
      },
      {
       "w": "$6\\sqrt{2} = \\sqrt{36 \\times 2} = \\sqrt{72}$ and $5\\sqrt{3} = \\sqrt{25 \\times 3} = \\sqrt{75}$",
       "r": "Write $6$ and $5$ as the roots of their squares.",
       "m": "M1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$6 = \\sqrt{36}$ and $5 = \\sqrt{25}$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$75 > 72$, so $5\\sqrt{3}$ is greater",
       "r": "Compare the numbers under the roots.",
       "m": "A1"
      },
      {
       "k": "By decimals, $6 \\times 1.414 = 8.48$ and $5 \\times 1.732 = 8.66$."
      }
     ],
     "ans": "$\\sqrt{72}$ and $\\sqrt{75}$; $5\\sqrt{3}$ is greater"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Simplify $\\sqrt{\\dfrac{27x^2}{4}}$, where $x$ is positive.",
     "sol": [
      {
       "p": "The bottom is a square, and the top has two square factors. Split the root into pieces."
      },
      {
       "w": "$\\dfrac{\\sqrt{27x^2}}{\\sqrt{4}} = \\dfrac{\\sqrt{9 \\times 3 \\times x^2}}{2}$",
       "r": "Split the root over the fraction, and find the square factors on top.",
       "m": "M1",
       "rules": [
        [
         "Quotient of roots",
         "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
         "$a = 27x^2$, $b = 4$"
        ]
       ],
       "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
      },
      {
       "w": "$= \\dfrac{3x\\sqrt{3}}{2}$",
       "r": "Take the roots of $9$ and $x^2$ outside.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$9$, $3$ and $x^2$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "k": "With $x = 2$ the first form is $\\sqrt{27}$, and the second is $\\dfrac{6\\sqrt{3}}{2} = 3\\sqrt{3}$, which is the same."
      }
     ],
     "ans": "$\\dfrac{3x\\sqrt{3}}{2}$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "b8-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A triangle and an equation",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "The sides of a triangle are $\\sqrt{18}$ cm, $\\sqrt{32}$ cm and $\\sqrt{50}$ cm. Find its perimeter in simplest form.\n\n[[geo auto 200 170 | poly 0,0 4,0 0,3 | side 4,0 0,0 √32 | side 0,3 4,0 √50 | side 0,0 0,3 √18]]",
     "sol": [
      {
       "p": "The roots cannot be added as they are. Look for a square factor in each, and hope for the same root each time."
      },
      {
       "w": "$3\\sqrt{2}$, $4\\sqrt{2}$ and $5\\sqrt{2}$",
       "r": "Take the square factors $9$, $16$ and $25$ out.",
       "m": "M1A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$18 = 9 \\times 2$, $32 = 16 \\times 2$ and $50 = 25 \\times 2$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$3\\sqrt{2} + 4\\sqrt{2} + 5\\sqrt{2} = 12\\sqrt{2}$ cm",
       "r": "Add the numbers in front.",
       "m": "A1",
       "rules": [
        [
         "Like radicals",
         "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
         "$3 + 4 + 5 = 12$"
        ]
       ],
       "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
      },
      {
       "k": "The three lengths are near $4.2$, $5.7$ and $7.1$, about $17$ in all, and $12\\sqrt{2} \\approx 17$."
      }
     ],
     "ans": "$12\\sqrt{2}$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $x\\sqrt{6} = 4$. Write the answer with no root in the denominator.",
     "sol": [
      {
       "p": "Dividing leaves a root on the bottom, so multiply by a fraction equal to $1$ that removes it."
      },
      {
       "w": "$x = \\dfrac{4}{\\sqrt{6}} \\times \\dfrac{\\sqrt{6}}{\\sqrt{6}}$",
       "r": "Divide both sides by $\\sqrt{6}$, then multiply top and bottom by $\\sqrt{6}$.",
       "m": "M1",
       "rules": [
        [
         "Rationalizing a denominator",
         "$\\dfrac{a}{\\sqrt{b}} \\times \\dfrac{\\sqrt{b}}{\\sqrt{b}} = \\dfrac{a\\sqrt{b}}{b}$",
         "$a = 4$, $b = 6$"
        ]
       ],
       "y": "The new factor equals $1$, so the value stays, and $\\sqrt{b} \\times \\sqrt{b} = b$ clears the root from the bottom."
      },
      {
       "w": "$x = \\dfrac{4\\sqrt{6}}{6} = \\dfrac{2\\sqrt{6}}{3}$",
       "r": "Divide the numbers outside the root by $2$.",
       "m": "A1"
      },
      {
       "k": "Put it back: $\\dfrac{2\\sqrt{6}}{3} \\times \\sqrt{6} = \\dfrac{2 \\times 6}{3} = 4$."
      }
     ],
     "ans": "$x = \\dfrac{2\\sqrt{6}}{3}$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "b8-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "From a description",
   "stem": "The graph of a quadratic function $f$ crosses the $x$-axis at $-2$ and $4$. The greatest value of $f$ is $4.5$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the axis of symmetry and the vertex. Does the graph open upward or downward?",
     "sol": [
      {
       "p": "There is no graph to read, but a parabola is symmetric, so the two zeros place everything else."
      },
      {
       "f": "[[plot -5 7 -4 6 | grid | fn -0.5*(x+2)*(x-4) | pt 1,4.5 n height 4.5 | pt -2,0 nw −2 | pt 4,0 ne 4 | vd 1]]",
       "c": "Mark the two crossings and the greatest height. The highest point is halfway between the crossings."
      },
      {
       "w": "$x = \\dfrac{-2 + 4}{2} = 1$",
       "r": "Find the line halfway between the zeros.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$p = -2$, $q = 4$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "Vertex $(1, 4.5)$",
       "r": "The vertex is on the axis, at the greatest height.",
       "m": "A1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "the greatest value is $4.5$"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "It opens downward",
       "r": "A graph with a highest point opens downward.",
       "m": "R1"
      },
      {
       "k": "Both zeros are $3$ units from the line $x = 1$."
      }
     ],
     "ans": "$x = 1$; $(1, 4.5)$; downward"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For which values of $k$ does $f(x) = k$ have two solutions?",
     "sol": [
      {
       "p": "Think of a horizontal line at height $k$ and move it up and down past the vertex."
      },
      {
       "w": "The highest point is at height $4.5$",
       "r": "Compare the line with the greatest value.",
       "m": "M1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "the greatest value is $4.5$"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "f": "[[plot -5 7 -4 6 | grid | fn -0.5*(x+2)*(x-4) | dash 0,2 | tag 5.5,2 n y = k]]",
       "c": "A line below the highest point meets the graph twice."
      },
      {
       "w": "$k < 4.5$",
       "r": "Take every line below the vertex. It cuts both sides.",
       "m": "A1"
      },
      {
       "k": "$k = 0$ is below $4.5$, and it gives the two zeros $-2$ and $4$."
      }
     ],
     "ans": "$k < 4.5$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b8-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A square that is subtracted",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $5 - 2(x - 4)^2 = -19$. Give exact answers.",
     "sol": [
      {
       "p": "The variable is inside one square and nowhere else, so isolate that square first."
      },
      {
       "w": "$-2(x - 4)^2 = -24$, so $(x - 4)^2 = 12$",
       "r": "Subtract $5$, then divide by $-2$.",
       "m": "M1"
      },
      {
       "w": "$x - 4 = \\pm\\sqrt{12} = \\pm 2\\sqrt{3}$",
       "r": "Take both square roots, and simplify $\\sqrt{12} = \\sqrt{4 \\times 3}$.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$a = 12$"
        ],
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$12 = 4 \\times 3$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$.\nRaise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −1 | seg 1.2,-0.15 1.2,0.15 | name 1.2,-0.65 0 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 1 | seg 3.6,-0.15 3.6,0.15 | name 3.6,-0.65 2 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 3 | seg 6,-0.15 6,0.15 | name 6,-0.65 4 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 5 | seg 8.4,-0.15 8.4,0.15 | name 8.4,-0.65 6 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 7 | seg 10.8,-0.15 10.8,0.15 | name 10.8,-0.65 8 | seg 12,-0.15 12,0.15 | name 12,-0.65 9 | arr 6,0.75 10.157,0.75 | name 8.078,1.25 2√3 | dot 6,0 | dot 10.157,0 | dot 1.843,0 | arr 6,0.75 1.843,0.75 | name 3.922,1.25 2√3]]",
       "c": "$x$ is $2\\sqrt3$ away from $4$, on either side."
      },
      {
       "w": "$x = 4 \\pm 2\\sqrt{3}$",
       "r": "Add $4$ to both sides.",
       "m": "A1"
      },
      {
       "k": "The bracket squared is $\\left(2\\sqrt{3}\\right)^2 = 12$, and $5 - 24 = -19$."
      }
     ],
     "ans": "$x = 4 \\pm 2\\sqrt{3}$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Write the smaller solution to $1$ decimal place.",
     "sol": [
      {
       "p": "The minus sign gives the smaller number."
      },
      {
       "w": "$4 - 2\\sqrt{3} = 0.5$ $(0.5358\\ldots)$",
       "r": "Enter the solution with the minus sign in the calculator.",
       "m": "A1"
      },
      {
       "k": "$2\\sqrt{3}$ is about $3.5$, and $4 - 3.5 = 0.5$."
      }
     ],
     "ans": "$0.5$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b8-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Rearrange, then complete the square",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $x^2 = 8x + 4$ by completing the square. Give exact answers.",
     "sol": [
      {
       "p": "Bring both $x$-terms to one side and leave the number on the other. Then make the left side a perfect square."
      },
      {
       "w": "$x^2 - 8x = 4$",
       "r": "Subtract $8x$ from both sides.",
       "m": "M1"
      },
      {
       "f": "[[area x −4 | x −4 | x² −4x ; −4x ?]]",
       "c": "Share $-8x$ between two boxes. The missing corner is $(-4) \\times (-4)$."
      },
      {
       "w": "$x^2 - 8x + 16 = 4 + 16$",
       "r": "Half of $-8$ is $-4$. Add $(-4)^2 = 16$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = -8$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$(x - 4)^2 = 20$, so $x - 4 = \\pm 2\\sqrt{5}$",
       "r": "Write the left side as a square. Then take both square roots.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$\\sqrt{20} = \\sqrt{4 \\times 5} = 2\\sqrt{5}$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$x = 4 \\pm 2\\sqrt{5}$",
       "r": "Add $4$ to both sides.",
       "m": "A1"
      },
      {
       "k": "The solutions add to $8$ and multiply to $16 - 20 = -4$, which fits $x^2 - 8x - 4 = 0$."
      }
     ],
     "ans": "$x = 4 \\pm 2\\sqrt{5}$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "b8-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Two parts of a formula",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $3x^2 = 8x + 2$ to $3$ significant figures.",
     "sol": [
      {
       "p": "The answers are asked as decimals, which suggests that factoring will not work. Write the equation equal to $0$ to read $a$, $b$ and $c$."
      },
      {
       "w": "$3x^2 - 8x - 2 = 0$",
       "r": "Subtract $8x$ and $2$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac{-(-8) \\pm \\sqrt{(-8)^2 - 4(3)(-2)}}{2(3)}$",
       "r": "Substitute into the formula, with brackets around negative numbers.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 3$, $b = -8$, $c = -2$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{8 \\pm \\sqrt{88}}{6}$",
       "r": "Work out the part under the root: $64 + 24 = 88$.",
       "m": "A1"
      },
      {
       "w": "$x = 2.90$ $(2.8968\\ldots)$ or $x = -0.230$ $(-0.2301\\ldots)$",
       "r": "Work out both values, then round.",
       "m": "A1",
       "rules": [
        [
         "Significant figures",
         "count from the first digit that is not zero; round up when the next digit is $5$ or more",
         "keep $3$ figures, so write $2.90$ with its zero"
        ]
       ],
       "y": "Zeros in front only place the decimal point, and a next digit of $5$ or more is at least halfway to the next value."
      },
      {
       "k": "The solutions should add to $\\tfrac83 \\approx 2.667$, and $2.897 - 0.230 = 2.667$."
      }
     ],
     "ans": "$x = 2.90$ or $x = -0.230$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b8-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Without solving",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Without solving them, say which equation has two real solutions: $\\; x^2 + 4x + 6 = 0$ or $2x^2 + 5x - 1 = 0$.",
     "sol": [
      {
       "p": "Find the discriminant of each equation and look at its sign."
      },
      {
       "w": "$4^2 - 4(1)(6) = -8$",
       "r": "Use $a = 1$, $b = 4$ and $c = 6$.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = 4$, $c = 6$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$5^2 - 4(2)(-1) = 33$",
       "r": "Use $a = 2$, $b = 5$ and $c = -1$.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 2$, $b = 5$, $c = -1$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$2x^2 + 5x - 1 = 0$",
       "r": "Only its discriminant is positive.",
       "m": "A1"
      },
      {
       "k": "In $x^2 + 4x + 6 = (x + 2)^2 + 2$, the value is never less than $2$, so it cannot be $0$."
      }
     ],
     "ans": "$2x^2 + 5x - 1 = 0$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The graph of $y = x^2 - 12x + c$ touches the $x$-axis at exactly one point. Find $c$.",
     "sol": [
      {
       "p": "The number of points on the $x$-axis is the number of real solutions of $x^2 - 12x + c = 0$."
      },
      {
       "w": "$(-12)^2 - 4(1)c = 0$",
       "r": "One solution means that the discriminant is $0$.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = -12$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$c = 36$",
       "r": "Solve $144 = 4c$.",
       "m": "A1"
      },
      {
       "k": "$x^2 - 12x + 36 = (x - 6)^2$, so the graph touches the axis at $x = 6$ only."
      }
     ],
     "ans": "$c = 36$"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b8-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Find the greatest value",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Write $y = -3x^2 + 12x - 5$ in vertex form, and state the greatest value of $y$.",
     "sol": [
      {
       "p": "The greatest value is the height of the vertex. Take $-3$ out of the $x$-terms so that a square can be completed."
      },
      {
       "w": "$y = -3(x^2 - 4x) - 5$",
       "r": "Factor $-3$ from the first two terms. Both signs change.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "used backwards, to take out $-3$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$y = -3(x^2 - 4x + 4 - 4) - 5$",
       "r": "Halve $-4$ and square it. Add and subtract $4$ inside the bracket.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = -4$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$y = -3(x - 2)^2 + 12 - 5 = -3(x - 2)^2 + 7$",
       "r": "Multiply the $-4$ by $-3$ to take it out of the bracket.",
       "m": "A1"
      },
      {
       "f": "[[plot -2 6 -8 9 | grid | fn -3*(x-2)^2+7 | pt 2,7 n (2, 7)]]",
       "c": "The graph opens downward, so the vertex is the highest point."
      },
      {
       "w": "The greatest value is $7$",
       "r": "Read the height of the vertex. The graph opens downward.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$a = -3$, $h = 2$, $k = 7$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "In the first form, $x = 2$ gives $-12 + 24 - 5 = 7$."
      }
     ],
     "ans": "$y = -3(x - 2)^2 + 7$; greatest value $7$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "b8-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "A half in front",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 5,
     "text": "Find the axis, the vertex, the $y$-intercept and its reflection for $y = \\dfrac{1}{2}x^2 - 2x - 1$. Then draw the graph.",
     "sol": [
      {
       "p": "In standard form the axis comes first, because the vertex and the reflected point both depend on it."
      },
      {
       "w": "$x = -\\dfrac{-2}{2\\left(\\frac{1}{2}\\right)} = 2$",
       "r": "Substitute into the formula for the axis.",
       "m": "A1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = \\tfrac12$, $b = -2$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$y = \\dfrac{1}{2}(2)^2 - 2(2) - 1 = -3$, so the vertex is $(2, -3)$",
       "r": "Put $x = 2$ into the equation.",
       "m": "A1"
      },
      {
       "w": "$y$-intercept $(0, -1)$",
       "r": "Put $x = 0$. Only the constant is left.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "on the $y$-axis $x = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "Reflection $(4, -1)$",
       "r": "Go the same distance, $2$, to the other side of the axis.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$0$ and $4$ are both $2$ from the axis"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "[[plot -4 8 -5 8 | grid | 0.5,-2,-1 | pt 2,-3 s (2, −3) | pt 0,-1 w (0, −1) | pt 4,-1 e (4, −1) | vd 2]]",
       "r": "Join the points with a smooth curve that opens upward.",
       "m": "A1"
      },
      {
       "k": "$x = 4$ in the equation gives $8 - 8 - 1 = -1$, the height of the reflected point."
      }
     ],
     "ans": "$x = 2$; $(2, -3)$; $(0, -1)$; $(4, -1)$"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "b8-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Two crossing paths",
   "stem": "A rectangular park is $30$ m by $20$ m. Two straight paths of equal width $x$ m cross it, as shown. The rest is grass, with a total area of $480$ m$^2$.\n\n[[geo auto 260 190 | poly 0,0 30,0 30,20 0,20 | part 12,0 15,0 15,20 12,20 | part 0,8 30,8 30,11 0,11 | side 30,0 0,0 30 m | side 30,20 30,0 20 m | name 13.5,17.5 x | name 3,9.5 x]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation for $x$ in the form $x^2 + bx + c = 0$.",
     "sol": [
      {
       "p": "Push the four pieces of grass together. They make one rectangle that is $x$ shorter in each direction."
      },
      {
       "f": "[[geo auto 240 170 | poly 0,0 27,0 27,17 0,17 | side 27,0 0,0 30 − x | side 27,17 27,0 20 − x | name 13.5,8.5 grass]]",
       "c": ""
      },
      {
       "w": "$(30 - x)(20 - x) = 480$",
       "r": "Multiply the length and width of the grass.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = 30 - x$, $w = 20 - x$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$600 - 50x + x^2 = 480$, so $x^2 - 50x + 120 = 0$",
       "r": "Expand, then subtract $480$ from both sides.",
       "m": "A1"
      },
      {
       "k": "With $x = 0$ the left side is $120$, the area that the paths must take from $600$."
      }
     ],
     "ans": "$x^2 - 50x + 120 = 0$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the width of the paths to $3$ significant figures.",
     "sol": [
      {
       "p": "Solve the quadratic, then ask which answer fits a park that is only $20$ m wide."
      },
      {
       "w": "$x = \\dfrac{50 \\pm \\sqrt{(-50)^2 - 4(1)(120)}}{2(1)} = \\dfrac{50 \\pm \\sqrt{2020}}{2}$",
       "r": "Substitute into the quadratic formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -50$, $c = 120$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = 47.5$ $(47.472\\ldots)$ or $x = 2.53$ $(2.5277\\ldots)$",
       "r": "Work out both values.",
       "m": "A1"
      },
      {
       "w": "The width is $2.53$ m, because $47.5$ m is wider than the park",
       "r": "Reject the value that does not fit.",
       "m": "R1"
      },
      {
       "k": "The grass is $27.47 \\times 17.47 \\approx 480$ m$^2$."
      }
     ],
     "ans": "$2.53$ m"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "b8-b-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "Change the middle number",
   "stem": "Consider $x^2 + bx + 12 = 0$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve it when $b = -7$ by factoring.",
     "sol": [
      {
       "p": "The product of the two numbers is positive and their sum is negative, so both are negative."
      },
      {
       "w": "$(x - 3)(x - 4) = 0$",
       "r": "Use $-3$ and $-4$: product $12$, sum $-7$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -3$, $q = -4$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 3$ or $x = 4$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x - 3 = 0$ or $x - 4 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "For $x = 3$ the terms are $9$, $-21$ and $12$. For $x = 4$ they are $16$, $-28$ and $12$. Each set adds to $0$."
      }
     ],
     "ans": "$x = 3$ or $x = 4$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve it when $b = -10$ by completing the square.",
     "sol": [
      {
       "p": "Move the $12$ away first. Then half of $-10$ tells you which square to build."
      },
      {
       "f": "[[area x −5 | x −5 | x² −5x ; −5x ?]]",
       "c": "Share $-10x$ between two boxes. The missing corner is $25$."
      },
      {
       "w": "$x^2 - 10x + 25 = -12 + 25$",
       "r": "Subtract $12$, then add $(-5)^2 = 25$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = -10$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$(x - 5)^2 = 13$",
       "r": "Write the left side as a square.",
       "m": "A1"
      },
      {
       "w": "$x = 5 \\pm \\sqrt{13}$",
       "r": "Take both square roots, then add $5$.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$a = 13$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "k": "The product of the solutions is $25 - 13 = 12$, the constant."
      }
     ],
     "ans": "$x = 5 \\pm \\sqrt{13}$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the exact values of $b$ for which there is exactly one real solution.",
     "sol": [
      {
       "p": "The number of solutions depends only on the discriminant, so write it with $b$ in it."
      },
      {
       "f": "[[plot -8 8 -3 16 | grid | fn x^2-6.9282*x+12 | fd x^2+6.9282*x+12 | dots 3.4641,0 -3.4641,0]]",
       "c": "With one solution, the graph only touches the $x$-axis. There is one such graph on each side."
      },
      {
       "w": "$b^2 - 4(1)(12) = 0$",
       "r": "Set the discriminant equal to $0$.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$ and $c = 12$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$b^2 = 48$",
       "r": "Add $48$ to both sides.",
       "m": "A1"
      },
      {
       "w": "$b = \\pm\\sqrt{48} = \\pm 4\\sqrt{3}$",
       "r": "Take both square roots and simplify: $48 = 16 \\times 3$.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$\\sqrt{16} \\times \\sqrt{3}$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "k": "With $b = 4\\sqrt{3}$ the left side is $\\left(x + 2\\sqrt{3}\\right)^2$, because $\\left(2\\sqrt{3}\\right)^2 = 12$."
      }
     ],
     "ans": "$b = \\pm 4\\sqrt{3}$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "When there are two real solutions, show that they always multiply to $12$.",
     "sol": [
      {
       "p": "Write both solutions with the quadratic formula. They differ only in one sign, which suggests a pattern for the product."
      },
      {
       "w": "$\\dfrac{-b + \\sqrt{b^2 - 48}}{2} \\times \\dfrac{-b - \\sqrt{b^2 - 48}}{2} = \\dfrac{(-b)^2 - (b^2 - 48)}{4}$",
       "r": "Multiply the two solutions. The tops are a sum and a difference.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $c = 12$"
        ],
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$-b$ and $\\sqrt{b^2 - 48}$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$.\nMultiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$= \\dfrac{48}{4} = 12$",
       "r": "Subtract: $b^2$ cancels.",
       "m": "A1"
      },
      {
       "k": "For $b = -7$ the solutions are $3$ and $4$, and $3 \\times 4 = 12$."
      }
     ],
     "ans": "The product is $12$ (AG)"
    }
   ],
   "marks": 10,
   "pages": [
    5,
    7,
    10
   ],
   "calc": true
  },
  {
   "id": "b8-b-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "The two legs",
   "stem": "The two legs of a right triangle add to $20$ cm. One leg is $x$ cm long.\n\n[[geo auto 230 140 | poly 0,0 14,0 0,6 | rt 0,0 14,0 0,6 | side 0,0 0,6 x]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that the area is $A = 10x - \\dfrac{1}{2}x^2$.",
     "sol": [
      {
       "p": "The legs meet at a right angle, so one is the base and the other the height. Write both with $x$."
      },
      {
       "f": "[[geo auto 230 140 | poly 0,0 14,0 0,6 | rt 0,0 14,0 0,6 | side 0,0 0,6 x | side 14,0 0,0 20 − x]]",
       "c": ""
      },
      {
       "w": "The other leg is $20 - x$",
       "r": "Take $x$ from the sum of the legs.",
       "m": "M1"
      },
      {
       "w": "$A = \\dfrac{1}{2}x(20 - x)$",
       "r": "Multiply half of one leg by the other.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 20 - x$, $h = x$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "$A = 10x - \\dfrac{1}{2}x^2$",
       "r": "Expand the bracket.",
       "m": "AG",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$\\tfrac12x$ multiplies $20 - x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "For $x = 2$ the legs are $2$ and $18$, with area $18$, and $20 - 2 = 18$."
      }
     ],
     "ans": "$A = 10x - \\dfrac{1}{2}x^2$ (AG)"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the values of $x$ that give an area of $42$ cm$^2$.",
     "sol": [
      {
       "p": "Set the area equal to $42$. The fraction is awkward, so clear it before you factor."
      },
      {
       "w": "$10x - \\dfrac{1}{2}x^2 = 42$, so $x^2 - 20x + 84 = 0$",
       "r": "Multiply by $-2$ and bring all the terms to one side.",
       "m": "M1"
      },
      {
       "w": "$(x - 6)(x - 14) = 0$",
       "r": "Use $-6$ and $-14$: product $84$, sum $-20$.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -6$, $q = -14$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 6$ or $x = 14$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x - 6 = 0$ or $x - 14 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "The legs are $6$ and $14$ both times, and $\\tfrac12 \\times 6 \\times 14 = 42$."
      }
     ],
     "ans": "$x = 6$ or $x = 14$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Use symmetry to find the greatest area.",
     "sol": [
      {
       "p": "The graph of $A$ is a parabola that opens downward, so its highest point is halfway between two equal heights."
      },
      {
       "w": "The area is $0$ when $x = 0$ and when $x = 20$",
       "r": "Find the zeros of $\\tfrac12x(20 - x)$.",
       "m": "M1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$\\tfrac12x(20 - x) = 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "The axis of symmetry is $x = \\dfrac{0 + 20}{2} = 10$",
       "r": "Take the mean of the zeros.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$p = 0$, $q = 20$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "$A = 10(10) - \\dfrac{1}{2}(10)^2 = 50$ cm$^2$",
       "r": "Put $x = 10$ into the area.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 22 0 60 | fn 10x-0.5x^2 ; 0 20 | pt 10,50 n (10, 50) | xl x (cm) | yl A (cm²) | step 5 10]]",
       "c": ""
      },
      {
       "k": "The two lengths $6$ and $14$ give the same area, and they are equally far from $10$."
      }
     ],
     "ans": "$50$ cm$^2$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Can the area be $51$ cm$^2$? Use the discriminant.",
     "sol": [
      {
       "p": "Write the equation for this area with $0$ on one side, and count its real solutions."
      },
      {
       "w": "$x^2 - 20x + 102 = 0$ has the discriminant $(-20)^2 - 4(1)(102) = -8$",
       "r": "Multiply $10x - \\tfrac12x^2 = 51$ by $-2$, collect the terms, and substitute.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = -20$, $c = 102$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "No, because the discriminant is negative",
       "r": "Say what a negative discriminant means.",
       "m": "R1"
      },
      {
       "k": "As a square the equation is $(x - 10)^2 = -2$, which is impossible."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 10,
   "pages": [
    3,
    8,
    10
   ],
   "calc": true
  }
 ]
};
