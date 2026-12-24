window.UNITS=window.UNITS||{};
window.UNITS.a3={
 "id": "a3",
 "no": 3,
 "title": "Counting Techniques and Probability Distributions",
 "pages": [
  {
   "n": 1,
   "title": "Factorials",
   "skills": "3.01",
   "topic": "Counting",
   "uses": [],
   "goal": "Evaluate factorials and simplify expressions that contain them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does $6!$ mean?",
     "opts": [
      {
       "t": "$6^6$",
       "fb": "The factors go down by $1$ each time.",
       "ok": false
      },
      {
       "t": "$6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1$",
       "fb": "Multiply all the whole numbers from $6$ down to $1$.",
       "ok": true
      },
      {
       "t": "$6 \\times 1$",
       "fb": "Every whole number between $6$ and $1$ is included.",
       "ok": false
      },
      {
       "t": "$6 + 5 + 4 + 3 + 2 + 1$",
       "fb": "A factorial is a product, not a sum.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$n! = n \\times (n - 1) \\times (n - 2) \\times \\cdots \\times 1$",
       "r": "Write the definition. Multiply all the whole numbers from $n$ down to $1$."
      },
      {
       "w": "$6! = 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 720$",
       "r": "Use $n = 6$. This is the number of ways to put $6$ different objects in order."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $\\dfrac{10!}{5!}$?",
     "opts": [
      {
       "t": "$120$",
       "fb": "This is $5!$. The factors from $10$ down to $6$ are left.",
       "ok": false
      },
      {
       "t": "$252$",
       "fb": "This also divides by another $5!$.",
       "ok": false
      },
      {
       "t": "$30\\,240$",
       "fb": "$10 \\cdot 9 \\cdot 8 \\cdot 7 \\cdot 6$ is left after $5!$ cancels.",
       "ok": true
      },
      {
       "t": "$2$",
       "fb": "Factorials do not divide like the numbers inside them.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$10! = 10 \\cdot 9 \\cdot 8 \\cdot 7 \\cdot 6 \\cdot 5!$",
       "r": "Write the factors of $10!$ until you reach $5!$."
      },
      {
       "w": "$\\dfrac{10 \\cdot 9 \\cdot 8 \\cdot 7 \\cdot 6 \\cdot 5!}{5!} = 10 \\cdot 9 \\cdot 8 \\cdot 7 \\cdot 6$",
       "r": "Cancel $5!$. Do not divide $10$ by $5$."
      },
      {
       "w": "$= 30\\,240$",
       "r": "Multiply the five factors."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p1-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why is $0! = 1$ a sensible definition?",
     "opts": [
      {
       "t": "Any number with an exclamation mark is at least $1$",
       "fb": "This describes the result. It does not explain it.",
       "ok": false
      },
      {
       "t": "It keeps the rule $n! = n \\cdot (n-1)!$ true when $n = 1$",
       "fb": "$1! = 1 \\cdot 0!$ must equal $1$.",
       "ok": true
      },
      {
       "t": "$0! = 0 \\times 1$",
       "fb": "That product is $0$.",
       "ok": false
      },
      {
       "t": "It is a rounding rule",
       "fb": "Factorials are exact.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$n! = n \\cdot (n - 1)!$",
       "r": "Write the rule that connects one factorial to the one before it."
      },
      {
       "w": "$1! = 1 \\cdot 0!$",
       "r": "Substitute $n = 1$."
      },
      {
       "w": "$1 = 1 \\cdot 0!$, so $0! = 1$",
       "r": "Use $1! = 1$. There is also exactly one way to arrange no objects."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p1-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you start to simplify $\\dfrac{(n + 2)!}{n!}$?",
     "opts": [
      {
       "t": "Write $(n + 2)! = n! + 2!$",
       "fb": "Test $n = 1$: $3! = 6$, but $1! + 2! = 3$.",
       "ok": false
      },
      {
       "t": "Write $(n + 2)! = (n + 2)\\,n!$",
       "fb": "The factor $n + 1$ is missing.",
       "ok": false
      },
      {
       "t": "Cancel $n$ to get $2!$",
       "fb": "The $n$ in $(n+2)!$ is not a factor of the whole factorial.",
       "ok": false
      },
      {
       "t": "Write $(n + 2)! = (n + 2)(n + 1)\\,n!$",
       "fb": "Then $n!$ cancels.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$(n + 2)! = (n + 2)(n + 1)\\,n!$",
       "r": "Write the factors of the larger factorial until you reach $n!$."
      },
      {
       "w": "$\\dfrac{(n + 2)(n + 1)\\,n!}{n!} = (n + 2)(n + 1)$",
       "r": "Cancel $n!$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Evaluate by hand",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\dfrac{9!}{7!}$",
       "sol": [
        {
         "w": "$\\dfrac{9!}{7!} = \\dfrac{9 \\cdot 8 \\cdot 7!}{7!}$",
         "r": "Write $9!$ until you reach the smaller factorial, $7!$.",
         "m": "M1"
        },
        {
         "w": "$= 9 \\cdot 8 = 72$",
         "r": "Cancel $7!$, then multiply.",
         "m": "A1"
        }
       ],
       "ans": "$72$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac{8!}{5! \\, 3!}$",
       "sol": [
        {
         "w": "$\\dfrac{8!}{5!\\,3!} = \\dfrac{8 \\cdot 7 \\cdot 6 \\cdot 5!}{5! \\cdot 3 \\cdot 2 \\cdot 1}$",
         "r": "Write $8!$ until you reach the larger factorial in the denominator, $5!$.",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac{336}{6} = 56$",
         "r": "Cancel $5!$, then divide.",
         "m": "A1"
        }
       ],
       "ans": "$56$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Simplify",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Simplify $\\dfrac{(n + 1)!}{(n - 1)!}$.",
       "sol": [
        {
         "w": "$\\dfrac{(n + 1)!}{(n - 1)!} = \\dfrac{(n + 1) \\cdot n \\cdot (n - 1)!}{(n - 1)!}$",
         "r": "Each factor is $1$ less than the one before it. Stop at $(n - 1)!$.",
         "m": "M1"
        },
        {
         "w": "$= n(n + 1)$",
         "r": "Cancel $(n - 1)!$.",
         "m": "A1"
        }
       ],
       "ans": "$n(n + 1)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write $8! + 9!$ as a multiple of $8!$, then write $\\dfrac{8! + 9!}{7!}$ as a whole number.",
       "sol": [
        {
         "w": "$9! = 9 \\cdot 8!$",
         "r": "Use $n! = n \\cdot (n - 1)!$.",
         "m": "M1"
        },
        {
         "w": "$8! + 9! = 1 \\cdot 8! + 9 \\cdot 8! = 10 \\cdot 8!$",
         "r": "Take out the common factor $8!$.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{10 \\cdot 8!}{7!} = \\dfrac{10 \\cdot 8 \\cdot 7!}{7!} = 80$",
         "r": "Write $8! = 8 \\cdot 7!$, then cancel $7!$.",
         "m": "A1"
        }
       ],
       "ans": "$10 \\cdot 8!$ and $80$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a3-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Solve for n",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $\\dfrac{n!}{(n - 2)!} = 72$.",
       "sol": [
        {
         "w": "$\\dfrac{n(n - 1)(n - 2)!}{(n - 2)!} = n(n - 1) = 72$",
         "r": "Write $n!$ until you reach $(n - 2)!$, then cancel.",
         "m": "M1"
        },
        {
         "w": "$n^2 - n - 72 = 0$",
         "r": "Expand and subtract $72$ from both sides.",
         "m": "A1"
        },
        {
         "w": "$(n - 9)(n + 8) = 0$, so $n = 9$ or $n = -8$",
         "r": "Two numbers with product $-72$ and sum $-1$ are $-9$ and $8$.",
         "m": "M1"
        },
        {
         "w": "$n = 9$",
         "r": "Reject $n = -8$, because $(n - 2)!$ needs $n \\ge 2$.",
         "m": "A1"
        },
        {
         "n": "Check: $9 \\times 8 = 72$."
        }
       ],
       "ans": "$n = 9$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $(n + 1)! = 20 \\cdot (n - 1)!$.",
       "sol": [
        {
         "w": "$\\dfrac{(n + 1)!}{(n - 1)!} = (n + 1)n = 20$",
         "r": "Divide both sides by $(n - 1)!$, then cancel.",
         "m": "M1"
        },
        {
         "w": "$n^2 + n - 20 = 0$, so $(n + 5)(n - 4) = 0$",
         "r": "Expand, subtract $20$, and factor.",
         "m": "A1"
        },
        {
         "w": "$n = 4$",
         "r": "Reject $n = -5$, because $(n - 1)!$ needs $n \\ge 1$.",
         "m": "A1"
        }
       ],
       "ans": "$n = 4$"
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
   "title": "Arrangements and permutations",
   "skills": "3.02",
   "topic": "Counting",
   "uses": [
    1
   ],
   "goal": "Count the ways to put objects in order, including with conditions and with repeated objects.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "When do you count with permutations and not combinations?",
     "opts": [
      {
       "t": "When the order matters",
       "fb": "First, second and third place are different results.",
       "ok": true
      },
      {
       "t": "When repeats are allowed",
       "fb": "Then you use powers, such as $10^4$ for a PIN.",
       "ok": false
      },
      {
       "t": "When you choose more than half of the objects",
       "fb": "The number chosen does not decide it.",
       "ok": false
      },
      {
       "t": "When the objects are all different",
       "fb": "Combinations also use different objects.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Permutation: order matters. Combination: order does not matter",
       "r": "Compare the two definitions."
      },
      {
       "w": "Gold for Ann and silver for Bo is not the same as gold for Bo and silver for Ann",
       "r": "Test: swap two of them. If the result is new, count with permutations."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p2-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Seven books are placed in a row. Two of them, volumes A and B, must stand next to each other. What is a good first step?",
     "opts": [
      {
       "t": "Treat A and B as one block",
       "fb": "Then there are $6$ objects to arrange, and the block has $2$ orders.",
       "ok": true
      },
      {
       "t": "Subtract $2$ from $7!$",
       "fb": "Conditions rarely remove a small fixed number of arrangements.",
       "ok": false
      },
      {
       "t": "Divide $7!$ by $2$",
       "fb": "This is for two identical books.",
       "ok": false
      },
      {
       "t": "Arrange only the other five books",
       "fb": "The pair needs a position as well.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[geo auto 330 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 AB | plain 1.25,0 2.25,0 2.25,1 1.25,1 | plain 2.5,0 3.5,0 3.5,1 2.5,1 | plain 3.75,0 4.75,0 4.75,1 3.75,1 | plain 5,0 6,0 6,1 5,1 | plain 6.25,0 7.25,0 7.25,1 6.25,1 | tag 0.5,0 s 1 | tag 1.75,0 s 2 | tag 3,0 s 3 | tag 4.25,0 s 4 | tag 5.5,0 s 5 | tag 6.75,0 s 6]]",
       "c": "The block and the other 5 books make 6 objects to arrange. The block itself can be AB or BA."
      },
      {
       "w": "$[AB], C, D, E, F, G$",
       "r": "Join A and B into one block. There are now $6$ objects."
      },
      {
       "w": "$6! = 720$",
       "r": "Arrange the $6$ objects."
      },
      {
       "w": "$6! \\times 2! = 1440$",
       "r": "Multiply by the $2!$ orders inside the block, AB and BA."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "How many different arrangements are there of the letters in LEVEL?",
     "opts": [
      {
       "t": "$3$",
       "fb": "Letters repeat, but all five positions are used.",
       "ok": false
      },
      {
       "t": "$120$",
       "fb": "Swapping the two Ls does not make a new arrangement.",
       "ok": false
      },
      {
       "t": "$60$",
       "fb": "Divide by $2!$ for the Ls and again for the Es.",
       "ok": false
      },
      {
       "t": "$30$",
       "fb": "$\\dfrac{5!}{2!\\,2!}$, because the two Ls and the two Es are identical.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$5! = 120$",
       "r": "Count the orders as if all five letters were different."
      },
      {
       "w": "$\\dfrac{5!}{2!\\,2!} = \\dfrac{120}{4} = 30$",
       "r": "Divide by $2!$ for the two Ls and by $2!$ for the two Es, because swapping them changes nothing."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "There are $720$ ways to arrange some people in a line, and $240$ of these have Ann and Bo next to each other. In how many are they **not** next to each other?",
     "opts": [
      {
       "t": "$240$",
       "fb": "The two cases do not have to be equal.",
       "ok": false
      },
      {
       "t": "$960$",
       "fb": "Subtract from the total instead of adding.",
       "ok": false
      },
      {
       "t": "$480$",
       "fb": "Together and not together cover every case exactly once.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "This is $720 \\div 240$, which is not a count of arrangements.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "All $=$ together $+$ not together",
       "r": "Every arrangement is exactly one of these two kinds."
      },
      {
       "w": "$720 - 240 = 480$",
       "r": "Subtract the arrangements that you do not want."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Prizes and codes",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "In how many ways can gold, silver and bronze medals go to $12$ runners?",
       "sol": [
        {
         "h": "Method 1: Multiply the choices"
        },
        {
         "w": "$12 \\times 11 \\times 10$",
         "r": "The order matters, and nobody wins twice. There are $12$ choices for gold, then $11$, then $10$.",
         "m": "M1"
        },
        {
         "w": "$= 1320$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "h": "Method 2: Permutation formula"
        },
        {
         "w": "${}^{n}P_{r} = \\dfrac{n!}{(n - r)!}$, so ${}^{12}P_{3} = \\dfrac{12!}{9!}$",
         "r": "Arrange $3$ of the $12$ runners in order.",
         "m": "M1"
        },
        {
         "w": "$= 1320$",
         "r": "Use OPTN, PROB, nPr on the calculator.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 180 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 12 | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 11 | poly 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 10 | tag 0.5,0 s gold | tag 1.75,0 s silver | tag 3,0 s bronze]]",
         "c": "The number of choices for each medal."
        }
       ],
       "ans": "$1320$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many $4$-letter codes can be made from the $26$ letters, if letters can repeat?",
       "sol": [
        {
         "w": "$26 \\times 26 \\times 26 \\times 26 = 26^4$",
         "r": "Letters can repeat, so there are $26$ choices for each of the $4$ places.",
         "m": "M1"
        },
        {
         "w": "$= 456\\,976$",
         "r": "Work out the power.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 230 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 26 | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 26 | poly 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 26 | poly 3.75,0 4.75,0 4.75,1 3.75,1 | name 4.25,0.5 26 | tag 0.5,0 s 1st | tag 1.75,0 s 2nd | tag 3,0 s 3rd | tag 4.25,0 s 4th]]",
         "c": "The number of choices for each letter."
        }
       ],
       "ans": "$456\\,976$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Photos",
     "stem": "Three teachers and five students stand in a row for a photo.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "How many arrangements are possible?",
       "sol": [
        {
         "w": "$8! = 40\\,320$",
         "r": "Arrange $3 + 5 = 8$ different people in a row.",
         "m": "A1"
        }
       ],
       "ans": "$40\\,320$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In how many do the three teachers stand together?",
       "sol": [
        {
         "w": "$6! \\times 3!$",
         "r": "Join the teachers into one block. Arrange the block and $5$ students ($6!$), then the teachers inside the block ($3!$).",
         "m": "M1"
        },
        {
         "w": "$= 720 \\times 6 = 4320$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 330 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 TTT | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 S | poly 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 S | poly 3.75,0 4.75,0 4.75,1 3.75,1 | name 4.25,0.5 S | poly 5,0 6,0 6,1 5,1 | name 5.5,0.5 S | poly 6.25,0 7.25,0 7.25,1 6.25,1 | name 6.75,0.5 S]]",
         "c": "The three teachers are one block, so there are 6 objects to arrange."
        }
       ],
       "ans": "$4320$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "In how many are no two teachers next to each other?",
       "sol": [
        {
         "w": "$5! = 120$",
         "r": "Place the students first. They have no condition.",
         "m": "M1"
        },
        {
         "w": "$\\_\\,S\\,\\_\\,S\\,\\_\\,S\\,\\_\\,S\\,\\_\\,S\\,\\_$ gives $6 \\times 5 \\times 4 = 120$",
         "r": "The $5$ students make $6$ gaps. Put each teacher in a different gap.",
         "m": "M1"
        },
        {
         "w": "$120 \\times 120 = 14\\,400$",
         "r": "Multiply, because each arrangement of students goes with each choice of gaps.",
         "m": "A1"
        },
        {
         "n": "\"All teachers together\" is not the complement of this. Two teachers could be together and the third one apart."
        },
        {
         "f": "[[geo auto 370 60 | plain 0,0 1,0 1,1 0,1 | name 0.5,0.5 – | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 S | plain 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 – | poly 3.75,0 4.75,0 4.75,1 3.75,1 | name 4.25,0.5 S | plain 5,0 6,0 6,1 5,1 | name 5.5,0.5 – | poly 6.25,0 7.25,0 7.25,1 6.25,1 | name 6.75,0.5 S | plain 7.5,0 8.5,0 8.5,1 7.5,1 | name 8,0.5 – | poly 8.75,0 9.75,0 9.75,1 8.75,1 | name 9.25,0.5 S | plain 10,0 11,0 11,1 10,1 | name 10.5,0.5 – | poly 11.25,0 12.25,0 12.25,1 11.25,1 | name 11.75,0.5 S | plain 12.5,0 13.5,0 13.5,1 12.5,1 | name 13,0.5 –]]",
         "c": "The 5 students (S) leave 6 gaps (–). Each teacher goes in a different gap."
        }
       ],
       "ans": "$14\\,400$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a3-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Letters with conditions",
     "stem": "The letters of BANANAS are arranged in a row.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many different arrangements are there?",
       "sol": [
        {
         "p": "Some letters repeat. Count as if all the letters were different, then divide out the copies that look the same."
        },
        {
         "w": "$\\dfrac{7!}{3!\\,2!}$",
         "r": "Count the letters: $7$ in total, with three As and two Ns.",
         "m": "M1",
         "rules": [
          [
           "Arrangements with repeats",
           "$\\dfrac{n!}{p!\\,q!\\cdots}$",
           "$n = 7$, $p = 3$, $q = 2$"
          ]
         ],
         "y": "Swapping two As does not change the word. The three As can swap in $3!$ ways and the two Ns in $2!$ ways, so each word was counted $3! \\times 2!$ times."
        },
        {
         "w": "$= \\dfrac{5040}{6 \\times 2} = 420$",
         "r": "Work out each factorial, then divide.",
         "m": "A1",
         "rules": [
          [
           "Factorial",
           "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
           ""
          ]
         ],
         "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
        },
        {
         "k": "Test the rule on a word you can list. AAB gives $\\dfrac{3!}{2!} = 3$: AAB, ABA, BAA."
        }
       ],
       "ans": "$420$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In how many are the three As together?",
       "sol": [
        {
         "p": "\"Together\" means they move as one. Join the three As into a single block."
        },
        {
         "f": "[[geo auto 280 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 AAA | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 B | poly 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 N | poly 3.75,0 4.75,0 4.75,1 3.75,1 | name 4.25,0.5 N | poly 5,0 6,0 6,1 5,1 | name 5.5,0.5 S]]",
         "c": "The three As are one block, so there are 5 objects to arrange."
        },
        {
         "w": "$\\dfrac{5!}{2!}$",
         "r": "Arrange $5$ objects: AAA, B, N, N, S. Only the two Ns repeat.",
         "m": "M1",
         "rules": [
          [
           "Arrangements with repeats",
           "$\\dfrac{n!}{p!\\,q!\\cdots}$",
           "$n = 5$, $p = 2$"
          ]
         ],
         "y": "Swapping identical items changes nothing, so divide by the number of ways to swap each set of them."
        },
        {
         "w": "$= \\dfrac{120}{2} = 60$",
         "r": "Work out each factorial, then divide.",
         "m": "A1"
        },
        {
         "k": "Count another way. The block can start in $5$ places, and B, N, N, S fill the rest in $\\dfrac{4!}{2!} = 12$ ways: $5 \\times 12 = 60$."
        },
        {
         "n": "The As are identical, so the block has one order. If they were different people, you would also multiply by $3!$."
        }
       ],
       "ans": "$60$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "In how many does the arrangement start **and** end with a consonant?",
       "sol": [
        {
         "p": "Deal with the restricted letters first. The As cannot go at the ends, so place them, then fit the consonants around them."
        },
        {
         "f": "[[geo auto 330 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 C | plain 1.25,0 2.25,0 2.25,1 1.25,1 | plain 2.5,0 3.5,0 3.5,1 2.5,1 | plain 3.75,0 4.75,0 4.75,1 3.75,1 | plain 5,0 6,0 6,1 5,1 | plain 6.25,0 7.25,0 7.25,1 6.25,1 | poly 7.5,0 8.5,0 8.5,1 7.5,1 | name 8,0.5 C]]",
         "c": "The two ends are consonants (C)."
        },
        {
         "w": "$\\dbinom{5}{3} = \\dfrac{5!}{3!\\,2!} = 10$",
         "r": "Choose $3$ of the $5$ middle places for the As.",
         "m": "M1",
         "rules": [
          [
           "Combinations",
           "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 5$, $r = 3$"
          ]
         ],
         "y": "The As are identical, so only the set of places matters, not the order. That makes it a choice, not an arrangement."
        },
        {
         "w": "$\\dfrac{4!}{2!} = 12$",
         "r": "Arrange B, N, N, S in the other $4$ places.",
         "m": "M1",
         "rules": [
          [
           "Arrangements with repeats",
           "$\\dfrac{n!}{p!\\,q!\\cdots}$",
           "$n = 4$, $p = 2$"
          ]
         ],
         "y": "Swapping identical items changes nothing, so divide by the number of ways to swap each set of them."
        },
        {
         "w": "$10 \\times 12 = 120$",
         "r": "Do both stages, so multiply.",
         "m": "A1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           ""
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "k": "Use probability. Both ends are consonants with probability $\\tfrac47 \\times \\tfrac36 = \\tfrac27$, and $\\tfrac27 \\times 420 = 120$."
        }
       ],
       "ans": "$120$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "Combinations",
   "skills": "3.02",
   "topic": "Counting",
   "uses": [
    1,
    2
   ],
   "goal": "Count selections where the order does not matter, including selections with conditions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why is $\\dbinom{n}{r}$ smaller than ${}^nP_r$ when $r \\ge 2$?",
     "opts": [
      {
       "t": "Combinations leave out some objects",
       "fb": "Both use every object as a choice.",
       "ok": false
      },
      {
       "t": "Combinations allow repeats",
       "fb": "Neither of them allows repeats here.",
       "ok": false
      },
      {
       "t": "Permutations count each selection twice",
       "fb": "They count it $r!$ times, which is $2$ only when $r = 2$.",
       "ok": false
      },
      {
       "t": "Each selection of $r$ objects can be ordered in $r!$ ways",
       "fb": "So $\\dbinom{n}{r} = \\dfrac{{}^nP_r}{r!}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "${}^{n}P_{r} = \\dfrac{n!}{(n - r)!}$ and $\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
       "r": "Compare the two formulas. The second one has an extra $r!$ in the denominator."
      },
      {
       "w": "$\\dbinom{5}{3} = \\dfrac{60}{3!} = 10$",
       "r": "For example, the $60$ ordered choices of $3$ from $5$ are $10$ selections with $6$ orders each."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A club has $6$ juniors and $5$ seniors. A team needs $2$ juniors **and** $2$ seniors. Which calculation is correct?",
     "opts": [
      {
       "t": "${}^6P_2 \\times {}^5P_2$",
       "fb": "The order inside the team does not matter.",
       "ok": false
      },
      {
       "t": "$\\dbinom{6}{2} \\times \\dbinom{5}{2}$",
       "fb": "Each choice of juniors goes with each choice of seniors, so multiply.",
       "ok": true
      },
      {
       "t": "$\\dbinom{6}{2} + \\dbinom{5}{2}$",
       "fb": "Add only for separate cases. Here both choices are made.",
       "ok": false
      },
      {
       "t": "$\\dbinom{11}{4}$",
       "fb": "This allows any mix of juniors and seniors.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dbinom{6}{2} = 15$ and $\\dbinom{5}{2} = 10$",
       "r": "Choose the juniors and the seniors separately. The order does not matter."
      },
      {
       "w": "$15 \\times 10 = 150$",
       "r": "\"And\" means multiply, because each choice of juniors goes with each choice of seniors."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p3-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A committee of $4$ is chosen from $7$ women and $6$ men. You want **at least one** man. What is the quickest method?",
     "opts": [
      {
       "t": "Multiply $\\dbinom{7}{3}$ by $\\dbinom{6}{1}$",
       "fb": "This counts exactly one man.",
       "ok": false
      },
      {
       "t": "Choose one man, then any $3$ of the other $12$",
       "fb": "This counts a committee with two or more men several times.",
       "ok": false
      },
      {
       "t": "Add the cases with $1$, $2$ and $3$ men",
       "fb": "The case with $4$ men is missing. All four cases together would also work.",
       "ok": false
      },
      {
       "t": "Count all committees and subtract those with no men",
       "fb": "There is only one case to subtract.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "At least one man $=$ all committees $-$ committees with no men",
       "r": "The opposite of \"at least one\" is \"none\", which is only one case."
      },
      {
       "w": "$\\dbinom{13}{4} = 715$ and $\\dbinom{7}{4} = 35$",
       "r": "Count all committees, then those with $4$ women."
      },
      {
       "w": "$715 - 35 = 680$",
       "r": "Subtract."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "You know that $\\dbinom{20}{6} = 38\\,760$. What is $\\dbinom{20}{14}$?",
     "opts": [
      {
       "t": "$16\\,611$",
       "fb": "This cannot be found by scaling either.",
       "ok": false
      },
      {
       "t": "$38\\,760 \\times 14!$",
       "fb": "The order does not matter in either one.",
       "ok": false
      },
      {
       "t": "$38\\,760$",
       "fb": "Choosing $14$ to include is the same as choosing $6$ to leave out.",
       "ok": true
      },
      {
       "t": "$90\\,440$",
       "fb": "This cannot be found by scaling. It is $\\tfrac{14}{6}$ of the first value.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dbinom{n}{r} = \\dbinom{n}{n - r}$",
       "r": "Choosing $r$ objects to take is the same as choosing $n - r$ to leave."
      },
      {
       "w": "$\\dbinom{20}{14} = \\dbinom{20}{20 - 14} = \\dbinom{20}{6} = 38\\,760$",
       "r": "Substitute $n = 20$ and $r = 14$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Choose a group",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "In how many ways can $5$ books be chosen from $11$?",
       "sol": [
        {
         "w": "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$, so $\\dbinom{11}{5} = \\dfrac{11!}{5!\\,6!}$",
         "r": "The order of the books does not matter, so use a combination.",
         "m": "M1"
        },
        {
         "w": "$= 462$",
         "r": "Cancel $6!$, or use OPTN, PROB, nCr on the calculator.",
         "m": "A1"
        }
       ],
       "ans": "$462$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Ten people meet, and each pair shakes hands once. How many handshakes are there?",
       "sol": [
        {
         "h": "Method 1: Combination"
        },
        {
         "w": "$\\dbinom{10}{2} = \\dfrac{10 \\times 9}{2 \\times 1}$",
         "r": "Each handshake is a choice of $2$ people, and the order does not matter.",
         "m": "M1"
        },
        {
         "w": "$= 45$",
         "r": "Divide the numerator by the denominator.",
         "m": "A1"
        },
        {
         "h": "Method 2: Count each person"
        },
        {
         "w": "$\\dfrac{10 \\times 9}{2}$",
         "r": "Each of the $10$ people shakes $9$ hands. This counts every handshake twice.",
         "m": "M1"
        },
        {
         "w": "$= 45$",
         "r": "Divide the numerator by the denominator.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 200 200 | seg -0.927,-2.853 0.927,-2.853 | seg -0.927,-2.853 2.427,-1.763 | seg -0.927,-2.853 3,0 | seg -0.927,-2.853 2.427,1.763 | seg -0.927,-2.853 0.927,2.853 | seg -0.927,-2.853 -0.927,2.853 | seg -0.927,-2.853 -2.427,1.763 | seg -0.927,-2.853 -3,0 | seg -0.927,-2.853 -2.427,-1.763 | seg 0.927,-2.853 2.427,-1.763 | seg 0.927,-2.853 3,0 | seg 0.927,-2.853 2.427,1.763 | seg 0.927,-2.853 0.927,2.853 | seg 0.927,-2.853 -0.927,2.853 | seg 0.927,-2.853 -2.427,1.763 | seg 0.927,-2.853 -3,0 | seg 0.927,-2.853 -2.427,-1.763 | seg 2.427,-1.763 3,0 | seg 2.427,-1.763 2.427,1.763 | seg 2.427,-1.763 0.927,2.853 | seg 2.427,-1.763 -0.927,2.853 | seg 2.427,-1.763 -2.427,1.763 | seg 2.427,-1.763 -3,0 | seg 2.427,-1.763 -2.427,-1.763 | seg 3,0 2.427,1.763 | seg 3,0 0.927,2.853 | seg 3,0 -0.927,2.853 | seg 3,0 -2.427,1.763 | seg 3,0 -3,0 | seg 3,0 -2.427,-1.763 | seg 2.427,1.763 0.927,2.853 | seg 2.427,1.763 -0.927,2.853 | seg 2.427,1.763 -2.427,1.763 | seg 2.427,1.763 -3,0 | seg 2.427,1.763 -2.427,-1.763 | seg 0.927,2.853 -0.927,2.853 | seg 0.927,2.853 -2.427,1.763 | seg 0.927,2.853 -3,0 | seg 0.927,2.853 -2.427,-1.763 | seg -0.927,2.853 -2.427,1.763 | seg -0.927,2.853 -3,0 | seg -0.927,2.853 -2.427,-1.763 | seg -2.427,1.763 -3,0 | seg -2.427,1.763 -2.427,-1.763 | seg -3,0 -2.427,-1.763 | dot -0.927,-2.853 | dot 0.927,-2.853 | dot 2.427,-1.763 | dot 3,0 | dot 2.427,1.763 | dot 0.927,2.853 | dot -0.927,2.853 | dot -2.427,1.763 | dot -3,0 | dot -2.427,-1.763]]",
         "c": "Each point is a person and each line is a handshake. There are 45 lines."
        }
       ],
       "ans": "$45$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A mixed team",
     "stem": "A team of $5$ is chosen from $8$ swimmers and $4$ divers.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many teams have exactly $3$ swimmers?",
       "sol": [
        {
         "w": "$\\dbinom{8}{3} \\times \\dbinom{4}{2}$",
         "r": "Choose $3$ of the $8$ swimmers **and** $5 - 3 = 2$ of the $4$ divers.",
         "m": "M1"
        },
        {
         "w": "$= 56 \\times 6 = 336$",
         "r": "Multiply.",
         "m": "A1"
        }
       ],
       "ans": "$336$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "How many teams have at least one diver?",
       "sol": [
        {
         "h": "Method 1: Use the complement"
        },
        {
         "w": "$\\dbinom{12}{5} = 792$",
         "r": "Count all teams of $5$ from $12$ people.",
         "m": "M1"
        },
        {
         "w": "$\\dbinom{8}{5} = 56$",
         "r": "Count the teams with no divers: all $5$ are swimmers.",
         "m": "M1"
        },
        {
         "w": "$792 - 56 = 736$",
         "r": "Subtract the teams with no divers.",
         "m": "A1"
        },
        {
         "h": "Method 2: Add the cases"
        },
        {
         "w": "$\\dbinom{4}{1}\\dbinom{8}{4} + \\dbinom{4}{2}\\dbinom{8}{3} + \\dbinom{4}{3}\\dbinom{8}{2} + \\dbinom{4}{4}\\dbinom{8}{1}$",
         "r": "There can be $1$, $2$, $3$ or $4$ divers.",
         "m": "M1"
        },
        {
         "w": "$= 280 + 336 + 112 + 8$",
         "r": "Evaluate each case.",
         "m": "M1"
        },
        {
         "w": "$= 736$",
         "r": "Add the cases.",
         "m": "A1"
        }
       ],
       "ans": "$736$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "A team is chosen at random. Find the probability that it has at least one diver.",
       "sol": [
        {
         "w": "$\\dfrac{736}{792} = \\dfrac{92}{99} = 0.929$ $(0.929292\\ldots)$",
         "r": "Probability is the number of favorable teams divided by the number of all teams.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{92}{99} = 0.929$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a3-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Equations and conditions",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $\\dbinom{n}{2} = 3n + 9$.",
       "sol": [
        {
         "w": "$\\dbinom{n}{2} = \\dfrac{n!}{2!\\,(n - 2)!} = \\dfrac{n(n - 1)}{2}$",
         "r": "Write the combination with factors.",
         "m": "M1"
        },
        {
         "w": "$n(n - 1) = 6n + 18$, so $n^2 - 7n - 18 = 0$",
         "r": "Set it equal to $3n + 9$, multiply by $2$, and move every term to one side.",
         "m": "A1"
        },
        {
         "w": "$(n - 9)(n + 2) = 0$",
         "r": "Two numbers with product $-18$ and sum $-7$ are $-9$ and $2$.",
         "m": "M1"
        },
        {
         "w": "$n = 9$",
         "r": "Reject $n = -2$, because $n$ must be at least $2$.",
         "m": "A1"
        },
        {
         "n": "Check: $\\tfrac{9 \\times 8}{2} = 36$ and $3(9) + 9 = 36$."
        }
       ],
       "ans": "$n = 9$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Four cards are chosen from cards numbered $1$ to $9$. How many selections have an **even** sum?",
       "sol": [
        {
         "w": "$0$, $2$ or $4$ odd cards",
         "r": "The sum is even only when the number of odd cards is even. There are $5$ odd cards and $4$ even cards.",
         "m": "M1"
        },
        {
         "w": "$0$ odd: $\\dbinom{4}{4} = 1$, $\\;4$ odd: $\\dbinom{5}{4} = 5$",
         "r": "Count the two end cases.",
         "m": "A1"
        },
        {
         "w": "$2$ odd and $2$ even: $\\dbinom{5}{2}\\dbinom{4}{2} = 10 \\times 6 = 60$",
         "r": "Multiply the two choices.",
         "m": "A1"
        },
        {
         "w": "$1 + 60 + 5 = 66$",
         "r": "The cases cannot happen together, so add them.",
         "m": "A1"
        }
       ],
       "ans": "$66$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Tree diagrams and Venn diagrams",
   "skills": "3.03",
   "topic": "Probability",
   "uses": [],
   "goal": "Use a diagram to find the probability of \"and\", \"or\" and \"not\".",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How do you find a probability from a tree diagram?",
     "opts": [
      {
       "t": "Multiply every number on the tree",
       "fb": "One result uses only one path.",
       "ok": false
      },
      {
       "t": "Add every number on the tree",
       "fb": "The branches from one point already add to $1$.",
       "ok": false
      },
      {
       "t": "Add along the branches, and multiply the results of different paths",
       "fb": "This is the reverse.",
       "ok": false
      },
      {
       "t": "Multiply along the branches, and add the results of different paths",
       "fb": "\"And\" is along a path. \"Or\" joins separate paths.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[tree R 0.4 > R 0.4, R' 0.6 | R' 0.6 > R 0.4, R' 0.6]]",
       "c": "An example. The path for red twice has probability 0.4 × 0.4."
      },
      {
       "w": "$P(A \\text{ and then } B) = P(A) \\times P(B \\mid A)$",
       "r": "Multiply along one path. This is \"and\"."
      },
      {
       "w": "$P(\\text{event}) = P(\\text{path}_1) + P(\\text{path}_2) + \\cdots$",
       "r": "Different paths cannot happen together, so add them. This is \"or\"."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$P(A) = 0.6$, $P(B) = 0.5$ and $P(A \\cap B) = 0.2$. What is $P(A \\cup B)$?",
     "opts": [
      {
       "t": "$0.9$",
       "fb": "$0.6 + 0.5 - 0.2$. The overlap was counted twice.",
       "ok": true
      },
      {
       "t": "$1.1$",
       "fb": "A probability cannot be greater than $1$. Subtract the overlap.",
       "ok": false
      },
      {
       "t": "$0.7$",
       "fb": "Subtract the overlap once, not twice.",
       "ok": false
      },
      {
       "t": "$0.3$",
       "fb": "This is $0.6 \\times 0.5$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[venn A B | 0.4 | 0.2 | 0.3 | 0.1]]",
       "c": "The union is everything inside the two circles."
      },
      {
       "w": "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
       "r": "Write the addition rule. The overlap is in both $A$ and $B$, so it is counted twice."
      },
      {
       "w": "$= 0.6 + 0.5 - 0.2 = 0.9$",
       "r": "Substitute the values."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "In a group of $40$ students, $22$ take art, $17$ take music and $8$ take both. You draw a Venn diagram. Which number do you write first?",
     "opts": [
      {
       "t": "$40$, outside the circles",
       "fb": "Only the students who take neither go outside.",
       "ok": false
      },
      {
       "t": "$39$, in the overlap",
       "fb": "This is $22 + 17$, which counts some students twice.",
       "ok": false
      },
      {
       "t": "$22$, in the art circle",
       "fb": "Those $22$ include the $8$ who take both.",
       "ok": false
      },
      {
       "t": "$8$, in the overlap",
       "fb": "Then $22 - 8$ and $17 - 8$ fill the rest of each circle.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[venn A M | 14 | 8 | 9 | 9]]",
       "c": "Start with the 8 in the overlap, then find the other parts."
      },
      {
       "w": "Overlap: $8$",
       "r": "Start in the center. Both circles include these students."
      },
      {
       "w": "Art only: $22 - 8 = 14$, music only: $17 - 8 = 9$",
       "r": "Subtract the overlap from each circle."
      },
      {
       "w": "Neither: $40 - (14 + 8 + 9) = 9$",
       "r": "Subtract everyone inside the circles from the total."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$A$ and $B$ are mutually exclusive. What does the Venn diagram look like?",
     "opts": [
      {
       "t": "The overlap has probability $0$",
       "fb": "The two events cannot happen together.",
       "ok": true
      },
      {
       "t": "There is nothing outside the circles",
       "fb": "This would mean that $A \\cup B$ is certain.",
       "ok": false
      },
      {
       "t": "One circle is inside the other",
       "fb": "Then one event always comes with the other.",
       "ok": false
      },
      {
       "t": "The circles are the same size",
       "fb": "This is about how likely each one is.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[venn A B | P(A) | 0 | P(B) | ]]",
       "c": ""
      },
      {
       "w": "$P(A \\cap B) = 0$",
       "r": "Mutually exclusive means that both cannot happen together."
      },
      {
       "w": "$P(A \\cup B) = P(A) + P(B) - 0$",
       "r": "The addition rule becomes a simple sum, because nothing is counted twice."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A Venn diagram",
     "stem": "The diagram shows how many of $50$ people like tea ($T$) and coffee ($C$).\n\n[[venn T C | 16 | 11 | 15 | 8]]\n\nOne person is chosen at random. Find each probability.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$P(T \\cap C)$",
       "sol": [
        {
         "w": "$P(T \\cap C) = \\dfrac{n(T \\cap C)}{n(U)} = \\dfrac{11}{50}$",
         "r": "The overlap has $11$ people. Divide by the total.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{11}{50}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$P(T \\cup C)$",
       "sol": [
        {
         "h": "Method 1: Add the regions"
        },
        {
         "w": "$16 + 11 + 15 = 42$",
         "r": "Count everyone inside at least one circle.",
         "m": "M1"
        },
        {
         "w": "$P(T \\cup C) = \\dfrac{42}{50} = \\dfrac{21}{25}$",
         "r": "Divide by the total.",
         "m": "A1"
        },
        {
         "h": "Method 2: Addition rule"
        },
        {
         "w": "$P(T \\cup C) = P(T) + P(C) - P(T \\cap C) = \\dfrac{27}{50} + \\dfrac{26}{50} - \\dfrac{11}{50}$",
         "r": "Tea has $16 + 11 = 27$ people and coffee has $11 + 15 = 26$.",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac{42}{50} = \\dfrac{21}{25}$",
         "r": "Combine the fractions.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{21}{25}$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$P(T')$",
       "sol": [
        {
         "w": "$P(T') = \\dfrac{15 + 8}{50} = \\dfrac{23}{50}$",
         "r": "$T'$ is everyone outside the tea circle. This is also $1 - \\tfrac{27}{50}$.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{23}{50}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two draws",
     "stem": "A drawer has $5$ black socks and $4$ gray socks. Two socks are taken at random, one after the other, without replacement.\n\n[[tree B 5/9 > B 4/8, G 4/8 | G 4/9 > B 5/8, G 3/8]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that both socks are black.",
       "sol": [
        {
         "h": "Method 1: Tree diagram"
        },
        {
         "w": "$P(B_1 \\cap B_2) = \\dfrac59 \\times \\dfrac48$",
         "r": "Multiply along the path. After one black sock, $4$ of the $8$ socks left are black.",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac{20}{72} = \\dfrac{5}{18}$",
         "r": "Multiply and simplify the fraction.",
         "m": "A1"
        },
        {
         "h": "Method 2: Combinations"
        },
        {
         "w": "$\\dfrac{\\binom{5}{2}}{\\binom{9}{2}} = \\dfrac{10}{36}$",
         "r": "Divide the pairs of black socks by all pairs.",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac{5}{18}$",
         "r": "Divide the top and bottom by $2$.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{5}{18}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability that the socks are the same color.",
       "sol": [
        {
         "w": "$P(G_1 \\cap G_2) = \\dfrac49 \\times \\dfrac38 = \\dfrac{12}{72} = \\dfrac{3}{18}$",
         "r": "Find the other path with the same color.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{5}{18} + \\dfrac{3}{18}$",
         "r": "Both black **or** both gray: add the two paths.",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac{8}{18} = \\dfrac49$",
         "r": "Add and simplify the fraction.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac49$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Find the probability that the colors are different.",
       "sol": [
        {
         "w": "$P(\\text{different}) = 1 - P(\\text{same}) = 1 - \\dfrac49 = \\dfrac59$",
         "r": "The two socks are either the same color or different colors.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac59$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a3-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An unknown overlap",
     "stem": "In a school, $70\\%$ of students take a language, $45\\%$ play a sport, and $12\\%$ do neither.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the percentage who do both.",
       "sol": [
        {
         "w": "$P(L \\cup S) = 1 - 0.12 = 0.88$",
         "r": "Everyone does at least one, except those who do neither.",
         "m": "M1"
        },
        {
         "w": "$0.88 = 0.70 + 0.45 - P(L \\cap S)$",
         "r": "Use $P(L \\cup S) = P(L) + P(S) - P(L \\cap S)$.",
         "m": "M1"
        },
        {
         "w": "$P(L \\cap S) = 1.15 - 0.88 = 0.27$, so $27\\%$",
         "r": "Solve for the overlap.",
         "m": "A1"
        },
        {
         "f": "[[venn L S | 43% | 27% | 18% | 12%]]",
         "c": ""
        }
       ],
       "ans": "$27\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that a student does exactly one of the two.",
       "sol": [
        {
         "w": "$(0.70 - 0.27) + (0.45 - 0.27)$",
         "r": "Find language only and sport only. Take the overlap out of each.",
         "m": "M1"
        },
        {
         "w": "$= 0.43 + 0.18 = 0.61$",
         "r": "Add. This is also $0.88 - 0.27$.",
         "m": "A1"
        }
       ],
       "ans": "$0.61$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Three students are chosen at random from this large school. Find the probability that at least one does neither activity.",
       "sol": [
        {
         "w": "$P(\\text{at least one does neither}) = 1 - P(\\text{none does neither})$",
         "r": "Use the complement for \"at least one\".",
         "m": "M1"
        },
        {
         "w": "$0.88^3 = 0.681$ $(0.681472)$",
         "r": "Each student does something with probability $0.88$. The school is large, so treat the three choices as independent.",
         "m": "M1"
        },
        {
         "w": "$1 - 0.681472 = 0.319$ $(0.318528)$",
         "r": "Subtract the unrounded value.",
         "m": "A1"
        }
       ],
       "ans": "$0.319$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 5,
   "title": "Conditional probability",
   "skills": "3.04",
   "topic": "Probability",
   "uses": [
    4
   ],
   "goal": "Find a probability when you already know that something has happened.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p5-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does $P(A \\mid B)$ mean?",
     "opts": [
      {
       "t": "The probability of $A$ divided by the probability of $B$",
       "fb": "The line is not a division sign.",
       "ok": false
      },
      {
       "t": "The probability of $B$, given that $A$ has happened",
       "fb": "The condition comes after the line.",
       "ok": false
      },
      {
       "t": "The probability of $A$ and $B$ together",
       "fb": "That is $P(A \\cap B)$.",
       "ok": false
      },
      {
       "t": "The probability of $A$, given that $B$ has happened",
       "fb": "$B$ becomes the new total.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$",
       "r": "Write the formula. Read the line as \"given\"."
      },
      {
       "w": "The new total is $B$",
       "r": "You know that $B$ has happened, so only the part of $A$ inside $B$ counts."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p5-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "The table shows $100$ students. One **girl** is chosen at random.\n\n|   ¦ Walks ¦ Takes the bus\n| Boys ¦ $18$ ¦ $30$\n| Girls ¦ $24$ ¦ $28$\n\nWhich denominator do you use for the probability that she walks?",
     "opts": [
      {
       "t": "$100$",
       "fb": "The boys cannot be chosen.",
       "ok": false
      },
      {
       "t": "$52$",
       "fb": "Only the girls can be chosen, and $24 + 28 = 52$.",
       "ok": true
      },
      {
       "t": "$24$",
       "fb": "This is the numerator.",
       "ok": false
      },
      {
       "t": "$42$",
       "fb": "This is the number who walk. The condition is \"girl\".",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$24 + 28 = 52$ girls",
       "r": "The condition is \"girl\", so only this row counts."
      },
      {
       "w": "$P(\\text{walks} \\mid \\text{girl}) = \\dfrac{24}{52} = \\dfrac{6}{13}$",
       "r": "Divide the girls who walk by all the girls, not by $100$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$P(A \\cap B) = 0.12$, $P(A) = 0.3$ and $P(B) = 0.4$. A student says $P(A \\mid B) = \\dfrac{0.12}{0.3}$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "This gives $P(B \\mid A) = 0.4$.",
       "ok": false
      },
      {
       "t": "They should multiply $0.12$ by $0.3$",
       "fb": "A conditional probability is a quotient.",
       "ok": false
      },
      {
       "t": "They divided by $P(A)$ instead of $P(B)$",
       "fb": "The condition is $B$, so the answer is $\\dfrac{0.12}{0.4} = 0.3$.",
       "ok": true
      },
      {
       "t": "The numerator should be $P(A)$",
       "fb": "The numerator is the overlap.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$",
       "r": "Divide by the event after the line. Here it is $B$."
      },
      {
       "w": "$= \\dfrac{0.12}{0.4} = 0.3$",
       "r": "Substitute $P(B) = 0.4$, not $P(A) = 0.3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A test finds that $P(\\text{rain} \\mid \\text{clouds}) = 0.5$ and $P(\\text{clouds} \\mid \\text{rain}) = 0.95$. What does this show?",
     "opts": [
      {
       "t": "Rain and clouds are independent",
       "fb": "Independence would give $P(\\text{rain} \\mid \\text{clouds}) = P(\\text{rain})$.",
       "ok": false
      },
      {
       "t": "Reversing the condition changes the probability",
       "fb": "The two denominators are different.",
       "ok": true
      },
      {
       "t": "One of the values must be wrong",
       "fb": "Both can be correct.",
       "ok": false
      },
      {
       "t": "It rains on $95\\%$ of days",
       "fb": "The $0.95$ is only for days with rain.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$P(R \\mid C) = \\dfrac{P(R \\cap C)}{P(C)} = 0.5$ and $P(C \\mid R) = \\dfrac{P(R \\cap C)}{P(R)} = 0.95$",
       "r": "Write both formulas. They have the same numerator."
      },
      {
       "w": "$P(C) \\ne P(R)$",
       "r": "The denominators are different, so the results are different."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "From a table",
     "stem": "The table shows $80$ customers at a cafe.\n\n|   ¦ Hot drink ¦ Cold drink\n| Morning ¦ $27$ ¦ $9$\n| Afternoon ¦ $14$ ¦ $30$\n\nOne customer is chosen at random. Find the probability that the customer:",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "had a cold drink",
       "sol": [
        {
         "w": "$P(\\text{cold}) = \\dfrac{9 + 30}{80} = \\dfrac{39}{80}$",
         "r": "There is no condition, so divide by all $80$ customers.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{39}{80}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "had a cold drink, given that they came in the afternoon",
       "sol": [
        {
         "w": "$14 + 30 = 44$",
         "r": "The condition is \"afternoon\", so the total is the afternoon row.",
         "m": "M1"
        },
        {
         "w": "$P(\\text{cold} \\mid \\text{afternoon}) = \\dfrac{30}{44} = \\dfrac{15}{22}$",
         "r": "Divide the afternoon customers with a cold drink by this total.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{15}{22}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "came in the morning, given that they had a hot drink",
       "sol": [
        {
         "w": "$27 + 14 = 41$",
         "r": "The condition is \"hot drink\", so the total is the hot drink column.",
         "m": "M1"
        },
        {
         "w": "$P(\\text{morning} \\mid \\text{hot}) = \\dfrac{27}{41}$",
         "r": "Divide the hot drinks sold in the morning by this total.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{27}{41}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a3-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Use the formula",
     "stem": "$P(A) = 0.55$, $P(B) = 0.4$ and $P(A \\cup B) = 0.73$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $P(A \\cap B)$.",
       "sol": [
        {
         "w": "$0.73 = 0.55 + 0.4 - P(A \\cap B)$",
         "r": "Substitute into $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
         "m": "M1"
        },
        {
         "w": "$P(A \\cap B) = 0.95 - 0.73 = 0.22$",
         "r": "Solve for the overlap.",
         "m": "A1"
        },
        {
         "f": "[[venn A B | 0.33 | 0.22 | 0.18 | 0.27]]",
         "c": ""
        }
       ],
       "ans": "$0.22$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $P(A \\mid B)$.",
       "sol": [
        {
         "w": "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{0.22}{0.4}$",
         "r": "Write the formula, then substitute.",
         "m": "M1"
        },
        {
         "w": "$= 0.55$",
         "r": "Divide the numerator by the denominator.",
         "m": "A1"
        }
       ],
       "ans": "$0.55$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find $P(A \\mid B')$.",
       "sol": [
        {
         "w": "$P(A \\mid B') = \\dfrac{P(A \\cap B')}{P(B')}$, with $P(A \\cap B') = 0.55 - 0.22 = 0.33$",
         "r": "Write the formula. The part of $A$ outside $B$ is $A$ without the overlap.",
         "m": "M1"
        },
        {
         "w": "$P(B') = 1 - 0.4 = 0.6$",
         "r": "Use the complement of $B$.",
         "m": "M1"
        },
        {
         "w": "$P(A \\mid B') = \\dfrac{0.33}{0.6} = 0.55$",
         "r": "Divide the numerator by the denominator.",
         "m": "A1"
        },
        {
         "n": "$P(A \\mid B) = P(A \\mid B') = P(A) = 0.55$, so $A$ and $B$ are independent."
        }
       ],
       "ans": "$0.55$"
      }
     ],
     "marks": 7
    },
    {
     "id": "a3-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two draws with a condition",
     "stem": "A pack holds $7$ working batteries and $3$ dead ones. Two are taken at random without replacement.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that at least one is dead.",
       "sol": [
        {
         "f": "[[tree W 7/10 > W 6/9, D 3/9 | D 3/10 > W 7/9, D 2/9]]",
         "c": "W is a working battery and D is a dead one."
        },
        {
         "w": "$1 - P(\\text{both work}) = 1 - \\dfrac{7}{10} \\times \\dfrac{6}{9}$",
         "r": "Use the complement. After one working battery, $6$ of the $9$ left work.",
         "m": "M1"
        },
        {
         "w": "$= 1 - \\dfrac{42}{90} = \\dfrac{48}{90} = \\dfrac{8}{15}$",
         "r": "Subtract and simplify the fraction.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{8}{15}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability that both are dead, given that at least one is dead.",
       "sol": [
        {
         "w": "$P(\\text{both dead}) = \\dfrac{3}{10} \\times \\dfrac{2}{9} = \\dfrac{6}{90} = \\dfrac{1}{15}$",
         "r": "Multiply along the path.",
         "m": "A1"
        },
        {
         "w": "$P(\\text{both} \\mid \\text{at least one}) = \\dfrac{P(\\text{both dead})}{P(\\text{at least one dead})}$",
         "r": "\"Both dead\" is inside \"at least one dead\", so the intersection is just \"both dead\".",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac{1}{15} \\div \\dfrac{8}{15} = \\dfrac18$",
         "r": "Divide by the result of part (a).",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac18$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the probability that the first is dead, given that the second is dead.",
       "sol": [
        {
         "w": "$P(D_2) = \\dfrac{3}{10} \\times \\dfrac29 + \\dfrac{7}{10} \\times \\dfrac39 = \\dfrac{6 + 21}{90} = \\dfrac{27}{90}$",
         "r": "Two paths end in a dead second battery: dead then dead, and working then dead.",
         "m": "M1"
        },
        {
         "w": "$P(D_1 \\mid D_2) = \\dfrac{P(D_1 \\cap D_2)}{P(D_2)} = \\dfrac{6}{90} \\div \\dfrac{27}{90}$",
         "r": "Write the formula. The numerator is \"both dead\" from part (b).",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac{6}{27} = \\dfrac29$",
         "r": "Divide and simplify the fraction.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac29$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 6,
   "title": "Independent and dependent events",
   "skills": "3.05",
   "topic": "Probability",
   "uses": [
    4,
    5
   ],
   "goal": "Test whether events are independent, and use independence correctly.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p6-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$A$ and $B$ are independent. Which statement must be true?",
     "opts": [
      {
       "t": "$P(A) = P(B)$",
       "fb": "The two events can have different probabilities.",
       "ok": false
      },
      {
       "t": "$P(A \\cup B) = P(A) + P(B)$",
       "fb": "This is true only for mutually exclusive events.",
       "ok": false
      },
      {
       "t": "$P(A \\cap B) = 0$",
       "fb": "This means mutually exclusive.",
       "ok": false
      },
      {
       "t": "$P(A \\cap B) = P(A) \\cdot P(B)$",
       "fb": "This is the test for independence.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$P(A \\cap B) = P(A) \\cdot P(B)$",
       "r": "This is the definition of independent events."
      },
      {
       "w": "$P(A \\mid B) = \\dfrac{P(A) \\cdot P(B)}{P(B)} = P(A)$",
       "r": "So knowing that $B$ has happened does not change the probability of $A$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says, \"Mutually exclusive events are independent, because they have nothing to do with each other.\" Both events have positive probabilities. Why is this wrong?",
     "opts": [
      {
       "t": "If one happens, the other cannot, so knowing one changes the other",
       "fb": "$P(A \\mid B) = 0$, which is not $P(A)$.",
       "ok": true
      },
      {
       "t": "Mutually exclusive events always happen together",
       "fb": "They never happen together.",
       "ok": false
      },
      {
       "t": "Independent events must have equal probabilities",
       "fb": "They do not need to.",
       "ok": false
      },
      {
       "t": "It is correct",
       "fb": "Compare $P(A \\cap B) = 0$ with $P(A)P(B) > 0$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$P(A \\cap B) = 0$",
       "r": "Mutually exclusive events cannot happen together."
      },
      {
       "w": "$P(A) \\cdot P(B) > 0$",
       "r": "Both probabilities are positive, so the product is positive."
      },
      {
       "w": "$P(A \\cap B) \\ne P(A) \\cdot P(B)$",
       "r": "The test for independence fails."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p6-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which pair of events is dependent?",
     "opts": [
      {
       "t": "Tossing heads on a coin and rolling an even number on a die",
       "fb": "The coin does not affect the die.",
       "ok": false
      },
      {
       "t": "Drawing a red card, putting it back, then drawing another red card",
       "fb": "The pack is the same each time.",
       "ok": false
      },
      {
       "t": "Drawing a red card, then drawing a second red card without putting the first back",
       "fb": "The first draw changes the pack.",
       "ok": true
      },
      {
       "t": "Rolling a $6$, then rolling another $6$",
       "fb": "The die does not remember the first roll.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$P(\\text{2nd red}) = \\tfrac{26}{52}$ if the first card goes back",
       "r": "The pack is the same, so the draws are independent."
      },
      {
       "w": "$P(\\text{2nd red} \\mid \\text{1st red}) = \\tfrac{25}{51}$ if it does not",
       "r": "One red card is missing, so the probability changes. The events are dependent."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$P(A) = 0.4$, $P(B) = 0.25$ and $P(A \\cap B) = 0.1$. What can you conclude?",
     "opts": [
      {
       "t": "$A$ and $B$ are mutually exclusive",
       "fb": "The overlap is not $0$.",
       "ok": false
      },
      {
       "t": "$A$ and $B$ are independent",
       "fb": "$0.4 \\times 0.25 = 0.1$, which matches.",
       "ok": true
      },
      {
       "t": "$P(A \\mid B) = 0.25$",
       "fb": "$P(A \\mid B) = \\tfrac{0.1}{0.25} = 0.4$.",
       "ok": false
      },
      {
       "t": "$A$ and $B$ are dependent",
       "fb": "The product rule holds, so they are independent.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[venn A B | 0.3 | 0.1 | 0.15 | 0.45]]",
       "c": "The overlap equals 0.4 × 0.25, so the events are independent."
      },
      {
       "w": "$P(A) \\cdot P(B) = 0.4 \\times 0.25 = 0.1$",
       "r": "Find the product."
      },
      {
       "w": "$P(A \\cap B) = 0.1$",
       "r": "Compare it with the given intersection. They are equal, so the events are independent."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use independence",
     "stem": "A spinner lands on green with probability $0.3$. A fair die is rolled at the same time.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability of green and a number greater than $4$.",
       "sol": [
        {
         "w": "$P(G \\cap F) = P(G) \\times P(F) = 0.3 \\times \\dfrac26$",
         "r": "The spinner and the die are independent. Numbers greater than $4$ are $5$ and $6$.",
         "m": "M1"
        },
        {
         "w": "$= 0.1$",
         "r": "Multiply.",
         "m": "A1"
        }
       ],
       "ans": "$0.1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability of green or a number greater than $4$.",
       "sol": [
        {
         "w": "$P(G \\cup F) = P(G) + P(F) - P(G \\cap F) = 0.3 + \\dfrac13 - 0.1$",
         "r": "Use the addition rule, with the intersection from part (a).",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac{8}{15} = 0.533$ $(0.533333\\ldots)$",
         "r": "Combine $0.2 + \\tfrac13$.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{8}{15} = 0.533$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Test for independence",
     "stem": "A survey asks $200$ people about glasses and reading.\n\n|   ¦ Reads daily ¦ Does not read daily\n| Wears glasses ¦ $42$ ¦ $38$\n| No glasses ¦ $48$ ¦ $72$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $P(\\text{reads daily})$ and $P(\\text{reads daily} \\mid \\text{glasses})$.",
       "sol": [
        {
         "p": "Let $R$ be \"reads daily\" and $G$ be \"wears glasses\". The first probability is about everyone. The second is only about the people with glasses, so its denominator is smaller."
        },
        {
         "w": "$P(R) = \\dfrac{42 + 48}{200} = \\dfrac{90}{200} = 0.45$",
         "r": "Divide all the daily readers by all the people.",
         "m": "A1",
         "rules": [
          [
           "Probability",
           "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
           "$n(R) = 42 + 48$, total $200$"
          ]
         ],
         "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
        },
        {
         "w": "$P(R \\mid G) = \\dfrac{42}{42 + 38} = \\dfrac{42}{80} = 0.525$",
         "r": "Use only the row for people with glasses.",
         "m": "A1",
         "rules": [
          [
           "Conditional probability",
           "$P(A \\mid B) = \\dfrac{n(A \\cap B)}{n(B)}$",
           "$n(R \\cap G) = 42$, $n(G) = 42 + 38$"
          ]
         ],
         "y": "\"Given glasses\" means you already know the person wears glasses. Nobody else can be the person, so they leave the total."
        },
        {
         "k": "People without glasses read daily at a rate of $\\dfrac{48}{120} = 0.4$. The rate for everyone, $0.45$, must lie between $0.4$ and $0.525$, and it does."
        }
       ],
       "ans": "$0.45$ and $0.525$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Are the two events independent in this group? Explain.",
       "sol": [
        {
         "p": "Independent means that knowing about glasses tells you nothing about reading. So compare the two probabilities from part (a)."
        },
        {
         "w": "$P(R \\mid G) = 0.525$ and $P(R) = 0.45$",
         "r": "Compare the probability with the condition and the probability without it.",
         "m": "M1",
         "rules": [
          [
           "Test for independence",
           "$P(A \\mid B) = P(A)$",
           "$A$ is $R$, $B$ is $G$"
          ]
         ],
         "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
        },
        {
         "w": "$0.525 \\ne 0.45$, so the events are not independent.",
         "r": "State the conclusion and the reason.",
         "m": "R1"
        },
        {
         "k": "Use the other test, $P(A \\cap B) = P(A) \\cdot P(B)$. Here $\\tfrac{42}{200} = 0.21$ but $0.45 \\times 0.4 = 0.18$, so they are not equal."
        }
       ],
       "ans": "No"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "How many of the $80$ people with glasses would read daily if the events were independent?",
       "sol": [
        {
         "p": "If the events were independent, people with glasses would read daily at the same rate as everyone."
        },
        {
         "w": "$80 \\times 0.45$",
         "r": "Multiply the number of people with glasses by the rate for everyone.",
         "m": "M1",
         "rules": [
          [
           "Expected number",
           "$n \\times P(A)$",
           "$n = 80$, $P(R) = 0.45$"
          ]
         ],
         "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
        },
        {
         "w": "$= 36$",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "$\\dfrac{36}{80} = 0.45$, which matches $P(R)$. The survey found $42$, which is more than $36$, so the events are not independent."
        }
       ],
       "ans": "$36$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a3-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find an unknown",
     "stem": "$A$ and $B$ are independent, $P(A) = p$, $P(B) = p + 0.1$ and $P(A \\cup B) = 0.64$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $p^2 - 1.9p + 0.54 = 0$.",
       "sol": [
        {
         "w": "$P(A \\cap B) = P(A) \\cdot P(B) = p(p + 0.1)$",
         "r": "$A$ and $B$ are independent.",
         "m": "M1"
        },
        {
         "w": "$0.64 = p + (p + 0.1) - p(p + 0.1)$",
         "r": "Substitute into $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
         "m": "M1"
        },
        {
         "w": "$0.64 = 2p + 0.1 - p^2 - 0.1p = 1.9p + 0.1 - p^2$",
         "r": "Expand and combine like terms.",
         "m": "A1"
        },
        {
         "w": "$p^2 - 1.9p + 0.54 = 0$",
         "r": "Move every term to the left side.",
         "m": "AG"
        }
       ],
       "ans": "$p^2 - 1.9p + 0.54 = 0$, as required"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $p$.",
       "sol": [
        {
         "w": "$p = \\dfrac{1.9 \\pm \\sqrt{(-1.9)^2 - 4(1)(0.54)}}{2} = \\dfrac{1.9 \\pm \\sqrt{1.45}}{2}$",
         "r": "Use the quadratic formula. You can also graph $y = x^2 - 1.9x + 0.54$ and use G-Solv, then ROOT.",
         "m": "M1"
        },
        {
         "w": "$p = 0.348$ $(0.347920\\ldots)$",
         "r": "Reject $p = 1.55$, because a probability is at most $1$.",
         "m": "A1"
        }
       ],
       "ans": "$p = 0.348$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that exactly one of $A$ and $B$ happens.",
       "sol": [
        {
         "w": "$P(\\text{exactly one}) = P(A \\cup B) - P(A \\cap B) = 0.64 - p(p + 0.1)$",
         "r": "Take the overlap out of the union.",
         "m": "M1"
        },
        {
         "w": "$= 0.64 - 0.155840\\ldots = 0.484$ $(0.484159\\ldots)$",
         "r": "Substitute the unrounded value of $p$.",
         "m": "A1"
        },
        {
         "f": "[[venn A B | 0.192 | 0.156 | 0.292 | 0.360]]",
         "c": "The probability of exactly one event is 0.192 + 0.292."
        }
       ],
       "ans": "$0.484$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 7,
   "title": "Bayes' formula",
   "skills": "3.06",
   "topic": "Probability",
   "uses": [
    5
   ],
   "goal": "Reverse a conditional probability: find the chance of a cause when you know the result.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "When do you need Bayes' formula?",
     "opts": [
      {
       "t": "You want the number of ways to choose a group",
       "fb": "Use combinations.",
       "ok": false
      },
      {
       "t": "You want the probability of two independent events",
       "fb": "Multiply their probabilities.",
       "ok": false
      },
      {
       "t": "You want $P(A \\cup B)$",
       "fb": "Use the addition rule.",
       "ok": false
      },
      {
       "t": "You know $P(\\text{result} \\mid \\text{cause})$ and want $P(\\text{cause} \\mid \\text{result})$",
       "fb": "Bayes' formula reverses the condition.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$P(C \\mid R) = \\dfrac{P(C \\cap R)}{P(R)} = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
       "r": "Start from conditional probability. The numerator is one path of the tree."
      },
      {
       "w": "$P(R) = $ the sum of all paths that end in $R$",
       "r": "So Bayes' formula is the path you want, divided by all paths to the result."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p7-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Machine X makes $60\\%$ of the parts and machine Y makes $40\\%$. Of these, $2\\%$ from X and $5\\%$ from Y are faulty. A part is faulty, and you want the probability that it came from Y. What do you find first?",
     "opts": [
      {
       "t": "$0.4 + 0.05$",
       "fb": "Multiply along a branch instead of adding.",
       "ok": false
      },
      {
       "t": "$P(\\text{faulty}) = 0.6(0.02) + 0.4(0.05)$",
       "fb": "This is the denominator: every path that ends in \"faulty\".",
       "ok": true
      },
      {
       "t": "$\\dfrac{0.05}{0.07}$",
       "fb": "This ignores how many parts each machine makes.",
       "ok": false
      },
      {
       "t": "$0.05 - 0.02$",
       "fb": "The difference is not a probability of anything here.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[tree X 0.6 > F 0.02, F' 0.98 | Y 0.4 > F 0.05, F' 0.95]]",
       "c": "F means faulty. Two paths end in F."
      },
      {
       "w": "$P(F) = 0.6(0.02) + 0.4(0.05) = 0.012 + 0.020 = 0.032$",
       "r": "Add both paths that end in \"faulty\". This is the denominator."
      },
      {
       "w": "$P(Y \\mid F) = \\dfrac{P(Y)\\,P(F \\mid Y)}{P(F)} = \\dfrac{0.020}{0.032} = 0.625$",
       "r": "Divide the Y path by the total."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A test for a rare condition is positive for $99\\%$ of people who have it. Sam's test is positive. Sam says, \"There is a $99\\%$ chance that I have it.\" What is the mistake?",
     "opts": [
      {
       "t": "There is no mistake",
       "fb": "The answer also depends on how common the condition is.",
       "ok": false
      },
      {
       "t": "Sam confused $P(\\text{positive} \\mid \\text{has it})$ with $P(\\text{has it} \\mid \\text{positive})$",
       "fb": "If the condition is rare, most positive results can come from people without it.",
       "ok": true
      },
      {
       "t": "The test must be wrong",
       "fb": "The test can be accurate and Sam can still be mistaken.",
       "ok": false
      },
      {
       "t": "The chance is $1\\%$",
       "fb": "$1\\%$ is the chance of a negative result for a person who has it.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[tree C 0.001 > + 0.99, − 0.01 | C' 0.999 > + 0.02, − 0.98]]",
       "c": "An example for a rare condition C. Most of the positive results come from the lower branch, the people without it."
      },
      {
       "w": "$P(\\text{positive} \\mid \\text{has it}) = 0.99$",
       "r": "This is what the test maker states."
      },
      {
       "w": "$P(\\text{has it} \\mid \\text{positive}) = \\dfrac{\\text{true positives}}{\\text{true positives} + \\text{false positives}}$",
       "r": "This is what Sam wants to know."
      },
      {
       "w": "If few people have it, false positives can be the larger number",
       "r": "So the two probabilities can be very different."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a Bayes calculation, the probability of a cause was $0.10$ before a test and $0.45$ after a positive result. What does this mean?",
     "opts": [
      {
       "t": "The result has no effect",
       "fb": "The probability went from $0.10$ to $0.45$.",
       "ok": false
      },
      {
       "t": "The test is right $45\\%$ of the time",
       "fb": "$0.45$ is about this result, not about the test in general.",
       "ok": false
      },
      {
       "t": "The cause is now certain",
       "fb": "That would be a probability of $1$.",
       "ok": false
      },
      {
       "t": "The result makes the cause more likely, but it is still less likely than not",
       "fb": "$0.45$ is below $0.5$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$P(C) = 0.10$ and $P(C \\mid \\text{positive}) = 0.45$",
       "r": "Compare the values before and after the result."
      },
      {
       "w": "$0.45 > 0.10$",
       "r": "The cause is now more likely."
      },
      {
       "w": "$0.45 < 0.5$",
       "r": "It is still less likely than not."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two bakeries",
     "stem": "A cafe buys $70\\%$ of its bread from bakery A and $30\\%$ from bakery B. Of the loaves, $4\\%$ from A and $10\\%$ from B arrive late.\n\n[[tree A 0.7 > L 0.04, L' 0.96 | B 0.3 > L 0.10, L' 0.90]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that a loaf is late.",
       "sol": [
        {
         "w": "$P(L) = P(A)P(L \\mid A) + P(B)P(L \\mid B) = 0.7(0.04) + 0.3(0.10)$",
         "r": "Add the two paths that end in \"late\".",
         "m": "M1"
        },
        {
         "w": "$= 0.028 + 0.030 = 0.058$",
         "r": "Multiply, then add.",
         "m": "A1"
        }
       ],
       "ans": "$0.058$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A loaf is late. Find the probability that it came from bakery B.",
       "sol": [
        {
         "w": "$P(B \\mid L) = \\dfrac{P(B)\\,P(L \\mid B)}{P(L)} = \\dfrac{0.030}{0.058}$",
         "r": "Use Bayes' formula: the B path divided by all late paths.",
         "m": "M1"
        },
        {
         "w": "$= 0.517$ $(0.517241\\ldots)$",
         "r": "Divide the numerator by the denominator.",
         "m": "A1"
        }
       ],
       "ans": "$0.517$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A screening test",
     "stem": "$2\\%$ of a population has a condition. A test is positive for $95\\%$ of people with it and for $8\\%$ of people without it.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the probability that a random person tests positive.",
       "sol": [
        {
         "f": "[[tree C 0.02 > + 0.95, − 0.05 | C' 0.98 > + 0.08, − 0.92]]",
         "c": "C is the condition and + is a positive test."
        },
        {
         "w": "$P(C \\cap +) = 0.02 \\times 0.95 = 0.019$",
         "r": "Find the path \"has it and tests positive\".",
         "m": "M1"
        },
        {
         "w": "$P(C' \\cap +) = 0.98 \\times 0.08 = 0.0784$",
         "r": "Find the path \"does not have it but tests positive\".",
         "m": "M1"
        },
        {
         "w": "$P(+) = 0.019 + 0.0784 = 0.0974$",
         "r": "Add the two paths.",
         "m": "A1"
        }
       ],
       "ans": "$0.0974$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A person tests positive. Find the probability that they have the condition.",
       "sol": [
        {
         "h": "Method 1: Bayes' formula"
        },
        {
         "w": "$P(C \\mid +) = \\dfrac{P(C)\\,P(+ \\mid C)}{P(+)} = \\dfrac{0.019}{0.0974}$",
         "r": "Divide the path you want by all the paths to a positive result.",
         "m": "M1"
        },
        {
         "w": "$= 0.195$ $(0.195071\\ldots)$",
         "r": "Divide the numerator by the denominator.",
         "m": "A1"
        },
        {
         "h": "Method 2: Imagine 10 000 people"
        },
        {
         "w": "$200$ have it and $190$ of them test positive. $9800$ do not, and $784$ of them test positive",
         "r": "Take $2\\%$ of $10\\,000$, then $95\\%$ of $200$ and $8\\%$ of $9800$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{190}{190 + 784} = \\dfrac{190}{974} = 0.195$",
         "r": "Divide the true positives by all the positives.",
         "m": "A1"
        }
       ],
       "ans": "$0.195$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Explain why this value is so low, although the test is quite accurate.",
       "sol": [
        {
         "w": "Only $2\\%$ of people have the condition, so $98\\%$ can give a false positive",
         "r": "Compare the sizes of the two groups.",
         "m": "R1"
        },
        {
         "w": "$0.0784 > 0.019$",
         "r": "False positives outnumber true positives, so most positive results are wrong.",
         "m": "R1"
        }
       ],
       "ans": "Most positive results come from the many people without the condition"
      }
     ],
     "marks": 7
    },
    {
     "id": "a3-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Three routes and an unknown",
     "stem": "A driver takes route A, B or C with probabilities $0.5$, $0.3$ and $0.2$. The probabilities of being late are $0.1$ for A, $0.2$ for B and $x$ for C. When the driver is late, the probability that they took route C is $\\dfrac{4}{15}$.\n\n[[tree A 0.5 > L 0.1, L' 0.9 | B 0.3 > L 0.2, L' 0.8 | C 0.2 > L x, L' 1−x]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $P(\\text{late})$ in terms of $x$.",
       "sol": [
        {
         "w": "$P(\\text{late}) = 0.5(0.1) + 0.3(0.2) + 0.2(x)$",
         "r": "Add the three paths that end in \"late\".",
         "m": "M1"
        },
        {
         "w": "$= 0.05 + 0.06 + 0.2x = 0.11 + 0.2x$",
         "r": "Multiply, then combine the constants.",
         "m": "A1"
        }
       ],
       "ans": "$0.11 + 0.2x$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $x$.",
       "sol": [
        {
         "w": "$P(C \\mid \\text{late}) = \\dfrac{P(C)\\,P(\\text{late} \\mid C)}{P(\\text{late})} = \\dfrac{0.2x}{0.11 + 0.2x} = \\dfrac{4}{15}$",
         "r": "Use Bayes' formula, then set it equal to $\\tfrac{4}{15}$.",
         "m": "M1"
        },
        {
         "w": "$15(0.2x) = 4(0.11 + 0.2x)$, so $3x = 0.44 + 0.8x$",
         "r": "Multiply both sides by both denominators, then expand.",
         "m": "A1"
        },
        {
         "w": "$2.2x = 0.44$, so $x = 0.2$",
         "r": "Subtract $0.8x$, then divide by $2.2$.",
         "m": "A1"
        }
       ],
       "ans": "$x = 0.2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The driver is **not** late. Find the probability that they took route A.",
       "sol": [
        {
         "w": "$P(\\text{late}) = 0.11 + 0.2(0.2) = 0.15$, so $P(\\text{not late}) = 0.85$",
         "r": "Substitute $x = 0.2$, then use the complement.",
         "m": ""
        },
        {
         "w": "$P(A \\mid \\text{not late}) = \\dfrac{0.5(1 - 0.1)}{0.85} = \\dfrac{0.45}{0.85}$",
         "r": "Use Bayes' formula with the \"not late\" branches.",
         "m": "M1"
        },
        {
         "w": "$= 0.529$ $(0.529411\\ldots)$",
         "r": "Divide the numerator by the denominator.",
         "m": "A1"
        }
       ],
       "ans": "$0.529$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Discrete and continuous data",
   "skills": "3.07",
   "topic": "Probability distributions",
   "uses": [],
   "goal": "Decide whether a variable is discrete or continuous, and what that means for its probabilities.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p8-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which variable is continuous?",
     "opts": [
      {
       "t": "A shoe size, such as $7$, $7\\tfrac12$ or $8$",
       "fb": "Fractions are allowed, but there are gaps between the possible values.",
       "ok": false
      },
      {
       "t": "The score on a die",
       "fb": "Only six values are possible.",
       "ok": false
      },
      {
       "t": "The number of students in a race",
       "fb": "You count students, so only whole numbers are possible.",
       "ok": false
      },
      {
       "t": "The time a student takes to finish a race",
       "fb": "Time is measured, and it can take any value in an interval.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Counted: discrete. Measured: continuous",
       "r": "Ask how you get the value."
      },
      {
       "w": "Time can be $12.3$ s, $12.31$ s, $12.314$ s and so on",
       "r": "Time is measured, and there is no gap between possible values."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$X$ is continuous. What is $P(X = 5)$?",
     "opts": [
      {
       "t": "$0.5$",
       "fb": "This would be the area on one side of the median.",
       "ok": false
      },
      {
       "t": "It depends on the mean",
       "fb": "The area above a single point is $0$ for any mean.",
       "ok": false
      },
      {
       "t": "It is the height of the curve at $5$",
       "fb": "The height is not a probability.",
       "ok": false
      },
      {
       "t": "$0$",
       "fb": "Probability is an area under a curve, and a single value has no width.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[normal 5 1.5 | 3 7]]",
       "c": "A probability is an area. One single value has no width, so its area is 0."
      },
      {
       "w": "$P(a < X < b) = $ area under the curve from $a$ to $b$",
       "r": "Probability is an area for a continuous variable."
      },
      {
       "w": "$P(X = 5) = P(5 \\le X \\le 5) = 0$",
       "r": "The width is $5 - 5 = 0$, so the area is $0$."
      },
      {
       "w": "$P(X < 5) = P(X \\le 5)$",
       "r": "So the equals sign makes no difference for a continuous variable."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$X$ is the number of goals in a match. A student writes $P(X > 2) = P(X \\ge 2)$. What is wrong?",
     "opts": [
      {
       "t": "Goals are continuous",
       "fb": "Goals are counted.",
       "ok": false
      },
      {
       "t": "$P(X \\ge 2)$ includes $X = 2$, which has its own probability",
       "fb": "For whole numbers, $X > 2$ means $X \\ge 3$.",
       "ok": true
      },
      {
       "t": "$P(X > 2)$ is always $0$",
       "fb": "A match can have three or more goals.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "This is true for continuous variables only.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$X > 2$ means $X = 3, 4, 5, \\ldots$",
       "r": "List the values. Goals are counted, so $X$ is discrete."
      },
      {
       "w": "$X \\ge 2$ means $X = 2, 3, 4, \\ldots$",
       "r": "This list also has $2$."
      },
      {
       "w": "$P(X \\ge 2) = P(X = 2) + P(X > 2)$",
       "r": "The two are different when $P(X = 2)$ is not $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A height is recorded as \"$172$ cm, to the nearest cm\". What does this tell you about the variable?",
     "opts": [
      {
       "t": "Height is neither one",
       "fb": "It is measured, so it is continuous.",
       "ok": false
      },
      {
       "t": "Height is continuous, and rounding made the recorded value look discrete",
       "fb": "The real height is anywhere from $171.5$ to $172.5$ cm.",
       "ok": true
      },
      {
       "t": "The height is exactly $172$ cm",
       "fb": "Rounded values stand for an interval.",
       "ok": false
      },
      {
       "t": "Height is discrete, because $172$ is a whole number",
       "fb": "Look at the quantity, not at how it was rounded.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$171.5 \\le h < 172.5$",
       "r": "Write all the heights that round to $172$ cm."
      },
      {
       "w": "$h$ can be any value in this interval",
       "r": "Height is measured, so it is continuous. Only the recorded value is rounded."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Sort the variables",
     "stem": "State whether each variable is discrete or continuous. Give a reason.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "The number of emails received in a day.",
       "sol": [
        {
         "w": "Discrete",
         "r": "Emails are counted.",
         "m": "A1"
        },
        {
         "w": "The only possible values are $0, 1, 2, \\ldots$",
         "r": "There are gaps between the values. For example, $2.5$ emails is not possible.",
         "m": "R1"
        }
       ],
       "ans": "Discrete"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The volume of water in a bottle.",
       "sol": [
        {
         "w": "Continuous",
         "r": "Volume is measured.",
         "m": "A1"
        },
        {
         "w": "Any value in an interval is possible, such as $0.5$, $0.51$ or $0.512$ liters",
         "r": "There are no gaps between the values.",
         "m": "R1"
        }
       ],
       "ans": "Continuous"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A probability table",
     "stem": "A discrete variable $X$ has this distribution.\n\n| $x$ ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$\n| $P(X = x)$ ¦ $0.1$ ¦ $0.35$ ¦ $k$ ¦ $0.25$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $k$.",
       "sol": [
        {
         "w": "$\\sum P(X = x) = 0.1 + 0.35 + k + 0.25 = 1$",
         "r": "The probabilities in a distribution add to $1$.",
         "m": "M1"
        },
        {
         "w": "$k = 1 - 0.7 = 0.3$",
         "r": "Subtract the known probabilities from $1$.",
         "m": "A1"
        }
       ],
       "ans": "$k = 0.3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $P(X \\ge 1)$ and $P(X > 1)$.",
       "sol": [
        {
         "w": "$P(X \\ge 1) = 0.35 + 0.3 + 0.25 = 0.9$",
         "r": "Include $X = 1$. This is also $1 - 0.1$.",
         "m": "A1"
        },
        {
         "w": "$P(X > 1) = 0.3 + 0.25 = 0.55$",
         "r": "Do not include $X = 1$.",
         "m": "A1"
        },
        {
         "f": "[[bars 0.1 0.35 0.3 0.25 | 0 1 2 3 | xl x | yl P(X = x) | vals | hl 2,3,4]]",
         "c": "The darker bars show X ≥ 1."
        }
       ],
       "ans": "$0.9$ and $0.55$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the expected value of $X$.",
       "sol": [
        {
         "w": "$E(X) = \\sum x\\,P(X = x) = 0(0.1) + 1(0.35) + 2(0.3) + 3(0.25)$",
         "r": "Multiply each value by its probability.",
         "m": "M1"
        },
        {
         "w": "$= 0.35 + 0.6 + 0.75 = 1.7$",
         "r": "Add the products.",
         "m": "A1"
        }
       ],
       "ans": "$1.7$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a3-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A fair game",
     "stem": "A game costs $4$ dollars to play. You roll a fair die. A $6$ pays $12$ dollars, a $4$ or a $5$ pays $w$ dollars, and any other number pays nothing.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the expected **profit** in terms of $w$.",
       "sol": [
        {
         "w": "$E(\\text{payment}) = \\tfrac16(12) + \\tfrac26(w) + \\tfrac36(0)$",
         "r": "Multiply each payment by its probability.",
         "m": "M1"
        },
        {
         "w": "$= 2 + \\tfrac{w}{3}$",
         "r": "Multiply and simplify the fractions.",
         "m": "A1"
        },
        {
         "w": "$E(\\text{profit}) = 2 + \\tfrac{w}{3} - 4 = \\tfrac{w}{3} - 2$",
         "r": "Subtract the $4$ dollar cost.",
         "m": "A1"
        }
       ],
       "ans": "$\\tfrac{w}{3} - 2$ dollars"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $w$ so that the game is fair.",
       "sol": [
        {
         "w": "$\\tfrac{w}{3} - 2 = 0$",
         "r": "In a fair game, the expected profit is $0$.",
         "m": "M1"
        },
        {
         "w": "$\\tfrac{w}{3} = 2$, so $w = 6$ dollars",
         "r": "Add $2$, then multiply by $3$.",
         "m": "A1"
        }
       ],
       "ans": "$6$ dollars"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Is the profit discrete or continuous when $w = 6$? List its possible values.",
       "sol": [
        {
         "w": "$12 - 4 = 8$, $\\; 6 - 4 = 2$ and $0 - 4 = -4$ dollars",
         "r": "Subtract the cost from each payment.",
         "m": "A1"
        },
        {
         "w": "Discrete",
         "r": "Only three separate values are possible.",
         "m": "A1"
        },
        {
         "f": "[[bars 0.5 0.3333 0.1667 | −4 2 8 | xl profit (dollars) | yl probability]]",
         "c": "The profit can take only three values."
        }
       ],
       "ans": "Discrete: $8$, $2$, $-4$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 9,
   "title": "The binomial distribution: exact probabilities",
   "skills": "3.08",
   "topic": "Probability distributions",
   "uses": [
    3,
    6,
    8
   ],
   "goal": "Recognize a binomial situation, and find the probability of an exact number of successes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p9-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which situation can be modeled by a binomial distribution?",
     "opts": [
      {
       "t": "The number of red cards in $5$ cards drawn without replacement",
       "fb": "The probability changes after each draw.",
       "ok": false
      },
      {
       "t": "The height of $15$ students",
       "fb": "Height is measured. It is not a count of successes.",
       "ok": false
      },
      {
       "t": "The number of heads in $15$ tosses of a biased coin",
       "fb": "The number of trials is fixed, each has two results, $p$ is constant, and the tosses are independent.",
       "ok": true
      },
      {
       "t": "The number of tosses until the first head",
       "fb": "The number of trials is not fixed.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "A fixed number of trials: $n = 15$",
       "r": "Check the four conditions. This is the first."
      },
      {
       "w": "Two results: heads or tails. Constant probability $p$. Independent tosses",
       "r": "Check the other three. All four are true."
      },
      {
       "w": "$X \\sim B(15, p)$",
       "r": "Write the distribution."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p9-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In $P(X = 3) = \\dbinom{8}{3}(0.4)^3(0.6)^5$, what does $\\dbinom{8}{3}$ count?",
     "opts": [
      {
       "t": "The number of orders in which $3$ successes can happen in $8$ trials",
       "fb": "Each order has the same probability, $(0.4)^3(0.6)^5$.",
       "ok": true
      },
      {
       "t": "The number of failures",
       "fb": "There are $5$ failures.",
       "ok": false
      },
      {
       "t": "The number of trials",
       "fb": "There are $8$ trials.",
       "ok": false
      },
      {
       "t": "The probability of $3$ successes",
       "fb": "This is the whole product.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
       "r": "Write the binomial formula, with $n = 8$, $r = 3$ and $p = 0.4$."
      },
      {
       "w": "$(0.4)^3(0.6)^5$ is the probability of **one** order",
       "r": "For example, three successes and then five failures."
      },
      {
       "w": "$\\dbinom{8}{3} = 56$",
       "r": "Choose which $3$ of the $8$ trials are the successes."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p9-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$X \\sim B(6, 0.2)$. A student writes $P(X = 2) = (0.2)^2(0.8)^4$. What did they forget?",
     "opts": [
      {
       "t": "To use $(0.8)^6$",
       "fb": "Only the $4$ failures use $0.8$.",
       "ok": false
      },
      {
       "t": "To multiply by $\\dbinom62 = 15$",
       "fb": "Their value is for one particular order only.",
       "ok": true
      },
      {
       "t": "To divide by $6$",
       "fb": "There is no division in the formula.",
       "ok": false
      },
      {
       "t": "To add $P(X = 0)$ and $P(X = 1)$",
       "fb": "That would give $P(X \\le 2)$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[bars 0.2621 0.3932 0.2458 0.0819 0.0154 0.0015 0.0001 | 0 1 2 3 4 5 6 | xl number of successes | yl probability | hl 3]]",
       "c": "The distribution B(6, 0.2). The height of the darker bar is P(X = 2) = 0.246."
      },
      {
       "w": "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
       "r": "Write the full formula before you substitute."
      },
      {
       "w": "$P(X = 2) = \\dbinom62(0.2)^2(0.8)^4 = 15(0.04)(0.4096)$",
       "r": "The student left out $\\dbinom62$, the number of orders."
      },
      {
       "w": "$= 0.246$ $(0.24576)$",
       "r": "Multiply."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p9-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "A seed grows with probability $0.85$. You plant $10$ seeds and want the probability that at least one does **not** grow. What is the quickest start?",
     "opts": [
      {
       "t": "Find $10 \\times 0.15$",
       "fb": "This is the expected number that do not grow.",
       "ok": false
      },
      {
       "t": "Find $1 - P(\\text{all } 10 \\text{ grow})$",
       "fb": "\"At least one does not grow\" is the complement of \"all grow\".",
       "ok": true
      },
      {
       "t": "Find $(0.15)^1(0.85)^9$",
       "fb": "This is one order with exactly one failure.",
       "ok": false
      },
      {
       "t": "Find $1 - (0.15)^{10}$",
       "fb": "This is the probability that at least one **does** grow.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$P(\\text{at least one does not}) = 1 - P(\\text{all grow})$",
       "r": "The opposite of \"at least one does not grow\" is \"all grow\"."
      },
      {
       "w": "$= 1 - (0.85)^{10}$",
       "r": "The seeds are independent, so multiply $0.85$ ten times."
      },
      {
       "w": "$= 0.803$ $(0.803125\\ldots)$",
       "r": "One calculation replaces ten cases."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Exact values",
     "stem": "A machine fills cartons correctly with probability $0.9$. A sample has $12$ cartons, and $X$ is the number filled correctly.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "State the distribution of $X$.",
       "sol": [
        {
         "w": "$X \\sim B(12, 0.9)$",
         "r": "There are $n = 12$ independent trials, and the probability of success is always $p = 0.9$.",
         "m": "A1"
        }
       ],
       "ans": "$X \\sim B(12, 0.9)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $P(X = 10)$.",
       "sol": [
        {
         "h": "Method 1: Formula"
        },
        {
         "w": "$P(X = 10) = \\dbinom{12}{10}(0.9)^{10}(0.1)^2$",
         "r": "Substitute $n = 12$, $r = 10$ and $p = 0.9$ into $\\dbinom{n}{r}p^r(1 - p)^{n - r}$.",
         "m": "M1"
        },
        {
         "w": "$= 0.230$ $(0.230127\\ldots)$",
         "r": "Evaluate on the calculator.",
         "m": "A1"
        },
        {
         "h": "Method 2: Calculator distribution"
        },
        {
         "w": "Bpd with $x = 10$, $n = 12$, $p = 0.9$",
         "r": "Use Statistics, DIST, BINOMIAL, Bpd. This gives $P(X = x)$.",
         "m": "M1"
        },
        {
         "w": "$P(X = 10) = 0.230$",
         "r": "Read the value of $p$.",
         "m": "A1"
        },
        {
         "f": "[[bars 0.0000 0.0005 0.0038 0.0213 0.0852 0.2301 0.3766 0.2824 | 5 6 7 8 9 10 11 12 | xl cartons filled correctly | yl probability | hl 6]]",
         "c": "The darker bar shows P(X = 10)."
        }
       ],
       "ans": "$0.230$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that all $12$ are filled correctly.",
       "sol": [
        {
         "w": "$P(X = 12) = \\dbinom{12}{12}(0.9)^{12}(0.1)^0 = (0.9)^{12}$",
         "r": "There is only one order, and $(0.1)^0 = 1$.",
         "m": "M1"
        },
        {
         "w": "$= 0.282$ $(0.282429\\ldots)$",
         "r": "Evaluate the power.",
         "m": "A1"
        }
       ],
       "ans": "$0.282$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a3-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A biased spinner",
     "stem": "A spinner shows blue with probability $\\tfrac14$. It is spun $7$ times.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability of exactly $3$ blues.",
       "sol": [
        {
         "h": "Method 1: Formula"
        },
        {
         "w": "$X \\sim B\\left(7, \\tfrac14\\right)$, $\\; P(X = 3) = \\dbinom73\\left(\\tfrac14\\right)^3\\left(\\tfrac34\\right)^4$",
         "r": "Write the distribution. There are three successes and four failures.",
         "m": "M1"
        },
        {
         "w": "$= 0.173$ $(0.173034\\ldots)$",
         "r": "Evaluate on the calculator.",
         "m": "A1"
        },
        {
         "h": "Method 2: Calculator distribution"
        },
        {
         "w": "$X \\sim B\\left(7, \\tfrac14\\right)$, Bpd with $x = 3$, $n = 7$, $p = 0.25$",
         "r": "Write the distribution, then use Bpd for an exact number.",
         "m": "M1"
        },
        {
         "w": "$P(X = 3) = 0.173$",
         "r": "Read the value of $p$.",
         "m": "A1"
        },
        {
         "f": "[[bars 0.1335 0.3115 0.3115 0.1730 0.0577 0.0115 0.0013 0.0001 | 0 1 2 3 4 5 6 7 | xl number of blues | yl probability | hl 4]]",
         "c": "The darker bar shows P(X = 3)."
        }
       ],
       "ans": "$0.173$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability of at least one blue.",
       "sol": [
        {
         "w": "$P(X \\ge 1) = 1 - P(X = 0) = 1 - \\left(\\tfrac34\\right)^7$",
         "r": "The opposite of \"at least one blue\" is \"no blues\".",
         "m": "M1"
        },
        {
         "w": "$= 0.867$ $(0.866516\\ldots)$",
         "r": "Work out the value on the calculator.",
         "m": "A1"
        },
        {
         "f": "[[bars 0.1335 0.3115 0.3115 0.1730 0.0577 0.0115 0.0013 0.0001 | 0 1 2 3 4 5 6 7 | xl number of blues | yl probability | hl 2,3,4,5,6,7,8]]",
         "c": "The darker bars show at least one blue."
        }
       ],
       "ans": "$0.867$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the probability that the third blue comes on the $7$th spin.",
       "sol": [
        {
         "w": "Exactly $2$ blues in the first $6$ spins, then blue on spin $7$",
         "r": "The third blue must be the last spin.",
         "m": "M1"
        },
        {
         "w": "$\\dbinom62\\left(\\tfrac14\\right)^2\\left(\\tfrac34\\right)^4 = 0.296630\\ldots$",
         "r": "Use the binomial formula with $n = 6$ and $r = 2$, or Bpd.",
         "m": "M1"
        },
        {
         "w": "$0.296630\\ldots \\times \\tfrac14 = 0.0742$ $(0.0741577\\ldots)$",
         "r": "Multiply by the probability of blue on the last spin.",
         "m": "A1"
        }
       ],
       "ans": "$0.0742$"
      }
     ],
     "marks": 7
    },
    {
     "id": "a3-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Unknown p",
     "stem": "$X \\sim B(5, p)$ with $0 < p < 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $P(X = 2)$ and $P(X = 3)$ in terms of $p$.",
       "sol": [
        {
         "w": "$P(X = 2) = \\dbinom52 p^2(1 - p)^3 = 10p^2(1 - p)^3$",
         "r": "Use $\\dbinom{n}{r}p^r(1 - p)^{n - r}$ with $r = 2$.",
         "m": "A1"
        },
        {
         "w": "$P(X = 3) = \\dbinom53 p^3(1 - p)^2 = 10p^3(1 - p)^2$",
         "r": "Use $r = 3$.",
         "m": "A1"
        }
       ],
       "ans": "$10p^2(1 - p)^3$ and $10p^3(1 - p)^2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $p$ if $P(X = 3) = 2P(X = 2)$.",
       "sol": [
        {
         "w": "$10p^3(1 - p)^2 = 2 \\times 10p^2(1 - p)^3$",
         "r": "Substitute both expressions into the equation.",
         "m": "M1"
        },
        {
         "w": "$p = 2(1 - p)$",
         "r": "Divide both sides by $10p^2(1 - p)^2$. It is not $0$, because $0 < p < 1$.",
         "m": "A1"
        },
        {
         "w": "$3p = 2$, so $p = \\tfrac23$",
         "r": "Expand, then add $2p$ to both sides.",
         "m": "A1"
        }
       ],
       "ans": "$p = \\tfrac23$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the values of $p$ for which $P(X = 2) = 0.3$, to 3 significant figures.",
       "sol": [
        {
         "w": "$10p^2(1 - p)^3 = 0.3$",
         "r": "Graph $y = 10x^2(1 - x)^3$ and $y = 0.3$ for $0 \\le x \\le 1$.",
         "m": "M1"
        },
        {
         "w": "$p = 0.289$ $(0.288758\\ldots)$",
         "r": "Use G-Solv, then INTSECT, for the first point.",
         "m": "A1"
        },
        {
         "w": "$p = 0.519$ $(0.518660\\ldots)$",
         "r": "Move right to the second point.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 1 0 0.4 | fn 10x^2(1-x)^3 | ha 0.3 | pt 0.289,0.3 nw 0.289 | pt 0.519,0.3 ne 0.519 | xl p | yl P(X = 2)]]",
         "c": ""
        }
       ],
       "ans": "$p = 0.289$ or $p = 0.519$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 10,
   "title": "The binomial distribution: cumulative and applied",
   "skills": "3.08",
   "topic": "Probability distributions",
   "uses": [
    9
   ],
   "goal": "Find \"at least\" and \"at most\" probabilities, use the expected value, and solve for $n$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p10-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "$X \\sim B(20, 0.3)$ and your calculator finds $P(X \\le k)$. How do you find $P(X \\ge 8)$?",
     "opts": [
      {
       "t": "$1 - P(X \\le 8)$",
       "fb": "This removes $X = 8$, which should be included.",
       "ok": false
      },
      {
       "t": "$1 - P(X = 7)$",
       "fb": "This removes only one value.",
       "ok": false
      },
      {
       "t": "$1 - P(X \\le 7)$",
       "fb": "The complement of \"$8$ or more\" is \"$7$ or less\".",
       "ok": true
      },
      {
       "t": "$P(X \\le 8)$",
       "fb": "This is \"$8$ or less\".",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[bars 0.0008 0.0068 0.0278 0.0716 0.1304 0.1789 0.1916 0.1643 0.1144 0.0654 0.0308 0.0120 0.0039 0.0010 0.0002 | 0 _ 2 _ 4 _ 6 _ 8 _ 10 _ 12 _ 14 | xl number of successes | yl probability | hl 9,10,11,12,13,14,15]]",
       "c": "The darker bars show X ≥ 8. The lighter bars, up to 7, are P(X ≤ 7)."
      },
      {
       "w": "$\\{8, 9, \\ldots, 20\\}$ is everything except $\\{0, 1, \\ldots, 7\\}$",
       "r": "List the values if you are not sure."
      },
      {
       "w": "$P(X \\ge 8) = 1 - P(X \\le 7)$",
       "r": "Use the complement."
      },
      {
       "w": "$= 1 - 0.772271\\ldots = 0.228$",
       "r": "Use Bcd for $P(X \\le 7)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p10-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$X \\sim B(50, 0.08)$. What does $E(X) = 4$ mean?",
     "opts": [
      {
       "t": "At least $4$ successes are certain",
       "fb": "Fewer are possible, including $0$.",
       "ok": false
      },
      {
       "t": "Over many samples of $50$, the average number of successes is close to $4$",
       "fb": "The expected value is a long-run mean.",
       "ok": true
      },
      {
       "t": "$P(X = 4) = 0.08$",
       "fb": "$0.08$ is the probability of success in one trial.",
       "ok": false
      },
      {
       "t": "Every sample of $50$ has exactly $4$ successes",
       "fb": "The number changes from sample to sample.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$E(X) = np = 50(0.08) = 4$",
       "r": "Write the formula for the mean of a binomial distribution."
      },
      {
       "w": "The mean of $X$ over many samples is close to $4$",
       "r": "One sample can have more or fewer than $4$ successes."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p10-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is equal to $P(3 \\le X \\le 6)$ for a binomial variable $X$?",
     "opts": [
      {
       "t": "$P(X \\le 6) - P(X \\le 3)$",
       "fb": "This removes $X = 3$.",
       "ok": false
      },
      {
       "t": "$P(X \\le 6) - P(X \\le 2)$",
       "fb": "This leaves $3, 4, 5$ and $6$.",
       "ok": true
      },
      {
       "t": "$P(X \\le 6) - P(X \\ge 3)$",
       "fb": "The two parts overlap, so this is not a count of $3$ to $6$.",
       "ok": false
      },
      {
       "t": "$P(X \\le 5) - P(X \\le 2)$",
       "fb": "This leaves out $X = 6$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[bars 0.0025 0.0207 0.0763 0.1665 0.2384 0.2340 0.1596 0.0746 0.0229 0.0042 0.0003 | 0 1 2 3 4 5 6 7 8 9 10 | xl number of successes | yl probability | hl 4,5,6,7]]",
       "c": "An example. Taking P(X ≤ 2) away from P(X ≤ 6) leaves the bars from 3 to 6."
      },
      {
       "w": "$P(X \\le 6)$ counts $0, 1, 2, 3, 4, 5, 6$",
       "r": "Write the values."
      },
      {
       "w": "$P(X \\le 2)$ counts $0, 1, 2$",
       "r": "These are the values below $3$, which you do not want."
      },
      {
       "w": "$P(X \\le 6) - P(X \\le 2)$ counts $3, 4, 5, 6$",
       "r": "Subtract. $X = 3$ stays in, because the range includes it."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p10-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A company says $5\\%$ of its bulbs are faulty. In a sample of $40$, there are $9$ faulty bulbs. The model $B(40, 0.05)$ gives $P(X \\ge 9) = 0.0001$. What is a reasonable conclusion?",
     "opts": [
      {
       "t": "The real rate is probably higher than $5\\%$",
       "fb": "The result would be very unusual if the rate were $5\\%$.",
       "ok": true
      },
      {
       "t": "The model shows that $9$ faulty bulbs is normal",
       "fb": "The expected number is $2$.",
       "ok": false
      },
      {
       "t": "The real rate is $0.01\\%$",
       "fb": "This is the chance of the result, not the fault rate.",
       "ok": false
      },
      {
       "t": "The company is certainly lying",
       "fb": "A very unlikely result is not impossible.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[bars 0.1285 0.2706 0.2777 0.1851 0.0901 0.0342 0.0105 0.0027 0.0006 0.0001 0.0000 0.0000 0.0000 | 0 1 2 3 4 5 6 7 8 9 10 11 12 | xl faulty bulbs in 40 | yl probability | hl 10,11,12,13]]",
       "c": "If the rate were 5%, a result of 9 would be far out in the tail."
      },
      {
       "w": "$E(X) = np = 40(0.05) = 2$",
       "r": "Find the number of faulty bulbs that the model expects."
      },
      {
       "w": "$P(X \\ge 9) = 0.000130$",
       "r": "Nine or more would happen in about $1$ of $8000$ samples if the claim were true."
      },
      {
       "w": "The real rate is probably higher than $5\\%$",
       "r": "This is strong evidence, but it is not a proof."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "At most and at least",
     "stem": "$X \\sim B(16, 0.35)$. Find each probability.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$P(X \\le 4)$",
       "sol": [
        {
         "w": "$P(X \\le 4) = 0.289$ $(0.289206\\ldots)$",
         "r": "Use Bcd with lower $0$, upper $4$, $n = 16$ and $p = 0.35$.",
         "m": "A1"
        },
        {
         "f": "[[bars 0.0010 0.0087 0.0353 0.0888 0.1553 0.2008 0.1982 0.1524 0.0923 0.0442 0.0167 0.0049 0.0011 | 0 1 2 3 4 5 6 7 8 9 10 11 12 | xl number of successes | yl probability | hl 1,2,3,4,5]]",
         "c": ""
        }
       ],
       "ans": "$0.289$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$P(X > 7)$",
       "sol": [
        {
         "w": "$P(X > 7) = P(X \\ge 8) = 1 - P(X \\le 7)$",
         "r": "\"More than $7$\" starts at $8$.",
         "m": "M1"
        },
        {
         "w": "$= 1 - 0.840594\\ldots = 0.159$ $(0.159405\\ldots)$",
         "r": "Use Bcd. You can also enter lower $8$ and upper $16$.",
         "m": "A1"
        },
        {
         "f": "[[bars 0.0010 0.0087 0.0353 0.0888 0.1553 0.2008 0.1982 0.1524 0.0923 0.0442 0.0167 0.0049 0.0011 | 0 1 2 3 4 5 6 7 8 9 10 11 12 | xl number of successes | yl probability | hl 9,10,11,12,13]]",
         "c": ""
        }
       ],
       "ans": "$0.159$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$E(X)$",
       "sol": [
        {
         "w": "$E(X) = np = 16(0.35) = 5.6$",
         "r": "Multiply the number of trials by the probability of success.",
         "m": "A1"
        }
       ],
       "ans": "$5.6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A night bus",
     "stem": "A bus has $30$ seats, and the company sells $33$ tickets. Each passenger comes with probability $0.88$, independently.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the expected number of passengers who come.",
       "sol": [
        {
         "w": "$X \\sim B(33, 0.88)$, $\\; E(X) = np = 33(0.88)$",
         "r": "Let $X$ be the number of passengers who come.",
         "m": "M1"
        },
        {
         "w": "$= 29.0$ $(29.04)$",
         "r": "Multiply. An expected value does not have to be a whole number.",
         "m": "A1"
        }
       ],
       "ans": "$29.0$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability that there are not enough seats.",
       "sol": [
        {
         "w": "$P(X > 30) = P(X \\ge 31)$",
         "r": "There are not enough seats when more than $30$ passengers come.",
         "m": "M1"
        },
        {
         "w": "$= 1 - P(X \\le 30) = 1 - 0.774505\\ldots$",
         "r": "Use the complement and Bcd, or enter lower $31$ and upper $33$.",
         "m": "M1"
        },
        {
         "w": "$= 0.225$ $(0.225494\\ldots)$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "f": "[[bars 0.0002 0.0009 0.0030 0.0093 0.0244 0.0551 0.1048 0.1647 0.2083 0.2037 0.1445 0.0662 0.0147 | 21 22 23 24 25 26 27 28 29 30 31 32 33 | xl passengers who come | yl probability | hl 11,12,13]]",
         "c": "There are not enough seats when 31, 32 or 33 passengers come."
        }
       ],
       "ans": "$0.225$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The bus runs $5$ nights a week. Find the probability that there are enough seats on every night of a week.",
       "sol": [
        {
         "w": "$\\big(P(X \\le 30)\\big)^5 = (0.774505\\ldots)^5$",
         "r": "There are enough seats on one night with probability $1 - 0.225494\\ldots$. The nights are independent, so multiply.",
         "m": "M1"
        },
        {
         "w": "$= 0.279$ $(0.278691\\ldots)$",
         "r": "Evaluate with the unrounded value.",
         "m": "A1"
        }
       ],
       "ans": "$0.279$"
      }
     ],
     "marks": 7
    },
    {
     "id": "a3-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "How many trials?",
     "stem": "A player scores a free throw with probability $0.7$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "In a set of $10$ throws, find the probability that the player scores at least $8$.",
       "sol": [
        {
         "w": "$X \\sim B(10, 0.7)$, $\\; P(X \\ge 8) = 1 - P(X \\le 7)$",
         "r": "Write the distribution, then use the complement.",
         "m": "M1"
        },
        {
         "w": "$= 1 - 0.617217\\ldots = 0.383$ $(0.382782\\ldots)$",
         "r": "Use Bcd.",
         "m": "A1"
        },
        {
         "f": "[[bars 0.0001 0.0014 0.0090 0.0368 0.1029 0.2001 0.2668 0.2335 0.1211 0.0282 | 1 2 3 4 5 6 7 8 9 10 | xl scores in 10 throws | yl probability | hl 8,9,10]]",
         "c": ""
        }
       ],
       "ans": "$0.383$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The player throws $6$ sets of $10$. Find the probability of at least $8$ scores in exactly $2$ of the sets.",
       "sol": [
        {
         "w": "$Y \\sim B(6, 0.382782\\ldots)$",
         "r": "Each set of $10$ throws is now one trial. Success is \"at least $8$ scores\", from part (a).",
         "m": "M1"
        },
        {
         "w": "$P(Y = 2) = \\dbinom62(0.382782\\ldots)^2(0.617217\\ldots)^4$",
         "r": "Use the formula, or Bpd with $x = 2$.",
         "m": "M1"
        },
        {
         "w": "$= 0.319$ $(0.318968\\ldots)$",
         "r": "Evaluate with the unrounded value.",
         "m": "A1"
        }
       ],
       "ans": "$0.319$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the least number of throws needed so that the probability of at least one **miss** is more than $0.99$.",
       "sol": [
        {
         "w": "$P(\\text{at least one miss}) = 1 - 0.7^n > 0.99$",
         "r": "The opposite is \"no misses\", which has probability $0.7^n$.",
         "m": "M1"
        },
        {
         "h": "Method 1: Test values"
        },
        {
         "w": "$0.7^n < 0.01$: $\\; 0.7^{12} = 0.0138$ and $0.7^{13} = 0.00969$",
         "r": "Rearrange, then use a table of $y = 0.7^x$ around the boundary.",
         "m": "A1"
        },
        {
         "w": "$n = 13$",
         "r": "This is the first whole number that works.",
         "m": "A1"
        },
        {
         "h": "Method 2: Logarithms"
        },
        {
         "w": "$n \\log 0.7 < \\log 0.01$, so $n > \\dfrac{\\log 0.01}{\\log 0.7} = 12.9$ $(12.9113\\ldots)$",
         "r": "Take logarithms of $0.7^n < 0.01$. Dividing by $\\log 0.7$, which is negative, reverses the inequality.",
         "m": "A1"
        },
        {
         "w": "$n = 13$",
         "r": "Round up, because $n$ is a whole number greater than $12.9$.",
         "m": "A1"
        }
       ],
       "ans": "$13$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 11,
   "title": "The normal distribution",
   "skills": "3.09",
   "topic": "Probability distributions",
   "uses": [
    8
   ],
   "goal": "Find probabilities as areas under a normal curve.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p11-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$X$ is normally distributed with mean $50$. What is $P(X > 50)$?",
     "opts": [
      {
       "t": "It depends on the standard deviation",
       "fb": "The mean splits the area in half for any standard deviation.",
       "ok": false
      },
      {
       "t": "$0$",
       "fb": "This is $P(X = 50)$.",
       "ok": false
      },
      {
       "t": "$1$",
       "fb": "This is the total area under the curve.",
       "ok": false
      },
      {
       "t": "$0.5$",
       "fb": "The curve is symmetric about the mean.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[normal 50 10 | 50 oo | in 0.5]]",
       "c": "The curve is symmetric about the mean."
      },
      {
       "w": "The curve is symmetric about $\\mu = 50$",
       "r": "Sketch the curve and mark the mean."
      },
      {
       "w": "$P(X < 50) = P(X > 50)$ and they add to $1$",
       "r": "The total area under the curve is $1$."
      },
      {
       "w": "$P(X > 50) = \\tfrac12 = 0.5$",
       "r": "Each side has half of the area."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p11-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Two normal curves have the same mean. Curve A is taller and narrower than curve B. What does this tell you?",
     "opts": [
      {
       "t": "A has a smaller standard deviation",
       "fb": "Its values are closer to the mean.",
       "ok": true
      },
      {
       "t": "A has a larger standard deviation",
       "fb": "A larger spread makes the curve wider and lower.",
       "ok": false
      },
      {
       "t": "A has more data",
       "fb": "The area under each curve is $1$.",
       "ok": false
      },
      {
       "t": "A has a larger mean",
       "fb": "The means are the same, so the curves have the same center.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 5 0 1 | fn 0.8/7.389^(x^2) | fd 0.4/1.6487^(x^2) | noyt | tag 0.5,0.6 e A | tag 1.7,0.12 ne B]]",
       "c": "Both curves have the same area, so the narrower one must be taller."
      },
      {
       "w": "Area under each curve $= 1$",
       "r": "Both are probability distributions."
      },
      {
       "w": "Taller means narrower",
       "r": "With the same area, a curve with more height has less width."
      },
      {
       "w": "$\\sigma_A < \\sigma_B$",
       "r": "The standard deviation measures the spread."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p11-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$X \\sim N(20, 9)$, written as $N(\\mu, \\sigma^2)$. Which standard deviation do you enter in the calculator?",
     "opts": [
      {
       "t": "$81$",
       "fb": "Take the square root instead of squaring.",
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "The second number is the variance, and $\\sqrt9 = 3$.",
       "ok": true
      },
      {
       "t": "$9$",
       "fb": "This is the variance $\\sigma^2$.",
       "ok": false
      },
      {
       "t": "$4.5$",
       "fb": "Take the square root instead of halving.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$X \\sim N(\\mu, \\sigma^2)$, so $\\mu = 20$ and $\\sigma^2 = 9$",
       "r": "Compare with the notation. The second number is the variance."
      },
      {
       "w": "$\\sigma = \\sqrt9 = 3$",
       "r": "The calculator asks for $\\sigma$, so take the root."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p11-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For a normal distribution, about $68\\%$ of the values are within $1$ standard deviation of the mean. The mean is $170$ cm and the standard deviation is $8$ cm. About what percentage are taller than $178$ cm?",
     "opts": [
      {
       "t": "$16\\%$",
       "fb": "$32\\%$ are outside, and half of these are on the right.",
       "ok": true
      },
      {
       "t": "$68\\%$",
       "fb": "This is the part between $162$ and $178$.",
       "ok": false
      },
      {
       "t": "$34\\%$",
       "fb": "This is the part between $170$ and $178$.",
       "ok": false
      },
      {
       "t": "$32\\%$",
       "fb": "This includes the values below $162$ cm.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[normal 170 8 | 178 oo | in 16%]]",
       "c": ""
      },
      {
       "w": "$178 = 170 + 8 = \\mu + \\sigma$",
       "r": "The value is one standard deviation above the mean."
      },
      {
       "w": "$100\\% - 68\\% = 32\\%$",
       "r": "Find the percentage outside $\\mu \\pm \\sigma$."
      },
      {
       "w": "$\\dfrac{32\\%}{2} = 16\\%$",
       "r": "Half of it is on the right, because the curve is symmetric."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Areas",
     "stem": "The masses of apples are normally distributed with mean $150$ g and standard deviation $12$ g.\n\n[[normal 150 12 | 160 oo]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that an apple has a mass greater than $160$ g.",
       "sol": [
        {
         "w": "$X \\sim N(150, 12^2)$, $\\; P(X > 160)$",
         "r": "Write the distribution and the probability. It is the shaded area.",
         "m": "M1"
        },
        {
         "w": "$= 0.202$ $(0.202328\\ldots)$",
         "r": "Use Ncd with lower $160$, upper $10^{99}$, $\\sigma = 12$ and $\\mu = 150$.",
         "m": "A1"
        }
       ],
       "ans": "$0.202$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $P(140 < X < 155)$.",
       "sol": [
        {
         "w": "$P(140 < X < 155)$",
         "r": "Sketch the curve and shade the area between $140$ and $155$.",
         "m": "M1"
        },
        {
         "w": "$= 0.459$ $(0.459210\\ldots)$",
         "r": "Use Ncd with lower $140$, upper $155$, $\\sigma = 12$ and $\\mu = 150$.",
         "m": "A1"
        },
        {
         "f": "[[normal 150 12 | 140 155 | in 0.459]]",
         "c": ""
        }
       ],
       "ans": "$0.459$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Bottles",
     "stem": "A machine fills bottles with $X$ ml of juice, where $X$ is normal with mean $505$ and standard deviation $4$. A bottle is rejected if it has less than $498$ ml.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that a bottle is rejected.",
       "sol": [
        {
         "w": "$X \\sim N(505, 4^2)$, $\\; P(X < 498)$",
         "r": "Write the distribution and the probability.",
         "m": "M1"
        },
        {
         "w": "$= 0.0401$ $(0.0400591\\ldots)$",
         "r": "Use Ncd with lower $-10^{99}$, upper $498$, $\\sigma = 4$ and $\\mu = 505$.",
         "m": "A1"
        },
        {
         "f": "[[normal 505 4 | -oo 498 | in 0.0401 | xl volume (ml)]]",
         "c": ""
        }
       ],
       "ans": "$0.0401$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In a batch of $2000$ bottles, about how many are rejected?",
       "sol": [
        {
         "w": "$np = 2000 \\times 0.0400591\\ldots$",
         "r": "The expected number is the number of bottles times the probability.",
         "m": "M1"
        },
        {
         "w": "$= 80.1$, so about $80$ bottles",
         "r": "Round to a whole number of bottles.",
         "m": "A1"
        }
       ],
       "ans": "About $80$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the probability that a bottle has more than $510$ ml, given that it was not rejected.",
       "sol": [
        {
         "w": "$P(X > 510 \\mid X \\ge 498) = \\dfrac{P(X > 510)}{P(X \\ge 498)}$",
         "r": "Use $P(A \\mid B) = \\tfrac{P(A \\cap B)}{P(B)}$. Every bottle above $510$ is also above $498$.",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac{0.105649\\ldots}{1 - 0.0400591\\ldots}$",
         "r": "Use Ncd for the numerator and the complement of part (a) for the denominator.",
         "m": "A1"
        },
        {
         "w": "$= 0.110$ $(0.110058\\ldots)$",
         "r": "Divide the unrounded values.",
         "m": "A1"
        },
        {
         "f": "[[normal 505 4 | 510 oo | in 0.106 | xl volume (ml)]]",
         "c": ""
        }
       ],
       "ans": "$0.110$"
      }
     ],
     "marks": 7
    },
    {
     "id": "a3-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Normal, then binomial",
     "stem": "The time a student takes to travel to school is normal with mean $32$ minutes and standard deviation $5$ minutes. The student is late if it takes more than $40$ minutes.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability of being late on one day.",
       "sol": [
        {
         "w": "$X \\sim N(32, 5^2)$, $\\; P(X > 40)$",
         "r": "Write the distribution and the probability.",
         "m": "M1"
        },
        {
         "w": "$= 0.0548$ $(0.0547992\\ldots)$",
         "r": "Use Ncd with lower $40$, upper $10^{99}$, $\\sigma = 5$ and $\\mu = 32$.",
         "m": "A1"
        },
        {
         "f": "[[normal 32 5 | 40 oo | in 0.0548 | xl time (minutes)]]",
         "c": ""
        }
       ],
       "ans": "$0.0548$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability of being late on at least $2$ of $20$ school days. Assume the days are independent.",
       "sol": [
        {
         "w": "$Y \\sim B(20, 0.0547992\\ldots)$",
         "r": "Now you count days. Each day is one trial, and \"late\" is a success.",
         "m": "M1"
        },
        {
         "w": "$P(Y \\ge 2) = 1 - P(Y \\le 1) = 1 - 0.699583\\ldots$",
         "r": "Use the complement and Bcd.",
         "m": "M1"
        },
        {
         "w": "$= 0.300$ $(0.300416\\ldots)$",
         "r": "Subtract.",
         "m": "A1"
        }
       ],
       "ans": "$0.300$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Give one reason why the days may not be independent in real life.",
       "sol": [
        {
         "w": "A cause such as road work or bad weather can last for several days",
         "r": "Think of something that affects more than one day.",
         "m": "R1"
        },
        {
         "w": "Then being late on one day makes being late on the next day more likely",
         "r": "Independence needs the probability to stay the same.",
         "m": "R1"
        }
       ],
       "ans": "For example, road work can cause delays on several days in a row"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 12,
   "title": "The inverse normal distribution",
   "skills": "3.09",
   "topic": "Probability distributions",
   "uses": [
    11
   ],
   "goal": "Find a value, a mean or a standard deviation from a given probability.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p12-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "$X$ is normal, and you want the value $k$ with $P(X > k) = 0.1$. Your calculator uses the area on the **left**. Which area do you enter?",
     "opts": [
      {
       "t": "$0.1$",
       "fb": "This gives the value with $0.1$ below it.",
       "ok": false
      },
      {
       "t": "$0.9$",
       "fb": "If $0.1$ is on the right, then $0.9$ is on the left.",
       "ok": true
      },
      {
       "t": "$0.05$",
       "fb": "This is for a tail of $0.05$ on each side.",
       "ok": false
      },
      {
       "t": "$0.4$",
       "fb": "This is the area between the mean and $k$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[normal 0 1 | -oo 1.2816 | lab k | mean μ | in 0.9]]",
       "c": "The area on the left of k is 1 − 0.1 = 0.9."
      },
      {
       "w": "$P(X > k) = 0.1$, so $P(X < k) = 1 - 0.1 = 0.9$",
       "r": "The total area is $1$. Sketch the curve and shade the left side."
      },
      {
       "w": "InvN with area $0.9$",
       "r": "The calculator uses the area from the far left up to $k$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p12-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "When do you use the inverse normal command instead of the normal cumulative command?",
     "opts": [
      {
       "t": "When you know the value and want the probability",
       "fb": "This is the cumulative command.",
       "ok": false
      },
      {
       "t": "When the mean is $0$",
       "fb": "Both commands work for any mean.",
       "ok": false
      },
      {
       "t": "When you know the probability and want the value",
       "fb": "It goes from an area to a boundary.",
       "ok": true
      },
      {
       "t": "When the probability is less than $0.5$",
       "fb": "Both commands work for any probability.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[normal 0 1 | -oo 0.6 | lab ? | mean μ | in area]]",
       "c": "Here the area is known and the value on the axis is not."
      },
      {
       "w": "Ncd: value $\\to$ probability",
       "r": "You know the boundaries and want the area."
      },
      {
       "w": "InvN: probability $\\to$ value",
       "r": "You know the area and want the boundary."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p12-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "You want the middle $80\\%$ of a normal distribution. A student enters a left area of $0.8$ for the upper boundary. What should they enter?",
     "opts": [
      {
       "t": "$0.9$",
       "fb": "The $20\\%$ outside is split equally, with $10\\%$ in each tail.",
       "ok": true
      },
      {
       "t": "$0.6$",
       "fb": "The right tail should be $0.1$.",
       "ok": false
      },
      {
       "t": "$0.8$",
       "fb": "This puts all $20\\%$ in the right tail.",
       "ok": false
      },
      {
       "t": "$0.4$",
       "fb": "This is the area from the mean to the upper boundary.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[normal 0 1 | -1.2816 1.2816 | lab a b | mean μ | in 80%]]",
       "c": "10% is left in each tail, so the area on the left of b is 0.1 + 0.8 = 0.9."
      },
      {
       "w": "$100\\% - 80\\% = 20\\%$, so there is $10\\%$ in each tail",
       "r": "The middle is symmetric, so split the rest equally."
      },
      {
       "w": "$0.1 + 0.8 = 0.9$",
       "r": "The area on the left of the upper boundary is the left tail plus the middle."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p12-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A value in a normal distribution has the $z$-score $-1.5$. What does this mean?",
     "opts": [
      {
       "t": "Its probability is $-1.5$",
       "fb": "A probability is never negative.",
       "ok": false
      },
      {
       "t": "It is $1.5$ standard deviations below the mean",
       "fb": "$z = \\dfrac{x - \\mu}{\\sigma}$ is negative below the mean.",
       "ok": true
      },
      {
       "t": "It is $1.5$ standard deviations above the mean",
       "fb": "That would be a positive $z$-score.",
       "ok": false
      },
      {
       "t": "It is $1.5$ units below the mean",
       "fb": "A $z$-score counts standard deviations, not units.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[normal 0 1 | -oo -1.5 | lab μ−1.5σ | mean μ]]",
       "c": "The value is 1.5 standard deviations to the left of the mean."
      },
      {
       "w": "$z = \\dfrac{x - \\mu}{\\sigma} = -1.5$",
       "r": "Write the $z$-score formula."
      },
      {
       "w": "$x = \\mu - 1.5\\sigma$",
       "r": "Multiply by $\\sigma$ and add $\\mu$. The value is $1.5$ standard deviations **below** the mean."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find a boundary",
     "stem": "Test scores are normal with mean $64$ and standard deviation $9$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$75\\%$ of students score less than $a$. Find $a$.",
       "sol": [
        {
         "w": "$P(X < a) = 0.75$, where $X \\sim N(64, 9^2)$",
         "r": "The area is already on the left of $a$.",
         "m": "M1"
        },
        {
         "w": "$a = 70.1$ $(70.0704\\ldots)$",
         "r": "Use InvN with tail Left, area $0.75$, $\\sigma = 9$ and $\\mu = 64$.",
         "m": "A1"
        },
        {
         "f": "[[normal 64 9 | -oo 70.1 | in 75% | lab a]]",
         "c": ""
        }
       ],
       "ans": "$a = 70.1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The top $5\\%$ of students receive a prize. Find the lowest score that receives a prize.",
       "sol": [
        {
         "w": "$P(X > k) = 0.05$, so $P(X < k) = 0.95$",
         "r": "The top $5\\%$ is on the right, so find the area on the left.",
         "m": "M1"
        },
        {
         "w": "$k = 78.8$ $(78.8036\\ldots)$",
         "r": "Use InvN with tail Left and area $0.95$.",
         "m": "A1"
        },
        {
         "f": "[[normal 64 9 | 78.8 oo | in 5%]]",
         "c": ""
        }
       ],
       "ans": "$78.8$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "The middle of the data",
     "stem": "The lengths of fish in a lake are normal with mean $28$ cm and standard deviation $3.5$ cm.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the interval, symmetric about the mean, that contains $90\\%$ of the lengths.",
       "sol": [
        {
         "w": "$\\dfrac{1 - 0.90}{2} = 0.05$ in each tail",
         "r": "The interval is symmetric, so split the $10\\%$ outside.",
         "m": "M1"
        },
        {
         "w": "Lower: $P(X < a) = 0.05$, so $a = 22.2$ $(22.2430\\ldots)$ cm",
         "r": "Use InvN with area $0.05$, $\\sigma = 3.5$ and $\\mu = 28$.",
         "m": "A1"
        },
        {
         "w": "Upper: $P(X < b) = 0.95$, so $b = 33.8$ $(33.7569\\ldots)$ cm",
         "r": "Use InvN with area $0.95$. Check: both are $5.757$ cm from the mean.",
         "m": "A1"
        },
        {
         "f": "[[normal 28 3.5 | 22.2 33.8 | in 90% | xl length (cm)]]",
         "c": ""
        }
       ],
       "ans": "From $22.2$ cm to $33.8$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the interquartile range.",
       "sol": [
        {
         "w": "$Q_1 = 25.6392\\ldots$ and $Q_3 = 30.3607\\ldots$",
         "r": "The quartiles have left areas $0.25$ and $0.75$. Use InvN twice.",
         "m": "M1"
        },
        {
         "w": "$\\text{IQR} = Q_3 - Q_1 = 4.72$ $(4.72142\\ldots)$ cm",
         "r": "Subtract the unrounded values.",
         "m": "A1"
        },
        {
         "f": "[[normal 28 3.5 | 25.6 30.4 | in 50% | xl length (cm)]]",
         "c": ""
        }
       ],
       "ans": "$4.72$ cm"
      }
     ],
     "marks": 5
    },
    {
     "id": "a3-p12-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Unknown mean and standard deviation",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$X$ is normal with standard deviation $6$, and $P(X < 40) = 0.3$. Find the mean.",
       "sol": [
        {
         "f": "[[normal 43.1 6 | -oo 40 | mean μ | in 0.3]]",
         "c": ""
        },
        {
         "w": "$P(Z < z) = 0.3$ gives $z = -0.524400\\ldots$",
         "r": "Use InvN with area $0.3$, $\\sigma = 1$ and $\\mu = 0$ to find the $z$-score.",
         "m": "M1"
        },
        {
         "w": "$z = \\dfrac{x - \\mu}{\\sigma}$, so $\\dfrac{40 - \\mu}{6} = -0.524400\\ldots$",
         "r": "Substitute $x = 40$ and $\\sigma = 6$.",
         "m": "M1"
        },
        {
         "w": "$\\mu = 40 + 6(0.524400\\ldots) = 43.1$ $(43.1464\\ldots)$",
         "r": "Multiply by $6$, then solve for $\\mu$.",
         "m": "A1"
        }
       ],
       "ans": "$\\mu = 43.1$"
      },
      {
       "label": "b",
       "marks": 5,
       "text": "$Y$ is normal, with $P(Y < 12) = 0.1$ and $P(Y < 20) = 0.8$. Find its mean and standard deviation.",
       "sol": [
        {
         "f": "[[normal 16.8 3.77 | 12 20 | mean μ | in 0.7]]",
         "c": "0.1 is below 12 and 0.2 is above 20, so 0.7 is between them."
        },
        {
         "w": "$z_1 = -1.28155\\ldots$ and $z_2 = 0.841621\\ldots$",
         "r": "Use InvN with $\\sigma = 1$, $\\mu = 0$ and the left areas $0.1$ and $0.8$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{12 - \\mu}{\\sigma} = -1.28155\\ldots$, so $12 = \\mu - 1.28155\\ldots\\,\\sigma$",
         "r": "Use $z = \\tfrac{x - \\mu}{\\sigma}$ with the first value.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{20 - \\mu}{\\sigma} = 0.841621\\ldots$, so $20 = \\mu + 0.841621\\ldots\\,\\sigma$",
         "r": "Do the same with the second value.",
         "m": "A1"
        },
        {
         "w": "$8 = 2.12317\\ldots\\,\\sigma$, so $\\sigma = 3.77$ $(3.76794\\ldots)$",
         "r": "Subtract the first equation from the second to remove $\\mu$.",
         "m": "A1"
        },
        {
         "w": "$\\mu = 12 + 1.28155\\ldots(3.76794\\ldots) = 16.8$ $(16.8288\\ldots)$",
         "r": "Substitute the unrounded $\\sigma$ into the first equation.",
         "m": "A1"
        }
       ],
       "ans": "$\\mu = 16.8$, $\\sigma = 3.77$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": true
  }
 ],
 "set": [
  {
   "id": "a3-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A spinner lands on red with probability $0.4$. It is spun twice. What is the probability of **exactly one** red?",
   "opts": [
    {
     "t": "$0.16$",
     "fb": "This is two reds.",
     "ok": false
    },
    {
     "t": "$0.8$",
     "fb": "Multiply along a path instead of adding $0.4 + 0.4$.",
     "ok": false
    },
    {
     "t": "$0.24$",
     "fb": "This is only one of the two orders.",
     "ok": false
    },
    {
     "t": "$0.48$",
     "fb": "There are two paths, red then not red, and not red then red: $2(0.4)(0.6)$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "f": "[[tree R 0.4 > R 0.4, R' 0.6 | R' 0.6 > R 0.4, R' 0.6]]",
     "c": "Two paths give exactly one red."
    },
    {
     "w": "$P(R \\cap R') = 0.4 \\times 0.6 = 0.24$",
     "r": "Find the path \"red, then not red\"."
    },
    {
     "w": "$P(R' \\cap R) = 0.6 \\times 0.4 = 0.24$",
     "r": "Find the path \"not red, then red\"."
    },
    {
     "w": "$0.24 + 0.24 = 0.48$",
     "r": "Add the two paths."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "a3-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "In a class, every student who studies French also studies history. What is $P(\\text{history} \\mid \\text{French})$?",
   "opts": [
    {
     "t": "$0$",
     "fb": "This would mean that nobody studies both.",
     "ok": false
    },
    {
     "t": "It cannot be found without numbers",
     "fb": "The statement gives it directly.",
     "ok": false
    },
    {
     "t": "$1$",
     "fb": "Everyone in the French group studies history.",
     "ok": true
    },
    {
     "t": "$P(\\text{history})$",
     "fb": "This would mean that the events are independent.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$P(H \\mid F) = \\dfrac{P(H \\cap F)}{P(F)}$",
     "r": "Write the formula."
    },
    {
     "w": "$P(H \\cap F) = P(F)$",
     "r": "Every French student is in the history circle, so the overlap is all of French."
    },
    {
     "w": "$P(H \\mid F) = \\dfrac{P(F)}{P(F)} = 1$",
     "r": "Substitute and cancel."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a3-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$P(A) = 0.5$, $P(B) = 0.6$ and $P(A \\cup B) = 0.8$. Which is true?",
   "opts": [
    {
     "t": "$A$ and $B$ are mutually exclusive",
     "fb": "The overlap is $0.3$, not $0$.",
     "ok": false
    },
    {
     "t": "$P(A \\mid B) = 0.6$",
     "fb": "$P(A \\mid B) = \\tfrac{0.3}{0.6} = 0.5$.",
     "ok": false
    },
    {
     "t": "$A$ and $B$ are independent",
     "fb": "$P(A \\cap B) = 0.3 = 0.5 \\times 0.6$.",
     "ok": true
    },
    {
     "t": "$A$ and $B$ are dependent",
     "fb": "The product rule holds.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[venn A B | 0.2 | 0.3 | 0.3 | 0.2]]",
     "c": "The overlap is 0.3, and 0.5 × 0.6 = 0.3."
    },
    {
     "w": "$P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0.5 + 0.6 - 0.8 = 0.3$",
     "r": "Rearrange the addition rule to find the overlap."
    },
    {
     "w": "$P(A) \\cdot P(B) = 0.5 \\times 0.6 = 0.3$",
     "r": "Find the product."
    },
    {
     "w": "$P(A \\cap B) = P(A) \\cdot P(B)$",
     "r": "They are equal, so the events are independent."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "a3-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "Eight people sit in a row of $8$ chairs. Two of them, Mia and Leo, must sit at the two ends. How do you count the arrangements?",
   "opts": [
    {
     "t": "$2! \\times 6!$",
     "fb": "Two orders for the ends, then the other six people in the middle.",
     "ok": true
    },
    {
     "t": "$8! - 2!$",
     "fb": "The condition is not a small number of cases to subtract.",
     "ok": false
    },
    {
     "t": "$7! \\times 2!$",
     "fb": "This is for sitting next to each other.",
     "ok": false
    },
    {
     "t": "$6!$",
     "fb": "Mia and Leo can swap ends.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[geo auto 330 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 2 | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 6 | poly 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 5 | poly 3.75,0 4.75,0 4.75,1 3.75,1 | name 4.25,0.5 4 | poly 5,0 6,0 6,1 5,1 | name 5.5,0.5 3 | poly 6.25,0 7.25,0 7.25,1 6.25,1 | name 6.75,0.5 2 | poly 7.5,0 8.5,0 8.5,1 7.5,1 | name 8,0.5 1 | poly 8.75,0 9.75,0 9.75,1 8.75,1 | name 9.25,0.5 1 | tag 0.5,0 s end | tag 9.25,0 s end]]",
     "c": "The number of choices for each chair."
    },
    {
     "w": "$2! = 2$",
     "r": "Fill the restricted places first. Mia and Leo can sit at the ends in $2$ orders."
    },
    {
     "w": "$6! = 720$",
     "r": "Arrange the other six people in the middle."
    },
    {
     "w": "$2 \\times 720 = 1440$",
     "r": "Multiply the two results."
    }
   ],
   "marks": 1,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "a3-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A pizza shop has $9$ toppings. How many different pizzas have exactly $3$ different toppings?",
   "opts": [
    {
     "t": "$9^3 = 729$",
     "fb": "This allows repeats and counts different orders.",
     "ok": false
    },
    {
     "t": "$\\dbinom93 = 84$",
     "fb": "The order of the toppings does not matter.",
     "ok": true
    },
    {
     "t": "${}^9P_3 = 504$",
     "fb": "This counts each pizza $6$ times.",
     "ok": false
    },
    {
     "t": "$27$",
     "fb": "This is $9 \\times 3$. The number of choices goes down each time.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\dbinom93 = \\dfrac{9!}{3!\\,6!}$",
     "r": "The order of the toppings does not matter, so use a combination."
    },
    {
     "w": "$= \\dfrac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = 84$",
     "r": "Cancel $6!$, then divide."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "a3-s-m6",
   "type": "mcq",
   "kind": "First step",
   "stem": "A tree diagram shows the causes $A$, $B$ and $C$, then the result $R$. How do you find $P(B \\mid R)$?",
   "opts": [
    {
     "t": "Read it from the branch from $B$ to $R$",
     "fb": "That branch is $P(R \\mid B)$.",
     "ok": false
    },
    {
     "t": "Multiply all the branches that end in $R$",
     "fb": "Paths to the same result are added.",
     "ok": false
    },
    {
     "t": "Divide the $B$-then-$R$ path by the sum of all paths that end in $R$",
     "fb": "This is Bayes' formula.",
     "ok": true
    },
    {
     "t": "Divide $P(B)$ by $P(R)$",
     "fb": "The numerator must be $P(B \\cap R)$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[tree A p > R a, R' 1−a | B q > R b, R' 1−b | C r > R c, R' 1−c]]",
     "c": "Three paths end in R. The path you want goes through B."
    },
    {
     "w": "$P(R) = P(A)P(R \\mid A) + P(B)P(R \\mid B) + P(C)P(R \\mid C)$",
     "r": "Add all paths that end in $R$. This is the denominator."
    },
    {
     "w": "$P(B \\mid R) = \\dfrac{P(B)P(R \\mid B)}{P(R)}$",
     "r": "Divide the path through $B$ by this total."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "a3-s-m7",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which statement about a discrete probability distribution is always true?",
   "opts": [
    {
     "t": "The values are whole numbers",
     "fb": "Shoe sizes can include halves.",
     "ok": false
    },
    {
     "t": "All the values have the same probability",
     "fb": "This is true only for a uniform distribution.",
     "ok": false
    },
    {
     "t": "The probabilities add to $1$",
     "fb": "One of the listed values must happen.",
     "ok": true
    },
    {
     "t": "The expected value is one of the possible values",
     "fb": "The mean score on a die is $3.5$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\sum P(X = x) = 1$",
     "r": "Exactly one of the listed values must happen."
    },
    {
     "w": "For example, $0.2 + 0.5 + k = 1$ gives $k = 0.3$",
     "r": "You can use this to find an unknown probability."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a3-s-m8",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$X \\sim B(12, 0.25)$. Which is $P(\\text{more than } 3)$?",
   "opts": [
    {
     "t": "$1 - P(X \\le 4)$",
     "fb": "This leaves out $X = 4$.",
     "ok": false
    },
    {
     "t": "$1 - P(X \\le 3)$",
     "fb": "\"More than $3$\" is $4, 5, \\ldots, 12$.",
     "ok": true
    },
    {
     "t": "$P(X \\le 3)$",
     "fb": "This is \"at most $3$\".",
     "ok": false
    },
    {
     "t": "$1 - P(X \\le 2)$",
     "fb": "This is \"$3$ or more\".",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[bars 0.0317 0.1267 0.2323 0.2581 0.1936 0.1032 0.0401 0.0115 0.0024 0.0004 | 0 1 2 3 4 5 6 7 8 9 | xl number of successes | yl probability | hl 5,6,7,8,9,10]]",
     "c": "The darker bars show X > 3. The lighter bars are P(X ≤ 3)."
    },
    {
     "w": "More than $3$: $\\; 4, 5, \\ldots, 12$",
     "r": "Write the list of values."
    },
    {
     "w": "$P(X > 3) = 1 - P(X \\le 3)$",
     "r": "The rest of the list is $0, 1, 2, 3$."
    },
    {
     "w": "$= 1 - 0.648778\\ldots = 0.351$",
     "r": "Use Bcd for $P(X \\le 3)$."
    }
   ],
   "marks": 1,
   "pages": [
    9,
    10
   ],
   "calc": true
  },
  {
   "id": "a3-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$X$ is normal with mean $80$, and $P(X < 74) = 0.2$. What is $P(80 < X < 86)$?",
   "opts": [
    {
     "t": "$0.8$",
     "fb": "This is the area below $86$.",
     "ok": false
    },
    {
     "t": "$0.3$",
     "fb": "$74$ and $86$ are the same distance from the mean, so $0.2$ is above $86$, and $0.5 - 0.2 = 0.3$.",
     "ok": true
    },
    {
     "t": "$0.2$",
     "fb": "This is the area above $86$.",
     "ok": false
    },
    {
     "t": "$0.6$",
     "fb": "This is the area between $74$ and $86$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[normal 80 7.129 | 80 86 | in 0.3]]",
     "c": "86 is as far above the mean as 74 is below it."
    },
    {
     "w": "$80 - 74 = 6$ and $86 - 80 = 6$",
     "r": "Both values are the same distance from the mean."
    },
    {
     "w": "$P(X > 86) = P(X < 74) = 0.2$",
     "r": "The curve is symmetric about the mean."
    },
    {
     "w": "$P(80 < X < 86) = 0.5 - 0.2 = 0.3$",
     "r": "Half of the area is above the mean."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a3-s-m10",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Ana's score has the $z$-score $1.2$ in math and $0.8$ in science. What can you conclude?",
   "opts": [
    {
     "t": "Compared with each group, Ana did better in math",
     "fb": "A higher $z$-score is further above the mean, in standard deviations.",
     "ok": true
    },
    {
     "t": "Ana's math mark is higher than the science mark",
     "fb": "The two tests can have different means and spreads.",
     "ok": false
    },
    {
     "t": "Ana got $120\\%$ in math",
     "fb": "A $z$-score is not a percentage.",
     "ok": false
    },
    {
     "t": "Ana was below average in science",
     "fb": "A positive $z$-score is above the mean.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[normal 0 1 | 0.7 1.6 | lab sci. math | mean mean]]",
     "c": "Ana's math score is further above its mean, measured in standard deviations."
    },
    {
     "w": "$z = \\dfrac{x - \\mu}{\\sigma}$",
     "r": "A $z$-score counts standard deviations above the mean."
    },
    {
     "w": "$1.2 > 0.8$",
     "r": "Ana is further above the mean in math, so the math result is better compared with the group."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "a3-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Simplify and solve",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Simplify $\\dfrac{n! + (n - 1)!}{(n - 1)!}$.",
     "sol": [
      {
       "w": "$\\dfrac{n(n - 1)! + (n - 1)!}{(n - 1)!} = \\dfrac{(n - 1)!\\,(n + 1)}{(n - 1)!}$",
       "r": "Write $n! = n(n - 1)!$, then take out the common factor $(n - 1)!$.",
       "m": "M1"
      },
      {
       "w": "$= n + 1$",
       "r": "Cancel $(n - 1)!$.",
       "m": "A1"
      }
     ],
     "ans": "$n + 1$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $\\dfrac{(n + 2)!}{n!} = 90$.",
     "sol": [
      {
       "w": "$\\dfrac{(n + 2)(n + 1)\\,n!}{n!} = (n + 2)(n + 1) = 90$",
       "r": "Write the larger factorial until you reach $n!$, then cancel.",
       "m": "M1"
      },
      {
       "w": "$n^2 + 3n + 2 = 90$, so $n^2 + 3n - 88 = 0$",
       "r": "Expand, then subtract $90$ from both sides.",
       "m": "A1"
      },
      {
       "w": "$(n - 8)(n + 11) = 0$, so $n = 8$",
       "r": "Reject $n = -11$, because $n!$ needs $n \\ge 0$.",
       "m": "A1"
      }
     ],
     "ans": "$n = 8$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "a3-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Even numbers",
   "stem": "The digits $1, 2, 3, 4, 5, 6, 7$ are used to make $4$-digit numbers. No digit is repeated.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many of the numbers are even?",
     "sol": [
      {
       "w": "Last digit: $3$ choices ($2$, $4$ or $6$)",
       "r": "Fill the restricted place first. An even number ends in an even digit.",
       "m": "M1"
      },
      {
       "w": "$3 \\times 6 \\times 5 \\times 4 = 360$",
       "r": "Then fill the other three places from the $6$, $5$ and $4$ digits that are left.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 230 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 4 | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 5 | poly 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 6 | poly 3.75,0 4.75,0 4.75,1 3.75,1 | name 4.25,0.5 3 | tag 0.5,0 s 1st | tag 1.75,0 s 2nd | tag 3,0 s 3rd | tag 4.25,0 s last]]",
       "c": "Choose the last digit first: 2, 4 or 6."
      }
     ],
     "ans": "$360$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How many of the even numbers are greater than $5000$?",
     "sol": [
      {
       "w": "First digit $5$ or $7$: $\\; 2 \\times 3 \\times 5 \\times 4 = 120$",
       "r": "The first digit is odd, so all three even digits are free for the last place. Then fill the two middle places.",
       "m": "M1"
      },
      {
       "w": "First digit $6$: $\\; 1 \\times 2 \\times 5 \\times 4 = 40$",
       "r": "Now $6$ is used, so only $2$ and $4$ can be last.",
       "m": "M1"
      },
      {
       "w": "$120 + 40 = 160$",
       "r": "The cases are separate, so add them.",
       "m": "A1"
      }
     ],
     "ans": "$160$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "a3-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Playlists",
   "stem": "A playlist of $6$ songs is chosen from $9$ pop songs and $7$ rock songs. The order does not matter.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many playlists have the same number of each type?",
     "sol": [
      {
       "w": "$\\dbinom93 \\times \\dbinom73$",
       "r": "The same number of each type means $3$ pop **and** $3$ rock.",
       "m": "M1"
      },
      {
       "w": "$= 84 \\times 35 = 2940$",
       "r": "Multiply.",
       "m": "A1"
      }
     ],
     "ans": "$2940$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How many have more pop songs than rock songs?",
     "sol": [
      {
       "w": "$4$ pop, $2$ rock: $\\dbinom94\\dbinom72 = 126 \\times 21 = 2646$",
       "r": "More pop than rock means $4$, $5$ or $6$ pop songs.",
       "m": "M1"
      },
      {
       "w": "$5$ pop, $1$ rock: $\\dbinom95\\dbinom71 = 882$, $\\;6$ pop: $\\dbinom96 = 84$",
       "r": "Count the other two cases.",
       "m": "A1"
      },
      {
       "w": "$2646 + 882 + 84 = 3612$",
       "r": "The cases are separate, so add them.",
       "m": "A1"
      }
     ],
     "ans": "$3612$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "a3-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Three circles into two",
   "stem": "In a group of $90$ people, $48$ have a cat, $39$ have a dog and $17$ have neither.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many have both?",
     "sol": [
      {
       "w": "$n(C \\cup D) = 90 - 17 = 73$",
       "r": "Remove the people who have neither.",
       "m": "M1"
      },
      {
       "w": "$n(C \\cap D) = 48 + 39 - 73 = 14$",
       "r": "Use $n(C \\cup D) = n(C) + n(D) - n(C \\cap D)$.",
       "m": "A1"
      },
      {
       "f": "[[venn C D | 34 | 14 | 25 | 17]]",
       "c": ""
      }
     ],
     "ans": "$14$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Two people are chosen at random. Find the probability that both have exactly one of the two pets.",
     "sol": [
      {
       "w": "$73 - 14 = 59$ people",
       "r": "Count those in exactly one circle.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{59}{90} \\times \\dfrac{58}{89}$",
       "r": "After the first person, $58$ of the $89$ people left have exactly one pet.",
       "m": "M1"
      },
      {
       "w": "$= 0.427$ $(0.427215\\ldots)$",
       "r": "Multiply.",
       "m": "A1"
      }
     ],
     "ans": "$0.427$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "a3-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Given that",
   "stem": "$P(A) = 0.6$, $P(B \\mid A) = 0.35$ and $P(B \\mid A') = 0.5$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $P(B)$.",
     "sol": [
      {
       "f": "[[tree A 0.6 > B 0.35, B' 0.65 | A' 0.4 > B 0.5, B' 0.5]]",
       "c": ""
      },
      {
       "w": "$P(B) = P(A)P(B \\mid A) + P(A')P(B \\mid A') = 0.6(0.35) + 0.4(0.5)$",
       "r": "Add the two paths that end in $B$.",
       "m": "M1"
      },
      {
       "w": "$= 0.21 + 0.20 = 0.41$",
       "r": "Multiply, then add.",
       "m": "A1"
      }
     ],
     "ans": "$0.41$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $P(A \\cup B)$.",
     "sol": [
      {
       "w": "$P(A \\cap B) = P(A)P(B \\mid A) = 0.21$, so $P(A \\cup B) = 0.6 + 0.41 - 0.21$",
       "r": "Use the addition rule. The overlap is the first path from part (a).",
       "m": "M1"
      },
      {
       "w": "$= 0.8$",
       "r": "Add and subtract.",
       "m": "A1"
      }
     ],
     "ans": "$0.8$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a3-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Two alarms",
   "stem": "Two smoke alarms work independently. The first detects smoke with probability $0.9$ and the second with probability $0.85$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that at least one alarm detects smoke.",
     "sol": [
      {
       "f": "[[tree 1 0.9 > 2 0.85, 2' 0.15 | 1' 0.1 > 2 0.85, 2' 0.15]]",
       "c": "1 and 2 mean that the first or second alarm detects smoke."
      },
      {
       "w": "$1 - P(\\text{both fail}) = 1 - (1 - 0.9)(1 - 0.85)$",
       "r": "Use the complement for \"at least one\". The alarms are independent, so multiply.",
       "m": "M1"
      },
      {
       "w": "$= 1 - 0.1 \\times 0.15 = 0.985$",
       "r": "Multiply, then subtract.",
       "m": "A1"
      }
     ],
     "ans": "$0.985$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "At least one alarm detected smoke. Find the probability that only the second one did.",
     "sol": [
      {
       "w": "$P(\\text{only the second}) = 0.1 \\times 0.85 = 0.085$",
       "r": "The first fails **and** the second works.",
       "m": "A1"
      },
      {
       "w": "$P(\\text{only second} \\mid \\text{at least one}) = \\dfrac{0.085}{0.985}$",
       "r": "Use $P(A \\mid B) = \\tfrac{P(A \\cap B)}{P(B)}$. \"Only the second\" is inside \"at least one\".",
       "m": "M1"
      },
      {
       "w": "$= 0.0863$ $(0.0862944\\ldots)$",
       "r": "Divide the numerator by the denominator.",
       "m": "A1"
      }
     ],
     "ans": "$0.0863$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "a3-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Email filter",
   "stem": "Of all emails to an office, $35\\%$ are spam. The word \"prize\" is in $24\\%$ of spam and in $1\\%$ of other emails.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that an email contains \"prize\".",
     "sol": [
      {
       "f": "[[tree S 0.35 > P 0.24, P' 0.76 | S' 0.65 > P 0.01, P' 0.99]]",
       "c": "S is spam and P means that the email contains “prize”."
      },
      {
       "w": "$P(W) = P(S)P(W \\mid S) + P(S')P(W \\mid S') = 0.35(0.24) + 0.65(0.01)$",
       "r": "Add the two paths that end in \"contains prize\".",
       "m": "M1"
      },
      {
       "w": "$= 0.084 + 0.0065 = 0.0905$",
       "r": "Multiply, then add.",
       "m": "A1"
      }
     ],
     "ans": "$0.0905$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "An email contains \"prize\". Find the probability that it is spam.",
     "sol": [
      {
       "w": "$P(S \\mid W) = \\dfrac{P(S)\\,P(W \\mid S)}{P(W)} = \\dfrac{0.084}{0.0905}$",
       "r": "Use Bayes' formula: the spam path divided by both paths.",
       "m": "M1"
      },
      {
       "w": "$= 0.928$ $(0.928176\\ldots)$",
       "r": "Divide the numerator by the denominator.",
       "m": "A1"
      }
     ],
     "ans": "$0.928$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "a3-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Find two unknowns",
   "stem": "$X$ takes the values $1, 2, 3, 4$ with probabilities $0.2$, $a$, $b$ and $0.1$. Its expected value is $2.3$.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find $a$ and $b$.",
     "sol": [
      {
       "w": "$0.2 + a + b + 0.1 = 1$, so $a + b = 0.7$",
       "r": "The probabilities add to $1$.",
       "m": "M1"
      },
      {
       "w": "$E(X) = 1(0.2) + 2a + 3b + 4(0.1) = 2.3$, so $2a + 3b = 1.7$",
       "r": "Use $E(X) = \\sum x\\,P(X = x)$, then subtract $0.6$.",
       "m": "M1"
      },
      {
       "w": "$(2a + 3b) - 2(a + b) = 1.7 - 1.4$, so $b = 0.3$",
       "r": "Subtract twice the first equation to remove $a$.",
       "m": "A1"
      },
      {
       "w": "$a = 0.7 - 0.3 = 0.4$",
       "r": "Substitute $b = 0.3$ into the first equation.",
       "m": "A1"
      },
      {
       "f": "[[bars 0.2 0.4 0.3 0.1 | 1 2 3 4 | xl x | yl P(X = x) | vals]]",
       "c": ""
      }
     ],
     "ans": "$a = 0.4$, $b = 0.3$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Is $X$ discrete or continuous?",
     "sol": [
      {
       "w": "Discrete",
       "r": "$X$ takes only four separate values.",
       "m": "A1"
      }
     ],
     "ans": "Discrete"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a3-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Exactly",
   "stem": "A goalkeeper saves a penalty with probability $0.22$. There are $9$ penalties, and they are independent.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability of exactly $2$ saves.",
     "sol": [
      {
       "h": "Method 1: Formula"
      },
      {
       "w": "$X \\sim B(9, 0.22)$, $\\; P(X = 2) = \\dbinom92(0.22)^2(0.78)^7$",
       "r": "Use $\\dbinom{n}{r}p^r(1 - p)^{n - r}$ with $n = 9$, $r = 2$ and $p = 0.22$.",
       "m": "M1"
      },
      {
       "w": "$= 0.306$ $(0.306062\\ldots)$",
       "r": "Work out the value on the calculator.",
       "m": "A1"
      },
      {
       "h": "Method 2: Calculator distribution"
      },
      {
       "w": "$X \\sim B(9, 0.22)$, Bpd with $x = 2$, $n = 9$, $p = 0.22$",
       "r": "Write the distribution, then use Bpd for an exact number.",
       "m": "M1"
      },
      {
       "w": "$P(X = 2) = 0.306$",
       "r": "Read the value of $p$.",
       "m": "A1"
      },
      {
       "f": "[[bars 0.1069 0.2713 0.3061 0.2014 0.0852 0.0240 0.0045 0.0005 0.0000 | 0 1 2 3 4 5 6 7 8 | xl number of saves | yl probability | hl 3]]",
       "c": ""
      }
     ],
     "ans": "$0.306$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that the **only** saves are the first and the last penalty.",
     "sol": [
      {
       "w": "$0.22 \\times (0.78)^7 \\times 0.22$",
       "r": "This is one particular order: a save, seven goals, then a save. There is no $\\dbinom92$.",
       "m": "M1"
      },
      {
       "w": "$= 0.00850$ $(0.00850173\\ldots)$",
       "r": "Multiply.",
       "m": "A1"
      }
     ],
     "ans": "$0.00850$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "a3-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "A quality check",
   "stem": "$6\\%$ of the tiles from a factory are chipped. A box has $25$ tiles. A box is returned if it has more than $3$ chipped tiles.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the expected number of chipped tiles in a box.",
     "sol": [
      {
       "w": "$X \\sim B(25, 0.06)$, $\\; E(X) = np = 25(0.06)$",
       "r": "Write the distribution and the formula for the mean.",
       "m": "M1"
      },
      {
       "w": "$= 1.5$",
       "r": "Multiply.",
       "m": "A1"
      }
     ],
     "ans": "$1.5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a box is returned.",
     "sol": [
      {
       "w": "$P(X > 3) = 1 - P(X \\le 3) = 1 - 0.940243\\ldots$",
       "r": "Use the complement and Bcd, or enter lower $4$ and upper $25$.",
       "m": "M1"
      },
      {
       "w": "$= 0.0598$ $(0.0597567\\ldots)$",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "f": "[[bars 0.2129 0.3398 0.2602 0.1273 0.0447 0.0120 0.0026 0.0004 0.0001 | 0 1 2 3 4 5 6 7 8 | xl chipped tiles in a box | yl probability | hl 5,6,7,8,9]]",
       "c": "The darker bars show more than 3 chipped tiles."
      }
     ],
     "ans": "$0.0598$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "a3-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Reaction times",
   "stem": "Reaction times are normal with mean $0.28$ s and standard deviation $0.04$ s.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that a time is between $0.25$ s and $0.35$ s.",
     "sol": [
      {
       "w": "$X \\sim N(0.28, 0.04^2)$, $\\; P(0.25 < X < 0.35)$",
       "r": "Write the distribution and the probability.",
       "m": "M1"
      },
      {
       "w": "$= 0.733$ $(0.733313\\ldots)$",
       "r": "Use Ncd with lower $0.25$, upper $0.35$, $\\sigma = 0.04$ and $\\mu = 0.28$.",
       "m": "A1"
      },
      {
       "f": "[[normal 0.28 0.04 | 0.25 0.35 | in 0.733 | xl time (s)]]",
       "c": ""
      }
     ],
     "ans": "$0.733$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Of $300$ people, about how many have a time under $0.22$ s?",
     "sol": [
      {
       "w": "$P(X < 0.22) = 0.0668$ $(0.0668072\\ldots)$",
       "r": "Use Ncd with lower $-10^{99}$ and upper $0.22$.",
       "m": "M1"
      },
      {
       "w": "$300 \\times 0.0668072\\ldots = 20.0$, so about $20$ people",
       "r": "Multiply the number of people by the probability.",
       "m": "A1"
      },
      {
       "f": "[[normal 0.28 0.04 | -oo 0.22 | in 0.0668 | xl time (s)]]",
       "c": ""
      }
     ],
     "ans": "About $20$"
    }
   ],
   "marks": 4,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a3-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Set the limit",
   "stem": "The life of a phone battery is normal with standard deviation $1.6$ hours. $97\\%$ of batteries last at least $15$ hours.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the mean battery life.",
     "sol": [
      {
       "f": "[[normal 18 1.6 | 15 oo | mean μ | in 97% | xl battery life (hours)]]",
       "c": ""
      },
      {
       "w": "$P(X < 15) = 1 - 0.97 = 0.03$, so $z = -1.88079\\ldots$",
       "r": "Find the left area, then use InvN with $\\sigma = 1$ and $\\mu = 0$.",
       "m": "M1"
      },
      {
       "w": "$z = \\dfrac{x - \\mu}{\\sigma}$, so $\\dfrac{15 - \\mu}{1.6} = -1.88079\\ldots$",
       "r": "Substitute $x = 15$ and $\\sigma = 1.6$.",
       "m": "M1"
      },
      {
       "w": "$\\mu = 15 + 1.6(1.88079\\ldots) = 18.0$ $(18.0092\\ldots)$ hours",
       "r": "Multiply by $1.6$, then solve for $\\mu$.",
       "m": "A1"
      }
     ],
     "ans": "$18.0$ hours"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the life that only $10\\%$ of batteries reach.",
     "sol": [
      {
       "w": "$P(X > k) = 0.10$, so $P(X < k) = 0.90$",
       "r": "Only $10\\%$ last longer than $k$, so find the area on the left.",
       "m": "M1"
      },
      {
       "w": "$k = 20.1$ $(20.0597\\ldots)$ hours",
       "r": "Use InvN with area $0.9$, $\\sigma = 1.6$ and the unrounded mean.",
       "m": "A1"
      },
      {
       "f": "[[normal 18 1.6 | 20.1 oo | in 10% | xl battery life (hours)]]",
       "c": ""
      }
     ],
     "ans": "$20.1$ hours"
    }
   ],
   "marks": 5,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "a3-s-f13",
   "type": "frq",
   "level": "Multistage",
   "title": "A school survey",
   "stem": "In a survey of $150$ students, $66$ study in the library ($L$), $90$ study with music ($M$), and $30$ do neither.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the number in each part of a Venn diagram.",
     "sol": [
      {
       "w": "$n(L \\cup M) = 150 - 30 = 120$",
       "r": "Remove those who do neither.",
       "m": "M1"
      },
      {
       "w": "$n(L \\cap M) = 66 + 90 - 120 = 36$",
       "r": "Use $n(L \\cup M) = n(L) + n(M) - n(L \\cap M)$.",
       "m": "A1"
      },
      {
       "w": "$L$ only: $66 - 36 = 30$, $\\; M$ only: $90 - 36 = 54$",
       "r": "Subtract the overlap from each circle.",
       "m": "A1"
      },
      {
       "f": "[[venn L M | 30 | 36 | 54 | 30]]",
       "c": ""
      }
     ],
     "ans": "$L$ only $30$, both $36$, $M$ only $54$, neither $30$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $P(M \\mid L)$.",
     "sol": [
      {
       "w": "$P(M \\mid L) = \\dfrac{n(M \\cap L)}{n(L)} = \\dfrac{36}{66}$",
       "r": "The condition is $L$, so only the $66$ library students count.",
       "m": "M1"
      },
      {
       "w": "$= \\dfrac{6}{11} = 0.545$ $(0.545454\\ldots)$",
       "r": "Simplify the fraction.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac{6}{11}$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Are $L$ and $M$ independent? Explain.",
     "sol": [
      {
       "w": "$P(M) = \\dfrac{90}{150} = 0.6$",
       "r": "Independence needs $P(M \\mid L) = P(M)$.",
       "m": "M1"
      },
      {
       "w": "$0.545 \\ne 0.6$, so they are not independent",
       "r": "Compare with part (b).",
       "m": "R1"
      }
     ],
     "ans": "No"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Two of the $150$ students are chosen at random. Find the probability that one studies in the library and the other does not.",
     "sol": [
      {
       "w": "$\\dfrac{66}{150} \\times \\dfrac{84}{149}$",
       "r": "First $L$, then not $L$. There are $150 - 66 = 84$ students who are not in $L$.",
       "m": "M1"
      },
      {
       "w": "$2 \\times \\dfrac{66}{150} \\times \\dfrac{84}{149}$",
       "r": "The other order, not $L$ and then $L$, has the same probability.",
       "m": "M1"
      },
      {
       "w": "$= 0.496$ $(0.496107\\ldots)$",
       "r": "Multiply.",
       "m": "A1"
      }
     ],
     "ans": "$0.496$"
    }
   ],
   "marks": 10,
   "pages": [
    4,
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "a3-s-f14",
   "type": "frq",
   "level": "Multistage",
   "title": "A chess club",
   "stem": "A club has $7$ girls and $5$ boys.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "In how many ways can a president, a secretary and a treasurer be chosen? They must be different people.",
     "sol": [
      {
       "w": "$12 \\times 11 \\times 10$",
       "r": "The jobs are different, so the order matters. This is ${}^{12}P_{3}$.",
       "m": "M1"
      },
      {
       "w": "$= 1320$",
       "r": "Multiply.",
       "m": "A1"
      }
     ],
     "ans": "$1320$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "In how many ways can a team of $4$ be chosen with two girls and two boys?",
     "sol": [
      {
       "w": "$\\dbinom72 \\times \\dbinom52$",
       "r": "Choose $2$ of $7$ girls **and** $2$ of $5$ boys. The order does not matter.",
       "m": "M1"
      },
      {
       "w": "$= 21 \\times 10 = 210$",
       "r": "Multiply.",
       "m": "A1"
      }
     ],
     "ans": "$210$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "One of the girls is Kim. How many teams of $4$ include Kim and at least one boy?",
     "sol": [
      {
       "h": "Method 1: Use the complement"
      },
      {
       "w": "$\\dbinom{11}{3} = 165$",
       "r": "Kim is on the team, so choose the other $3$ from $11$ people.",
       "m": "M1"
      },
      {
       "w": "$\\dbinom63 = 20$",
       "r": "Count the teams with no boys: the other $3$ come from the $6$ other girls.",
       "m": "M1"
      },
      {
       "w": "$165 - 20 = 145$",
       "r": "Subtract the teams with no boys.",
       "m": "A1"
      },
      {
       "h": "Method 2: Add the cases"
      },
      {
       "w": "$\\dbinom51\\dbinom62 + \\dbinom52\\dbinom61 + \\dbinom53\\dbinom60$",
       "r": "Kim is on the team. The other three places have $1$, $2$ or $3$ boys.",
       "m": "M1"
      },
      {
       "w": "$= 75 + 60 + 10$",
       "r": "Evaluate each case.",
       "m": "M1"
      },
      {
       "w": "$= 145$",
       "r": "Add the cases.",
       "m": "A1"
      }
     ],
     "ans": "$145$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "The team of two girls and two boys sits in a row. In how many ways can they sit so that girls and boys alternate, for one chosen team?",
     "sol": [
      {
       "w": "G B G B or B G B G: $\\; 2$ patterns",
       "r": "Either a girl or a boy can be first.",
       "m": "M1"
      },
      {
       "w": "$2! \\times 2! = 4$",
       "r": "In each pattern, arrange the two girls and then the two boys.",
       "m": "M1"
      },
      {
       "w": "$2 \\times 4 = 8$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 230 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 G | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 B | poly 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 G | poly 3.75,0 4.75,0 4.75,1 3.75,1 | name 4.25,0.5 B]]",
       "c": "One of the two patterns. The other starts with a boy."
      }
     ],
     "ans": "$8$"
    }
   ],
   "marks": 10,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "a3-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "Two suppliers",
   "stem": "A shop buys $65\\%$ of its light bulbs from supplier A and $35\\%$ from supplier B. Of the bulbs, $3\\%$ from A and $8\\%$ from B are faulty.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that a random bulb is faulty.",
     "sol": [
      {
       "f": "[[tree A 0.65 > F 0.03, F' 0.97 | B 0.35 > F 0.08, F' 0.92]]",
       "c": "F means faulty."
      },
      {
       "w": "$P(F) = P(A)P(F \\mid A) + P(B)P(F \\mid B) = 0.65(0.03) + 0.35(0.08)$",
       "r": "Add the two paths that end in \"faulty\".",
       "m": "M1"
      },
      {
       "w": "$= 0.0195 + 0.028 = 0.0475$",
       "r": "Multiply, then add.",
       "m": "A1"
      }
     ],
     "ans": "$0.0475$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A bulb is faulty. Find the probability that it came from B.",
     "sol": [
      {
       "w": "$P(B \\mid F) = \\dfrac{P(B)\\,P(F \\mid B)}{P(F)} = \\dfrac{0.028}{0.0475}$",
       "r": "Use Bayes' formula: the B path divided by both paths.",
       "m": "M1"
      },
      {
       "w": "$= 0.589$ $(0.589473\\ldots)$",
       "r": "Divide the numerator by the denominator.",
       "m": "A1"
      }
     ],
     "ans": "$0.589$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A customer buys $20$ random bulbs. Find the probability that exactly one is faulty.",
     "sol": [
      {
       "w": "$X \\sim B(20, 0.0475)$, $\\; P(X = 1) = \\dbinom{20}{1}(0.0475)^1(0.9525)^{19}$",
       "r": "Use the probability from part (a) as $p$. Use the formula, or Bpd with $x = 1$.",
       "m": "M1"
      },
      {
       "w": "$= 0.377$ $(0.376841\\ldots)$",
       "r": "Work out the value on the calculator.",
       "m": "A1"
      }
     ],
     "ans": "$0.377$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Find the greatest number of bulbs a customer can buy so that the probability of **no** faulty bulbs is still at least $0.5$.",
     "sol": [
      {
       "w": "$(1 - 0.0475)^n = 0.9525^n \\ge 0.5$",
       "r": "No faulty bulbs means that all $n$ bulbs work.",
       "m": "M1"
      },
      {
       "h": "Method 1: Test values"
      },
      {
       "w": "$0.9525^{14} = 0.506$ and $0.9525^{15} = 0.482$",
       "r": "Use a table of $y = 0.9525^x$ around the boundary.",
       "m": "A1"
      },
      {
       "w": "$n = 14$",
       "r": "This is the last whole number that works.",
       "m": "A1"
      },
      {
       "h": "Method 2: Logarithms"
      },
      {
       "w": "$n \\log 0.9525 \\ge \\log 0.5$, so $n \\le \\dfrac{\\log 0.5}{\\log 0.9525} = 14.2$ $(14.2431\\ldots)$",
       "r": "Take logarithms. Dividing by $\\log 0.9525$, which is negative, reverses the inequality.",
       "m": "A1"
      },
      {
       "w": "$n = 14$",
       "r": "Round down, because $n$ is a whole number that is at most $14.2$.",
       "m": "A1"
      }
     ],
     "ans": "$14$"
    }
   ],
   "marks": 9,
   "pages": [
    7,
    9,
    10
   ],
   "calc": true
  },
  {
   "id": "a3-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "Sorting oranges",
   "stem": "The diameter of an orange is normal with mean $7.4$ cm and standard deviation $0.5$ cm. Oranges with a diameter under $6.6$ cm are \"small\".",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Is the diameter discrete or continuous?",
     "sol": [
      {
       "w": "Continuous",
       "r": "Diameter is measured, and any value in an interval is possible.",
       "m": "A1"
      }
     ],
     "ans": "Continuous"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that an orange is small.",
     "sol": [
      {
       "w": "$X \\sim N(7.4, 0.5^2)$, $\\; P(X < 6.6)$",
       "r": "Write the distribution and the probability.",
       "m": "M1"
      },
      {
       "w": "$= 0.0548$ $(0.0547992\\ldots)$",
       "r": "Use Ncd with lower $-10^{99}$, upper $6.6$, $\\sigma = 0.5$ and $\\mu = 7.4$.",
       "m": "A1"
      },
      {
       "f": "[[normal 7.4 0.5 | -oo 6.6 | in 0.0548 | xl diameter (cm)]]",
       "c": ""
      }
     ],
     "ans": "$0.0548$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The largest $15\\%$ of oranges are \"extra large\". Find the least diameter of an extra large orange.",
     "sol": [
      {
       "w": "$P(X > d) = 0.15$, so $P(X < d) = 0.85$",
       "r": "The largest $15\\%$ is on the right, so find the area on the left.",
       "m": "M1"
      },
      {
       "w": "$d = 7.92$ $(7.91821\\ldots)$ cm",
       "r": "Use InvN with area $0.85$, $\\sigma = 0.5$ and $\\mu = 7.4$.",
       "m": "A1"
      },
      {
       "f": "[[normal 7.4 0.5 | 7.92 oo | in 15% | xl diameter (cm)]]",
       "c": ""
      }
     ],
     "ans": "$7.92$ cm"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "A bag has $12$ random oranges. Find the probability that at least $3$ are extra large.",
     "sol": [
      {
       "w": "$Y \\sim B(12, 0.15)$",
       "r": "Now you count oranges. Each orange is one trial, and \"extra large\" is a success.",
       "m": "M1"
      },
      {
       "w": "$P(Y \\ge 3) = 1 - P(Y \\le 2) = 1 - 0.735818\\ldots$",
       "r": "Use the complement and Bcd.",
       "m": "M1"
      },
      {
       "w": "$= 0.264$ $(0.264181\\ldots)$",
       "r": "Subtract.",
       "m": "A1"
      }
     ],
     "ans": "$0.264$"
    }
   ],
   "marks": 8,
   "pages": [
    8,
    10,
    11,
    12
   ],
   "calc": true
  }
 ]
};
