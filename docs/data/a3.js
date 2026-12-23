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
       "w": "$6! = 720$",
       "r": "This is the number of ways to put $6$ different objects in order."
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
       "w": "$\\dfrac{10 \\cdot 9 \\cdot 8 \\cdot 7 \\cdot 6 \\cdot 5!}{5!}$",
       "r": "Write $10!$ until you reach $5!$."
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
       "w": "$1! = 1 \\cdot 0!$",
       "r": "There is also exactly one way to arrange no objects."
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
       "w": "$(n + 2)(n + 1)$",
       "r": "Peel off factors until both factorials match."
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
         "w": "$\\dfrac{9 \\cdot 8 \\cdot 7!}{7!}$",
         "r": "Stop at the smaller factorial.",
         "m": 1
        },
        {
         "w": "$72$",
         "r": "Cancel and multiply.",
         "m": 1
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
         "w": "$\\dfrac{8 \\cdot 7 \\cdot 6}{3 \\cdot 2 \\cdot 1}$",
         "r": "Cancel $5!$.",
         "m": 1
        },
        {
         "w": "$56$",
         "r": "$336 \\div 6$.",
         "m": 1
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
         "w": "$\\dfrac{(n + 1)\\,n\\,(n - 1)!}{(n - 1)!}$",
         "r": "Peel off two factors.",
         "m": 1
        },
        {
         "w": "$n(n + 1)$",
         "r": "Cancel.",
         "m": 1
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
         "r": "Peel off one factor.",
         "m": 1
        },
        {
         "w": "$8! + 9! = 10 \\cdot 8!$",
         "r": "$1 + 9 = 10$.",
         "m": 1
        },
        {
         "w": "$\\dfrac{10 \\cdot 8 \\cdot 7!}{7!} = 80$",
         "r": "Cancel $7!$.",
         "m": 1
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
         "w": "$n(n - 1) = 72$",
         "r": "Cancel $(n - 2)!$.",
         "m": 1
        },
        {
         "w": "$n^2 - n - 72 = 0$",
         "r": "Write a quadratic.",
         "m": 1
        },
        {
         "w": "$(n - 9)(n + 8) = 0$",
         "r": "Factor.",
         "m": 1
        },
        {
         "w": "$n = 9$",
         "r": "$n$ must be at least $2$.",
         "m": 1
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
         "w": "$(n + 1)n = 20$",
         "r": "Divide by $(n - 1)!$.",
         "m": 1
        },
        {
         "w": "$(n + 5)(n - 4) = 0$",
         "r": "Rearrange and factor.",
         "m": 1
        },
        {
         "w": "$n = 4$",
         "r": "Reject the negative value.",
         "m": 1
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
       "w": "A different order counts as a different result",
       "r": "Ask: \"If I swap two of them, is it a new result?\""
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
       "w": "$6! \\times 2! = 1440$",
       "r": "Arrange the $6$ objects, then the inside of the block."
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
       "w": "$\\dfrac{120}{4} = 30$",
       "r": "Divide by the arrangements of each repeated letter."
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
       "w": "$720 - 240 = 480$",
       "r": "Use the complement."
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
         "w": "$12 \\cdot 11 \\cdot 10$",
         "r": "The order matters, and nobody wins twice.",
         "m": 1
        },
        {
         "w": "$1320$",
         "r": "This is ${}^{12}P_3$.",
         "m": 1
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
         "w": "$26^4$",
         "r": "There are $26$ choices each time.",
         "m": 1
        },
        {
         "w": "$456\\,976$",
         "r": "Evaluate.",
         "m": 1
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
         "r": "Eight different people.",
         "m": 1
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
         "w": "$6! \\cdot 3!$",
         "r": "One block and five students, then the order in the block.",
         "m": 1
        },
        {
         "w": "$4320$",
         "r": "$720 \\cdot 6$.",
         "m": 1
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
         "w": "Arrange the students: $5! = 120$",
         "r": "Place the people with no condition first.",
         "m": 1
        },
        {
         "w": "Choose places for the teachers in the $6$ gaps: $6 \\cdot 5 \\cdot 4 = 120$",
         "r": "At most one teacher goes in each gap.",
         "m": 1
        },
        {
         "w": "$120 \\cdot 120 = 14\\,400$",
         "r": "Multiply.",
         "m": 1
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
         "w": "$\\dfrac{7!}{3!\\,2!}$",
         "r": "Three As and two Ns.",
         "m": 1
        },
        {
         "w": "$420$",
         "r": "$5040 \\div 12$.",
         "m": 1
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
         "w": "The objects are AAA, B, N, N, S",
         "r": "One block and four letters.",
         "m": 1
        },
        {
         "w": "$\\dfrac{5!}{2!} = 60$",
         "r": "The two Ns are identical.",
         "m": 1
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
         "w": "The four consonants are B, N, N, S. The first and last letters are taken from them",
         "r": "The As must fill three of the middle five places.",
         "m": 1
        },
        {
         "w": "Places for the As: $\\dfrac{5!}{3!\\,2!} = 10$",
         "r": "Choose $3$ of the $5$ middle places.",
         "m": 1
        },
        {
         "w": "Consonants in the other four places: $\\dfrac{4!}{2!} = 12$, so $10 \\cdot 12 = 120$",
         "r": "The Ns are identical.",
         "m": 1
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
       "w": "$\\dbinom{5}{3} = \\dfrac{60}{6} = 10$",
       "r": "Divide out the orders."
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
       "w": "$15 \\times 10 = 150$",
       "r": "\"And\" means multiply."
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
       "w": "$\\dbinom{13}{4} - \\dbinom{7}{4} = 715 - 35 = 680$",
       "r": "Use the complement."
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
       "r": "$20 - 6 = 14$."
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
         "w": "$\\dbinom{11}{5}$",
         "r": "The order does not matter.",
         "m": 1
        },
        {
         "w": "$462$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "$\\dbinom{10}{2}$",
         "r": "A handshake is a choice of $2$ people.",
         "m": 1
        },
        {
         "w": "$45$",
         "r": "$\\tfrac{10 \\cdot 9}{2}$.",
         "m": 1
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
         "r": "The other $2$ are divers.",
         "m": 1
        },
        {
         "w": "$56 \\times 6 = 336$",
         "r": "Multiply.",
         "m": 1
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
         "w": "All teams: $\\dbinom{12}{5} = 792$",
         "r": "No condition.",
         "m": 1
        },
        {
         "w": "No divers: $\\dbinom{8}{5} = 56$",
         "r": "All five are swimmers.",
         "m": 1
        },
        {
         "w": "$792 - 56 = 736$",
         "r": "Use the complement.",
         "m": 1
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
         "w": "$\\dfrac{736}{792} = 0.929$",
         "r": "Favorable teams over all teams.",
         "m": 1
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
         "w": "$\\dfrac{n(n - 1)}{2} = 3n + 9$",
         "r": "Write the combination with factors.",
         "m": 1
        },
        {
         "w": "$n^2 - 7n - 18 = 0$",
         "r": "Multiply by $2$ and collect.",
         "m": 1
        },
        {
         "w": "$(n - 9)(n + 2) = 0$",
         "r": "Factor.",
         "m": 1
        },
        {
         "w": "$n = 9$",
         "r": "$n$ must be at least $2$.",
         "m": 1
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
         "w": "The number of odd cards must be even: $0$, $2$ or $4$",
         "r": "There are $5$ odd and $4$ even cards.",
         "m": 1
        },
        {
         "w": "$0$ odd: $\\dbinom{4}{4} = 1$, and $4$ odd: $\\dbinom{5}{4} = 5$",
         "r": "The two end cases.",
         "m": 1
        },
        {
         "w": "$2$ odd: $\\dbinom{5}{2}\\dbinom{4}{2} = 60$",
         "r": "Two odd and two even.",
         "m": 1
        },
        {
         "w": "$1 + 60 + 5 = 66$",
         "r": "Add the separate cases.",
         "m": 1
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
       "w": "$P(\\text{path}) = $ product of its branches",
       "r": "Then add the paths that fit the event."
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
       "w": "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
       "r": "Use a Venn diagram to see why."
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
       "w": "$14$, $8$, $9$, and $40 - 31 = 9$ outside",
       "r": "Work from the center out."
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
       "w": "$P(A \\cap B) = 0$, so $P(A \\cup B) = P(A) + P(B)$",
       "r": "Nothing is counted twice."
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
         "w": "$\\dfrac{11}{50}$",
         "r": "The overlap.",
         "m": 1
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
         "w": "$16 + 11 + 15 = 42$",
         "r": "Everyone inside a circle.",
         "m": 1
        },
        {
         "w": "$\\dfrac{42}{50} = \\dfrac{21}{25}$",
         "r": "Divide by the total.",
         "m": 1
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
         "w": "$\\dfrac{15 + 8}{50} = \\dfrac{23}{50}$",
         "r": "Everyone outside the tea circle.",
         "m": 1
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
         "w": "$\\dfrac59 \\times \\dfrac48$",
         "r": "Multiply along the top path.",
         "m": 1
        },
        {
         "w": "$\\dfrac{5}{18}$",
         "r": "Simplify.",
         "m": 1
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
         "w": "$\\dfrac49 \\times \\dfrac38 = \\dfrac16$",
         "r": "Both gray.",
         "m": 1
        },
        {
         "w": "$\\dfrac{5}{18} + \\dfrac{3}{18}$",
         "r": "Add the two separate paths.",
         "m": 1
        },
        {
         "w": "$\\dfrac49$",
         "r": "Simplify.",
         "m": 1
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
         "w": "$1 - \\dfrac49 = \\dfrac59$",
         "r": "The complement of part (b).",
         "m": 1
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
         "r": "Everyone except those who do neither.",
         "m": 1
        },
        {
         "w": "$0.88 = 0.70 + 0.45 - P(L \\cap S)$",
         "r": "Use the addition rule.",
         "m": 1
        },
        {
         "w": "$P(L \\cap S) = 0.27$, so $27\\%$",
         "r": "Solve.",
         "m": 1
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
         "r": "Remove the overlap from each.",
         "m": 1
        },
        {
         "w": "$0.61$",
         "r": "Or $0.88 - 0.27$.",
         "m": 1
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
         "w": "$P(\\text{does something}) = 0.88$",
         "r": "For one student.",
         "m": 1
        },
        {
         "w": "$0.88^3 = 0.681$",
         "r": "None of the three does neither. The school is large, so the choices are nearly independent.",
         "m": 1
        },
        {
         "w": "$1 - 0.681 = 0.319$",
         "r": "Use the complement.",
         "m": 1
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
       "r": "The part of $B$ that is also in $A$."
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
       "w": "$\\dfrac{24}{52} = \\dfrac{6}{13}$",
       "r": "The condition sets the denominator."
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
       "w": "$P(A \\mid B) = \\dfrac{0.12}{0.4} = 0.3$",
       "r": "Divide by the event after the line."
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
       "w": "$\\dfrac{P(R \\cap C)}{P(C)} \\ne \\dfrac{P(R \\cap C)}{P(R)}$",
       "r": "Same numerator, different totals."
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
         "w": "$\\dfrac{39}{80}$",
         "r": "$9 + 30 = 39$ out of everyone.",
         "m": 1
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
         "r": "Only afternoon customers count.",
         "m": 1
        },
        {
         "w": "$\\dfrac{30}{44} = \\dfrac{15}{22}$",
         "r": "Those with a cold drink.",
         "m": 1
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
         "r": "Only hot drinks count.",
         "m": 1
        },
        {
         "w": "$\\dfrac{27}{41}$",
         "r": "Those from the morning.",
         "m": 1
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
         "r": "Addition rule.",
         "m": 1
        },
        {
         "w": "$0.22$",
         "r": "Solve.",
         "m": 1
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
         "w": "$\\dfrac{0.22}{0.4}$",
         "r": "Divide by $P(B)$.",
         "m": 1
        },
        {
         "w": "$0.55$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "$P(A \\cap B') = 0.55 - 0.22 = 0.33$",
         "r": "The part of $A$ outside $B$.",
         "m": 1
        },
        {
         "w": "$P(B') = 0.6$",
         "r": "The complement.",
         "m": 1
        },
        {
         "w": "$\\dfrac{0.33}{0.6} = 0.55$",
         "r": "Divide.",
         "m": 1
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
         "w": "$1 - \\dfrac{7}{10} \\cdot \\dfrac{6}{9}$",
         "r": "Use the complement: both work.",
         "m": 1
        },
        {
         "w": "$1 - \\dfrac{7}{15} = \\dfrac{8}{15}$",
         "r": "Simplify.",
         "m": 1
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
         "w": "$P(\\text{both dead}) = \\dfrac{3}{10} \\cdot \\dfrac{2}{9} = \\dfrac{1}{15}$",
         "r": "Multiply along the path.",
         "m": 1
        },
        {
         "w": "\"Both dead\" is already inside \"at least one dead\"",
         "r": "So the intersection is $\\tfrac{1}{15}$.",
         "m": 1
        },
        {
         "w": "$\\dfrac{1/15}{8/15} = \\dfrac18$",
         "r": "Divide.",
         "m": 1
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
         "w": "$P(\\text{2nd dead}) = \\dfrac{3}{10} \\cdot \\dfrac29 + \\dfrac{7}{10} \\cdot \\dfrac39 = \\dfrac{27}{90}$",
         "r": "Two paths end in a dead second battery.",
         "m": 1
        },
        {
         "w": "$\\dfrac{6/90}{27/90}$",
         "r": "Both dead over second dead.",
         "m": 1
        },
        {
         "w": "$\\dfrac29$",
         "r": "Simplify.",
         "m": 1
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
       "w": "$P(A \\mid B) = P(A)$",
       "r": "Knowing $B$ does not change the chance of $A$."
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
       "w": "$0 \\ne P(A) \\cdot P(B)$",
       "r": "So the test fails."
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
       "w": "$P(\\text{2nd red} \\mid \\text{1st red}) = \\tfrac{25}{51} \\ne \\tfrac{26}{52}$",
       "r": "The probability changed."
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
       "w": "$0.4 \\times 0.25 = 0.1$",
       "r": "Compare the product with the overlap."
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
         "w": "$0.3 \\times \\dfrac26$",
         "r": "The events are independent.",
         "m": 1
        },
        {
         "w": "$0.1$",
         "r": "Multiply.",
         "m": 1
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
         "w": "$0.3 + \\dfrac13 - 0.1$",
         "r": "Subtract the overlap.",
         "m": 1
        },
        {
         "w": "$0.533$",
         "r": "This is $\\tfrac{8}{15}$.",
         "m": 1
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
         "w": "$\\dfrac{90}{200} = 0.45$",
         "r": "$42 + 48 = 90$.",
         "m": 1
        },
        {
         "w": "$\\dfrac{42}{80} = 0.525$",
         "r": "Only the $80$ people with glasses count.",
         "m": 1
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
         "w": "$0.45 \\ne 0.525$",
         "r": "Independence needs these to be equal.",
         "m": 1
        },
        {
         "w": "Not independent",
         "r": "Wearing glasses changes the probability here.",
         "m": 1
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
         "w": "$80 \\times 0.45$",
         "r": "The same proportion as in the whole group.",
         "m": 1
        },
        {
         "w": "$36$",
         "r": "Multiply.",
         "m": 1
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
         "w": "$P(A \\cap B) = p(p + 0.1)$",
         "r": "Independence.",
         "m": 1
        },
        {
         "w": "$0.64 = p + p + 0.1 - p(p + 0.1)$",
         "r": "Addition rule.",
         "m": 1
        },
        {
         "w": "$0.64 = 1.9p + 0.1 - p^2$, so $p^2 - 1.9p + 0.54 = 0$",
         "r": "Collect terms.",
         "m": 1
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
         "w": "$p = 0.348$ or $p = 1.55$",
         "r": "Use the formula or a graph.",
         "m": 1
        },
        {
         "w": "$p = 0.348$",
         "r": "A probability is at most $1$.",
         "m": 1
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
         "w": "$0.64 - p(p + 0.1) = 0.64 - 0.156$",
         "r": "Remove the overlap from the union.",
         "m": 1
        },
        {
         "w": "$0.484$",
         "r": "Use the unrounded $p$.",
         "m": 1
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
       "w": "$P(C \\mid R) = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
       "r": "The path you want over all paths to the result."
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
       "w": "$\\dfrac{0.020}{0.012 + 0.020} = 0.625$",
       "r": "Then divide the Y path by the total."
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
       "w": "Count both kinds of positive result",
       "r": "True positives and false positives."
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
       "w": "$0.10 \\to 0.45$",
       "r": "New information updates the probability."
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
         "w": "$0.7(0.04) + 0.3(0.10)$",
         "r": "Add the two paths that end in \"late\".",
         "m": 1
        },
        {
         "w": "$0.058$",
         "r": "$0.028 + 0.030$.",
         "m": 1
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
         "w": "$\\dfrac{0.030}{0.058}$",
         "r": "The B path over all late paths.",
         "m": 1
        },
        {
         "w": "$0.517$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "$0.02(0.95) = 0.019$",
         "r": "Has it and tests positive.",
         "m": 1
        },
        {
         "w": "$0.98(0.08) = 0.0784$",
         "r": "Does not have it but tests positive.",
         "m": 1
        },
        {
         "w": "$0.0974$",
         "r": "Add.",
         "m": 1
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
         "w": "$\\dfrac{0.019}{0.0974}$",
         "r": "Use Bayes' formula.",
         "m": 1
        },
        {
         "w": "$0.195$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "Very few people have the condition",
         "r": "Only $2$ in every $100$.",
         "m": 1
        },
        {
         "w": "So the false positives, $0.0784$, outnumber the true positives, $0.019$",
         "r": "Compare the two paths.",
         "m": 1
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
     "stem": "A driver takes route A, B or C with probabilities $0.5$, $0.3$ and $0.2$. The probabilities of being late are $0.1$ for A, $0.2$ for B and $x$ for C. When the driver is late, the probability that they took route C is $\\dfrac{4}{15}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $P(\\text{late})$ in terms of $x$.",
       "sol": [
        {
         "w": "$0.5(0.1) + 0.3(0.2) + 0.2x$",
         "r": "Add the three paths.",
         "m": 1
        },
        {
         "w": "$0.11 + 0.2x$",
         "r": "Simplify.",
         "m": 1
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
         "w": "$\\dfrac{0.2x}{0.11 + 0.2x} = \\dfrac{4}{15}$",
         "r": "Bayes' formula.",
         "m": 1
        },
        {
         "w": "$3x = 0.44 + 0.8x$",
         "r": "Cross multiply.",
         "m": 1
        },
        {
         "w": "$x = 0.2$",
         "r": "$2.2x = 0.44$.",
         "m": 1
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
         "w": "$\\dfrac{0.5(0.9)}{1 - 0.15}$",
         "r": "$P(\\text{late}) = 0.11 + 0.04 = 0.15$.",
         "m": 1
        },
        {
         "w": "$0.529$",
         "r": "$\\tfrac{0.45}{0.85}$.",
         "m": 1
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
       "w": "Measured on a scale with no gaps",
       "r": "Counted values are discrete."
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
       "w": "$P(X < 5) = P(X \\le 5)$",
       "r": "So the equals sign makes no difference for continuous variables."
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
       "w": "$P(X > 2) = P(X \\ge 3)$",
       "r": "Count carefully with discrete variables."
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
       "r": "A rounded value is an interval."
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
         "r": "You count emails.",
         "m": 1
        },
        {
         "w": "Only $0, 1, 2, \\ldots$ are possible",
         "r": "There are gaps between the values.",
         "m": 1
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
         "r": "You measure volume.",
         "m": 1
        },
        {
         "w": "Any value in an interval is possible",
         "r": "There are no gaps.",
         "m": 1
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
         "w": "$0.1 + 0.35 + k + 0.25 = 1$",
         "r": "The probabilities add to $1$.",
         "m": 1
        },
        {
         "w": "$k = 0.3$",
         "r": "Solve.",
         "m": 1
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
         "w": "$P(X \\ge 1) = 0.9$",
         "r": "$1 - 0.1$.",
         "m": 1
        },
        {
         "w": "$P(X > 1) = 0.55$",
         "r": "$0.3 + 0.25$. This does not include $X = 1$.",
         "m": 1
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
         "w": "$0(0.1) + 1(0.35) + 2(0.3) + 3(0.25)$",
         "r": "Multiply each value by its probability.",
         "m": 1
        },
        {
         "w": "$1.7$",
         "r": "Add.",
         "m": 1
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
         "w": "Expected payment: $\\tfrac16(12) + \\tfrac26 w$",
         "r": "Value times probability.",
         "m": 1
        },
        {
         "w": "$2 + \\tfrac{w}{3}$",
         "r": "Simplify.",
         "m": 1
        },
        {
         "w": "Profit: $\\tfrac{w}{3} - 2$",
         "r": "Subtract the $4$ dollar cost.",
         "m": 1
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
         "r": "A fair game has an expected profit of $0$.",
         "m": 1
        },
        {
         "w": "$w = 6$",
         "r": "Solve.",
         "m": 1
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
         "w": "Discrete",
         "r": "Only three results are possible.",
         "m": 1
        },
        {
         "w": "$8$, $2$ and $-4$ dollars",
         "r": "Subtract $4$ from each payment.",
         "m": 1
        }
       ],
       "ans": "Discrete: $8$, $2$, $-4$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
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
       "w": "$X \\sim B(15, p)$",
       "r": "Check the four conditions."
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
       "w": "$56$ different orders",
       "r": "Choose which $3$ trials are successes."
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
       "w": "$15(0.2)^2(0.8)^4 = 0.246$",
       "r": "Include every order."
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
       "w": "$1 - (0.85)^{10} = 0.803$",
       "r": "Use the complement for \"at least one\"."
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
         "r": "Twelve independent trials with a constant probability.",
         "m": 1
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
         "w": "$\\dbinom{12}{10}(0.9)^{10}(0.1)^2$",
         "r": "Use the formula.",
         "m": 1
        },
        {
         "w": "$0.230$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "$(0.9)^{12}$",
         "r": "There is only one order.",
         "m": 1
        },
        {
         "w": "$0.282$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "$\\dbinom73\\left(\\tfrac14\\right)^3\\left(\\tfrac34\\right)^4$",
         "r": "Three successes and four failures.",
         "m": 1
        },
        {
         "w": "$0.173$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "$1 - \\left(\\tfrac34\\right)^7$",
         "r": "Complement of no blues.",
         "m": 1
        },
        {
         "w": "$0.867$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "There must be exactly $2$ blues in the first $6$ spins",
         "r": "Then the $7$th spin is blue.",
         "m": 1
        },
        {
         "w": "$\\dbinom62\\left(\\tfrac14\\right)^2\\left(\\tfrac34\\right)^4 = 0.297$",
         "r": "Binomial with $6$ trials.",
         "m": 1
        },
        {
         "w": "$0.297 \\times \\tfrac14 = 0.0742$",
         "r": "Multiply by the last spin.",
         "m": 1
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
         "w": "$P(X = 2) = 10p^2(1 - p)^3$",
         "r": "$\\dbinom52 = 10$.",
         "m": 1
        },
        {
         "w": "$P(X = 3) = 10p^3(1 - p)^2$",
         "r": "$\\dbinom53 = 10$.",
         "m": 1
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
         "w": "$10p^3(1 - p)^2 = 20p^2(1 - p)^3$",
         "r": "Write the equation.",
         "m": 1
        },
        {
         "w": "$p = 2(1 - p)$",
         "r": "Divide by $10p^2(1 - p)^2$, which is not $0$.",
         "m": 1
        },
        {
         "w": "$p = \\tfrac23$",
         "r": "Solve.",
         "m": 1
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
         "w": "Graph $y = 10p^2(1 - p)^3$ and $y = 0.3$",
         "r": "Use the window $0 \\le p \\le 1$.",
         "m": 1
        },
        {
         "w": "$p = 0.289$",
         "r": "First intersection.",
         "m": 1
        },
        {
         "w": "$p = 0.519$",
         "r": "Second intersection.",
         "m": 1
        }
       ],
       "ans": "$p = 0.289$ or $p = 0.519$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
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
       "w": "$1 - 0.772 = 0.228$",
       "r": "List the values if you are not sure: $8, 9, \\ldots, 20$."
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
       "w": "$E(X) = np = 50(0.08)$",
       "r": "Multiply trials by probability."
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
       "w": "$\\{0, \\ldots, 6\\}$ without $\\{0, 1, 2\\}$",
       "r": "Subtract everything below $3$."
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
       "w": "$E(X) = 2$, but $9$ were found",
       "r": "Compare the result with the model."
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
         "w": "$0.289$",
         "r": "Use the cumulative command.",
         "m": 1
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
         "w": "$1 - P(X \\le 7)$",
         "r": "The complement of \"more than $7$\".",
         "m": 1
        },
        {
         "w": "$0.159$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "$16(0.35) = 5.6$",
         "r": "$np$.",
         "m": 1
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
         "w": "$33(0.88)$",
         "r": "$np$.",
         "m": 1
        },
        {
         "w": "$29.0$",
         "r": "This is $29.04$.",
         "m": 1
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
         "w": "$P(X \\ge 31)$",
         "r": "More than $30$ passengers come.",
         "m": 1
        },
        {
         "w": "$1 - P(X \\le 30)$",
         "r": "Complement.",
         "m": 1
        },
        {
         "w": "$0.225$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "$(1 - 0.225)^5$",
         "r": "The nights are independent.",
         "m": 1
        },
        {
         "w": "$0.279$",
         "r": "Use the unrounded value.",
         "m": 1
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
         "w": "$1 - P(X \\le 7)$",
         "r": "$X \\sim B(10, 0.7)$.",
         "m": 1
        },
        {
         "w": "$0.383$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "$Y \\sim B(6, 0.383)$",
         "r": "Each set is now one trial.",
         "m": 1
        },
        {
         "w": "$\\dbinom62(0.383)^2(0.617)^4$",
         "r": "Use part (a) as the new $p$.",
         "m": 1
        },
        {
         "w": "$0.319$",
         "r": "Evaluate with the unrounded value.",
         "m": 1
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
         "w": "$1 - 0.7^n > 0.99$",
         "r": "Complement of no misses.",
         "m": 1
        },
        {
         "w": "$0.7^n < 0.01$",
         "r": "Rearrange.",
         "m": 1
        },
        {
         "w": "$n = 13$",
         "r": "$0.7^{12} = 0.0138$ and $0.7^{13} = 0.00969$.",
         "m": 1
        }
       ],
       "ans": "$13$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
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
       "w": "Half of the area is on each side of the mean",
       "r": "Always sketch the curve first."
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
       "w": "Same area, less spread, greater height",
       "r": "The height adjusts so that the area stays $1$."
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
       "w": "$\\sigma^2 = 9$, so $\\sigma = 3$",
       "r": "Check the notation before you calculate."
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
       "w": "$\\dfrac{100 - 68}{2} = 16$",
       "r": "Use the symmetry."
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
         "w": "$P(X > 160)$, the shaded area",
         "r": "Lower bound $160$ and a very large upper bound.",
         "m": 1
        },
        {
         "w": "$0.202$",
         "r": "Use the normal cumulative command.",
         "m": 1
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
         "w": "Lower bound $140$, upper bound $155$",
         "r": "Enter the mean $150$ and the standard deviation $12$.",
         "m": 1
        },
        {
         "w": "$0.459$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "$P(X < 498)$",
         "r": "Use a very small lower bound.",
         "m": 1
        },
        {
         "w": "$0.0401$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "$2000 \\times 0.0401$",
         "r": "Expected number.",
         "m": 1
        },
        {
         "w": "About $80$",
         "r": "Round to a whole number.",
         "m": 1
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
         "w": "$P(X > 510) = 0.1056$",
         "r": "All of these are also not rejected.",
         "m": 1
        },
        {
         "w": "$\\dfrac{0.1056}{1 - 0.0401}$",
         "r": "Divide by the probability of the condition.",
         "m": 1
        },
        {
         "w": "$0.110$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "$P(X > 40)$",
         "r": "Area on the right of $40$.",
         "m": 1
        },
        {
         "w": "$0.0548$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "$Y \\sim B(20, 0.0548)$",
         "r": "Each day is one trial.",
         "m": 1
        },
        {
         "w": "$1 - P(Y \\le 1)$",
         "r": "Complement of \"$0$ or $1$\".",
         "m": 1
        },
        {
         "w": "$0.300$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "A cause can last for several days",
         "r": "For example, road work or bad weather.",
         "m": 1
        },
        {
         "w": "Then being late on one day makes the next day more likely",
         "r": "This breaks the independence condition.",
         "m": 1
        }
       ],
       "ans": "For example, road work can cause delays on several days in a row"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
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
       "w": "$1 - 0.1 = 0.9$",
       "r": "Sketch the curve and shade the left side."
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
       "w": "Area $\\to$ value",
       "r": "The cumulative command goes from value to area."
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
       "w": "$0.1 + 0.8 = 0.9$",
       "r": "The left tail plus the middle."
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
       "w": "$x = \\mu - 1.5\\sigma$",
       "r": "Rearrange the $z$-score formula."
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
         "w": "Left area $0.75$",
         "r": "The area is already on the left.",
         "m": 1
        },
        {
         "w": "$a = 70.1$",
         "r": "Use the inverse normal command.",
         "m": 1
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
         "w": "Left area $0.95$",
         "r": "$1 - 0.05$.",
         "m": 1
        },
        {
         "w": "$78.8$",
         "r": "Evaluate.",
         "m": 1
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
         "w": "$5\\%$ in each tail",
         "r": "Split the $10\\%$ outside.",
         "m": 1
        },
        {
         "w": "Lower boundary $22.2$ cm",
         "r": "Left area $0.05$.",
         "m": 1
        },
        {
         "w": "Upper boundary $33.8$ cm",
         "r": "Left area $0.95$.",
         "m": 1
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
         "w": "$Q_1 = 25.64$ and $Q_3 = 30.36$",
         "r": "Left areas $0.25$ and $0.75$.",
         "m": 1
        },
        {
         "w": "$4.72$ cm",
         "r": "Subtract.",
         "m": 1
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
         "w": "$z = -0.5244$",
         "r": "Inverse normal with left area $0.3$, mean $0$ and standard deviation $1$.",
         "m": 1
        },
        {
         "w": "$\\dfrac{40 - \\mu}{6} = -0.5244$",
         "r": "Use the $z$-score formula.",
         "m": 1
        },
        {
         "w": "$\\mu = 43.1$",
         "r": "Solve.",
         "m": 1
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
         "w": "$z_1 = -1.2816$ and $z_2 = 0.8416$",
         "r": "Find both $z$-scores.",
         "m": 1
        },
        {
         "w": "$12 = \\mu - 1.2816\\sigma$",
         "r": "First equation.",
         "m": 1
        },
        {
         "w": "$20 = \\mu + 0.8416\\sigma$",
         "r": "Second equation.",
         "m": 1
        },
        {
         "w": "$8 = 2.1232\\sigma$, so $\\sigma = 3.77$",
         "r": "Subtract the equations.",
         "m": 1
        },
        {
         "w": "$\\mu = 16.8$",
         "r": "Substitute the unrounded $\\sigma$.",
         "m": 1
        }
       ],
       "ans": "$\\mu = 16.8$, $\\sigma = 3.77$"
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
     "w": "$0.4(0.6) + 0.6(0.4)$",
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
     "w": "The French circle is inside the history circle",
     "r": "So the overlap is all of French."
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
     "w": "$0.5 + 0.6 - 0.8 = 0.3$",
     "r": "Find the overlap, then test it."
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
     "w": "$2 \\times 720 = 1440$",
     "r": "Fill the restricted places first."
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
     "w": "$\\dfrac{9 \\cdot 8 \\cdot 7}{3!} = 84$",
     "r": "Divide out the orders."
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
     "w": "$\\dfrac{P(B)P(R \\mid B)}{P(R)}$",
     "r": "The total for $R$ is the denominator."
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
     "r": "Use this to find an unknown probability."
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
     "w": "$1 - 0.649 = 0.351$",
     "r": "Write the list of values to check."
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
     "w": "$0.5 - 0.2$",
     "r": "Use the symmetry about $80$."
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
     "w": "$1.2 > 0.8$",
     "r": "$z$-scores let you compare different scales."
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
       "w": "$\\dfrac{n(n - 1)! + (n - 1)!}{(n - 1)!}$",
       "r": "$n! = n(n - 1)!$.",
       "m": 1
      },
      {
       "w": "$n + 1$",
       "r": "Divide each term.",
       "m": 1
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
       "w": "$(n + 2)(n + 1) = 90$",
       "r": "Cancel $n!$.",
       "m": 1
      },
      {
       "w": "$n^2 + 3n - 88 = 0$",
       "r": "Collect terms.",
       "m": 1
      },
      {
       "w": "$n = 8$",
       "r": "$(n - 8)(n + 11) = 0$, and $n$ is not negative.",
       "m": 1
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
       "r": "Fill the restricted place first.",
       "m": 1
      },
      {
       "w": "$3 \\cdot 6 \\cdot 5 \\cdot 4 = 360$",
       "r": "Then the other three places.",
       "m": 1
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
       "w": "Starting with $5$ or $7$: $2 \\cdot 3 \\cdot 5 \\cdot 4 = 120$",
       "r": "All three even digits are free for the last place.",
       "m": 1
      },
      {
       "w": "Starting with $6$: $1 \\cdot 2 \\cdot 5 \\cdot 4 = 40$",
       "r": "Only $2$ and $4$ are left for the last place.",
       "m": 1
      },
      {
       "w": "$120 + 40 = 160$",
       "r": "Add the separate cases.",
       "m": 1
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
       "w": "$\\dbinom93\\dbinom73$",
       "r": "Three of each.",
       "m": 1
      },
      {
       "w": "$84 \\cdot 35 = 2940$",
       "r": "Multiply.",
       "m": 1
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
       "w": "$4$ pop: $\\dbinom94\\dbinom72 = 2646$",
       "r": "First case.",
       "m": 1
      },
      {
       "w": "$5$ pop: $\\dbinom95\\dbinom71 = 882$, and $6$ pop: $\\dbinom96 = 84$",
       "r": "The other two cases.",
       "m": 1
      },
      {
       "w": "$2646 + 882 + 84 = 3612$",
       "r": "Add.",
       "m": 1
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
       "w": "$90 - 17 = 73$ have at least one",
       "r": "Remove those with neither.",
       "m": 1
      },
      {
       "w": "$48 + 39 - 73 = 14$",
       "r": "The overlap was counted twice.",
       "m": 1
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
       "r": "Inside one circle only.",
       "m": 1
      },
      {
       "w": "$\\dfrac{59}{90} \\times \\dfrac{58}{89}$",
       "r": "Without replacement.",
       "m": 1
      },
      {
       "w": "$0.427$",
       "r": "Evaluate.",
       "m": 1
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
       "w": "$0.6(0.35) + 0.4(0.5)$",
       "r": "Add the two paths to $B$.",
       "m": 1
      },
      {
       "w": "$0.41$",
       "r": "$0.21 + 0.20$.",
       "m": 1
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
       "w": "$0.6 + 0.41 - 0.21$",
       "r": "$P(A \\cap B) = 0.21$.",
       "m": 1
      },
      {
       "w": "$0.8$",
       "r": "Evaluate.",
       "m": 1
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
       "w": "$1 - (0.1)(0.15)$",
       "r": "Complement of both failing.",
       "m": 1
      },
      {
       "w": "$0.985$",
       "r": "Evaluate.",
       "m": 1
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
       "w": "$(0.1)(0.85) = 0.085$",
       "r": "The first fails and the second works.",
       "m": 1
      },
      {
       "w": "$\\dfrac{0.085}{0.985}$",
       "r": "Divide by the condition.",
       "m": 1
      },
      {
       "w": "$0.0863$",
       "r": "Evaluate.",
       "m": 1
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
       "w": "$0.35(0.24) + 0.65(0.01)$",
       "r": "Two paths.",
       "m": 1
      },
      {
       "w": "$0.0905$",
       "r": "$0.084 + 0.0065$.",
       "m": 1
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
       "w": "$\\dfrac{0.084}{0.0905}$",
       "r": "Bayes' formula.",
       "m": 1
      },
      {
       "w": "$0.928$",
       "r": "Evaluate.",
       "m": 1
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
       "w": "$a + b = 0.7$",
       "r": "The probabilities add to $1$.",
       "m": 1
      },
      {
       "w": "$0.2 + 2a + 3b + 0.4 = 2.3$",
       "r": "Expected value.",
       "m": 1
      },
      {
       "w": "$2a + 3b = 1.7$, so $b = 0.3$",
       "r": "Subtract twice the first equation.",
       "m": 1
      },
      {
       "w": "$a = 0.4$",
       "r": "Substitute back.",
       "m": 1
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
       "r": "Only four values are possible.",
       "m": 1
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
       "w": "$\\dbinom92(0.22)^2(0.78)^7$",
       "r": "Binomial formula.",
       "m": 1
      },
      {
       "w": "$0.306$",
       "r": "Evaluate.",
       "m": 1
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
       "w": "$(0.22)^2(0.78)^7$",
       "r": "This is one particular order.",
       "m": 1
      },
      {
       "w": "$0.00850$",
       "r": "No combination is needed.",
       "m": 1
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
       "w": "$25(0.06)$",
       "r": "$np$.",
       "m": 1
      },
      {
       "w": "$1.5$",
       "r": "Multiply.",
       "m": 1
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
       "w": "$1 - P(X \\le 3)$",
       "r": "More than $3$.",
       "m": 1
      },
      {
       "w": "$0.0598$",
       "r": "Evaluate.",
       "m": 1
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
       "w": "$P(0.25 < X < 0.35)$",
       "r": "Enter both bounds.",
       "m": 1
      },
      {
       "w": "$0.733$",
       "r": "Evaluate.",
       "m": 1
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
       "w": "$P(X < 0.22) = 0.0668$",
       "r": "Left tail.",
       "m": 1
      },
      {
       "w": "$300 \\times 0.0668 = 20$",
       "r": "Expected number.",
       "m": 1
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
       "w": "$P(X < 15) = 0.03$, so $z = -1.8808$",
       "r": "Use the inverse normal command.",
       "m": 1
      },
      {
       "w": "$\\dfrac{15 - \\mu}{1.6} = -1.8808$",
       "r": "Use the $z$-score formula.",
       "m": 1
      },
      {
       "w": "$\\mu = 18.0$ hours",
       "r": "Solve.",
       "m": 1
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
       "w": "Left area $0.9$",
       "r": "The top $10\\%$.",
       "m": 1
      },
      {
       "w": "$20.1$ hours",
       "r": "Use the unrounded mean.",
       "m": 1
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
       "w": "$150 - 30 = 120$ do at least one",
       "r": "Remove those who do neither.",
       "m": 1
      },
      {
       "w": "Both: $66 + 90 - 120 = 36$",
       "r": "Addition rule.",
       "m": 1
      },
      {
       "w": "$L$ only: $30$, and $M$ only: $54$",
       "r": "Subtract the overlap.",
       "m": 1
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
       "w": "$\\dfrac{36}{66}$",
       "r": "Only library students count.",
       "m": 1
      },
      {
       "w": "$\\dfrac{6}{11} = 0.545$",
       "r": "Simplify.",
       "m": 1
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
       "r": "Everyone counts.",
       "m": 1
      },
      {
       "w": "$0.545 \\ne 0.6$, so they are not independent",
       "r": "Compare with part (b).",
       "m": 1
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
       "w": "$\\dfrac{66}{150} \\cdot \\dfrac{84}{149}$",
       "r": "Library first, then not.",
       "m": 1
      },
      {
       "w": "Multiply by $2$",
       "r": "The other order has the same probability.",
       "m": 1
      },
      {
       "w": "$0.496$",
       "r": "Evaluate.",
       "m": 1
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
       "w": "$12 \\cdot 11 \\cdot 10$",
       "r": "The jobs are different, so order matters.",
       "m": 1
      },
      {
       "w": "$1320$",
       "r": "Multiply.",
       "m": 1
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
       "w": "$\\dbinom72\\dbinom52$",
       "r": "The order does not matter.",
       "m": 1
      },
      {
       "w": "$21 \\cdot 10 = 210$",
       "r": "Multiply.",
       "m": 1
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
       "w": "Teams with Kim: $\\dbinom{11}{3} = 165$",
       "r": "Choose the other three.",
       "m": 1
      },
      {
       "w": "With no boys: $\\dbinom63 = 20$",
       "r": "All three from the other girls.",
       "m": 1
      },
      {
       "w": "$165 - 20 = 145$",
       "r": "Use the complement.",
       "m": 1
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
       "w": "$2$ patterns: G B G B or B G B G",
       "r": "Either type can start.",
       "m": 1
      },
      {
       "w": "$2! \\cdot 2!$ orders in each pattern",
       "r": "Arrange the girls, then the boys.",
       "m": 1
      },
      {
       "w": "$2 \\cdot 4 = 8$",
       "r": "Multiply.",
       "m": 1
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
       "w": "$0.65(0.03) + 0.35(0.08)$",
       "r": "Two paths.",
       "m": 1
      },
      {
       "w": "$0.0475$",
       "r": "$0.0195 + 0.028$.",
       "m": 1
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
       "w": "$\\dfrac{0.028}{0.0475}$",
       "r": "Bayes' formula.",
       "m": 1
      },
      {
       "w": "$0.589$",
       "r": "Evaluate.",
       "m": 1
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
       "w": "$X \\sim B(20, 0.0475)$",
       "r": "Use part (a) as $p$.",
       "m": 1
      },
      {
       "w": "$0.377$",
       "r": "Evaluate.",
       "m": 1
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
       "w": "$0.9525^n \\ge 0.5$",
       "r": "All $n$ bulbs work.",
       "m": 1
      },
      {
       "w": "$0.9525^{14} = 0.506$ and $0.9525^{15} = 0.482$",
       "r": "Use a table or a graph.",
       "m": 1
      },
      {
       "w": "$n = 14$",
       "r": "The last value that works.",
       "m": 1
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
       "r": "It is measured.",
       "m": 1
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
       "w": "$P(X < 6.6)$",
       "r": "Left tail.",
       "m": 1
      },
      {
       "w": "$0.0548$",
       "r": "Evaluate.",
       "m": 1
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
       "w": "Left area $0.85$",
       "r": "$1 - 0.15$.",
       "m": 1
      },
      {
       "w": "$7.92$ cm",
       "r": "Inverse normal.",
       "m": 1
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
       "r": "Each orange is one trial.",
       "m": 1
      },
      {
       "w": "$1 - P(Y \\le 2)$",
       "r": "Complement.",
       "m": 1
      },
      {
       "w": "$0.264$",
       "r": "Evaluate.",
       "m": 1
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
