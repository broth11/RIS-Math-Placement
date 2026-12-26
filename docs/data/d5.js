window.UNITS=window.UNITS||{};
window.UNITS.d5={
 "id": "d5",
 "no": 5,
 "title": "Ratios and Rates",
 "pages": [
  {
   "n": 1,
   "title": "Ratios and ratio tables",
   "skills": "Ratios and ratio tables",
   "topic": "Ratios and rates",
   "uses": [],
   "goal": "A ratio compares two amounts, and a table lists many equal ratios.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d5-p1-m1",
     "type": "mcq",
     "kind": "Order matters",
     "stem": "A bag holds $5$ red and $8$ blue marbles. What is the ratio of blue to red?",
     "opts": [
      {
       "t": "$8 : 13$",
       "fb": "That compares blue with all marbles.",
       "ok": false,
       "y": "Used the total."
      },
      {
       "t": "$5 : 13$",
       "fb": "That is red to all.",
       "ok": false,
       "y": "Used the total."
      },
      {
       "t": "$8 : 5$",
       "fb": "Blue is named first.",
       "ok": true
      },
      {
       "t": "$5 : 8$",
       "fb": "Follow the order in the question.",
       "ok": false,
       "y": "Reversed the order."
      }
     ],
     "sol": [
      {
       "p": "Write the amounts in the order they are named."
      },
      {
       "w": "$8$ blue to $5$ red",
       "r": "Blue first, then red.",
       "rules": [
        [
         "Ratio",
         "$a : b$ compares two amounts in the order they are named",
         "blue $:$ red"
        ]
       ],
       "y": "For every $a$ of the first there are $b$ of the second."
      },
      {
       "k": "There are more blue than red, so the first number is larger."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p1-m2",
     "type": "mcq",
     "kind": "Equal ratios",
     "stem": "Which ratio is equivalent to $4 : 6$?",
     "opts": [
      {
       "t": "$8 : 10$",
       "fb": "Both parts must be scaled together.",
       "ok": false,
       "y": "Scaled one part."
      },
      {
       "t": "$10 : 15$",
       "fb": "Both are $2 : 3$.",
       "ok": true
      },
      {
       "t": "$6 : 8$",
       "fb": "Adding the same number changes the ratio.",
       "ok": false,
       "y": "Added two."
      },
      {
       "t": "$6 : 4$",
       "fb": "The order matters.",
       "ok": false,
       "y": "Swapped the parts."
      }
     ],
     "sol": [
      {
       "p": "Simplify both ratios and compare."
      },
      {
       "w": "$4 : 6 = 2 : 3$ and $10 : 15 = 2 : 3$",
       "r": "Divide each pair by its common factor.",
       "rules": [
        [
         "Equivalent ratios",
         "multiply or divide both parts by the same nonzero number",
         "divide by $2$ and by $5$"
        ]
       ],
       "y": "Scaling both amounts together keeps the comparison the same."
      },
      {
       "k": "Multiplying $2 : 3$ by five gives ten to fifteen."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p1-m3",
     "type": "mcq",
     "kind": "Missing value",
     "stem": "The table shows cups of blue and white paint. What number belongs in the box?\n\n| Blue ¦ $2$ ¦ $4$ ¦ $\\square$ |\n| White ¦ $3$ ¦ $6$ ¦ $12$ |",
     "opts": [
      {
       "t": "$8$",
       "fb": "White is multiplied by $4$, so blue is too.",
       "ok": true
      },
      {
       "t": "$18$",
       "fb": "Scale blue, not white again.",
       "ok": false,
       "y": "Used the white factor wrongly."
      },
      {
       "t": "$10$",
       "fb": "Find how white grew.",
       "ok": false,
       "y": "Added four."
      },
      {
       "t": "$9$",
       "fb": "Ratios multiply, they do not add.",
       "ok": false,
       "y": "Added a fixed amount."
      }
     ],
     "sol": [
      {
       "p": "See how white changes from the first column."
      },
      {
       "w": "$12 = 3 \\times 4$, so blue is $2 \\times 4 = 8$",
       "r": "Use the same factor.",
       "rules": [
        [
         "Equivalent ratios",
         "multiply or divide both parts by the same nonzero number",
         "factor $4$"
        ]
       ],
       "y": "Scaling both amounts together keeps the comparison the same."
      },
      {
       "k": "Eight to twelve reduces to two to three."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Girls and boys",
     "stem": "A class has $12$ girls and $16$ boys.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the ratio of girls to boys in simplest form.",
       "sol": [
        {
         "p": "Divide both by their greatest common factor."
        },
        {
         "w": "$12 : 16$",
         "r": "Write girls first.",
         "m": "M1"
        },
        {
         "w": "$3 : 4$",
         "r": "Divide both by four.",
         "m": "A1",
         "rules": [
          [
           "Equivalent ratios",
           "multiply or divide both parts by the same nonzero number",
           "divide by $4$"
          ]
         ],
         "y": "Scaling both amounts together keeps the comparison the same."
        },
        {
         "k": "Three lots of four and four lots of four rebuild the counts."
        }
       ],
       "ans": "$3 : 4$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write the ratio of girls to all students.",
       "sol": [
        {
         "p": "Add to find the class size."
        },
        {
         "f": "[[geo auto 260 110 | part 0,0 1.5,0 1.5,1.2 0,1.2 | part 1.5,0 3,0 3,1.2 1.5,1.2 | part 3,0 4.5,0 4.5,1.2 3,1.2 | name -1.15,0.6 girls | poly 0,-1.75 1.5,-1.75 1.5,-0.55 0,-0.55 | poly 1.5,-1.75 3,-1.75 3,-0.55 1.5,-0.55 | poly 3,-1.75 4.5,-1.75 4.5,-0.55 3,-0.55 | poly 4.5,-1.75 6,-1.75 6,-0.55 4.5,-0.55 | name -1.15,-1.15 boys]]",
         "c": "Each box is $4$ students. Count the boxes for the whole class."
        },
        {
         "w": "$3 : 7$",
         "r": "$12 : 28$ divided by four.",
         "m": "A1",
         "rules": [
          [
           "Ratio",
           "$a : b$ compares two amounts in the order they are named",
           "part to whole"
          ]
         ],
         "y": "For every $a$ of the first there are $b$ of the second."
        },
        {
         "k": "Twelve of twenty eight is less than half."
        }
       ],
       "ans": "$3 : 7$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d5-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Juice",
     "stem": "Orange and pineapple juice are mixed in the ratio $5 : 2$, as the tape diagram shows.\n\n[[geo auto | poly 0,-0 1.5,-0 1.5,1.4 0,1.4 | poly 1.5,-0 3,-0 3,1.4 1.5,1.4 | poly 3,-0 4.5,-0 4.5,1.4 3,1.4 | poly 4.5,-0 6,-0 6,1.4 4.5,1.4 | poly 6,-0 7.5,-0 7.5,1.4 6,1.4 | name -2.2,0.7 orange | poly 0,-2.2 1.5,-2.2 1.5,-0.8 0,-0.8 | poly 1.5,-2.2 3,-2.2 3,-0.8 1.5,-0.8 | name -2.2,-1.5 pineapple]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How many cups of each are in $35$ cups of mixture?",
       "sol": [
        {
         "p": "Find how much one box stands for."
        },
        {
         "w": "$5 + 2 = 7$ boxes",
         "r": "Count the boxes in the whole.",
         "m": "M1"
        },
        {
         "w": "$35 \\div 7 = 5$ cups per box",
         "r": "Share the total equally.",
         "m": "M1"
        },
        {
         "w": "$25$ cups orange and $10$ cups pineapple",
         "r": "Multiply each count of boxes.",
         "m": "A1",
         "rules": [
          [
           "Equivalent ratios",
           "multiply or divide both parts by the same nonzero number",
           "each box is $5$ cups"
          ]
         ],
         "y": "Scaling both amounts together keeps the comparison the same."
        },
        {
         "k": "Twenty five and ten add to thirty five and keep the same ratio."
        }
       ],
       "ans": "$25$ and $10$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How much more orange than pineapple is used?",
       "sol": [
        {
         "p": "Subtract the two amounts."
        },
        {
         "w": "$15$ cups",
         "r": "$25 - 10 = 15$.",
         "m": "A1",
         "rules": [
          [
           "Ratio",
           "$a : b$ compares two amounts in the order they are named",
           "difference of the parts"
          ]
         ],
         "y": "For every $a$ of the first there are $b$ of the second."
        },
        {
         "k": "Three boxes more, and three lots of five cups."
        }
       ],
       "ans": "$15$ cups"
      }
     ],
     "marks": 4
    },
    {
     "id": "d5-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Lemonade",
     "stem": "Water and concentrate are mixed in the ratio $7 : 2$.\n\n| Water ¦ $14$ ¦ $21$ ¦ $\\square$ |\n| Concentrate ¦ $4$ ¦ $\\square$ ¦ $10$ |",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Complete the table.",
       "sol": [
        {
         "p": "Use the factor that takes $7 : 2$ to each column."
        },
        {
         "w": "$21 = 7 \\times 3$, so concentrate is $2 \\times 3 = 6$",
         "r": "Second column.",
         "m": "M1"
        },
        {
         "w": "$10 = 2 \\times 5$, so water is $7 \\times 5 = 35$",
         "r": "Third column.",
         "m": "M1"
        },
        {
         "w": "$6$ and $35$",
         "r": "State both numbers.",
         "m": "A1",
         "rules": [
          [
           "Equivalent ratios",
           "multiply or divide both parts by the same nonzero number",
           "factors $3$ and $5$"
          ]
         ],
         "y": "Scaling both amounts together keeps the comparison the same."
        },
        {
         "k": "Each pair of water and concentrate reduces to seven to two."
        }
       ],
       "ans": "$6$ and $35$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How much water is in $45$ cups of lemonade?",
       "sol": [
        {
         "p": "Count the parts in the whole."
        },
        {
         "f": "[[geo auto 320 110 | poly 0,0 1.3,0 1.3,1.2 0,1.2 | poly 1.3,0 2.6,0 2.6,1.2 1.3,1.2 | poly 2.6,0 3.9,0 3.9,1.2 2.6,1.2 | poly 3.9,0 5.2,0 5.2,1.2 3.9,1.2 | poly 5.2,0 6.5,0 6.5,1.2 5.2,1.2 | poly 6.5,0 7.8,0 7.8,1.2 6.5,1.2 | poly 7.8,0 9.1,0 9.1,1.2 7.8,1.2 | name -2.11,0.6 water | part 0,-1.75 1.3,-1.75 1.3,-0.55 0,-0.55 | part 1.3,-1.75 2.6,-1.75 2.6,-0.55 1.3,-0.55 | name -2.11,-1.15 concentrate]]",
         "c": "All $9$ boxes together hold $45$ cups. Find one box first."
        },
        {
         "w": "$7 + 2 = 9$ parts and $45 \\div 9 = 5$",
         "r": "One part in cups.",
         "m": "M1"
        },
        {
         "w": "$35$ cups of water",
         "r": "Seven parts.",
         "m": "A1",
         "rules": [
          [
           "Equivalent ratios",
           "multiply or divide both parts by the same nonzero number",
           "one part is $5$ cups"
          ]
         ],
         "y": "Scaling both amounts together keeps the comparison the same."
        },
        {
         "k": "Ten cups of concentrate complete the forty five."
        }
       ],
       "ans": "$35$ cups"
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
   "title": "Unit rates",
   "skills": "Rates and unit rates",
   "topic": "Ratios and rates",
   "uses": [
    1
   ],
   "goal": "A unit rate tells how much for one.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d5-p2-m1",
     "type": "mcq",
     "kind": "Speed",
     "stem": "A bus travels $150$ km in $2.5$ hours. What is its unit rate?",
     "opts": [
      {
       "t": "$75$ km per hour",
       "fb": "Divide by $2.5$, not $2$.",
       "ok": false,
       "y": "Rounded the time."
      },
      {
       "t": "$375$ km per hour",
       "fb": "Divide, do not multiply.",
       "ok": false,
       "y": "Multiplied."
      },
      {
       "t": "$60$ km per hour",
       "fb": "$150 \\div 2.5 = 60$.",
       "ok": true
      },
      {
       "t": "$147.5$ km per hour",
       "fb": "A rate is a quotient.",
       "ok": false,
       "y": "Subtracted."
      }
     ],
     "sol": [
      {
       "p": "Divide the distance by the time."
      },
      {
       "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 4.8,-0.18 4.8,0.18 | seg 4.8,1.02 4.8,1.38 | name 4.8,1.9 ? | name 4.8,-0.7 1 | seg 9.6,-0.18 9.6,0.18 | seg 9.6,1.02 9.6,1.38 | name 9.6,-0.7 2 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 150 | name 12,-0.7 2.5 | name -1.35,1.2 km | name -1.35,0 hours]]",
       "c": "The unit rate is the distance above $1$ hour."
      },
      {
       "w": "$150 \\div 2.5 = 60$",
       "r": "Distance for one hour.",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "km per hour"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "Sixty km each hour for two and a half hours is one hundred and fifty."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p2-m2",
     "type": "mcq",
     "kind": "Price of one",
     "stem": "Six apples cost $4.50$ dollars. What is the price of one?",
     "opts": [
      {
       "t": "$1.50$ dollars",
       "fb": "That is the price of two.",
       "ok": false,
       "y": "Divided by three."
      },
      {
       "t": "$27$ dollars",
       "fb": "The price of one is less than the total.",
       "ok": false,
       "y": "Multiplied."
      },
      {
       "t": "$1.33$ dollars",
       "fb": "Divide the cost by the count.",
       "ok": false,
       "y": "Divided the other way."
      },
      {
       "t": "$0.75$ dollars",
       "fb": "$4.50 \\div 6$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Share the cost among the apples."
      },
      {
       "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 2,-0.18 2,0.18 | seg 2,1.02 2,1.38 | name 2,1.9 ? | name 2,-0.7 1 | seg 4,-0.18 4,0.18 | seg 4,1.02 4,1.38 | name 4,-0.7 2 | seg 6,-0.18 6,0.18 | seg 6,1.02 6,1.38 | name 6,-0.7 3 | seg 8,-0.18 8,0.18 | seg 8,1.02 8,1.38 | name 8,-0.7 4 | seg 10,-0.18 10,0.18 | seg 10,1.02 10,1.38 | name 10,-0.7 5 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 4.50 | name 12,-0.7 6 | name -1.69,1.2 dollars | name -1.69,0 apples]]",
       "c": "Split the price into $6$ equal parts."
      },
      {
       "w": "$4.50 \\div 6 = 0.75$",
       "r": "Cost divided by number.",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "dollars per apple"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "Six lots of seventy five cents make four dollars fifty."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p2-m3",
     "type": "mcq",
     "kind": "Spot the unit rate",
     "stem": "Which of these is a unit rate?",
     "opts": [
      {
       "t": "$6$ dollars for $2$ pounds",
       "fb": "A unit rate is for one.",
       "ok": false,
       "y": "Did not check the second amount."
      },
      {
       "t": "$1$ dollar for $5$ pounds",
       "fb": "The second amount, pounds, is not one.",
       "ok": false,
       "y": "Looked at the wrong amount."
      },
      {
       "t": "$4$ pounds in $10$ boxes",
       "fb": "There are ten boxes, not one.",
       "ok": false,
       "y": "Ignored the word one."
      },
      {
       "t": "$3$ dollars for $1$ pound",
       "fb": "The second amount is one.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Look for a rate per one unit."
      },
      {
       "w": "Three dollars for one pound",
       "r": "The amount after for is one.",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "per one"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "It can be read as three dollars per pound."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two rates",
     "stem": "Find each unit rate.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$240$ words in $4$ minutes",
       "sol": [
        {
         "p": "Divide the words by the minutes."
        },
        {
         "w": "$240 \\div 4$",
         "r": "Words for one minute.",
         "m": "M1"
        },
        {
         "w": "$60$ words per minute",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "words per minute"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "k": "Sixty words in each of four minutes rebuild the total."
        }
       ],
       "ans": "$60$ per minute"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$96$ dollars for $8$ hours",
       "sol": [
        {
         "p": "Divide the money by the hours."
        },
        {
         "w": "$96 \\div 8$",
         "r": "Money for one hour.",
         "m": "M1"
        },
        {
         "w": "$12$ dollars per hour",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "dollars per hour"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "k": "Eight hours at twelve dollars earn ninety six."
        }
       ],
       "ans": "$12$ per hour"
      }
     ],
     "marks": 4
    },
    {
     "id": "d5-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two printers",
     "stem": "Printer A prints $45$ pages in $3$ minutes. Printer B prints $64$ pages in $4$ minutes.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Which printer is faster?",
       "sol": [
        {
         "p": "Compare pages per minute."
        },
        {
         "w": "$45 \\div 3 = 15$ pages per minute",
         "r": "Rate of A.",
         "m": "M1"
        },
        {
         "w": "$64 \\div 4 = 16$ pages per minute",
         "r": "Rate of B.",
         "m": "M1"
        },
        {
         "w": "Printer B",
         "r": "It prints more each minute.",
         "m": "A1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "pages per minute"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "k": "In twelve minutes A prints $180$ pages and B prints $192$."
        }
       ],
       "ans": "Printer B"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How long does B take to print $400$ pages?",
       "sol": [
        {
         "p": "Divide the pages by the rate."
        },
        {
         "w": "$400 \\div 16$",
         "r": "Pages divided by rate.",
         "m": "M1"
        },
        {
         "w": "$25$ minutes",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "$16$ pages each minute"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "k": "Sixteen twenty fives are four hundred."
        }
       ],
       "ans": "$25$ min"
      }
     ],
     "marks": 5
    },
    {
     "id": "d5-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Filling a tank",
     "stem": "A tap pours $18$ liters in $1.5$ minutes.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the rate in liters per minute?",
       "sol": [
        {
         "p": "Divide volume by time."
        },
        {
         "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 8,-0.18 8,0.18 | seg 8,1.02 8,1.38 | name 8,1.9 ? | name 8,-0.7 1 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 18 | name 12,-0.7 1.5 | name -1.69,1.2 liters | name -1.69,0 minutes]]",
         "c": "The rate is the amount above $1$ minute."
        },
        {
         "w": "$18 \\div 1.5$",
         "r": "Set up the quotient.",
         "m": "M1"
        },
        {
         "w": "$12$ liters per minute",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "liters per minute"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "k": "One and a half minutes at twelve liters gives eighteen."
        }
       ],
       "ans": "$12$ L/min"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How long does a $300$ liter tank take to fill?",
       "sol": [
        {
         "p": "Divide the tank size by the rate."
        },
        {
         "w": "$300 \\div 12$",
         "r": "Volume over rate.",
         "m": "M1"
        },
        {
         "w": "$25$ minutes",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "the same rate"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "k": "Twelve liters for twenty five minutes comes to three hundred."
        }
       ],
       "ans": "$25$ min"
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
   "title": "Comparing and graphing ratios",
   "skills": "Comparing and graphing ratios",
   "topic": "Ratios and rates",
   "uses": [
    2
   ],
   "goal": "Compare ratios as quantities for one, or plot them as points.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d5-p3-m1",
     "type": "mcq",
     "kind": "Stronger mix",
     "stem": "Mix A uses $2$ cups of lemon juice to $5$ cups of water. Mix B uses $3$ to $8$. Which is more lemony?",
     "opts": [
      {
       "t": "Mix B",
       "fb": "More juice does not mean stronger when water rises too.",
       "ok": false,
       "y": "Compared juice only."
      },
      {
       "t": "It cannot be told",
       "fb": "Divide to compare.",
       "ok": false,
       "y": "Did not compare."
      },
      {
       "t": "They are the same",
       "fb": "The quotients differ.",
       "ok": false,
       "y": "Guessed equal."
      },
      {
       "t": "Mix A",
       "fb": "$0.4$ cups of juice per cup of water, more than $0.375$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find juice per cup of water in each."
      },
      {
       "w": "$2 \\div 5 = 0.4$ and $3 \\div 8 = 0.375$",
       "r": "Compare the unit rates.",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "juice per cup of water"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "Fifteen water cups take six juice in A but under six in B."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p3-m2",
     "type": "mcq",
     "kind": "Points on a table",
     "stem": "A table has pairs $(1, 4)$, $(2, 8)$ and $(3, 12)$. Which other point belongs?",
     "opts": [
      {
       "t": "$(4, 12)$",
       "fb": "That repeats a $y$ value.",
       "ok": false,
       "y": "Kept the last value."
      },
      {
       "t": "$(5, 20)$",
       "fb": "The second number is four times the first.",
       "ok": true
      },
      {
       "t": "$(5, 16)$",
       "fb": "Multiply the first by four.",
       "ok": false,
       "y": "Added fours wrongly."
      },
      {
       "t": "$(8, 2)$",
       "fb": "The order matters.",
       "ok": false,
       "y": "Swapped."
      }
     ],
     "sol": [
      {
       "p": "Find the factor linking the two numbers."
      },
      {
       "f": "[[plot -0.5 6 -2 22 | grid | fn 4*x ; 0 5.3 | dots 1,4 2,8 3,12]]",
       "c": "The pairs lie on a line through the origin. It goes up $4$ for each step across."
      },
      {
       "w": "$5 \\times 4 = 20$",
       "r": "Each pair follows the same factor.",
       "rules": [
        [
         "Equivalent ratios",
         "multiply or divide both parts by the same nonzero number",
         "$y = 4x$"
        ]
       ],
       "y": "Scaling both amounts together keeps the comparison the same."
      },
      {
       "k": "Twenty to five reduces to four to one."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p3-m3",
     "type": "mcq",
     "kind": "Reading a graph",
     "stem": "The graph shows three points of one ratio.\n\n[[plot -0.5 8 -1 11 | grid | dots 2,3 4,6 6,9]]\n\nWhat is the ratio of $y$ to $x$?",
     "opts": [
      {
       "t": "$1 : 3$",
       "fb": "Read both coordinates.",
       "ok": false,
       "y": "Misread a point."
      },
      {
       "t": "$1 : 1$",
       "fb": "Each point has unequal coordinates.",
       "ok": false,
       "y": "Read the line as diagonal."
      },
      {
       "t": "$2 : 3$",
       "fb": "The question puts $y$ first.",
       "ok": false,
       "y": "Reversed the order."
      },
      {
       "t": "$3 : 2$",
       "fb": "$3 : 2 = 6 : 4 = 9 : 6$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Read one point and simplify."
      },
      {
       "w": "At $(2, 3)$, $y : x = 3 : 2$",
       "r": "Divide the second coordinate by the first.",
       "rules": [
        [
         "Equivalent ratios",
         "multiply or divide both parts by the same nonzero number",
         "$3 : 2$"
        ]
       ],
       "y": "Scaling both amounts together keeps the comparison the same."
      },
      {
       "k": "The other two points simplify to the same ratio."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Next pairs",
     "stem": "The pairs follow the ratio $1 : 3$, starting at $(1, 3)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the next two pairs.",
       "sol": [
        {
         "p": "Scale both numbers by two and three."
        },
        {
         "w": "$(2, 6)$",
         "r": "Double both.",
         "m": "A1"
        },
        {
         "w": "$(3, 9)$",
         "r": "Triple both.",
         "m": "A1",
         "rules": [
          [
           "Equivalent ratios",
           "multiply or divide both parts by the same nonzero number",
           "factors $2$ and $3$"
          ]
         ],
         "y": "Scaling both amounts together keeps the comparison the same."
        },
        {
         "k": "Both pairs reduce to one to three."
        }
       ],
       "ans": "$(2,6)$ and $(3,9)$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Is $(5, 14)$ part of the same ratio?",
       "sol": [
        {
         "p": "Check whether the second is three times the first."
        },
        {
         "f": "[[plot -0.5 6 -1 16 | grid | fn 3*x ; 0 5.2 | dots 1,3 2,6 3,9 | pt 5,14 e (5, 14)]]",
         "c": "Pairs in the same ratio lie on one line through the origin."
        },
        {
         "w": "No",
         "r": "$5 \\times 3 = 15$, not $14$.",
         "m": "R1",
         "rules": [
          [
           "Equivalent ratios",
           "multiply or divide both parts by the same nonzero number",
           "the factor must be $3$"
          ]
         ],
         "y": "Scaling both amounts together keeps the comparison the same."
        },
        {
         "k": "The correct pair for five is $(5, 15)$."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 3
    },
    {
     "id": "d5-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two runners",
     "stem": "Ana runs $400$ m in $80$ seconds. Ben runs $300$ m in $50$ seconds.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Who is faster?",
       "sol": [
        {
         "p": "Find each speed in meters per second."
        },
        {
         "w": "Ana: $400 \\div 80 = 5$ m per second",
         "r": "Distance divided by time.",
         "m": "M1"
        },
        {
         "w": "Ben: $300 \\div 50 = 6$ m per second",
         "r": "Same method.",
         "m": "M1"
        },
        {
         "w": "Ben is faster",
         "r": "Compare the two speeds.",
         "m": "A1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "meters per second"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "k": "In ten seconds Ana covers fifty meters and Ben covers sixty."
        }
       ],
       "ans": "Ben"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How far does each run in $60$ seconds at those speeds?",
       "sol": [
        {
         "p": "Multiply speed by time."
        },
        {
         "w": "$5 \\times 60 = 300$ m and $6 \\times 60 = 360$ m",
         "r": "Both distances.",
         "m": "M1"
        },
        {
         "w": "$300$ m and $360$ m",
         "r": "State them.",
         "m": "A1",
         "rules": [
          [
           "Equivalent ratios",
           "multiply or divide both parts by the same nonzero number",
           "time $60$ s"
          ]
         ],
         "y": "Scaling both amounts together keeps the comparison the same."
        },
        {
         "f": "[[plot -5 70 -30 400 | grid | step 10 50 | seg 0,0 60,300 cc | seg 0,0 60,360 cc | tag 60,300 se Ana | tag 60,360 nw Ben | xl Time (s) | yl Distance (m)]]",
         "c": "Distance against time for both runners' rates."
        },
        {
         "k": "Ben is sixty meters further, one meter each second."
        }
       ],
       "ans": "$300$ and $360$ m"
      }
     ],
     "marks": 5
    },
    {
     "id": "d5-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two shops",
     "stem": "Shop P sells $3$ notebooks for $5$ dollars. Shop Q sells $5$ notebooks for $8$ dollars.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Which shop is cheaper for one notebook?",
       "sol": [
        {
         "p": "Find the cost of one notebook in each shop."
        },
        {
         "w": "P: $5 \\div 3 \\approx 1.67$ dollars",
         "r": "Price per notebook.",
         "m": "M1"
        },
        {
         "w": "Q: $8 \\div 5 = 1.60$ dollars",
         "r": "Price per notebook.",
         "m": "M1"
        },
        {
         "w": "Shop Q",
         "r": "It is the lower price.",
         "m": "A1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "dollars per notebook"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "k": "Fifteen notebooks cost $25$ dollars in P and $24$ in Q."
        }
       ],
       "ans": "Shop Q"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How much is saved on $15$ notebooks?",
       "sol": [
        {
         "p": "Scale each price to fifteen."
        },
        {
         "w": "$25 - 24$",
         "r": "Five groups of three and three groups of five.",
         "m": "M1"
        },
        {
         "w": "$1$ dollar",
         "r": "Subtract.",
         "m": "A1",
         "rules": [
          [
           "Equivalent ratios",
           "multiply or divide both parts by the same nonzero number",
           "scale by $5$ and by $3$"
          ]
         ],
         "y": "Scaling both amounts together keeps the comparison the same."
        },
        {
         "k": "Five dollars five times and eight dollars three times."
        }
       ],
       "ans": "$1$ dollar"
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
   "title": "Percents",
   "skills": "Percents, fractions and decimals",
   "topic": "Ratios and rates",
   "uses": [
    3
   ],
   "goal": "A percent is a part out of one hundred.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d5-p4-m1",
     "type": "mcq",
     "kind": "Decimal to percent",
     "stem": "What is $0.35$ as a percent?",
     "opts": [
      {
       "t": "$35\\%$",
       "fb": "$0.35 = \\dfrac{35}{100}$.",
       "ok": true
      },
      {
       "t": "$350\\%$",
       "fb": "Move two places only.",
       "ok": false,
       "y": "Moved three."
      },
      {
       "t": "$0.35\\%$",
       "fb": "Multiply by $100$.",
       "ok": false,
       "y": "Kept the digits."
      },
      {
       "t": "$3.5\\%$",
       "fb": "Move two places.",
       "ok": false,
       "y": "Moved one place."
      }
     ],
     "sol": [
      {
       "p": "Write it over one hundred."
      },
      {
       "w": "$0.35 = 35\\%$",
       "r": "Thirty five hundredths.",
       "rules": [
        [
         "Percent as a decimal",
         "$p\\% = \\dfrac{p}{100}$",
         "$35\\%$"
        ]
       ],
       "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
      },
      {
       "k": "Thirty five out of a hundred is a bit over a third."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p4-m2",
     "type": "mcq",
     "kind": "Fraction to percent",
     "stem": "What is $\\dfrac{3}{20}$ as a percent?",
     "opts": [
      {
       "t": "$23\\%$",
       "fb": "Scale, do not join digits.",
       "ok": false,
       "y": "Added."
      },
      {
       "t": "$3\\%$",
       "fb": "Make the bottom one hundred.",
       "ok": false,
       "y": "Used the top only."
      },
      {
       "t": "$60\\%$",
       "fb": "Multiply both by five, not twenty.",
       "ok": false,
       "y": "Used the wrong factor."
      },
      {
       "t": "$15\\%$",
       "fb": "$\\dfrac{3}{20} = \\dfrac{15}{100}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Make the denominator one hundred."
      },
      {
       "w": "$\\dfrac{3 \\times 5}{20 \\times 5} = \\dfrac{15}{100}$",
       "r": "Multiply top and bottom by five.",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "factor $5$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "k": "Ten percent is two of twenty, so three of twenty is a half more."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p4-m3",
     "type": "mcq",
     "kind": "Shaded squares",
     "stem": "What percent of the grid is shaded?\n\n[[geo auto | poly 0,9 1,9 1,10 0,10 | poly 0,8 1,8 1,9 0,9 | poly 0,7 1,7 1,8 0,8 | poly 0,6 1,6 1,7 0,7 | poly 0,5 1,5 1,6 0,6 | poly 0,4 1,4 1,5 0,5 | poly 0,3 1,3 1,4 0,4 | poly 0,2 1,2 1,3 0,3 | poly 0,1 1,1 1,2 0,2 | poly 0,0 1,0 1,1 0,1 | poly 1,9 2,9 2,10 1,10 | poly 1,8 2,8 2,9 1,9 | poly 1,7 2,7 2,8 1,8 | poly 1,6 2,6 2,7 1,7 | poly 1,5 2,5 2,6 1,6 | poly 1,4 2,4 2,5 1,5 | poly 1,3 2,3 2,4 1,4 | poly 1,2 2,2 2,3 1,3 | poly 1,1 2,1 2,2 1,2 | poly 1,0 2,0 2,1 1,1 | poly 2,9 3,9 3,10 2,10 | poly 2,8 3,8 3,9 2,9 | poly 2,7 3,7 3,8 2,8 | poly 2,6 3,6 3,7 2,7 | poly 2,5 3,5 3,6 2,6 | poly 2,4 3,4 3,5 2,5 | poly 2,3 3,3 3,4 2,4 | poly 2,2 3,2 3,3 2,3 | poly 2,1 3,1 3,2 2,2 | poly 2,0 3,0 3,1 2,1 | poly 3,9 4,9 4,10 3,10 | poly 3,8 4,8 4,9 3,9 | poly 3,7 4,7 4,8 3,8 | poly 3,6 4,6 4,7 3,7 | poly 3,5 4,5 4,6 3,6 | poly 3,4 4,4 4,5 3,5 | poly 3,3 4,3 4,4 3,4 | plain 3,2 4,2 4,3 3,3 | plain 3,1 4,1 4,2 3,2 | plain 3,0 4,0 4,1 3,1 | plain 4,9 5,9 5,10 4,10 | plain 4,8 5,8 5,9 4,9 | plain 4,7 5,7 5,8 4,8 | plain 4,6 5,6 5,7 4,7 | plain 4,5 5,5 5,6 4,6 | plain 4,4 5,4 5,5 4,5 | plain 4,3 5,3 5,4 4,4 | plain 4,2 5,2 5,3 4,3 | plain 4,1 5,1 5,2 4,2 | plain 4,0 5,0 5,1 4,1 | plain 5,9 6,9 6,10 5,10 | plain 5,8 6,8 6,9 5,9 | plain 5,7 6,7 6,8 5,8 | plain 5,6 6,6 6,7 5,7 | plain 5,5 6,5 6,6 5,6 | plain 5,4 6,4 6,5 5,5 | plain 5,3 6,3 6,4 5,4 | plain 5,2 6,2 6,3 5,3 | plain 5,1 6,1 6,2 5,2 | plain 5,0 6,0 6,1 5,1 | plain 6,9 7,9 7,10 6,10 | plain 6,8 7,8 7,9 6,9 | plain 6,7 7,7 7,8 6,8 | plain 6,6 7,6 7,7 6,7 | plain 6,5 7,5 7,6 6,6 | plain 6,4 7,4 7,5 6,5 | plain 6,3 7,3 7,4 6,4 | plain 6,2 7,2 7,3 6,3 | plain 6,1 7,1 7,2 6,2 | plain 6,0 7,0 7,1 6,1 | plain 7,9 8,9 8,10 7,10 | plain 7,8 8,8 8,9 7,9 | plain 7,7 8,7 8,8 7,8 | plain 7,6 8,6 8,7 7,7 | plain 7,5 8,5 8,6 7,6 | plain 7,4 8,4 8,5 7,5 | plain 7,3 8,3 8,4 7,4 | plain 7,2 8,2 8,3 7,3 | plain 7,1 8,1 8,2 7,2 | plain 7,0 8,0 8,1 7,1 | plain 8,9 9,9 9,10 8,10 | plain 8,8 9,8 9,9 8,9 | plain 8,7 9,7 9,8 8,8 | plain 8,6 9,6 9,7 8,7 | plain 8,5 9,5 9,6 8,6 | plain 8,4 9,4 9,5 8,5 | plain 8,3 9,3 9,4 8,4 | plain 8,2 9,2 9,3 8,3 | plain 8,1 9,1 9,2 8,2 | plain 8,0 9,0 9,1 8,1 | plain 9,9 10,9 10,10 9,10 | plain 9,8 10,8 10,9 9,9 | plain 9,7 10,7 10,8 9,8 | plain 9,6 10,6 10,7 9,7 | plain 9,5 10,5 10,6 9,6 | plain 9,4 10,4 10,5 9,5 | plain 9,3 10,3 10,4 9,4 | plain 9,2 10,2 10,3 9,3 | plain 9,1 10,1 10,2 9,2 | plain 9,0 10,0 10,1 9,1]]",
     "opts": [
      {
       "t": "$63\\%$",
       "fb": "That is the unshaded part.",
       "ok": false,
       "y": "Counted the white squares."
      },
      {
       "t": "$3.7\\%$",
       "fb": "There are one hundred squares.",
       "ok": false,
       "y": "Divided by one thousand."
      },
      {
       "t": "$73\\%$",
       "fb": "Count the shaded ones.",
       "ok": false,
       "y": "Swapped digits."
      },
      {
       "t": "$37\\%$",
       "fb": "Thirty seven of one hundred squares.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Count shaded squares out of one hundred."
      },
      {
       "w": "$37$ of $100$ squares",
       "r": "Three full columns and seven more.",
       "rules": [
        [
         "Percent as a decimal",
         "$p\\% = \\dfrac{p}{100}$",
         "$\\dfrac{37}{100}$"
        ]
       ],
       "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
      },
      {
       "k": "The unshaded squares make up the other sixty three."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Converting",
     "stem": "Change each form.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $62\\%$ as a decimal and a fraction in simplest form.",
       "sol": [
        {
         "p": "Put it over one hundred."
        },
        {
         "w": "$0.62$",
         "r": "Sixty two hundredths.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{31}{50}$",
         "r": "Divide top and bottom by two.",
         "m": "A1",
         "rules": [
          [
           "Percent as a decimal",
           "$p\\% = \\dfrac{p}{100}$",
           "$62\\%$"
          ]
         ],
         "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
        },
        {
         "k": "Thirty one fiftieths is sixty two hundredths."
        }
       ],
       "ans": "$0.62$ and $\\dfrac{31}{50}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $\\dfrac45$ as a percent.",
       "sol": [
        {
         "p": "Scale to hundredths."
        },
        {
         "w": "$\\dfrac{80}{100}$",
         "r": "Multiply by twenty.",
         "m": "M1"
        },
        {
         "w": "$80\\%$",
         "r": "Read the hundredths.",
         "m": "A1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "factor $20$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "k": "One fifth is twenty percent, and four fifths are four of them."
        }
       ],
       "ans": "$80\\%$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d5-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Ordering",
     "stem": "Order these from least to greatest: $0.7$, $\\dfrac34$, $72\\%$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write them in order.",
       "sol": [
        {
         "p": "Turn all three into decimals."
        },
        {
         "w": "$\\dfrac34 = 0.75$",
         "r": "Convert the fraction.",
         "m": "M1"
        },
        {
         "w": "$72\\% = 0.72$",
         "r": "Convert the percent.",
         "m": "M1"
        },
        {
         "w": "$0.7, 72\\%, \\dfrac34$",
         "r": "Compare the decimals.",
         "m": "A1",
         "rules": [
          [
           "Percent as a decimal",
           "$p\\% = \\dfrac{p}{100}$",
           "$72\\% = 0.72$"
          ]
         ],
         "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
        },
        {
         "k": "Seventy, seventy two and seventy five hundredths rise in turn."
        }
       ],
       "ans": "$0.7, 72\\%, \\dfrac34$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d5-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Getting to school",
     "stem": "In a school $45\\%$ walk, $\\dfrac{3}{10}$ take the bus and the rest come by car.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What percent come by car?",
       "sol": [
        {
         "p": "Change the bus fraction to a percent and subtract."
        },
        {
         "w": "$\\dfrac3{10} = 30\\%$",
         "r": "Convert first.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 5.4,0 5.4,1.1 0,1.1 | poly 5.4,0 9,0 9,1.1 5.4,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 2.7,-0.8 walk | name 7.2,-0.8 bus | name 10.5,-0.8 car | seg 5.4,-0.25 5.4,1.35 | name 5.4,1.85 45% | seg 9,-0.25 9,1.35 | name 9,1.85 75% | seg 12,-0.25 12,1.35 | name 12,1.85 100%]]",
         "c": "The bar is the whole school. Walking and the bus fill $75\\%$ of it."
        },
        {
         "w": "$25\\%$",
         "r": "$100 - 45 - 30 = 25$.",
         "m": "A1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$\\dfrac3{10} = \\dfrac{30}{100}$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "k": "The three percents total one hundred."
        }
       ],
       "ans": "$25\\%$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write that as a fraction in simplest form.",
       "sol": [
        {
         "p": "Put it over one hundred."
        },
        {
         "w": "$\\dfrac14$",
         "r": "$\\dfrac{25}{100} = \\dfrac14$.",
         "m": "A1",
         "rules": [
          [
           "Percent as a decimal",
           "$p\\% = \\dfrac{p}{100}$",
           "$25\\%$"
          ]
         ],
         "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
        },
        {
         "k": "One quarter of the school uses a car."
        }
       ],
       "ans": "$\\dfrac14$"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Percent problems",
   "skills": "Finding parts, wholes and percents",
   "topic": "Ratios and rates",
   "uses": [
    4
   ],
   "goal": "Every percent problem links a part, a whole and a percent.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d5-p5-m1",
     "type": "mcq",
     "kind": "Part of a number",
     "stem": "What is $30\\%$ of $90$?",
     "opts": [
      {
       "t": "$2700$",
       "fb": "Change the percent to a decimal.",
       "ok": false,
       "y": "Did not divide by one hundred."
      },
      {
       "t": "$3$",
       "fb": "Multiply by the decimal.",
       "ok": false,
       "y": "Divided."
      },
      {
       "t": "$27$",
       "fb": "$0.3 \\times 90$.",
       "ok": true
      },
      {
       "t": "$60$",
       "fb": "A percent is not subtracted.",
       "ok": false,
       "y": "Subtracted thirty."
      }
     ],
     "sol": [
      {
       "p": "Change the percent to a decimal and multiply."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 1.2,0 1.2,1.1 0,1.1 | part 1.2,0 2.4,0 2.4,1.1 1.2,1.1 | part 2.4,0 3.6,0 3.6,1.1 2.4,1.1 | plain 3.6,0 4.8,0 4.8,1.1 3.6,1.1 | plain 4.8,0 6,0 6,1.1 4.8,1.1 | plain 6,0 7.2,0 7.2,1.1 6,1.1 | plain 7.2,0 8.4,0 8.4,1.1 7.2,1.1 | plain 8.4,0 9.6,0 9.6,1.1 8.4,1.1 | plain 9.6,0 10.8,0 10.8,1.1 9.6,1.1 | plain 10.8,0 12,0 12,1.1 10.8,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 3.6,-0.25 3.6,1.35 | name 3.6,1.85 30% | name 3.6,-0.8 ? | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 90]]",
       "c": "The whole bar is $90$. Ten percent is $9$, so expect an answer near $30$."
      },
      {
       "w": "$0.3 \\times 90 = 27$",
       "r": "Of means multiply.",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 30$, $w = 90$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "Ten percent is nine, so thirty percent is three nines."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p5-m2",
     "type": "mcq",
     "kind": "Find the percent",
     "stem": "$12$ is what percent of $48$?",
     "opts": [
      {
       "t": "$12\\%$",
       "fb": "Compare with the whole, not one hundred.",
       "ok": false,
       "y": "Used the part as the percent."
      },
      {
       "t": "$25\\%$",
       "fb": "$\\dfrac{12}{48} = \\dfrac14$.",
       "ok": true
      },
      {
       "t": "$36\\%$",
       "fb": "Percent is a quotient.",
       "ok": false,
       "y": "Subtracted."
      },
      {
       "t": "$4\\%$",
       "fb": "Divide part by whole.",
       "ok": false,
       "y": "Divided the other way."
      }
     ],
     "sol": [
      {
       "p": "Divide the part by the whole."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 3,0 3,1.1 0,1.1 | plain 3,0 6,0 6,1.1 3,1.1 | plain 6,0 9,0 9,1.1 6,1.1 | plain 9,0 12,0 12,1.1 9,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 3,-0.25 3,1.35 | name 3,1.85 ? | name 3,-0.8 12 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 48]]",
       "c": "Twelve is one of the four equal parts of $48$."
      },
      {
       "w": "$12 \\div 48 = 0.25 = 25\\%$",
       "r": "Then write as a percent.",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$a = 12$, $w = 48$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "A quarter of forty eight is twelve."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p5-m3",
     "type": "mcq",
     "kind": "Find the whole",
     "stem": "$15$ is $20\\%$ of what number?",
     "hint": "estimate",
     "opts": [
      {
       "t": "$300$",
       "fb": "Divide by the decimal.",
       "ok": false,
       "y": "Divided by one twentieth."
      },
      {
       "t": "$35$",
       "fb": "A percent is not added.",
       "ok": false,
       "y": "Added."
      },
      {
       "t": "$3$",
       "fb": "The whole is larger than the part.",
       "ok": false,
       "y": "Took twenty percent of fifteen."
      },
      {
       "t": "$75$",
       "fb": "$15 \\div 0.2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Divide the part by the decimal percent."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 2.4,0 2.4,1.1 0,1.1 | plain 2.4,0 4.8,0 4.8,1.1 2.4,1.1 | plain 4.8,0 7.2,0 7.2,1.1 4.8,1.1 | plain 7.2,0 9.6,0 9.6,1.1 7.2,1.1 | plain 9.6,0 12,0 12,1.1 9.6,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 2.4,-0.25 2.4,1.35 | name 2.4,1.85 20% | name 2.4,-0.8 15 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 ?]]",
       "c": "One fifth of the bar is $15$. The question asks for the whole bar."
      },
      {
       "w": "$15 \\div 0.2 = 75$",
       "r": "Undo the multiplication.",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$a = 15$, $p = 20$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "Twenty percent of seventy five is fifteen."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two percent questions",
     "stem": "Answer each.",
     "hint": "estimate",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $65\\%$ of $140$.",
       "sol": [
        {
         "p": "Multiply by the decimal."
        },
        {
         "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 7.8,0 7.8,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 7.8,-0.25 7.8,1.35 | name 7.8,1.85 65% | name 7.8,-0.8 ? | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 140]]",
         "c": "The whole bar is $140$. The answer is a little more than half of it."
        },
        {
         "w": "$0.65 \\times 140$",
         "r": "Percent as a decimal.",
         "m": "M1"
        },
        {
         "w": "$91$",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$a = 0.65 w$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "k": "Half of $140$ is $70$ and fifteen percent is $21$."
        }
       ],
       "ans": "$91$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$18$ is what percent of $24$?",
       "sol": [
        {
         "p": "Divide part by whole."
        },
        {
         "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 3,0 3,1.1 0,1.1 | part 3,0 6,0 6,1.1 3,1.1 | part 6,0 9,0 9,1.1 6,1.1 | plain 9,0 12,0 12,1.1 9,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 9,-0.25 9,1.35 | name 9,1.85 ? | name 9,-0.8 18 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 24]]",
         "c": "The whole bar is $24$ and $18$ of it is shaded."
        },
        {
         "w": "$18 \\div 24 = 0.75$",
         "r": "Set up the quotient.",
         "m": "M1"
        },
        {
         "w": "$75\\%$",
         "r": "Write it as a percent.",
         "m": "A1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$p = 100 \\times \\dfrac{18}{24}$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "k": "Three quarters of twenty four is eighteen."
        }
       ],
       "ans": "$75\\%$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d5-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A jacket",
     "stem": "A jacket costs $80$ dollars and is on sale for $25\\%$ off.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the sale price?",
       "sol": [
        {
         "p": "Work out the discount and take it away."
        },
        {
         "f": "[[geo auto | seg 0,2 12,2 | seg 0,0 12,0 | name -2,2 dollars | name -2,0 percent | seg 0,1.75 0,2.25 | seg 0,-0.25 0,0.25 | name 0,2.9 0 | name 0,-0.9 0% | seg 3,1.75 3,2.25 | seg 3,-0.25 3,0.25 | name 3,2.9 20 | name 3,-0.9 25% | seg 6,1.75 6,2.25 | seg 6,-0.25 6,0.25 | name 6,2.9 40 | name 6,-0.9 50% | seg 9,1.75 9,2.25 | seg 9,-0.25 9,0.25 | name 9,2.9 60 | name 9,-0.9 75% | seg 12,1.75 12,2.25 | seg 12,-0.25 12,0.25 | name 12,2.9 80 | name 12,-0.9 100%]]",
         "c": "Split the price into quarters. Each tick is $25\\%$, or $20$ dollars."
        },
        {
         "w": "$0.25 \\times 80 = 20$ dollars",
         "r": "Discount.",
         "m": "M1"
        },
        {
         "w": "$60$ dollars",
         "r": "Price less discount.",
         "m": "A1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$25\\%$ of $80$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "k": "Three quarters of eighty is sixty."
        }
       ],
       "ans": "$60$ dollars"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Tax of $8\\%$ is added to the sale price. What is paid?",
       "sol": [
        {
         "p": "Find the tax on the sale price and add it."
        },
        {
         "w": "$0.08 \\times 60 = 4.80$ dollars",
         "r": "Tax.",
         "m": "M1"
        },
        {
         "w": "$64.80$ dollars",
         "r": "Price plus tax.",
         "m": "A1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$8\\%$ of $60$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "k": "One hundred and eight percent of sixty is the same."
        }
       ],
       "ans": "$64.80$ dollars"
      }
     ],
     "marks": 4
    },
    {
     "id": "d5-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Shooting",
     "stem": "A player scores $21$ of $28$ shots.",
     "hint": "estimate",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What percent is that?",
       "sol": [
        {
         "p": "Divide the scored shots by all shots."
        },
        {
         "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 3,0 3,1.1 0,1.1 | part 3,0 6,0 6,1.1 3,1.1 | part 6,0 9,0 9,1.1 6,1.1 | plain 9,0 12,0 12,1.1 9,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 9,-0.25 9,1.35 | name 9,1.85 ? | name 9,-0.8 21 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 28]]",
         "c": "The whole bar is all $28$ shots."
        },
        {
         "w": "$21 \\div 28 = 0.75$",
         "r": "Part over whole.",
         "m": "M1"
        },
        {
         "w": "$75\\%$",
         "r": "As a percent.",
         "m": "A1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$a = 21$, $w = 28$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "k": "Twenty one and twenty eight share a factor of seven."
        }
       ],
       "ans": "$75\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "At that rate, how many would they score from $60$ shots?",
       "sol": [
        {
         "p": "Take seventy five percent of sixty."
        },
        {
         "w": "$0.75 \\times 60$",
         "r": "Percent of the new total.",
         "m": "M1"
        },
        {
         "w": "$45$ shots",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$75\\%$ of $60$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "k": "Three quarters of sixty is forty five."
        }
       ],
       "ans": "$45$"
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
   "title": "Converting measures",
   "skills": "Converting units of measure",
   "topic": "Ratios and rates",
   "uses": [
    5
   ],
   "goal": "Multiply by a factor that equals one to change the unit.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d5-p6-m1",
     "type": "mcq",
     "kind": "Kilometers",
     "stem": "What is $3.5$ km in meters? Use $1$ km $= 1000$ m.",
     "opts": [
      {
       "t": "$35\\,000$ m",
       "fb": "Multiply by one thousand once.",
       "ok": false,
       "y": "Used ten thousand."
      },
      {
       "t": "$0.0035$ m",
       "fb": "A smaller unit gives a bigger number.",
       "ok": false,
       "y": "Divided."
      },
      {
       "t": "$3500$ m",
       "fb": "$3.5 \\times 1000$.",
       "ok": true
      },
      {
       "t": "$350$ m",
       "fb": "Check the zeros.",
       "ok": false,
       "y": "Used one hundred."
      }
     ],
     "sol": [
      {
       "p": "Multiply by meters per kilometer."
      },
      {
       "w": "$3.5 \\times 1000 = 3500$",
       "r": "Smaller unit, bigger number.",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$\\dfrac{1000 \\text{ m}}{1 \\text{ km}}$"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "k": "Three km are three thousand meters and half a km adds five hundred."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p6-m2",
     "type": "mcq",
     "kind": "Minutes to hours",
     "stem": "What is $90$ minutes in hours?",
     "opts": [
      {
       "t": "$1.3$ h",
       "fb": "An hour has sixty minutes.",
       "ok": false,
       "y": "Read one hour and thirty as $1.3$."
      },
      {
       "t": "$0.9$ h",
       "fb": "Divide by sixty.",
       "ok": false,
       "y": "Divided by one hundred."
      },
      {
       "t": "$5400$ h",
       "fb": "Divide to get a larger unit.",
       "ok": false,
       "y": "Multiplied."
      },
      {
       "t": "$1.5$ h",
       "fb": "$90 \\div 60$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Divide by minutes per hour."
      },
      {
       "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 8,-0.18 8,0.18 | seg 8,1.02 8,1.38 | name 8,1.9 60 | name 8,-0.7 1 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 90 | name 12,-0.7 ? | name -1.69,1.2 minutes | name -1.69,0 hours]]",
       "c": ""
      },
      {
       "w": "$90 \\div 60 = 1.5$",
       "r": "Bigger unit, smaller number.",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$\\dfrac{1 \\text{ h}}{60 \\text{ min}}$"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "k": "One hour and a half hour make ninety minutes."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p6-m3",
     "type": "mcq",
     "kind": "Which factor",
     "stem": "Which fraction changes inches to feet?",
     "opts": [
      {
       "t": "$\\dfrac{1 \\text{ in}}{12 \\text{ ft}}$",
       "fb": "Twelve inches make one foot.",
       "ok": false,
       "y": "Swapped the numbers."
      },
      {
       "t": "$\\dfrac{12 \\text{ ft}}{1 \\text{ in}}$",
       "fb": "One foot is twelve inches.",
       "ok": false,
       "y": "Reversed both."
      },
      {
       "t": "$\\dfrac{1 \\text{ ft}}{12 \\text{ in}}$",
       "fb": "Inches cancel and feet stay.",
       "ok": true
      },
      {
       "t": "$\\dfrac{12 \\text{ in}}{1 \\text{ ft}}$",
       "fb": "Inches must be on the bottom.",
       "ok": false,
       "y": "Turned it upside down."
      }
     ],
     "sol": [
      {
       "p": "Put the unit to remove on the bottom."
      },
      {
       "w": "Inches go on the bottom so that they cancel",
       "r": "Units divide out.",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "the factor equals $1$"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "k": "Twenty four inches times it gives two feet."
      }
     ],
     "marks": 1
    },
    {
     "id": "d5-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two conversions",
     "stem": "Convert each measure.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$7$ ft to inches ($1$ ft $= 12$ in)",
       "sol": [
        {
         "p": "Multiply by inches per foot."
        },
        {
         "w": "$7 \\times 12$",
         "r": "Each foot has twelve.",
         "m": "M1"
        },
        {
         "w": "$84$ in",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$\\dfrac{12 \\text{ in}}{1 \\text{ ft}}$"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "k": "Seven dozens are eighty four."
        }
       ],
       "ans": "$84$ in"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$4500$ g to kg ($1$ kg $= 1000$ g)",
       "sol": [
        {
         "p": "Divide by grams per kilogram."
        },
        {
         "w": "$4500 \\div 1000$",
         "r": "Bigger unit.",
         "m": "M1"
        },
        {
         "w": "$4.5$ kg",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$\\dfrac{1 \\text{ kg}}{1000 \\text{ g}}$"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "k": "Four and a half thousand grams is four and a half kilograms."
        }
       ],
       "ans": "$4.5$ kg"
      }
     ],
     "marks": 4
    },
    {
     "id": "d5-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A screen",
     "stem": "Use $1$ in $= 2.54$ cm.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A screen is $15$ in wide. How wide is it in centimeters?",
       "sol": [
        {
         "p": "Multiply inches by centimeters per inch."
        },
        {
         "w": "$15 \\times 2.54$",
         "r": "Set up.",
         "m": "M1"
        },
        {
         "w": "$38.1$ cm",
         "r": "Multiply.",
         "m": "A1",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$\\dfrac{2.54 \\text{ cm}}{1 \\text{ in}}$"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "k": "Fifteen two and a halves are near thirty eight."
        }
       ],
       "ans": "$38.1$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A table is $254$ cm long. How long is it in inches?",
       "sol": [
        {
         "p": "Divide by the same factor."
        },
        {
         "w": "$254 \\div 2.54$",
         "r": "Undo the multiplication.",
         "m": "M1"
        },
        {
         "w": "$100$ in",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$\\dfrac{1 \\text{ in}}{2.54 \\text{ cm}}$"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "k": "One hundred inches times $2.54$ gives the length."
        }
       ],
       "ans": "$100$ in"
      }
     ],
     "marks": 4
    },
    {
     "id": "d5-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A cyclist",
     "stem": "A cyclist rides at $18$ km per hour.",
     "hint": "units",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "What is that in meters per minute?",
       "sol": [
        {
         "p": "Change kilometers to meters and hours to minutes."
        },
        {
         "w": "$18 \\times 1000 = 18\\,000$ m per hour",
         "r": "Change the distance unit.",
         "m": "M1"
        },
        {
         "w": "$18\\,000 \\div 60$",
         "r": "Share over sixty minutes.",
         "m": "M1"
        },
        {
         "w": "$300$ m per minute",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$\\dfrac{1000 \\text{ m}}{1 \\text{ km}} \\times \\dfrac{1 \\text{ h}}{60 \\text{ min}}$"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "k": "Three hundred meters for sixty minutes is eighteen kilometers."
        }
       ],
       "ans": "$300$ m/min"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How long would $4.5$ km take?",
       "sol": [
        {
         "p": "Divide the distance by the speed."
        },
        {
         "w": "$4500 \\div 300$",
         "r": "Distance in meters.",
         "m": "M1"
        },
        {
         "w": "$15$ minutes",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "$300$ meters each minute"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "k": "A quarter hour at eighteen per hour covers four and a half."
        }
       ],
       "ans": "$15$ min"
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
   "id": "d5-a-s-m1",
   "type": "mcq",
   "kind": "Simplest ratio",
   "stem": "A shelter has $9$ dogs and $6$ cats. What is the ratio of dogs to cats in simplest form?",
   "opts": [
    {
     "t": "$6 : 9$",
     "fb": "The order and size must match.",
     "ok": false,
     "y": "Swapped without simplifying."
    },
    {
     "t": "$9 : 15$",
     "fb": "That compares dogs with all.",
     "ok": false,
     "y": "Used the total."
    },
    {
     "t": "$3 : 2$",
     "fb": "Divide both by three.",
     "ok": true
    },
    {
     "t": "$2 : 3$",
     "fb": "Dogs are named first.",
     "ok": false,
     "y": "Reversed."
    }
   ],
   "sol": [
    {
     "p": "Divide both by the common factor."
    },
    {
     "w": "$9 : 6 = 3 : 2$",
     "r": "Divide by three.",
     "rules": [
      [
       "Equivalent ratios",
       "multiply or divide both parts by the same nonzero number",
       "divide by $3$"
      ]
     ],
     "y": "Scaling both amounts together keeps the comparison the same."
    },
    {
     "k": "Three groups of three dogs and three groups of two cats."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d5-a-s-m2",
   "type": "mcq",
   "kind": "Wage",
   "stem": "A worker earns $84$ dollars in $7$ hours. What is the pay per hour?",
   "opts": [
    {
     "t": "$14$ dollars",
     "fb": "Divide by seven hours.",
     "ok": false,
     "y": "Divided by six."
    },
    {
     "t": "$588$ dollars",
     "fb": "Divide, do not multiply.",
     "ok": false,
     "y": "Multiplied."
    },
    {
     "t": "$77$ dollars",
     "fb": "A rate is a quotient.",
     "ok": false,
     "y": "Subtracted."
    },
    {
     "t": "$12$ dollars",
     "fb": "$84 \\div 7$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Divide pay by hours."
    },
    {
     "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 1.714,-0.18 1.714,0.18 | seg 1.714,1.02 1.714,1.38 | name 1.714,1.9 ? | name 1.714,-0.7 1 | seg 3.429,-0.18 3.429,0.18 | seg 3.429,1.02 3.429,1.38 | name 3.429,-0.7 2 | seg 5.143,-0.18 5.143,0.18 | seg 5.143,1.02 5.143,1.38 | name 5.143,-0.7 3 | seg 6.857,-0.18 6.857,0.18 | seg 6.857,1.02 6.857,1.38 | name 6.857,-0.7 4 | seg 8.571,-0.18 8.571,0.18 | seg 8.571,1.02 8.571,1.38 | name 8.571,-0.7 5 | seg 10.286,-0.18 10.286,0.18 | seg 10.286,1.02 10.286,1.38 | name 10.286,-0.7 6 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 84 | name 12,-0.7 7 | name -1.69,1.2 dollars | name -1.69,0 hours]]",
     "c": "Split the pay into $7$ equal parts."
    },
    {
     "w": "$84 \\div 7 = 12$",
     "r": "Pay for one hour.",
     "rules": [
      [
       "Unit rate",
       "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
       "dollars per hour"
      ]
     ],
     "y": "Sharing the amount equally over all the units leaves the amount for one unit."
    },
    {
     "k": "Seven hours at twelve gives eighty four."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d5-a-s-m3",
   "type": "mcq",
   "kind": "Better buy",
   "stem": "Which is the better buy: $2$ L of juice for $3$ dollars, or $5$ L for $7$ dollars?",
   "opts": [
    {
     "t": "They cost the same",
     "fb": "The unit prices differ.",
     "ok": false,
     "y": "Guessed."
    },
    {
     "t": "It cannot be told",
     "fb": "Divide each price by its liters.",
     "ok": false,
     "y": "Did not compare."
    },
    {
     "t": "The $5$ L carton",
     "fb": "$1.40$ dollars per liter is less than $1.50$.",
     "ok": true
    },
    {
     "t": "The $2$ L carton",
     "fb": "A lower total is not a lower price per liter.",
     "ok": false,
     "y": "Compared totals."
    }
   ],
   "sol": [
    {
     "p": "Find the price per liter for each."
    },
    {
     "w": "$3 \\div 2 = 1.50$ and $7 \\div 5 = 1.40$",
     "r": "Lower is better.",
     "rules": [
      [
       "Unit rate",
       "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
       "dollars per liter"
      ]
     ],
     "y": "Sharing the amount equally over all the units leaves the amount for one unit."
    },
    {
     "k": "Ten liters cost fifteen or fourteen dollars."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d5-a-s-m4",
   "type": "mcq",
   "kind": "Percent",
   "stem": "What is $\\dfrac{9}{25}$ as a percent?",
   "opts": [
    {
     "t": "$45\\%$",
     "fb": "Multiply by four, not five.",
     "ok": false,
     "y": "Wrong factor."
    },
    {
     "t": "$36\\%$",
     "fb": "Multiply top and bottom by four.",
     "ok": true
    },
    {
     "t": "$9\\%$",
     "fb": "Make the bottom one hundred.",
     "ok": false,
     "y": "Used the top only."
    },
    {
     "t": "$34\\%$",
     "fb": "Scale by four.",
     "ok": false,
     "y": "Added."
    }
   ],
   "sol": [
    {
     "p": "Scale to hundredths."
    },
    {
     "w": "$\\dfrac{36}{100} = 36\\%$",
     "r": "Factor four.",
     "rules": [
      [
       "Equivalent fractions",
       "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
       "factor $4$"
      ]
     ],
     "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
    },
    {
     "k": "A fifth is twenty percent, and nine twenty fifths is a bit under two fifths."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d5-a-s-m5",
   "type": "mcq",
   "kind": "Part",
   "stem": "What is $40\\%$ of $65$?",
   "opts": [
    {
     "t": "$2600$",
     "fb": "Use the decimal.",
     "ok": false,
     "y": "Did not divide by one hundred."
    },
    {
     "t": "$26$",
     "fb": "$0.4 \\times 65$.",
     "ok": true
    },
    {
     "t": "$25$",
     "fb": "Forty percent is not subtracted.",
     "ok": false,
     "y": "Subtracted."
    },
    {
     "t": "$162.5$",
     "fb": "Of means multiply.",
     "ok": false,
     "y": "Divided."
    }
   ],
   "sol": [
    {
     "p": "Multiply by the decimal."
    },
    {
     "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 1.2,0 1.2,1.1 0,1.1 | part 1.2,0 2.4,0 2.4,1.1 1.2,1.1 | part 2.4,0 3.6,0 3.6,1.1 2.4,1.1 | part 3.6,0 4.8,0 4.8,1.1 3.6,1.1 | plain 4.8,0 6,0 6,1.1 4.8,1.1 | plain 6,0 7.2,0 7.2,1.1 6,1.1 | plain 7.2,0 8.4,0 8.4,1.1 7.2,1.1 | plain 8.4,0 9.6,0 9.6,1.1 8.4,1.1 | plain 9.6,0 10.8,0 10.8,1.1 9.6,1.1 | plain 10.8,0 12,0 12,1.1 10.8,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 4.8,-0.25 4.8,1.35 | name 4.8,1.85 40% | name 4.8,-0.8 ? | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 65]]",
     "c": ""
    },
    {
     "w": "$0.4 \\times 65 = 26$",
     "r": "Percent of a number.",
     "rules": [
      [
       "Percent equation",
       "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
       "$40\\%$ of $65$"
      ]
     ],
     "y": "Taking $p\\%$ of a number means taking that fraction of it."
    },
    {
     "k": "Ten percent is six and a half, four of them make twenty six."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d5-a-s-m6",
   "type": "mcq",
   "kind": "Minutes",
   "stem": "How many minutes are in $2.5$ hours?",
   "opts": [
    {
     "t": "$125$",
     "fb": "Half an hour is thirty.",
     "ok": false,
     "y": "Added five to one twenty."
    },
    {
     "t": "$150$",
     "fb": "$2.5 \\times 60$.",
     "ok": true
    },
    {
     "t": "$250$",
     "fb": "An hour is sixty minutes.",
     "ok": false,
     "y": "Used one hundred."
    },
    {
     "t": "$62.5$",
     "fb": "Multiply, do not add.",
     "ok": false,
     "y": "Added sixty."
    }
   ],
   "sol": [
    {
     "p": "Multiply by minutes per hour."
    },
    {
     "w": "$2.5 \\times 60 = 150$",
     "r": "Smaller unit.",
     "rules": [
      [
       "Conversion factor",
       "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
       "$\\dfrac{60 \\text{ min}}{1 \\text{ h}}$"
      ]
     ],
     "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
    },
    {
     "k": "Two hours and a half make one hundred and twenty plus thirty."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "d5-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Fruit salad",
   "stem": "Apples and grapes are in the ratio $3 : 8$.\n\n[[geo auto | poly 0,-0 1.5,-0 1.5,1.4 0,1.4 | poly 1.5,-0 3,-0 3,1.4 1.5,1.4 | poly 3,-0 4.5,-0 4.5,1.4 3,1.4 | name -2.2,0.7 apples | poly 0,-2.2 1.5,-2.2 1.5,-0.8 0,-0.8 | poly 1.5,-2.2 3,-2.2 3,-0.8 1.5,-0.8 | poly 3,-2.2 4.5,-2.2 4.5,-0.8 3,-0.8 | poly 4.5,-2.2 6,-2.2 6,-0.8 4.5,-0.8 | poly 6,-2.2 7.5,-2.2 7.5,-0.8 6,-0.8 | poly 7.5,-2.2 9,-2.2 9,-0.8 7.5,-0.8 | poly 9,-2.2 10.5,-2.2 10.5,-0.8 9,-0.8 | poly 10.5,-2.2 12,-2.2 12,-0.8 10.5,-0.8 | name -2.2,-1.5 grapes]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "With $24$ grapes, how many apples are there?",
     "sol": [
      {
       "p": "Find the value of one box."
      },
      {
       "w": "$24 \\div 8 = 3$ per box",
       "r": "Grapes fill eight boxes.",
       "m": "M1"
      },
      {
       "w": "$9$ apples",
       "r": "Three boxes of three.",
       "m": "A1",
       "rules": [
        [
         "Equivalent ratios",
         "multiply or divide both parts by the same nonzero number",
         "each box is $3$"
        ]
       ],
       "y": "Scaling both amounts together keeps the comparison the same."
      },
      {
       "k": "Nine to twenty four reduces to three to eight."
      }
     ],
     "ans": "$9$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How many pieces of fruit are there?",
     "sol": [
      {
       "p": "Add the two amounts."
      },
      {
       "w": "$33$",
       "r": "$9 + 24 = 33$.",
       "m": "A1",
       "rules": [
        [
         "Ratio",
         "$a : b$ compares two amounts in the order they are named",
         "the total of the parts"
        ]
       ],
       "y": "For every $a$ of the first there are $b$ of the second."
      },
      {
       "k": "Eleven boxes of three."
      }
     ],
     "ans": "$33$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d5-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A bottling line",
   "stem": "A machine fills $360$ bottles in $8$ minutes.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is its rate per minute?",
     "sol": [
      {
       "p": "Divide bottles by minutes."
      },
      {
       "w": "$360 \\div 8$",
       "r": "Bottles each minute.",
       "m": "M1"
      },
      {
       "w": "$45$ bottles per minute",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "bottles per minute"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "Forty five for eight minutes rebuild three hundred and sixty."
      }
     ],
     "ans": "$45$ per min"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How long for $900$ bottles?",
     "sol": [
      {
       "p": "Divide by the rate."
      },
      {
       "w": "$900 \\div 45$",
       "r": "Bottles over rate.",
       "m": "M1"
      },
      {
       "w": "$20$ minutes",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "the same rate"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "Twenty minutes at forty five make nine hundred."
      }
     ],
     "ans": "$20$ min"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d5-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Paint pairs",
   "stem": "Red and yellow paint are mixed in the ratio $3 : 4$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write three pairs of (red, yellow) amounts.",
     "sol": [
      {
       "p": "Multiply both parts by one, two and three."
      },
      {
       "w": "$(3, 4)$",
       "r": "The ratio itself.",
       "m": "M1"
      },
      {
       "w": "$(6, 8)$ and $(9, 12)$",
       "r": "Scale both parts by two and three.",
       "m": "A1",
       "rules": [
        [
         "Equivalent ratios",
         "multiply or divide both parts by the same nonzero number",
         "factors $1, 2, 3$"
        ]
       ],
       "y": "Scaling both amounts together keeps the comparison the same."
      },
      {
       "k": "Each pair reduces to three to four."
      }
     ],
     "ans": "$(3,4), (6,8), (9,12)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Describe their graph.",
     "sol": [
      {
       "p": "Plot the pairs and look at the pattern."
      },
      {
       "f": "[[plot -0.5 11 -1 14 | grid | seg 0,0 10.5,14 cc | dots 3,4 6,8 9,12 | xl Red | yl Yellow]]",
       "c": "Plot red across and yellow up."
      },
      {
       "w": "The points lie on a straight line",
       "r": "Equal steps across give equal steps up.",
       "m": "M1"
      },
      {
       "w": "It passes through $(0, 0)$",
       "r": "No red means no yellow.",
       "m": "A1",
       "rules": [
        [
         "Equivalent ratios",
         "multiply or divide both parts by the same nonzero number",
         "same factor each step"
        ]
       ],
       "y": "Scaling both amounts together keeps the comparison the same."
      },
      {
       "k": "Each step goes three across and four up."
      }
     ],
     "ans": "A straight line through the origin"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d5-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A test score",
   "stem": "Jo scored $34$ out of $40$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What percent did Jo score?",
     "sol": [
      {
       "p": "Divide the score by the total."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 10.2,0 10.2,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 10.2,-0.25 10.2,1.35 | name 10.2,1.85 ? | name 10.2,-0.8 34 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 40]]",
       "c": "The whole bar is $40$ marks and $34$ of it is shaded."
      },
      {
       "w": "$34 \\div 40 = 0.85$",
       "r": "Part over whole.",
       "m": "M1"
      },
      {
       "w": "$85\\%$",
       "r": "As a percent.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$a = 34$, $w = 40$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "Each mark of forty is two and a half percent."
      }
     ],
     "ans": "$85\\%$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Write that percent as a decimal.",
     "sol": [
      {
       "p": "Divide by one hundred."
      },
      {
       "w": "$0.85$",
       "r": "$85 \\div 100 = 0.85$.",
       "m": "A1",
       "rules": [
        [
         "Percent as a decimal",
         "$p\\% = \\dfrac{p}{100}$",
         "$85\\%$"
        ]
       ],
       "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
      },
      {
       "k": "Eighty five hundredths."
      }
     ],
     "ans": "$0.85$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d5-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A meal",
   "stem": "A meal costs $45$ dollars and the tip is $16\\%$.",
   "hint": "estimate",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is the tip?",
     "sol": [
      {
       "p": "Take sixteen percent of the price."
      },
      {
       "w": "$0.16 \\times 45$",
       "r": "Percent as a decimal.",
       "m": "M1"
      },
      {
       "w": "$7.20$ dollars",
       "r": "Multiply.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$16\\%$ of $45$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "Ten percent is $4.50$ and six percent is $2.70$."
      }
     ],
     "ans": "$7.20$ dollars"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What is the total bill?",
     "sol": [
      {
       "p": "Add the tip to the price."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 10.345,0 10.345,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 10.345,-0.25 10.345,1.35 | name 10.345,1.85 100% | name 10.345,-0.8 45 | seg 12,-0.25 12,1.35 | name 12,1.85 116% | name 12,-0.8 ?]]",
       "c": "The tip is added on to the end of the bar."
      },
      {
       "w": "$52.20$ dollars",
       "r": "$45 + 7.20 = 52.20$.",
       "m": "A1",
       "rules": [
        [
         "Adding decimals",
         "line up the decimal points, then add or subtract column by column",
         "$45.00 + 7.20$"
        ]
       ],
       "y": "Digits with the same place value must be combined together."
      },
      {
       "k": "The bill is one hundred and sixteen percent of the meal."
      }
     ],
     "ans": "$52.20$ dollars"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d5-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Rope",
   "stem": "A rope is $3.2$ m long. Use $1$ m $= 100$ cm.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is its length in centimeters?",
     "sol": [
      {
       "p": "Multiply by one hundred."
      },
      {
       "w": "$3.2 \\times 100$",
       "r": "Smaller unit.",
       "m": "M1"
      },
      {
       "w": "$320$ cm",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$\\dfrac{100 \\text{ cm}}{1 \\text{ m}}$"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "k": "Three meters are three hundred and the fifth adds twenty."
      }
     ],
     "ans": "$320$ cm"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How many pieces of $40$ cm can be cut?",
     "sol": [
      {
       "p": "Divide the length."
      },
      {
       "w": "$8$ pieces",
       "r": "$320 \\div 40 = 8$.",
       "m": "A1",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "$40$ cm per piece"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "Eight forties make three hundred and twenty."
      }
     ],
     "ans": "$8$"
    }
   ],
   "marks": 3,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "d5-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Pancakes",
   "stem": "A recipe uses $150$ g of flour for $6$ pancakes.",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How much flour is used for one pancake?",
     "sol": [
      {
       "p": "Divide the flour by the pancakes."
      },
      {
       "w": "$150 \\div 6$",
       "r": "Flour per pancake.",
       "m": "M1"
      },
      {
       "w": "$25$ g",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "grams per pancake"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "Six pancakes at twenty five grams use it all."
      }
     ],
     "ans": "$25$ g"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How much flour is needed for $20$ pancakes, and how many pancakes from $1$ kg?",
     "sol": [
      {
       "p": "Scale the unit rate, then divide the kilogram by it."
      },
      {
       "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 1.8,-0.18 1.8,0.18 | seg 1.8,1.02 1.8,1.38 | name 1.8,1.9 150 | name 1.8,-0.7 6 | seg 6,-0.18 6,0.18 | seg 6,1.02 6,1.38 | name 6,1.9 ? | name 6,-0.7 20 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 1000 | name 12,-0.7 ? | name -2.03,1.2 flour (g) | name -2.03,0 pancakes]]",
       "c": "Flour and pancakes grow at the same rate, $25$ g for each pancake."
      },
      {
       "w": "$20 \\times 25 = 500$ g",
       "r": "Flour for twenty.",
       "m": "M1"
      },
      {
       "w": "$1000 \\div 25 = 40$",
       "r": "Divide the kilogram by the rate.",
       "m": "M1"
      },
      {
       "w": "$500$ g and $40$ pancakes",
       "r": "State both.",
       "m": "A1",
       "rules": [
        [
         "Equivalent ratios",
         "multiply or divide both parts by the same nonzero number",
         "$6 : 150 = 20 : 500$"
        ]
       ],
       "y": "Scaling both amounts together keeps the comparison the same."
      },
      {
       "k": "Forty is twice twenty, so twice the flour."
      }
     ],
     "ans": "$500$ g; $40$"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "d5-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "A class",
   "stem": "A class has $30$ students and $60\\%$ of them are girls.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many are girls?",
     "sol": [
      {
       "p": "Take sixty percent of thirty."
      },
      {
       "w": "$0.6 \\times 30$",
       "r": "Decimal times total.",
       "m": "M1"
      },
      {
       "w": "$18$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$60\\%$ of $30$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "Ten percent is three, six of them make eighteen."
      }
     ],
     "ans": "$18$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "One third of the girls play tennis. What percent of the class is that?",
     "sol": [
      {
       "p": "Count them, then compare with the whole class."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 2.4,0 2.4,1.1 0,1.1 | plain 2.4,0 4.8,0 4.8,1.1 2.4,1.1 | plain 4.8,0 7.2,0 7.2,1.1 4.8,1.1 | plain 7.2,0 9.6,0 9.6,1.1 7.2,1.1 | plain 9.6,0 12,0 12,1.1 9.6,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 2.4,-0.25 2.4,1.35 | name 2.4,1.85 ? | name 2.4,-0.8 6 | seg 7.2,-0.25 7.2,1.35 | name 7.2,1.85 60% | name 7.2,-0.8 18 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 30]]",
       "c": "The girls fill $3$ of the $5$ parts. The girls who play tennis fill $1$."
      },
      {
       "w": "$18 \\div 3 = 6$",
       "r": "Girls playing tennis.",
       "m": "M1"
      },
      {
       "w": "$6 \\div 30 = 0.2$",
       "r": "Part of the whole class.",
       "m": "M1"
      },
      {
       "w": "$20\\%$",
       "r": "Write as a percent.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$a = 6$, $w = 30$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "One third of sixty percent is twenty percent."
      }
     ],
     "ans": "$20\\%$"
    }
   ],
   "marks": 5,
   "pages": [
    4,
    5
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "d5-b-s-m1",
   "type": "mcq",
   "kind": "Same ratio",
   "stem": "Which ratio is equivalent to $15 : 25$?",
   "opts": [
    {
     "t": "$3 : 5$",
     "fb": "Divide both by five.",
     "ok": true
    },
    {
     "t": "$5 : 15$",
     "fb": "Divide both by one number.",
     "ok": false,
     "y": "Divided unevenly."
    },
    {
     "t": "$1 : 10$",
     "fb": "Subtracting changes a ratio.",
     "ok": false,
     "y": "Subtracted."
    },
    {
     "t": "$5 : 3$",
     "fb": "The order matters.",
     "ok": false,
     "y": "Reversed."
    }
   ],
   "sol": [
    {
     "p": "Divide both parts by five."
    },
    {
     "w": "$15 : 25 = 3 : 5$",
     "r": "Common factor five.",
     "rules": [
      [
       "Equivalent ratios",
       "multiply or divide both parts by the same nonzero number",
       "divide by $5$"
      ]
     ],
     "y": "Scaling both amounts together keeps the comparison the same."
    },
    {
     "k": "Three fifths times twenty five is fifteen."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d5-b-s-m2",
   "type": "mcq",
   "kind": "Price each",
   "stem": "Five pens cost $6.25$ dollars. What does one pen cost?",
   "opts": [
    {
     "t": "$0.80$ dollars",
     "fb": "Cost divided by pens.",
     "ok": false,
     "y": "Divided pens by cost."
    },
    {
     "t": "$1.25$ dollars",
     "fb": "$6.25 \\div 5$.",
     "ok": true
    },
    {
     "t": "$1.20$ dollars",
     "fb": "Divide carefully.",
     "ok": false,
     "y": "Rounded."
    },
    {
     "t": "$31.25$ dollars",
     "fb": "Divide.",
     "ok": false,
     "y": "Multiplied."
    }
   ],
   "sol": [
    {
     "p": "Divide the cost by the number."
    },
    {
     "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 2.4,-0.18 2.4,0.18 | seg 2.4,1.02 2.4,1.38 | name 2.4,1.9 ? | name 2.4,-0.7 1 | seg 4.8,-0.18 4.8,0.18 | seg 4.8,1.02 4.8,1.38 | name 4.8,-0.7 2 | seg 7.2,-0.18 7.2,0.18 | seg 7.2,1.02 7.2,1.38 | name 7.2,-0.7 3 | seg 9.6,-0.18 9.6,0.18 | seg 9.6,1.02 9.6,1.38 | name 9.6,-0.7 4 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 6.25 | name 12,-0.7 5 | name -1.69,1.2 dollars | name -1.69,0 pens]]",
     "c": "Split the price into $5$ equal parts."
    },
    {
     "w": "$6.25 \\div 5 = 1.25$",
     "r": "Price of one.",
     "rules": [
      [
       "Unit rate",
       "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
       "dollars per pen"
      ]
     ],
     "y": "Sharing the amount equally over all the units leaves the amount for one unit."
    },
    {
     "k": "Five pens at a dollar and a quarter cost the total."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d5-b-s-m3",
   "type": "mcq",
   "kind": "Graph points",
   "stem": "Which point lies with $(1, 5)$ and $(2, 10)$ on one ratio graph?",
   "opts": [
    {
     "t": "$(5, 1)$",
     "fb": "The order matters.",
     "ok": false,
     "y": "Swapped."
    },
    {
     "t": "$(4, 15)$",
     "fb": "Multiply by five.",
     "ok": false,
     "y": "Added fives."
    },
    {
     "t": "$(4, 20)$",
     "fb": "The second number is five times the first.",
     "ok": true
    },
    {
     "t": "$(3, 20)$",
     "fb": "Check each factor.",
     "ok": false,
     "y": "Matched the second value only."
    }
   ],
   "sol": [
    {
     "p": "Multiply the first number by five."
    },
    {
     "f": "[[plot -0.5 5 -2 25 | grid | step 1 5 | fn 5*x ; 0 4.8 | dots 1,5 2,10]]",
     "c": "The points lie on a line through the origin. It goes up $5$ for each step across."
    },
    {
     "w": "$4 \\times 5 = 20$",
     "r": "The pairs share one factor.",
     "rules": [
      [
       "Equivalent ratios",
       "multiply or divide both parts by the same nonzero number",
       "$y = 5x$"
      ]
     ],
     "y": "Scaling both amounts together keeps the comparison the same."
    },
    {
     "k": "Twenty divided by four is five."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d5-b-s-m4",
   "type": "mcq",
   "kind": "Percent to decimal",
   "stem": "Which decimal equals $7\\%$?",
   "opts": [
    {
     "t": "$0.007$",
     "fb": "Move two places only.",
     "ok": false,
     "y": "Moved three."
    },
    {
     "t": "$7.0$",
     "fb": "Divide by one hundred.",
     "ok": false,
     "y": "Kept the number."
    },
    {
     "t": "$0.07$",
     "fb": "Seven hundredths.",
     "ok": true
    },
    {
     "t": "$0.7$",
     "fb": "That is seventy percent.",
     "ok": false,
     "y": "Moved one place."
    }
   ],
   "sol": [
    {
     "p": "Divide by one hundred."
    },
    {
     "w": "$7 \\div 100 = 0.07$",
     "r": "Two places left.",
     "rules": [
      [
       "Percent as a decimal",
       "$p\\% = \\dfrac{p}{100}$",
       "$7\\%$"
      ]
     ],
     "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
    },
    {
     "k": "Seven of one hundred squares."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d5-b-s-m5",
   "type": "mcq",
   "kind": "Find the whole",
   "stem": "$18$ is $60\\%$ of what number?",
   "hint": "estimate",
   "opts": [
    {
     "t": "$78$",
     "fb": "Percent is not added.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$300$",
     "fb": "Use the decimal.",
     "ok": false,
     "y": "Divided by $0.06$."
    },
    {
     "t": "$30$",
     "fb": "$18 \\div 0.6$.",
     "ok": true
    },
    {
     "t": "$10.8$",
     "fb": "The whole is bigger than the part.",
     "ok": false,
     "y": "Took sixty percent."
    }
   ],
   "sol": [
    {
     "p": "Divide the part by the decimal."
    },
    {
     "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 1.2,0 1.2,1.1 0,1.1 | part 1.2,0 2.4,0 2.4,1.1 1.2,1.1 | part 2.4,0 3.6,0 3.6,1.1 2.4,1.1 | part 3.6,0 4.8,0 4.8,1.1 3.6,1.1 | part 4.8,0 6,0 6,1.1 4.8,1.1 | part 6,0 7.2,0 7.2,1.1 6,1.1 | plain 7.2,0 8.4,0 8.4,1.1 7.2,1.1 | plain 8.4,0 9.6,0 9.6,1.1 8.4,1.1 | plain 9.6,0 10.8,0 10.8,1.1 9.6,1.1 | plain 10.8,0 12,0 12,1.1 10.8,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 7.2,-0.25 7.2,1.35 | name 7.2,1.85 60% | name 7.2,-0.8 18 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 ?]]",
     "c": "Six of the ten parts make $18$. The question asks for all ten."
    },
    {
     "w": "$18 \\div 0.6 = 30$",
     "r": "Undo the percent.",
     "rules": [
      [
       "Percent equation",
       "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
       "$a = 18$, $p = 60$"
      ]
     ],
     "y": "Taking $p\\%$ of a number means taking that fraction of it."
    },
    {
     "k": "Sixty percent of thirty is eighteen."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d5-b-s-m6",
   "type": "mcq",
   "kind": "Grams",
   "stem": "How many grams are in $5.2$ kg?",
   "opts": [
    {
     "t": "$5200$",
     "fb": "$5.2 \\times 1000$.",
     "ok": true
    },
    {
     "t": "$52\\,000$",
     "fb": "Multiply once by a thousand.",
     "ok": false,
     "y": "Used ten thousand."
    },
    {
     "t": "$0.0052$",
     "fb": "A smaller unit gives more.",
     "ok": false,
     "y": "Divided."
    },
    {
     "t": "$520$",
     "fb": "A kilogram has a thousand grams.",
     "ok": false,
     "y": "Used one hundred."
    }
   ],
   "sol": [
    {
     "p": "Multiply by grams per kilogram."
    },
    {
     "w": "$5.2 \\times 1000 = 5200$",
     "r": "Smaller unit.",
     "rules": [
      [
       "Conversion factor",
       "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
       "$\\dfrac{1000 \\text{ g}}{1 \\text{ kg}}$"
      ]
     ],
     "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
    },
    {
     "k": "Five kilograms make five thousand, and two tenths add two hundred."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "d5-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Shelter pets",
   "stem": "Cats and dogs at a shelter are in the ratio $4 : 3$.\n\n[[geo auto | poly 0,-0 1.5,-0 1.5,1.4 0,1.4 | poly 1.5,-0 3,-0 3,1.4 1.5,1.4 | poly 3,-0 4.5,-0 4.5,1.4 3,1.4 | poly 4.5,-0 6,-0 6,1.4 4.5,1.4 | name -2.2,0.7 cats | poly 0,-2.2 1.5,-2.2 1.5,-0.8 0,-0.8 | poly 1.5,-2.2 3,-2.2 3,-0.8 1.5,-0.8 | poly 3,-2.2 4.5,-2.2 4.5,-0.8 3,-0.8 | name -2.2,-1.5 dogs]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "With $21$ dogs, how many cats are there?",
     "sol": [
      {
       "p": "Find the size of one box from the dogs."
      },
      {
       "w": "$21 \\div 3 = 7$ per box",
       "r": "Three boxes of dogs.",
       "m": "M1"
      },
      {
       "w": "$28$ cats",
       "r": "Four boxes.",
       "m": "A1",
       "rules": [
        [
         "Equivalent ratios",
         "multiply or divide both parts by the same nonzero number",
         "each box is $7$"
        ]
       ],
       "y": "Scaling both amounts together keeps the comparison the same."
      },
      {
       "k": "Twenty eight to twenty one reduces to four to three."
      }
     ],
     "ans": "$28$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How many animals are there?",
     "sol": [
      {
       "p": "Add the two groups."
      },
      {
       "w": "$49$",
       "r": "$28 + 21 = 49$.",
       "m": "A1",
       "rules": [
        [
         "Ratio",
         "$a : b$ compares two amounts in the order they are named",
         "total of the parts"
        ]
       ],
       "y": "For every $a$ of the first there are $b$ of the second."
      },
      {
       "k": "Seven boxes of seven."
      }
     ],
     "ans": "$49$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d5-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A train",
   "stem": "A train travels $315$ km in $3.5$ hours.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is its speed?",
     "sol": [
      {
       "p": "Divide distance by time."
      },
      {
       "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 3.429,-0.18 3.429,0.18 | seg 3.429,1.02 3.429,1.38 | name 3.429,1.9 ? | name 3.429,-0.7 1 | seg 6.857,-0.18 6.857,0.18 | seg 6.857,1.02 6.857,1.38 | name 6.857,-0.7 2 | seg 10.286,-0.18 10.286,0.18 | seg 10.286,1.02 10.286,1.38 | name 10.286,-0.7 3 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 315 | name 12,-0.7 3.5 | name -1.35,1.2 km | name -1.35,0 hours]]",
       "c": ""
      },
      {
       "w": "$315 \\div 3.5$",
       "r": "Distance per hour.",
       "m": "M1"
      },
      {
       "w": "$90$ km per hour",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "km per hour"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "Three and a half hours at ninety cover the distance."
      }
     ],
     "ans": "$90$ km/h"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How far in $5$ hours at that speed?",
     "sol": [
      {
       "p": "Multiply speed by time."
      },
      {
       "w": "$90 \\times 5$",
       "r": "Rate times hours.",
       "m": "M1"
      },
      {
       "w": "$450$ km",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Equivalent ratios",
         "multiply or divide both parts by the same nonzero number",
         "five hours"
        ]
       ],
       "y": "Scaling both amounts together keeps the comparison the same."
      },
      {
       "k": "Five nineties make four hundred and fifty."
      }
     ],
     "ans": "$450$ km"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d5-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Trail mix",
   "stem": "Mix A has $4$ cups of nuts to $6$ cups of raisins. Mix B has $5$ to $8$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Which mix has more nuts for its raisins?",
     "sol": [
      {
       "p": "Divide nuts by raisins for each."
      },
      {
       "w": "$4 \\div 6 \\approx 0.667$",
       "r": "Mix A.",
       "m": "M1"
      },
      {
       "w": "$5 \\div 8 = 0.625$",
       "r": "Mix B.",
       "m": "M1"
      },
      {
       "w": "Mix A",
       "r": "The larger quotient.",
       "m": "A1",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "nuts per cup of raisins"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "With $24$ raisins A needs $16$ nuts and B needs $15$."
      }
     ],
     "ans": "Mix A"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How many cups of nuts does A need with $24$ cups of raisins?",
     "sol": [
      {
       "p": "Scale the ratio."
      },
      {
       "w": "$16$ cups",
       "r": "$6 \\times 4 = 24$ and $4 \\times 4 = 16$.",
       "m": "A1",
       "rules": [
        [
         "Equivalent ratios",
         "multiply or divide both parts by the same nonzero number",
         "factor $4$"
        ]
       ],
       "y": "Scaling both amounts together keeps the comparison the same."
      },
      {
       "k": "Sixteen to twenty four reduces to two to three."
      }
     ],
     "ans": "$16$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d5-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Seven eighths",
   "stem": "Work with $\\dfrac78$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write it as a decimal.",
     "sol": [
      {
       "p": "Divide seven by eight."
      },
      {
       "w": "$7 \\div 8$",
       "r": "Fraction as division.",
       "m": "M1"
      },
      {
       "w": "$0.875$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Fraction as a division",
         "$\\dfrac{a}{b} = a \\div b$",
         "$7 \\div 8$"
        ]
       ],
       "y": "Sharing $a$ wholes among $b$ people gives each one $\\dfrac{a}{b}$ of a whole."
      },
      {
       "k": "Eight lots of $0.875$ make seven."
      }
     ],
     "ans": "$0.875$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Write it as a percent.",
     "sol": [
      {
       "p": "Multiply the decimal by one hundred."
      },
      {
       "w": "$87.5\\%$",
       "r": "$0.875 = 87.5\\%$.",
       "m": "A1",
       "rules": [
        [
         "Percent as a decimal",
         "$p\\% = \\dfrac{p}{100}$",
         "$87.5\\%$"
        ]
       ],
       "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
      },
      {
       "k": "One eighth below one hundred percent."
      }
     ],
     "ans": "$87.5\\%$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d5-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A book sale",
   "stem": "A book costs $24$ dollars and is $35\\%$ off.",
   "hint": "estimate",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How much is saved?",
     "sol": [
      {
       "p": "Take thirty five percent of the price."
      },
      {
       "w": "$0.35 \\times 24$",
       "r": "Percent as a decimal.",
       "m": "M1"
      },
      {
       "w": "$8.40$ dollars",
       "r": "Multiply.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$35\\%$ of $24$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "Ten percent is $2.40$ and three and a half of those is $8.40$."
      }
     ],
     "ans": "$8.40$ dollars"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What is the sale price?",
     "sol": [
      {
       "p": "Subtract the saving."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 7.8,0 7.8,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 7.8,-0.25 7.8,1.35 | name 7.8,1.85 65% | name 7.8,-0.8 ? | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 24]]",
       "c": "Taking off $35\\%$ leaves $65\\%$ of the price."
      },
      {
       "w": "$15.60$ dollars",
       "r": "$24 - 8.40 = 15.60$.",
       "m": "A1",
       "rules": [
        [
         "Adding decimals",
         "line up the decimal points, then add or subtract column by column",
         "$24.00 - 8.40$"
        ]
       ],
       "y": "Digits with the same place value must be combined together."
      },
      {
       "k": "It is sixty five percent of the price."
      }
     ],
     "ans": "$15.60$ dollars"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d5-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A can",
   "stem": "A can holds $2$ gallons. Use $1$ gal $= 4$ qt and $1$ qt $= 4$ cups.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many quarts is that?",
     "sol": [
      {
       "p": "Multiply by quarts per gallon."
      },
      {
       "w": "$2 \\times 4$",
       "r": "Each gallon has four.",
       "m": "M1"
      },
      {
       "w": "$8$ qt",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$\\dfrac{4 \\text{ qt}}{1 \\text{ gal}}$"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "k": "Two fours make eight."
      }
     ],
     "ans": "$8$ qt"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How many cups is that?",
     "sol": [
      {
       "p": "Multiply the quarts by four."
      },
      {
       "w": "$32$ cups",
       "r": "$8 \\times 4 = 32$.",
       "m": "A1",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$\\dfrac{4 \\text{ cups}}{1 \\text{ qt}}$"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "k": "Sixteen cups in each gallon."
      }
     ],
     "ans": "$32$"
    }
   ],
   "marks": 3,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "d5-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A road trip",
   "stem": "A car drives $420$ km on $35$ L of fuel.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many kilometers per liter is that?",
     "sol": [
      {
       "p": "Divide the distance by the fuel."
      },
      {
       "w": "$420 \\div 35$",
       "r": "Distance per liter.",
       "m": "M1"
      },
      {
       "w": "$12$ km per liter",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "km per liter"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "Twelve times thirty five is four hundred and twenty."
      }
     ],
     "ans": "$12$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Fuel costs $1.40$ dollars per liter. What does a $600$ km drive cost?",
     "sol": [
      {
       "p": "Find the liters, then the price."
      },
      {
       "w": "$600 \\div 12 = 50$ L",
       "r": "Fuel for the trip.",
       "m": "M1"
      },
      {
       "w": "$50 \\times 1.40$",
       "r": "Cost of the fuel.",
       "m": "M1"
      },
      {
       "w": "$70$ dollars",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "dollars per liter"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "Fifty liters at a dollar forty make seventy."
      }
     ],
     "ans": "$70$ dollars"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "d5-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "A garden",
   "stem": "A garden covers $40$ m². Flowers take $25\\%$ of it.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What area is left for other plants?",
     "sol": [
      {
       "p": "Find the flower area and subtract."
      },
      {
       "w": "$0.25 \\times 40 = 10$ m²",
       "r": "Flowers.",
       "m": "M1"
      },
      {
       "w": "$30$ m²",
       "r": "Take it from the whole.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$25\\%$ of $40$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "Three quarters of forty is thirty."
      }
     ],
     "ans": "$30$ m²"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The rest is split between vegetables and grass in the ratio $2 : 3$. How much is each?",
     "sol": [
      {
       "p": "Share thirty in five equal parts."
      },
      {
       "f": "[[geo auto 270 110 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 6 | part 1.6,0 3.2,0 3.2,1.2 1.6,1.2 | name 2.4,0.6 6 | name -1.95,0.6 vegetables | poly 0,-1.75 1.6,-1.75 1.6,-0.55 0,-0.55 | name 0.8,-1.15 6 | poly 1.6,-1.75 3.2,-1.75 3.2,-0.55 1.6,-0.55 | name 2.4,-1.15 6 | poly 3.2,-1.75 4.8,-1.75 4.8,-0.55 3.2,-0.55 | name 4,-1.15 6 | name -1.95,-1.15 grass]]",
       "c": "The $30$ m² is shared between $5$ equal boxes."
      },
      {
       "w": "$30 \\div 5 = 6$ m² per part",
       "r": "Five parts in all.",
       "m": "M1"
      },
      {
       "w": "Vegetables $2 \\times 6 = 12$",
       "r": "Two parts.",
       "m": "M1"
      },
      {
       "w": "Grass $18$ m² and vegetables $12$ m²",
       "r": "State both.",
       "m": "A1",
       "rules": [
        [
         "Equivalent ratios",
         "multiply or divide both parts by the same nonzero number",
         "each part is $6$"
        ]
       ],
       "y": "Scaling both amounts together keeps the comparison the same."
      },
      {
       "k": "Twelve and eighteen return the thirty square meters."
      }
     ],
     "ans": "$12$ and $18$ m²"
    }
   ],
   "marks": 5,
   "pages": [
    4,
    5
   ],
   "calc": true
  }
 ]
};
