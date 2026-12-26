window.UNITS=window.UNITS||{};
window.UNITS.g10={
 "id": "g10",
 "no": 10,
 "title": "Probability and Statistics",
 "pages": [
  {
   "n": 1,
   "title": "Outcomes and counting",
   "skills": "Sample space and the counting principle",
   "topic": "Probability and statistics",
   "uses": [],
   "goal": "Count the possible results without listing every one.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g10-p1-m1",
     "type": "mcq",
     "kind": "Lunch choices",
     "stem": "A menu has $3$ soups and $4$ sandwiches. How many different lunches of one soup and one sandwich are there?",
     "opts": [
      {
       "t": "$9$",
       "fb": "There are $4$ sandwiches, not $3$.",
       "ok": false,
       "y": "Squared the soups."
      },
      {
       "t": "$12$",
       "fb": "Each soup can go with each of the $4$ sandwiches.",
       "ok": true
      },
      {
       "t": "$7$",
       "fb": "Choices for two items multiply.",
       "ok": false,
       "y": "Added the two numbers."
      },
      {
       "t": "$16$",
       "fb": "There are $3$ soups, not $4$.",
       "ok": false,
       "y": "Squared the sandwiches."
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
     "id": "g10-p1-m2",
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
       "t": "$12$",
       "fb": "There are two coins.",
       "ok": false,
       "y": "Counted one coin."
      },
      {
       "t": "$36$",
       "fb": "A coin has only two sides.",
       "ok": false,
       "y": "Treated each coin like a cube."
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
     "id": "g10-p1-m3",
     "type": "mcq",
     "kind": "Favorable results",
     "stem": "A number cube is rolled. How many outcomes give a number greater than $4$?",
     "opts": [
      {
       "t": "$4$",
       "fb": "That counts the numbers up to $4$.",
       "ok": false,
       "y": "Counted the other side."
      },
      {
       "t": "$2$",
       "fb": "The numbers $5$ and $6$.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "$4$ itself is not greater than $4$.",
       "ok": false,
       "y": "Included $4$."
      },
      {
       "t": "$1$",
       "fb": "Both $5$ and $6$ count.",
       "ok": false,
       "y": "Counted one number."
      }
     ],
     "sol": [
      {
       "p": "List only the numbers that fit."
      },
      {
       "w": "$5$ and $6$, so $2$ outcomes",
       "r": "List and count.",
       "rules": [
        [
         "Probability",
         "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
         "favorable outcomes"
        ]
       ],
       "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
      },
      {
       "k": "The other four numbers, $1$ to $4$, do not count."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p1-f1",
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
     "id": "g10-p1-f2",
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
     "id": "g10-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two-digit passwords",
     "stem": "A password is two digits, each from $0$ to $9$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many passwords are there if digits may repeat?",
       "sol": [
        {
         "p": "Each place has ten choices."
        },
        {
         "w": "$10 \\times 10$",
         "r": "Ten for each place.",
         "m": "M1"
        },
        {
         "w": "$100$",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           "$10$ then $10$"
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "k": "The passwords run from $00$ to $99$."
        }
       ],
       "ans": "$100$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "How many have two different digits? What fraction of all passwords repeat a digit?",
       "sol": [
        {
         "p": "The second place then has one choice fewer."
        },
        {
         "w": "$10 \\times 9 = 90$",
         "r": "Nine choices remain for the second digit.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 250 260 | name 0.5,0.5 0 | name 1.5,0.5 1 | name 2.5,0.5 2 | name 3.5,0.5 3 | name 4.5,0.5 4 | name 5.5,0.5 5 | name 6.5,0.5 6 | name 7.5,0.5 7 | name 8.5,0.5 8 | name 9.5,0.5 9 | name -0.7,-0.5 0 | part 0,-1 1,-1 1,0 0,0 | plain 1,-1 2,-1 2,0 1,0 | plain 2,-1 3,-1 3,0 2,0 | plain 3,-1 4,-1 4,0 3,0 | plain 4,-1 5,-1 5,0 4,0 | plain 5,-1 6,-1 6,0 5,0 | plain 6,-1 7,-1 7,0 6,0 | plain 7,-1 8,-1 8,0 7,0 | plain 8,-1 9,-1 9,0 8,0 | plain 9,-1 10,-1 10,0 9,0 | name -0.7,-1.5 1 | plain 0,-2 1,-2 1,-1 0,-1 | part 1,-2 2,-2 2,-1 1,-1 | plain 2,-2 3,-2 3,-1 2,-1 | plain 3,-2 4,-2 4,-1 3,-1 | plain 4,-2 5,-2 5,-1 4,-1 | plain 5,-2 6,-2 6,-1 5,-1 | plain 6,-2 7,-2 7,-1 6,-1 | plain 7,-2 8,-2 8,-1 7,-1 | plain 8,-2 9,-2 9,-1 8,-1 | plain 9,-2 10,-2 10,-1 9,-1 | name -0.7,-2.5 2 | plain 0,-3 1,-3 1,-2 0,-2 | plain 1,-3 2,-3 2,-2 1,-2 | part 2,-3 3,-3 3,-2 2,-2 | plain 3,-3 4,-3 4,-2 3,-2 | plain 4,-3 5,-3 5,-2 4,-2 | plain 5,-3 6,-3 6,-2 5,-2 | plain 6,-3 7,-3 7,-2 6,-2 | plain 7,-3 8,-3 8,-2 7,-2 | plain 8,-3 9,-3 9,-2 8,-2 | plain 9,-3 10,-3 10,-2 9,-2 | name -0.7,-3.5 3 | plain 0,-4 1,-4 1,-3 0,-3 | plain 1,-4 2,-4 2,-3 1,-3 | plain 2,-4 3,-4 3,-3 2,-3 | part 3,-4 4,-4 4,-3 3,-3 | plain 4,-4 5,-4 5,-3 4,-3 | plain 5,-4 6,-4 6,-3 5,-3 | plain 6,-4 7,-4 7,-3 6,-3 | plain 7,-4 8,-4 8,-3 7,-3 | plain 8,-4 9,-4 9,-3 8,-3 | plain 9,-4 10,-4 10,-3 9,-3 | name -0.7,-4.5 4 | plain 0,-5 1,-5 1,-4 0,-4 | plain 1,-5 2,-5 2,-4 1,-4 | plain 2,-5 3,-5 3,-4 2,-4 | plain 3,-5 4,-5 4,-4 3,-4 | part 4,-5 5,-5 5,-4 4,-4 | plain 5,-5 6,-5 6,-4 5,-4 | plain 6,-5 7,-5 7,-4 6,-4 | plain 7,-5 8,-5 8,-4 7,-4 | plain 8,-5 9,-5 9,-4 8,-4 | plain 9,-5 10,-5 10,-4 9,-4 | name -0.7,-5.5 5 | plain 0,-6 1,-6 1,-5 0,-5 | plain 1,-6 2,-6 2,-5 1,-5 | plain 2,-6 3,-6 3,-5 2,-5 | plain 3,-6 4,-6 4,-5 3,-5 | plain 4,-6 5,-6 5,-5 4,-5 | part 5,-6 6,-6 6,-5 5,-5 | plain 6,-6 7,-6 7,-5 6,-5 | plain 7,-6 8,-6 8,-5 7,-5 | plain 8,-6 9,-6 9,-5 8,-5 | plain 9,-6 10,-6 10,-5 9,-5 | name -0.7,-6.5 6 | plain 0,-7 1,-7 1,-6 0,-6 | plain 1,-7 2,-7 2,-6 1,-6 | plain 2,-7 3,-7 3,-6 2,-6 | plain 3,-7 4,-7 4,-6 3,-6 | plain 4,-7 5,-7 5,-6 4,-6 | plain 5,-7 6,-7 6,-6 5,-6 | part 6,-7 7,-7 7,-6 6,-6 | plain 7,-7 8,-7 8,-6 7,-6 | plain 8,-7 9,-7 9,-6 8,-6 | plain 9,-7 10,-7 10,-6 9,-6 | name -0.7,-7.5 7 | plain 0,-8 1,-8 1,-7 0,-7 | plain 1,-8 2,-8 2,-7 1,-7 | plain 2,-8 3,-8 3,-7 2,-7 | plain 3,-8 4,-8 4,-7 3,-7 | plain 4,-8 5,-8 5,-7 4,-7 | plain 5,-8 6,-8 6,-7 5,-7 | plain 6,-8 7,-8 7,-7 6,-7 | part 7,-8 8,-8 8,-7 7,-7 | plain 8,-8 9,-8 9,-7 8,-7 | plain 9,-8 10,-8 10,-7 9,-7 | name -0.7,-8.5 8 | plain 0,-9 1,-9 1,-8 0,-8 | plain 1,-9 2,-9 2,-8 1,-8 | plain 2,-9 3,-9 3,-8 2,-8 | plain 3,-9 4,-9 4,-8 3,-8 | plain 4,-9 5,-9 5,-8 4,-8 | plain 5,-9 6,-9 6,-8 5,-8 | plain 6,-9 7,-9 7,-8 6,-8 | plain 7,-9 8,-9 8,-8 7,-8 | part 8,-9 9,-9 9,-8 8,-8 | plain 9,-9 10,-9 10,-8 9,-8 | name -0.7,-9.5 9 | plain 0,-10 1,-10 1,-9 0,-9 | plain 1,-10 2,-10 2,-9 1,-9 | plain 2,-10 3,-10 3,-9 2,-9 | plain 3,-10 4,-10 4,-9 3,-9 | plain 4,-10 5,-10 5,-9 4,-9 | plain 5,-10 6,-10 6,-9 5,-9 | plain 6,-10 7,-10 7,-9 6,-9 | plain 7,-10 8,-10 8,-9 7,-9 | plain 8,-10 9,-10 9,-9 8,-9 | part 9,-10 10,-10 10,-9 9,-9]]",
         "c": "Each box is one password. The repeated digits are on the diagonal."
        },
        {
         "w": "$100 - 90 = 10$",
         "r": "Passwords with a repeat.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{10}{100} = \\dfrac1{10}$",
         "r": "Write as a fraction.",
         "m": "A1",
         "rules": [
          [
           "Counting the opposite",
           "wanted $=$ all $-$ unwanted",
           "all less no repeat"
          ]
         ],
         "y": "Every result is either wanted or not wanted, never both."
        },
        {
         "k": "The repeats are $00$, $11$ and so on up to $99$."
        }
       ],
       "ans": "$90$; $\\dfrac1{10}$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Probability of an event",
   "skills": "Theoretical probability and the complement",
   "topic": "Probability and statistics",
   "uses": [
    1
   ],
   "goal": "Compare the outcomes you want with all the outcomes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g10-p2-m1",
     "type": "mcq",
     "kind": "Bag of counters",
     "stem": "The bag holds red (R), blue (B) and green (G) counters. One is picked at random. What is the probability of blue?\n\n[[geo auto | plain -1,-1 7.4,-1 7.4,2.6 -1,2.6 | circ 0,0 0.6 | name 0,0 R | circ 1.6,0 0.6 | name 1.6,0 R | circ 3.2,0 0.6 | name 3.2,0 R | circ 4.8,0 0.6 | name 4.8,0 B | circ 6.4,0 0.6 | name 6.4,0 B | circ 0,1.6 0.6 | name 0,1.6 B | circ 1.6,1.6 0.6 | name 1.6,1.6 B | circ 3.2,1.6 0.6 | name 3.2,1.6 B | circ 4.8,1.6 0.6 | name 4.8,1.6 G | circ 6.4,1.6 0.6 | name 6.4,1.6 G]]",
     "opts": [
      {
       "t": "$\\dfrac15$",
       "fb": "That is green.",
       "ok": false,
       "y": "Picked the wrong color."
      },
      {
       "t": "$\\dfrac{5}{5}$",
       "fb": "Compare blue with all, not with the rest.",
       "ok": false,
       "y": "Used blue over not blue."
      },
      {
       "t": "$\\dfrac{3}{10}$",
       "fb": "That is the chance of red.",
       "ok": false,
       "y": "Counted the wrong color."
      },
      {
       "t": "$\\dfrac12$",
       "fb": "$5$ of the $10$ are blue.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Count blue out of all counters."
      },
      {
       "w": "$\\dfrac{5}{10} = \\dfrac12$",
       "r": "Simplify the fraction.",
       "rules": [
        [
         "Probability",
         "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
         "$5$ of $10$"
        ]
       ],
       "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
      },
      {
       "k": "Half of the ten counters are blue."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p2-m2",
     "type": "mcq",
     "kind": "Spinner",
     "stem": "The spinner has $8$ equal parts. What is the probability of landing on a multiple of $3$?\n\n[[geo auto | circ 0,0 3 | dot 0,0 | seg 0,0 0,3 | seg 0,0 2.12,2.12 | seg 0,0 3,0 | seg 0,0 2.12,-2.12 | seg 0,0 0,-3 | seg 0,0 -2.12,-2.12 | seg 0,0 -3,0 | seg 0,0 -2.12,2.12 | name 0.78,1.88 1 | name 1.88,0.78 2 | name 1.88,-0.78 3 | name 0.78,-1.88 4 | name -0.78,-1.88 5 | name -1.88,-0.78 6 | name -1.88,0.78 7 | name -0.78,1.88 8]]",
     "opts": [
      {
       "t": "$\\dfrac14$",
       "fb": "Only $3$ and $6$ are multiples of $3$, so $\\dfrac28$.",
       "ok": true
      },
      {
       "t": "$\\dfrac13$",
       "fb": "Divide by all eight parts.",
       "ok": false,
       "y": "Used one third."
      },
      {
       "t": "$\\dfrac18$",
       "fb": "There are two multiples.",
       "ok": false,
       "y": "Counted one number."
      },
      {
       "t": "$\\dfrac38$",
       "fb": "There are only two multiples.",
       "ok": false,
       "y": "Counted an extra number."
      }
     ],
     "sol": [
      {
       "p": "Find the multiples, then divide by $8$."
      },
      {
       "w": "$\\dfrac{2}{8} = \\dfrac14$",
       "r": "Count $3$ and $6$.",
       "rules": [
        [
         "Probability",
         "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
         "$3$ and $6$ out of $8$"
        ]
       ],
       "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
      },
      {
       "k": "A quarter of the spinner is those two parts."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p2-m3",
     "type": "mcq",
     "kind": "No rain",
     "stem": "The probability of rain tomorrow is $0.35$. What is the probability of no rain?",
     "opts": [
      {
       "t": "$0.75$",
       "fb": "Subtract $0.35$ from $1$ with care.",
       "ok": false,
       "y": "Slipped in the subtraction."
      },
      {
       "t": "$0.35$",
       "fb": "That is the chance of rain.",
       "ok": false,
       "y": "Copied the value."
      },
      {
       "t": "$1.35$",
       "fb": "A probability cannot exceed $1$.",
       "ok": false,
       "y": "Added $0.35$ to $1$."
      },
      {
       "t": "$0.65$",
       "fb": "The two chances add to $1$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Subtract from $1$."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 4.2,0 4.2,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0 | seg 4.2,-0.25 4.2,1.35 | name 4.2,1.85 0.35 | seg 12,-0.25 12,1.35 | name 12,1.85 1 | name 2.1,-0.8 rain | name 8.1,-0.8 no rain]]",
       "c": "The two parts fill the whole bar, which is $1$."
      },
      {
       "w": "$1 - 0.35 = 0.65$",
       "r": "Use the complement.",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "$0.35$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "k": "$0.35 + 0.65 = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Letters",
     "stem": "One letter is picked at random from the word PROBABILITY.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the probability of picking a B?",
       "sol": [
        {
         "p": "Count the letters and count the Bs."
        },
        {
         "w": "$11$ letters with $2$ Bs",
         "r": "Count the word.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{2}{11}$",
         "r": "Write the fraction.",
         "m": "A1",
         "rules": [
          [
           "Probability",
           "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
           "$2$ of $11$"
          ]
         ],
         "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
        },
        {
         "k": "The Bs are the fourth and seventh letters."
        }
       ],
       "ans": "$\\dfrac{2}{11}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What is the probability of picking a vowel (A, E, I, O or U)?",
       "sol": [
        {
         "p": "Count every vowel in the word."
        },
        {
         "w": "Vowels O, A, I, I give $4$",
         "r": "Count them.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{4}{11}$",
         "r": "Write the fraction.",
         "m": "A1",
         "rules": [
          [
           "Probability",
           "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
           "$4$ of $11$"
          ]
         ],
         "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
        },
        {
         "k": "The other seven letters are consonants."
        }
       ],
       "ans": "$\\dfrac{4}{11}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g10-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Number cards",
     "stem": "Twenty cards are numbered $1$ to $20$. One is drawn at random.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the probability of a prime number?",
       "sol": [
        {
         "p": "List the primes up to $20$."
        },
        {
         "w": "$2, 3, 5, 7, 11, 13, 17, 19$",
         "r": "There are $8$ primes.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{8}{20} = \\dfrac25$",
         "r": "Divide both parts by $4$.",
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
         "k": "Eight cards out of twenty is two in every five."
        }
       ],
       "ans": "$\\dfrac25$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What is the probability of a number that is not prime?",
       "sol": [
        {
         "p": "Use the complement."
        },
        {
         "w": "$1 - \\dfrac25 = \\dfrac35$",
         "r": "Subtract from one.",
         "m": "A1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "$\\dfrac25$"
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "k": "Twelve of the twenty cards are not prime."
        }
       ],
       "ans": "$\\dfrac35$"
      }
     ],
     "marks": 3
    },
    {
     "id": "g10-p2-f3",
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
   "n": 3,
   "title": "Experimental probability",
   "skills": "Experimental probability and predictions",
   "topic": "Probability and statistics",
   "uses": [
    2
   ],
   "goal": "Use what happened in trials to estimate and predict.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g10-p3-m1",
     "type": "mcq",
     "kind": "Tacks",
     "stem": "A thumbtack lands point up $18$ times in $40$ tosses. What is the experimental probability of point up?",
     "opts": [
      {
       "t": "$\\dfrac{18}{22}$",
       "fb": "Divide by all the tosses.",
       "ok": false,
       "y": "Compared with the other result."
      },
      {
       "t": "$\\dfrac{9}{20}$",
       "fb": "$\\dfrac{18}{40}$ simplified.",
       "ok": true
      },
      {
       "t": "$\\dfrac{11}{20}$",
       "fb": "That is the chance of not point up.",
       "ok": false,
       "y": "Used the complement."
      },
      {
       "t": "$\\dfrac12$",
       "fb": "Use the results, not a guess.",
       "ok": false,
       "y": "Assumed both equally likely."
      }
     ],
     "sol": [
      {
       "p": "Divide the number of successes by the number of trials."
      },
      {
       "w": "$\\dfrac{18}{40} = \\dfrac{9}{20}$",
       "r": "Halve the top and bottom.",
       "rules": [
        [
         "Experimental probability",
         "$\\dfrac{\\text{times it happened}}{\\text{number of trials}}$",
         "$18$ of $40$"
        ]
       ],
       "y": "Results from trials estimate the chance, and more trials give a steadier estimate."
      },
      {
       "k": "A little under half."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p3-m2",
     "type": "mcq",
     "kind": "Prediction",
     "stem": "The probability of winning a game is $0.2$. About how many wins are expected in $150$ plays?",
     "opts": [
      {
       "t": "$75$",
       "fb": "The chance is one in five.",
       "ok": false,
       "y": "Used one half."
      },
      {
       "t": "$3$",
       "fb": "Move the decimal once.",
       "ok": false,
       "y": "Divided by a hundred too many."
      },
      {
       "t": "$30$",
       "fb": "$0.2 \\times 150 = 30$.",
       "ok": true
      },
      {
       "t": "$120$",
       "fb": "That is the expected losses.",
       "ok": false,
       "y": "Used the complement."
      }
     ],
     "sol": [
      {
       "p": "Multiply the chance by the number of plays."
      },
      {
       "w": "$0.2 \\times 150 = 30$",
       "r": "Multiply.",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$150 \\times 0.2$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "k": "One fifth of $150$ is $30$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p3-m3",
     "type": "mcq",
     "kind": "More trials",
     "stem": "A fair coin is flipped many times. What happens to the fraction of heads as the number of flips grows?",
     "opts": [
      {
       "t": "It can never change",
       "fb": "New flips change the fraction.",
       "ok": false,
       "y": "Thought the first flips fix it."
      },
      {
       "t": "It moves toward $1$",
       "fb": "Heads has no advantage.",
       "ok": false,
       "y": "Thought heads piles up."
      },
      {
       "t": "It stays exactly $\\dfrac12$",
       "fb": "A small run can differ.",
       "ok": false,
       "y": "Expected perfect balance."
      },
      {
       "t": "It usually gets closer to $\\dfrac12$",
       "fb": "Long runs settle near the theoretical value.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Think about long runs."
      },
      {
       "f": "[[plot -4 105 0 1.08 | step 20 0.25 | dash 0,0.5 | seg 1,1 2,0.5 | seg 2,0.5 4,0.75 | seg 4,0.75 8,0.38 | seg 8,0.38 14,0.62 | seg 14,0.62 22,0.45 | seg 22,0.45 34,0.55 | seg 34,0.55 50,0.48 | seg 50,0.48 72,0.51 | seg 72,0.51 100,0.5 | xl flips | yl fraction of heads]]",
       "c": "One possible run of flips. The jumps get smaller as the number of flips grows."
      },
      {
       "w": "The fraction settles near $\\dfrac12$",
       "r": "Compare a short run with a very long one.",
       "rules": [
        [
         "Experimental probability",
         "$\\dfrac{\\text{times it happened}}{\\text{number of trials}}$",
         "many trials"
        ]
       ],
       "y": "Results from trials estimate the chance, and more trials give a steadier estimate."
      },
      {
       "k": "A run of $10$ heads matters less in $1000$ flips."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A spinner record",
     "stem": "A spinner was spun $50$ times with these results.\n\n| Color ¦ Red ¦ Blue ¦ Green |\n| Spins ¦ $14$ ¦ $22$ ¦ $14$ |",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the experimental probability of red?",
       "sol": [
        {
         "p": "Divide the red results by the number of spins."
        },
        {
         "w": "$\\dfrac{14}{50}$",
         "r": "Red over all spins.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{7}{25}$",
         "r": "Simplify fourteen fiftieths.",
         "m": "A1",
         "rules": [
          [
           "Experimental probability",
           "$\\dfrac{\\text{times it happened}}{\\text{number of trials}}$",
           "$14$ of $50$"
          ]
         ],
         "y": "Results from trials estimate the chance, and more trials give a steadier estimate."
        },
        {
         "k": "$14 + 22 + 14$ is $50$."
        }
       ],
       "ans": "$\\dfrac{7}{25}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "About how many reds are expected in $200$ spins?",
       "sol": [
        {
         "p": "Multiply the chance by the spins."
        },
        {
         "w": "$56$ reds",
         "r": "Multiply $\\dfrac{7}{25}$ by $200$.",
         "m": "A1",
         "rules": [
          [
           "Expected number",
           "$n \\times P(A)$",
           "$200 \\times \\dfrac{7}{25}$"
          ]
         ],
         "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
        },
        {
         "k": "$200$ is four times $50$, and $4 \\times 14 = 56$."
        }
       ],
       "ans": "$56$"
      }
     ],
     "marks": 3
    },
    {
     "id": "g10-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Is the cube fair",
     "stem": "A number cube is rolled $60$ times and a six comes up $16$ times.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the experimental and theoretical probabilities of a six.",
       "sol": [
        {
         "p": "One comes from the results, the other from the faces."
        },
        {
         "w": "$\\dfrac{16}{60} = \\dfrac{4}{15}$",
         "r": "Results over trials.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac16$",
         "r": "One face out of six.",
         "m": "A1",
         "rules": [
          [
           "Probability",
           "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
           "theoretical $\\dfrac16$"
          ]
         ],
         "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
        },
        {
         "k": "A fair cube would give about $10$ sixes."
        }
       ],
       "ans": "$\\dfrac{4}{15}$, $\\dfrac16$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Does this prove the cube is unfair? Explain.",
       "sol": [
        {
         "p": "Compare with the expected number and think about chance."
        },
        {
         "w": "Sixes appeared $16$ times, more than the expected $10$",
         "r": "Compare.",
         "m": "M1"
        },
        {
         "w": "No. Chance alone can do this, so more rolls are needed",
         "r": "Give the reason.",
         "m": "R1"
        },
        {
         "k": "A much longer run would settle the question."
        }
       ],
       "ans": "No, but it suggests testing more"
      }
     ],
     "marks": 4
    },
    {
     "id": "g10-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Faulty bulbs",
     "stem": "A sample of $80$ bulbs has $3$ faulty ones.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many faulty bulbs are expected in $2000$?",
       "sol": [
        {
         "p": "Scale the sample fraction up."
        },
        {
         "w": "$\\dfrac{3}{80} \\times 2000$",
         "r": "Fraction times the total.",
         "m": "M1"
        },
        {
         "w": "$75$",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Expected number",
           "$n \\times P(A)$",
           "$2000 \\times \\dfrac{3}{80}$"
          ]
         ],
         "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
        },
        {
         "k": "$2000$ is $25$ samples of $80$, and $25 \\times 3 = 75$."
        }
       ],
       "ans": "$75$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The factory wants at most $50$ faulty bulbs per $2000$. What is the largest allowed fraction of faulty bulbs?",
       "sol": [
        {
         "p": "Divide the limit by the total."
        },
        {
         "w": "$\\dfrac{50}{2000}$",
         "r": "Limit over total.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{1}{40}$",
         "r": "Simplify fifty two-thousandths.",
         "m": "A1"
        },
        {
         "k": "Forty equal groups of $50$ rebuild the $2000$ bulbs."
        }
       ],
       "ans": "$\\dfrac{1}{40}$"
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
   "title": "Compound events",
   "skills": "Independent and dependent events",
   "topic": "Probability and statistics",
   "uses": [
    2
   ],
   "goal": "Multiply the chances of the steps, and watch whether the first changes the second.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g10-p4-m1",
     "type": "mcq",
     "kind": "Coin and spinner",
     "stem": "A coin is flipped and the spinner is spun. What is the probability of heads and a $3$?\n\n[[geo auto | circ 0,0 3 | dot 0,0 | seg 0,0 0,3 | seg 0,0 3,0 | seg 0,0 0,-3 | seg 0,0 -3,0 | name 1.44,1.44 1 | name 1.44,-1.44 2 | name -1.44,-1.44 3 | name -1.44,1.44 4]]",
     "opts": [
      {
       "t": "$\\dfrac16$",
       "fb": "Multiply the fractions separately.",
       "ok": false,
       "y": "Added the denominators."
      },
      {
       "t": "$\\dfrac34$",
       "fb": "Both must happen, so multiply.",
       "ok": false,
       "y": "Added the two chances."
      },
      {
       "t": "$\\dfrac14$",
       "fb": "The coin also has to land heads.",
       "ok": false,
       "y": "Used the spinner alone."
      },
      {
       "t": "$\\dfrac18$",
       "fb": "$\\dfrac12 \\times \\dfrac14$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The two objects do not affect each other."
      },
      {
       "f": "[[geo auto 240 100 | name 0.8,0.5 1 | name 2.4,0.5 2 | name 4,0.5 3 | name 5.6,0.5 4 | name -0.7,-0.5 H | plain 0,-1 1.6,-1 1.6,0 0,0 | plain 1.6,-1 3.2,-1 3.2,0 1.6,0 | part 3.2,-1 4.8,-1 4.8,0 3.2,0 | plain 4.8,-1 6.4,-1 6.4,0 4.8,0 | name -0.7,-1.5 T | plain 0,-2 1.6,-2 1.6,-1 0,-1 | plain 1.6,-2 3.2,-2 3.2,-1 1.6,-1 | plain 3.2,-2 4.8,-2 4.8,-1 3.2,-1 | plain 4.8,-2 6.4,-2 6.4,-1 4.8,-1]]",
       "c": "All eight outcomes are equally likely."
      },
      {
       "w": "$\\dfrac12 \\times \\dfrac14 = \\dfrac18$",
       "r": "Multiply.",
       "rules": [
        [
         "Two independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         "coin and spinner"
        ]
       ],
       "y": "When the first result has no effect on the second, the same share of those cases also gives the second."
      },
      {
       "k": "One cell of $2 \\times 4 = 8$ outcomes."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p4-m2",
     "type": "mcq",
     "kind": "With replacement",
     "stem": "A counter is picked from the bag, put back, and a second is picked. What is the probability both are red?\n\n[[geo auto | plain -1,-1 7.4,-1 7.4,1.0 -1,1.0 | circ 0,0 0.6 | name 0,0 R | circ 1.6,0 0.6 | name 1.6,0 R | circ 3.2,0 0.6 | name 3.2,0 R | circ 4.8,0 0.6 | name 4.8,0 B | circ 6.4,0 0.6 | name 6.4,0 B]]",
     "opts": [
      {
       "t": "$\\dfrac{9}{25}$",
       "fb": "$\\dfrac35 \\times \\dfrac35$.",
       "ok": true
      },
      {
       "t": "$\\dfrac35$",
       "fb": "Both picks must be red.",
       "ok": false,
       "y": "Used one pick."
      },
      {
       "t": "$\\dfrac{3}{10}$",
       "fb": "The first counter goes back.",
       "ok": false,
       "y": "Treated it as not replaced."
      },
      {
       "t": "$\\dfrac{6}{5}$",
       "fb": "Probabilities do not add here.",
       "ok": false,
       "y": "Added $\\dfrac35$ and $\\dfrac35$."
      }
     ],
     "sol": [
      {
       "p": "The bag is the same for both picks."
      },
      {
       "f": "[[tree R 3/5 > R 3/5, B 2/5 | B 2/5 > R 3/5, B 2/5]]",
       "c": "The counter goes back, so the second branches are the same as the first."
      },
      {
       "w": "$\\dfrac35 \\times \\dfrac35 = \\dfrac{9}{25}$",
       "r": "Multiply.",
       "rules": [
        [
         "Two independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         "$\\dfrac35$ twice"
        ]
       ],
       "y": "When the first result has no effect on the second, the same share of those cases also gives the second."
      },
      {
       "k": "The square of $\\dfrac35$ is smaller than $\\dfrac35$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p4-m3",
     "type": "mcq",
     "kind": "Without replacement",
     "stem": "Two counters are picked from the same bag without putting the first back. What is the probability both are red?",
     "opts": [
      {
       "t": "$\\dfrac{9}{20}$",
       "fb": "One red is already gone.",
       "ok": false,
       "y": "Forgot to remove a red."
      },
      {
       "t": "$\\dfrac12$",
       "fb": "Multiply the two chances.",
       "ok": false,
       "y": "Used only the second pick."
      },
      {
       "t": "$\\dfrac{9}{25}$",
       "fb": "The second pick has a smaller bag.",
       "ok": false,
       "y": "Kept the bag unchanged."
      },
      {
       "t": "$\\dfrac{3}{10}$",
       "fb": "$\\dfrac35 \\times \\dfrac24$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The first pick changes what is left."
      },
      {
       "f": "[[tree R 3/5 > R 2/4, B 2/4 | B 2/5 > R 3/4, B 1/4]]",
       "c": "One counter is missing for the second pick, so the second branches change."
      },
      {
       "w": "$\\dfrac35 \\times \\dfrac24 = \\dfrac{3}{10}$",
       "r": "Multiply using the new counts.",
       "rules": [
        [
         "Dependent events",
         "$P(A \\text{ then } B) = P(A) \\times P(B \\text{ after } A)$",
         "second pick from $4$"
        ]
       ],
       "y": "The first result changes what is left, so the second chance is worked out from the new total."
      },
      {
       "k": "One red fewer makes a second red less likely."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two spins",
     "stem": "The spinner has $5$ equal parts, and it is spun twice.\n\n[[geo auto | circ 0,0 3 | dot 0,0 | seg 0,0 0,3 | seg 0,0 2.85,0.93 | seg 0,0 1.76,-2.43 | seg 0,0 -1.76,-2.43 | seg 0,0 -2.85,0.93 | name 1.2,1.65 R | name 1.94,-0.63 B | name 0,-2.04 G | name -1.94,-0.63 Y | name -1.2,1.65 W]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the probability of R both times?",
       "sol": [
        {
         "p": "Spins do not affect each other."
        },
        {
         "f": "[[geo auto 230 160 | name 0.7,0.5 R | name 2.1,0.5 B | name 3.5,0.5 G | name 4.9,0.5 Y | name 6.3,0.5 W | name -0.7,-0.5 R | part 0,-1 1.4,-1 1.4,0 0,0 | plain 1.4,-1 2.8,-1 2.8,0 1.4,0 | plain 2.8,-1 4.2,-1 4.2,0 2.8,0 | plain 4.2,-1 5.6,-1 5.6,0 4.2,0 | plain 5.6,-1 7,-1 7,0 5.6,0 | name -0.7,-1.5 B | plain 0,-2 1.4,-2 1.4,-1 0,-1 | plain 1.4,-2 2.8,-2 2.8,-1 1.4,-1 | plain 2.8,-2 4.2,-2 4.2,-1 2.8,-1 | plain 4.2,-2 5.6,-2 5.6,-1 4.2,-1 | plain 5.6,-2 7,-2 7,-1 5.6,-1 | name -0.7,-2.5 G | plain 0,-3 1.4,-3 1.4,-2 0,-2 | plain 1.4,-3 2.8,-3 2.8,-2 1.4,-2 | plain 2.8,-3 4.2,-3 4.2,-2 2.8,-2 | plain 4.2,-3 5.6,-3 5.6,-2 4.2,-2 | plain 5.6,-3 7,-3 7,-2 5.6,-2 | name -0.7,-3.5 Y | plain 0,-4 1.4,-4 1.4,-3 0,-3 | plain 1.4,-4 2.8,-4 2.8,-3 1.4,-3 | plain 2.8,-4 4.2,-4 4.2,-3 2.8,-3 | plain 4.2,-4 5.6,-4 5.6,-3 4.2,-3 | plain 5.6,-4 7,-4 7,-3 5.6,-3 | name -0.7,-4.5 W | plain 0,-5 1.4,-5 1.4,-4 0,-4 | plain 1.4,-5 2.8,-5 2.8,-4 1.4,-4 | plain 2.8,-5 4.2,-5 4.2,-4 2.8,-4 | plain 4.2,-5 5.6,-5 5.6,-4 4.2,-4 | plain 5.6,-5 7,-5 7,-4 5.6,-4]]",
         "c": "All $25$ pairs are equally likely."
        },
        {
         "w": "$\\dfrac15 \\times \\dfrac15$",
         "r": "Multiply the chances.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{1}{25}$",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Two independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           "two spins"
          ]
         ],
         "y": "When the first result has no effect on the second, the same share of those cases also gives the second."
        },
        {
         "k": "There are $25$ pairs and only one is R, R."
        }
       ],
       "ans": "$\\dfrac{1}{25}$"
      }
     ],
     "marks": 2
    },
    {
     "id": "g10-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Matching colors",
     "stem": "The bag has $5$ green (G) and $3$ yellow (Y) counters. Two are picked without replacement.\n\n[[geo auto | plain -1,-1 7.4,-1 7.4,2.6 -1,2.6 | circ 0,0 0.6 | name 0,0 G | circ 1.6,0 0.6 | name 1.6,0 G | circ 3.2,0 0.6 | name 3.2,0 G | circ 4.8,0 0.6 | name 4.8,0 G | circ 6.4,0 0.6 | name 6.4,0 G | circ 0,1.6 0.6 | name 0,1.6 Y | circ 1.6,1.6 0.6 | name 1.6,1.6 Y | circ 3.2,1.6 0.6 | name 3.2,1.6 Y]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the probability both are green?",
       "sol": [
        {
         "p": "The second pick comes from $7$ counters."
        },
        {
         "f": "[[tree G 5/8 > G 4/7, Y 3/7 | Y 3/8 > G 5/7, Y 2/7]]",
         "c": "One counter is missing for the second pick. Follow the top path."
        },
        {
         "w": "$\\dfrac58 \\times \\dfrac47$",
         "r": "Use the changed bag.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{5}{14}$",
         "r": "Simplify twenty fifty-sixths.",
         "m": "A1",
         "rules": [
          [
           "Dependent events",
           "$P(A \\text{ then } B) = P(A) \\times P(B \\text{ after } A)$",
           "green then green"
          ]
         ],
         "y": "The first result changes what is left, so the second chance is worked out from the new total."
        },
        {
         "k": "The second fraction has one green fewer."
        }
       ],
       "ans": "$\\dfrac{5}{14}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What is the probability the two counters are the same color?",
       "sol": [
        {
         "p": "Add the two ways of matching."
        },
        {
         "w": "$\\dfrac38 \\times \\dfrac27 = \\dfrac{3}{28}$",
         "r": "Both yellow.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{5}{14} + \\dfrac{3}{28} = \\dfrac{13}{28}$",
         "r": "Add the two cases.",
         "m": "A1",
         "rules": [
          [
           "Tree diagram paths",
           "multiply along a path, then add the paths that count",
           "two matching paths"
          ]
         ],
         "y": "Along one path every step happens. Two different paths can never happen together."
        },
        {
         "k": "A mixed pair takes the other $\\dfrac{15}{28}$."
        }
       ],
       "ans": "$\\dfrac{13}{28}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g10-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two games",
     "stem": "A player wins each game with probability $0.6$, and the games are independent. Two games are played.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the probability of winning both, and of losing both?",
       "sol": [
        {
         "p": "Losing has probability $0.4$."
        },
        {
         "f": "[[tree W 0.6 > W 0.6, L 0.4 | L 0.4 > W 0.6, L 0.4]]",
         "c": "W is a win and L is a loss. Multiply along each path."
        },
        {
         "w": "$0.6 \\times 0.6 = 0.36$",
         "r": "Both wins.",
         "m": "M1"
        },
        {
         "w": "$0.4 \\times 0.4 = 0.16$",
         "r": "Both losses.",
         "m": "A1",
         "rules": [
          [
           "Two independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           "two games"
          ]
         ],
         "y": "When the first result has no effect on the second, the same share of those cases also gives the second."
        },
        {
         "k": "Both values are less than the single chances."
        }
       ],
       "ans": "$0.36$, $0.16$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What is the probability of winning exactly one game?",
       "sol": [
        {
         "p": "Take both of the other cases away from $1$."
        },
        {
         "w": "$1 - 0.36 - 0.16$",
         "r": "Remove the two cases.",
         "m": "M1"
        },
        {
         "w": "$0.48$",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Tree diagram paths",
           "multiply along a path, then add the paths that count",
           "win-lose and lose-win"
          ]
         ],
         "y": "Along one path every step happens. Two different paths can never happen together."
        },
        {
         "k": "It is also $2 \\times 0.6 \\times 0.4$."
        }
       ],
       "ans": "$0.48$"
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
   "title": "Samples and populations",
   "skills": "Random samples and predictions",
   "topic": "Probability and statistics",
   "uses": [
    3
   ],
   "goal": "A fair sample lets you say something about the whole group.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g10-p5-m1",
     "type": "mcq",
     "kind": "A fair sample",
     "stem": "A school wants to know the favorite sport of its students. Which sample is most likely to be random?",
     "opts": [
      {
       "t": "The members of the football team",
       "fb": "They already like football.",
       "ok": false,
       "y": "Chose a special group."
      },
      {
       "t": "Every tenth name from the list of all students",
       "fb": "Every student has the same kind of chance.",
       "ok": true
      },
      {
       "t": "Students in the library at lunch",
       "fb": "Only some students go there.",
       "ok": false,
       "y": "Picked one place."
      },
      {
       "t": "Friends of the person asking",
       "fb": "Friends often share tastes.",
       "ok": false,
       "y": "Chose convenient people."
      }
     ],
     "sol": [
      {
       "p": "Ask whether everyone had a fair chance."
      },
      {
       "w": "The list method reaches the whole school",
       "r": "Compare the methods.",
       "rules": [
        [
         "Random sample",
         "every member of the population has the same chance of being chosen",
         "every member can be picked"
        ]
       ],
       "y": "A fair sample tends to look like the group it came from."
      },
      {
       "k": "The other three lean toward one group."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p5-m2",
     "type": "mcq",
     "kind": "Walking to school",
     "stem": "In a random sample of $40$ students, $14$ walk to school. The school has $600$ students. About how many walk?",
     "opts": [
      {
       "t": "$14$",
       "fb": "That is only the sample.",
       "ok": false,
       "y": "Copied the sample count."
      },
      {
       "t": "$210$",
       "fb": "$\\dfrac{14}{40}$ of $600$.",
       "ok": true
      },
      {
       "t": "$40$",
       "fb": "Scale the sample up.",
       "ok": false,
       "y": "Used the sample size."
      },
      {
       "t": "$390$",
       "fb": "That is the number who do not walk.",
       "ok": false,
       "y": "Took the complement."
      }
     ],
     "sol": [
      {
       "p": "Find the fraction in the sample and apply it to the school."
      },
      {
       "w": "$\\dfrac{14}{40} \\times 600 = 210$",
       "r": "Scale the fraction.",
       "rules": [
        [
         "Random sample",
         "every member of the population has the same chance of being chosen",
         "fraction $\\dfrac{14}{40}$"
        ]
       ],
       "y": "A fair sample tends to look like the group it came from."
      },
      {
       "k": "$600$ is $15$ times $40$, and $15 \\times 14 = 210$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p5-m3",
     "type": "mcq",
     "kind": "Sample or population",
     "stem": "A scientist checks $50$ fish caught from a lake to learn about all the fish. What are the $50$ fish?",
     "opts": [
      {
       "t": "The sample",
       "fb": "They are the part that is studied.",
       "ok": true
      },
      {
       "t": "The result",
       "fb": "A result comes after checking.",
       "ok": false,
       "y": "Chose an outcome."
      },
      {
       "t": "The variable",
       "fb": "The variable is what is measured.",
       "ok": false,
       "y": "Chose the measurement."
      },
      {
       "t": "The population",
       "fb": "The population is all the fish in the lake.",
       "ok": false,
       "y": "Mixed up the two words."
      }
     ],
     "sol": [
      {
       "p": "Population is everyone and sample is the part looked at."
      },
      {
       "w": "The $50$ fish are the sample",
       "r": "Match the word.",
       "rules": [
        [
         "Random sample",
         "every member of the population has the same chance of being chosen",
         "part of a population"
        ]
       ],
       "y": "A fair sample tends to look like the group it came from."
      },
      {
       "k": "The whole lake holds many more fish."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Library survey",
     "stem": "In a random sample of $60$ readers, $25$ prefer fiction. There are $900$ readers.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "About how many of all readers prefer fiction?",
       "sol": [
        {
         "p": "Scale the sample fraction."
        },
        {
         "w": "$\\dfrac{25}{60} \\times 900$",
         "r": "Fraction times the population.",
         "m": "M1"
        },
        {
         "w": "$375$ readers",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Random sample",
           "every member of the population has the same chance of being chosen",
           "$\\dfrac{25}{60}$"
          ]
         ],
         "y": "A fair sample tends to look like the group it came from."
        },
        {
         "k": "$900$ is $15$ lots of $60$, and $15 \\times 25 = 375$."
        }
       ],
       "ans": "$375$"
      }
     ],
     "marks": 2
    },
    {
     "id": "g10-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A biased question",
     "stem": "A coach asks only the basketball team what their favorite sport is.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Why is this sample biased?",
       "sol": [
        {
         "p": "Think about who was left out."
        },
        {
         "w": "The team likely prefers basketball, so other students are left out",
         "r": "Name the problem.",
         "m": "R1"
        },
        {
         "k": "A random group would include many other sports."
        }
       ],
       "ans": "The sample favors one sport."
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe a better way to choose the sample.",
       "sol": [
        {
         "p": "Give every student an equal chance."
        },
        {
         "w": "Number every student and draw numbers at random",
         "r": "Say the method.",
         "m": "M1"
        },
        {
         "w": "This lets any student be chosen",
         "r": "Give the reason.",
         "m": "R1"
        },
        {
         "k": "Nobody is favored by the draw."
        }
       ],
       "ans": "A random draw from the whole school."
      }
     ],
     "marks": 3
    },
    {
     "id": "g10-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Three samples",
     "stem": "Three random samples of $20$ people found $7$, $9$ and $8$ who like rice.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Estimate the fraction of people who like rice.",
       "sol": [
        {
         "p": "Average the three samples."
        },
        {
         "w": "$\\dfrac{7 + 9 + 8}{3} = 8$",
         "r": "Average count.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{8}{20} = 40\\%$",
         "r": "Turn it into a fraction.",
         "m": "A1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "three samples"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "k": "Together, $24$ of $60$ is $40\\%$."
        }
       ],
       "ans": "$40\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "About how many of $450$ people like rice?",
       "sol": [
        {
         "p": "Apply the fraction to the group."
        },
        {
         "w": "$0.40 \\times 450$",
         "r": "Fraction times the population.",
         "m": "M1"
        },
        {
         "w": "$180$ people",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Random sample",
           "every member of the population has the same chance of being chosen",
           "$40\\%$"
          ]
         ],
         "y": "A fair sample tends to look like the group it came from."
        },
        {
         "k": "A tenth of $450$ is $45$, and four tenths is $180$."
        }
       ],
       "ans": "$180$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Comparing two groups",
   "skills": "Mean, spread and comparing populations",
   "topic": "Probability and statistics",
   "uses": [
    5
   ],
   "goal": "Compare the center and the spread of two sets of data.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g10-p6-m1",
     "type": "mcq",
     "kind": "Mean absolute deviation",
     "stem": "What is the mean absolute deviation of $4$, $6$, $8$, $10$?",
     "opts": [
      {
       "t": "$2$",
       "fb": "The mean is $7$ and the distances are $3, 1, 1, 3$.",
       "ok": true
      },
      {
       "t": "$8$",
       "fb": "Divide the total distance by $4$.",
       "ok": false,
       "y": "Added the distances."
      },
      {
       "t": "$7$",
       "fb": "That is the mean.",
       "ok": false,
       "y": "Stopped too early."
      },
      {
       "t": "$6$",
       "fb": "That is the range.",
       "ok": false,
       "y": "Used the largest minus smallest."
      }
     ],
     "sol": [
      {
       "p": "Find the mean, then average the distances from it."
      },
      {
       "f": "[[geo auto 330 150 | seg -.4,0 12.4,0 | dash 6,0 6,3.9 | name 6,4.4 mean 7 | seg 0,-0.15 0,0.15 | name 0,-0.65 3 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 4 | seg 3,-0.15 3,0.15 | name 3,-0.65 5 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 6 | seg 6,-0.15 6,0.15 | name 6,-0.65 7 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 8 | seg 9,-0.15 9,0.15 | name 9,-0.65 9 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 10 | seg 12,-0.15 12,0.15 | name 12,-0.65 11 | dot 1.5,0.75 | seg 1.5,0.75 6,0.75 | tag 1.5,0.75 w 3 | dot 4.5,1.6 | seg 4.5,1.6 6,1.6 | tag 4.5,1.6 w 1 | dot 7.5,2.45 | seg 7.5,2.45 6,2.45 | tag 7.5,2.45 e 1 | dot 10.5,3.3 | seg 10.5,3.3 6,3.3 | tag 10.5,3.3 e 3]]",
       "c": "Each line is the distance of a value from the mean, $7$."
      },
      {
       "w": "Mean $7$, then $\\dfrac{3 + 1 + 1 + 3}{4} = 2$",
       "r": "Average the distances.",
       "rules": [
        [
         "Mean absolute deviation",
         "the average distance of the values from the mean",
         "four values"
        ]
       ],
       "y": "Distances are taken without sign, so values above and below do not cancel."
      },
      {
       "k": "No value is more than $3$ from the mean."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p6-m2",
     "type": "mcq",
     "kind": "Difference in means",
     "stem": "Class A has mean score $70$ and class B has mean $85$. Both have mean absolute deviation $5$. The difference in means is how many times the deviation?",
     "opts": [
      {
       "t": "$3$",
       "fb": "$15 \\div 5 = 3$.",
       "ok": true
      },
      {
       "t": "$17$",
       "fb": "Divide the difference, not one mean.",
       "ok": false,
       "y": "Divided $85$ by $5$."
      },
      {
       "t": "$\\dfrac13$",
       "fb": "Divide the difference by the deviation.",
       "ok": false,
       "y": "Flipped the fraction."
      },
      {
       "t": "$15$",
       "fb": "That is the difference itself.",
       "ok": false,
       "y": "Stopped before dividing."
      }
     ],
     "sol": [
      {
       "p": "Find the gap, then divide by the deviation."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 65 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 70 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 75 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 80 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 85 | seg 12,-0.15 12,0.15 | name 12,-0.65 90 | arr 2.4,0.75 4.8,0.75 | name 3.6,1.25 5 | arr 4.8,1.9 7.2,1.9 | name 6,2.4 5 | arr 7.2,3.05 9.6,3.05 | name 8.4,3.55 5 | dot 2.4,0 | name 2.4,-1.4 A | dot 9.6,0 | name 9.6,-1.4 B]]",
       "c": "Count how many deviations of $5$ fit between the means."
      },
      {
       "w": "$\\dfrac{85 - 70}{5} = 3$",
       "r": "Divide the gap by the spread.",
       "rules": [
        [
         "Mean absolute deviation",
         "the average distance of the values from the mean",
         "used as a unit"
        ]
       ],
       "y": "Distances are taken without sign, so values above and below do not cancel."
      },
      {
       "k": "Three spreads of $5$ make $15$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p6-m3",
     "type": "mcq",
     "kind": "Outliers",
     "stem": "Which measure of center is changed least by one very large value?",
     "opts": [
      {
       "t": "The median",
       "fb": "It depends on the middle position only.",
       "ok": true
      },
      {
       "t": "The mean",
       "fb": "A large value pulls the mean up.",
       "ok": false,
       "y": "Forgot the mean uses all values."
      },
      {
       "t": "The total",
       "fb": "The total grows with every value.",
       "ok": false,
       "y": "Chose a sum."
      },
      {
       "t": "The range",
       "fb": "The range is a spread and changes a lot.",
       "ok": false,
       "y": "Chose a spread."
      }
     ],
     "sol": [
      {
       "p": "Think about what one extreme value changes."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.2,-0.15 1.2,0.15 | name 1.2,-0.65 2 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 4 | seg 3.6,-0.15 3.6,0.15 | name 3.6,-0.65 6 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 8 | seg 6,-0.15 6,0.15 | name 6,-0.65 10 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 12 | seg 8.4,-0.15 8.4,0.15 | name 8.4,-0.65 14 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 16 | seg 10.8,-0.15 10.8,0.15 | name 10.8,-0.65 18 | seg 12,-0.15 12,0.15 | name 12,-0.65 20 | dot 0.6,0 | dot 1.2,0 | dot 1.8,0 | dot 3,0 | dot 11.4,0 | dot 1.8,0 | name 1.8,0.7 median | dot 3.6,0 | name 3.6,1.4 mean]]",
       "c": "The large value pulls the mean. The median stays with most of the data."
      },
      {
       "w": "The median barely moves",
       "r": "Compare the measures.",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "pulled by extremes"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "k": "Adding $100$ to $1, 2, 3$ moves the median by little."
      }
     ],
     "marks": 1
    },
    {
     "id": "g10-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Plant heights",
     "stem": "Plant heights in cm were $12$, $14$, $15$, $17$, $17$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the mean height.",
       "sol": [
        {
         "p": "Add the heights and divide by the number of plants."
        },
        {
         "f": "[[geo auto 330 150 | seg -.4,0 12.4,0 | dash 6.857,0 6.857,4.75 | name 6.857,5.25 mean 15 | seg 0,-0.15 0,0.15 | name 0,-0.65 11 | seg 1.714,-0.15 1.714,0.15 | name 1.714,-0.65 12 | seg 3.429,-0.15 3.429,0.15 | name 3.429,-0.65 13 | seg 5.143,-0.15 5.143,0.15 | name 5.143,-0.65 14 | seg 6.857,-0.15 6.857,0.15 | name 6.857,-0.65 15 | seg 8.571,-0.15 8.571,0.15 | name 8.571,-0.65 16 | seg 10.286,-0.15 10.286,0.15 | name 10.286,-0.65 17 | seg 12,-0.15 12,0.15 | name 12,-0.65 18 | dot 1.714,0.75 | seg 1.714,0.75 6.857,0.75 | tag 1.714,0.75 w 3 | dot 5.143,1.6 | seg 5.143,1.6 6.857,1.6 | tag 5.143,1.6 w 1 | dot 6.857,2.45 | tag 6.857,2.45 e 0 | dot 10.286,3.3 | seg 10.286,3.3 6.857,3.3 | tag 10.286,3.3 e 2 | dot 10.286,4.15 | seg 10.286,4.15 6.857,4.15 | tag 10.286,4.15 e 2]]",
         "c": "The mean is the balance point. The distances below it add to $4$, and so do the distances above it."
        },
        {
         "w": "$12 + 14 + 15 + 17 + 17 = 75$",
         "r": "Total height.",
         "m": "M1"
        },
        {
         "w": "$75 \\div 5 = 15$ cm",
         "r": "Divide by the count.",
         "m": "A1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "five plants"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "k": "The distances above and below $15$ balance."
        }
       ],
       "ans": "$15$ cm"
      }
     ],
     "marks": 2
    },
    {
     "id": "g10-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Race times",
     "stem": "Team A times in seconds were $22$, $24$, $25$, $27$, $27$. Team B times were $28$, $30$, $31$, $33$, $33$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the mean and mean absolute deviation of each team.",
       "sol": [
        {
         "p": "Do the same steps for both teams."
        },
        {
         "w": "Means $25$ and $31$",
         "r": "Average each list.",
         "m": "M1"
        },
        {
         "w": "Distances of team A are $3, 1, 0, 2, 2$ with mean $1.6$",
         "r": "Average the distances.",
         "m": "M1"
        },
        {
         "w": "Team B also has deviation $1.6$",
         "r": "Its distances match.",
         "m": "A1",
         "rules": [
          [
           "Mean absolute deviation",
           "the average distance of the values from the mean",
           "two teams"
          ]
         ],
         "y": "Distances are taken without sign, so values above and below do not cancel."
        },
        {
         "k": "Team B is every time of team A plus $6$."
        }
       ],
       "ans": "Means $25$, $31$; deviations $1.6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is the difference between the teams large compared with the spread?",
       "sol": [
        {
         "p": "Divide the gap by the deviation."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 20 | seg 0.8,-0.15 0.8,0.15 | seg 1.6,-0.15 1.6,0.15 | seg 2.4,-0.15 2.4,0.15 | seg 3.2,-0.15 3.2,0.15 | seg 4,-0.15 4,0.15 | name 4,-0.65 25 | seg 4.8,-0.15 4.8,0.15 | seg 5.6,-0.15 5.6,0.15 | seg 6.4,-0.15 6.4,0.15 | seg 7.2,-0.15 7.2,0.15 | seg 8,-0.15 8,0.15 | name 8,-0.65 30 | seg 8.8,-0.15 8.8,0.15 | seg 9.6,-0.15 9.6,0.15 | seg 10.4,-0.15 10.4,0.15 | seg 11.2,-0.15 11.2,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 35 | dot 1.6,0 | dot 3.2,0 | dot 4,0 | dot 5.6,0 | dot 6.4,0 | dot 8,0 | dot 8.8,0 | dot 10.4,0 | dot 4,0 | name 4,0.9 A | dot 8.8,0 | name 8.8,0.9 B]]",
         "c": "The means are marked A and B. The times of the two teams do not overlap."
        },
        {
         "w": "$(31 - 25) \\div 1.6 = 3.75$",
         "r": "Gap over spread.",
         "m": "M1"
        },
        {
         "w": "Yes, the gap is almost $4$ deviations",
         "r": "Interpret.",
         "m": "A1",
         "rules": [
          [
           "Mean absolute deviation",
           "the average distance of the values from the mean",
           "used as a unit"
          ]
         ],
         "y": "Distances are taken without sign, so values above and below do not cancel."
        },
        {
         "k": "A gap this many spreads shows little overlap."
        }
       ],
       "ans": "Yes, $3.75$ deviations"
      }
     ],
     "marks": 5
    },
    {
     "id": "g10-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two quiz groups",
     "stem": "Group X scored $6$, $7$, $7$, $8$, $12$ and group Y scored $7$, $8$, $8$, $8$, $9$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the mean and median of each group.",
       "sol": [
        {
         "p": "Add for the mean and find the middle for the median."
        },
        {
         "w": "Both means are $40 \\div 5 = 8$",
         "r": "Total each group.",
         "m": "M1"
        },
        {
         "w": "Medians $7$ and $8$",
         "r": "Take the middle values.",
         "m": "A1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "two groups"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "k": "Each list sums to $40$."
        }
       ],
       "ans": "Means $8$, $8$; medians $7$, $8$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Which group is more spread out? Use the mean absolute deviation.",
       "sol": [
        {
         "p": "Average the distances from $8$."
        },
        {
         "f": "[[geo auto 330 150 | seg -.4,0 12.4,0 | dash 4.5,0 4.5,4.75 | name 4.5,5.25 mean 8 | seg 0,-0.15 0,0.15 | name 0,-0.65 5 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 6 | seg 3,-0.15 3,0.15 | name 3,-0.65 7 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 8 | seg 6,-0.15 6,0.15 | name 6,-0.65 9 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 10 | seg 9,-0.15 9,0.15 | name 9,-0.65 11 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 12 | seg 12,-0.15 12,0.15 | name 12,-0.65 13 | dot 1.5,0.75 | seg 1.5,0.75 4.5,0.75 | tag 1.5,0.75 w 2 | dot 3,1.6 | seg 3,1.6 4.5,1.6 | tag 3,1.6 w 1 | dot 3,2.45 | seg 3,2.45 4.5,2.45 | tag 3,2.45 w 1 | dot 4.5,3.3 | tag 4.5,3.3 e 0 | dot 10.5,4.15 | seg 10.5,4.15 4.5,4.15 | tag 10.5,4.15 e 4]]",
         "c": "Group X has one value far from the mean of $8$."
        },
        {
         "w": "X: $\\dfrac{2 + 1 + 1 + 0 + 4}{5} = 1.6$",
         "r": "Group X deviation.",
         "m": "M1"
        },
        {
         "w": "Y: $\\dfrac{1 + 0 + 0 + 0 + 1}{5} = 0.4$",
         "r": "Group Y deviation.",
         "m": "M1"
        },
        {
         "w": "Group X is much more spread out",
         "r": "Compare the two.",
         "m": "A1",
         "rules": [
          [
           "Mean absolute deviation",
           "the average distance of the values from the mean",
           "two groups"
          ]
         ],
         "y": "Distances are taken without sign, so values above and below do not cancel."
        },
        {
         "k": "X reaches $12$ while Y stays close to $8$."
        }
       ],
       "ans": "Group X"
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
   "id": "g10-a-s-m1",
   "type": "mcq",
   "kind": "Sandwich",
   "stem": "A sandwich uses one of $2$ breads and one of $5$ fillings. How many sandwiches are possible?",
   "opts": [
    {
     "t": "$25$",
     "fb": "There are only two breads.",
     "ok": false,
     "y": "Squared the fillings."
    },
    {
     "t": "$7$",
     "fb": "The choices multiply.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$10$",
     "fb": "$2 \\times 5 = 10$.",
     "ok": true
    },
    {
     "t": "$32$",
     "fb": "Multiply, do not raise a power.",
     "ok": false,
     "y": "Computed $2^5$."
    }
   ],
   "sol": [
    {
     "p": "Multiply the counts."
    },
    {
     "f": "[[geo auto 270 100 | name 0.8,0.5 A | name 2.4,0.5 B | name 4,0.5 C | name 5.6,0.5 D | name 7.2,0.5 E | name -1.4,-0.5 bread 1 | plain 0,-1 1.6,-1 1.6,0 0,0 | plain 1.6,-1 3.2,-1 3.2,0 1.6,0 | plain 3.2,-1 4.8,-1 4.8,0 3.2,0 | plain 4.8,-1 6.4,-1 6.4,0 4.8,0 | plain 6.4,-1 8,-1 8,0 6.4,0 | name -1.4,-1.5 bread 2 | plain 0,-2 1.6,-2 1.6,-1 0,-1 | plain 1.6,-2 3.2,-2 3.2,-1 1.6,-1 | plain 3.2,-2 4.8,-2 4.8,-1 3.2,-1 | plain 4.8,-2 6.4,-2 6.4,-1 4.8,-1 | plain 6.4,-2 8,-2 8,-1 6.4,-1]]",
     "c": "Each box is one sandwich."
    },
    {
     "w": "$2 \\times 5 = 10$",
     "r": "Multiply.",
     "rules": [
      [
       "Multiplication principle",
       "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
       "$2$ then $5$"
      ]
     ],
     "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
    },
    {
     "k": "Each bread gives five sandwiches."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g10-a-s-m2",
   "type": "mcq",
   "kind": "Pens",
   "stem": "A box has $6$ pencils and $4$ pens. One item is picked at random. What is the probability of a pen?",
   "opts": [
    {
     "t": "$\\dfrac23$",
     "fb": "Divide by all the items.",
     "ok": false,
     "y": "Compared pens with pencils."
    },
    {
     "t": "$\\dfrac25$",
     "fb": "$4$ of $10$.",
     "ok": true
    },
    {
     "t": "$\\dfrac35$",
     "fb": "That is a pencil.",
     "ok": false,
     "y": "Picked the other kind."
    },
    {
     "t": "$\\dfrac14$",
     "fb": "There are ten items.",
     "ok": false,
     "y": "Used $4$ as the total."
    }
   ],
   "sol": [
    {
     "p": "Pens over all items."
    },
    {
     "w": "$\\dfrac{4}{10} = \\dfrac25$",
     "r": "Simplify the fraction.",
     "rules": [
      [
       "Probability",
       "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
       "$4$ of $10$"
      ]
     ],
     "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
    },
    {
     "k": "Two of every five items are pens."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g10-a-s-m3",
   "type": "mcq",
   "kind": "Heads",
   "stem": "A coin lands heads $45$ times in $100$ flips. What is the experimental probability of heads?",
   "opts": [
    {
     "t": "$45$",
     "fb": "A probability is at most $1$.",
     "ok": false,
     "y": "Gave the count."
    },
    {
     "t": "$0.5$",
     "fb": "Use the results.",
     "ok": false,
     "y": "Gave the theoretical value."
    },
    {
     "t": "$0.45$",
     "fb": "$45 \\div 100$.",
     "ok": true
    },
    {
     "t": "$0.55$",
     "fb": "That is tails.",
     "ok": false,
     "y": "Used the complement."
    }
   ],
   "sol": [
    {
     "p": "Results over trials."
    },
    {
     "w": "$45 \\div 100 = 0.45$",
     "r": "Divide the heads by the flips.",
     "rules": [
      [
       "Experimental probability",
       "$\\dfrac{\\text{times it happened}}{\\text{number of trials}}$",
       "$45$ of $100$"
      ]
     ],
     "y": "Results from trials estimate the chance, and more trials give a steadier estimate."
    },
    {
     "k": "The result is just under one half."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g10-a-s-m4",
   "type": "mcq",
   "kind": "Twice",
   "stem": "The spinner with $3$ equal parts is spun twice. What is the probability of A both times?\n\n[[geo auto | circ 0,0 3 | dot 0,0 | seg 0,0 0,3 | seg 0,0 2.6,-1.5 | seg 0,0 -2.6,-1.5 | name 1.77,1.02 A | name 0,-2.04 B | name -1.77,1.02 C]]",
   "opts": [
    {
     "t": "$\\dfrac13$",
     "fb": "Two spins make it rarer.",
     "ok": false,
     "y": "Used one spin."
    },
    {
     "t": "$\\dfrac19$",
     "fb": "$\\dfrac13 \\times \\dfrac13$.",
     "ok": true
    },
    {
     "t": "$\\dfrac23$",
     "fb": "Multiply for both.",
     "ok": false,
     "y": "Added the chances."
    },
    {
     "t": "$\\dfrac16$",
     "fb": "The spins are separate.",
     "ok": false,
     "y": "Added the denominators."
    }
   ],
   "sol": [
    {
     "p": "Multiply the two chances."
    },
    {
     "f": "[[geo auto 190 130 | name 0.8,0.5 A | name 2.4,0.5 B | name 4,0.5 C | name -0.7,-0.5 A | part 0,-1 1.6,-1 1.6,0 0,0 | plain 1.6,-1 3.2,-1 3.2,0 1.6,0 | plain 3.2,-1 4.8,-1 4.8,0 3.2,0 | name -0.7,-1.5 B | plain 0,-2 1.6,-2 1.6,-1 0,-1 | plain 1.6,-2 3.2,-2 3.2,-1 1.6,-1 | plain 3.2,-2 4.8,-2 4.8,-1 3.2,-1 | name -0.7,-2.5 C | plain 0,-3 1.6,-3 1.6,-2 0,-2 | plain 1.6,-3 3.2,-3 3.2,-2 1.6,-2 | plain 3.2,-3 4.8,-3 4.8,-2 3.2,-2]]",
     "c": "All nine pairs are equally likely."
    },
    {
     "w": "$\\dfrac13 \\times \\dfrac13 = \\dfrac19$",
     "r": "Multiply.",
     "rules": [
      [
       "Two independent events",
       "$P(A \\text{ and } B) = P(A) \\times P(B)$",
       "two spins"
      ]
     ],
     "y": "When the first result has no effect on the second, the same share of those cases also gives the second."
    },
    {
     "k": "One of nine pairs is A, A."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g10-a-s-m5",
   "type": "mcq",
   "kind": "Pets",
   "stem": "In a random sample of $30$ families, $12$ have a pet. About how many of $500$ families have a pet?",
   "opts": [
    {
     "t": "$180$",
     "fb": "Use the sample size $30$.",
     "ok": false,
     "y": "Divided by $12$ first."
    },
    {
     "t": "$200$",
     "fb": "$\\dfrac{12}{30}$ of $500$.",
     "ok": true
    },
    {
     "t": "$12$",
     "fb": "Scale up.",
     "ok": false,
     "y": "Gave the sample count."
    },
    {
     "t": "$300$",
     "fb": "That has no pet.",
     "ok": false,
     "y": "Took the complement."
    }
   ],
   "sol": [
    {
     "p": "Sample fraction times the population."
    },
    {
     "w": "$\\dfrac{12}{30} \\times 500 = 200$",
     "r": "Scale.",
     "rules": [
      [
       "Random sample",
       "every member of the population has the same chance of being chosen",
       "two fifths"
      ]
     ],
     "y": "A fair sample tends to look like the group it came from."
    },
    {
     "k": "Two fifths of $500$ is $200$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "g10-a-s-m6",
   "type": "mcq",
   "kind": "Spread",
   "stem": "Find the mean absolute deviation of $2$, $4$, $9$, $9$.",
   "opts": [
    {
     "t": "$7$",
     "fb": "That is the range.",
     "ok": false,
     "y": "Used the range."
    },
    {
     "t": "$3$",
     "fb": "Mean $6$, distances $4, 2, 3, 3$.",
     "ok": true
    },
    {
     "t": "$6$",
     "fb": "That is the mean.",
     "ok": false,
     "y": "Stopped early."
    },
    {
     "t": "$12$",
     "fb": "Divide by $4$.",
     "ok": false,
     "y": "Added the distances."
    }
   ],
   "sol": [
    {
     "p": "Mean first, then the average distance."
    },
    {
     "f": "[[geo auto 330 150 | seg -.4,0 12.4,0 | dash 6.667,0 6.667,3.9 | name 6.667,4.4 mean 6 | seg 0,-0.15 0,0.15 | name 0,-0.65 1 | seg 1.333,-0.15 1.333,0.15 | name 1.333,-0.65 2 | seg 2.667,-0.15 2.667,0.15 | name 2.667,-0.65 3 | seg 4,-0.15 4,0.15 | name 4,-0.65 4 | seg 5.333,-0.15 5.333,0.15 | name 5.333,-0.65 5 | seg 6.667,-0.15 6.667,0.15 | name 6.667,-0.65 6 | seg 8,-0.15 8,0.15 | name 8,-0.65 7 | seg 9.333,-0.15 9.333,0.15 | name 9.333,-0.65 8 | seg 10.667,-0.15 10.667,0.15 | name 10.667,-0.65 9 | seg 12,-0.15 12,0.15 | name 12,-0.65 10 | dot 1.333,0.75 | seg 1.333,0.75 6.667,0.75 | tag 1.333,0.75 w 4 | dot 4,1.6 | seg 4,1.6 6.667,1.6 | tag 4,1.6 w 2 | dot 10.667,2.45 | seg 10.667,2.45 6.667,2.45 | tag 10.667,2.45 e 3 | dot 10.667,3.3 | seg 10.667,3.3 6.667,3.3 | tag 10.667,3.3 e 3]]",
     "c": "Each line is the distance of a value from the mean, $6$."
    },
    {
     "w": "$\\dfrac{4 + 2 + 3 + 3}{4} = 3$",
     "r": "Average the distances from $6$.",
     "rules": [
      [
       "Mean absolute deviation",
       "the average distance of the values from the mean",
       "four values"
      ]
     ],
     "y": "Distances are taken without sign, so values above and below do not cancel."
    },
    {
     "k": "The distances are all near $3$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "g10-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Uniform",
   "stem": "A uniform has $3$ shirt colors, $2$ pairs of pants and $3$ pairs of socks.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many uniforms are possible?",
     "sol": [
      {
       "p": "Multiply the three counts."
      },
      {
       "w": "$3 \\times 2 \\times 3$",
       "r": "One of each.",
       "m": "M1"
      },
      {
       "w": "$18$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$3$, $2$, $3$"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "Each shirt has $6$ pairings."
      }
     ],
     "ans": "$18$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "One shirt color is sold out. How many uniforms remain?",
     "sol": [
      {
       "p": "Use two shirt colors."
      },
      {
       "w": "$2 \\times 2 \\times 3$",
       "r": "Count again.",
       "m": "M1"
      },
      {
       "w": "$12$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$2$, $2$, $3$"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "Losing a shirt removes its $6$ uniforms."
      }
     ],
     "ans": "$12$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g10-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Number cards",
   "stem": "Cards numbered $10$ to $29$ are mixed, and one is picked.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is the probability of a multiple of $5$?",
     "sol": [
      {
       "p": "Count the cards and the multiples."
      },
      {
       "w": "$20$ cards with $10, 15, 20, 25$",
       "r": "List them.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac15$",
       "r": "Four out of twenty.",
       "m": "A1",
       "rules": [
        [
         "Probability",
         "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
         "$4$ of $20$"
        ]
       ],
       "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
      },
      {
       "k": "Every fifth card is a multiple of $5$."
      }
     ],
     "ans": "$\\dfrac15$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What is the probability of an odd number?",
     "sol": [
      {
       "p": "Half of consecutive numbers are odd."
      },
      {
       "w": "$10$ odd cards of $20$",
       "r": "Count them.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac12$",
       "r": "Simplify ten twentieths.",
       "m": "A1",
       "rules": [
        [
         "Probability",
         "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
         "$10$ of $20$"
        ]
       ],
       "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
      },
      {
       "k": "Even and odd cards alternate."
      }
     ],
     "ans": "$\\dfrac12$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g10-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Bottle caps",
   "stem": "A bottle cap is flipped $200$ times and lands top up $130$ times.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "What is the experimental probability of top up?",
     "sol": [
      {
       "p": "Divide by the number of flips."
      },
      {
       "w": "$0.65$",
       "r": "Divide $130$ by $200$.",
       "m": "A1",
       "rules": [
        [
         "Experimental probability",
         "$\\dfrac{\\text{times it happened}}{\\text{number of trials}}$",
         "$130$ of $200$"
        ]
       ],
       "y": "Results from trials estimate the chance, and more trials give a steadier estimate."
      },
      {
       "k": "It is more than one half."
      }
     ],
     "ans": "$0.65$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "About how many times would it land top up in $500$ flips?",
     "sol": [
      {
       "p": "Multiply the chance by the number of flips."
      },
      {
       "w": "$0.65 \\times 500$",
       "r": "Scale up.",
       "m": "M1"
      },
      {
       "w": "$325$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$500 \\times 0.65$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "k": "$500$ is $2.5$ times $200$, and $2.5 \\times 130 = 325$."
      }
     ],
     "ans": "$325$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g10-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Two yellows",
   "stem": "The bag has $4$ red (R) and $6$ yellow (Y) counters. Two are picked without replacement.\n\n[[geo auto | plain -1,-1 7.4,-1 7.4,2.6 -1,2.6 | circ 0,0 0.6 | name 0,0 R | circ 1.6,0 0.6 | name 1.6,0 R | circ 3.2,0 0.6 | name 3.2,0 R | circ 4.8,0 0.6 | name 4.8,0 R | circ 6.4,0 0.6 | name 6.4,0 Y | circ 0,1.6 0.6 | name 0,1.6 Y | circ 1.6,1.6 0.6 | name 1.6,1.6 Y | circ 3.2,1.6 0.6 | name 3.2,1.6 Y | circ 4.8,1.6 0.6 | name 4.8,1.6 Y | circ 6.4,1.6 0.6 | name 6.4,1.6 Y]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "What is the probability both are yellow?",
     "sol": [
      {
       "p": "The second pick comes from $9$ counters."
      },
      {
       "f": "[[tree Y 6/10 > Y 5/9, R 4/9 | R 4/10 > Y 6/9, R 3/9]]",
       "c": "One counter is missing for the second pick. Follow the top path."
      },
      {
       "w": "$\\dfrac{6}{10}$",
       "r": "First yellow.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac59$",
       "r": "Second yellow after one is gone.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac13$",
       "r": "Multiply and simplify.",
       "m": "A1",
       "rules": [
        [
         "Dependent events",
         "$P(A \\text{ then } B) = P(A) \\times P(B \\text{ after } A)$",
         "yellow then yellow"
        ]
       ],
       "y": "The first result changes what is left, so the second chance is worked out from the new total."
      },
      {
       "k": "$\\dfrac{30}{90}$ is one third."
      }
     ],
     "ans": "$\\dfrac13$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g10-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A new park",
   "stem": "A town of $4000$ asked a random sample of $80$ people, and $52$ support a new park.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What percent of the sample supports it?",
     "sol": [
      {
       "p": "Divide by the sample size."
      },
      {
       "w": "$52 \\div 80 = 0.65$",
       "r": "Divide the supporters by the sample.",
       "m": "M1"
      },
      {
       "w": "$65\\%$",
       "r": "Change to a percent.",
       "m": "A1",
       "rules": [
        [
         "Random sample",
         "every member of the population has the same chance of being chosen",
         "$52$ of $80$"
        ]
       ],
       "y": "A fair sample tends to look like the group it came from."
      },
      {
       "k": "Going back, $52$ people make up the stated share of $80$."
      }
     ],
     "ans": "$65\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "About how many townspeople support it?",
     "sol": [
      {
       "p": "Apply the percent to the town."
      },
      {
       "w": "$0.65 \\times 4000$",
       "r": "Scale up.",
       "m": "M1"
      },
      {
       "w": "$2600$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Random sample",
         "every member of the population has the same chance of being chosen",
         "$65\\%$"
        ]
       ],
       "y": "A fair sample tends to look like the group it came from."
      },
      {
       "k": "$4000$ is $50$ samples, and $50 \\times 52 = 2600$."
      }
     ],
     "ans": "$2600$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "g10-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Two bus routes",
   "stem": "Route A times in minutes were $12$, $13$, $14$, $15$, $16$. Route B times were $18$, $19$, $20$, $21$, $22$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the mean and deviation of each route.",
     "sol": [
      {
       "p": "Treat each route the same way."
      },
      {
       "w": "Means $14$ and $20$",
       "r": "Average each list.",
       "m": "M1"
      },
      {
       "w": "Distances $2, 1, 0, 1, 2$",
       "r": "Both lists have these.",
       "m": "M1"
      },
      {
       "w": "Each deviation is $1.2$",
       "r": "Average the distances.",
       "m": "A1",
       "rules": [
        [
         "Mean absolute deviation",
         "the average distance of the values from the mean",
         "two routes"
        ]
       ],
       "y": "Distances are taken without sign, so values above and below do not cancel."
      },
      {
       "k": "Route B is Route A plus $6$."
      }
     ],
     "ans": "Means $14$, $20$; deviations $1.2$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "The difference of the means is how many deviations?",
     "sol": [
      {
       "p": "Measure the gap in units of one deviation."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 11 | seg 1,-0.15 1,0.15 | name 1,-0.65 12 | seg 2,-0.15 2,0.15 | name 2,-0.65 13 | seg 3,-0.15 3,0.15 | name 3,-0.65 14 | seg 4,-0.15 4,0.15 | name 4,-0.65 15 | seg 5,-0.15 5,0.15 | name 5,-0.65 16 | seg 6,-0.15 6,0.15 | name 6,-0.65 17 | seg 7,-0.15 7,0.15 | name 7,-0.65 18 | seg 8,-0.15 8,0.15 | name 8,-0.65 19 | seg 9,-0.15 9,0.15 | name 9,-0.65 20 | seg 10,-0.15 10,0.15 | name 10,-0.65 21 | seg 11,-0.15 11,0.15 | name 11,-0.65 22 | seg 12,-0.15 12,0.15 | name 12,-0.65 23 | arr 3,0.75 9,0.75 | name 6,1.25 6 | dot 1,0 | dot 2,0 | dot 3,0 | dot 4,0 | dot 5,0 | dot 7,0 | dot 8,0 | dot 9,0 | dot 10,0 | dot 11,0 | dot 3,0 | name 3,-1.4 A | dot 9,0 | name 9,-1.4 B]]",
       "c": "The arrow joins the means of the two routes."
      },
      {
       "w": "$6 \\div 1.2 = 5$",
       "r": "Gap over spread.",
       "m": "A1",
       "rules": [
        [
         "Mean absolute deviation",
         "the average distance of the values from the mean",
         "used as a unit"
        ]
       ],
       "y": "Distances are taken without sign, so values above and below do not cancel."
      },
      {
       "k": "Five lots of $1.2$ make $6$."
      }
     ],
     "ans": "$5$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "g10-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A color and a letter",
   "stem": "Both spinners below are spun once.\n\n[[geo auto | circ 0,0 3 | dot 0,0 | seg 0,0 0,3 | seg 0,0 3,0 | seg 0,0 0,-3 | seg 0,0 -3,0 | name 1.44,1.44 red | name 1.44,-1.44 blue | name -1.44,-1.44 green | name -1.44,1.44 gold]]\n\n[[geo auto | circ 0,0 3 | dot 0,0 | seg 0,0 0,3 | seg 0,0 2.6,-1.5 | seg 0,0 -2.6,-1.5 | name 1.77,1.02 A | name 0,-2.04 B | name -1.77,1.02 C]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many outcomes are possible?",
     "sol": [
      {
       "p": "Multiply the parts of the two spinners."
      },
      {
       "w": "$4 \\times 3$",
       "r": "Colors times letters.",
       "m": "M1"
      },
      {
       "w": "$12$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$4$ then $3$"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "Each color pairs with three letters."
      }
     ],
     "ans": "$12$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What is the probability of red and B?",
     "sol": [
      {
       "p": "One of the pairs is wanted."
      },
      {
       "w": "$\\dfrac14 \\times \\dfrac13$",
       "r": "Multiply the chances.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{1}{12}$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Probability",
         "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
         "one of twelve"
        ]
       ],
       "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
      },
      {
       "k": "It matches one out of the $12$ outcomes."
      }
     ],
     "ans": "$\\dfrac{1}{12}$"
    }
   ],
   "marks": 4,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "g10-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Seeds",
   "stem": "A gardener planted $50$ seeds and $45$ sprouted.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is the experimental probability that a seed sprouts?",
     "sol": [
      {
       "p": "Divide sprouted by planted."
      },
      {
       "w": "$45 \\div 50$",
       "r": "Set up the fraction.",
       "m": "M1"
      },
      {
       "w": "$0.9$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Experimental probability",
         "$\\dfrac{\\text{times it happened}}{\\text{number of trials}}$",
         "$45$ of $50$"
        ]
       ],
       "y": "Results from trials estimate the chance, and more trials give a steadier estimate."
      },
      {
       "k": "Nine of every ten seeds grew."
      }
     ],
     "ans": "$0.9$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Two seeds are planted. Use your answer to estimate the chance that both sprout.",
     "sol": [
      {
       "p": "Seeds grow separately from each other."
      },
      {
       "f": "[[tree S 0.9 > S 0.9, N 0.1 | N 0.1 > S 0.9, N 0.1]]",
       "c": "S means the seed sprouts and N means it does not."
      },
      {
       "w": "$0.9 \\times 0.9$",
       "r": "Multiply the chances.",
       "m": "M1"
      },
      {
       "w": "$0.81$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Two independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         "two seeds"
        ]
       ],
       "y": "When the first result has no effect on the second, the same share of those cases also gives the second."
      },
      {
       "k": "The result is a little less than $0.9$."
      }
     ],
     "ans": "$0.81$"
    }
   ],
   "marks": 4,
   "pages": [
    3,
    4
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "g10-b-s-m1",
   "type": "mcq",
   "kind": "Missing count",
   "stem": "There are $6$ choices for the first step and some choices for the second, giving $30$ outcomes. How many choices are there for the second step?",
   "opts": [
    {
     "t": "$180$",
     "fb": "Divide, do not multiply.",
     "ok": false,
     "y": "Multiplied."
    },
    {
     "t": "$24$",
     "fb": "The counts multiply.",
     "ok": false,
     "y": "Subtracted."
    },
    {
     "t": "$36$",
     "fb": "Divide the total.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$5$",
     "fb": "$30 \\div 6 = 5$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Undo the multiplication."
    },
    {
     "w": "$30 \\div 6 = 5$",
     "r": "Divide the total by the first count.",
     "rules": [
      [
       "Multiplication principle",
       "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
       "$6 \\times$ ? $= 30$"
      ]
     ],
     "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
    },
    {
     "k": "$6 \\times 5 = 30$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g10-b-s-m2",
   "type": "mcq",
   "kind": "Beads",
   "stem": "The probability of picking a red bead is $\\dfrac38$. There are $24$ beads. How many are red?",
   "opts": [
    {
     "t": "$15$",
     "fb": "That is the number that are not red.",
     "ok": false,
     "y": "Took the complement."
    },
    {
     "t": "$3$",
     "fb": "The top number is not the count.",
     "ok": false,
     "y": "Read the numerator."
    },
    {
     "t": "$9$",
     "fb": "$\\dfrac38 \\times 24$.",
     "ok": true
    },
    {
     "t": "$8$",
     "fb": "Use both parts of the fraction.",
     "ok": false,
     "y": "Divided $24$ by $3$."
    }
   ],
   "sol": [
    {
     "p": "Take three eighths of the total."
    },
    {
     "f": "[[geo auto 290 80 | part 0,0 1.3,0 1.3,1.2 0,1.2 | name 0.65,0.6 3 | part 1.3,0 2.6,0 2.6,1.2 1.3,1.2 | name 1.95,0.6 3 | part 2.6,0 3.9,0 3.9,1.2 2.6,1.2 | name 3.25,0.6 3 | poly 3.9,0 5.2,0 5.2,1.2 3.9,1.2 | name 4.55,0.6 3 | poly 5.2,0 6.5,0 6.5,1.2 5.2,1.2 | name 5.85,0.6 3 | poly 6.5,0 7.8,0 7.8,1.2 6.5,1.2 | name 7.15,0.6 3 | poly 7.8,0 9.1,0 9.1,1.2 7.8,1.2 | name 8.45,0.6 3 | poly 9.1,0 10.4,0 10.4,1.2 9.1,1.2 | name 9.75,0.6 3]]",
     "c": "Cut $24$ beads into $8$ equal groups. Three groups are red."
    },
    {
     "w": "$\\dfrac38 \\times 24 = 9$",
     "r": "Multiply.",
     "rules": [
      [
       "Probability",
       "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
       "$\\dfrac38$ of $24$"
      ]
     ],
     "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
    },
    {
     "k": "$\\dfrac{9}{24}$ reduces to $\\dfrac38$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g10-b-s-m3",
   "type": "mcq",
   "kind": "Expected goals",
   "stem": "A player scores with probability $0.35$. About how many goals are expected in $60$ tries?",
   "opts": [
    {
     "t": "$39$",
     "fb": "That is the misses.",
     "ok": false,
     "y": "Used the complement."
    },
    {
     "t": "$35$",
     "fb": "Scale to $60$ tries.",
     "ok": false,
     "y": "Gave the percent."
    },
    {
     "t": "$21$",
     "fb": "$0.35 \\times 60$.",
     "ok": true
    },
    {
     "t": "$2.1$",
     "fb": "Move the decimal carefully.",
     "ok": false,
     "y": "Misplaced it."
    }
   ],
   "sol": [
    {
     "p": "Chance times tries."
    },
    {
     "w": "$0.35 \\times 60 = 21$",
     "r": "Multiply.",
     "rules": [
      [
       "Expected number",
       "$n \\times P(A)$",
       "$60 \\times 0.35$"
      ]
     ],
     "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
    },
    {
     "k": "A third of $60$ is $20$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g10-b-s-m4",
   "type": "mcq",
   "kind": "Which depends",
   "stem": "Which pair of events is dependent?",
   "opts": [
    {
     "t": "Flipping a coin twice",
     "fb": "A coin has no memory.",
     "ok": false,
     "y": "Thought the first flip matters."
    },
    {
     "t": "Rolling two number cubes",
     "fb": "They do not touch each other.",
     "ok": false,
     "y": "Thought cubes link."
    },
    {
     "t": "Spinning two spinners",
     "fb": "Each spin is separate.",
     "ok": false,
     "y": "Thought spins link."
    },
    {
     "t": "Picking two cards without putting the first back",
     "fb": "The first pick changes the deck.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Ask if the first result changes the chances of the second."
    },
    {
     "w": "The card pick changes what is left",
     "r": "Compare.",
     "rules": [
      [
       "Dependent events",
       "$P(A \\text{ then } B) = P(A) \\times P(B \\text{ after } A)$",
       "no replacement"
      ]
     ],
     "y": "The first result changes what is left, so the second chance is worked out from the new total."
    },
    {
     "k": "The other three give the same chances each time."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g10-b-s-m5",
   "type": "mcq",
   "kind": "Biased sample",
   "stem": "Which is a biased way to find the favorite game of a school?",
   "opts": [
    {
     "t": "Drawing names from a hat of all students",
     "fb": "Every name has a chance.",
     "ok": false,
     "y": "Misjudged a random draw."
    },
    {
     "t": "Asking every tenth student on the list",
     "fb": "That is fairly spread.",
     "ok": false,
     "y": "Misjudged a fair method."
    },
    {
     "t": "Asking only members of the chess club",
     "fb": "They are likely to choose chess.",
     "ok": true
    },
    {
     "t": "Asking a random student from each class",
     "fb": "Every class is included.",
     "ok": false,
     "y": "Misjudged a spread method."
    }
   ],
   "sol": [
    {
     "p": "Look for a group that favors one answer."
    },
    {
     "w": "The chess club favors chess",
     "r": "Judge the groups.",
     "rules": [
      [
       "Random sample",
       "every member of the population has the same chance of being chosen",
       "biased group"
      ]
     ],
     "y": "A fair sample tends to look like the group it came from."
    },
    {
     "k": "A random method would include other games."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "g10-b-s-m6",
   "type": "mcq",
   "kind": "No spread",
   "stem": "Which set has mean absolute deviation $0$?",
   "opts": [
    {
     "t": "$5, 5, 5, 5$",
     "fb": "Every value equals the mean.",
     "ok": true
    },
    {
     "t": "$4, 5, 6, 5$",
     "fb": "Some values differ from the mean.",
     "ok": false,
     "y": "Looked only at the mean."
    },
    {
     "t": "$1, 2, 3, 4$",
     "fb": "The values are spread apart.",
     "ok": false,
     "y": "Misread the list."
    },
    {
     "t": "$0, 0, 0, 4$",
     "fb": "The $4$ differs.",
     "ok": false,
     "y": "Thought zeros mean no spread."
    }
   ],
   "sol": [
    {
     "p": "No deviation means no distance from the mean."
    },
    {
     "w": "All equal values have distance $0$",
     "r": "Check each set.",
     "rules": [
      [
       "Mean absolute deviation",
       "the average distance of the values from the mean",
       "equal values"
      ]
     ],
     "y": "Distances are taken without sign, so values above and below do not cancel."
    },
    {
     "k": "The mean of the first set is $5$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "g10-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Getting to school",
   "stem": "A student can take one of $4$ bus routes and then one of $3$ train lines.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many ways are there to make the trip?",
     "sol": [
      {
       "p": "One bus, then one train."
      },
      {
       "w": "$4 \\times 3$",
       "r": "Multiply.",
       "m": "M1"
      },
      {
       "w": "$12$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$4$ then $3$"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "Each bus route connects to three trains."
      }
     ],
     "ans": "$12$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Two bus routes are closed. How many ways remain?",
     "sol": [
      {
       "p": "Count with fewer bus routes."
      },
      {
       "w": "$2 \\times 3$",
       "r": "Use two buses.",
       "m": "M1"
      },
      {
       "w": "$6$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$2$ then $3$"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "Half the buses gives half the ways."
      }
     ],
     "ans": "$6$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g10-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A number wheel",
   "stem": "A wheel has the numbers $1$ to $15$ in equal parts.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is the probability of a number greater than $9$?",
     "sol": [
      {
       "p": "Count the numbers above $9$."
      },
      {
       "w": "$10, 11, 12, 13, 14, 15$ are $6$ numbers",
       "r": "List them.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac25$",
       "r": "Six out of fifteen.",
       "m": "A1",
       "rules": [
        [
         "Probability",
         "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
         "$6$ of $15$"
        ]
       ],
       "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
      },
      {
       "k": "The other nine numbers are at most $9$."
      }
     ],
     "ans": "$\\dfrac25$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What is the probability of a multiple of $3$?",
     "sol": [
      {
       "p": "Count every third number."
      },
      {
       "w": "$3, 6, 9, 12, 15$ are $5$ numbers",
       "r": "List the multiples.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac13$",
       "r": "Five out of fifteen.",
       "m": "A1",
       "rules": [
        [
         "Probability",
         "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
         "$5$ of $15$"
        ]
       ],
       "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
      },
      {
       "k": "One in every three numbers is a multiple of $3$."
      }
     ],
     "ans": "$\\dfrac13$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g10-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Tack tosses",
   "stem": "A thumbtack is tossed $150$ times. It lands point up with experimental probability $0.4$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many times did it land point up?",
     "sol": [
      {
       "p": "Take $0.4$ of the tosses."
      },
      {
       "w": "$0.4 \\times 150$",
       "r": "Multiply.",
       "m": "M1"
      },
      {
       "w": "$60$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Experimental probability",
         "$\\dfrac{\\text{times it happened}}{\\text{number of trials}}$",
         "$0.4$ of $150$"
        ]
       ],
       "y": "Results from trials estimate the chance, and more trials give a steadier estimate."
      },
      {
       "k": "$60 \\div 150$ returns $0.4$."
      }
     ],
     "ans": "$60$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Predict how often it lands point up in $1000$ tosses.",
     "sol": [
      {
       "p": "Use the same fraction."
      },
      {
       "w": "$400$",
       "r": "Multiply $0.4$ by $1000$.",
       "m": "A1",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$1000 \\times 0.4$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "k": "Four tenths of a thousand is $400$."
      }
     ],
     "ans": "$400$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g10-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Two lamps",
   "stem": "Two lamps each work with probability $0.9$, independently.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is the probability both work?",
     "sol": [
      {
       "p": "Multiply the two chances."
      },
      {
       "f": "[[tree W 0.9 > W 0.9, N 0.1 | N 0.1 > W 0.9, N 0.1]]",
       "c": "W means a lamp works and N means it does not. Multiply along each path."
      },
      {
       "w": "$0.9 \\times 0.9$",
       "r": "Set up.",
       "m": "M1"
      },
      {
       "w": "$0.81$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Two independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         "two lamps"
        ]
       ],
       "y": "When the first result has no effect on the second, the same share of those cases also gives the second."
      },
      {
       "k": "It is below the chance for one lamp."
      }
     ],
     "ans": "$0.81$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What is the probability neither works?",
     "sol": [
      {
       "p": "Each fails with probability $0.1$."
      },
      {
       "w": "$0.1 \\times 0.1$",
       "r": "Multiply the failures.",
       "m": "M1"
      },
      {
       "w": "$0.01$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Two independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         "two failures"
        ]
       ],
       "y": "When the first result has no effect on the second, the same share of those cases also gives the second."
      },
      {
       "k": "One time in a hundred is rare."
      }
     ],
     "ans": "$0.01$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g10-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Recycling",
   "stem": "Three random samples of $25$ households found $14$, $16$ and $18$ that recycle.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Estimate the fraction that recycle.",
     "sol": [
      {
       "p": "Average the three samples."
      },
      {
       "w": "$\\dfrac{14 + 16 + 18}{3} = 16$",
       "r": "Average count.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{16}{25} = 0.64$",
       "r": "Turn into a decimal.",
       "m": "A1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "three samples"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "k": "All together, $48$ of $75$ is $0.64$."
      }
     ],
     "ans": "$0.64$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "About how many of $750$ households recycle?",
     "sol": [
      {
       "p": "Apply the fraction."
      },
      {
       "w": "$0.64 \\times 750$",
       "r": "Scale up.",
       "m": "M1"
      },
      {
       "w": "$480$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Random sample",
         "every member of the population has the same chance of being chosen",
         "$0.64$"
        ]
       ],
       "y": "A fair sample tends to look like the group it came from."
      },
      {
       "k": "$750$ is $30$ groups of $25$, and $30 \\times 16 = 480$."
      }
     ],
     "ans": "$480$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "g10-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Battery life",
   "stem": "Brand A lasted $40$, $42$, $44$, $46$, $48$ hours. Brand B lasted $47$, $49$, $51$, $53$, $55$ hours.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the mean and deviation of each brand.",
     "sol": [
      {
       "p": "Do each list in turn."
      },
      {
       "w": "Means $44$ and $51$",
       "r": "Average each list.",
       "m": "M1"
      },
      {
       "w": "Distances $4, 2, 0, 2, 4$ for both",
       "r": "The lists have the same shape.",
       "m": "M1"
      },
      {
       "w": "Each deviation is $2.4$",
       "r": "Average the distances.",
       "m": "A1",
       "rules": [
        [
         "Mean absolute deviation",
         "the average distance of the values from the mean",
         "two brands"
        ]
       ],
       "y": "Distances are taken without sign, so values above and below do not cancel."
      },
      {
       "k": "Brand B is Brand A plus $7$."
      }
     ],
     "ans": "Means $44$, $51$; deviations $2.4$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "The difference in means is about how many deviations?",
     "sol": [
      {
       "p": "See how many deviations fit in the gap."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 38 | seg 0.667,-0.15 0.667,0.15 | seg 1.333,-0.15 1.333,0.15 | name 1.333,-0.65 40 | seg 2,-0.15 2,0.15 | seg 2.667,-0.15 2.667,0.15 | name 2.667,-0.65 42 | seg 3.333,-0.15 3.333,0.15 | seg 4,-0.15 4,0.15 | name 4,-0.65 44 | seg 4.667,-0.15 4.667,0.15 | seg 5.333,-0.15 5.333,0.15 | name 5.333,-0.65 46 | seg 6,-0.15 6,0.15 | seg 6.667,-0.15 6.667,0.15 | name 6.667,-0.65 48 | seg 7.333,-0.15 7.333,0.15 | seg 8,-0.15 8,0.15 | name 8,-0.65 50 | seg 8.667,-0.15 8.667,0.15 | seg 9.333,-0.15 9.333,0.15 | name 9.333,-0.65 52 | seg 10,-0.15 10,0.15 | seg 10.667,-0.15 10.667,0.15 | name 10.667,-0.65 54 | seg 11.333,-0.15 11.333,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 56 | arr 4,0.75 8.667,0.75 | name 6.333,1.25 7 | dot 4,0 | name 4,-1.4 A | dot 8.667,0 | name 8.667,-1.4 B]]",
       "c": "The arrow joins the means of the two brands."
      },
      {
       "w": "$7 \\div 2.4 \\approx 2.9$",
       "r": "Gap over spread.",
       "m": "A1",
       "rules": [
        [
         "Mean absolute deviation",
         "the average distance of the values from the mean",
         "used as a unit"
        ]
       ],
       "y": "Distances are taken without sign, so values above and below do not cancel."
      },
      {
       "k": "Three deviations are $7.2$, just over $7$."
      }
     ],
     "ans": "About $2.9$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "g10-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A locker code",
   "stem": "A code is a letter A to D followed by a digit $1$ to $5$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many codes are there?",
     "sol": [
      {
       "p": "Multiply letters by digits."
      },
      {
       "w": "$4 \\times 5$",
       "r": "Four letters and five digits.",
       "m": "M1"
      },
      {
       "w": "$20$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$4$ then $5$"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "Five codes start with each letter."
      }
     ],
     "ans": "$20$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A code is picked at random. What is the probability it starts with A?",
     "sol": [
      {
       "p": "Count the codes that start with A."
      },
      {
       "f": "[[geo auto 240 140 | name 0.7,0.5 1 | name 2.1,0.5 2 | name 3.5,0.5 3 | name 4.9,0.5 4 | name 6.3,0.5 5 | name -0.7,-0.5 A | part 0,-1 1.4,-1 1.4,0 0,0 | part 1.4,-1 2.8,-1 2.8,0 1.4,0 | part 2.8,-1 4.2,-1 4.2,0 2.8,0 | part 4.2,-1 5.6,-1 5.6,0 4.2,0 | part 5.6,-1 7,-1 7,0 5.6,0 | name -0.7,-1.5 B | plain 0,-2 1.4,-2 1.4,-1 0,-1 | plain 1.4,-2 2.8,-2 2.8,-1 1.4,-1 | plain 2.8,-2 4.2,-2 4.2,-1 2.8,-1 | plain 4.2,-2 5.6,-2 5.6,-1 4.2,-1 | plain 5.6,-2 7,-2 7,-1 5.6,-1 | name -0.7,-2.5 C | plain 0,-3 1.4,-3 1.4,-2 0,-2 | plain 1.4,-3 2.8,-3 2.8,-2 1.4,-2 | plain 2.8,-3 4.2,-3 4.2,-2 2.8,-2 | plain 4.2,-3 5.6,-3 5.6,-2 4.2,-2 | plain 5.6,-3 7,-3 7,-2 5.6,-2 | name -0.7,-3.5 D | plain 0,-4 1.4,-4 1.4,-3 0,-3 | plain 1.4,-4 2.8,-4 2.8,-3 1.4,-3 | plain 2.8,-4 4.2,-4 4.2,-3 2.8,-3 | plain 4.2,-4 5.6,-4 5.6,-3 4.2,-3 | plain 5.6,-4 7,-4 7,-3 5.6,-3]]",
       "c": "Each box is one code. The codes that start with A make one row."
      },
      {
       "w": "$5$ of $20$ start with A",
       "r": "Count them.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac14$",
       "r": "Simplify five twentieths.",
       "m": "A1",
       "rules": [
        [
         "Probability",
         "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
         "$5$ of $20$"
        ]
       ],
       "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
      },
      {
       "k": "A is one of four equally common letters."
      }
     ],
     "ans": "$\\dfrac14$"
    }
   ],
   "marks": 4,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "g10-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Free throws",
   "stem": "A player makes a free throw with experimental probability $0.7$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "About how many are made in $40$ throws?",
     "sol": [
      {
       "p": "Multiply the chance by the throws."
      },
      {
       "w": "$0.7 \\times 40$",
       "r": "Set up.",
       "m": "M1"
      },
      {
       "w": "$28$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$40 \\times 0.7$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "k": "Seven makes in every ten throws matches the player's record."
      }
     ],
     "ans": "$28$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What is the chance of making two in a row?",
     "sol": [
      {
       "p": "Treat the two throws as independent."
      },
      {
       "f": "[[tree M 0.7 > M 0.7, N 0.3 | N 0.3 > M 0.7, N 0.3]]",
       "c": "M means the throw is made and N means it is not."
      },
      {
       "w": "$0.7 \\times 0.7$",
       "r": "Multiply.",
       "m": "M1"
      },
      {
       "w": "$0.49$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Two independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         "two throws"
        ]
       ],
       "y": "When the first result has no effect on the second, the same share of those cases also gives the second."
      },
      {
       "k": "It is under one half."
      }
     ],
     "ans": "$0.49$"
    }
   ],
   "marks": 4,
   "pages": [
    3,
    4
   ],
   "calc": true
  }
 ]
};
