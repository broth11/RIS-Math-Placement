window.UNITS=window.UNITS||{};
window.UNITS.d1={
 "id": "d1",
 "no": 1,
 "title": "Numerical Expressions and Factors",
 "pages": [
  {
   "n": 1,
   "title": "Multiplying and dividing whole numbers",
   "skills": "Whole number operations",
   "topic": "Numbers and factors",
   "uses": [],
   "goal": "Work with larger numbers by place value.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d1-p1-m1",
     "type": "mcq",
     "kind": "Product",
     "stem": "What is $47 \\times 26$?",
     "hint": "estimate",
     "opts": [
      {
       "t": "$1222$",
       "fb": "$47 \\times 20 = 940$ and $47 \\times 6 = 282$, total $1222$.",
       "ok": true
      },
      {
       "t": "$376$",
       "fb": "The $2$ stands for twenty.",
       "ok": false,
       "y": "Multiplied by $2$ and $6$ only."
      },
      {
       "t": "$1202$",
       "fb": "Check the addition of the two parts.",
       "ok": false,
       "y": "Lost a carry."
      },
      {
       "t": "$73$",
       "fb": "The sign asks for a product.",
       "ok": false,
       "y": "Added the numbers."
      }
     ],
     "sol": [
      {
       "p": "Split $26$ into $20$ and $6$."
      },
      {
       "w": "$47 \\times 20 + 47 \\times 6 = 940 + 282 = 1222$",
       "r": "Multiply each part and add.",
       "rules": [
        [
         "Multiplying by place value",
         "split one factor into tens and ones, multiply each part and add",
         "$26 = 20 + 6$"
        ]
       ],
       "y": "Twenty-four groups is twenty groups and four more groups."
      },
      {
       "k": "An estimate $50 \\times 25$ gives $1250$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d1-p1-m2",
     "type": "mcq",
     "kind": "Quotient",
     "stem": "What is $1134 \\div 18$?",
     "opts": [
      {
       "t": "$603$",
       "fb": "Do not put a zero in the middle.",
       "ok": false,
       "y": "Misplaced the digits."
      },
      {
       "t": "$63$",
       "fb": "$18 \\times 63 = 1134$.",
       "ok": true
      },
      {
       "t": "$73$",
       "fb": "Multiply back to test the answer.",
       "ok": false,
       "y": "Picked a digit that is too large."
      },
      {
       "t": "$62$",
       "fb": "$18 \\times 62$ falls short.",
       "ok": false,
       "y": "Stopped one group early."
      }
     ],
     "sol": [
      {
       "p": "Divide in place value steps."
      },
      {
       "w": "$18 \\times 6 = 108$ leaves $5$, then $54 \\div 18 = 3$",
       "r": "Share the hundreds and tens, then the ones.",
       "rules": [
        [
         "Long division",
         "divide, multiply, subtract and bring down the next digit",
         "$18$ into $1134$"
        ]
       ],
       "y": "Each round shares out the biggest place value that is left."
      },
      {
       "k": "The parts $18 \\times 60 = 1080$ and $18 \\times 3 = 54$ rebuild the dividend."
      }
     ],
     "marks": 1
    },
    {
     "id": "d1-p1-m3",
     "type": "mcq",
     "kind": "Estimate",
     "stem": "Which is the best estimate of $298 \\times 41$?",
     "opts": [
      {
       "t": "$15\\,000$",
       "fb": "Round $41$ down to $40$.",
       "ok": false,
       "y": "Rounded to $50$."
      },
      {
       "t": "$8000$",
       "fb": "Round $298$ to $300$.",
       "ok": false,
       "y": "Rounded to $200$."
      },
      {
       "t": "$1200$",
       "fb": "Count the zeros.",
       "ok": false,
       "y": "Lost a zero."
      },
      {
       "t": "$12\\,000$",
       "fb": "$300 \\times 40 = 12\\,000$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Round each factor to one nonzero digit."
      },
      {
       "w": "$300 \\times 40 = 12\\,000$",
       "r": "Multiply the rounded numbers.",
       "rules": [
        [
         "Multiplying by place value",
         "split one factor into tens and ones, multiply each part and add",
         "rounded factors"
        ]
       ],
       "y": "Twenty-four groups is twenty groups and four more groups."
      },
      {
       "k": "The exact product is $12\\,218$, close to it."
      }
     ],
     "marks": 1
    },
    {
     "id": "d1-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A school order",
     "stem": "A school orders $36$ boxes with $48$ pencils in each box.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many pencils are ordered?",
       "sol": [
        {
         "p": "Multiply boxes by pencils per box."
        },
        {
         "w": "$48 \\times 36 = 48 \\times 30 + 48 \\times 6$",
         "r": "Split $36$ by place value.",
         "m": "M1"
        },
        {
         "w": "$1728$ pencils",
         "r": "Add $1440$ and $288$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by place value",
           "split one factor into tens and ones, multiply each part and add",
           "$36 = 30 + 6$"
          ]
         ],
         "y": "Twenty-four groups is twenty groups and four more groups."
        },
        {
         "k": "About $50 \\times 35$ is $1750$."
        }
       ],
       "ans": "$1728$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The pencils are shared equally among $24$ classes. How many does each class get?",
       "sol": [
        {
         "p": "Divide the total by the number of classes."
        },
        {
         "w": "$1728 \\div 24$",
         "r": "Divide the total by the classes.",
         "m": "M1"
        },
        {
         "w": "$72$ pencils",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Long division",
           "divide, multiply, subtract and bring down the next digit",
           "$24$ into $1728$"
          ]
         ],
         "y": "Each round shares out the biggest place value that is left."
        },
        {
         "k": "Undo the sharing: $72 \\times 24 = 1728$ gives back every pencil."
        }
       ],
       "ans": "$72$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d1-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Buses for a trip",
     "stem": "A trip has $415$ students. One bus seats $52$ students.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many buses are needed?",
       "sol": [
        {
         "p": "Divide, then think about the leftover students."
        },
        {
         "w": "$52 \\times 7 = 364$, leaving $415 - 364 = 51$",
         "r": "Find the quotient and remainder.",
         "m": "M1"
        },
        {
         "w": "$8$ buses",
         "r": "Round up to seat everyone.",
         "m": "A1",
         "rules": [
          [
           "Long division",
           "divide, multiply, subtract and bring down the next digit",
           "$52$ into $415$"
          ]
         ],
         "y": "Each round shares out the biggest place value that is left."
        },
        {
         "k": "Seven buses hold only $364$."
        }
       ],
       "ans": "$8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many empty seats are there in total?",
       "sol": [
        {
         "p": "Compare all seats with all students."
        },
        {
         "w": "$8 \\times 52 = 416$",
         "r": "Count all the seats.",
         "m": "M1"
        },
        {
         "w": "$416 - 415 = 1$ seat",
         "r": "Subtract the students.",
         "m": "A1"
        },
        {
         "k": "Filled plus empty seats, $415 + 1 = 416$, is the number of seats on the buses."
        }
       ],
       "ans": "$1$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d1-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Tickets",
     "stem": "A theater sells $125$ tickets at $14$ dollars each and $90$ tickets at $9$ dollars each.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How much money does it take in?",
       "sol": [
        {
         "p": "Work out each kind of ticket, then add."
        },
        {
         "w": "$125 \\times 14 = 1750$",
         "r": "Money from the dearer tickets.",
         "m": "M1"
        },
        {
         "w": "$90 \\times 9 = 810$",
         "r": "Money from the cheaper tickets.",
         "m": "M1"
        },
        {
         "w": "$2560$ dollars",
         "r": "Add them.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by place value",
           "split one factor into tens and ones, multiply each part and add",
           "two products"
          ]
         ],
         "y": "Twenty-four groups is twenty groups and four more groups."
        },
        {
         "k": "About $1750 + 800 = 2550$."
        }
       ],
       "ans": "$2560$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Costs are $1000$ dollars. The rest is shared equally by $12$ clubs. What does each club get?",
       "sol": [
        {
         "p": "Take the costs away, then divide."
        },
        {
         "w": "$2560 - 1000 = 1560$",
         "r": "Money left after costs.",
         "m": "M1"
        },
        {
         "w": "$1560 \\div 12 = 130$ dollars",
         "r": "Share among the clubs.",
         "m": "A1",
         "rules": [
          [
           "Long division",
           "divide, multiply, subtract and bring down the next digit",
           "$12$ into $1560$"
          ]
         ],
         "y": "Each round shares out the biggest place value that is left."
        },
        {
         "k": "Twelve clubs at $130 \\times 12 = 1560$ dollars use up the money left."
        }
       ],
       "ans": "$130$"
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
   "title": "Powers and perfect squares",
   "skills": "Powers, exponents and square numbers",
   "topic": "Numbers and factors",
   "uses": [
    1
   ],
   "goal": "A power is a short way to write repeated multiplication.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d1-p2-m1",
     "type": "mcq",
     "kind": "Value of a power",
     "stem": "What is the value of $3^4$?",
     "opts": [
      {
       "t": "$81$",
       "fb": "$3 \\times 3 \\times 3 \\times 3 = 81$.",
       "ok": true
      },
      {
       "t": "$64$",
       "fb": "The base is $3$.",
       "ok": false,
       "y": "Computed $4^3$."
      },
      {
       "t": "$7$",
       "fb": "The exponent counts factors.",
       "ok": false,
       "y": "Added $3$ and $4$."
      },
      {
       "t": "$12$",
       "fb": "The exponent is not a second factor.",
       "ok": false,
       "y": "Multiplied $3 \\times 4$."
      }
     ],
     "sol": [
      {
       "p": "Write the base $4$ times."
      },
      {
       "w": "$3 \\times 3 \\times 3 \\times 3 = 81$",
       "r": "Multiply in order.",
       "rules": [
        [
         "Meaning of an exponent",
         "$a^n$ is $n$ copies of $a$ multiplied together",
         "$3^4$"
        ]
       ],
       "y": "The small number counts how many times the base is a factor."
      },
      {
       "k": "Pair the factors to see $9 \\times 9 = 81$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d1-p2-m2",
     "type": "mcq",
     "kind": "Writing a power",
     "stem": "Which is $5 \\times 5 \\times 5$ written as a power?",
     "opts": [
      {
       "t": "$3^5$",
       "fb": "The base is the repeated number.",
       "ok": false,
       "y": "Swapped base and exponent."
      },
      {
       "t": "$15^3$",
       "fb": "The base stays $5$.",
       "ok": false,
       "y": "Added the factors first."
      },
      {
       "t": "$5 \\times 3$",
       "fb": "That adds the fives.",
       "ok": false,
       "y": "Multiplied instead of repeating."
      },
      {
       "t": "$5^3$",
       "fb": "Three factors of $5$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Count how many times $5$ appears."
      },
      {
       "w": "$5^3$",
       "r": "Use three as the exponent.",
       "rules": [
        [
         "Meaning of an exponent",
         "$a^n$ is $n$ copies of $a$ multiplied together",
         "three factors"
        ]
       ],
       "y": "The small number counts how many times the base is a factor."
      },
      {
       "k": "$5^3 = 125$, which is $5 \\times 25$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d1-p2-m3",
     "type": "mcq",
     "kind": "Perfect square",
     "stem": "Which number is a perfect square?",
     "opts": [
      {
       "t": "$50$",
       "fb": "No whole number times itself gives $50$.",
       "ok": false,
       "y": "Chose a number near a square."
      },
      {
       "t": "$49$",
       "fb": "$7 \\times 7 = 49$.",
       "ok": true
      },
      {
       "t": "$27$",
       "fb": "It is $3 \\times 9$, not a number times itself.",
       "ok": false,
       "y": "Mixed up cubes and squares."
      },
      {
       "t": "$72$",
       "fb": "It lies between $64$ and $81$.",
       "ok": false,
       "y": "Guessed from the factor $9$."
      }
     ],
     "sol": [
      {
       "p": "Look for a number times itself."
      },
      {
       "w": "$7 \\times 7 = 49$",
       "r": "Compare with the squares.",
       "rules": [
        [
         "Perfect square",
         "a whole number multiplied by itself",
         "$7 \\times 7$"
        ]
       ],
       "y": "It is the number of unit squares that fill a square with a whole-number side."
      },
      {
       "f": "[[geo auto | poly 0,0 7,0 7,7 0,7 | seg 1,0 1,7 | seg 2,0 2,7 | seg 3,0 3,7 | seg 4,0 4,7 | seg 5,0 5,7 | seg 6,0 6,7 | seg 0,1 7,1 | seg 0,2 7,2 | seg 0,3 7,3 | seg 0,4 7,4 | seg 0,5 7,5 | seg 0,6 7,6 | side 7,0 0,0 7]]",
       "c": "Seven rows of seven unit squares fill the grid."
      },
      {
       "k": "A $7$ by $7$ grid has $49$ small squares."
      }
     ],
     "marks": 1
    },
    {
     "id": "d1-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Powers of ten and two",
     "stem": "Work out each power.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find $2^5$.",
       "sol": [
        {
         "p": "Multiply five twos."
        },
        {
         "w": "$32$",
         "r": "Double five times.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an exponent",
           "$a^n$ is $n$ copies of $a$ multiplied together",
           "$2^5$"
          ]
         ],
         "y": "The small number counts how many times the base is a factor."
        },
        {
         "k": "Grouping the twos as $4 \\times 4 \\times 2 = 32$ agrees."
        }
       ],
       "ans": "$32$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $10^4 - 6^2$.",
       "sol": [
        {
         "p": "Work out each power before subtracting."
        },
        {
         "w": "$10^4 = 10\\,000$ and $6^2 = 36$",
         "r": "Find both powers.",
         "m": "M1"
        },
        {
         "w": "$9964$",
         "r": "Subtract.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an exponent",
           "$a^n$ is $n$ copies of $a$ multiplied together",
           "two powers"
          ]
         ],
         "y": "The small number counts how many times the base is a factor."
        },
        {
         "k": "Add the small square back on: $9964 + 36 = 10\\,000$."
        }
       ],
       "ans": "$9964$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d1-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A square patio",
     "stem": "A square patio has area $144$ square meters.\n\n[[geo auto | poly 0,0 6,0 6,6 0,6 | name 3,3 144 m²]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the length of one side?",
       "sol": [
        {
         "p": "Find the number that times itself gives $144$."
        },
        {
         "w": "$12 \\times 12 = 144$",
         "r": "Test whole numbers.",
         "m": "M1"
        },
        {
         "w": "$12$ m",
         "r": "Name the side.",
         "m": "A1",
         "rules": [
          [
           "Perfect square",
           "a whole number multiplied by itself",
           "$144$"
          ]
         ],
         "y": "It is the number of unit squares that fill a square with a whole-number side."
        },
        {
         "k": "A side of $11$ gives $121$ and $13$ gives $169$."
        }
       ],
       "ans": "$12$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Each side is made $3$ m longer. What is the new area?",
       "sol": [
        {
         "p": "Lengthen the side first."
        },
        {
         "f": "[[geo auto 170 170 | plain 0,0 15,0 15,15 0,15 | poly 0,0 12,0 12,12 0,12 | side 15,12 15,0 12 m | side 15,15 15,12 3 m | side 12,0 0,0 12 m | side 15,0 12,0 3 m]]",
         "c": "The old patio is shaded. The new square is $3$ m longer both ways."
        },
        {
         "w": "$12 + 3 = 15$",
         "r": "The new side.",
         "m": "M1"
        },
        {
         "w": "$15^2 = 225$ m²",
         "r": "Square it.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an exponent",
           "$a^n$ is $n$ copies of $a$ multiplied together",
           "$15^2$"
          ]
         ],
         "y": "The small number counts how many times the base is a factor."
        },
        {
         "k": "Split the multiplication: $15 \\times 15 = 150 + 75$."
        }
       ],
       "ans": "$225$ m²"
      }
     ],
     "marks": 4
    },
    {
     "id": "d1-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A chain message",
     "stem": "On Monday one student tells $3$ friends a secret. Each new person tells $3$ new people the next day.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the number of new people on Thursday as a power and find it.",
       "sol": [
        {
         "p": "The number triples each day."
        },
        {
         "w": "Monday $3^1$, Tuesday $3^2$, Wednesday $3^3$, Thursday $3^4$",
         "r": "Follow the pattern.",
         "m": "M1"
        },
        {
         "w": "$3^4 = 81$",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an exponent",
           "$a^n$ is $n$ copies of $a$ multiplied together",
           "$3^4$"
          ]
         ],
         "y": "The small number counts how many times the base is a factor."
        },
        {
         "k": "Each day is three times the day before."
        }
       ],
       "ans": "$81$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many people were told altogether from Monday to Thursday?",
       "sol": [
        {
         "p": "Add the new people of the four days."
        },
        {
         "w": "$3 + 9 + 27 + 81$",
         "r": "Add the four days.",
         "m": "M1"
        },
        {
         "w": "$120$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Adding in another order, $3 + 27 = 30$ joins $9 + 81 = 90$ to give the total."
        }
       ],
       "ans": "$120$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Order of operations",
   "skills": "Order of operations",
   "topic": "Numbers and factors",
   "uses": [
    2
   ],
   "goal": "Do the work in a fixed order so that everyone gets the same answer.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d1-p3-m1",
     "type": "mcq",
     "kind": "Mixed operations",
     "stem": "What is $7 + 6 \\times 4$?",
     "opts": [
      {
       "t": "$168$",
       "fb": "Only two of the numbers are multiplied.",
       "ok": false,
       "y": "Multiplied everything."
      },
      {
       "t": "$31$",
       "fb": "Multiply first: $6 \\times 4 = 24$, then add $7$.",
       "ok": true
      },
      {
       "t": "$17$",
       "fb": "There is a multiplication sign.",
       "ok": false,
       "y": "Added all three."
      },
      {
       "t": "$52$",
       "fb": "Multiplication comes before addition.",
       "ok": false,
       "y": "Added first."
      }
     ],
     "sol": [
      {
       "p": "Multiply before adding."
      },
      {
       "w": "$7 + 24 = 31$",
       "r": "Multiply, then add.",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "$\\times$ before $+$"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "k": "Six fours plus seven is thirty-one."
      }
     ],
     "marks": 1
    },
    {
     "id": "d1-p3-m2",
     "type": "mcq",
     "kind": "Brackets and powers",
     "stem": "What is $(9 - 4)^2 + 3$?",
     "opts": [
      {
       "t": "$64$",
       "fb": "The exponent applies to the bracket only.",
       "ok": false,
       "y": "Added $3$ before squaring."
      },
      {
       "t": "$28$",
       "fb": "$5^2 + 3 = 28$.",
       "ok": true
      },
      {
       "t": "$68$",
       "fb": "Do the brackets before squaring.",
       "ok": false,
       "y": "Squared $9$ and $4$ separately first."
      },
      {
       "t": "$13$",
       "fb": "Square means times itself.",
       "ok": false,
       "y": "Doubled instead."
      }
     ],
     "sol": [
      {
       "p": "Brackets, then the power, then adding."
      },
      {
       "w": "$5^2 + 3 = 25 + 3 = 28$",
       "r": "Work from the inside.",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "brackets first"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "k": "$25$ and $3$ more."
      }
     ],
     "marks": 1
    },
    {
     "id": "d1-p3-m3",
     "type": "mcq",
     "kind": "Left to right",
     "stem": "What is $40 \\div 5 \\times 2$?",
     "opts": [
      {
       "t": "$4$",
       "fb": "Divide and multiply from left to right.",
       "ok": false,
       "y": "Multiplied first."
      },
      {
       "t": "$10$",
       "fb": "Start from the left.",
       "ok": false,
       "y": "Used $40 \\div 4$."
      },
      {
       "t": "$100$",
       "fb": "That is not the operation shown.",
       "ok": false,
       "y": "Multiplied and added."
      },
      {
       "t": "$16$",
       "fb": "Left to right: $8 \\times 2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Division and multiplication share a level."
      },
      {
       "w": "$40 \\div 5 = 8$ and $8 \\times 2 = 16$",
       "r": "Work from the left.",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "equal level, left to right"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "k": "Doubling $40 \\div 5$ gives $16$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d1-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Three steps",
     "stem": "Evaluate each expression.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$30 - 4 \\times 6 + 5$",
       "sol": [
        {
         "p": "Multiply first, then work from the left."
        },
        {
         "w": "$30 - 24 + 5$",
         "r": "Multiply.",
         "m": "M1"
        },
        {
         "w": "$11$",
         "r": "Subtract, then add.",
         "m": "A1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           "$\\times$ first"
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "k": "Another order, $30 + 5 = 35$ then $35 - 24 = 11$, agrees."
        }
       ],
       "ans": "$11$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$(7 + 5) \\div 4 + 2^3$",
       "sol": [
        {
         "p": "Brackets, then the power."
        },
        {
         "w": "$12 \\div 4 + 8$",
         "r": "Bracket and power.",
         "m": "M1"
        },
        {
         "w": "$11$",
         "r": "Divide, then add.",
         "m": "A1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           "brackets and powers"
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "k": "Three plus eight is eleven."
        }
       ],
       "ans": "$11$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d1-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A shopping bill",
     "stem": "Ana buys $3$ notebooks at $4$ dollars each and a bag for $15$ dollars, using a $5$ dollar coupon.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write one expression for what Ana pays.",
       "sol": [
        {
         "p": "Add the notebooks and bag, then take off the coupon."
        },
        {
         "w": "$3 \\times 4 + 15 - 5$",
         "r": "Translate each item.",
         "m": "M1"
        },
        {
         "w": "The expression is $3 \\times 4 + 15 - 5$",
         "r": "State it.",
         "m": "A1"
        },
        {
         "k": "Each item appears once."
        }
       ],
       "ans": "$3 \\times 4 + 15 - 5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How much does Ana pay?",
       "sol": [
        {
         "p": "Follow the order of operations."
        },
        {
         "w": "$22$ dollars",
         "r": "Multiply, then add and subtract.",
         "m": "A1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           "product first"
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "k": "Take the coupon off first: the notebooks become $12$ and the bag less the coupon is $10$, giving $22$."
        }
       ],
       "ans": "$22$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d1-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Put in the brackets",
     "stem": "Consider the calculation $8 + 4 \\times 6 - 2$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Where can brackets go to give $70$?",
       "sol": [
        {
         "p": "Aim for a product that makes $70$ and see which grouping does it."
        },
        {
         "w": "$(8 + 4) \\times 6 - 2$",
         "r": "Group the sum first.",
         "m": "M1"
        },
        {
         "w": "$12 \\times 6 - 2 = 70$",
         "r": "Check the value.",
         "m": "A1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           "brackets first"
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "k": "Seventy-two less two is seventy."
        }
       ],
       "ans": "$(8 + 4) \\times 6 - 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What is the largest value you can make with one pair of brackets?",
       "sol": [
        {
         "p": "Try the brackets that make the biggest factors."
        },
        {
         "w": "$(8 + 4) \\times (6 - 2) = 48$, and $(8 + 4) \\times 6 - 2 = 70$, and $8 + 4 \\times (6 - 2) = 24$",
         "r": "Compare the choices.",
         "m": "M1"
        },
        {
         "w": "$70$",
         "r": "The largest of these.",
         "m": "A1"
        },
        {
         "k": "No single pair gives more than $70$ here."
        }
       ],
       "ans": "$70$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Factors and primes",
   "skills": "Factor pairs and prime factorization",
   "topic": "Numbers and factors",
   "uses": [
    2
   ],
   "goal": "Break numbers into the pieces that multiply to make them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d1-p4-m1",
     "type": "mcq",
     "kind": "Factor pairs",
     "stem": "How many factor pairs does $18$ have?",
     "opts": [
      {
       "t": "$9$",
       "fb": "That is a factor, not a count.",
       "ok": false,
       "y": "Picked a factor."
      },
      {
       "t": "$3$",
       "fb": "$1 \\times 18$, $2 \\times 9$ and $3 \\times 6$.",
       "ok": true
      },
      {
       "t": "$2$",
       "fb": "$1 \\times 18$ is a pair too.",
       "ok": false,
       "y": "Left out $1$."
      },
      {
       "t": "$6$",
       "fb": "A pair counts two factors together.",
       "ok": false,
       "y": "Counted single factors."
      }
     ],
     "sol": [
      {
       "p": "Try each whole number from $1$ up."
      },
      {
       "w": "$(1, 18)$, $(2, 9)$, $(3, 6)$",
       "r": "List the pairs.",
       "rules": [
        [
         "Factor pair",
         "two whole numbers whose product is the number",
         "$18$"
        ]
       ],
       "y": "Every factor has a partner that completes the multiplication."
      },
      {
       "k": "Trying $4$ and $5$ leaves remainders."
      }
     ],
     "marks": 1
    },
    {
     "id": "d1-p4-m2",
     "type": "mcq",
     "kind": "Prime",
     "stem": "Which is a prime number?",
     "opts": [
      {
       "t": "$39$",
       "fb": "$3 \\times 13 = 39$.",
       "ok": false,
       "y": "Did not test $3$."
      },
      {
       "t": "$21$",
       "fb": "$3 \\times 7 = 21$.",
       "ok": false,
       "y": "Thought odd means prime."
      },
      {
       "t": "$29$",
       "fb": "Its only factors are $1$ and $29$.",
       "ok": true
      },
      {
       "t": "$1$",
       "fb": "A prime has exactly two factors.",
       "ok": false,
       "y": "Counted $1$ as prime."
      }
     ],
     "sol": [
      {
       "p": "Test small primes."
      },
      {
       "w": "$29$ is not divisible by $2, 3$ or $5$",
       "r": "Test each one.",
       "rules": [
        [
         "Prime factorization",
         "the number written as a product of primes",
         "primes have two factors"
        ]
       ],
       "y": "Every whole number above $1$ breaks into primes in exactly one way, apart from order."
      },
      {
       "k": "$5 \\times 5 = 25$ and $7 \\times 7 = 49$, so testing to $5$ is enough."
      }
     ],
     "marks": 1
    },
    {
     "id": "d1-p4-m3",
     "type": "mcq",
     "kind": "Product of primes",
     "stem": "What is the prime factorization of $60$?",
     "opts": [
      {
       "t": "$2 \\times 3 \\times 5$",
       "fb": "That makes $30$.",
       "ok": false,
       "y": "Missed a factor of $2$."
      },
      {
       "t": "$4 \\times 15$",
       "fb": "$4$ and $15$ are not prime.",
       "ok": false,
       "y": "Stopped too early."
      },
      {
       "t": "$2^2 \\times 15$",
       "fb": "$15$ can still be split.",
       "ok": false,
       "y": "Left a composite."
      },
      {
       "t": "$2^2 \\times 3 \\times 5$",
       "fb": "$4 \\times 3 \\times 5 = 60$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Split until only primes remain."
      },
      {
       "w": "$60 = 4 \\times 15 = 2^2 \\times 3 \\times 5$",
       "r": "Keep splitting.",
       "rules": [
        [
         "Prime factorization",
         "the number written as a product of primes",
         "$60$"
        ]
       ],
       "y": "Every whole number above $1$ breaks into primes in exactly one way, apart from order."
      },
      {
       "f": "[[geo auto | seg -0.47,-0.35 -2.13,-1.65 | seg -2.86,-2.35 -3.77,-3.65 | seg -2.34,-2.35 -1.43,-3.65 | seg 0.47,-0.35 2.13,-1.65 | seg 2.34,-2.35 1.43,-3.65 | seg 2.86,-2.35 3.77,-3.65 | name 0,0 60 | name -2.6,-2 4 | name -4.03,-4 2 | name -1.17,-4 2 | name 2.6,-2 15 | name 1.17,-4 3 | name 4.03,-4 5]]",
       "c": "Every end of the tree is prime."
      },
      {
       "k": "Multiplying $4$, $3$ and $5$ returns $60$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d1-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Listing factors",
     "stem": "Work with the number $28$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "List all the factor pairs of $28$.",
       "sol": [
        {
         "p": "Test $1$, $2$, $3$ and so on until the pairs repeat."
        },
        {
         "w": "$1 \\times 28$, $2 \\times 14$",
         "r": "Start with small factors.",
         "m": "M1"
        },
        {
         "w": "$4 \\times 7$ completes the list",
         "r": "Finish the list.",
         "m": "A1",
         "rules": [
          [
           "Factor pair",
           "two whole numbers whose product is the number",
           "$28$"
          ]
         ],
         "y": "Every factor has a partner that completes the multiplication."
        },
        {
         "k": "Three, five and six do not divide $28$."
        }
       ],
       "ans": "$(1,28), (2,14), (4,7)$"
      }
     ],
     "marks": 2
    },
    {
     "id": "d1-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Factor tree",
     "stem": "A factor tree for $84$ has been started.\n\n[[geo auto | seg -0.47,-0.35 -2.13,-1.65 | seg 0.47,-0.35 2.13,-1.65 | name 0,0 84 | name -2.6,-2 2 | name 2.6,-2 42]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the prime factorization of $84$.",
       "sol": [
        {
         "p": "Keep splitting until every end of the tree is prime."
        },
        {
         "w": "$84 = 2 \\times 42 = 2 \\times 2 \\times 21$",
         "r": "Split into smaller factors.",
         "m": "M1"
        },
        {
         "w": "$2^2 \\times 3 \\times 7$",
         "r": "Write the primes with exponents.",
         "m": "A1",
         "rules": [
          [
           "Prime factorization",
           "the number written as a product of primes",
           "$84$"
          ]
         ],
         "y": "Every whole number above $1$ breaks into primes in exactly one way, apart from order."
        },
        {
         "f": "[[geo auto | seg -0.47,-0.35 -2.13,-1.65 | seg 0.47,-0.35 2.13,-1.65 | seg 2.34,-2.35 1.43,-3.65 | seg 2.86,-2.35 3.77,-3.65 | seg 3.89,-4.35 3.39,-5.65 | seg 4.17,-4.35 4.67,-5.65 | name 0,0 84 | name -2.6,-2 2 | name 2.6,-2 42 | name 1.17,-4 2 | name 4.03,-4 21 | name 3.24,-6 3 | name 4.82,-6 7]]",
         "c": "The finished tree."
        },
        {
         "k": "The primes regroup as $4 \\times 21 = 84$."
        }
       ],
       "ans": "$2^2 \\times 3 \\times 7$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Is $84$ divisible by $12$? Use the factorization.",
       "sol": [
        {
         "p": "See if the primes of $12$ are inside."
        },
        {
         "w": "Yes, $12 = 2^2 \\times 3$ is inside $2^2 \\times 3 \\times 7$",
         "r": "Compare the primes.",
         "m": "R1"
        },
        {
         "k": "The division is exact, with quotient $7$, since $84 = 12 \\times 7$."
        }
       ],
       "ans": "Yes"
      }
     ],
     "marks": 3
    },
    {
     "id": "d1-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A number puzzle",
     "stem": "A whole number has exactly the prime factors $2$, $3$ and $5$, and is less than $100$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the smallest such number?",
       "sol": [
        {
         "p": "Use each prime once."
        },
        {
         "w": "$2 \\times 3 \\times 5$",
         "r": "Multiply the three primes.",
         "m": "M1"
        },
        {
         "w": "$30$",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Prime factorization",
           "the number written as a product of primes",
           "three primes"
          ]
         ],
         "y": "Every whole number above $1$ breaks into primes in exactly one way, apart from order."
        },
        {
         "k": "Removing any prime breaks the condition."
        }
       ],
       "ans": "$30$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "List all the numbers below $100$ that work.",
       "sol": [
        {
         "p": "Multiply the smallest one by extra copies of $2$ or $3$."
        },
        {
         "w": "$30 \\times 2 = 60$ and $30 \\times 3 = 90$",
         "r": "Add one more prime factor.",
         "m": "M1"
        },
        {
         "w": "$30$, $60$ and $90$",
         "r": "The next one would pass $100$.",
         "m": "A1",
         "rules": [
          [
           "Prime factorization",
           "the number written as a product of primes",
           "repeated primes"
          ]
         ],
         "y": "Every whole number above $1$ breaks into primes in exactly one way, apart from order."
        },
        {
         "k": "$30 \\times 4 = 120$ is too large."
        }
       ],
       "ans": "$30, 60, 90$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Common factors and multiples",
   "skills": "Greatest common factor and least common multiple",
   "topic": "Numbers and factors",
   "uses": [
    4
   ],
   "goal": "Compare the factors and the multiples of two numbers.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d1-p5-m1",
     "type": "mcq",
     "kind": "Greatest common factor",
     "stem": "What is the greatest common factor of $24$ and $36$?",
     "opts": [
      {
       "t": "$72$",
       "fb": "That is a multiple, not a factor.",
       "ok": false,
       "y": "Found the least common multiple."
      },
      {
       "t": "$6$",
       "fb": "A larger number divides both.",
       "ok": false,
       "y": "Took a smaller common factor."
      },
      {
       "t": "$12$",
       "fb": "$2 \\times 2 \\times 3 = 12$ is shared.",
       "ok": true
      },
      {
       "t": "$4$",
       "fb": "A larger factor also works.",
       "ok": false,
       "y": "Used only the twos."
      }
     ],
     "sol": [
      {
       "p": "Multiply the primes they share."
      },
      {
       "f": "[[geo auto | circ -1.4,0 2.6 | circ 1.4,0 2.6 | name -2.7,0 2 | name 0,0 2, 2, 3 | name 2.7,0 3 | name -2.6,3.1 24 | name 2.6,3.1 36]]",
       "c": "Put the primes of each number in a circle. The overlap holds the primes both numbers have."
      },
      {
       "w": "$2^2 \\times 3 = 12$",
       "r": "Take the shared primes.",
       "rules": [
        [
         "Common factors",
         "the greatest common factor is the largest number that divides every one of the numbers",
         "$24$ and $36$"
        ]
       ],
       "y": "Taking every prime the numbers share builds the largest shared divisor."
      },
      {
       "k": "Both splits, $24 = 12 \\times 2$ and $36 = 12 \\times 3$, leave factors with nothing in common."
      }
     ],
     "marks": 1
    },
    {
     "id": "d1-p5-m2",
     "type": "mcq",
     "kind": "Least common multiple",
     "stem": "What is the least common multiple of $8$ and $12$?",
     "opts": [
      {
       "t": "$96$",
       "fb": "That is a common multiple, not the least.",
       "ok": false,
       "y": "Multiplied the two numbers."
      },
      {
       "t": "$20$",
       "fb": "Neither number divides $20$.",
       "ok": false,
       "y": "Added the numbers."
      },
      {
       "t": "$4$",
       "fb": "That is the greatest common factor.",
       "ok": false,
       "y": "Mixed up the two ideas."
      },
      {
       "t": "$24$",
       "fb": "The first number in both lists.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "List multiples of the larger number."
      },
      {
       "w": "$12, 24$ and $24$ is also a multiple of $8$",
       "r": "Test the list.",
       "rules": [
        [
         "Least common multiple",
         "the smallest number that both numbers divide into",
         "$8$ and $12$"
        ]
       ],
       "y": "It needs every prime of each number, taking a shared prime only as often as the larger list has it."
      },
      {
       "k": "You reach it from both numbers: $24 = 8 \\times 3$ and $12 \\times 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d1-p5-m3",
     "type": "mcq",
     "kind": "Sharing",
     "stem": "A baker has $40$ rolls and $24$ cakes and wants identical boxes with nothing left over. What is the greatest number of boxes?",
     "opts": [
      {
       "t": "$4$",
       "fb": "A larger number also works.",
       "ok": false,
       "y": "Stopped early."
      },
      {
       "t": "$120$",
       "fb": "There are only $24$ cakes.",
       "ok": false,
       "y": "Used the multiple."
      },
      {
       "t": "$16$",
       "fb": "$16$ does not divide $40$.",
       "ok": false,
       "y": "Tried a near number."
      },
      {
       "t": "$8$",
       "fb": "$8$ divides both numbers.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Each box needs the same share of both."
      },
      {
       "w": "$\\gcd$ of $40$ and $24$ is $8$",
       "r": "Find the largest divisor of both.",
       "rules": [
        [
         "Common factors",
         "the greatest common factor is the largest number that divides every one of the numbers",
         "$40$ and $24$"
        ]
       ],
       "y": "Taking every prime the numbers share builds the largest shared divisor."
      },
      {
       "k": "Each box holds $5$ rolls and $3$ cakes."
      }
     ],
     "marks": 1
    },
    {
     "id": "d1-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Finding both",
     "stem": "Use the numbers $15$ and $20$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the greatest common factor.",
       "sol": [
        {
         "p": "List the factors of each."
        },
        {
         "w": "$5$",
         "r": "The largest shared factor.",
         "m": "A1",
         "rules": [
          [
           "Common factors",
           "the greatest common factor is the largest number that divides every one of the numbers",
           "$15$ and $20$"
          ]
         ],
         "y": "Taking every prime the numbers share builds the largest shared divisor."
        },
        {
         "k": "Dividing out leaves $3$ and $4$, since $5 \\times 3 = 15$ and $5 \\times 4 = 20$."
        }
       ],
       "ans": "$5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the least common multiple.",
       "sol": [
        {
         "p": "List multiples of $20$."
        },
        {
         "w": "$20, 40, 60$",
         "r": "Multiples of the larger.",
         "m": "M1"
        },
        {
         "w": "$60$",
         "r": "The first that $15$ divides.",
         "m": "A1",
         "rules": [
          [
           "Least common multiple",
           "the smallest number that both numbers divide into",
           "$15$ and $20$"
          ]
         ],
         "y": "It needs every prime of each number, taking a shared prime only as often as the larger list has it."
        },
        {
         "k": "Multiplying $15$ by $4$ lands on the same $60$."
        }
       ],
       "ans": "$60$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d1-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two bells",
     "stem": "One bell rings every $12$ minutes and another every $18$ minutes. Both ring at noon.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "After how many minutes do they next ring together?",
       "sol": [
        {
         "p": "The answer is a common multiple of both."
        },
        {
         "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 2,1.02 2,1.38 | name 2,1.9 12 | seg 4,1.02 4,1.38 | name 4,1.9 24 | seg 6,-0.18 6,0.18 | seg 6,1.02 6,1.38 | name 6,1.9 36 | seg 3,-0.18 3,0.18 | name 3,-0.7 18 | seg 6,-0.18 6,0.18 | seg 6,1.02 6,1.38 | name 6,-0.7 36 | name -2.37,1.2 first bell | name -2.37,0 second bell]]",
         "c": "Mark every ring in minutes after noon. The next time that is on both lines is the answer."
        },
        {
         "w": "$18, 36$",
         "r": "Multiples of $18$.",
         "m": "M1"
        },
        {
         "w": "$36$ minutes",
         "r": "The first one that $12$ divides.",
         "m": "A1",
         "rules": [
          [
           "Least common multiple",
           "the smallest number that both numbers divide into",
           "$12$ and $18$"
          ]
         ],
         "y": "It needs every prime of each number, taking a shared prime only as often as the larger list has it."
        },
        {
         "k": "Count the rings in that time: $12 \\times 3 = 36$ for the first bell and $18 \\times 2 = 36$ for the second."
        }
       ],
       "ans": "$36$ minutes"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What time is that?",
       "sol": [
        {
         "p": "Add the minutes to noon."
        },
        {
         "w": "$12{:}36$",
         "r": "Add $36$ minutes.",
         "m": "A1"
        },
        {
         "k": "It is just over half an hour after noon."
        }
       ],
       "ans": "$12{:}36$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d1-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Gift bags",
     "stem": "There are $72$ stickers and $90$ sweets to go into identical bags with nothing left over.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "What is the greatest number of bags, and what goes in each?",
       "sol": [
        {
         "p": "Find the largest number that divides both."
        },
        {
         "w": "$72 = 2^3 \\times 3^2$ and $90 = 2 \\times 3^2 \\times 5$",
         "r": "Factor both numbers.",
         "m": "M1"
        },
        {
         "w": "Shared part $2 \\times 3^2 = 18$",
         "r": "Multiply the shared primes.",
         "m": "M1"
        },
        {
         "w": "$18$ bags with $4$ stickers and $5$ sweets",
         "r": "Divide to find each share.",
         "m": "A1",
         "rules": [
          [
           "Common factors",
           "the greatest common factor is the largest number that divides every one of the numbers",
           "$72$ and $90$"
          ]
         ],
         "y": "Taking every prime the numbers share builds the largest shared divisor."
        },
        {
         "k": "Refill the bags: $18 \\times 4 = 72$ stickers and $18 \\times 5 = 90$ sweets are all used."
        }
       ],
       "ans": "$18$ bags; $4$ stickers, $5$ sweets"
      }
     ],
     "marks": 3
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "d1-a-s-m1",
   "type": "mcq",
   "kind": "Product",
   "stem": "What is $38 \\times 45$?",
   "hint": "estimate",
   "opts": [
    {
     "t": "$342$",
     "fb": "The $4$ stands for forty.",
     "ok": false,
     "y": "Used digits only."
    },
    {
     "t": "$1700$",
     "fb": "Check the two parts.",
     "ok": false,
     "y": "Added carelessly."
    },
    {
     "t": "$1710$",
     "fb": "$38 \\times 40 = 1520$ and $38 \\times 5 = 190$.",
     "ok": true
    },
    {
     "t": "$83$",
     "fb": "Multiply, do not add.",
     "ok": false,
     "y": "Added."
    }
   ],
   "sol": [
    {
     "p": "Split by place value."
    },
    {
     "w": "$38 \\times 40 + 38 \\times 5 = 1710$",
     "r": "Multiply each part and add.",
     "rules": [
      [
       "Multiplying by place value",
       "split one factor into tens and ones, multiply each part and add",
       "$45 = 40 + 5$"
      ]
     ],
     "y": "Twenty-four groups is twenty groups and four more groups."
    },
    {
     "k": "$40 \\times 45$ is $1800$, and two $45$s less is $1710$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d1-a-s-m2",
   "type": "mcq",
   "kind": "Power",
   "stem": "What is $4^3$?",
   "opts": [
    {
     "t": "$7$",
     "fb": "A power is not a sum.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$12$",
     "fb": "The exponent counts factors.",
     "ok": false,
     "y": "Multiplied."
    },
    {
     "t": "$64$",
     "fb": "$4 \\times 4 \\times 4$.",
     "ok": true
    },
    {
     "t": "$81$",
     "fb": "The base is $4$.",
     "ok": false,
     "y": "Computed $3^4$."
    }
   ],
   "sol": [
    {
     "p": "Three factors of $4$."
    },
    {
     "w": "$16 \\times 4 = 64$",
     "r": "Multiply in order.",
     "rules": [
      [
       "Meaning of an exponent",
       "$a^n$ is $n$ copies of $a$ multiplied together",
       "$4^3$"
      ]
     ],
     "y": "The small number counts how many times the base is a factor."
    },
    {
     "k": "It is also $8 \\times 8$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d1-a-s-m3",
   "type": "mcq",
   "kind": "Order",
   "stem": "What is $18 - 12 \\div 3 \\times 2$?",
   "opts": [
    {
     "t": "$4$",
     "fb": "Divide before subtracting.",
     "ok": false,
     "y": "Subtracted first."
    },
    {
     "t": "$16$",
     "fb": "Divide and multiply from the left.",
     "ok": false,
     "y": "Multiplied $3 \\times 2$ first."
    },
    {
     "t": "$10$",
     "fb": "$12 \\div 3 = 4$, then $4 \\times 2 = 8$, then $18 - 8$.",
     "ok": true
    },
    {
     "t": "$12$",
     "fb": "Work the middle part first.",
     "ok": false,
     "y": "Skipped the multiplication."
    }
   ],
   "sol": [
    {
     "p": "Division and multiplication from the left, then subtract."
    },
    {
     "w": "$18 - 4 \\times 2 = 10$",
     "r": "Work from the left.",
     "rules": [
      [
       "Order of operations",
       "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
       "level then left to right"
      ]
     ],
     "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
    },
    {
     "k": "Eight taken from eighteen leaves ten."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d1-a-s-m4",
   "type": "mcq",
   "kind": "Prime factorization",
   "stem": "Which is the prime factorization of $90$?",
   "opts": [
    {
     "t": "$2 \\times 3^2 \\times 5$",
     "fb": "$2 \\times 9 \\times 5 = 90$.",
     "ok": true
    },
    {
     "t": "$2 \\times 3 \\times 5$",
     "fb": "That makes $30$.",
     "ok": false,
     "y": "Missed a $3$."
    },
    {
     "t": "$2 \\times 45$",
     "fb": "$45$ is not prime.",
     "ok": false,
     "y": "Stopped early."
    },
    {
     "t": "$3^2 \\times 10$",
     "fb": "$10$ is not prime.",
     "ok": false,
     "y": "Left a composite."
    }
   ],
   "sol": [
    {
     "p": "Split to primes."
    },
    {
     "w": "$90 = 9 \\times 10 = 2 \\times 3^2 \\times 5$",
     "r": "Split both parts.",
     "rules": [
      [
       "Prime factorization",
       "the number written as a product of primes",
       "$90$"
      ]
     ],
     "y": "Every whole number above $1$ breaks into primes in exactly one way, apart from order."
    },
    {
     "k": "$2 \\times 9 \\times 5$ returns $90$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d1-a-s-m5",
   "type": "mcq",
   "kind": "Common multiple",
   "stem": "What is the least common multiple of $6$ and $10$?",
   "opts": [
    {
     "t": "$30$",
     "fb": "The first shared multiple.",
     "ok": true
    },
    {
     "t": "$2$",
     "fb": "That is a common factor.",
     "ok": false,
     "y": "Mixed up ideas."
    },
    {
     "t": "$60$",
     "fb": "A smaller one exists.",
     "ok": false,
     "y": "Multiplied the numbers."
    },
    {
     "t": "$16$",
     "fb": "Neither number divides it.",
     "ok": false,
     "y": "Added."
    }
   ],
   "sol": [
    {
     "p": "List multiples of $10$."
    },
    {
     "w": "$10, 20, 30$",
     "r": "Test each with $6$.",
     "rules": [
      [
       "Least common multiple",
       "the smallest number that both numbers divide into",
       "$6$ and $10$"
      ]
     ],
     "y": "It needs every prime of each number, taking a shared prime only as often as the larger list has it."
    },
    {
     "k": "$30$ is $6 \\times 5$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d1-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A concert",
   "stem": "A hall has $28$ rows with $35$ seats in each row.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many seats are there?",
     "sol": [
      {
       "p": "Multiply rows by seats."
      },
      {
       "w": "$35 \\times 28$",
       "r": "Set up the product.",
       "m": "M1"
      },
      {
       "w": "$980$ seats",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by place value",
         "split one factor into tens and ones, multiply each part and add",
         "$28 = 30 - 2$"
        ]
       ],
       "y": "Twenty-four groups is twenty groups and four more groups."
      },
      {
       "k": "$35 \\times 30 = 1050$, less $70$."
      }
     ],
     "ans": "$980$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The hall is split into $4$ equal sections. How many seats are in each?",
     "sol": [
      {
       "p": "Divide the total."
      },
      {
       "w": "$980 \\div 4$",
       "r": "Share the seats.",
       "m": "M1"
      },
      {
       "w": "$245$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Long division",
         "divide, multiply, subtract and bring down the next digit",
         "$4$ into $980$"
        ]
       ],
       "y": "Each round shares out the biggest place value that is left."
      },
      {
       "k": "Four sections of $245$ seats rebuild the hall: $245 \\times 4 = 980$."
      }
     ],
     "ans": "$245$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d1-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Tiles",
   "stem": "A square floor is tiled with $196$ square tiles.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many tiles are along one side?",
     "sol": [
      {
       "p": "Find the number that squares to $196$."
      },
      {
       "w": "$14 \\times 14 = 196$",
       "r": "Test whole numbers.",
       "m": "M1"
      },
      {
       "w": "$14$ tiles",
       "r": "Name it.",
       "m": "A1",
       "rules": [
        [
         "Perfect square",
         "a whole number multiplied by itself",
         "$196$"
        ]
       ],
       "y": "It is the number of unit squares that fill a square with a whole-number side."
      },
      {
       "k": "$13 \\times 13$ is $169$ and $15 \\times 15$ is $225$."
      }
     ],
     "ans": "$14$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A square with $5$ fewer tiles on each side uses how many tiles?",
     "sol": [
      {
       "p": "Take $5$ from the side and square."
      },
      {
       "w": "$14 - 5 = 9$",
       "r": "The new side.",
       "m": "M1"
      },
      {
       "w": "$81$ tiles",
       "r": "Square it.",
       "m": "A1",
       "rules": [
        [
         "Meaning of an exponent",
         "$a^n$ is $n$ copies of $a$ multiplied together",
         "$9^2$"
        ]
       ],
       "y": "The small number counts how many times the base is a factor."
      },
      {
       "k": "A $9$ by $9$ grid holds exactly this many tiles."
      }
     ],
     "ans": "$81$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d1-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Evaluate",
   "stem": "Evaluate each expression.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$5 \\times (8 - 3)^2 - 20$",
     "sol": [
      {
       "p": "Bracket, power, multiply, then subtract."
      },
      {
       "w": "$5 \\times 25 - 20$",
       "r": "Bracket and power.",
       "m": "M1"
      },
      {
       "w": "$105$",
       "r": "Multiply, then subtract.",
       "m": "A1",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "brackets then powers"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "k": "$125$ less $20$ is $105$."
      }
     ],
     "ans": "$105$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$\\dfrac{6^2 + 4}{8}$",
     "sol": [
      {
       "p": "The top is done before dividing."
      },
      {
       "w": "$36 + 4 = 40$",
       "r": "Work out the top.",
       "m": "M1"
      },
      {
       "w": "$5$",
       "r": "Divide by $8$.",
       "m": "A1",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "the fraction bar groups"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "k": "Going backwards, $5 \\times 8 = 40$ recovers the top of the fraction."
      }
     ],
     "ans": "$5$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d1-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Splitting 126",
   "stem": "Work with the number $126$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write its prime factorization.",
     "sol": [
      {
       "p": "Divide by small primes."
      },
      {
       "w": "$126 = 2 \\times 63 = 2 \\times 9 \\times 7$",
       "r": "Split the number.",
       "m": "M1"
      },
      {
       "w": "$2 \\times 3^2 \\times 7$",
       "r": "Write with exponents.",
       "m": "A1",
       "rules": [
        [
         "Prime factorization",
         "the number written as a product of primes",
         "$126$"
        ]
       ],
       "y": "Every whole number above $1$ breaks into primes in exactly one way, apart from order."
      },
      {
       "f": "[[geo auto | seg -0.47,-0.35 -2.13,-1.65 | seg 0.47,-0.35 2.13,-1.65 | seg 2.34,-2.35 1.43,-3.65 | seg 2.86,-2.35 3.77,-3.65 | seg 3.89,-4.35 3.39,-5.65 | seg 4.17,-4.35 4.67,-5.65 | name 0,0 126 | name -2.6,-2 2 | name 2.6,-2 63 | name 1.17,-4 7 | name 4.03,-4 9 | name 3.24,-6 3 | name 4.82,-6 3]]",
       "c": "The factor tree."
      },
      {
       "k": "$2 \\times 9 \\times 7$ is $126$."
      }
     ],
     "ans": "$2 \\times 3^2 \\times 7$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Name a factor of $126$ between $10$ and $20$.",
     "sol": [
      {
       "p": "Multiply some of the primes."
      },
      {
       "w": "$14$",
       "r": "Since $2 \\times 7$ is inside.",
       "m": "A1"
      },
      {
       "k": "It pairs with $9$, because $126 = 14 \\times 9$."
      }
     ],
     "ans": "$14$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d1-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Ribbon",
   "stem": "Two ribbons are $48$ cm and $60$ cm long. They are cut into equal pieces as long as possible with nothing left over.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How long is each piece?",
     "sol": [
      {
       "p": "Find the greatest common factor."
      },
      {
       "w": "$48 = 2^4 \\times 3$ and $60 = 2^2 \\times 3 \\times 5$",
       "r": "Factor both.",
       "m": "M1"
      },
      {
       "w": "$12$ cm",
       "r": "Multiply the shared primes.",
       "m": "A1",
       "rules": [
        [
         "Common factors",
         "the greatest common factor is the largest number that divides every one of the numbers",
         "$48$ and $60$"
        ]
       ],
       "y": "Taking every prime the numbers share builds the largest shared divisor."
      },
      {
       "k": "The pieces rebuild both ribbons, $48 = 4 \\times 12$ and $60 = 5 \\times 12$."
      }
     ],
     "ans": "$12$ cm"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How many pieces are there altogether?",
     "sol": [
      {
       "p": "Count the pieces from each ribbon."
      },
      {
       "w": "$9$ pieces",
       "r": "Add $4$ and $5$.",
       "m": "A1"
      },
      {
       "k": "The total length $108$ divided by $12$ is $9$."
      }
     ],
     "ans": "$9$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d1-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A charity run",
   "stem": "A club has $16$ teams with $15$ runners each. Each runner raises $2^3$ dollars.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many runners are there?",
     "sol": [
      {
       "p": "Multiply teams by runners."
      },
      {
       "w": "$16 \\times 15$",
       "r": "Set up.",
       "m": "M1"
      },
      {
       "w": "$240$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by place value",
         "split one factor into tens and ones, multiply each part and add",
         "$16 \\times 15$"
        ]
       ],
       "y": "Twenty-four groups is twenty groups and four more groups."
      },
      {
       "k": "Splitting $15$ into $10$ and $5$ gives $160 + 80 = 240$."
      }
     ],
     "ans": "$240$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How much money is raised in total?",
     "sol": [
      {
       "p": "Find the power, then multiply."
      },
      {
       "w": "$2^3 = 8$ dollars each",
       "r": "Work out the power.",
       "m": "M1"
      },
      {
       "w": "$240 \\times 8$",
       "r": "Multiply runners by money each.",
       "m": "M1"
      },
      {
       "w": "$1920$ dollars",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Meaning of an exponent",
         "$a^n$ is $n$ copies of $a$ multiplied together",
         "$2^3$"
        ]
       ],
       "y": "The small number counts how many times the base is a factor."
      },
      {
       "k": "The hundreds and tens give $240 \\times 8 = 1600 + 320$."
      }
     ],
     "ans": "$1920$"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    2
   ],
   "calc": false
  },
  {
   "id": "d1-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Party packs",
   "stem": "A shop sells cups in packs of $8$ and plates in packs of $12$. Zed wants equal numbers of each.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "What is the smallest number of cups and plates that works?",
     "sol": [
      {
       "p": "Use the least common multiple."
      },
      {
       "w": "$8 = 2^3$ and $12 = 2^2 \\times 3$",
       "r": "Factor both.",
       "m": "M1"
      },
      {
       "w": "$2^3 \\times 3 = 24$",
       "r": "Take the highest powers.",
       "m": "M1"
      },
      {
       "w": "$24$ of each",
       "r": "State the answer.",
       "m": "A1",
       "rules": [
        [
         "Least common multiple",
         "the smallest number that both numbers divide into",
         "$8$ and $12$"
        ]
       ],
       "y": "It needs every prime of each number, taking a shared prime only as often as the larger list has it."
      },
      {
       "k": "$24$ is $8 \\times 3$ and $12 \\times 2$."
      }
     ],
     "ans": "$24$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many packs of each is that?",
     "sol": [
      {
       "p": "Divide by each pack size."
      },
      {
       "w": "$24 \\div 8 = 3$ packs of cups",
       "r": "Cup packs.",
       "m": "M1"
      },
      {
       "w": "$24 \\div 12 = 2$ packs of plates",
       "r": "Plate packs.",
       "m": "A1"
      },
      {
       "k": "Three eights and two twelves both make $24$."
      }
     ],
     "ans": "$3$ and $2$"
    }
   ],
   "marks": 5,
   "pages": [
    4,
    5
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "d1-b-s-m1",
   "type": "mcq",
   "kind": "Quotient",
   "stem": "A sum of $1512$ is shared equally by $24$. What is each share?",
   "hint": "estimate",
   "opts": [
    {
     "t": "$72$",
     "fb": "Check $24 \\times 72$.",
     "ok": false,
     "y": "Used another product."
    },
    {
     "t": "$53$",
     "fb": "Multiply back to test.",
     "ok": false,
     "y": "Picked too small a digit."
    },
    {
     "t": "$63$",
     "fb": "$24 \\times 63 = 1512$.",
     "ok": true
    },
    {
     "t": "$603$",
     "fb": "Do not insert a zero.",
     "ok": false,
     "y": "Misplaced digits."
    }
   ],
   "sol": [
    {
     "p": "Divide in steps."
    },
    {
     "w": "$1512 \\div 24 = 63$",
     "r": "Share the total among the groups.",
     "rules": [
      [
       "Long division",
       "divide, multiply, subtract and bring down the next digit",
       "$24$ into $1512$"
      ]
     ],
     "y": "Each round shares out the biggest place value that is left."
    },
    {
     "k": "Two partial products, $24 \\times 60 = 1440$ and $24 \\times 3 = 72$, add back to the sum shared."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d1-b-s-m2",
   "type": "mcq",
   "kind": "Square",
   "stem": "The area of a square is $121$ cm². What is its side?",
   "opts": [
    {
     "t": "$30$ cm",
     "fb": "That is the perimeter idea.",
     "ok": false,
     "y": "Divided by $4$."
    },
    {
     "t": "$11$ cm",
     "fb": "$11 \\times 11 = 121$.",
     "ok": true
    },
    {
     "t": "$60.5$ cm",
     "fb": "A square's area is the side times itself.",
     "ok": false,
     "y": "Halved the area."
    },
    {
     "t": "$12$ cm",
     "fb": "$12 \\times 12 = 144$.",
     "ok": false,
     "y": "Picked a near square."
    }
   ],
   "sol": [
    {
     "p": "Find the number that squares to $121$."
    },
    {
     "w": "$11^2 = 121$",
     "r": "Test squares.",
     "rules": [
      [
       "Perfect square",
       "a whole number multiplied by itself",
       "$121$"
      ]
     ],
     "y": "It is the number of unit squares that fill a square with a whole-number side."
    },
    {
     "k": "A side of $11$ gives an area of $121$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d1-b-s-m3",
   "type": "mcq",
   "kind": "Which order",
   "stem": "Which operation is done first in $20 - 3 \\times (4 + 1)$?",
   "opts": [
    {
     "t": "Any one of them",
     "fb": "The order is fixed.",
     "ok": false,
     "y": "Thought order does not matter."
    },
    {
     "t": "The subtraction",
     "fb": "It is done last.",
     "ok": false,
     "y": "Read left to right."
    },
    {
     "t": "The multiplication",
     "fb": "The bracket comes before it.",
     "ok": false,
     "y": "Skipped the brackets."
    },
    {
     "t": "The addition in the brackets",
     "fb": "Brackets come first.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Look for brackets first."
    },
    {
     "w": "Do $4 + 1$ first",
     "r": "Follow the order.",
     "rules": [
      [
       "Order of operations",
       "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
       "brackets first"
      ]
     ],
     "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
    },
    {
     "k": "The result is $20 - 15 = 5$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d1-b-s-m4",
   "type": "mcq",
   "kind": "Factor pair count",
   "stem": "Which number has exactly two factor pairs?",
   "opts": [
    {
     "t": "$12$",
     "fb": "It has three pairs.",
     "ok": false,
     "y": "Missed a pair."
    },
    {
     "t": "$10$",
     "fb": "$1 \\times 10$ and $2 \\times 5$.",
     "ok": true
    },
    {
     "t": "$16$",
     "fb": "$1 \\times 16$, $2 \\times 8$, $4 \\times 4$.",
     "ok": false,
     "y": "Forgot the middle pair."
    },
    {
     "t": "$7$",
     "fb": "A prime has one pair.",
     "ok": false,
     "y": "Thought a prime has two."
    }
   ],
   "sol": [
    {
     "p": "List pairs for each choice."
    },
    {
     "w": "$10$ has $(1, 10)$ and $(2, 5)$",
     "r": "Count the pairs.",
     "rules": [
      [
       "Factor pair",
       "two whole numbers whose product is the number",
       "$10$"
      ]
     ],
     "y": "Every factor has a partner that completes the multiplication."
    },
    {
     "k": "Three and four do not divide $10$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d1-b-s-m5",
   "type": "mcq",
   "kind": "Reverse",
   "stem": "Two numbers have greatest common factor $6$. Which pair could it be?",
   "opts": [
    {
     "t": "$18$ and $24$",
     "fb": "Their greatest common factor is $6$.",
     "ok": true
    },
    {
     "t": "$12$ and $24$",
     "fb": "Their greatest common factor is $12$.",
     "ok": false,
     "y": "Picked a larger factor."
    },
    {
     "t": "$9$ and $21$",
     "fb": "Their greatest common factor is $3$.",
     "ok": false,
     "y": "Chose a smaller factor."
    },
    {
     "t": "$10$ and $15$",
     "fb": "Their greatest common factor is $5$.",
     "ok": false,
     "y": "Did not check $6$."
    }
   ],
   "sol": [
    {
     "p": "Find the factor of each pair."
    },
    {
     "w": "$18 = 6 \\times 3$ and $24 = 6 \\times 4$, with $3$ and $4$ sharing nothing",
     "r": "Test each pair.",
     "rules": [
      [
       "Common factors",
       "the greatest common factor is the largest number that divides every one of the numbers",
       "two numbers"
      ]
     ],
     "y": "Taking every prime the numbers share builds the largest shared divisor."
    },
    {
     "k": "No larger number divides both $18$ and $24$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d1-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Water bottles",
   "stem": "A crate holds $24$ bottles. A school needs $500$ bottles.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many crates must it order?",
     "sol": [
      {
       "p": "Divide and round up."
      },
      {
       "w": "$24 \\times 20 = 480$, leaving $500 - 480 = 20$",
       "r": "Find the quotient.",
       "m": "M1"
      },
      {
       "w": "$21$ crates",
       "r": "Round up to cover the need.",
       "m": "A1",
       "rules": [
        [
         "Long division",
         "divide, multiply, subtract and bring down the next digit",
         "$24$ into $500$"
        ]
       ],
       "y": "Each round shares out the biggest place value that is left."
      },
      {
       "k": "Twenty crates give only $480$."
      }
     ],
     "ans": "$21$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many bottles are spare?",
     "sol": [
      {
       "p": "Take the need from the total."
      },
      {
       "w": "$21 \\times 24 = 504$",
       "r": "Total ordered.",
       "m": "M1"
      },
      {
       "w": "$4$",
       "r": "Subtract $500$.",
       "m": "A1"
      },
      {
       "k": "Needed plus spare, $500 + 4 = 504$, matches the order."
      }
     ],
     "ans": "$4$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d1-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Powers compared",
   "stem": "Compare two powers.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Which is larger, $2^5$ or $5^2$?",
     "sol": [
      {
       "p": "Work out both."
      },
      {
       "w": "$2^5 = 32$ and $5^2 = 25$",
       "r": "Evaluate each.",
       "m": "M1"
      },
      {
       "w": "$2^5$ is larger",
       "r": "Compare.",
       "m": "A1",
       "rules": [
        [
         "Meaning of an exponent",
         "$a^n$ is $n$ copies of $a$ multiplied together",
         "two powers"
        ]
       ],
       "y": "The small number counts how many times the base is a factor."
      },
      {
       "k": "The gap between them is $32 - 25 = 7$."
      }
     ],
     "ans": "$2^5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $3^3 + 1^9$.",
     "sol": [
      {
       "p": "Evaluate each power."
      },
      {
       "w": "$27 + 1$",
       "r": "Both powers.",
       "m": "M1"
      },
      {
       "w": "$28$",
       "r": "Add.",
       "m": "A1",
       "rules": [
        [
         "Meaning of an exponent",
         "$a^n$ is $n$ copies of $a$ multiplied together",
         "$1$ to any power"
        ]
       ],
       "y": "The small number counts how many times the base is a factor."
      },
      {
       "k": "A power of $1$ stays $1$."
      }
     ],
     "ans": "$28$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d1-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Make it true",
   "stem": "Consider $6 + 6 \\div 3 - 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is its value with no brackets?",
     "sol": [
      {
       "p": "Divide first."
      },
      {
       "w": "$6 + 2 - 1$",
       "r": "Divide the dividend by the divisor.",
       "m": "M1"
      },
      {
       "w": "$7$",
       "r": "Work from the left.",
       "m": "A1",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "$\\div$ first"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "k": "Six and two, less one."
      }
     ],
     "ans": "$7$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Put one pair of brackets in to make $3$.",
     "sol": [
      {
       "p": "Try making one larger number first, divide it, then take away the last number."
      },
      {
       "w": "$(6 + 6) \\div 3 = 4$",
       "r": "Group the two sixes, then divide.",
       "m": "M1"
      },
      {
       "w": "$(6 + 6) \\div 3 - 1 = 3$",
       "r": "Take away the last number.",
       "m": "A1",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "brackets first"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "k": "Twelve divided by three is four, less one is three."
      }
     ],
     "ans": "$(6 + 6) \\div 3 - 1$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d1-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Seventy five",
   "stem": "Work with the number $75$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "List its factor pairs.",
     "sol": [
      {
       "p": "Test small factors."
      },
      {
       "w": "$1 \\times 75$, $3 \\times 25$",
       "r": "First pairs.",
       "m": "M1"
      },
      {
       "w": "$5 \\times 15$",
       "r": "The last pair.",
       "m": "A1",
       "rules": [
        [
         "Factor pair",
         "two whole numbers whose product is the number",
         "$75$"
        ]
       ],
       "y": "Every factor has a partner that completes the multiplication."
      },
      {
       "k": "Two, four and six do not divide $75$."
      }
     ],
     "ans": "$(1,75), (3,25), (5,15)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write its prime factorization.",
     "sol": [
      {
       "p": "Break down one pair."
      },
      {
       "w": "$3 \\times 25$",
       "r": "Start from a pair.",
       "m": "M1"
      },
      {
       "w": "$3 \\times 5^2$",
       "r": "Split $25$.",
       "m": "A1",
       "rules": [
        [
         "Prime factorization",
         "the number written as a product of primes",
         "$75$"
        ]
       ],
       "y": "Every whole number above $1$ breaks into primes in exactly one way, apart from order."
      },
      {
       "f": "[[geo auto | seg -0.47,-0.35 -2.13,-1.65 | seg 0.47,-0.35 2.13,-1.65 | seg 2.34,-2.35 1.43,-3.65 | seg 2.86,-2.35 3.77,-3.65 | name 0,0 75 | name -2.6,-2 3 | name 2.6,-2 25 | name 1.17,-4 5 | name 4.03,-4 5]]",
       "c": "The factor tree."
      },
      {
       "k": "The pair $3 \\times 25 = 75$ agrees with the primes."
      }
     ],
     "ans": "$3 \\times 5^2$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d1-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Lights",
   "stem": "One light flashes every $9$ seconds and another every $15$ seconds. They flash together now.",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "After how long do they flash together again?",
     "sol": [
      {
       "p": "Find the least common multiple."
      },
      {
       "w": "$9 = 3^2$ and $15 = 3 \\times 5$",
       "r": "Factor both.",
       "m": "M1"
      },
      {
       "w": "$45$ seconds",
       "r": "Use each prime at its most.",
       "m": "A1",
       "rules": [
        [
         "Least common multiple",
         "the smallest number that both numbers divide into",
         "$9$ and $15$"
        ]
       ],
       "y": "It needs every prime of each number, taking a shared prime only as often as the larger list has it."
      },
      {
       "k": "Flashes of each light land there: $45 = 9 \\times 5$ and $15 \\times 3$."
      }
     ],
     "ans": "$45$ seconds"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How many times do they flash together in the next $3$ minutes?",
     "sol": [
      {
       "p": "Count multiples up to $180$ seconds."
      },
      {
       "w": "$4$ times",
       "r": "$180 \\div 45 = 4$.",
       "m": "A1"
      },
      {
       "k": "$45, 90, 135, 180$ are the four."
      }
     ],
     "ans": "$4$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d1-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Bulk order",
   "stem": "A shop buys $12^2$ notebooks and sells them in packs of $8$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many notebooks does it buy?",
     "sol": [
      {
       "p": "Work out the power."
      },
      {
       "w": "$12 \\times 12$",
       "r": "Square.",
       "m": "M1"
      },
      {
       "w": "$144$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Meaning of an exponent",
         "$a^n$ is $n$ copies of $a$ multiplied together",
         "$12^2$"
        ]
       ],
       "y": "The small number counts how many times the base is a factor."
      },
      {
       "k": "$144$ is a perfect square."
      }
     ],
     "ans": "$144$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How many packs is that, and what do $18$ packs sold at $7$ dollars each bring in?",
     "sol": [
      {
       "p": "Divide, then multiply."
      },
      {
       "w": "$144 \\div 8 = 18$ packs",
       "r": "Count the packs.",
       "m": "M1"
      },
      {
       "w": "$18 \\times 7$",
       "r": "Multiply by the price.",
       "m": "M1"
      },
      {
       "w": "$126$ dollars",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Long division",
         "divide, multiply, subtract and bring down the next digit",
         "$8$ into $144$"
        ]
       ],
       "y": "Each round shares out the biggest place value that is left."
      },
      {
       "k": "Break up the product: $18 \\times 7 = 70 + 56$."
      }
     ],
     "ans": "$18$ packs, $126$ dollars"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    2
   ],
   "calc": false
  },
  {
   "id": "d1-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Two fences",
   "stem": "Two fences are $84$ m and $126$ m long. Posts are spaced equally on both, as far apart as possible, using whole meters.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "What is the largest spacing?",
     "sol": [
      {
       "p": "Find the greatest common factor."
      },
      {
       "w": "$84 = 2^2 \\times 3 \\times 7$",
       "r": "Factor the first.",
       "m": "M1"
      },
      {
       "w": "$126 = 2 \\times 3^2 \\times 7$",
       "r": "Factor the second.",
       "m": "M1"
      },
      {
       "w": "$42$ m",
       "r": "Multiply the shared primes.",
       "m": "A1",
       "rules": [
        [
         "Common factors",
         "the greatest common factor is the largest number that divides every one of the numbers",
         "$84$ and $126$"
        ]
       ],
       "y": "Taking every prime the numbers share builds the largest shared divisor."
      },
      {
       "k": "Laid end to end, $84 = 2 \\times 42$ and $126 = 3 \\times 42$ fit exactly."
      }
     ],
     "ans": "$42$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many sections are there on each fence?",
     "sol": [
      {
       "p": "Divide each length by the spacing."
      },
      {
       "w": "$2$ sections on the first",
       "r": "$84 \\div 42$.",
       "m": "M1"
      },
      {
       "w": "$3$ sections on the second",
       "r": "$126 \\div 42$.",
       "m": "A1"
      },
      {
       "k": "Sections put back together, $2 \\times 42 = 84$ and $3 \\times 42 = 126$, match the fences."
      }
     ],
     "ans": "$2$ and $3$"
    }
   ],
   "marks": 5,
   "pages": [
    4,
    5
   ],
   "calc": false
  }
 ]
};
