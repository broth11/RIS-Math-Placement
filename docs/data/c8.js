window.UNITS=window.UNITS||{};
window.UNITS.c8={
 "id": "c8",
 "no": 8,
 "title": "Probability",
 "pages": [
  {
   "n": 1,
   "title": "The counting principle",
   "skills": "8.1",
   "topic": "Counting",
   "uses": [],
   "goal": "Multiply the number of choices at each step to count all the results.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c8-p1-m1",
     "type": "mcq",
     "kind": "Lunch choices",
     "stem": "A menu has $3$ soups and $4$ sandwiches. How many different lunches of one soup and one sandwich are there?",
     "opts": [
      {
       "t": "$12$",
       "fb": "Each soup can go with each of the $4$ sandwiches.",
       "ok": true
      },
      {
       "t": "$16$",
       "fb": "There are $3$ soups, not $4$.",
       "ok": false,
       "y": "Squared the sandwiches."
      },
      {
       "t": "$7$",
       "fb": "Choices for two items multiply.",
       "ok": false,
       "y": "Added the two numbers."
      },
      {
       "t": "$9$",
       "fb": "There are $4$ sandwiches, not $3$.",
       "ok": false,
       "y": "Squared the soups."
      }
     ],
     "sol": [
      {
       "p": "One choice of each, so multiply."
      },
      {
       "f": "[[geo auto 250 130 | name 0.8,0.5 A | name 2.4,0.5 B | name 4,0.5 C | name 5.6,0.5 D | name -1.4,-0.5 soup 1 | plain 0,-1 1.6,-1 1.6,0 0,0 | plain 1.6,-1 3.2,-1 3.2,0 1.6,0 | plain 3.2,-1 4.8,-1 4.8,0 3.2,0 | plain 4.8,-1 6.4,-1 6.4,0 4.8,0 | name -1.4,-1.5 soup 2 | plain 0,-2 1.6,-2 1.6,-1 0,-1 | plain 1.6,-2 3.2,-2 3.2,-1 1.6,-1 | plain 3.2,-2 4.8,-2 4.8,-1 3.2,-1 | plain 4.8,-2 6.4,-2 6.4,-1 4.8,-1 | name -1.4,-2.5 soup 3 | plain 0,-3 1.6,-3 1.6,-2 0,-2 | plain 1.6,-3 3.2,-3 3.2,-2 1.6,-2 | plain 3.2,-3 4.8,-3 4.8,-2 3.2,-2 | plain 4.8,-3 6.4,-3 6.4,-2 4.8,-2]]",
       "c": "Each box is one lunch: a soup with a sandwich A, B, C or D."
      },
      {
       "w": "$3 \\times 4 = 12$",
       "r": "Multiply the two numbers of choices.",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$3$ then $4$"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "A table with $3$ rows and $4$ columns has $12$ cells."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p1-m2",
     "type": "mcq",
     "kind": "Coins and a cube",
     "stem": "Two coins are flipped and a number cube is rolled. How many outcomes are there?",
     "opts": [
      {
       "t": "$10$",
       "fb": "The choices multiply.",
       "ok": false,
       "y": "Added $2 + 2 + 6$."
      },
      {
       "t": "$36$",
       "fb": "A coin has only two sides.",
       "ok": false,
       "y": "Treated each coin like a cube."
      },
      {
       "t": "$12$",
       "fb": "There are two coins.",
       "ok": false,
       "y": "Counted one coin."
      },
      {
       "t": "$24$",
       "fb": "$2 \\times 2 \\times 6 = 24$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Count each object's results and multiply."
      },
      {
       "f": "[[geo auto 260 140 | name 0.7,0.5 1 | name 2.1,0.5 2 | name 3.5,0.5 3 | name 4.9,0.5 4 | name 6.3,0.5 5 | name 7.7,0.5 6 | name -0.7,-0.5 HH | plain 0,-1 1.4,-1 1.4,0 0,0 | plain 1.4,-1 2.8,-1 2.8,0 1.4,0 | plain 2.8,-1 4.2,-1 4.2,0 2.8,0 | plain 4.2,-1 5.6,-1 5.6,0 4.2,0 | plain 5.6,-1 7,-1 7,0 5.6,0 | plain 7,-1 8.4,-1 8.4,0 7,0 | name -0.7,-1.5 HT | plain 0,-2 1.4,-2 1.4,-1 0,-1 | plain 1.4,-2 2.8,-2 2.8,-1 1.4,-1 | plain 2.8,-2 4.2,-2 4.2,-1 2.8,-1 | plain 4.2,-2 5.6,-2 5.6,-1 4.2,-1 | plain 5.6,-2 7,-2 7,-1 5.6,-1 | plain 7,-2 8.4,-2 8.4,-1 7,-1 | name -0.7,-2.5 TH | plain 0,-3 1.4,-3 1.4,-2 0,-2 | plain 1.4,-3 2.8,-3 2.8,-2 1.4,-2 | plain 2.8,-3 4.2,-3 4.2,-2 2.8,-2 | plain 4.2,-3 5.6,-3 5.6,-2 4.2,-2 | plain 5.6,-3 7,-3 7,-2 5.6,-2 | plain 7,-3 8.4,-3 8.4,-2 7,-2 | name -0.7,-3.5 TT | plain 0,-4 1.4,-4 1.4,-3 0,-3 | plain 1.4,-4 2.8,-4 2.8,-3 1.4,-3 | plain 2.8,-4 4.2,-4 4.2,-3 2.8,-3 | plain 4.2,-4 5.6,-4 5.6,-3 4.2,-3 | plain 5.6,-4 7,-4 7,-3 5.6,-3 | plain 7,-4 8.4,-4 8.4,-3 7,-3]]",
       "c": "Two coins give four rows. The number cube gives six columns."
      },
      {
       "w": "$2 \\times 2 \\times 6 = 24$",
       "r": "Multiply the three counts.",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$2$, $2$, $6$"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "Four coin results, each with six rolls."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A code has $4$ digits from $0$ to $9$, and digits may repeat. How many codes are there?",
     "opts": [
      {
       "t": "$5040$",
       "fb": "This is the number of codes without a repeated digit.",
       "ok": false,
       "y": "Used ${}_{10}P_{4}$ although digits may repeat."
      },
      {
       "t": "$6561$",
       "fb": "There are ten digits, since $0$ counts too.",
       "ok": false,
       "y": "Used $9$ choices for each place."
      },
      {
       "t": "$40$",
       "fb": "The choices must be multiplied.",
       "ok": false,
       "y": "Used $10 \\times 4$."
      },
      {
       "t": "$10\\,000$",
       "fb": "$10$ choices in each place.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Go through the places. Ask how many choices each one has."
      },
      {
       "w": "$10 \\times 10 \\times 10 \\times 10 = 10\\,000$",
       "r": "A used digit can be used again.",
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
       "k": "The codes are $0000$ to $9999$, which are $10\\,000$ numbers."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A code",
     "stem": "A code is one letter from A to E followed by one digit from $0$ to $9$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many codes are possible?",
       "sol": [
        {
         "p": "Multiply the number of letters by the number of digits."
        },
        {
         "w": "$5 \\times 10$",
         "r": "Five letters and ten digits.",
         "m": "M1"
        },
        {
         "w": "$50$ codes",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           "$5$ then $10$"
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "k": "Ten codes start with each letter."
        }
       ],
       "ans": "$50$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How many of the codes end in $7$?",
       "sol": [
        {
         "p": "The digit is fixed and the letter is free."
        },
        {
         "f": "[[geo auto 310 150 | name 0.55,0.5 0 | name 1.65,0.5 1 | name 2.75,0.5 2 | name 3.85,0.5 3 | name 4.95,0.5 4 | name 6.05,0.5 5 | name 7.15,0.5 6 | name 8.25,0.5 7 | name 9.35,0.5 8 | name 10.45,0.5 9 | name -0.7,-0.5 A | plain 0,-1 1.1,-1 1.1,0 0,0 | plain 1.1,-1 2.2,-1 2.2,0 1.1,0 | plain 2.2,-1 3.3,-1 3.3,0 2.2,0 | plain 3.3,-1 4.4,-1 4.4,0 3.3,0 | plain 4.4,-1 5.5,-1 5.5,0 4.4,0 | plain 5.5,-1 6.6,-1 6.6,0 5.5,0 | plain 6.6,-1 7.7,-1 7.7,0 6.6,0 | part 7.7,-1 8.8,-1 8.8,0 7.7,0 | plain 8.8,-1 9.9,-1 9.9,0 8.8,0 | plain 9.9,-1 11,-1 11,0 9.9,0 | name -0.7,-1.5 B | plain 0,-2 1.1,-2 1.1,-1 0,-1 | plain 1.1,-2 2.2,-2 2.2,-1 1.1,-1 | plain 2.2,-2 3.3,-2 3.3,-1 2.2,-1 | plain 3.3,-2 4.4,-2 4.4,-1 3.3,-1 | plain 4.4,-2 5.5,-2 5.5,-1 4.4,-1 | plain 5.5,-2 6.6,-2 6.6,-1 5.5,-1 | plain 6.6,-2 7.7,-2 7.7,-1 6.6,-1 | part 7.7,-2 8.8,-2 8.8,-1 7.7,-1 | plain 8.8,-2 9.9,-2 9.9,-1 8.8,-1 | plain 9.9,-2 11,-2 11,-1 9.9,-1 | name -0.7,-2.5 C | plain 0,-3 1.1,-3 1.1,-2 0,-2 | plain 1.1,-3 2.2,-3 2.2,-2 1.1,-2 | plain 2.2,-3 3.3,-3 3.3,-2 2.2,-2 | plain 3.3,-3 4.4,-3 4.4,-2 3.3,-2 | plain 4.4,-3 5.5,-3 5.5,-2 4.4,-2 | plain 5.5,-3 6.6,-3 6.6,-2 5.5,-2 | plain 6.6,-3 7.7,-3 7.7,-2 6.6,-2 | part 7.7,-3 8.8,-3 8.8,-2 7.7,-2 | plain 8.8,-3 9.9,-3 9.9,-2 8.8,-2 | plain 9.9,-3 11,-3 11,-2 9.9,-2 | name -0.7,-3.5 D | plain 0,-4 1.1,-4 1.1,-3 0,-3 | plain 1.1,-4 2.2,-4 2.2,-3 1.1,-3 | plain 2.2,-4 3.3,-4 3.3,-3 2.2,-3 | plain 3.3,-4 4.4,-4 4.4,-3 3.3,-3 | plain 4.4,-4 5.5,-4 5.5,-3 4.4,-3 | plain 5.5,-4 6.6,-4 6.6,-3 5.5,-3 | plain 6.6,-4 7.7,-4 7.7,-3 6.6,-3 | part 7.7,-4 8.8,-4 8.8,-3 7.7,-3 | plain 8.8,-4 9.9,-4 9.9,-3 8.8,-3 | plain 9.9,-4 11,-4 11,-3 9.9,-3 | name -0.7,-4.5 E | plain 0,-5 1.1,-5 1.1,-4 0,-4 | plain 1.1,-5 2.2,-5 2.2,-4 1.1,-4 | plain 2.2,-5 3.3,-5 3.3,-4 2.2,-4 | plain 3.3,-5 4.4,-5 4.4,-4 3.3,-4 | plain 4.4,-5 5.5,-5 5.5,-4 4.4,-4 | plain 5.5,-5 6.6,-5 6.6,-4 5.5,-4 | plain 6.6,-5 7.7,-5 7.7,-4 6.6,-4 | part 7.7,-5 8.8,-5 8.8,-4 7.7,-4 | plain 8.8,-5 9.9,-5 9.9,-4 8.8,-4 | plain 9.9,-5 11,-5 11,-4 9.9,-4]]",
         "c": "Each box is one code. The codes that end in $7$ make one column."
        },
        {
         "w": "$5$ codes",
         "r": "One for each letter.",
         "m": "A1"
        },
        {
         "k": "A7, B7, C7, D7 and E7."
        }
       ],
       "ans": "$5$"
      }
     ],
     "marks": 3
    },
    {
     "id": "c8-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Ice cream",
     "stem": "A shop has $5$ flavors and $3$ toppings, served in a cone or a cup.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many orders are possible with one flavor, one topping and one container?",
       "sol": [
        {
         "p": "Each choice is independent of the others, so multiply."
        },
        {
         "w": "$5 \\times 3 \\times 2$",
         "r": "Multiply the counts.",
         "m": "M1"
        },
        {
         "w": "$30$ orders",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           "$5$, $3$, $2$"
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "k": "Each flavor gives $3 \\times 2 = 6$ orders."
        }
       ],
       "ans": "$30$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "One flavor runs out. How many fewer orders are possible?",
       "sol": [
        {
         "p": "Count again with $4$ flavors and subtract."
        },
        {
         "w": "$4 \\times 3 \\times 2 = 24$",
         "r": "Count the new total.",
         "m": "M1"
        },
        {
         "w": "$6$ fewer",
         "r": "Subtract from $30$.",
         "m": "A1"
        },
        {
         "k": "Losing one flavor removes its $6$ orders."
        }
       ],
       "ans": "$6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c8-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Choosing a uniform",
     "stem": "A school uniform shop sells $4$ shirts, $3$ skirts, $2$ pairs of trousers and $2$ jackets.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "An outfit is one shirt, one jacket, and either a skirt or a pair of trousers. How many outfits are possible?",
       "sol": [
        {
         "p": "A student wears a skirt or trousers, not both. Count the choices for that part first."
        },
        {
         "w": "$3 + 2 = 5$",
         "r": "A skirt or a pair of trousers.",
         "m": "M1",
         "rules": [
          [
           "Addition principle",
           "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
           "$3$ ways or $2$ ways"
          ]
         ],
         "y": "Separate cases share nothing, so no result is counted twice."
        },
        {
         "w": "$4 \\times 5 \\times 2 = 40$",
         "r": "Shirts, then the lower part, then jackets.",
         "m": "A1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           "$4$, $5$ and $2$ ways"
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "k": "With a skirt there are $4 \\times 3 \\times 2 = 24$ outfits, and with trousers $4 \\times 2 \\times 2 = 16$. Together that is $40$."
        }
       ],
       "ans": "$40$ outfits"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A student may also choose to wear no jacket. How many outfits are possible now?",
       "sol": [
        {
         "p": "\"No jacket\" is one more choice at the jacket step."
        },
        {
         "w": "$2 + 1 = 3$",
         "r": "Two jackets, or none.",
         "m": "M1"
        },
        {
         "w": "$4 \\times 5 \\times 3 = 60$",
         "r": "Multiply again with $3$ choices in the last step.",
         "m": "A1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           "$4$, $5$ and $3$ ways"
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "k": "There are $4 \\times 5 = 20$ outfits with no jacket, and $40 + 20 = 60$."
        }
       ],
       "ans": "$60$ outfits"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The shop adds more shirts. Now there are $90$ outfits, still with the choice of no jacket. How many shirts are there?",
       "sol": [
        {
         "p": "Only the number of shirts has changed. The other steps still give $5 \\times 3$ choices."
        },
        {
         "w": "$\\text{shirts} \\times 15 = 90$",
         "r": "Multiply the other two steps: $5 \\times 3 = 15$.",
         "m": "M1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           "$15$ outfits for each shirt"
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "w": "$\\dfrac{90}{15} = 6$ shirts",
         "r": "Divide by $15$.",
         "m": "A1"
        },
        {
         "k": "$6$ shirts, $5$ lower parts and $3$ jacket choices give $6 \\times 5 \\times 3 = 90$ outfits."
        }
       ],
       "ans": "$6$ shirts"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Permutations",
   "skills": "8.2",
   "topic": "Counting",
   "uses": [
    1
   ],
   "goal": "Count arrangements, where a change of order gives a new result.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c8-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "When do you count with permutations?",
     "opts": [
      {
       "t": "When all things are chosen, but never when only some are",
       "fb": "You can arrange just some of them.",
       "ok": false,
       "y": "Used only the special case $n!$."
      },
      {
       "t": "When different things are chosen and their order does not matter",
       "fb": "This is a combination.",
       "ok": false,
       "y": "Mixed up the two ideas."
      },
      {
       "t": "When the same thing can be chosen again",
       "fb": "Then every place has the same number of choices.",
       "ok": false,
       "y": "Did not see that a permutation uses each thing once."
      },
      {
       "t": "When different things are chosen and their order matters",
       "fb": "For example first, second and third place.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Ask what happens if two of the chosen things change places."
      },
      {
       "w": "A new order is a new result",
       "r": "Then the order matters.",
       "rules": [
        [
         "Order matters or not",
         "arrangements, codes, ranks: permutations; groups, teams, hands: combinations",
         ""
        ]
       ],
       "y": "Ask if a swap of two members gives a new result."
      },
      {
       "k": "$2$ of the letters A, B, C in order: AB, BA, AC, CA, BC, CB, which are ${}_{3}P_{2} = 6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p2-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "$12$ runners are in a race. In how many ways can gold, silver and bronze be given? How do you begin?",
     "opts": [
      {
       "t": "$12$ choices for each medal",
       "fb": "One runner cannot get two medals.",
       "ok": false,
       "y": "Let the choices repeat."
      },
      {
       "t": "$12!$",
       "fb": "Only three places are filled.",
       "ok": false,
       "y": "Arranged all the runners."
      },
      {
       "t": "$12$ choices for gold, then $11$ for silver",
       "fb": "The winner of gold cannot win silver too.",
       "ok": true
      },
      {
       "t": "$3$ choices for each runner",
       "fb": "Most runners get no medal.",
       "ok": false,
       "y": "Mixed up places and people."
      }
     ],
     "sol": [
      {
       "p": "Fill the places one at a time and count what is left."
      },
      {
       "w": "$12 \\times 11 \\times 10 = 1320$",
       "r": "One runner fewer for each medal.",
       "rules": [
        [
         "Permutations formula",
         "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
         "$n = 12$, $r = 3$"
        ]
       ],
       "y": "There is one choice fewer for each new place."
      },
      {
       "k": "$\\dfrac{12!}{9!}$ gives the same, since all factors from $9$ down cancel."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p2-m3",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "What is the value of ${}_{7}P_{3}$?",
     "opts": [
      {
       "t": "$840$",
       "fb": "Only three factors are needed.",
       "ok": false,
       "y": "Used $7 \\times 6 \\times 5 \\times 4$."
      },
      {
       "t": "$35$",
       "fb": "Dividing by $3!$ counts groups, not arrangements.",
       "ok": false,
       "y": "Found ${}_{7}C_{3}$."
      },
      {
       "t": "$343$",
       "fb": "The choices go down by one each time.",
       "ok": false,
       "y": "Used $7 \\times 7 \\times 7$."
      },
      {
       "t": "$210$",
       "fb": "$7 \\times 6 \\times 5$, three factors.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "${}_{7}P_{3}$ counts the ways to put $3$ of $7$ things in order. There is one choice fewer each time."
      },
      {
       "w": "$7 \\times 6 \\times 5 = 210$",
       "r": "Start at $7$ and write $3$ factors.",
       "rules": [
        [
         "Permutations formula",
         "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
         "$n = 7$, $r = 3$"
        ]
       ],
       "y": "There is one choice fewer for each new place."
      },
      {
       "k": "With factorials, $\\dfrac{7!}{4!} = \\dfrac{5040}{24} = 210$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Menu and row",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "A lunch menu has $4$ soups, $6$ main dishes and $3$ desserts. How many different lunches with one of each are there?",
       "sol": [
        {
         "p": "Three choices, one after another."
        },
        {
         "w": "$4 \\times 6 \\times 3 = 72$",
         "r": "Multiply the numbers of choices.",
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
         "k": "With one soup there are $6 \\times 3 = 18$ lunches, and four soups give $4 \\times 18$."
        }
       ],
       "ans": "$72$ lunches"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In how many orders can $7$ books stand on a shelf?",
       "sol": [
        {
         "p": "All the books are used, and the order matters."
        },
        {
         "w": "$7! = 7 \\times 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1$",
         "r": "One book fewer for each place.",
         "m": "M1",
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
         "w": "$= 5040$",
         "r": "Multiply, or use $x!$ on the calculator.",
         "m": "A1"
        },
        {
         "k": "Six books have $720$ orders. The seventh can go into $7$ places in each of them."
        }
       ],
       "ans": "$5040$ orders"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Only $3$ of the $7$ books fit on the shelf. How many orders are possible now?",
       "sol": [
        {
         "p": "Fill three places from seven books."
        },
        {
         "w": "${}_{7}P_{3} = 7 \\times 6 \\times 5$",
         "r": "Stop after three factors.",
         "m": "M1",
         "rules": [
          [
           "Permutations formula",
           "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
           "$n = 7$, $r = 3$"
          ]
         ],
         "y": "There is one choice fewer for each new place."
        },
        {
         "w": "$= 210$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "The $4$ books that are left out have $4! = 24$ orders, so divide the $5040$ orders from (b) by $24$."
        }
       ],
       "ans": "$210$ orders"
      }
     ],
     "marks": 5
    },
    {
     "id": "c8-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Club leaders",
     "stem": "A club with $15$ members chooses a president, a secretary and a treasurer. No one can have two jobs.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "In how many ways can this be done?",
       "sol": [
        {
         "p": "The three jobs are different, so the order of the choice matters."
        },
        {
         "w": "${}_{15}P_{3} = 15 \\times 14 \\times 13$",
         "r": "Choose the president, the secretary, then the treasurer.",
         "m": "M1",
         "rules": [
          [
           "Permutations formula",
           "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
           "$n = 15$, $r = 3$"
          ]
         ],
         "y": "There is one choice fewer for each new place."
        },
        {
         "w": "$= 2730$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "If two people swap jobs, the result is new. So orders must be counted."
        }
       ],
       "ans": "$2730$ ways"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Dao must be one of the three. In how many ways can the jobs be given?",
       "sol": [
        {
         "p": "First give Dao a job, then fill the other two."
        },
        {
         "w": "$3 \\times (14 \\times 13)$",
         "r": "Dao has $3$ possible jobs.",
         "m": "M1",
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
         "w": "$= 546$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "Without Dao there are ${}_{14}P_{3} = 2184$ ways, and $2184 + 546 = 2730$."
        }
       ],
       "ans": "$546$ ways"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The jobs are given at random. Find the probability that Dao gets one.",
       "sol": [
        {
         "p": "Divide the ways with Dao by all ways."
        },
        {
         "w": "$\\dfrac{546}{2730}$",
         "r": "Use parts (a) and (b).",
         "m": "M1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "w": "$= 0.2$",
         "r": "Divide the top by the bottom.",
         "m": "A1"
        },
        {
         "k": "$3$ of the $15$ members get a job, and $\\dfrac{3}{15} = 0.2$."
        }
       ],
       "ans": "$0.2$"
      }
     ],
     "marks": 6
    },
    {
     "id": "c8-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A stage order",
     "stem": "Five singers, Ann, Bo, Chai, Dew and Earn, sing one after another.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many orders are possible?",
       "sol": [
        {
         "p": "All five are arranged, so the choices go down from $5$ to $1$."
        },
        {
         "w": "$5 \\times 4 \\times 3 \\times 2 \\times 1$",
         "r": "One singer fewer for each next place.",
         "m": "M1",
         "rules": [
          [
           "Factorial",
           "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
           "$n = 5$"
          ]
         ],
         "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
        },
        {
         "w": "$= 120$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "Each of the $5$ singers can be first, with $24$ orders for the rest: $5 \\times 24 = 120$."
        }
       ],
       "ans": "$120$ orders"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In how many orders does Ann sing first?",
       "sol": [
        {
         "p": "One place is fixed. Arrange only the other four singers."
        },
        {
         "w": "$1 \\times 4 \\times 3 \\times 2 \\times 1$",
         "r": "Ann takes the first place.",
         "m": "M1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           "one choice for the first place"
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "w": "$= 24$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "Each singer is first equally often, and $\\dfrac{120}{5} = 24$."
        }
       ],
       "ans": "$24$ orders"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "In how many orders do Bo and Chai sing first and last, in either order?",
       "sol": [
        {
         "p": "Fill the two special places first, and then the three places in the middle."
        },
        {
         "w": "$2$ ways to place Bo and Chai",
         "r": "Bo first and Chai last, or the other way round.",
         "m": "M1"
        },
        {
         "w": "$3 \\times 2 \\times 1 = 6$ ways for the middle",
         "r": "Arrange Ann, Dew and Earn.",
         "m": "M1",
         "rules": [
          [
           "Factorial",
           "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
           "$n = 3$"
          ]
         ],
         "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
        },
        {
         "w": "$2 \\times 6 = 12$",
         "r": "Every choice for the ends goes with every choice for the middle.",
         "m": "A1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           "$2$ ways, then $6$ ways"
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "k": "The ends can be filled in $5 \\times 4 = 20$ ways, all equally common, and $2$ of them are right: $\\dfrac{2}{20} \\times 120 = 12$."
        }
       ],
       "ans": "$12$ orders"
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
   "skills": "8.3",
   "topic": "Counting",
   "uses": [
    2
   ],
   "goal": "Count groups, where the order does not matter.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c8-p3-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$10$ people meet, and each one shakes hands with every other person once. How many handshakes are there?",
     "opts": [
      {
       "t": "$45$",
       "fb": "Each pair shakes hands once.",
       "ok": true
      },
      {
       "t": "$20$",
       "fb": "There are far more pairs than this.",
       "ok": false,
       "y": "Used $10 \\times 2$."
      },
      {
       "t": "$90$",
       "fb": "Each handshake is counted twice.",
       "ok": false,
       "y": "Used ${}_{10}P_{2}$, as if the order mattered."
      },
      {
       "t": "$100$",
       "fb": "Nobody shakes their own hand.",
       "ok": false,
       "y": "Used $10 \\times 10$."
      }
     ],
     "sol": [
      {
       "p": "A handshake is a group of two people. \"A with B\" and \"B with A\" are the same."
      },
      {
       "w": "${}_{10}C_{2} = \\dfrac{10 \\times 9}{2} = 45$",
       "r": "Divide by $2!$ orders.",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$n = 10$, $r = 2$"
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "k": "The first person shakes $9$ hands, the next $8$ new ones, and so on: $9 + 8 + \\cdots + 1 = 45$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A teacher chooses $4$ of $20$ students to help at an event. All helpers do the same work. What do you decide first?",
     "opts": [
      {
       "t": "The order matters, so use ${}_{20}P_{4}$",
       "fb": "All helpers do the same work.",
       "ok": false,
       "y": "Did not check if a swap changes the result."
      },
      {
       "t": "Every student can be chosen again, so use $20^4$",
       "fb": "One student helps only once.",
       "ok": false,
       "y": "Let the choices repeat."
      },
      {
       "t": "The order does not matter, so use ${}_{20}C_{4}$",
       "fb": "A group of helpers has no first or last.",
       "ok": true
      },
      {
       "t": "All students are arranged, so use $20!$",
       "fb": "Only $4$ of them are chosen.",
       "ok": false,
       "y": "Used the number of orders of the class."
      }
     ],
     "sol": [
      {
       "p": "Swap two helpers. If nothing changes, the order does not matter."
      },
      {
       "w": "${}_{20}C_{4} = 4845$",
       "r": "Count the groups.",
       "rules": [
        [
         "Order matters or not",
         "arrangements, codes, ranks: permutations; groups, teams, hands: combinations",
         ""
        ]
       ],
       "y": "Ask if a swap of two members gives a new result."
      },
      {
       "k": "As a permutation it would be $4845 \\times 4! = 116\\,280$, each group $24$ times."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p3-m3",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "What is the value of ${}_{8}C_{3}$?",
     "opts": [
      {
       "t": "$56$",
       "fb": "$\\dfrac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1}$.",
       "ok": true
      },
      {
       "t": "$336$",
       "fb": "This counts every order of the same group.",
       "ok": false,
       "y": "Found ${}_{8}P_{3}$ and did not divide by $3!$."
      },
      {
       "t": "$112$",
       "fb": "Divide by $3 \\times 2 \\times 1 = 6$, not by $3$.",
       "ok": false,
       "y": "Divided by $3$ in place of $3!$."
      },
      {
       "t": "$24$",
       "fb": "The choices are $8$, $7$ and $6$, not $8$ and $3$.",
       "ok": false,
       "y": "Multiplied $8 \\times 3$."
      }
     ],
     "sol": [
      {
       "p": "A combination counts groups. Count the arrangements first, then divide by the number of orders of one group."
      },
      {
       "w": "${}_{8}P_{3} = 8 \\times 7 \\times 6 = 336$",
       "r": "Three places in order.",
       "rules": [
        [
         "Permutations formula",
         "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
         "$n = 8$, $r = 3$"
        ]
       ],
       "y": "There is one choice fewer for each new place."
      },
      {
       "w": "$\\dfrac{336}{3 \\times 2 \\times 1} = 56$",
       "r": "Each group of $3$ has $6$ orders.",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$n = 8$, $r = 3$"
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "k": "Choosing $3$ to take is the same as choosing $5$ to leave, and ${}_{8}C_{5} = 56$ too."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Choosing toppings",
     "stem": "A pizza shop has $9$ toppings.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many pizzas with $3$ different toppings are possible?",
       "sol": [
        {
         "p": "The order in which toppings go on the pizza does not matter."
        },
        {
         "w": "${}_{9}C_{3} = \\dfrac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1}$",
         "r": "Divide the arrangements by $3!$.",
         "m": "M1",
         "rules": [
          [
           "Combinations formula",
           "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 9$, $r = 3$"
          ]
         ],
         "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
        },
        {
         "w": "$= 84$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Each topping is on $28$ pizzas, and $\\dfrac{9 \\times 28}{3}$ is $84$ again."
        }
       ],
       "ans": "$84$ pizzas"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many of them have mushrooms, one of the $9$ toppings?",
       "sol": [
        {
         "p": "The mushrooms are fixed, so only two toppings are left to choose."
        },
        {
         "w": "${}_{8}C_{2} = \\dfrac{8 \\times 7}{2}$",
         "r": "Choose $2$ of the other $8$.",
         "m": "M1",
         "rules": [
          [
           "Combinations formula",
           "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 8$, $r = 2$"
          ]
         ],
         "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
        },
        {
         "w": "$= 28$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Each pizza uses $3$ of $9$ toppings, so a third of them has mushrooms, and $\\dfrac{84}{3} = 28$."
        }
       ],
       "ans": "$28$ pizzas"
      }
     ],
     "marks": 4
    },
    {
     "id": "c8-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Order or no order?",
     "stem": "A music teacher has $11$ songs.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many ways are there to choose $4$ songs for students to listen to at home, in any order?",
       "sol": [
        {
         "p": "A list to listen to in any order is a group."
        },
        {
         "w": "${}_{11}C_{4} = \\dfrac{11 \\times 10 \\times 9 \\times 8}{4 \\times 3 \\times 2 \\times 1}$",
         "r": "Count combinations, since the order does not matter.",
         "m": "M1",
         "rules": [
          [
           "Combinations formula",
           "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 11$, $r = 4$"
          ]
         ],
         "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
        },
        {
         "w": "$= 330$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Each group of $4$ songs leaves out $7$, and ${}_{11}C_{7}$ is $330$ too."
        }
       ],
       "ans": "$330$ ways"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many ways are there to choose $4$ songs and play them in a concert, one after another?",
       "sol": [
        {
         "p": "A concert has a first and a last song."
        },
        {
         "w": "${}_{11}P_{4}$",
         "r": "The order matters now.",
         "m": "M1",
         "rules": [
          [
           "Permutations formula",
           "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
           "$n = 11$, $r = 4$"
          ]
         ],
         "y": "There is one choice fewer for each new place."
        },
        {
         "w": "$= 7920$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Each group from (a) can be played in $4! = 24$ orders, and $330 \\times 24 = 7920$."
        }
       ],
       "ans": "$7920$ ways"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Two of the $11$ songs are by the same composer. How many groups of $4$ do not have both of them?",
       "sol": [
        {
         "p": "Count the groups with both, and take them away."
        },
        {
         "w": "With both: ${}_{9}C_{2} = 36$",
         "r": "Choose the other two songs from $9$.",
         "m": "M1"
        },
        {
         "w": "$330 - 36 = 294$",
         "r": "Subtract from all the groups.",
         "m": "A1",
         "rules": [
          [
           "Counting the opposite",
           "wanted $=$ all $-$ unwanted",
           ""
          ]
         ],
         "y": "Every result is either wanted or not wanted, never both."
        },
        {
         "k": "With none: ${}_{9}C_{4} = 126$. With exactly one: $2 \\times {}_{9}C_{3} = 168$. Together $294$."
        }
       ],
       "ans": "$294$ groups"
      }
     ],
     "marks": 6
    },
    {
     "id": "c8-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Choosing from two shelves",
     "stem": "A library shelf has $6$ novels and $5$ comics. Pim borrows $4$ books.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many groups of $4$ books are possible?",
       "sol": [
        {
         "p": "The order in which the books are taken does not matter. There are $11$ books in total."
        },
        {
         "w": "${}_{11}C_{4} = \\dfrac{11 \\times 10 \\times 9 \\times 8}{4 \\times 3 \\times 2 \\times 1}$",
         "r": "Choose $4$ from $11$.",
         "m": "M1",
         "rules": [
          [
           "Combinations formula",
           "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 11$, $r = 4$"
          ]
         ],
         "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
        },
        {
         "w": "$= 330$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "The arrangements are $7920$, with $24$ orders for each group, and $\\dfrac{7920}{24} = 330$."
        }
       ],
       "ans": "$330$ groups"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "How many of these groups have $2$ novels and $2$ comics?",
       "sol": [
        {
         "p": "Choose the novels, then choose the comics. Both choices are made, so multiply."
        },
        {
         "w": "${}_{6}C_{2} = 15$",
         "r": "Two of the six novels.",
         "m": "M1",
         "rules": [
          [
           "Combinations formula",
           "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 6$, $r = 2$"
          ]
         ],
         "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
        },
        {
         "w": "${}_{5}C_{2} = 10$",
         "r": "Two of the five comics.",
         "m": "M1",
         "rules": [
          [
           "Combinations formula",
           "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 5$, $r = 2$"
          ]
         ],
         "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
        },
        {
         "w": "$15 \\times 10 = 150$",
         "r": "Every pair of novels goes with every pair of comics.",
         "m": "A1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           "$15$ ways, then $10$ ways"
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "k": "With $4$, $3$, $1$ or $0$ novels there are $15 + 100 + 60 + 5 = 180$ groups, and $150 + 180 = 330$, the count from (a)."
        }
       ],
       "ans": "$150$ groups"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Sample spaces and probability",
   "skills": "8.4, 8.5, 8.6",
   "topic": "Probability",
   "uses": [],
   "goal": "List the equally likely outcomes, and write a probability as a fraction, a decimal or a percent.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c8-p4-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Two fair coins are tossed. What is the probability of one head and one tail?",
     "opts": [
      {
       "t": "$\\dfrac14$",
       "fb": "Both orders count.",
       "ok": false,
       "y": "Counted HT but not TH."
      },
      {
       "t": "$1$",
       "fb": "Both coins can show the same side.",
       "ok": false,
       "y": "Expected the coins to differ."
      },
      {
       "t": "$\\dfrac12$",
       "fb": "Two of the four outcomes, HT and TH.",
       "ok": true
      },
      {
       "t": "$\\dfrac13$",
       "fb": "The three results are not equally likely.",
       "ok": false,
       "y": "Used \"two heads\", \"two tails\" and \"one of each\" as equally likely."
      }
     ],
     "sol": [
      {
       "p": "Write the result of each coin, first and second, so that all outcomes are equally likely."
      },
      {
       "w": "HH, HT, TH, TT",
       "r": "List the sample space."
      },
      {
       "w": "$\\dfrac24 = \\dfrac12$",
       "r": "Count the outcomes with one head.",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "The other outcomes, HH and TT, have the other half."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A coin is tossed and a fair die is rolled. How many outcomes are in the sample space?",
     "opts": [
      {
       "t": "$12$",
       "fb": "Each of the $2$ sides of the coin goes with each of the $6$ numbers.",
       "ok": true
      },
      {
       "t": "$36$",
       "fb": "That is for two dice.",
       "ok": false,
       "y": "Used the sample space of two dice."
      },
      {
       "t": "$6$",
       "fb": "This counts the die only.",
       "ok": false,
       "y": "Left out the coin."
      },
      {
       "t": "$8$",
       "fb": "Multiply the numbers of choices; do not add them.",
       "ok": false,
       "y": "Added $2$ and $6$."
      }
     ],
     "sol": [
      {
       "p": "Make a list in an order: first all outcomes with heads, then all with tails."
      },
      {
       "w": "heads with $1, 2, 3, 4, 5, 6$ and tails with $1, 2, 3, 4, 5, 6$",
       "r": "Two rows with six outcomes each.",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$2 \\times 6 = 12$"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "The list has two rows of six, which is $12$ outcomes."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p4-m3",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A box has $40$ raffle tickets, and $14$ of them win a prize. One ticket is taken at random. What is the probability that it wins, as a percent?",
     "opts": [
      {
       "t": "$35\\%$",
       "fb": "$\\dfrac{14}{40} = 0.35$.",
       "ok": true
      },
      {
       "t": "$14\\%$",
       "fb": "This would be right for $100$ tickets.",
       "ok": false,
       "y": "Read the count as a percent."
      },
      {
       "t": "$54\\%$",
       "fb": "Compare the winning tickets with all the tickets, not with the losing ones.",
       "ok": false,
       "y": "Used $\\dfrac{14}{26}$."
      },
      {
       "t": "$65\\%$",
       "fb": "This is the probability of no prize.",
       "ok": false,
       "y": "Found the opposite event."
      }
     ],
     "sol": [
      {
       "p": "Divide the winning tickets by all the tickets, then change the decimal to a percent."
      },
      {
       "w": "$\\dfrac{14}{40} = 0.35$",
       "r": "$14$ of the $40$ outcomes win.",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         "$14$ of $40$"
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "w": "$0.35 = 35\\%$",
       "r": "Multiply by $100$.",
       "rules": [
        [
         "Percent as a decimal",
         "$p\\% = \\dfrac{p}{100}$",
         "$p = 35$"
        ]
       ],
       "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
      },
      {
       "k": "$10\\%$ of $40$ is $4$ tickets, so $35\\%$ is $4 + 4 + 4 + 2 = 14$ tickets."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Tickets in a box",
     "stem": "A box has $25$ tickets with the numbers $1$ to $25$. One ticket is drawn.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that the number is a multiple of $4$.",
       "sol": [
        {
         "p": "List the multiples of $4$ up to $25$ and divide by all tickets."
        },
        {
         "w": "$4, 8, 12, 16, 20, 24$: $6$ tickets",
         "r": "List the outcomes that count.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{6}{25} = 0.24$",
         "r": "Divide by $25$.",
         "m": "A1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "k": "Every fourth number is a multiple of $4$, so a value close to $0.25$ is right."
        }
       ],
       "ans": "$0.24$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the probability that it is not a multiple of $4$.",
       "sol": [
        {
         "p": "This is the opposite of the event in part (a)."
        },
        {
         "w": "$1 - 0.24 = 0.76$",
         "r": "Subtract from $1$.",
         "m": "A1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           ""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "k": "$19$ tickets are left, and $\\dfrac{19}{25} = 0.76$."
        }
       ],
       "ans": "$0.76$"
      }
     ],
     "marks": 3
    },
    {
     "id": "c8-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two spinners",
     "stem": "Spinner 1 has the equal parts $1$, $2$, $3$. Spinner 2 has the equal parts $1$, $2$, $3$, $4$. Both are spun and the two numbers are added.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show all the sums in a table.",
       "sol": [
        {
         "p": "Use one row for each number of Spinner 1 and one column for each number of Spinner 2."
        },
        {
         "w": "$3 \\times 4 = 12$ outcomes, all equally likely",
         "r": "Count the cells first.",
         "m": "M1"
        },
        {
         "f": "| $+$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$\n| $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| $2$ ¦ $3$ ¦ $4$ ¦ $5$ ¦ $6$\n| $3$ ¦ $4$ ¦ $5$ ¦ $6$ ¦ $7$",
         "c": ""
        },
        {
         "w": "The sums go from $2$ to $7$",
         "r": "Fill in the cells.",
         "m": "A1"
        },
        {
         "k": "Each step to the right or down makes the sum $1$ greater."
        }
       ],
       "ans": "A table with $12$ sums from $2$ to $7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that the sum is $5$.",
       "sol": [
        {
         "p": "Count the cells with $5$ among the $12$."
        },
        {
         "w": "$3$ cells: $1 + 4$, $2 + 3$, $3 + 2$",
         "r": "Count the outcomes.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{3}{12} = 0.25$",
         "r": "Divide the top by the bottom.",
         "m": "A1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "k": "The three cells lie on a diagonal of the table."
        }
       ],
       "ans": "$0.25$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that the sum is at least $3$.",
       "sol": [
        {
         "p": "Only one outcome is left out, so use the opposite event."
        },
        {
         "w": "$1 - P(\\text{sum is } 2) = 1 - \\dfrac{1}{12}$",
         "r": "Only $1 + 1$ gives $2$.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           ""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$= \\dfrac{11}{12}$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "k": "Counting directly gives $11$ of the $12$ cells."
        }
       ],
       "ans": "$\\dfrac{11}{12}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "c8-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Adding counters",
     "stem": "A bag has $4$ white counters and some black ones. The probability of white is $\\dfrac14$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many black counters are there?",
       "sol": [
        {
         "p": "The white counters are one quarter of all."
        },
        {
         "f": "[[geo auto 270 80 | part 0,0 2.2,0 2.2,1.2 0,1.2 | name 1.1,0.6 4 | poly 2.2,0 4.4,0 4.4,1.2 2.2,1.2 | name 3.3,0.6 4 | poly 4.4,0 6.6,0 6.6,1.2 4.4,1.2 | name 5.5,0.6 4 | poly 6.6,0 8.8,0 8.8,1.2 6.6,1.2 | name 7.7,0.6 4]]",
         "c": "White is one quarter of the bag. All four quarters are the same size."
        },
        {
         "w": "$4 \\times 4 = 16$ counters in all",
         "r": "Four is a quarter of the total.",
         "m": "M1"
        },
        {
         "w": "$12$ black",
         "r": "Take away the white ones.",
         "m": "A1",
         "rules": [
          [
           "Probability",
           "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
           "white is $\\dfrac14$"
          ]
         ],
         "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
        },
        {
         "k": "A quarter of sixteen counters is the four white ones."
        }
       ],
       "ans": "$12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Four more white counters are added. What is the new probability of white?",
       "sol": [
        {
         "p": "Both the white count and the total change."
        },
        {
         "w": "$8$ white out of $20$",
         "r": "Update the counts.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac25$",
         "r": "Simplify eight twentieths.",
         "m": "A1",
         "rules": [
          [
           "Probability",
           "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
           "$8$ of $20$"
          ]
         ],
         "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
        },
        {
         "k": "The chance rose from a quarter."
        }
       ],
       "ans": "$\\dfrac25$"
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
   "title": "Experimental probability and expected number",
   "skills": "N7",
   "topic": "Probability",
   "uses": [
    4
   ],
   "goal": "Estimate a probability from results, and use it to predict how many times something happens.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c8-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The probability of rain on a day in October is $0.4$ in a town. What does this mean?",
     "opts": [
      {
       "t": "It rains on exactly $4$ of the next $10$ October days.",
       "fb": "Short runs can differ.",
       "ok": false,
       "y": "Took the long run for a promise about $10$ days."
      },
      {
       "t": "It will not rain tomorrow, because $0.4$ is less than $0.5$.",
       "fb": "Rain is still possible.",
       "ok": false,
       "y": "Turned a probability into a yes or no."
      },
      {
       "t": "It rains for $40\\%$ of each day.",
       "fb": "The event is \"rain on a day\".",
       "ok": false,
       "y": "Read the probability as a part of the day."
      },
      {
       "t": "Over many, many October days, about $40\\%$ have rain.",
       "fb": "Probability speaks about the long run.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Think of a very large number of October days and not of one day."
      },
      {
       "w": "Proportion of days with rain: close to $0.4$",
       "r": "Say what settles down in the long run.",
       "rules": [
        [
         "Long-run proportion",
         "a probability is the proportion of times an event happens over many, many trials",
         ""
        ]
       ],
       "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
      },
      {
       "k": "In $1000$ such days you would expect about $400$ days with rain, but hardly ever exactly $400$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A fair coin has landed on heads $6$ times in a row. What is the probability of tails on the next toss?",
     "opts": [
      {
       "t": "Less than $0.5$, because heads is on a streak",
       "fb": "The streak has no effect on the next toss.",
       "ok": false,
       "y": "Thought that a streak continues."
      },
      {
       "t": "$0$, because this coin always lands on heads",
       "fb": "The question says that the coin is fair.",
       "ok": false,
       "y": "Ignored that the coin is fair."
      },
      {
       "t": "$0.5$",
       "fb": "The coin has no memory.",
       "ok": true
      },
      {
       "t": "More than $0.5$, because tails is due",
       "fb": "Earlier results do not change the coin.",
       "ok": false,
       "y": "Expected the coin to balance the results soon."
      }
     ],
     "sol": [
      {
       "p": "Ask what could tell the coin about its earlier results."
      },
      {
       "w": "Each toss is independent of the ones before",
       "r": "The probability stays the same.",
       "rules": [
        [
         "Law of large numbers",
         "with more and more trials, the proportion gets closer to the probability",
         ""
        ]
       ],
       "y": "Early streaks are not paid back. They only count for less and less among many trials."
      },
      {
       "k": "In the long run the $6$ extra heads do not disappear. After $10\\,000$ tosses they are just a tiny part."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to estimate the probability that a paper cup lands on its side when it is dropped. What do you do?",
     "opts": [
      {
       "t": "Drop it many times and count how often it lands on its side",
       "fb": "The proportion in many trials is a good estimate.",
       "ok": true
      },
      {
       "t": "Ask people what they think",
       "fb": "Opinions are not results.",
       "ok": false,
       "y": "Asked for guesses in place of data."
      },
      {
       "t": "Use $\\dfrac13$, because it can land on its side, its top or its bottom",
       "fb": "The three results are not equally likely.",
       "ok": false,
       "y": "Took three outcomes as equally likely."
      },
      {
       "t": "Drop it once",
       "fb": "One trial gives only yes or no.",
       "ok": false,
       "y": "Used a single trial."
      }
     ],
     "sol": [
      {
       "p": "The shape of a cup gives no equally likely outcomes, so counting outcomes does not work. Use data."
      },
      {
       "w": "$\\dfrac{\\text{times on its side}}{\\text{all drops}}$",
       "r": "Find the proportion in many drops.",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "k": "For a fair die, both methods work: count the $6$ faces, or roll many times."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p5-m4",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A website shows an advertisement $20\\,000$ times. People click on it $340$ times. About how many clicks do you expect in the next $50\\,000$ times?",
     "opts": [
      {
       "t": "$340$",
       "fb": "The number of clicks grows with the number of times.",
       "ok": false,
       "y": "Kept the count and not the proportion."
      },
      {
       "t": "$8500$",
       "fb": "Check the decimal places of $0.017$.",
       "ok": false,
       "y": "Used $0.17$ as the probability."
      },
      {
       "t": "$30\\,340$",
       "fb": "The extra times are not all clicks.",
       "ok": false,
       "y": "Added the difference of the two totals."
      },
      {
       "t": "$850$",
       "fb": "The estimated probability is $0.017$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Estimate the probability first, then use it for the new number of trials."
      },
      {
       "w": "$\\dfrac{340}{20\\,000} = 0.017$",
       "r": "Find the proportion of clicks.",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "w": "$0.017 \\times 50\\,000 = 850$",
       "r": "Multiply by the new number."
      },
      {
       "k": "$50\\,000$ is $2.5$ times $20\\,000$, and $2.5 \\times 340 = 850$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Basket of balls",
     "stem": "A machine throws a ball at a basket. It scores in $184$ of $250$ throws.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Estimate the probability that it scores.",
       "sol": [
        {
         "p": "Use the proportion in the $250$ throws."
        },
        {
         "w": "$\\dfrac{184}{250} = 0.736$",
         "r": "Divide the scores by the throws.",
         "m": "A1",
         "rules": [
          [
           "Estimate from trials",
           "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
           ""
          ]
         ],
         "y": "The proportion in many trials is close to the long-run proportion."
        },
        {
         "k": "It misses $66$ times, and $\\dfrac{66}{250} = 0.264$."
        }
       ],
       "ans": "$0.736$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Interpret this value in context.",
       "sol": [
        {
         "p": "Say what happens in the long run, and what the number is a proportion of."
        },
        {
         "w": "Over many, many throws",
         "r": "Say that it is about the long run.",
         "m": "A1"
        },
        {
         "w": "The machine scores in about $73.6\\%$ of them",
         "r": "Give the proportion in context.",
         "m": "A1",
         "rules": [
          [
           "Long-run proportion",
           "a probability is the proportion of times an event happens over many, many trials",
           ""
          ]
         ],
         "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
        },
        {
         "k": "The sentence does not say anything certain about the next single throw."
        }
       ],
       "ans": "Over many, many throws, the machine scores about $73.6\\%$ of the time"
      }
     ],
     "marks": 3
    },
    {
     "id": "c8-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two students, one coin",
     "stem": "Pim tosses a coin $20$ times and gets $13$ heads. Oat tosses the same coin $2000$ times and gets $1012$ heads.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the proportion of heads for each of them.",
       "sol": [
        {
         "p": "Divide the heads by the number of tosses."
        },
        {
         "w": "Pim: $\\dfrac{13}{20} = 0.65$",
         "r": "Use Pim's results.",
         "m": "A1",
         "rules": [
          [
           "Estimate from trials",
           "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
           ""
          ]
         ],
         "y": "The proportion in many trials is close to the long-run proportion."
        },
        {
         "w": "Oat: $\\dfrac{1012}{2000} = 0.506$",
         "r": "Use Oat's results.",
         "m": "A1"
        },
        {
         "k": "Half of the tosses would be $10$ and $1000$ heads."
        }
       ],
       "ans": "$0.65$ and $0.506$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Pim says that the coin is not fair. Use Oat's result to reply.",
       "sol": [
        {
         "p": "Compare how many tosses are behind each proportion."
        },
        {
         "w": "Oat's proportion is close to $0.5$ and comes from many more tosses",
         "r": "Compare the evidence.",
         "m": "R1"
        },
        {
         "w": "With only $20$ tosses, a proportion such as $0.65$ can happen by chance with a fair coin",
         "r": "Explain Pim's result.",
         "m": "R1",
         "rules": [
          [
           "Law of large numbers",
           "with more and more trials, the proportion gets closer to the probability",
           ""
          ]
         ],
         "y": "Early streaks are not paid back. They only count for less and less among many trials."
        },
        {
         "k": "$13$ heads are only $3$ more than the $10$ that you expect."
        }
       ],
       "ans": "Many tosses give about $0.5$; $20$ tosses can easily give $0.65$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Oat has $12$ heads more than $1000$. Pim has $3$ more than $10$. Why is Oat's result still closer to a fair coin?",
       "sol": [
        {
         "p": "Compare differences with the number of tosses."
        },
        {
         "w": "$\\dfrac{12}{2000} = 0.006$ and $\\dfrac{3}{20} = 0.15$",
         "r": "Change the differences to proportions.",
         "m": "A1"
        },
        {
         "w": "The proportion counts, not the number of extra heads",
         "r": "Say what gets closer to $0.5$.",
         "m": "R1",
         "rules": [
          [
           "Law of large numbers",
           "with more and more trials, the proportion gets closer to the probability",
           ""
          ]
         ],
         "y": "Early streaks are not paid back. They only count for less and less among many trials."
        },
        {
         "k": "These are the distances from $0.5$: $0.506 - 0.5$ and $0.65 - 0.5$."
        }
       ],
       "ans": "As proportions, the differences are $0.006$ and $0.15$"
      }
     ],
     "marks": 6
    },
    {
     "id": "c8-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "What the law does not say",
     "stem": "A spinner has a probability of $0.25$ for red. After $80$ spins, red has come $28$ times.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the proportion of red so far, and the number of reds that you expect in $80$ spins.",
       "sol": [
        {
         "p": "Compare the real count with the count that the probability gives."
        },
        {
         "w": "$\\dfrac{28}{80} = 0.35$",
         "r": "Find the proportion.",
         "m": "A1",
         "rules": [
          [
           "Estimate from trials",
           "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
           ""
          ]
         ],
         "y": "The proportion in many trials is close to the long-run proportion."
        },
        {
         "w": "$0.25 \\times 80 = 20$",
         "r": "Find the expected number.",
         "m": "A1"
        },
        {
         "k": "There are $8$ reds more than expected."
        }
       ],
       "ans": "$0.35$; $20$ reds expected"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The spinner is spun $920$ more times, and red comes $230$ times, exactly as expected. Find the new proportion of red for all $1000$ spins. What happened to the $8$ extra reds?",
       "sol": [
        {
         "p": "Add up all the reds and all the spins."
        },
        {
         "w": "$\\dfrac{28 + 230}{1000} = 0.258$",
         "r": "Find the proportion for all spins.",
         "m": "A1",
         "rules": [
          [
           "Estimate from trials",
           "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
           ""
          ]
         ],
         "y": "The proportion in many trials is close to the long-run proportion."
        },
        {
         "w": "The $8$ extra reds are still there: $258$ and not $250$",
         "r": "Compare the counts.",
         "m": "A1"
        },
        {
         "w": "Among $1000$ spins they change the proportion by only $0.008$",
         "r": "Compare the proportions.",
         "m": "R1",
         "rules": [
          [
           "Law of large numbers",
           "with more and more trials, the proportion gets closer to the probability",
           ""
          ]
         ],
         "y": "Early streaks are not paid back. They only count for less and less among many trials."
        },
        {
         "k": "$\\dfrac{8}{80} = 0.1$ at first, and $\\dfrac{8}{1000} = 0.008$ now."
        }
       ],
       "ans": "$0.258$; the extra reds stay but matter less and less"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A player says, \"Red came too often, so now I bet against red.\" Is this a good idea?",
       "sol": [
        {
         "p": "Ask what the first $80$ spins do to the next spin."
        },
        {
         "w": "No, the probability of red is still $0.25$ on each spin",
         "r": "State the probability.",
         "m": "A1"
        },
        {
         "w": "The proportion gets closer to $0.25$ because of many new spins, not because red comes less often",
         "r": "Explain.",
         "m": "R1",
         "rules": [
          [
           "Law of large numbers",
           "with more and more trials, the proportion gets closer to the probability",
           ""
          ]
         ],
         "y": "Early streaks are not paid back. They only count for less and less among many trials."
        },
        {
         "k": "In part (b), red came at its usual rate of $\\dfrac{230}{920} = 0.25$, and the proportion still fell."
        }
       ],
       "ans": "No, the spins do not make up for earlier results"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "The addition rule",
   "skills": "8.8, 8.9",
   "topic": "Probability",
   "uses": [
    4
   ],
   "goal": "Find the probability of \"A or B\", and take away the overlap when both can happen.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c8-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two events are mutually exclusive. What does this mean?",
     "opts": [
      {
       "t": "One of them must happen.",
       "fb": "There can be other outcomes.",
       "ok": false,
       "y": "Mixed it up with events that cover everything."
      },
      {
       "t": "One does not affect the other.",
       "fb": "This describes independent events.",
       "ok": false,
       "y": "Mixed it up with independence."
      },
      {
       "t": "They cannot happen at the same time.",
       "fb": "They have no outcome in common.",
       "ok": true
      },
      {
       "t": "They have the same probability.",
       "fb": "Their probabilities can differ.",
       "ok": false,
       "y": "Read \"exclusive\" as \"equal\"."
      }
     ],
     "sol": [
      {
       "p": "\"Exclusive\" means that one excludes the other."
      },
      {
       "w": "If one happens, the other cannot",
       "r": "Say it in plain words.",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "k": "On one roll of a die, \"$2$\" and \"odd\" are mutually exclusive, and \"$4$\" belongs to neither."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p6-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why does the general addition rule subtract $P(A \\text{ and } B)$?",
     "opts": [
      {
       "t": "The overlap does not belong to \"$A$ or $B$\".",
       "fb": "It does belong; it must be counted once.",
       "ok": false,
       "y": "Read \"or\" as \"one but not both\"."
      },
      {
       "t": "The overlap is always $0$.",
       "fb": "Then nothing would need to be subtracted.",
       "ok": false,
       "y": "Mixed it up with mutually exclusive events."
      },
      {
       "t": "The overlap is counted twice when $P(A)$ and $P(B)$ are added.",
       "fb": "Once in each circle.",
       "ok": true
      },
      {
       "t": "The answer must be smaller than $P(A)$.",
       "fb": "$P(A \\text{ or } B)$ is never smaller than $P(A)$.",
       "ok": false,
       "y": "Mixed up \"or\" and \"and\"."
      }
     ],
     "sol": [
      {
       "p": "Shade the first circle, then the second. Look at the part that is shaded two times."
      },
      {
       "w": "$P(A) + P(B)$ counts the middle part two times",
       "r": "The overlap is part of both circles.",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         ""
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "f": "[[venn $A$ $B$ | once | twice | once | none]]",
       "c": "Each word says how often a region is counted in the sum."
      },
      {
       "k": "With $10$ people in each circle and $4$ in both, there are $16$ different people, not $20$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p6-m3",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The table shows $80$ films in a list.\n\n| ¦ Long ¦ Short ¦ Total\n| Comedy ¦ $9$ ¦ $23$ ¦ $32$\n| Drama ¦ $27$ ¦ $21$ ¦ $48$\n| Total ¦ $36$ ¦ $44$ ¦ $80$\n\nOne film is chosen at random. What is the probability that it is long or a comedy?",
     "opts": [
      {
       "t": "$0.45$",
       "fb": "These are all the long films.",
       "ok": false,
       "y": "Used only one of the two events."
      },
      {
       "t": "$0.85$",
       "fb": "Nine films are counted twice.",
       "ok": false,
       "y": "Added the two totals without subtracting the overlap."
      },
      {
       "t": "$0.1125$",
       "fb": "These films are long comedies.",
       "ok": false,
       "y": "Found \"and\" in place of \"or\"."
      },
      {
       "t": "$0.7375$",
       "fb": "$59$ of the $80$ films.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "\"Or\" includes long films, comedies and long comedies, each film once."
      },
      {
       "w": "$\\dfrac{36}{80} + \\dfrac{32}{80} - \\dfrac{9}{80} = \\dfrac{59}{80} = 0.7375$",
       "r": "Add the totals and subtract the overlap.",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         ""
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "k": "The only films left out are short dramas, and $1 - \\dfrac{21}{80} = \\dfrac{59}{80}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two languages",
     "stem": "In a group of $50$ travelers, $32$ speak English, $21$ speak Chinese and $11$ speak both.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Draw a Venn diagram.",
       "sol": [
        {
         "p": "Begin with those who speak both languages, and work outward."
        },
        {
         "w": "English only: $32 - 11 = 21$, Chinese only: $21 - 11 = 10$",
         "r": "Remove the overlap from each circle.",
         "m": "M1",
         "rules": [
          [
           "Regions of a Venn diagram",
           "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
           ""
          ]
         ],
         "y": "Each outcome lies in exactly one region."
        },
        {
         "w": "Neither: $50 - (21 + 11 + 10) = 8$",
         "r": "Subtract the three regions from the total.",
         "m": "A1"
        },
        {
         "w": "[[venn English Chinese | 21 | 11 | 10 | 8]]",
         "r": "Write each number into its region.",
         "m": "A1"
        },
        {
         "k": "All four regions together have $50$ travelers, and the English circle has $21 + 11 = 32$."
        }
       ],
       "ans": "Regions $21$, $11$, $10$ and $8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "One traveler is chosen at random. Find the probability that this person speaks at least one of the two languages.",
       "sol": [
        {
         "p": "\"At least one\" means everything inside the circles."
        },
        {
         "w": "$\\dfrac{21 + 11 + 10}{50} = \\dfrac{42}{50}$",
         "r": "Add the three regions.",
         "m": "M1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "w": "$= 0.84$",
         "r": "Divide the top by the bottom.",
         "m": "A1"
        },
        {
         "k": "By the opposite event: $1 - \\dfrac{8}{50} = 0.84$."
        }
       ],
       "ans": "$0.84$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c8-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Streaming services",
     "stem": "In a city, $58\\%$ of the homes have Service A, $37\\%$ have Service B and $22\\%$ have both.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that a home chosen at random has at least one of them.",
       "sol": [
        {
         "p": "The events overlap, so use the general rule."
        },
        {
         "w": "$0.58 + 0.37 - 0.22$",
         "r": "Put the values into the rule.",
         "m": "M1",
         "rules": [
          [
           "General addition rule",
           "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
           "$0.58$, $0.37$ and $0.22$"
          ]
         ],
         "y": "The sum counts the overlap twice, so take it away once."
        },
        {
         "w": "$= 0.73$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "f": "[[venn $A$ $B$ | 0.36 | 0.22 | 0.15 | 0.27]]",
         "c": "The diagram shows the four regions."
        },
        {
         "k": "The three regions inside the circles add to $0.36 + 0.22 + 0.15 = 0.73$."
        }
       ],
       "ans": "$0.73$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that a home has exactly one of the two services.",
       "sol": [
        {
         "p": "\"Exactly one\" leaves out the overlap."
        },
        {
         "w": "$(0.58 - 0.22) + (0.37 - 0.22)$",
         "r": "Add the two outer parts of the circles.",
         "m": "M1",
         "rules": [
          [
           "Regions of a Venn diagram",
           "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
           ""
          ]
         ],
         "y": "Each outcome lies in exactly one region."
        },
        {
         "w": "$= 0.36 + 0.15 = 0.51$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "From part (a): $0.73 - 0.22 = 0.51$."
        }
       ],
       "ans": "$0.51$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Are \"has A\" and \"has B\" mutually exclusive? Explain.",
       "sol": [
        {
         "p": "Look at the overlap."
        },
        {
         "w": "No, because $P(A \\text{ and } B) = 0.22$ is not $0$",
         "r": "Use the given value.",
         "m": "R1",
         "rules": [
          [
           "Addition of exclusive events",
           "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
           ""
          ]
         ],
         "y": "With no overlap, no outcome is counted twice."
        },
        {
         "k": "If they were, the answer to (a) would be $0.95$."
        }
       ],
       "ans": "No, $22\\%$ of the homes have both"
      }
     ],
     "marks": 5
    },
    {
     "id": "c8-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Work back to the overlap",
     "stem": "At a sports day, $60\\%$ of the students run, $45\\%$ swim, and $15\\%$ do neither. One student is chosen at random.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the probability that the student does at least one of the two sports.",
       "sol": [
        {
         "p": "\"At least one\" is the opposite of \"neither\"."
        },
        {
         "w": "$1 - 0.15 = 0.85$",
         "r": "Write $15\\%$ as $0.15$ and subtract.",
         "m": "A1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "$P(\\text{neither}) = 0.15$"
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "k": "$85\\%$ and $15\\%$ make $100\\%$."
        }
       ],
       "ans": "$0.85$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that the student does both.",
       "sol": [
        {
         "p": "You know $P(\\text{run})$, $P(\\text{swim})$ and $P(\\text{run or swim})$. Put them into the rule and solve for the overlap."
        },
        {
         "w": "$0.85 = 0.6 + 0.45 - P(\\text{both})$",
         "r": "Substitute the three known values.",
         "m": "M1",
         "rules": [
          [
           "General addition rule",
           "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
           "$P(A) = 0.6$, $P(B) = 0.45$, $P(A \\text{ or } B) = 0.85$"
          ]
         ],
         "y": "The sum counts the overlap twice, so take it away once."
        },
        {
         "w": "$P(\\text{both}) = 1.05 - 0.85 = 0.2$",
         "r": "Subtract to find the overlap.",
         "m": "A1"
        },
        {
         "k": "Of $100$ students, $40$ only run, $25$ only swim, $20$ do both and $15$ do neither. The sum is $100$."
        }
       ],
       "ans": "$0.2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that the student does exactly one of the two sports.",
       "sol": [
        {
         "p": "Take the students who do both out of the group that does at least one."
        },
        {
         "w": "$0.85 - 0.2$",
         "r": "At least one, but not both.",
         "m": "M1"
        },
        {
         "w": "$= 0.65$",
         "r": "Subtract.",
         "m": "A1",
         "rules": [
          [
           "Addition of exclusive events",
           "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
           "$0.4$ and $0.25$"
          ]
         ],
         "y": "With no overlap, no outcome is counted twice."
        },
        {
         "k": "Only running is $0.4$ and only swimming is $0.25$, and $0.4 + 0.25 = 0.65$."
        }
       ],
       "ans": "$0.65$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Independent events",
   "skills": "8.8, 8.10",
   "topic": "More than one event",
   "uses": [
    4
   ],
   "goal": "Multiply the probabilities when one event does not change the chance of the other.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c8-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which two events are independent?",
     "opts": [
      {
       "t": "A coin shows heads, and a die shows $6$.",
       "fb": "The coin does not change the die.",
       "ok": true
      },
      {
       "t": "A student studies for a test, and the student passes it.",
       "fb": "Studying changes the chance of passing.",
       "ok": false,
       "y": "Did not see that one event changes the other."
      },
      {
       "t": "The first card from a pile is red and stays out, and the second card is red.",
       "fb": "After a red card, fewer red cards are left.",
       "ok": false,
       "y": "Forgot that the pile changes."
      },
      {
       "t": "It rains today, and the football field is wet today.",
       "fb": "Rain makes a wet field more likely.",
       "ok": false,
       "y": "Did not see that one event changes the other."
      }
     ],
     "sol": [
      {
       "p": "Ask this for each pair: does the first event change the chance of the second one?"
      },
      {
       "w": "$P(6) = \\dfrac16$ after heads, and $\\dfrac16$ after tails",
       "r": "The chance stays the same, so the events are independent.",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         "$\\dfrac12 \\times \\dfrac16 = \\dfrac{1}{12}$"
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "k": "There are $2 \\times 6 = 12$ equally likely outcomes, and only one of them is \"heads and $6$\"."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p7-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "$P(\\text{plays chess}) = 0.2$, $P(\\text{wears glasses}) = 0.35$ and $P(\\text{both}) = 0.07$. How do you test if the events are independent?",
     "opts": [
      {
       "t": "Compare $0.2$ with $0.35$",
       "fb": "The two probabilities need not be equal.",
       "ok": false,
       "y": "Read \"independent\" as \"equal\"."
      },
      {
       "t": "Compare $0.2 + 0.35$ with $0.07$",
       "fb": "Adding is for \"or\".",
       "ok": false,
       "y": "Used the wrong operation."
      },
      {
       "t": "Check if $0.07$ is $0$",
       "fb": "This tests for mutually exclusive events.",
       "ok": false,
       "y": "Used the test for another property."
      },
      {
       "t": "Compare $0.2 \\times 0.35$ with $0.07$",
       "fb": "For independent events they are equal.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Independent events have a special product. See if the given joint probability fits."
      },
      {
       "w": "$0.2 \\times 0.35 = 0.07$",
       "r": "The product is equal to $P(\\text{both})$, so the events are independent.",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         ""
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "k": "$\\dfrac{0.07}{0.35} = 0.2$: chess players are as common among people with glasses as among all."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p7-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A bag has $3$ green and $5$ white balls. A ball is taken, put back, and then a second ball is taken. What is the probability that both are green?",
     "opts": [
      {
       "t": "$\\dfrac{3}{8} \\times \\dfrac{3}{5}$",
       "fb": "The denominator is all the balls, not the white ones.",
       "ok": false,
       "y": "Divided by the other color."
      },
      {
       "t": "$\\dfrac38 \\times \\dfrac27$",
       "fb": "This is right only when the first ball stays out.",
       "ok": false,
       "y": "Did not put the ball back."
      },
      {
       "t": "$\\dfrac38 + \\dfrac38$",
       "fb": "Multiply along a path.",
       "ok": false,
       "y": "Added for \"and\"."
      },
      {
       "t": "$\\dfrac38 \\times \\dfrac38$",
       "fb": "The bag is the same for the second ball.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "\"Put back\" means the first ball does not change the second probability."
      },
      {
       "w": "First green: $\\dfrac38$; second green: $\\dfrac38$",
       "r": "Three of eight balls each time.",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         "$P(A) = P(B) = \\dfrac38$"
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "k": "The product is $\\dfrac{9}{64}$, about $0.14$, which is less than $\\dfrac38$, as it must be for two conditions."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two alarms",
     "stem": "Kai sets two alarms. Each one works with probability $0.95$, independently of the other.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that both alarms work.",
       "sol": [
        {
         "p": "\"Both\" means the first and the second. They are independent, so multiply."
        },
        {
         "w": "$0.95 \\times 0.95$",
         "r": "Multiply the two probabilities.",
         "m": "M1",
         "rules": [
          [
           "Multiplication of independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           ""
          ]
         ],
         "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
        },
        {
         "w": "$= 0.9025$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "The value is smaller than $0.95$, because two things must go right."
        }
       ],
       "ans": "$0.9025$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that at least one alarm works.",
       "sol": [
        {
         "p": "The opposite is that both fail."
        },
        {
         "w": "$1 - 0.05 \\times 0.05$",
         "r": "Each alarm fails with probability $0.05$.",
         "m": "M1",
         "rules": [
          [
           "At least one",
           "$P(\\text{at least one}) = 1 - P(\\text{none})$",
           ""
          ]
         ],
         "y": "\"None\" is the only case left out, so it is quicker to find that one case."
        },
        {
         "w": "$= 0.9975$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Both work, or exactly one works: $0.9025 + 2(0.95)(0.05) = 0.9975$."
        }
       ],
       "ans": "$0.9975$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c8-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Three penalty shots",
     "stem": "A handball player scores a penalty shot with probability $0.8$. The shots are independent.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that the player scores three times in a row.",
       "sol": [
        {
         "p": "Three independent scores: multiply three times."
        },
        {
         "w": "$0.8^3$",
         "r": "Multiply the probabilities.",
         "m": "M1",
         "rules": [
          [
           "Multiplication of independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           ""
          ]
         ],
         "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
        },
        {
         "w": "$= 0.512$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Each shot keeps $80\\%$ of the cases: $0.8$, $0.64$, $0.512$."
        }
       ],
       "ans": "$0.512$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability of at least one miss in three shots.",
       "sol": [
        {
         "p": "\"At least one miss\" is the opposite of \"no miss\"."
        },
        {
         "w": "$1 - 0.512$",
         "r": "Use part (a).",
         "m": "M1",
         "rules": [
          [
           "At least one",
           "$P(\\text{at least one}) = 1 - P(\\text{none})$",
           ""
          ]
         ],
         "y": "\"None\" is the only case left out, so it is quicker to find that one case."
        },
        {
         "w": "$= 0.488$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "k": "A miss is not likely in one shot, but almost as likely as not in three."
        }
       ],
       "ans": "$0.488$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The player missed the first two shots. A fan says, \"The third shot will surely go in.\" Is this right? What did you assume?",
       "sol": [
        {
         "p": "Go back to the word \"independent\"."
        },
        {
         "w": "No, the probability is still $0.8$",
         "r": "State the probability.",
         "m": "A1"
        },
        {
         "w": "The shots are independent, so earlier misses do not change it. In real life a player may get nervous",
         "r": "Name the assumption.",
         "m": "R1",
         "rules": [
          [
           "Test for independence",
           "$P(A \\mid B) = P(A)$",
           ""
          ]
         ],
         "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
        },
        {
         "k": "Even at $0.8$, one shot in five misses."
        }
       ],
       "ans": "No, it is $0.8$; the shots are assumed to be independent"
      }
     ],
     "marks": 6
    },
    {
     "id": "c8-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two school buses",
     "stem": "On a school day, Bus 1 is on time with probability $0.9$ and Bus 2 is on time with probability $0.8$. The buses are independent.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that both buses are on time.",
       "sol": [
        {
         "p": "\"Both\" means that one event happens and the other one happens too. The buses are independent, so multiply."
        },
        {
         "w": "$0.9 \\times 0.8$",
         "r": "Bus 1 and Bus 2.",
         "m": "M1",
         "rules": [
          [
           "Multiplication of independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           "$0.9$ and $0.8$"
          ]
         ],
         "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
        },
        {
         "w": "$= 0.72$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "The answer must be smaller than $0.8$, because two things have to go right."
        }
       ],
       "ans": "$0.72$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability that exactly one bus is on time.",
       "sol": [
        {
         "p": "There are two ways: only Bus 1 is on time, or only Bus 2 is on time. Find each one and add."
        },
        {
         "w": "$0.9 \\times 0.2 = 0.18$",
         "r": "Bus 1 on time, Bus 2 late.",
         "m": "M1",
         "rules": [
          [
           "Multiplication of independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           "$P(\\text{Bus 2 late}) = 1 - 0.8$"
          ]
         ],
         "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
        },
        {
         "w": "$0.1 \\times 0.8 = 0.08$",
         "r": "Bus 1 late, Bus 2 on time.",
         "m": "M1",
         "rules": [
          [
           "Multiplication of independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           "$P(\\text{Bus 1 late}) = 1 - 0.9$"
          ]
         ],
         "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
        },
        {
         "w": "$0.18 + 0.08 = 0.26$",
         "r": "The two cases cannot happen together.",
         "m": "A1",
         "rules": [
          [
           "Addition of exclusive events",
           "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
           "$0.18$ and $0.08$"
          ]
         ],
         "y": "With no overlap, no outcome is counted twice."
        },
        {
         "k": "Both late has probability $0.1 \\times 0.2 = 0.02$, and $0.72 + 0.26 + 0.02 = 1$."
        }
       ],
       "ans": "$0.26$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "In one month both buses are on time on $20$ of $25$ days. Is this more or less than the model says?",
       "sol": [
        {
         "p": "Compare the share of the days with the probability from part (a)."
        },
        {
         "w": "$\\dfrac{20}{25} = 0.8$, more than $0.72$",
         "r": "Write the count as a decimal.",
         "m": "A1",
         "rules": [
          [
           "Experimental probability",
           "$\\dfrac{\\text{times it happened}}{\\text{number of trials}}$",
           "$20$ of $25$ days"
          ]
         ],
         "y": "Results from trials estimate the chance, and more trials give a steadier estimate."
        },
        {
         "k": "The model expects $25 \\times 0.72 = 18$ days, and $20$ is $2$ more."
        }
       ],
       "ans": "More: $0.8$ is greater than $0.72$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Tree diagrams",
   "skills": "8.7",
   "topic": "More than one event",
   "uses": [
    7
   ],
   "goal": "Multiply along a path, then add the paths that fit the question.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c8-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In a tree diagram, what kind of probability is written on a second branch?",
     "opts": [
      {
       "t": "The probability of the first event",
       "fb": "This stands on the first branch.",
       "ok": false,
       "y": "Mixed up the two steps."
      },
      {
       "t": "The probability of the whole path",
       "fb": "This stands at the end of the path.",
       "ok": false,
       "y": "Mixed up a branch and a path."
      },
      {
       "t": "The probability of the second event without any condition",
       "fb": "It can differ from branch to branch.",
       "ok": false,
       "y": "Used the same value for all branches."
      },
      {
       "t": "A conditional probability, given the first branch",
       "fb": "It says what happens after the first step.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Follow one path. When you reach the second branch, the first step has already happened."
      },
      {
       "w": "The second branch after $A$ is $P(B \\mid A)$",
       "r": "It already knows that $A$ happened.",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         ""
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "f": "[[tree $A$ 0.7 > $B$ 0.2, not_$B$ 0.8 | not_$A$ 0.3 > $B$ 0.6, not_$B$ 0.4]]",
       "c": "An example. Here $P(B \\mid A) = 0.2$, but $P(B \\mid \\text{not } A) = 0.6$."
      },
      {
       "k": "The branches that start at one point always add to $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p8-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A box has $6$ blue and $4$ red markers. Two markers are taken without putting the first one back. What is the probability that both are blue?",
     "opts": [
      {
       "t": "$\\dfrac{6}{10} \\times \\dfrac{6}{10}$",
       "fb": "This is correct if the first marker goes back.",
       "ok": false,
       "y": "Did not change the second fraction."
      },
      {
       "t": "$\\dfrac{6}{10} + \\dfrac{5}{9}$",
       "fb": "This is more than $1$.",
       "ok": false,
       "y": "Added along the path."
      },
      {
       "t": "$\\dfrac{6}{10} \\times \\dfrac{5}{10}$",
       "fb": "Only $9$ markers are left.",
       "ok": false,
       "y": "Changed the top of the fraction but not the bottom."
      },
      {
       "t": "$\\dfrac{6}{10} \\times \\dfrac{5}{9}$",
       "fb": "One blue marker is gone.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The second marker comes from a box that has changed. Say what is left in it."
      },
      {
       "w": "First blue: $\\dfrac{6}{10}$, then $5$ blue among $9$: $\\dfrac59$",
       "r": "Find both probabilities."
      },
      {
       "w": "$\\dfrac{6}{10} \\times \\dfrac59 = \\dfrac13$",
       "r": "Multiply along the path.",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         ""
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "k": "By counting pairs: $\\dfrac{6 \\times 5}{10 \\times 9} = \\dfrac{30}{90}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p8-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Two cards are taken from a pile without putting the first one back. The tree shows the colors.\n\n[[tree Red 3/10 > Red 2/9, Blue 7/9 | Blue 7/10 > Red 3/9, Blue 6/9]]\n\nWhat is the probability that the cards have the same color?",
     "opts": [
      {
       "t": "$\\dfrac{8}{15}$",
       "fb": "Add the paths red-red and blue-blue.",
       "ok": true
      },
      {
       "t": "$\\dfrac12$",
       "fb": "Same and different colors are not equally likely here.",
       "ok": false,
       "y": "Guessed from two possibilities."
      },
      {
       "t": "$\\dfrac{7}{15}$",
       "fb": "This is for two different colors.",
       "ok": false,
       "y": "Added the wrong paths."
      },
      {
       "t": "$\\dfrac{1}{15}$",
       "fb": "This is only the path red-red.",
       "ok": false,
       "y": "Used one path."
      }
     ],
     "sol": [
      {
       "p": "Two paths give the same color. Multiply along each path, then add."
      },
      {
       "w": "red-red: $\\dfrac{3}{10} \\times \\dfrac29 = \\dfrac{6}{90}$",
       "r": "Multiply along the path.",
       "rules": [
        [
         "Paths of a tree diagram",
         "multiply along a path, add the paths that count",
         "multiply along, then add"
        ]
       ],
       "y": "Along a path all steps happen, and different paths cannot happen together."
      },
      {
       "w": "blue-blue: $\\dfrac{7}{10} \\times \\dfrac69 = \\dfrac{42}{90}$",
       "r": "Do the same for the other path."
      },
      {
       "w": "$\\dfrac{6}{90} + \\dfrac{42}{90} = \\dfrac{48}{90} = \\dfrac{8}{15}$",
       "r": "Add the two paths."
      },
      {
       "k": "The two other paths give $\\dfrac{21}{90} + \\dfrac{21}{90} = \\dfrac{7}{15}$, and $\\dfrac{8}{15} + \\dfrac{7}{15} = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Practice and a concert",
     "stem": "The probability that Mei practices today is $0.8$. If she practices, she plays a piece without a mistake with probability $0.6$. If not, this probability is $0.3$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Draw a tree diagram.",
       "sol": [
        {
         "p": "First step: does she practice? Second step: does she play without a mistake?"
        },
        {
         "w": "No practice: $1 - 0.8 = 0.2$. Mistake: $0.4$ and $0.7$",
         "r": "Each pair of branches adds to $1$.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           ""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "[[tree Practice 0.8 > No_mistake 0.6, Mistake 0.4 | No_practice 0.2 > No_mistake 0.3, Mistake 0.7]]",
         "r": "Write the probabilities on the branches.",
         "m": "A1"
        },
        {
         "k": "The three pairs are $0.8 + 0.2$, $0.6 + 0.4$ and $0.3 + 0.7$."
        }
       ],
       "ans": "A tree with $0.8, 0.2$, then $0.6, 0.4$ and $0.3, 0.7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that she plays without a mistake.",
       "sol": [
        {
         "p": "Two paths end in \"no mistake\"."
        },
        {
         "w": "$0.8 \\times 0.6 + 0.2 \\times 0.3$",
         "r": "Multiply along each path.",
         "m": "M1",
         "rules": [
          [
           "Paths of a tree diagram",
           "multiply along a path, add the paths that count",
           ""
          ]
         ],
         "y": "Along a path all steps happen, and different paths cannot happen together."
        },
        {
         "w": "$= 0.48 + 0.06 = 0.54$",
         "r": "Add the paths.",
         "m": "A1"
        },
        {
         "k": "The two paths with a mistake have $0.32 + 0.14 = 0.46$, the rest."
        }
       ],
       "ans": "$0.54$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c8-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two winners",
     "stem": "A club has $9$ girls and $6$ boys. Two different members are chosen at random for a trip.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that both are girls. Give the answer to $4$ decimal places.",
       "sol": [
        {
         "p": "After one girl is chosen, $8$ girls are left among $14$ members."
        },
        {
         "w": "$\\dfrac{9}{15} \\times \\dfrac{8}{14}$",
         "r": "Change both numbers in the second fraction.",
         "m": "M1",
         "rules": [
          [
           "General multiplication rule",
           "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
           ""
          ]
         ],
         "y": "Take the share with $A$, then the share of those that also has $B$."
        },
        {
         "w": "$= 0.3429$ $(0.342857\\ldots)$",
         "r": "Multiply and round.",
         "m": "A1"
        },
        {
         "k": "If the first girl could be chosen again, it would be $0.6^2 = 0.36$, a little more."
        }
       ],
       "ans": "$0.3429$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability that one girl and one boy are chosen, to $4$ decimal places.",
       "sol": [
        {
         "p": "The girl can be first or second, so two paths count."
        },
        {
         "w": "$\\dfrac{9}{15} \\times \\dfrac{6}{14}$ and $\\dfrac{6}{15} \\times \\dfrac{9}{14}$",
         "r": "Write both paths.",
         "m": "M1",
         "rules": [
          [
           "Paths of a tree diagram",
           "multiply along a path, add the paths that count",
           ""
          ]
         ],
         "y": "Along a path all steps happen, and different paths cannot happen together."
        },
        {
         "w": "$\\dfrac{54}{210} + \\dfrac{54}{210}$",
         "r": "Both paths have the same value.",
         "m": "M1"
        },
        {
         "w": "$= 0.5143$ $(0.514285\\ldots)$",
         "r": "Add and round.",
         "m": "A1"
        },
        {
         "k": "Two boys: $\\dfrac{6}{15} \\times \\dfrac{5}{14} = 0.1429$, and $0.3429 + 0.5143 + 0.1429 \\approx 1$."
        }
       ],
       "ans": "$0.5143$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c8-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two shots",
     "stem": "A basketball player takes two shots. The first shot goes in with probability $0.6$. After a hit, the second shot goes in with probability $0.7$. After a miss, it goes in with probability $0.5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Draw a tree diagram.",
       "sol": [
        {
         "p": "The first shot gives the first two branches. The second probability depends on the first shot, so the two pairs are different."
        },
        {
         "w": "miss first: $1 - 0.6 = 0.4$",
         "r": "The two first branches add to $1$.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "$P(\\text{hit}) = 0.6$"
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "[[tree Hit 0.6 > Hit 0.7, Miss 0.3 | Miss 0.4 > Hit 0.5, Miss 0.5]]",
         "r": "Fill in each second pair so that it adds to $1$.",
         "m": "A1"
        },
        {
         "k": "$0.7 + 0.3 = 1$ and $0.5 + 0.5 = 1$, as needed."
        }
       ],
       "ans": "A tree with $0.6, 0.4$, then $0.7, 0.3$ and $0.5, 0.5$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability that exactly one shot goes in.",
       "sol": [
        {
         "p": "Two paths fit: hit then miss, and miss then hit."
        },
        {
         "w": "$0.6 \\times 0.3 = 0.18$",
         "r": "Hit, then miss.",
         "m": "M1"
        },
        {
         "w": "$0.4 \\times 0.5 = 0.2$",
         "r": "Miss, then hit.",
         "m": "M1"
        },
        {
         "w": "$0.18 + 0.2 = 0.38$",
         "r": "Add the two paths.",
         "m": "A1",
         "rules": [
          [
           "Paths of a tree diagram",
           "multiply along a path, add the paths that count",
           "$0.18$ and $0.2$"
          ]
         ],
         "y": "Along a path all steps happen, and different paths cannot happen together."
        },
        {
         "k": "Two hits have probability $0.42$ and two misses $0.2$. All four paths give $0.42 + 0.38 + 0.2 = 1$."
        }
       ],
       "ans": "$0.38$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that at least one shot goes in.",
       "sol": [
        {
         "p": "The only path that does not fit is \"miss, then miss\". Use the opposite event."
        },
        {
         "w": "$0.4 \\times 0.5 = 0.2$",
         "r": "The path with two misses.",
         "m": "M1",
         "rules": [
          [
           "Paths of a tree diagram",
           "multiply along a path, add the paths that count",
           "miss, then miss"
          ]
         ],
         "y": "Along a path all steps happen, and different paths cannot happen together."
        },
        {
         "w": "$1 - 0.2 = 0.8$",
         "r": "Subtract from $1$.",
         "m": "A1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "$P(\\text{two misses}) = 0.2$"
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "k": "Two hits and exactly one hit give $0.42 + 0.38 = 0.8$."
        }
       ],
       "ans": "$0.8$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 9,
   "title": "Conditional probability",
   "skills": "8.11",
   "topic": "More than one event",
   "uses": [
    4,
    8
   ],
   "goal": "Find a probability when you already know that something happened.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c8-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What does $P(\\text{late} \\mid \\text{rain})$ mean for a bus?",
     "opts": [
      {
       "t": "The probability that the bus is late if it rains",
       "fb": "The condition comes after the bar.",
       "ok": true
      },
      {
       "t": "The probability that it rains if the bus is late",
       "fb": "The two events are swapped.",
       "ok": false,
       "y": "Read the bar in the wrong direction."
      },
      {
       "t": "The probability that it rains and the bus is late",
       "fb": "This is a joint probability.",
       "ok": false,
       "y": "Read the bar as \"and\"."
      },
      {
       "t": "The probability that the bus is late, divided by the probability of rain",
       "fb": "The bar is not a division sign.",
       "ok": false,
       "y": "Read the bar as a fraction."
      }
     ],
     "sol": [
      {
       "p": "Read the bar as \"given that\". What stands after it is already known."
      },
      {
       "w": "Known: rain. Wanted: late",
       "r": "Look only at days with rain.",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "k": "If it rains on $50$ days and the bus is late on $20$ of them, the value is $\\dfrac{20}{50} = 0.4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p9-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "$P(A) = 0.5$, $P(B) = 0.4$ and $P(A \\text{ and } B) = 0.1$. You need $P(A \\mid B)$. What goes into the denominator?",
     "opts": [
      {
       "t": "$1$",
       "fb": "The whole has become smaller.",
       "ok": false,
       "y": "Used the whole sample space."
      },
      {
       "t": "$P(A \\text{ or } B) = 0.8$",
       "fb": "Only $B$ is known to have happened.",
       "ok": false,
       "y": "Used both circles as the new whole."
      },
      {
       "t": "$P(A) = 0.5$",
       "fb": "This would give $P(B \\mid A)$.",
       "ok": false,
       "y": "Divided by the probability of the wrong event."
      },
      {
       "t": "$P(B) = 0.4$",
       "fb": "$B$ is the condition.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The event after the bar becomes the new whole."
      },
      {
       "w": "$P(A \\mid B) = \\dfrac{0.1}{0.4} = 0.25$",
       "r": "Divide the overlap by $P(B)$.",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         "overlap $0.1$, $P(B) = 0.4$"
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "k": "A quarter of the circle for $B$ lies inside $A$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p9-m3",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "[[venn Gym Pool | 48 | 24 | 16 | 32]]\n\nThe diagram shows how many of $120$ hotel guests used the gym and the pool. A guest used the pool. What is the probability that this guest also used the gym?",
     "opts": [
      {
       "t": "$0.2$",
       "fb": "This is the probability of both for any guest.",
       "ok": false,
       "y": "Divided by all $120$ guests."
      },
      {
       "t": "$0.333$",
       "fb": "This is the probability of the pool for a guest who used the gym.",
       "ok": false,
       "y": "Divided by the $72$ gym guests."
      },
      {
       "t": "$0.6$",
       "fb": "$24$ of the $40$ pool guests.",
       "ok": true
      },
      {
       "t": "$1.5$",
       "fb": "A probability cannot be more than $1$.",
       "ok": false,
       "y": "Divided by the $16$ guests who used only the pool."
      }
     ],
     "sol": [
      {
       "p": "Take the whole circle \"Pool\" as the new total."
      },
      {
       "w": "$24 + 16 = 40$",
       "r": "Count all the pool guests.",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         ""
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "w": "$\\dfrac{24}{40} = 0.6$",
       "r": "Count the gym guests among them.",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "k": "More of the pool circle lies inside the gym circle than outside, so a value above $0.5$ is right."
      }
     ],
     "marks": 1
    },
    {
     "id": "c8-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Books in a store",
     "stem": "A store has these $90$ books.\n\n| ¦ New ¦ Used ¦ Total\n| Fiction ¦ $30$ ¦ $24$ ¦ $54$\n| Other ¦ $15$ ¦ $21$ ¦ $36$\n| Total ¦ $45$ ¦ $45$ ¦ $90$\n\nA book is chosen at random. Give rounded answers to $3$ decimal places.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find $P(\\text{fiction})$.",
       "sol": [
        {
         "p": "No condition is given, so use all $90$ books."
        },
        {
         "w": "$\\dfrac{54}{90} = 0.6$",
         "r": "Divide the row total by the grand total.",
         "m": "A1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "k": "$36$ books are not fiction, and $\\dfrac{36}{90} = 0.4$."
        }
       ],
       "ans": "$0.6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $P(\\text{fiction} \\mid \\text{used})$.",
       "sol": [
        {
         "p": "The book is known to be used, so only the \"Used\" column counts."
        },
        {
         "w": "$\\dfrac{24}{45}$",
         "r": "Use the total of the column.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$= 0.533$ $(0.53333\\ldots)$",
         "r": "Divide and round.",
         "m": "A1"
        },
        {
         "k": "Half of $45$ is $22.5$, so $24$ books are a little more than half."
        }
       ],
       "ans": "$0.533$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $P(\\text{used} \\mid \\text{fiction})$.",
       "sol": [
        {
         "p": "Now the row \"Fiction\" is the new whole."
        },
        {
         "w": "$\\dfrac{24}{54}$",
         "r": "Use the total of the row.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$= 0.444$ $(0.44444\\ldots)$",
         "r": "Divide and round.",
         "m": "A1"
        },
        {
         "k": "The same $24$ books are divided by a larger group than in (b), so the value is smaller."
        }
       ],
       "ans": "$0.444$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c8-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Who won the prize?",
     "stem": "A shop gives $150$ customers a card. The table shows who won something.\n\n| ¦ Won ¦ Did not win ¦ Total\n| Member ¦ $21$ ¦ $49$ ¦ $70$\n| Not a member ¦ $8$ ¦ $72$ ¦ $80$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that a member won.",
       "sol": [
        {
         "p": "\"A member\" is the condition."
        },
        {
         "w": "$\\dfrac{21}{70}$",
         "r": "Use the row for members.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$= 0.3$",
         "r": "Divide the top by the bottom.",
         "m": "A1"
        },
        {
         "k": "$0.7$ of the members did not win, and $\\dfrac{49}{70} = 0.7$."
        }
       ],
       "ans": "$0.3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A customer won. Find the probability that this person is a member, to $3$ significant figures.",
       "sol": [
        {
         "p": "\"Won\" is now the condition. The total of its column is not in the table, so find it first."
        },
        {
         "w": "$21 + 8 = 29$",
         "r": "Add the column.",
         "m": "M1",
         "rules": [
          [
           "Two-way table totals",
           "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
           ""
          ]
         ],
         "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
        },
        {
         "w": "$\\dfrac{21}{29} = 0.724$ $(0.724137\\ldots)$",
         "r": "Divide the members who won by all who won.",
         "m": "A1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "k": "Members are less than half of the customers but about three quarters of those who won."
        }
       ],
       "ans": "$0.724$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Were members more likely to win than other customers? Use probabilities.",
       "sol": [
        {
         "p": "Compare the same event under two conditions."
        },
        {
         "w": "$P(\\text{won} \\mid \\text{not a member}) = \\dfrac{8}{80} = 0.1$",
         "r": "Find the second probability.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "Yes, $0.3$ is $3$ times $0.1$",
         "r": "Compare.",
         "m": "A1"
        },
        {
         "k": "At the rate of the others, only $7$ of the $70$ members would have won."
        }
       ],
       "ans": "Yes: $0.3$ compared with $0.1$"
      }
     ],
     "marks": 6
    },
    {
     "id": "c8-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Lunch and a drink",
     "stem": "At a school lunch, $50$ students are asked if they buy rice and if they buy a drink. $30$ buy rice, $24$ buy a drink and $18$ buy both.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Draw a Venn diagram.",
       "sol": [
        {
         "p": "Start with the overlap. Those students are inside both groups, so take them away from each group."
        },
        {
         "w": "rice only: $30 - 18 = 12$",
         "r": "Take away the students who buy both.",
         "m": "M1"
        },
        {
         "w": "drink only: $24 - 18 = 6$",
         "r": "Do the same for the drinks.",
         "m": "M1"
        },
        {
         "w": "[[venn Rice Drink | 12 | 18 | 6 | 14]]",
         "r": "Outside: $50 - 12 - 18 - 6 = 14$.",
         "m": "A1"
        },
        {
         "k": "The four regions add to $50$: $12 + 18 + 6 + 14$."
        }
       ],
       "ans": "Regions $12$, $18$, $6$ and $14$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A student buys rice. Find the probability that this student also buys a drink.",
       "sol": [
        {
         "p": "We know that the student buys rice, so look only at the $30$ rice buyers."
        },
        {
         "w": "$\\dfrac{18}{30}$",
         "r": "$18$ of the $30$ rice buyers also buy a drink.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability",
           "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
           "$n(\\text{both}) = 18$, $n(\\text{rice}) = 30$"
          ]
         ],
         "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
        },
        {
         "w": "$= 0.6$",
         "r": "Divide $18$ by $30$.",
         "m": "A1"
        },
        {
         "k": "With probabilities: $\\dfrac{18}{50} \\div \\dfrac{30}{50} = 0.36 \\div 0.6 = 0.6$."
        }
       ],
       "ans": "$0.6$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $P(\\text{rice} \\mid \\text{drink})$, and explain why it is not the same as the answer to (b).",
       "sol": [
        {
         "p": "Now the known fact is the drink. The group we look at changes."
        },
        {
         "w": "$\\dfrac{18}{24} = 0.75$",
         "r": "$18$ of the $24$ drink buyers have rice.",
         "m": "A1",
         "rules": [
          [
           "Conditional probability",
           "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
           "$n(\\text{both}) = 18$, $n(\\text{drink}) = 24$"
          ]
         ],
         "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
        },
        {
         "w": "The group is different: $24$ drink buyers, not $30$ rice buyers",
         "r": "The top number is the same, but the bottom number changes.",
         "m": "R1"
        },
        {
         "k": "$24$ is smaller than $30$, so the same $18$ students are a larger share."
        }
       ],
       "ans": "$0.75$; it is a share of a different group"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "c8-a-s-m1",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A phone case comes in $6$ colors and $3$ sizes, with or without a ring. How many different cases are there?",
   "opts": [
    {
     "t": "$36$",
     "fb": "$6 \\times 3 \\times 2$.",
     "ok": true
    },
    {
     "t": "$18$",
     "fb": "The ring gives two choices for each case.",
     "ok": false,
     "y": "Left out the last step."
    },
    {
     "t": "$11$",
     "fb": "Every color goes with every size, so multiply.",
     "ok": false,
     "y": "Added $6 + 3 + 2$."
    },
    {
     "t": "$20$",
     "fb": "The ring choice goes with each of the $18$ cases.",
     "ok": false,
     "y": "Added $2$ to $6 \\times 3$."
    }
   ],
   "sol": [
    {
     "p": "There are three choices to make: the color, the size, and ring or no ring. Multiply the number of ways."
    },
    {
     "w": "$6 \\times 3 \\times 2 = 36$",
     "r": "\"With or without\" is $2$ ways.",
     "rules": [
      [
       "Multiplication principle",
       "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
       "$6$, $3$ and $2$ ways"
      ]
     ],
     "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
    },
    {
     "k": "Each color has $3 \\times 2 = 6$ cases, and $6$ colors give $36$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-m2",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "How many three-digit numbers can be made from the digits $1, 2, 3, 4, 5, 6$ if no digit is used twice?",
   "opts": [
    {
     "t": "$20$",
     "fb": "The order of the digits matters.",
     "ok": false,
     "y": "Used ${}_{6}C_{3}$."
    },
    {
     "t": "$18$",
     "fb": "Multiply the choices.",
     "ok": false,
     "y": "Used $6 \\times 3$."
    },
    {
     "t": "$216$",
     "fb": "Here digits would be used again.",
     "ok": false,
     "y": "Used $6^3$."
    },
    {
     "t": "$120$",
     "fb": "$6 \\times 5 \\times 4$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Fill the three places one after another. A used digit is gone."
    },
    {
     "w": "${}_{6}P_{3} = 6 \\times 5 \\times 4 = 120$",
     "r": "One choice fewer for each place.",
     "rules": [
      [
       "Permutations formula",
       "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
       "$n = 6$, $r = 3$"
      ]
     ],
     "y": "There is one choice fewer for each new place."
    },
    {
     "k": "Each of the $6$ digits is first in $5 \\times 4 = 20$ numbers."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which question asks for a combination?",
   "opts": [
    {
     "t": "How many ways are there to choose $5$ of $18$ players to clean the hall?",
     "fb": "All five do the same work.",
     "ok": true
    },
    {
     "t": "How many $5$-letter codes are there?",
     "fb": "The order of the letters matters.",
     "ok": false,
     "y": "Took a code as a group."
    },
    {
     "t": "How many ways can $18$ players choose a captain and a goalkeeper?",
     "fb": "The two jobs are different.",
     "ok": false,
     "y": "Did not see that a swap changes the result."
    },
    {
     "t": "How many ways can $5$ people stand in a line?",
     "fb": "This is $5!$, an arrangement.",
     "ok": false,
     "y": "Mixed up lines and groups."
    }
   ],
   "sol": [
    {
     "p": "In each case, swap two of the chosen things and see if the result is new."
    },
    {
     "w": "Two cleaners swap: still the same group",
     "r": "Only here the order does not matter.",
     "rules": [
      [
       "Order matters or not",
       "arrangements, codes, ranks: permutations; groups, teams, hands: combinations",
       ""
      ]
     ],
     "y": "Ask if a swap of two members gives a new result."
    },
    {
     "k": "The number of groups is ${}_{18}C_{5} = 8568$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-m4",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A bag has $5$ red, $8$ yellow and $7$ green sweets. One is taken at random. What is the probability that it is red or green?",
   "opts": [
    {
     "t": "$0.0875$",
     "fb": "One sweet cannot be red and green.",
     "ok": false,
     "y": "Multiplied the two probabilities."
    },
    {
     "t": "$0.4$",
     "fb": "This is the probability of yellow.",
     "ok": false,
     "y": "Found the opposite event."
    },
    {
     "t": "$0.67$",
     "fb": "Outcomes of different colors do not have the same probability.",
     "ok": false,
     "y": "Used two of three colors."
    },
    {
     "t": "$0.6$",
     "fb": "$12$ of the $20$ sweets.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A sweet has one color only, so add the two groups."
    },
    {
     "w": "$\\dfrac{5}{20} + \\dfrac{7}{20} = \\dfrac{12}{20} = 0.6$",
     "r": "Add the probabilities for red and green.",
     "rules": [
      [
       "Addition of exclusive events",
       "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
       ""
      ]
     ],
     "y": "With no overlap, no outcome is counted twice."
    },
    {
     "k": "Yellow has $\\dfrac{8}{20} = 0.4$, and $1 - 0.4 = 0.6$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A weather app says that the probability of rain tomorrow is $0.8$. It does not rain. What follows?",
   "opts": [
    {
     "t": "The app was wrong.",
     "fb": "The app did not say that it would rain for sure.",
     "ok": false,
     "y": "Read $0.8$ as \"yes\"."
    },
    {
     "t": "It will rain on the day after.",
     "fb": "Days do not make up for each other.",
     "ok": false,
     "y": "Expected the results to balance soon."
    },
    {
     "t": "Nothing certain, since no rain has a probability of $0.2$.",
     "fb": "One day cannot show if the app is right.",
     "ok": true
    },
    {
     "t": "The probability of rain was really $0$.",
     "fb": "The result of one trial is not the probability.",
     "ok": false,
     "y": "Turned one result into a probability."
    }
   ],
   "sol": [
    {
     "p": "Think of many days for which the app says $0.8$."
    },
    {
     "w": "On about $20\\%$ of such days there is no rain",
     "r": "Use the long run.",
     "rules": [
      [
       "Long-run proportion",
       "a probability is the proportion of times an event happens over many, many trials",
       ""
      ]
     ],
     "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
    },
    {
     "k": "To test the app, collect many days with \"$0.8$\" and see if it rains on about $80\\%$ of them."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-m6",
   "type": "mcq",
   "kind": "First step",
   "stem": "In a survey, $46\\%$ of the people like tea, $39\\%$ like juice and $28\\%$ like neither. What do you find first to get the percent who like both?",
   "opts": [
    {
     "t": "The difference $46\\% - 39\\%$",
     "fb": "This tells nothing about the overlap.",
     "ok": false,
     "y": "Subtracted the two groups."
    },
    {
     "t": "The product $46\\% \\times 39\\%$",
     "fb": "This works only for independent events.",
     "ok": false,
     "y": "Assumed independence."
    },
    {
     "t": "The percent who like at least one: $100\\% - 28\\%$",
     "fb": "Then the addition rule has one unknown.",
     "ok": true
    },
    {
     "t": "The sum $46\\% + 39\\% + 28\\%$",
     "fb": "The overlap makes this more than $100\\%$.",
     "ok": false,
     "y": "Added groups that overlap."
    }
   ],
   "sol": [
    {
     "p": "\"Neither\" is the region outside both circles. Go from there to the inside."
    },
    {
     "w": "$P(\\text{tea or juice}) = 1 - 0.28 = 0.72$",
     "r": "Use the opposite of \"neither\".",
     "rules": [
      [
       "Complement rule",
       "$P(\\text{not } A) = 1 - P(A)$",
       ""
      ]
     ],
     "y": "$A$ either happens or it does not, so the two chances add to $1$."
    },
    {
     "w": "$0.46 + 0.39 - 0.72 = 0.13$",
     "r": "Find the overlap.",
     "rules": [
      [
       "General addition rule",
       "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
       ""
      ]
     ],
     "y": "The sum counts the overlap twice, so take it away once."
    },
    {
     "k": "The regions are $0.33$, $0.13$, $0.26$ and $0.28$. Together they make $1$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$P(A) = 0.5$, $P(B) = 0.3$ and $P(A \\text{ and } B) = 0.12$. What is true?",
   "opts": [
    {
     "t": "$A$ and $B$ are not independent and not mutually exclusive.",
     "fb": "$0.12$ is neither $0.15$ nor $0$.",
     "ok": true
    },
    {
     "t": "$A$ and $B$ are independent.",
     "fb": "The product is $0.15$.",
     "ok": false,
     "y": "Did not compare with the product."
    },
    {
     "t": "$A$ and $B$ are mutually exclusive.",
     "fb": "Then the joint probability would be $0$.",
     "ok": false,
     "y": "Took a small overlap for no overlap."
    },
    {
     "t": "$A$ and $B$ are independent and mutually exclusive.",
     "fb": "Events with positive probabilities cannot be both.",
     "ok": false,
     "y": "Mixed up the two ideas."
    }
   ],
   "sol": [
    {
     "p": "Test the two properties one after the other with the joint probability."
    },
    {
     "w": "$0.5 \\times 0.3 = 0.15 \\ne 0.12$",
     "r": "Not independent.",
     "rules": [
      [
       "Multiplication of independent events",
       "$P(A \\text{ and } B) = P(A) \\times P(B)$",
       ""
      ]
     ],
     "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
    },
    {
     "w": "$0.12 \\ne 0$",
     "r": "Not mutually exclusive.",
     "rules": [
      [
       "Addition of exclusive events",
       "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
       ""
      ]
     ],
     "y": "With no overlap, no outcome is counted twice."
    },
    {
     "k": "$P(A \\mid B) = \\dfrac{0.12}{0.3} = 0.4$, which is not $P(A) = 0.5$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-m8",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A drawer has $7$ black and $5$ white socks. Two socks are taken at random without putting the first one back. What is the probability that they have different colors, to $4$ decimal places?",
   "opts": [
    {
     "t": "$0.4861$",
     "fb": "The first sock does not go back.",
     "ok": false,
     "y": "Used $12$ socks for both steps."
    },
    {
     "t": "$0.4697$",
     "fb": "These socks have the same color.",
     "ok": false,
     "y": "Found the opposite event."
    },
    {
     "t": "$0.5303$",
     "fb": "Both orders count, and the first sock is gone.",
     "ok": true
    },
    {
     "t": "$0.2652$",
     "fb": "The white sock can also come first.",
     "ok": false,
     "y": "Used only one of the two paths."
    }
   ],
   "sol": [
    {
     "p": "Two paths give different colors: black then white, and white then black."
    },
    {
     "w": "$\\dfrac{7}{12} \\times \\dfrac{5}{11} + \\dfrac{5}{12} \\times \\dfrac{7}{11}$",
     "r": "Multiply along each path and add.",
     "rules": [
      [
       "Paths of a tree diagram",
       "multiply along a path, add the paths that count",
       ""
      ]
     ],
     "y": "Along a path all steps happen, and different paths cannot happen together."
    },
    {
     "w": "$= \\dfrac{70}{132} = 0.5303$ $(0.530303\\ldots)$",
     "r": "Work it out."
    },
    {
     "k": "With groups: ${}_{12}C_{2} = 66$ pairs, and $7 \\times 5 = 35$ of them have two colors. $\\dfrac{35}{66}$ is the same."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-m9",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Of $60$ students, $24$ take art. Of these, $15$ also take drama. In total, $20$ students take drama. What is $P(\\text{art} \\mid \\text{drama})$?",
   "opts": [
    {
     "t": "$0.75$",
     "fb": "$15$ of the $20$ drama students.",
     "ok": true
    },
    {
     "t": "$0.25$",
     "fb": "This is the probability of both.",
     "ok": false,
     "y": "Divided by all $60$ students."
    },
    {
     "t": "$0.4$",
     "fb": "This is $P(\\text{art})$.",
     "ok": false,
     "y": "Ignored the condition."
    },
    {
     "t": "$0.625$",
     "fb": "This is $P(\\text{drama} \\mid \\text{art})$.",
     "ok": false,
     "y": "Divided by the $24$ art students."
    }
   ],
   "sol": [
    {
     "p": "\"Drama\" comes after the bar, so the $20$ drama students are the new whole."
    },
    {
     "w": "$\\dfrac{15}{20} = 0.75$",
     "r": "Divide those who take both by the drama students.",
     "rules": [
      [
       "Conditional probability rule",
       "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
       ""
      ]
     ],
     "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
    },
    {
     "k": "$5$ drama students do not take art, one quarter of them."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A breakfast tray",
   "stem": "A hotel breakfast tray has one main dish, one fruit and one drink. There are $5$ main dishes, $4$ fruits and $3$ drinks.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many different trays are possible?",
     "sol": [
      {
       "p": "One choice is made at each of three steps, so multiply."
      },
      {
       "w": "$5 \\times 4 \\times 3$",
       "r": "Main dish, fruit, drink.",
       "m": "M1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$5$, $4$ and $3$ ways"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "$= 60$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "For each drink there are $5 \\times 4 = 20$ trays, and $3 \\times 20 = 60$."
      }
     ],
     "ans": "$60$ trays"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many of these trays have mango as the fruit?",
     "sol": [
      {
       "p": "The fruit is now fixed, so there is only one way for that step."
      },
      {
       "w": "$5 \\times 1 \\times 3$",
       "r": "One way to choose the fruit.",
       "m": "M1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$5$, $1$ and $3$ ways"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "$= 15$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "Each of the $4$ fruits is on the same number of trays, and $\\dfrac{60}{4} = 15$."
      }
     ],
     "ans": "$15$ trays"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A tray is chosen at random. Find the probability that it does not have mango. Give your answer as a percent.",
     "sol": [
      {
       "p": "Find the probability of mango first. \"Not mango\" is the opposite event."
      },
      {
       "w": "$1 - \\dfrac{15}{60} = 1 - 0.25$",
       "r": "Use the counts from (a) and (b).",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "$P(\\text{mango}) = \\dfrac{15}{60}$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$= 0.75 = 75\\%$",
       "r": "Subtract, then write a percent.",
       "m": "A1"
      },
      {
       "k": "Three of the four fruits are not mango, and $\\dfrac34 = 75\\%$."
      }
     ],
     "ans": "$75\\%$"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Lockers and codes",
   "stem": "A locker has a code of $3$ different letters from the $8$ letters A to H.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many codes are there?",
     "sol": [
      {
       "p": "The letters are different and their order matters."
      },
      {
       "w": "${}_{8}P_{3} = 8 \\times 7 \\times 6$",
       "r": "One letter fewer for each place.",
       "m": "M1",
       "rules": [
        [
         "Permutations formula",
         "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
         "$n = 8$, $r = 3$"
        ]
       ],
       "y": "There is one choice fewer for each new place."
      },
      {
       "w": "$= 336$",
       "r": "Multiply the three numbers.",
       "m": "A1"
      },
      {
       "k": "If letters could repeat, there would be $8^3 = 512$ codes, which is more."
      }
     ],
     "ans": "$336$ codes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many of the codes begin with A or B?",
     "sol": [
      {
       "p": "Fill the first place with one of two letters, then the others."
      },
      {
       "w": "$2 \\times 7 \\times 6$",
       "r": "Seven letters are left for the second place.",
       "m": "M1",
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
       "w": "$= 84$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "Two of the $8$ letters are allowed in the first place, and $\\dfrac28$ of $336$ is $84$."
      }
     ],
     "ans": "$84$ codes"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "You know that the code uses A, C and H, but not the order. You try three different codes. Find the probability that you open the locker.",
     "sol": [
      {
       "p": "Count the orders of three known letters."
      },
      {
       "w": "$3! = 6$ possible codes",
       "r": "Arrange A, C and H.",
       "m": "M1",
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
       "w": "$\\dfrac36 = 0.5$",
       "r": "You try three of the six.",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "The six codes are ACH, AHC, CAH, CHA, HAC and HCA."
      }
     ],
     "ans": "$0.5$"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Movie night",
   "stem": "A shelf has $10$ comedies and $6$ action films. Jin takes $4$ films at random.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "How many groups of $4$ films are there?",
     "sol": [
      {
       "p": "The films are taken together, so the order does not matter."
      },
      {
       "w": "${}_{16}C_{4} = 1820$",
       "r": "Choose $4$ of the $16$ films.",
       "m": "A1",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         ""
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "k": "In order there would be $43\\,680$ ways, and each group has $24$ orders."
      }
     ],
     "ans": "$1820$ groups"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that all $4$ are comedies, to $4$ decimal places.",
     "sol": [
      {
       "p": "All four come from the $10$ comedies."
      },
      {
       "w": "$\\dfrac{{}_{10}C_{4}}{{}_{16}C_{4}} = \\dfrac{210}{1820}$",
       "r": "Count the groups with comedies only.",
       "m": "M1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "w": "$= 0.1154$ $(0.115384\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "Film by film: $\\dfrac{10}{16} \\times \\dfrac{9}{15} \\times \\dfrac{8}{14} \\times \\dfrac{7}{13}$ has the same value."
      }
     ],
     "ans": "$0.1154$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the probability of $3$ comedies and $1$ action film, to $4$ decimal places.",
     "sol": [
      {
       "p": "Choose from both groups, then multiply."
      },
      {
       "w": "${}_{10}C_{3} \\times {}_{6}C_{1} = 120 \\times 6$",
       "r": "Every group of comedies goes with every action film.",
       "m": "M1",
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
       "w": "$\\dfrac{720}{1820}$",
       "r": "Divide by all the groups.",
       "m": "M1"
      },
      {
       "w": "$= 0.3956$ $(0.395604\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "The most likely mix should be close to $4 \\times \\dfrac{10}{16} = 2.5$ comedies, and $3$ is close."
      }
     ],
     "ans": "$0.3956$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Two bags of balls",
   "stem": "Bag 1 has balls with the numbers $2$, $3$, $5$. Bag 2 has balls with $1$, $4$, $6$, $8$. One ball is taken from each bag.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "List all the outcomes in a table with the product of the two numbers.",
     "sol": [
      {
       "p": "Use one row for each ball of Bag 1 and one column for each ball of Bag 2."
      },
      {
       "w": "$3 \\times 4 = 12$ outcomes",
       "r": "Each ball of Bag 1 goes with each ball of Bag 2.",
       "m": "M1",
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
       "f": "| $\\times$ ¦ $1$ ¦ $4$ ¦ $6$ ¦ $8$\n| $2$ ¦ $2$ ¦ $8$ ¦ $12$ ¦ $16$\n| $3$ ¦ $3$ ¦ $12$ ¦ $18$ ¦ $24$\n| $5$ ¦ $5$ ¦ $20$ ¦ $30$ ¦ $40$",
       "c": ""
      },
      {
       "w": "The $12$ products are in the table",
       "r": "Multiply row by column.",
       "m": "A1"
      },
      {
       "k": "The number $12$ is there twice, from $2 \\times 6$ and $3 \\times 4$."
      }
     ],
     "ans": "A table with $12$ equally likely outcomes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that the product is greater than $15$.",
     "sol": [
      {
       "p": "Count the cells above $15$ in the table."
      },
      {
       "w": "$16, 18, 20, 24, 30, 40$: $6$ outcomes",
       "r": "Count them row by row.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{6}{12} = 0.5$",
       "r": "Divide by all the cells.",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "The other $6$ products are $2, 3, 5, 8, 12, 12$."
      }
     ],
     "ans": "$0.5$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Are \"the product is odd\" and \"the product is greater than $15$\" mutually exclusive? Explain.",
     "sol": [
      {
       "p": "Find the odd products and see if one of them is large."
      },
      {
       "w": "Odd products: $3$ and $5$",
       "r": "Both numbers must be odd.",
       "m": "A1"
      },
      {
       "w": "Both are less than $15$, so the events cannot happen together. Yes",
       "r": "Compare the lists.",
       "m": "R1",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "k": "So $P(\\text{odd or greater than } 15) = \\dfrac{2}{12} + \\dfrac{6}{12} = \\dfrac{8}{12}$, with nothing to subtract."
      }
     ],
     "ans": "Yes, no product is both odd and greater than $15$"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Will the egg break?",
   "stem": "Students drop wrapped eggs from a balcony. The table shows the total numbers after several days.\n\n| Eggs dropped ¦ $20$ ¦ $50$ ¦ $100$ ¦ $200$ ¦ $400$\n| Eggs broken ¦ $9$ ¦ $16$ ¦ $37$ ¦ $68$ ¦ $140$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the proportion of broken eggs after $20$, $100$ and $400$ drops.",
     "sol": [
      {
       "p": "Each column counts all drops so far. Divide within the column."
      },
      {
       "w": "$\\dfrac{9}{20} = 0.45$ and $\\dfrac{37}{100} = 0.37$",
       "r": "Find the first two proportions.",
       "m": "A1",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "w": "$\\dfrac{140}{400} = 0.35$",
       "r": "Find the last one.",
       "m": "A1"
      },
      {
       "k": "The other columns give $0.32$ and $0.34$, so the values settle down."
      }
     ],
     "ans": "$0.45$, $0.37$ and $0.35$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Give the best estimate of the probability that an egg breaks. Explain your choice.",
     "sol": [
      {
       "p": "Choose the value with the most trials behind it."
      },
      {
       "w": "$0.35$",
       "r": "Use all $400$ drops.",
       "m": "A1"
      },
      {
       "w": "With more trials, the proportion is usually closer to the probability",
       "r": "Give the reason.",
       "m": "R1",
       "rules": [
        [
         "Law of large numbers",
         "with more and more trials, the proportion gets closer to the probability",
         ""
        ]
       ],
       "y": "Early streaks are not paid back. They only count for less and less among many trials."
      },
      {
       "k": "The changes get smaller: from $0.34$ to $0.35$ in the last $200$ drops."
      }
     ],
     "ans": "$0.35$, because it is based on $400$ drops"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "How many of the next $60$ eggs do you expect to break?",
     "sol": [
      {
       "p": "Use the estimate from part (b) for the new number of drops."
      },
      {
       "w": "$0.35 \\times 60 = 21$",
       "r": "Take $35\\%$ of the $60$ eggs.",
       "m": "A1",
       "rules": [
        [
         "Long-run proportion",
         "a probability is the proportion of times an event happens over many, many trials",
         ""
        ]
       ],
       "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
      },
      {
       "k": "$60$ is $15\\%$ of $400$, and $15\\%$ of $140$ is $21$."
      }
     ],
     "ans": "About $21$ eggs"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Numbered cards",
   "stem": "A card is chosen at random from cards with the numbers $1$ to $30$. $A$ is the event \"a multiple of $6$\", and $B$ is the event \"a multiple of $10$\".",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $P(A)$ and $P(B)$.",
     "sol": [
      {
       "p": "List the numbers in each event."
      },
      {
       "w": "$A = \\{6, 12, 18, 24, 30\\}$, so $P(A) = \\dfrac{5}{30}$",
       "r": "Five numbers.",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         "$30$ cards"
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "w": "$B = \\{10, 20, 30\\}$, so $P(B) = \\dfrac{3}{30}$",
       "r": "Three numbers.",
       "m": "A1"
      },
      {
       "k": "$30 \\div 6 = 5$ and $30 \\div 10 = 3$ give the same counts."
      }
     ],
     "ans": "$P(A) = \\dfrac16$, $P(B) = \\dfrac{1}{10}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Are $A$ and $B$ mutually exclusive? Explain.",
     "sol": [
      {
       "p": "Look for a number that is in both lists."
      },
      {
       "w": "$30$ is a multiple of $6$ and of $10$",
       "r": "It is in both events.",
       "m": "R1",
       "rules": [
        [
         "Mutually exclusive events",
         "$P(A \\cap B) = 0$",
         "they cannot happen together"
        ]
       ],
       "y": "The two events cannot happen in the same trial, so there is nothing in the overlap."
      },
      {
       "w": "No, they are not mutually exclusive",
       "r": "Both can happen at once.",
       "m": "A1"
      },
      {
       "k": "Dividing $30$ by $6$ and by $10$ leaves no remainder."
      }
     ],
     "ans": "No, because $30$ is in both events"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find $P(A \\cup B)$.",
     "sol": [
      {
       "p": "Use the addition rule with the overlap from (b)."
      },
      {
       "w": "$\\dfrac{5}{30} + \\dfrac{3}{30} - \\dfrac{1}{30}$",
       "r": "The overlap is one card.",
       "m": "M1",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         "$P(A \\cap B) = \\dfrac{1}{30}$"
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "w": "$\\dfrac{7}{30}$",
       "r": "Add and subtract.",
       "m": "A1"
      },
      {
       "k": "The numbers are $6, 10, 12, 18, 20, 24, 30$: seven numbers."
      }
     ],
     "ans": "$\\dfrac{7}{30}$"
    }
   ],
   "marks": 6,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-f7",
   "type": "frq",
   "level": "Advanced",
   "title": "Lights on the way",
   "stem": "Ploy passes two traffic lights that are not linked. The first is green with probability $0.45$, the second with probability $0.6$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that both are green.",
     "sol": [
      {
       "p": "The lights are not linked, so take them as independent."
      },
      {
       "w": "$0.45 \\times 0.6$",
       "r": "Multiply the two probabilities.",
       "m": "M1",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         ""
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "w": "$= 0.27$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "It is less than each of the two probabilities, as it must be."
      }
     ],
     "ans": "$0.27$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the probability that exactly one is green.",
     "sol": [
      {
       "p": "There are two ways: only the first is green, or only the second."
      },
      {
       "w": "$0.45 \\times 0.4 = 0.18$",
       "r": "First green, second not.",
       "m": "M1",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         ""
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "w": "$0.55 \\times 0.6 = 0.33$",
       "r": "First not green, second green.",
       "m": "M1"
      },
      {
       "w": "$0.18 + 0.33 = 0.51$",
       "r": "Add, since both ways cannot happen together.",
       "m": "A1",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "k": "None green: $0.55 \\times 0.4 = 0.22$. Then $0.27 + 0.51 + 0.22 = 1$."
      }
     ],
     "ans": "$0.51$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The city links the lights. Ploy now finds both green on $108$ of $300$ days, and each light is green as often as before. Are the lights still independent?",
     "sol": [
      {
       "p": "Compare the new proportion with the product from part (a)."
      },
      {
       "w": "$\\dfrac{108}{300} = 0.36$",
       "r": "Estimate the new joint probability.",
       "m": "A1",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "w": "It is much more than $0.27$ over many days, so the lights are no longer independent",
       "r": "Compare and conclude.",
       "m": "A1",
       "rules": [
        [
         "Test for independence",
         "$P(A \\mid B) = P(A)$",
         ""
        ]
       ],
       "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
      },
      {
       "k": "The second light is now green on $\\dfrac{0.36}{0.45} = 0.8$ of the days when the first is green, not $0.6$."
      }
     ],
     "ans": "No: $0.36$ is much more than $0.27$"
    }
   ],
   "marks": 7,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Two factories",
   "stem": "Factory A makes $65\\%$ of the phones of a company, and Factory B makes the rest. $4\\%$ of the phones from A and $10\\%$ of those from B have a scratch.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that a phone comes from B and has a scratch.",
     "sol": [
      {
       "p": "Follow the path \"B, scratch\"."
      },
      {
       "w": "$0.35 \\times 0.10$",
       "r": "$35\\%$ of the phones come from B.",
       "m": "M1",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         ""
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "w": "$= 0.035$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Of $1000$ phones, $350$ come from B, and $35$ of these have a scratch."
      }
     ],
     "ans": "$0.035$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a phone has a scratch.",
     "sol": [
      {
       "p": "Add the path through A."
      },
      {
       "w": "$0.65 \\times 0.04 + 0.035$",
       "r": "Both paths end in \"scratch\".",
       "m": "M1",
       "rules": [
        [
         "Paths of a tree diagram",
         "multiply along a path, add the paths that count",
         ""
        ]
       ],
       "y": "Along a path all steps happen, and different paths cannot happen together."
      },
      {
       "w": "$= 0.026 + 0.035 = 0.061$",
       "r": "Add.",
       "m": "A1"
      },
      {
       "f": "[[tree A 0.65 > Scratch 0.04, None 0.96 | B 0.35 > Scratch 0.1, None 0.9 | ends 0.026 0.624 0.035 0.315]]",
       "c": "The first and the third path count."
      },
      {
       "k": "$0.061$ lies between $4\\%$ and $10\\%$."
      }
     ],
     "ans": "$0.061$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A phone has a scratch. Find the probability that it comes from B, to $4$ decimal places.",
     "sol": [
      {
       "p": "The scratch is known, so divide by the answer to (b)."
      },
      {
       "w": "$\\dfrac{0.035}{0.061}$",
       "r": "Put the path through B on top.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.5738$ $(0.573770\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "B makes only $35\\%$ of the phones but more than half of the scratched ones, because its rate is higher."
      }
     ],
     "ans": "$0.5738$"
    }
   ],
   "marks": 6,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Bikes and helmets",
   "stem": "A police officer watches $125$ people on bikes.\n\n| ¦ Helmet ¦ No helmet ¦ Total\n| Adult ¦ $36$ ¦ $44$ ¦ $80$\n| Child ¦ $27$ ¦ $18$ ¦ $45$\n| Total ¦ $63$ ¦ $62$ ¦ $125$",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Find the probability that a person on a bike has a helmet.",
     "sol": [
      {
       "p": "There is no condition, so use the whole table."
      },
      {
       "w": "$\\dfrac{63}{125} = 0.504$",
       "r": "Divide the column total by all people.",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "Almost the same number have no helmet, so a value near one half is right."
      }
     ],
     "ans": "$0.504$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $P(\\text{helmet} \\mid \\text{adult})$ and $P(\\text{helmet} \\mid \\text{child})$.",
     "sol": [
      {
       "p": "Each row is a new whole."
      },
      {
       "w": "$\\dfrac{36}{80} = 0.45$",
       "r": "Use the row for adults.",
       "m": "A1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$\\dfrac{27}{45} = 0.6$",
       "r": "Use the row for children.",
       "m": "A1"
      },
      {
       "k": "The answer to (a), $0.504$, lies between the two values."
      }
     ],
     "ans": "$0.45$ and $0.6$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A person has a helmet. Find the probability that this person is a child, to $3$ significant figures.",
     "sol": [
      {
       "p": "Now the column \"Helmet\" is the whole."
      },
      {
       "w": "$\\dfrac{27}{63}$",
       "r": "Divide the children by all people with a helmet.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.429$ $(0.428571\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "Children are more likely to have a helmet, but there are more adults, so less than half is possible."
      }
     ],
     "ans": "$0.429$"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A swimming club",
   "stem": "A swimming club has $10$ members, $6$ girls and $4$ boys.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The club chooses a captain and a helper. One person cannot have both jobs. In how many ways can this be done?",
     "sol": [
      {
       "p": "The two jobs are different, so the order matters."
      },
      {
       "w": "${}_{10}P_{2} = 10 \\times 9$",
       "r": "$10$ choices for the captain, then $9$ for the helper.",
       "m": "M1",
       "rules": [
        [
         "Permutations formula",
         "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
         "$n = 10$, $r = 2$"
        ]
       ],
       "y": "There is one choice fewer for each new place."
      },
      {
       "w": "$= 90$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "Each pair of people can share the jobs in $2$ ways. There are $45$ pairs, and $45 \\times 2 = 90$."
      }
     ],
     "ans": "$90$ ways"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The club chooses $3$ members to clean the pool. In how many ways can this be done?",
     "sol": [
      {
       "p": "All three do the same work, so the order does not matter."
      },
      {
       "w": "${}_{10}C_{3} = \\dfrac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1}$",
       "r": "Divide the arrangements by $3!$.",
       "m": "M1",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$n = 10$, $r = 3$"
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "w": "$= 120$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Choosing $3$ to clean is choosing $7$ to rest, and ${}_{10}C_{7} = 120$."
      }
     ],
     "ans": "$120$ ways"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The $3$ members are chosen at random. Find the probability that all three are girls.",
     "sol": [
      {
       "p": "Count the groups with girls only, then divide by all the groups."
      },
      {
       "w": "${}_{6}C_{3} = 20$",
       "r": "Choose $3$ of the $6$ girls.",
       "m": "M1",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$n = 6$, $r = 3$"
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "w": "$\\dfrac{20}{120} = \\dfrac16$",
       "r": "Divide by the answer to (b).",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         "$20$ of $120$ groups"
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "One after another: $\\dfrac{6}{10} \\times \\dfrac{5}{9} \\times \\dfrac{4}{8} = \\dfrac{120}{720} = \\dfrac16$."
      }
     ],
     "ans": "$\\dfrac16$, about $0.167$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "The club orders shirts. A shirt has one of $5$ colors and one of $4$ sizes. Can all $10$ members have different shirts? Explain.",
     "sol": [
      {
       "p": "Count the different shirts, then compare with the number of members."
      },
      {
       "w": "$5 \\times 4 = 20$ different shirts",
       "r": "Every color goes with every size.",
       "m": "M1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$5$ ways, then $4$ ways"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "Yes, because $20$ is greater than $10$",
       "r": "There are more kinds of shirt than members.",
       "m": "A1"
      },
      {
       "k": "Three colors alone give $3 \\times 4 = 12$ shirts, which is enough for $10$ members."
      }
     ],
     "ans": "Yes: there are $20$ different shirts"
    }
   ],
   "marks": 8,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "c8-a-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "The new drink",
   "stem": "A café gives $240$ guests a free cup of a new drink and asks if they like it.\n\n| ¦ Likes it ¦ Does not like it ¦ Total\n| Student ¦ $81$ ¦ $27$ ¦ $108$\n| Teacher ¦ $75$ ¦ $57$ ¦ $132$\n| Total ¦ $156$ ¦ $84$ ¦ $240$",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Estimate the probability that a guest likes the drink.",
     "sol": [
      {
       "p": "Use the proportion for all the guests."
      },
      {
       "w": "$\\dfrac{156}{240} = 0.65$",
       "r": "Divide those who like it by all guests.",
       "m": "A1",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "k": "$\\dfrac{84}{240} = 0.35$ is the rest."
      }
     ],
     "ans": "$0.65$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a student likes it. Compare it with (a).",
     "sol": [
      {
       "p": "Use only the row for students."
      },
      {
       "w": "$\\dfrac{81}{108} = 0.75$",
       "r": "Divide within the row.",
       "m": "A1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "It is greater than $0.65$",
       "r": "Compare.",
       "m": "A1"
      },
      {
       "k": "Three of four students like it, since $3 \\times 27 = 81$."
      }
     ],
     "ans": "$0.75$, more than $0.65$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Are \"student\" and \"likes it\" independent for these guests? Explain.",
     "sol": [
      {
       "p": "Use the two values from (a) and (b)."
      },
      {
       "w": "$P(\\text{likes it} \\mid \\text{student}) \\ne P(\\text{likes it})$",
       "r": "Compare $0.75$ with $0.65$.",
       "m": "M1",
       "rules": [
        [
         "Test for independence",
         "$P(A \\mid B) = P(A)$",
         ""
        ]
       ],
       "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
      },
      {
       "w": "They are not independent. Students like the drink more often",
       "r": "Conclude in context.",
       "m": "A1"
      },
      {
       "k": "For independent events, $0.65 \\times 108 \\approx 70$ students would like it, not $81$."
      }
     ],
     "ans": "Not independent"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Two of the $240$ guests are chosen at random for a prize, one after the other. Find the probability that both like the drink, to $4$ decimal places.",
     "sol": [
      {
       "p": "The second guest is chosen from those who are left."
      },
      {
       "w": "$\\dfrac{156}{240} \\times \\dfrac{155}{239}$",
       "r": "One guest fewer in both numbers.",
       "m": "M1",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         ""
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "w": "$= 0.4215$ $(0.421548\\ldots)$",
       "r": "Multiply and round.",
       "m": "A1"
      },
      {
       "k": "Since the group is large, $0.65^2 = 0.4225$ is almost the same."
      }
     ],
     "ans": "$0.4215$"
    }
   ],
   "marks": 7,
   "pages": [
    7,
    9
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "c8-b-s-m1",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A quiz has $4$ questions, and each question has $3$ options. In how many ways can a student answer all the questions?",
   "opts": [
    {
     "t": "$24$",
     "fb": "The same option can be used again in the next question.",
     "ok": false,
     "y": "Used $4 \\times 3 \\times 2 \\times 1$."
    },
    {
     "t": "$81$",
     "fb": "$3 \\times 3 \\times 3 \\times 3$.",
     "ok": true
    },
    {
     "t": "$12$",
     "fb": "The choices at each step are multiplied, not added.",
     "ok": false,
     "y": "Used $4 \\times 3$."
    },
    {
     "t": "$64$",
     "fb": "There are $4$ steps with $3$ ways each.",
     "ok": false,
     "y": "Used $4^3$ in place of $3^4$."
    }
   ],
   "sol": [
    {
     "p": "Each question is one step, and each step has $3$ ways. There are $4$ steps."
    },
    {
     "w": "$3 \\times 3 \\times 3 \\times 3 = 81$",
     "r": "Multiply the ways for the four questions.",
     "rules": [
      [
       "Multiplication principle",
       "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
       "$3$ ways at each step"
      ]
     ],
     "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
    },
    {
     "k": "Two questions can be answered in $9$ ways, so four questions can be answered in $9 \\times 9 = 81$ ways."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A museum has $9$ paintings and hangs $4$ of them in a row. How many ways are there?",
   "opts": [
    {
     "t": "$6561$",
     "fb": "One painting cannot hang in two places.",
     "ok": false,
     "y": "Used $9^4$."
    },
    {
     "t": "$126$",
     "fb": "Different orders in the row count as different ways.",
     "ok": false,
     "y": "Used ${}_{9}C_{4}$."
    },
    {
     "t": "$24$",
     "fb": "This is the number of orders of $4$ chosen paintings.",
     "ok": false,
     "y": "Did not choose the paintings."
    },
    {
     "t": "$3024$",
     "fb": "$9 \\times 8 \\times 7 \\times 6$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A row has a first and a last place, so the order matters. A painting is used once."
    },
    {
     "w": "${}_{9}P_{4} = 9 \\times 8 \\times 7 \\times 6 = 3024$",
     "r": "Four factors for four places.",
     "rules": [
      [
       "Permutations formula",
       "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
       "$n = 9$, $r = 4$"
      ]
     ],
     "y": "There is one choice fewer for each new place."
    },
    {
     "k": "Choose the paintings in $126$ ways, then order them in $24$ ways: $126 \\times 24 = 3024$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which question needs a combination?",
   "opts": [
    {
     "t": "How many ways are there to put $9$ photos in a row?",
     "fb": "A row has an order.",
     "ok": false,
     "y": "Did not see that the order matters."
    },
    {
     "t": "How many codes of $3$ digits are there, if digits may repeat?",
     "fb": "The order matters, and a digit can be used again.",
     "ok": false,
     "y": "Took a code for a group."
    },
    {
     "t": "How many ways are there to give first, second and third prize to $9$ runners?",
     "fb": "First and second place are different results.",
     "ok": false,
     "y": "Did not see that the order matters."
    },
    {
     "t": "How many ways are there to choose $3$ of $9$ ice cream flavors for a bowl?",
     "fb": "The bowl is the same in any order.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Swap two of the chosen things. If the result is the same, the order does not matter."
    },
    {
     "w": "${}_{9}C_{3} = 84$ bowls",
     "r": "Mango, lime and coconut is the same bowl as lime, coconut and mango.",
     "rules": [
      [
       "Combinations formula",
       "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
       "$n = 9$, $r = 3$"
      ]
     ],
     "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
    },
    {
     "k": "For the three prizes there are ${}_{9}P_{3} = 504$ ways, which is $6$ times as many."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "Two fair dice are rolled. You want the probability that the two numbers are different. What is the fastest way?",
   "opts": [
    {
     "t": "Multiply $\\dfrac56$ by $\\dfrac56$",
     "fb": "This is \"no six\" with two dice.",
     "ok": false,
     "y": "Used a product that answers another question."
    },
    {
     "t": "List all $30$ outcomes with different numbers",
     "fb": "It works, but it takes long.",
     "ok": false,
     "y": "Did not use the opposite event."
    },
    {
     "t": "Use $\\dfrac12$, because they are equal or different",
     "fb": "Two cases need not be equally likely.",
     "ok": false,
     "y": "Took two outcomes as equally likely."
    },
    {
     "t": "Find the probability of equal numbers and subtract it from $1$",
     "fb": "Only $6$ outcomes to count.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Compare the sizes of the event and its opposite. Count the smaller one."
    },
    {
     "w": "$P(\\text{equal}) = \\dfrac{6}{36} = \\dfrac16$",
     "r": "Count $1$ and $1$, $2$ and $2$, up to $6$ and $6$.",
     "rules": [
      [
       "Equally likely outcomes",
       "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
       ""
      ]
     ],
     "y": "Each outcome has the same share of the total $1$, so counting them is enough."
    },
    {
     "w": "$1 - \\dfrac16 = \\dfrac56$",
     "r": "Take the opposite event.",
     "rules": [
      [
       "Complement rule",
       "$P(\\text{not } A) = 1 - P(A)$",
       ""
      ]
     ],
     "y": "$A$ either happens or it does not, so the two chances add to $1$."
    },
    {
     "k": "Whatever the first die shows, $5$ of $6$ numbers on the second die are different."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-m5",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A game wins with probability $0.3$. You simulate it many times. Which statement is most likely to be true?",
   "opts": [
    {
     "t": "After $10$ games, there are exactly $3$ wins.",
     "fb": "Short runs can differ a lot.",
     "ok": false,
     "y": "Took the long run for a promise about $10$ games."
    },
    {
     "t": "After $5000$ games, there are exactly $1500$ wins.",
     "fb": "The count hardly ever fits exactly.",
     "ok": false,
     "y": "Took \"close to\" for \"equal to\"."
    },
    {
     "t": "After $5000$ games, the proportion of wins is close to $0.3$.",
     "fb": "The proportion settles in the long run.",
     "ok": true
    },
    {
     "t": "After $4$ losses in a row, the next game wins with a probability above $0.3$.",
     "fb": "The game does not remember.",
     "ok": false,
     "y": "Expected a win to be due."
    }
   ],
   "sol": [
    {
     "p": "Look for a statement about a proportion in many trials."
    },
    {
     "w": "The proportion gets closer to $0.3$",
     "r": "More trials make it more stable.",
     "rules": [
      [
       "Law of large numbers",
       "with more and more trials, the proportion gets closer to the probability",
       ""
      ]
     ],
     "y": "Early streaks are not paid back. They only count for less and less among many trials."
    },
    {
     "k": "$1480$ wins in $5000$ games would give $0.296$, close to $0.3$ but not exact."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-m6",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "[[venn Swim Run | 0.31 | 0.24 | 0.27 | 0.18]]\n\nThe diagram shows the probabilities for a member of a sports club. What is the probability that a member swims or runs?",
   "opts": [
    {
     "t": "$0.82$",
     "fb": "All three regions inside the circles.",
     "ok": true
    },
    {
     "t": "$0.58$",
     "fb": "Members who do both belong to \"or\" as well.",
     "ok": false,
     "y": "Left out the overlap."
    },
    {
     "t": "$1.06$",
     "fb": "The overlap was counted twice.",
     "ok": false,
     "y": "Added $0.55$ and $0.51$ without subtracting."
    },
    {
     "t": "$0.24$",
     "fb": "This is \"swims and runs\".",
     "ok": false,
     "y": "Mixed up \"or\" and \"and\"."
    }
   ],
   "sol": [
    {
     "p": "Add the regions that lie in at least one circle."
    },
    {
     "w": "$0.31 + 0.24 + 0.27 = 0.82$",
     "r": "Each region counts once.",
     "rules": [
      [
       "Regions of a Venn diagram",
       "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
       ""
      ]
     ],
     "y": "Each outcome lies in exactly one region."
    },
    {
     "k": "The rule gives the same: $0.55 + 0.51 - 0.24 = 0.82$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A basket has $4$ apples and $6$ pears. Two pieces are taken one after the other. In which case are \"first is an apple\" and \"second is an apple\" independent?",
   "opts": [
    {
     "t": "The first piece does not go back.",
     "fb": "Then $3$ or $4$ apples are left.",
     "ok": false,
     "y": "Did not see that the basket changes."
    },
    {
     "t": "In neither case",
     "fb": "If it goes back, nothing changes.",
     "ok": false,
     "y": "Thought that two draws always affect each other."
    },
    {
     "t": "In both cases",
     "fb": "Without putting it back, the first piece changes the chance.",
     "ok": false,
     "y": "Thought that random always means independent."
    },
    {
     "t": "The first piece goes back before the second is taken.",
     "fb": "The basket is the same for both.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Ask if the first piece changes the basket for the second one."
    },
    {
     "w": "With putting back: $\\dfrac{4}{10}$ both times",
     "r": "Same chance, so independent.",
     "rules": [
      [
       "Test for independence",
       "$P(A \\mid B) = P(A)$",
       ""
      ]
     ],
     "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
    },
    {
     "k": "Without putting back, the second chance is $\\dfrac39$ after an apple and $\\dfrac49$ after a pear."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "[[tree Sunny 0.6 > Picnic 0.7, None 0.3 | Cloudy 0.4 > Picnic 0.2, None 0.8]]\n\nWhat does the number $0.2$ in the tree tell you?",
   "opts": [
    {
     "t": "If there is a picnic, the probability of clouds is $0.2$.",
     "fb": "The condition comes first in the tree.",
     "ok": false,
     "y": "Read the tree from right to left."
    },
    {
     "t": "If it is cloudy, the probability of a picnic is $0.2$.",
     "fb": "It stands behind \"cloudy\".",
     "ok": true
    },
    {
     "t": "The probability of a picnic is $0.2$.",
     "fb": "Both paths to \"picnic\" are needed for that.",
     "ok": false,
     "y": "Left out the condition."
    },
    {
     "t": "The probability of a cloudy day with a picnic is $0.2$.",
     "fb": "That is $0.4 \\times 0.2 = 0.08$.",
     "ok": false,
     "y": "Took a branch for a whole path."
    }
   ],
   "sol": [
    {
     "p": "Find the start of the branch. It shows what has already happened."
    },
    {
     "w": "$P(\\text{picnic} \\mid \\text{cloudy}) = 0.2$",
     "r": "The branch starts at \"cloudy\".",
     "rules": [
      [
       "General multiplication rule",
       "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
       ""
      ]
     ],
     "y": "Take the share with $A$, then the share of those that also has $B$."
    },
    {
     "k": "The probability of a picnic on any day is $0.42 + 0.08 = 0.5$, a different number."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Of the people who buy a ticket online, $30\\%$ are under $20$. Of the people under $20$ who buy a ticket, $85\\%$ buy it online. Which statement is right?",
   "opts": [
    {
     "t": "$P(\\text{under } 20 \\mid \\text{online}) = 0.85$",
     "fb": "This one is $0.30$.",
     "ok": false,
     "y": "Swapped the event and the condition."
    },
    {
     "t": "$P(\\text{online} \\mid \\text{under } 20) = 0.85$",
     "fb": "The age group is the condition.",
     "ok": true
    },
    {
     "t": "$P(\\text{online and under } 20) = 0.85$",
     "fb": "The $85\\%$ are counted within one age group.",
     "ok": false,
     "y": "Read a conditional probability as a joint one."
    },
    {
     "t": "$30\\%$ of the people under $20$ buy online.",
     "fb": "It is $85\\%$.",
     "ok": false,
     "y": "Read the first sentence in the wrong direction."
    }
   ],
   "sol": [
    {
     "p": "After \"of the people...\" comes the condition."
    },
    {
     "w": "\"Of the people under $20$\": the condition is \"under $20$\"",
     "r": "Write it after the bar.",
     "rules": [
      [
       "Conditional probability rule",
       "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
       ""
      ]
     ],
     "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
    },
    {
     "k": "With $300$ online buyers, $90$ are under $20$. These $90$ are $85\\%$ of about $106$ young buyers, so both percents can be true."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Making a bracelet",
   "stem": "A shop makes bracelets. You choose one of $6$ strings, one of $5$ stones and one of $2$ clips.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many different bracelets are possible?",
     "sol": [
      {
       "p": "There are three steps, with one choice at each step."
      },
      {
       "w": "$6 \\times 5 \\times 2$",
       "r": "String, stone, clip.",
       "m": "M1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$6$, $5$ and $2$ ways"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "$= 60$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "With one clip there are $6 \\times 5 = 30$ bracelets, and the other clip gives $30$ more."
      }
     ],
     "ans": "$60$ bracelets"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many of these bracelets have a blue string or a red string?",
     "sol": [
      {
       "p": "Only $2$ of the $6$ strings fit. The other steps do not change."
      },
      {
       "w": "$2 \\times 5 \\times 2$",
       "r": "Two ways for the string.",
       "m": "M1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$2$, $5$ and $2$ ways"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "$= 20$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "Two of six strings is one third, and $\\dfrac{60}{3} = 20$."
      }
     ],
     "ans": "$20$ bracelets"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A bracelet is chosen at random. Find the probability that it has the green stone. Give your answer as a percent.",
     "sol": [
      {
       "p": "Fix the stone and count. Then divide by all the bracelets."
      },
      {
       "w": "$6 \\times 1 \\times 2 = 12$",
       "r": "One way for the stone.",
       "m": "M1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$6$, $1$ and $2$ ways"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "$\\dfrac{12}{60} = 0.2 = 20\\%$",
       "r": "Divide by the answer to (a).",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         "$12$ of $60$"
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "The green stone is one of $5$ stones, and $\\dfrac15 = 20\\%$."
      }
     ],
     "ans": "$20\\%$"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Photo in a row",
   "stem": "$8$ students, $3$ from Grade 9 and $5$ from Grade 10, stand in a row for a photo.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "In how many orders can they stand?",
     "sol": [
      {
       "p": "All eight are used, and the order matters."
      },
      {
       "w": "$8! = 40\\,320$",
       "r": "Arrange eight people.",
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
       "k": "It is $8$ times the number for seven people, $5040$."
      }
     ],
     "ans": "$40\\,320$ orders"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "In how many orders do the $3$ Grade 9 students stand first, before all the others?",
     "sol": [
      {
       "p": "Arrange the two groups one after the other."
      },
      {
       "w": "Grade 9: $3! = 6$",
       "r": "Fill the first three places.",
       "m": "M1",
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
       "w": "Grade 10: $5! = 120$",
       "r": "Fill the other five places.",
       "m": "M1"
      },
      {
       "w": "$6 \\times 120 = 720$",
       "r": "Each order of one group goes with each order of the other.",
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
       "k": "Place by place: $3 \\times 2 \\times 1 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1$."
      }
     ],
     "ans": "$720$ orders"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "They stand in a random order. Find the probability of the event in (b), to $4$ decimal places.",
     "sol": [
      {
       "p": "Divide the orders that count by all orders."
      },
      {
       "w": "$\\dfrac{720}{40\\,320}$",
       "r": "Use parts (a) and (b).",
       "m": "M1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "w": "$= 0.0179$ $(0.017857\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "The three places of Grade 9 are one of ${}_{8}C_{3} = 56$ groups of places, and $\\dfrac{1}{56}$ is the same."
      }
     ],
     "ans": "$0.0179$"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Team for a quiz",
   "stem": "$9$ students want to take part in a quiz, $4$ boys and $5$ girls. A team of $3$ is chosen at random.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "How many teams are possible?",
     "sol": [
      {
       "p": "A team is a group without an order."
      },
      {
       "w": "${}_{9}C_{3} = 84$",
       "r": "Choose $3$ of the $9$ students.",
       "m": "A1",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         ""
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "k": "$\\dfrac{9 \\times 8 \\times 7}{3!} = \\dfrac{504}{6}$."
      }
     ],
     "ans": "$84$ teams"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that the team has only girls, to $4$ decimal places.",
     "sol": [
      {
       "p": "All three must come from the $5$ girls."
      },
      {
       "w": "$\\dfrac{{}_{5}C_{3}}{84} = \\dfrac{10}{84}$",
       "r": "Count the teams with girls only.",
       "m": "M1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "w": "$= 0.1190$ $(0.119047\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "Student by student: $\\dfrac59 \\times \\dfrac48 \\times \\dfrac37 = \\dfrac{60}{504}$, the same value."
      }
     ],
     "ans": "$0.1190$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the probability that the team has more boys than girls, to $4$ decimal places.",
     "sol": [
      {
       "p": "This means $2$ boys and $1$ girl, or $3$ boys."
      },
      {
       "w": "${}_{4}C_{2} \\times 5 + {}_{4}C_{3} = 30 + 4 = 34$",
       "r": "Count the teams of both kinds and add.",
       "m": "M1",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         ""
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "w": "$\\dfrac{34}{84}$",
       "r": "Divide by all the teams.",
       "m": "M1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "w": "$= 0.4048$ $(0.404761\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "Teams with more girls: ${}_{5}C_{2} \\times 4 + 10 = 50$, and $34 + 50 = 84$."
      }
     ],
     "ans": "$0.4048$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A coin and a spinner",
   "stem": "A fair coin is tossed, and a spinner with the equal parts $1$, $2$, $3$, $4$, $5$ is spun. For heads (H), the score is double the number. For tails (T), the score is the number.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show all the scores in a table.",
     "sol": [
      {
       "p": "Use one row for each side of the coin and one column for each number."
      },
      {
       "w": "heads: $2, 4, 6, 8, 10$",
       "r": "Double each number.",
       "m": "A1"
      },
      {
       "w": "tails: $1, 2, 3, 4, 5$",
       "r": "Keep each number.",
       "m": "A1"
      },
      {
       "f": "| ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| H ¦ $2$ ¦ $4$ ¦ $6$ ¦ $8$ ¦ $10$\n| T ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$",
       "c": ""
      },
      {
       "k": "The table has $2 \\times 5 = 10$ cells, one for each outcome."
      }
     ],
     "ans": "Heads: $2, 4, 6, 8, 10$. Tails: $1, 2, 3, 4, 5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that the score is $4$ or more. Give your answer as a fraction and as a percent.",
     "sol": [
      {
       "p": "All $10$ cells are equally likely. Count the cells with $4$ or more."
      },
      {
       "w": "$\\dfrac{6}{10}$",
       "r": "The cells are $4, 6, 8, 10$ for heads and $4, 5$ for tails.",
       "m": "M1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         "$6$ of $10$ outcomes"
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "w": "$= \\dfrac35 = 60\\%$",
       "r": "Simplify, then write a percent.",
       "m": "A1"
      },
      {
       "k": "The other scores are $2$ for heads and $1, 2, 3$ for tails. That is $4$ of $10$, or $40\\%$."
      }
     ],
     "ans": "$\\dfrac35 = 60\\%$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The game is played $80$ times. How many times do you expect a score of $4$ or more?",
     "sol": [
      {
       "p": "Multiply the number of games by the probability."
      },
      {
       "w": "$80 \\times 0.6$",
       "r": "Use the answer to (b).",
       "m": "M1",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$n = 80$, $p = 0.6$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "w": "$= 48$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "Six of every $10$ games is $8 \\times 6 = 48$ of $80$ games."
      }
     ],
     "ans": "$48$ times"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Buttons that fall",
   "stem": "A button can land with its flat side up or down. In a class, each student drops one button $25$ times. The graph shows the proportion of \"flat side up\" for all drops together.\n\n[[scatter 0 600 100 0.2 0.7 0.1 | dots 25,0.56 50,0.48 75,0.44 100,0.46 150,0.4 200,0.427 250,0.42 300,0.41 350,0.417 400,0.413 450,0.42 500,0.414 550,0.416 600,0.415 | xl Number of drops | yl Proportion flat side up]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe how the proportion changes.",
     "sol": [
      {
       "p": "Compare the left part of the graph with the right part."
      },
      {
       "w": "At first the proportion jumps, from $0.56$ down to $0.40$",
       "r": "Describe the first drops.",
       "m": "A1"
      },
      {
       "w": "After about $300$ drops it stays close to $0.41$ or $0.42$",
       "r": "Describe the later drops.",
       "m": "A1",
       "rules": [
        [
         "Law of large numbers",
         "with more and more trials, the proportion gets closer to the probability",
         ""
        ]
       ],
       "y": "Early streaks are not paid back. They only count for less and less among many trials."
      },
      {
       "k": "One new drop changes a proportion of $25$ drops a lot, but hardly changes one of $600$."
      }
     ],
     "ans": "It jumps at first and then settles near $0.415$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "After $600$ drops, $249$ had the flat side up. Estimate the probability.",
     "sol": [
      {
       "p": "Use all the drops."
      },
      {
       "w": "$\\dfrac{249}{600} = 0.415$",
       "r": "Divide by the number of drops.",
       "m": "A1",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "k": "This is the height of the last point."
      }
     ],
     "ans": "$0.415$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Nan's own $25$ drops gave $0.56$. Nan says, \"Our class made a mistake.\" Reply.",
     "sol": [
      {
       "p": "Think about how much a proportion can change in $25$ drops."
      },
      {
       "w": "$0.56$ is $14$ of $25$ drops, and about $10$ were expected",
       "r": "Compare the counts.",
       "m": "A1"
      },
      {
       "w": "A difference of about $4$ in such a small number of drops can happen by chance",
       "r": "Reply to Nan.",
       "m": "R1",
       "rules": [
        [
         "Long-run proportion",
         "a probability is the proportion of times an event happens over many, many trials",
         ""
        ]
       ],
       "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
      },
      {
       "k": "$0.415 \\times 25 = 10.375$."
      }
     ],
     "ans": "No mistake is needed; $25$ drops vary a lot"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Two problems with a car",
   "stem": "For used cars at a dealer, $P(\\text{scratch}) = 0.42$, $P(\\text{worn tires}) = 0.25$ and $P(\\text{scratch or worn tires}) = 0.52$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that a car has both problems.",
     "sol": [
      {
       "p": "Three of the four numbers in the addition rule are known."
      },
      {
       "w": "$0.52 = 0.42 + 0.25 - P(\\text{both})$",
       "r": "Put the values into the rule.",
       "m": "M1",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         ""
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "w": "$P(\\text{both}) = 0.15$",
       "r": "Solve for the overlap.",
       "m": "A1"
      },
      {
       "k": "It is less than both $0.42$ and $0.25$, as an overlap must be."
      }
     ],
     "ans": "$0.15$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Draw a Venn diagram.",
     "sol": [
      {
       "p": "Fill the overlap from (a), then the two sides, then the outside."
      },
      {
       "w": "Scratch only: $0.27$, tires only: $0.10$, neither: $0.48$",
       "r": "Subtract $0.15$ from each event, and $0.52$ from $1$.",
       "m": "M1",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         ""
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "w": "[[venn Scratch Tires | 0.27 | 0.15 | 0.1 | 0.48]]",
       "r": "Write in the probabilities.",
       "m": "A1"
      },
      {
       "k": "$0.27 + 0.15 + 0.10 + 0.48$ is $1$."
      }
     ],
     "ans": "Regions $0.27$, $0.15$, $0.10$ and $0.48$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A buyer accepts at most one of the two problems. Find the probability that a car is fine for this buyer.",
     "sol": [
      {
       "p": "\"At most one\" leaves out only the overlap."
      },
      {
       "w": "$1 - 0.15$",
       "r": "Take the opposite of \"both\".",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         ""
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$= 0.85$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Adding the other three regions gives $0.27 + 0.10 + 0.48 = 0.85$."
      }
     ],
     "ans": "$0.85$"
    }
   ],
   "marks": 6,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-f7",
   "type": "frq",
   "level": "Advanced",
   "title": "Two phone chargers",
   "stem": "Som has two chargers that work independently. The old one works with probability $0.7$, and the new one works with probability $0.95$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that both chargers work.",
     "sol": [
      {
       "p": "The chargers do not affect each other, so multiply."
      },
      {
       "w": "$0.7 \\times 0.95$",
       "r": "Old charger and new charger.",
       "m": "M1",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         "$0.7$ and $0.95$"
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "w": "$= 0.665$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "It is a little less than $0.7$, because the new charger almost always works."
      }
     ],
     "ans": "$0.665$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the probability that at least one charger works.",
     "sol": [
      {
       "p": "\"At least one\" is the opposite of \"none\". Find the probability that both fail."
      },
      {
       "w": "$1 - 0.7 = 0.3$ and $1 - 0.95 = 0.05$",
       "r": "Each charger works or fails.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "$0.7$ and $0.95$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$0.3 \\times 0.05 = 0.015$",
       "r": "Both fail.",
       "m": "M1",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         "$0.3$ and $0.05$"
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "w": "$1 - 0.015 = 0.985$",
       "r": "Take the opposite event.",
       "m": "A1"
      },
      {
       "k": "Exactly one works with probability $0.7 \\times 0.05 + 0.3 \\times 0.95 = 0.32$, and $0.665 + 0.32 = 0.985$."
      }
     ],
     "ans": "$0.985$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Som plugs both chargers into one power strip. Now both work on $120$ of $200$ days, and each charger works as often as before. Are they still independent? Explain.",
     "sol": [
      {
       "p": "Compare the share of days when both work with the product from (a)."
      },
      {
       "w": "$\\dfrac{120}{200} = 0.6$",
       "r": "Write the count as a decimal.",
       "m": "M1",
       "rules": [
        [
         "Experimental probability",
         "$\\dfrac{\\text{times it happened}}{\\text{number of trials}}$",
         "$120$ of $200$ days"
        ]
       ],
       "y": "Results from trials estimate the chance, and more trials give a steadier estimate."
      },
      {
       "w": "No, because $0.6$ is well below $0.665$",
       "r": "For independent events the two values are about equal.",
       "m": "A1",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         "expected value $0.665$"
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "k": "Independent chargers would both work on about $200 \\times 0.665 = 133$ days, not $120$."
      }
     ],
     "ans": "No: $0.6$ is not close to $0.665$"
    }
   ],
   "marks": 7,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Two doctors",
   "stem": "A clinic has two doctors. $55\\%$ of the patients see Dr. Lin, the others see Dr. Suda. $12\\%$ of Dr. Lin's patients and $20\\%$ of Dr. Suda's patients come back within a week.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Draw a tree diagram.",
     "sol": [
      {
       "p": "First branch: the doctor. Second branch: does the patient come back?"
      },
      {
       "w": "Dr. Suda: $0.45$. Not back: $0.88$ and $0.80$",
       "r": "Each pair of branches makes $1$.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         ""
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "[[tree Lin 0.55 > Back 0.12, Not_back 0.88 | Suda 0.45 > Back 0.2, Not_back 0.8]]",
       "r": "Write the values on the branches.",
       "m": "A1"
      },
      {
       "k": "The second branches differ, so \"doctor\" and \"back\" are not independent."
      }
     ],
     "ans": "A tree with $0.55, 0.45$, then $0.12, 0.88$ and $0.20, 0.80$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a patient comes back within a week.",
     "sol": [
      {
       "p": "Two paths end in \"back\"."
      },
      {
       "w": "$0.55 \\times 0.12 + 0.45 \\times 0.20$",
       "r": "Multiply along the paths and add.",
       "m": "M1",
       "rules": [
        [
         "Paths of a tree diagram",
         "multiply along a path, add the paths that count",
         ""
        ]
       ],
       "y": "Along a path all steps happen, and different paths cannot happen together."
      },
      {
       "w": "$= 0.066 + 0.09 = 0.156$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "The mean of $12\\%$ and $20\\%$ is $16\\%$. The result is a bit less, since Dr. Lin has more patients."
      }
     ],
     "ans": "$0.156$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A patient comes back. Find the probability that this patient saw Dr. Lin, to $3$ significant figures.",
     "sol": [
      {
       "p": "\"Back\" is known. Take the share of Dr. Lin's path."
      },
      {
       "w": "$\\dfrac{0.066}{0.156}$",
       "r": "Divide the path by the answer to (b).",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.423$ $(0.423076\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "It is lower than $0.55$, because Dr. Lin's patients come back less often."
      }
     ],
     "ans": "$0.423$"
    }
   ],
   "marks": 6,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Subjects and homework",
   "stem": "A school asks $180$ students which homework they do first.\n\n| ¦ Math ¦ English ¦ Science ¦ Total\n| Grade 8 ¦ $42$ ¦ $30$ ¦ $12$ ¦ $84$\n| Grade 9 ¦ $33$ ¦ $27$ ¦ $36$ ¦ $96$\n| Total ¦ $75$ ¦ $57$ ¦ $48$ ¦ $180$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $P(\\text{Math} \\mid \\text{Grade 8})$ and say what it means.",
     "sol": [
      {
       "p": "Grade 8 is the condition, so use its row."
      },
      {
       "w": "$\\dfrac{42}{84} = 0.5$",
       "r": "Divide by the row total.",
       "m": "A1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "Half of the Grade 8 students do Math first",
       "r": "Say it in context.",
       "m": "A1"
      },
      {
       "k": "The other two values of the row, $30$ and $12$, also add to $42$."
      }
     ],
     "ans": "$0.5$: half of the Grade 8 students do Math first"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $P(\\text{Grade 9} \\mid \\text{Science})$.",
     "sol": [
      {
       "p": "Science is the condition now, so use its column."
      },
      {
       "w": "$\\dfrac{36}{48}$",
       "r": "Divide by the column total.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.75$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "The other $12$ of the $48$ students are in Grade 8."
      }
     ],
     "ans": "$0.75$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A student does not do Math first. Find the probability that this student is in Grade 9, to $3$ significant figures.",
     "sol": [
      {
       "p": "The new whole is English and Science together."
      },
      {
       "w": "$\\dfrac{27 + 36}{57 + 48} = \\dfrac{63}{105}$",
       "r": "Add the two columns.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.600$",
       "r": "Work it out. The value is exact.",
       "m": "A1"
      },
      {
       "k": "In Grade 8 there are $30 + 12 = 42$ such students, and $\\dfrac{42}{105} = 0.4$."
      }
     ],
     "ans": "$0.600$"
    }
   ],
   "marks": 6,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A cooking club",
   "stem": "A cooking club has $9$ members, $4$ from Grade 9 and $5$ from Grade 10.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The club chooses a leader and a writer. One person cannot have both jobs. In how many ways can this be done?",
     "sol": [
      {
       "p": "Leader and writer are two different jobs, so the order matters."
      },
      {
       "w": "${}_{9}P_{2} = 9 \\times 8$",
       "r": "$9$ choices for the leader, then $8$ for the writer.",
       "m": "M1",
       "rules": [
        [
         "Permutations formula",
         "${}_{n}P_{r} = \\dfrac{n!}{(n - r)!} = n(n - 1)\\cdots$ ($r$ factors)",
         "$n = 9$, $r = 2$"
        ]
       ],
       "y": "There is one choice fewer for each new place."
      },
      {
       "w": "$= 72$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "There are $36$ pairs of members, and each pair can take the jobs in $2$ ways."
      }
     ],
     "ans": "$72$ ways"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The club chooses $4$ members to wash the dishes. In how many ways can this be done?",
     "sol": [
      {
       "p": "All four do the same job, so this is a group."
      },
      {
       "w": "${}_{9}C_{4} = \\dfrac{9 \\times 8 \\times 7 \\times 6}{4 \\times 3 \\times 2 \\times 1}$",
       "r": "Divide the arrangements by $4!$.",
       "m": "M1",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$n = 9$, $r = 4$"
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "w": "$= 126$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Choosing $4$ to wash is choosing $5$ to rest, and ${}_{9}C_{5} = 126$."
      }
     ],
     "ans": "$126$ ways"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The $4$ members are chosen at random. Find the probability that all four are from Grade 10. Give your answer to $3$ decimal places.",
     "sol": [
      {
       "p": "Count the groups with only Grade 10 members, then divide by all the groups."
      },
      {
       "w": "${}_{5}C_{4} = 5$",
       "r": "Leave out one of the $5$.",
       "m": "M1",
       "rules": [
        [
         "Combinations formula",
         "${}_{n}C_{r} = \\dfrac{{}_{n}P_{r}}{r!} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$n = 5$, $r = 4$"
        ]
       ],
       "y": "Each group of $r$ was counted once for every one of its $r!$ orders."
      },
      {
       "w": "$\\dfrac{5}{126} = 0.040$",
       "r": "Divide by the answer to (b), then round.",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         "$5$ of $126$ groups"
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "One after another: $\\dfrac59 \\times \\dfrac48 \\times \\dfrac37 \\times \\dfrac26 = \\dfrac{120}{3024} \\approx 0.040$."
      }
     ],
     "ans": "$0.040$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "A soup has one of $4$ vegetables, one of $3$ noodles and one of $2$ sauces. The club makes $2$ different soups each week. For how many weeks can it go on with no soup made twice?",
     "sol": [
      {
       "p": "Count all the soups, then share them among the weeks."
      },
      {
       "w": "$4 \\times 3 \\times 2 = 24$ soups",
       "r": "One choice at each of three steps.",
       "m": "M1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$4$, $3$ and $2$ ways"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "$\\dfrac{24}{2} = 12$ weeks",
       "r": "Two soups each week.",
       "m": "A1"
      },
      {
       "k": "In $12$ weeks the club makes $12 \\times 2 = 24$ soups."
      }
     ],
     "ans": "$12$ weeks"
    }
   ],
   "marks": 8,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "c8-b-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "Library visitors",
   "stem": "A library asks $80$ visitors if they borrow a book.\n\n| ¦ Borrows ¦ Does not borrow ¦ Total\n| Adult ¦ $20$ ¦ $12$ ¦ $32$\n| Student ¦ $24$ ¦ $24$ ¦ $48$\n| Total ¦ $44$ ¦ $36$ ¦ $80$",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "One visitor is chosen at random. Find the probability that this visitor borrows a book.",
     "sol": [
      {
       "p": "Use the total of the \"Borrows\" column and all the visitors."
      },
      {
       "w": "$\\dfrac{44}{80} = 0.55$",
       "r": "$44$ of the $80$ visitors borrow a book.",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         "$44$ of $80$"
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "$\\dfrac{36}{80} = 0.45$ do not borrow, and $0.55 + 0.45 = 1$."
      }
     ],
     "ans": "$0.55$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a visitor chosen at random is an adult or borrows a book.",
     "sol": [
      {
       "p": "The $20$ adults who borrow are in both groups, so count them once."
      },
      {
       "w": "$\\dfrac{32}{80} + \\dfrac{44}{80} - \\dfrac{20}{80}$",
       "r": "Add both groups and take away the overlap.",
       "m": "M1",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         "$\\dfrac{32}{80}$, $\\dfrac{44}{80}$ and overlap $\\dfrac{20}{80}$"
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "w": "$= \\dfrac{56}{80} = 0.7$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Everyone fits except the $24$ students who do not borrow, and $80 - 24 = 56$."
      }
     ],
     "ans": "$0.7$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the probability that an adult borrows a book, and compare it with (a).",
     "sol": [
      {
       "p": "We know that the visitor is an adult. Use only the first row."
      },
      {
       "w": "$\\dfrac{20}{32} = 0.625$",
       "r": "Divide within the row for adults.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         "$n(\\text{both}) = 20$, $n(\\text{adult}) = 32$"
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "w": "It is greater than $0.55$",
       "r": "Compare the two decimals.",
       "m": "A1"
      },
      {
       "k": "For students the value is $\\dfrac{24}{48} = 0.5$. The value for all visitors, $0.55$, lies between $0.5$ and $0.625$."
      }
     ],
     "ans": "$0.625$, more than $0.55$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Are \"adult\" and \"borrows\" independent for these visitors? Explain.",
     "sol": [
      {
       "p": "For independent events, knowing \"adult\" would not change the probability of \"borrows\"."
      },
      {
       "w": "$0.625 \\ne 0.55$",
       "r": "Compare the answers to (c) and (a).",
       "m": "M1",
       "rules": [
        [
         "Test for independence",
         "$P(A \\mid B) = P(A)$",
         "$P(\\text{borrows} \\mid \\text{adult}) = 0.625$, $P(\\text{borrows}) = 0.55$"
        ]
       ],
       "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
      },
      {
       "w": "They are not independent. Adults borrow more often",
       "r": "Say what the difference means.",
       "m": "A1"
      },
      {
       "k": "If they were independent, $0.55 \\times 32 = 17.6$ adults would borrow a book, not $20$."
      }
     ],
     "ans": "Not independent"
    }
   ],
   "marks": 7,
   "pages": [
    6,
    9
   ],
   "calc": true
  }
 ]
};
