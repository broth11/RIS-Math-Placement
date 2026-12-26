window.UNITS=window.UNITS||{};
window.UNITS.g5={
 "id": "g5",
 "no": 5,
 "title": "Ratios and Proportions",
 "pages": [
  {
   "n": 1,
   "title": "Ratios and rates",
   "skills": "Ratios and unit rates",
   "topic": "Ratios and proportions",
   "uses": [],
   "goal": "Write a ratio in simplest form, find a unit rate and compare rates.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g5-p1-m1",
     "type": "mcq",
     "kind": "Ratio",
     "stem": "A mix uses $18$ cups of flour and $12$ cups of oats. What is the ratio of flour to oats in simplest form?",
     "opts": [
      {
       "t": "$6 : 4$",
       "fb": "This is equal, yet $6$ and $4$ still share a factor of $2$.",
       "ok": false,
       "y": "Stopped before simplest form."
      },
      {
       "t": "$2 : 3$",
       "fb": "The order of the words sets the order of the numbers.",
       "ok": false,
       "y": "Swapped flour and oats."
      },
      {
       "t": "$3 : 2$",
       "fb": "Both numbers divide by $6$.",
       "ok": true
      },
      {
       "t": "$3 : 5$",
       "fb": "The second number is the oats, not the total.",
       "ok": false,
       "y": "Compared flour with the whole mix."
      }
     ],
     "sol": [
      {
       "p": "Keep the order flour then oats, and divide both by their greatest common factor."
      },
      {
       "w": "$18 : 12 = 3 : 2$",
       "r": "Divide both numbers by $6$.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$18$ and $12$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "k": "$3 \\times 12 = 36$ and $2 \\times 18 = 36$ agree."
      }
     ],
     "marks": 1
    },
    {
     "id": "g5-p1-m2",
     "type": "mcq",
     "kind": "Unit rate",
     "stem": "Ira reads $132$ pages in $6$ days. What is the unit rate in pages per day?",
     "opts": [
      {
       "t": "$22$",
       "fb": "$132 \\div 6 = 22$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{1}{22}$",
       "fb": "That is days for each page.",
       "ok": false,
       "y": "Divided the wrong way round."
      },
      {
       "t": "$126$",
       "fb": "A rate comes from dividing.",
       "ok": false,
       "y": "Subtracted the days."
      },
      {
       "t": "$792$",
       "fb": "One day has fewer pages than six days.",
       "ok": false,
       "y": "Multiplied instead of dividing."
      }
     ],
     "sol": [
      {
       "p": "\"Pages per day\" means pages divided by days."
      },
      {
       "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 2,-0.18 2,0.18 | seg 2,1.02 2,1.38 | name 2,1.9 ? | name 2,-0.7 1 | seg 4,-0.18 4,0.18 | seg 4,1.02 4,1.38 | name 4,-0.7 2 | seg 6,-0.18 6,0.18 | seg 6,1.02 6,1.38 | name 6,-0.7 3 | seg 8,-0.18 8,0.18 | seg 8,1.02 8,1.38 | name 8,-0.7 4 | seg 10,-0.18 10,0.18 | seg 10,1.02 10,1.38 | name 10,-0.7 5 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 132 | name 12,-0.7 6 | name -1.35,1.2 pages | name -1.35,0 days]]",
       "c": "Split the pages into $6$ equal parts."
      },
      {
       "w": "$132 \\div 6 = 22$",
       "r": "Share the pages over the days.",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "$132$ pages over $6$ days"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "$22 \\times 6 = 132$ pages."
      }
     ],
     "marks": 1
    },
    {
     "id": "g5-p1-m3",
     "type": "mcq",
     "kind": "Better buy",
     "stem": "Shop A sells $8$ pens for $\\$5.60$ and shop B sells $5$ pens for $\\$3.75$. Which statement is true?",
     "opts": [
      {
       "t": "Both cost the same for each pen",
       "fb": "The two unit prices differ by $5$ cents.",
       "ok": false,
       "y": "Did not divide."
      },
      {
       "t": "Shop B is cheaper for each pen",
       "fb": "Compare the price of one pen, not the price of the pack.",
       "ok": false,
       "y": "Compared the two totals."
      },
      {
       "t": "Shop A is cheaper for each pen",
       "fb": "$\\$0.70$ against $\\$0.75$.",
       "ok": true
      },
      {
       "t": "It cannot be decided because the packs differ",
       "fb": "One pen is a common unit for both.",
       "ok": false,
       "y": "Missed the unit price."
      }
     ],
     "sol": [
      {
       "p": "Find the price of one pen in each shop."
      },
      {
       "w": "$5.60 \\div 8 = 0.70$ and $3.75 \\div 5 = 0.75$",
       "r": "Divide each price by its number of pens.",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "price over number of pens"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "For $40$ pens, A charges $\\$28$ and B charges $\\$30$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g5-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A ratio and a rate",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A box has $45$ blue beads and $27$ red beads. Write the ratio of blue to red as a fraction in simplest form.",
       "sol": [
        {
         "p": "Put blue on top, then remove the common factor."
        },
        {
         "w": "$\\dfrac{45}{27}$",
         "r": "Write blue over red.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac53$",
         "r": "Divide the top and bottom by $9$.",
         "m": "A1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$k = 9$, used backwards"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "k": "$5 \\times 27 = 135$ and $3 \\times 45 = 135$."
        }
       ],
       "ans": "$\\dfrac53$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Omar types $168$ words in $3.5$ minutes. Find the unit rate in words per minute.",
       "sol": [
        {
         "p": "Divide the words by the minutes."
        },
        {
         "w": "$168 \\div 3.5$",
         "r": "Set up the division.",
         "m": "M1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "$168$ words over $3.5$ minutes"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "w": "$48$ words per minute",
         "r": "Carry out the division.",
         "m": "A1"
        },
        {
         "k": "Three and a half minutes at $48$ gives $144 + 24$ words."
        }
       ],
       "ans": "$48$ words per minute"
      }
     ],
     "marks": 4
    },
    {
     "id": "g5-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two printers",
     "stem": "Printer A prints $84$ pages in $4$ minutes. Printer B prints $110$ pages in $5$ minutes.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Which printer is faster? Show both unit rates.",
       "sol": [
        {
         "p": "Compare pages in one minute."
        },
        {
         "w": "$84 \\div 4 = 21$",
         "r": "Find the rate for A.",
         "m": "M1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "pages over minutes"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "w": "$110 \\div 5 = 22$",
         "r": "Find the rate for B.",
         "m": "M1"
        },
        {
         "w": "Printer B, by $1$ page each minute",
         "r": "Compare the two rates.",
         "m": "A1"
        },
        {
         "k": "In $20$ minutes A makes $420$ pages and B makes $440$."
        }
       ],
       "ans": "Printer B"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How long does printer B take to print $330$ pages?",
       "sol": [
        {
         "p": "Ask how many groups of $22$ pages fit into $330$."
        },
        {
         "w": "$330 \\div 22$",
         "r": "Divide the pages by the rate.",
         "m": "M1"
        },
        {
         "w": "$15$ minutes",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "k": "$15 \\times 22 = 330$ pages."
        }
       ],
       "ans": "$15$ minutes"
      }
     ],
     "marks": 5
    },
    {
     "id": "g5-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Fractions in a rate",
     "stem": "Noor runs $\\dfrac34$ of a mile in $\\dfrac18$ of an hour.",
     "hint": "units",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the speed in miles per hour.",
       "sol": [
        {
         "p": "A speed is distance divided by time, even when both are fractions."
        },
        {
         "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 1.5,-0.18 1.5,0.18 | seg 1.5,1.02 1.5,1.38 | name 1.5,1.9 3/4 | name 1.5,-0.7 1/8 | seg 3,-0.18 3,0.18 | seg 3,1.02 3,1.38 | seg 4.5,-0.18 4.5,0.18 | seg 4.5,1.02 4.5,1.38 | seg 6,-0.18 6,0.18 | seg 6,1.02 6,1.38 | seg 7.5,-0.18 7.5,0.18 | seg 7.5,1.02 7.5,1.38 | seg 9,-0.18 9,0.18 | seg 9,1.02 9,1.38 | seg 10.5,-0.18 10.5,0.18 | seg 10.5,1.02 10.5,1.38 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 ? | name 12,-0.7 1 | name -1.35,1.2 miles | name -1.35,0 hours]]",
         "c": "One hour is $8$ lots of $\\frac18$ hour."
        },
        {
         "w": "$\\dfrac34 \\div \\dfrac18$",
         "r": "Divide the distance by the time.",
         "m": "M1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "$\\dfrac34$ mile over $\\dfrac18$ hour"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "w": "$\\dfrac34 \\times 8$",
         "r": "Multiply by the reciprocal.",
         "m": "M1",
         "rules": [
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           "$\\dfrac34$ by $\\dfrac18$"
          ]
         ],
         "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
        },
        {
         "w": "$6$ miles per hour",
         "r": "Reduce the fraction.",
         "m": "A1"
        },
        {
         "k": "Eight stretches of one eighth of an hour give $8 \\times \\dfrac34$ miles."
        }
       ],
       "ans": "$6$ miles per hour"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "At this speed, how many minutes does it take to run $2$ miles?",
       "sol": [
        {
         "p": "Find the time in hours, then change to minutes."
        },
        {
         "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 4,-0.18 4,0.18 | seg 4,1.02 4,1.38 | name 4,1.9 2 | name 4,-0.7 ? | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 6 | name 12,-0.7 60 | name -1.69,1.2 miles | name -1.69,0 minutes]]",
         "c": ""
        },
        {
         "w": "$2 \\div 6 = \\dfrac13$ hour",
         "r": "Divide the distance by the speed.",
         "m": "M1"
        },
        {
         "w": "$20$ minutes",
         "r": "Take one third of $60$ minutes.",
         "m": "A1"
        },
        {
         "k": "In $20$ minutes there are a third of $6$ miles."
        }
       ],
       "ans": "$20$ minutes"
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
   "title": "Proportional relationships",
   "skills": "Recognizing proportional relationships; writing proportions",
   "topic": "Ratios and proportions",
   "uses": [
    1
   ],
   "goal": "Decide whether two quantities are proportional and write a proportion.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g5-p2-m1",
     "type": "mcq",
     "kind": "Table",
     "stem": "Which set of $(x, y)$ pairs is a proportional relationship?",
     "opts": [
      {
       "t": "$(2, 4),\\; (3, 9),\\; (4, 16)$",
       "fb": "The quotients are $2$, $3$ and $4$.",
       "ok": false,
       "y": "Saw a pattern and stopped."
      },
      {
       "t": "$(1, 5),\\; (2, 5),\\; (3, 5)$",
       "fb": "Here $y$ stays fixed while $x$ changes.",
       "ok": false,
       "y": "Took a constant value for a constant rate."
      },
      {
       "t": "$(1, 4),\\; (2, 6),\\; (3, 8)$",
       "fb": "Equal steps are not enough, the quotient must stay fixed.",
       "ok": false,
       "y": "Looked only at the steps."
      },
      {
       "t": "$(2, 7),\\; (4, 14),\\; (6, 21)$",
       "fb": "Every quotient $y \\div x$ is $3.5$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Work out $y \\div x$ for every pair and see whether it stays the same."
      },
      {
       "f": "[[plot -0.5 8 -2 24 | grid | step 1 4 | fn 3.5*x ; 0 6.6 | dots 2,7 4,14 6,21]]",
       "c": "The points lie on a line through the origin."
      },
      {
       "w": "$7 \\div 2 = 14 \\div 4 = 21 \\div 6 = 3.5$",
       "r": "Divide in each pair.",
       "rules": [
        [
         "Proportional relationship",
         "$y = kx$, where $k$ is the constant rate",
         "$k = 3.5$"
        ]
       ],
       "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
      },
      {
       "k": "Doubling $x$ from $2$ to $4$ doubles $y$ from $7$ to $14$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g5-p2-m2",
     "type": "mcq",
     "kind": "Graph",
     "stem": "The graph of a relationship is a straight line. When is the relationship proportional?",
     "opts": [
      {
       "t": "Only when the line rises $1$ for each step of $1$",
       "fb": "Any constant rate is allowed.",
       "ok": false,
       "y": "Thought the rate must be $1$."
      },
      {
       "t": "When the line passes through $(0, 0)$",
       "fb": "Zero of one quantity then goes with zero of the other.",
       "ok": true
      },
      {
       "t": "When the line crosses the $y$-axis above $0$",
       "fb": "There $y$ is not $0$ when $x$ is $0$.",
       "ok": false,
       "y": "Picked a line with a starting amount."
      },
      {
       "t": "Whenever the line goes up",
       "fb": "A line can rise and still miss the origin.",
       "ok": false,
       "y": "Took rising to mean proportional."
      }
     ],
     "sol": [
      {
       "p": "Recall what a proportional graph looks like: straight, and through one special point."
      },
      {
       "f": "[[plot -1 6 -1 9 | noxt | noyt | fn 1.5*x ; 0 5 | fd 0.8*x+3 ; 0 5 | tag 5,7.5 s proportional | tag 1.3,4.6 n not proportional]]",
       "c": "Both lines are straight. Only one of them starts at $(0, 0)$."
      },
      {
       "w": "Straight and through $(0, 0)$",
       "r": "Both conditions are needed.",
       "rules": [
        [
         "Proportional relationship",
         "$y = kx$, where $k$ is the constant rate",
         "the graph of $y = kx$"
        ]
       ],
       "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
      },
      {
       "k": "Putting $x = 0$ into $y = kx$ gives $y = 0$ for every $k$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g5-p2-m3",
     "type": "mcq",
     "kind": "Write it",
     "stem": "Seven tickets cost $\\$31.50$. Which proportion gives the cost $c$ of $12$ tickets?",
     "opts": [
      {
       "t": "$\\dfrac{31.50}{12} = \\dfrac{c}{7}$",
       "fb": "$\\$31.50$ pays for $7$ tickets, not $12$.",
       "ok": false,
       "y": "Paired the price with the wrong number."
      },
      {
       "t": "$\\dfrac{7}{31.50} = \\dfrac{12}{c}$",
       "fb": "Tickets over cost on both sides.",
       "ok": true
      },
      {
       "t": "$\\dfrac{7}{12} = \\dfrac{c}{31.50}$",
       "fb": "More tickets must cost more in the same ratio.",
       "ok": false,
       "y": "Matched the wrong quantities."
      },
      {
       "t": "$\\dfrac{7}{31.50} = \\dfrac{c}{12}$",
       "fb": "The two sides need the same order.",
       "ok": false,
       "y": "Flipped one side."
      }
     ],
     "sol": [
      {
       "p": "Put the same quantity on top on both sides."
      },
      {
       "w": "$\\dfrac{7}{31.50} = \\dfrac{12}{c}$",
       "r": "Write tickets over cost twice.",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "the two rates name the same price"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "k": "It gives $c = 54$, and $\\$54$ for $12$ is $\\$4.50$ each, the same as for $7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g5-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Check a table",
     "stem": "| $x$ ¦ $4$ ¦ $6$ ¦ $10$\n| $y$ ¦ $10$ ¦ $15$ ¦ $25$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is $y$ proportional to $x$? Show how you know.",
       "sol": [
        {
         "p": "Divide each $y$ by its $x$."
        },
        {
         "w": "$\\dfrac{10}{4} = \\dfrac{15}{6} = \\dfrac{25}{10} = 2.5$",
         "r": "Find all three quotients.",
         "m": "M1"
        },
        {
         "w": "Yes, the quotient is always $2.5$",
         "r": "State the conclusion with the reason.",
         "m": "R1",
         "rules": [
          [
           "Proportional relationship",
           "$y = kx$, where $k$ is the constant rate",
           "$k = 2.5$"
          ]
         ],
         "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
        },
        {
         "k": "$x = 10$ is $4 + 6$, and $y = 25$ is $10 + 15$."
        }
       ],
       "ans": "Yes"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write an equation that relates $x$ and $y$.",
       "sol": [
        {
         "p": "Use the constant quotient."
        },
        {
         "w": "$y = 2.5x$",
         "r": "Multiply $x$ by the rate.",
         "m": "A1",
         "rules": [
          [
           "Proportional relationship",
           "$y = kx$, where $k$ is the constant rate",
           "$k = 2.5$"
          ]
         ],
         "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
        },
        {
         "k": "At $x = 6$ the equation gives $15$."
        }
       ],
       "ans": "$y = 2.5x$"
      }
     ],
     "marks": 3
    },
    {
     "id": "g5-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A ride with a fee",
     "stem": "A ride costs $\\$2$ to start and then $\\$1.50$ for each kilometer.\n\n| Kilometers ¦ $1$ ¦ $2$ ¦ $4$\n| Cost (dollars) ¦ $3.50$ ¦ $5.00$ ¦ $8.00$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is the cost proportional to the distance? Explain.",
       "sol": [
        {
         "p": "Find the cost for each kilometer in every column."
        },
        {
         "f": "[[plot -0.5 6 -1 11 | grid | step 1 2 | fn 1.5*x+2 ; 0 5.6 | pt 0,2 nw 2 | xl distance (km) | yl cost (dollars)]]",
         "c": "The graph is a line, but it starts at $2$ and not at the origin."
        },
        {
         "w": "$3.50,\\; 2.50,\\; 2.00$ per km",
         "r": "Divide each cost by its distance.",
         "m": "M1"
        },
        {
         "w": "No, the rate is not constant",
         "r": "Compare the quotients.",
         "m": "R1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "cost over kilometers"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "k": "A trip of $0$ km would still cost $\\$2$, so the graph misses the origin."
        }
       ],
       "ans": "No"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What single change to the price would make it proportional? Find the cost of $4$ km then.",
       "sol": [
        {
         "p": "A proportional price has nothing extra at the start."
        },
        {
         "w": "Take away the starting charge",
         "r": "Name the change.",
         "m": "A1"
        },
        {
         "w": "$4 \\times 1.50 = \\$6$",
         "r": "Find the new cost.",
         "m": "A1",
         "rules": [
          [
           "Proportional relationship",
           "$y = kx$, where $k$ is the constant rate",
           "$k = 1.50$"
          ]
         ],
         "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
        },
        {
         "k": "The new quotient $6 \\div 4$ is $1.50$ again."
        }
       ],
       "ans": "Remove the fee, then $\\$6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g5-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Mixing paint",
     "stem": "Green paint is made with $3$ liters of blue for every $5$ liters of yellow.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write and solve a proportion for the liters $y$ of yellow needed with $12$ liters of blue.",
       "sol": [
        {
         "p": "Keep blue over yellow on both sides."
        },
        {
         "f": "[[geo auto 290 110 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 4 | part 1.6,0 3.2,0 3.2,1.2 1.6,1.2 | name 2.4,0.6 4 | part 3.2,0 4.8,0 4.8,1.2 3.2,1.2 | name 4,0.6 4 | name -1.31,0.6 blue | poly 0,-1.75 1.6,-1.75 1.6,-0.55 0,-0.55 | name 0.8,-1.15 4 | poly 1.6,-1.75 3.2,-1.75 3.2,-0.55 1.6,-0.55 | name 2.4,-1.15 4 | poly 3.2,-1.75 4.8,-1.75 4.8,-0.55 3.2,-0.55 | name 4,-1.15 4 | poly 4.8,-1.75 6.4,-1.75 6.4,-0.55 4.8,-0.55 | name 5.6,-1.15 4 | poly 6.4,-1.75 8,-1.75 8,-0.55 6.4,-0.55 | name 7.2,-1.15 4 | name -1.31,-1.15 yellow]]",
         "c": "Three blue boxes hold $12$ liters, so each box holds $4$."
        },
        {
         "w": "$\\dfrac35 = \\dfrac{12}{y}$",
         "r": "Write the two ratios.",
         "m": "M1"
        },
        {
         "w": "$3y = 60$",
         "r": "Cross multiply.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$a = 3$, $b = 5$, $c = 12$, $d = y$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$y = 20$ liters",
         "r": "Divide by $3$.",
         "m": "A1"
        },
        {
         "k": "Four batches of $3$ and $5$ give $12$ and $20$."
        }
       ],
       "ans": "$20$ liters"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How much blue is in $32$ liters of the green paint?",
       "sol": [
        {
         "p": "The whole batch has $3 + 5$ equal parts."
        },
        {
         "f": "[[geo auto 290 110 | part 0,0 1.6,0 1.6,1.2 0,1.2 | part 1.6,0 3.2,0 3.2,1.2 1.6,1.2 | part 3.2,0 4.8,0 4.8,1.2 3.2,1.2 | name -1.31,0.6 blue | poly 0,-1.75 1.6,-1.75 1.6,-0.55 0,-0.55 | poly 1.6,-1.75 3.2,-1.75 3.2,-0.55 1.6,-0.55 | poly 3.2,-1.75 4.8,-1.75 4.8,-0.55 3.2,-0.55 | poly 4.8,-1.75 6.4,-1.75 6.4,-0.55 4.8,-0.55 | poly 6.4,-1.75 8,-1.75 8,-0.55 6.4,-0.55 | name -1.31,-1.15 yellow]]",
         "c": "Blue is $3$ of the $8$ equal parts. The $32$ liters fill all $8$."
        },
        {
         "w": "$\\dfrac{3}{8} \\times 32$",
         "r": "Take the blue share of the total.",
         "m": "M1"
        },
        {
         "w": "$12$ liters",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "The rest, $20$ liters, is yellow, which matches part (a)."
        }
       ],
       "ans": "$12$ liters"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Solving proportions",
   "skills": "Solving proportions",
   "topic": "Ratios and proportions",
   "uses": [
    2
   ],
   "goal": "Find the missing number in a proportion.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g5-p3-m1",
     "type": "mcq",
     "kind": "Whole answer",
     "stem": "Solve $\\dfrac{x}{12} = \\dfrac{5}{8}$.",
     "opts": [
      {
       "t": "$x = 19.2$",
       "fb": "Multiply $12$ by $5$, then divide by $8$.",
       "ok": false,
       "y": "Flipped the second ratio."
      },
      {
       "t": "$x = 60$",
       "fb": "That is $8x$, not $x$.",
       "ok": false,
       "y": "Forgot the last division."
      },
      {
       "t": "$x = 9$",
       "fb": "Adding the same amount does not keep a ratio.",
       "ok": false,
       "y": "Added $12 - 8$ to $5$."
      },
      {
       "t": "$x = 7.5$",
       "fb": "$8x = 60$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Cross multiply, then divide."
      },
      {
       "w": "$8x = 60$, so $x = 7.5$",
       "r": "Cross multiply and divide by $8$.",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$a = x$, $b = 12$, $c = 5$, $d = 8$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "k": "As decimals, each side of the proportion comes to $0.625$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g5-p3-m2",
     "type": "mcq",
     "kind": "Unknown below",
     "stem": "Solve $\\dfrac{9}{y} = \\dfrac{6}{14}$.",
     "opts": [
      {
       "t": "$y = 21$",
       "fb": "$6y = 126$.",
       "ok": true
      },
      {
       "t": "$y = \\dfrac{27}{7}$",
       "fb": "The product to use is $9 \\times 14$.",
       "ok": false,
       "y": "Multiplied straight across."
      },
      {
       "t": "$y = 17$",
       "fb": "A ratio is kept by multiplying, not adding.",
       "ok": false,
       "y": "Added $14 - 6$ to $9$."
      },
      {
       "t": "$y = 126$",
       "fb": "Divide by $6$ as the last step.",
       "ok": false,
       "y": "Stopped at $6y$."
      }
     ],
     "sol": [
      {
       "p": "The unknown is below, and cross multiplying brings it up."
      },
      {
       "w": "$6y = 126$, so $y = 21$",
       "r": "Cross multiply and divide by $6$.",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$a = 9$, $b = y$, $c = 6$, $d = 14$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "k": "$\\dfrac{9}{21}$ and $\\dfrac{6}{14}$ both reduce to $\\dfrac37$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g5-p3-m3",
     "type": "mcq",
     "kind": "A sum on top",
     "stem": "Solve $\\dfrac{t + 1}{4} = \\dfrac{9}{6}$.",
     "opts": [
      {
       "t": "$t = 6$",
       "fb": "That is the value of $t + 1$.",
       "ok": false,
       "y": "Stopped one step early."
      },
      {
       "t": "$t = \\dfrac{35}{6}$",
       "fb": "The whole of $t + 1$ is multiplied by $6$.",
       "ok": false,
       "y": "Multiplied only $t$ by $6$."
      },
      {
       "t": "$t = 5$",
       "fb": "$t + 1 = 6$.",
       "ok": true
      },
      {
       "t": "$t = 7$",
       "fb": "Undo $+1$ by subtracting.",
       "ok": false,
       "y": "Added $1$ at the end."
      }
     ],
     "sol": [
      {
       "p": "Treat $t + 1$ as one quantity first."
      },
      {
       "w": "$t + 1 = 4 \\times \\dfrac96 = 6$",
       "r": "Multiply both sides by $4$."
      },
      {
       "w": "$t = 5$",
       "r": "Subtract $1$.",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "$c = 4$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "With $t = 5$ the left side is $\\dfrac64$, which equals one and a half, like the right side."
      }
     ],
     "marks": 1
    },
    {
     "id": "g5-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two proportions",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\dfrac{n}{15} = \\dfrac{4}{6}$",
       "sol": [
        {
         "p": "Cross multiply."
        },
        {
         "w": "$6n = 60$",
         "r": "Form the two cross products.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$a = n$, $b = 15$, $c = 4$, $d = 6$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$n = 10$",
         "r": "Divide by $6$.",
         "m": "A1"
        },
        {
         "k": "Both sides equal two thirds."
        }
       ],
       "ans": "$n = 10$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac{2.4}{m} = \\dfrac{3}{7.5}$",
       "sol": [
        {
         "p": "The same method works with decimals."
        },
        {
         "w": "$3m = 18$",
         "r": "Cross multiply $2.4$ with $7.5$.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$a = 2.4$, $b = m$, $c = 3$, $d = 7.5$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$m = 6$",
         "r": "Divide by $3$.",
         "m": "A1"
        },
        {
         "k": "Putting $6$ back, the two quotients each give $0.4$."
        }
       ],
       "ans": "$m = 6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g5-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Fuel for a trip",
     "stem": "A car uses $9$ liters of fuel to travel $126$ km, and it keeps using fuel at that rate.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write and solve a proportion for the liters $f$ needed for $350$ km.",
       "sol": [
        {
         "p": "Put liters over kilometers on both sides."
        },
        {
         "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 4.32,-0.18 4.32,0.18 | seg 4.32,1.02 4.32,1.38 | name 4.32,1.9 9 | name 4.32,-0.7 126 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 f | name 12,-0.7 350 | name -1.86,1.2 fuel (L) | name -1.86,0 km]]",
         "c": "Both lines grow at the same rate."
        },
        {
         "w": "$\\dfrac{9}{126} = \\dfrac{f}{350}$",
         "r": "Write the proportion.",
         "m": "M1"
        },
        {
         "w": "$126f = 3150$",
         "r": "Cross multiply.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$a = 9$, $b = 126$, $c = f$, $d = 350$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$f = 25$ liters",
         "r": "Divide by $126$.",
         "m": "A1"
        },
        {
         "k": "One liter takes the car $14$ km, and $25 \\times 14 = 350$."
        }
       ],
       "ans": "$25$ liters"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How far can the car go on $40$ liters?",
       "sol": [
        {
         "p": "Use the distance for one liter."
        },
        {
         "w": "$126 \\div 9 = 14$ km per liter",
         "r": "Find the unit rate.",
         "m": "M1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "kilometers over liters"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "w": "$560$ km",
         "r": "Multiply by $40$.",
         "m": "A1"
        },
        {
         "k": "$560$ km is $1.6$ times $350$ km, and $40$ is $1.6$ times $25$."
        }
       ],
       "ans": "$560$ km"
      }
     ],
     "marks": 5
    },
    {
     "id": "g5-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Walkers and riders",
     "stem": "The ratio of students who walk to students who take the bus is $2 : 7$. There are $85$ more bus riders than walkers.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write a proportion using $w$ for the number of walkers, and find $w$.",
       "sol": [
        {
         "p": "Bus riders are $w + 85$, so one unknown is enough."
        },
        {
         "f": "[[geo auto 290 120 | part 0,0 1.4,0 1.4,1.2 0,1.2 | part 1.4,0 2.8,0 2.8,1.2 1.4,1.2 | name -0.99,0.6 walk | poly 0,-1.75 1.4,-1.75 1.4,-0.55 0,-0.55 | poly 1.4,-1.75 2.8,-1.75 2.8,-0.55 1.4,-0.55 | poly 2.8,-1.75 4.2,-1.75 4.2,-0.55 2.8,-0.55 | poly 4.2,-1.75 5.6,-1.75 5.6,-0.55 4.2,-0.55 | poly 5.6,-1.75 7,-1.75 7,-0.55 5.6,-0.55 | poly 7,-1.75 8.4,-1.75 8.4,-0.55 7,-0.55 | poly 8.4,-1.75 9.8,-1.75 9.8,-0.55 8.4,-0.55 | name -0.99,-1.15 bus | arr 6.3,0.6 9.8,0.6 | arr 6.3,0.6 2.8,0.6 | name 6.3,1.1 85 more]]",
         "c": "The bus has $5$ more boxes than walking, and those boxes hold $85$ students."
        },
        {
         "w": "$\\dfrac{w}{w + 85} = \\dfrac27$",
         "r": "Write walkers over bus riders.",
         "m": "M1"
        },
        {
         "w": "$7w = 2w + 170$",
         "r": "Cross multiply and expand.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$a = w$, $b = w + 85$, $c = 2$, $d = 7$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$w = 34$",
         "r": "Subtract $2w$ and divide by $5$.",
         "m": "A1"
        },
        {
         "k": "With $34$ walkers there are $119$ riders, and $34 : 119$ reduces to $2 : 7$."
        }
       ],
       "ans": "$w = 34$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What fraction of these students walk?",
       "sol": [
        {
         "p": "The total has $2 + 7$ parts."
        },
        {
         "w": "$\\dfrac{34}{34 + 119}$",
         "r": "Put walkers over everyone counted.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac29$",
         "r": "Reduce the fraction.",
         "m": "A1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$k = 17$, used backwards"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "k": "Two parts out of nine equal parts is the same share."
        }
       ],
       "ans": "$\\dfrac29$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Slope",
   "skills": "Finding and interpreting slope",
   "topic": "Ratios and proportions",
   "uses": [
    3
   ],
   "goal": "Measure how steep a line is from two points or from its graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g5-p4-m1",
     "type": "mcq",
     "kind": "Two points",
     "stem": "What is the slope of the line through $(2, 3)$ and $(6, 11)$?",
     "opts": [
      {
       "t": "$-2$",
       "fb": "Subtract in the same order top and bottom.",
       "ok": false,
       "y": "Mixed the order of the points."
      },
      {
       "t": "$8$",
       "fb": "The rise must be shared over the run.",
       "ok": false,
       "y": "Gave only the change in $y$."
      },
      {
       "t": "$\\dfrac12$",
       "fb": "Rise goes on top.",
       "ok": false,
       "y": "Put the run over the rise."
      },
      {
       "t": "$2$",
       "fb": "A rise of $8$ over a run of $4$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Divide the change in $y$ by the change in $x$."
      },
      {
       "f": "[[plot -1 9 -1 13 | grid | line 2,-1 | guide 2,3 6,3 | guide 6,3 6,11 | pt 2,3 nw (2, 3) | pt 6,11 nw (6, 11) | tag 4,3 s 4 | tag 6,7 e 8 | tag 4,7 nw slope m]]",
       "c": "Let $m$ be the slope. From one point to the other, go across $4$ and up $8$."
      },
      {
       "w": "$m = \\dfrac{11 - 3}{6 - 2} = 2$",
       "r": "Put the two points into the formula.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(2, 3)$ and $(6, 11)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "Going $4$ right from $(2, 3)$ at $2$ up per step lands on height $11$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g5-p4-m2",
     "type": "mcq",
     "kind": "From a graph",
     "stem": "What is the slope of the line in the graph?\n\n[[plot -1 6 -3 4 | grid | line -0.5,1 | pt 0,1 ne (0, 1) | pt 4,-1 ne (4, −1)]]",
     "opts": [
      {
       "t": "$\\dfrac12$",
       "fb": "The line falls from left to right.",
       "ok": false,
       "y": "Ignored the direction."
      },
      {
       "t": "$1$",
       "fb": "That is where the line crosses the $y$-axis.",
       "ok": false,
       "y": "Read the intercept instead."
      },
      {
       "t": "$-2$",
       "fb": "Rise goes over run.",
       "ok": false,
       "y": "Turned the fraction over."
      },
      {
       "t": "$-\\dfrac12$",
       "fb": "Down $2$ for $4$ across.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Read two clear points and compare the changes."
      },
      {
       "f": "[[plot -1 6 -3 4 | grid | line -0.5,1 | guide 0,1 4,1 | guide 4,1 4,-1 | tag 2,1 n 4 | name 4.4,0.4 −2 | dots 0,1 4,-1]]",
       "c": "Go across $4$ and down $2$."
      },
      {
       "w": "$\\text{slope} = \\dfrac{-1 - 1}{4 - 0} = -\\dfrac12$",
       "r": "Use the two labelled points.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(0, 1)$ and $(4, -1)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "Two steps right should drop $1$, which gives the point $(2, 0)$ on the line."
      }
     ],
     "marks": 1
    },
    {
     "id": "g5-p4-m3",
     "type": "mcq",
     "kind": "Meaning",
     "stem": "A line has slope $\\dfrac34$. What does this mean?",
     "opts": [
      {
       "t": "It passes through the point $(4, 3)$",
       "fb": "Slope gives steepness, not a fixed point.",
       "ok": false,
       "y": "Read the slope as a point."
      },
      {
       "t": "It rises $3$ units for every $4$ units to the right",
       "fb": "Rise is on top.",
       "ok": true
      },
      {
       "t": "It rises $4$ units for every $3$ units to the right",
       "fb": "The top number is the rise.",
       "ok": false,
       "y": "Swapped rise and run."
      },
      {
       "t": "It falls $3$ units for every $4$ units to the right",
       "fb": "A positive slope goes up.",
       "ok": false,
       "y": "Read the wrong direction."
      }
     ],
     "sol": [
      {
       "p": "Read the fraction as rise over run."
      },
      {
       "f": "[[plot -1 6 -1 5 | grid | line 0.75,0 | guide 0,0 4,0 | guide 4,0 4,3 | tag 2,0 n run 4 | tag 4,1.5 e rise 3]]",
       "c": ""
      },
      {
       "w": "Rise $3$, run $4$, upward",
       "r": "The sign is positive.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "rise $3$ over run $4$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "Eight across would rise $6$, and $6 \\div 8 = 0.75$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g5-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two slopes",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the slope of the line through $(1, 2)$ and $(5, 12)$.",
       "sol": [
        {
         "p": "Change in $y$ over change in $x$."
        },
        {
         "f": "[[plot -1 8 -1 14 | grid | line 2.5,-0.5 | guide 1,2 5,2 | guide 5,2 5,12 | pt 1,2 nw (1, 2) | pt 5,12 nw (5, 12) | tag 3,2 s 4 | tag 5,7 e 10]]",
         "c": ""
        },
        {
         "w": "$\\dfrac{12 - 2}{5 - 1}$",
         "r": "Substitute both points.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(1, 2)$ and $(5, 12)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$\\dfrac52$",
         "r": "Reduce the fraction.",
         "m": "A1"
        },
        {
         "k": "Four steps of $2.5$ climb $10$."
        }
       ],
       "ans": "$\\dfrac52$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the slope of the line through $(-2, 5)$ and $(4, 2)$.",
       "sol": [
        {
         "p": "Take care with the negative coordinate."
        },
        {
         "f": "[[plot -4 7 -1 7 | grid | line -0.5,4 | guide -2,5 4,5 | guide 4,5 4,2 | pt -2,5 ne (−2, 5) | pt 4,2 ne (4, 2) | tag 1,5 s 6 | tag 4,3.5 e −3]]",
         "c": "The second point is lower, so the rise is negative."
        },
        {
         "w": "$\\dfrac{2 - 5}{4 - (-2)}$",
         "r": "Substitute in the same order.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(-2, 5)$ and $(4, 2)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$-\\dfrac12$",
         "r": "Reduce the fraction.",
         "m": "A1"
        },
        {
         "k": "The second point is to the right and lower, so a negative value fits."
        }
       ],
       "ans": "$-\\dfrac12$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g5-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A cyclist",
     "stem": "The graph shows the distance a cyclist covers at a steady speed.\n\n[[plot -0.5 4 -5 45 | step 1 10 | line 17,0 | pt 2,34 nw (2, 34) | xl Time (h) | yl Distance (km)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the slope of the line and say what it means.",
       "sol": [
        {
         "p": "Use the origin and the marked point."
        },
        {
         "f": "[[plot -0.5 4 -5 45 | step 1 10 | line 17,0 | guide 0,0 1,0 | guide 1,0 1,17 | tag 1,8.5 e 17 | tag 0.5,0 n 1 | pt 2,34 nw (2, 34) | xl Time (h) | yl Distance (km)]]",
         "c": "For each hour across, the line goes up the same amount."
        },
        {
         "w": "$\\dfrac{34 - 0}{2 - 0} = 17$",
         "r": "Divide the change in distance by the change in time.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(0, 0)$ and $(2, 34)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "The cyclist goes $17$ km each hour",
         "r": "Give the number its units.",
         "m": "A1"
        },
        {
         "k": "Two hours at $17$ km per hour is $34$ km."
        }
       ],
       "ans": "$17$ km per hour"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How far does the cyclist go in $3.5$ hours?",
       "sol": [
        {
         "p": "Distance is the slope times the time."
        },
        {
         "w": "$17 \\times 3.5$",
         "r": "Multiply speed by time.",
         "m": "M1"
        },
        {
         "w": "$59.5$ km",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "Three hours give $51$ km and half an hour adds $8.5$ km."
        }
       ],
       "ans": "$59.5$ km"
      }
     ],
     "marks": 4
    },
    {
     "id": "g5-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two ramps",
     "stem": "Ramp A rises $0.9$ m over a horizontal distance of $12$ m. Ramp B rises $0.6$ m over $7.5$ m.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Which ramp is steeper?",
       "sol": [
        {
         "p": "Steepness is rise divided by run, so compare the two slopes."
        },
        {
         "f": "[[geo auto 280 90 | poly 0,0 12,0 12,0.9 | side 12,0 0,0 12 m | side 12,0.9 12,0 0.9 m | name 3.5,1.2 A | poly 15,0 22.5,0 22.5,0.6 | side 22.5,0 15,0 7.5 m | side 22.5,0.6 22.5,0 0.6 m | name 17.5,1.2 B]]",
         "c": "The slope is the rise over the horizontal run."
        },
        {
         "w": "$\\dfrac{0.9}{12} = 0.075$",
         "r": "Find the slope of A.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "rise over run for each ramp"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$\\dfrac{0.6}{7.5} = 0.08$",
         "r": "Find the slope of B.",
         "m": "M1"
        },
        {
         "w": "Ramp B",
         "r": "Compare the two values.",
         "m": "A1"
        },
        {
         "k": "Over $60$ m, A would climb $4.5$ m and B would climb $4.8$ m."
        }
       ],
       "ans": "Ramp B"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A rule says a ramp's slope can be at most $\\dfrac{1}{12}$. What is the greatest rise for a ramp $9$ m long horizontally?",
       "sol": [
        {
         "p": "At the limit, rise over run equals $\\dfrac{1}{12}$."
        },
        {
         "f": "[[geo auto 240 90 | poly 0,0 12,0 12,1 | side 12,0 0,0 9 m | side 12,1 12,0 r | name 5,1.7 slope 1/12 at most]]",
         "c": ""
        },
        {
         "w": "$\\dfrac{r}{9} = \\dfrac{1}{12}$",
         "r": "Write the limit with $r$ for the rise.",
         "m": "M1"
        },
        {
         "w": "$r = 0.75$ m",
         "r": "Multiply both sides by $9$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying both sides",
           "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
           "$c = 9$"
          ]
         ],
         "y": "Equal amounts stay equal when both are scaled in the same way."
        },
        {
         "k": "$0.75 \\div 9$ equals $1 \\div 12$."
        }
       ],
       "ans": "$0.75$ m"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Direct variation",
   "skills": "Direct variation",
   "topic": "Ratios and proportions",
   "uses": [
    3,
    4
   ],
   "goal": "Recognize $y = kx$, find $k$ and use it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g5-p5-m1",
     "type": "mcq",
     "kind": "Recognize",
     "stem": "Which equation shows direct variation?",
     "opts": [
      {
       "t": "$y = -4x + 1$",
       "fb": "The extra $1$ stops $y \\div x$ from being constant.",
       "ok": false,
       "y": "Looked only at the $x$ term."
      },
      {
       "t": "$y = -4x$",
       "fb": "It has the form $y = kx$ with $k = -4$.",
       "ok": true
      },
      {
       "t": "$y = x - 4$",
       "fb": "Taking $4$ away means $(0, 0)$ is not on the line.",
       "ok": false,
       "y": "Chose an added constant."
      },
      {
       "t": "$xy = -4$",
       "fb": "Here $y$ shrinks in size as $x$ grows.",
       "ok": false,
       "y": "Took any product for direct variation."
      }
     ],
     "sol": [
      {
       "p": "Look for $y$ equal to a number times $x$, with nothing added."
      },
      {
       "f": "[[plot -4 4 -6 6 | grid | step 1 2 | fn -4*x]]",
       "c": "Direct variation is a line through the origin."
      },
      {
       "w": "$y = -4x$",
       "r": "It matches $y = kx$.",
       "rules": [
        [
         "Direct variation",
         "$y = kx$, so $\\dfrac{y}{x} = k$",
         "$k = -4$"
        ]
       ],
       "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
      },
      {
       "k": "At $x = 2$ and $x = 5$ the quotient $y \\div x$ is $-4$ both times."
      }
     ],
     "marks": 1
    },
    {
     "id": "g5-p5-m2",
     "type": "mcq",
     "kind": "Find k",
     "stem": "$y$ varies directly with $x$, and $y = 21$ when $x = 6$. What is the constant $k$?",
     "opts": [
      {
       "t": "$126$",
       "fb": "That is the product, which belongs to a different kind of variation.",
       "ok": false,
       "y": "Multiplied."
      },
      {
       "t": "$3.5$",
       "fb": "$21 \\div 6$.",
       "ok": true
      },
      {
       "t": "$15$",
       "fb": "Direct variation multiplies.",
       "ok": false,
       "y": "Subtracted."
      },
      {
       "t": "$\\dfrac27$",
       "fb": "$k$ is $y$ over $x$.",
       "ok": false,
       "y": "Divided $x$ by $y$."
      }
     ],
     "sol": [
      {
       "p": "The constant is $y$ divided by $x$."
      },
      {
       "w": "$k = \\dfrac{21}{6} = 3.5$",
       "r": "Divide the two values.",
       "rules": [
        [
         "Direct variation",
         "$y = kx$, so $\\dfrac{y}{x} = k$",
         "$x = 6$, $y = 21$"
        ]
       ],
       "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
      },
      {
       "k": "Six lots of $3.5$ bring back $y = 21$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g5-p5-m3",
     "type": "mcq",
     "kind": "Use it",
     "stem": "$y$ varies directly with $x$, and $y = 18$ when $x = 4$. What is $y$ when $x = 10$?",
     "opts": [
      {
       "t": "$45$",
       "fb": "$k = 4.5$.",
       "ok": true
      },
      {
       "t": "$7.2$",
       "fb": "That divides the known values the wrong way.",
       "ok": false,
       "y": "Found $18 \\times 4 \\div 10$."
      },
      {
       "t": "$24$",
       "fb": "Adding the same amount to both is not direct variation.",
       "ok": false,
       "y": "Added $6$ to $18$."
      },
      {
       "t": "$72$",
       "fb": "Multiply $10$ by $k$, not by $4$.",
       "ok": false,
       "y": "Multiplied $18$ by $4$."
      }
     ],
     "sol": [
      {
       "p": "Find $k$ first, then use it."
      },
      {
       "w": "$k = 4.5$, so $y = 4.5 \\times 10 = 45$",
       "r": "Divide, then multiply.",
       "rules": [
        [
         "Direct variation",
         "$y = kx$, so $\\dfrac{y}{x} = k$",
         "$x = 4$, $y = 18$"
        ]
       ],
       "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
      },
      {
       "k": "Both variables grew by the same factor, $2.5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g5-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find the equation",
     "stem": "$y$ varies directly with $x$, and $y = 15$ when $x = 25$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the equation.",
       "sol": [
        {
         "p": "Find $k$, then write $y = kx$."
        },
        {
         "w": "$k = \\dfrac{15}{25} = 0.6$",
         "r": "Divide $y$ by $x$.",
         "m": "M1",
         "rules": [
          [
           "Direct variation",
           "$y = kx$, so $\\dfrac{y}{x} = k$",
           "$x = 25$, $y = 15$"
          ]
         ],
         "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
        },
        {
         "w": "$y = 0.6x$",
         "r": "Put $k$ into the form.",
         "m": "A1"
        },
        {
         "k": "The equation must return $15$ when $25$ goes in, and it does."
        }
       ],
       "ans": "$y = 0.6x$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $y$ when $x = 40$.",
       "sol": [
        {
         "p": "Substitute into the equation."
        },
        {
         "w": "$0.6 \\times 40 = 24$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "The quotient $24 \\div 40$ is still $0.6$."
        }
       ],
       "ans": "$24$"
      }
     ],
     "marks": 3
    },
    {
     "id": "g5-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A spring",
     "stem": "The stretch $d$ of a spring varies directly with the mass $m$ hung on it. A $250$ g mass stretches it $6$ cm.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an equation for $d$ in terms of $m$.",
       "sol": [
        {
         "p": "Stretch is the quantity that depends on mass, so $k$ is stretch over mass."
        },
        {
         "w": "$k = \\dfrac{6}{250} = 0.024$",
         "r": "Divide the stretch by the mass.",
         "m": "M1",
         "rules": [
          [
           "Direct variation",
           "$y = kx$, so $\\dfrac{y}{x} = k$",
           "$m = 250$, $d = 6$"
          ]
         ],
         "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
        },
        {
         "w": "$d = 0.024m$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "k": "$0.024 \\times 250 = 6$ cm."
        }
       ],
       "ans": "$d = 0.024m$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What mass stretches the spring $9$ cm?",
       "sol": [
        {
         "p": "Set $d$ equal to $9$ and solve."
        },
        {
         "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 8,-0.18 8,0.18 | seg 8,1.02 8,1.38 | name 8,1.9 6 | name 8,-0.7 250 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 9 | name 12,-0.7 ? | name -2.54,1.2 stretch (cm) | name -2.54,0 mass (g)]]",
         "c": ""
        },
        {
         "w": "$9 = 0.024m$",
         "r": "Substitute the stretch.",
         "m": "M1"
        },
        {
         "w": "$m = 375$ g",
         "r": "Divide by $0.024$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying both sides",
           "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
           "divide by $0.024$"
          ]
         ],
         "y": "Equal amounts stay equal when both are scaled in the same way."
        },
        {
         "k": "$9$ cm is one and a half times $6$ cm, and $375$ g is one and a half times $250$ g."
        }
       ],
       "ans": "$375$ g"
      }
     ],
     "marks": 4
    },
    {
     "id": "g5-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A line through the origin",
     "stem": "The graph of a direct variation passes through $(4, -10)$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the constant of variation and the value of $y$ when $x = -6$.",
       "sol": [
        {
         "p": "One point is enough, because the line also goes through $(0, 0)$."
        },
        {
         "f": "[[plot -7 6 -12 17 | grid | step 1 5 | fn -2.5*x | pt 4,-10 ne (4, −10) | pt -6,15 ne (−6, ?) | tag 2,-5 w slope k]]",
         "c": "Let $k$ be the constant of variation, which is the slope. One point fixes the line, because it also goes through $(0, 0)$."
        },
        {
         "w": "$k = \\dfrac{-10}{4} = -2.5$",
         "r": "Divide $y$ by $x$.",
         "m": "M1",
         "rules": [
          [
           "Direct variation",
           "$y = kx$, so $\\dfrac{y}{x} = k$",
           "$x = 4$, $y = -10$"
          ]
         ],
         "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
        },
        {
         "w": "$y = -2.5 \\times (-6)$",
         "r": "Substitute $x = -6$.",
         "m": "M1"
        },
        {
         "w": "$y = 15$",
         "r": "Multiply two negatives.",
         "m": "A1"
        },
        {
         "k": "The point $(-6, 15)$ is on the other side of the origin, higher up, as a falling line should be."
        }
       ],
       "ans": "$k = -2.5$, $y = 15$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Does the graph of $3y = 7x$ also show direct variation? Explain.",
       "sol": [
        {
         "p": "Rearrange it so that $y$ is alone."
        },
        {
         "w": "$y = \\dfrac73 x$",
         "r": "Divide both sides by $3$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying both sides",
           "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
           "divide by $3$"
          ]
         ],
         "y": "Equal amounts stay equal when both are scaled in the same way."
        },
        {
         "w": "Yes, it has the form $y = kx$",
         "r": "Name the form and the constant.",
         "m": "R1"
        },
        {
         "k": "The point $(3, 7)$ and the origin both fit $3y = 7x$."
        }
       ],
       "ans": "Yes, with $k = \\dfrac73$"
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
   "id": "g5-a-s-m1",
   "type": "mcq",
   "kind": "Unit rate",
   "stem": "A pump moves $420$ liters of water in $12$ minutes. What is its rate in liters per minute?",
   "opts": [
    {
     "t": "$35$",
     "fb": "$420 \\div 12 = 35$.",
     "ok": true
    },
    {
     "t": "$5040$",
     "fb": "One minute moves less than twelve minutes.",
     "ok": false,
     "y": "Multiplied."
    },
    {
     "t": "$\\dfrac{1}{35}$",
     "fb": "That is minutes for each liter.",
     "ok": false,
     "y": "Divided the wrong way round."
    },
    {
     "t": "$408$",
     "fb": "A rate comes from dividing.",
     "ok": false,
     "y": "Subtracted the minutes."
    }
   ],
   "sol": [
    {
     "p": "\"Per minute\" means liters divided by minutes."
    },
    {
     "w": "$420 \\div 12 = 35$",
     "r": "Share the liters over the minutes.",
     "rules": [
      [
       "Unit rate",
       "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
       "$420$ liters over $12$ minutes"
      ]
     ],
     "y": "Sharing the amount equally over all the units leaves the amount for one unit."
    },
    {
     "k": "$35 \\times 12 = 420$ liters."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g5-a-s-m2",
   "type": "mcq",
   "kind": "Proportional or not",
   "stem": "Which situation is proportional?",
   "opts": [
    {
     "t": "The area of a square and its side length",
     "fb": "Doubling the side makes the area four times as large.",
     "ok": false,
     "y": "Took any growth for proportion."
    },
    {
     "t": "Earning $\\$9$ for each hour, with nothing else added",
     "fb": "Zero hours earn $\\$0$, at a fixed rate.",
     "ok": true
    },
    {
     "t": "A taxi with a $\\$3$ start fee and $\\$2$ per km",
     "fb": "The fee means $0$ km still costs money.",
     "ok": false,
     "y": "Ignored the starting fee."
    },
    {
     "t": "A child's age and height",
     "fb": "There is no fixed rate between them.",
     "ok": false,
     "y": "Took \"both increase\" as enough."
    }
   ],
   "sol": [
    {
     "p": "Ask whether the rate is fixed and whether zero goes with zero."
    },
    {
     "w": "Pay $= 9 \\times$ hours",
     "r": "It has the form $y = kx$.",
     "rules": [
      [
       "Proportional relationship",
       "$y = kx$, where $k$ is the constant rate",
       "$k = 9$"
      ]
     ],
     "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
    },
    {
     "k": "$4$ hours earn $\\$36$ and $8$ hours earn $\\$72$, twice as much."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g5-a-s-m3",
   "type": "mcq",
   "kind": "Solve",
   "stem": "Solve $\\dfrac58 = \\dfrac{35}{p}$.",
   "opts": [
    {
     "t": "$p = 56$",
     "fb": "$5p = 280$.",
     "ok": true
    },
    {
     "t": "$p = 280$",
     "fb": "Divide by $5$ at the end.",
     "ok": false,
     "y": "Stopped at $5p$."
    },
    {
     "t": "$p = \\dfrac{175}{8}$",
     "fb": "The product with $p$ is $5p$.",
     "ok": false,
     "y": "Multiplied straight across."
    },
    {
     "t": "$p = 38$",
     "fb": "A ratio is kept by multiplying.",
     "ok": false,
     "y": "Added $30$ to $8$."
    }
   ],
   "sol": [
    {
     "p": "Cross multiply so that $p$ comes out of the bottom."
    },
    {
     "w": "$5p = 280$, so $p = 56$",
     "r": "Cross multiply and divide.",
     "rules": [
      [
       "Cross multiplication",
       "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
       "$a = 5$, $b = 8$, $c = 35$, $d = p$"
      ]
     ],
     "y": "Multiply both sides by $bd$ and each denominator cancels."
    },
    {
     "k": "Top and bottom of $\\dfrac58$ were each multiplied by seven."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g5-a-s-m4",
   "type": "mcq",
   "kind": "Slope",
   "stem": "What is the slope of the line through $(-1, 4)$ and $(3, -4)$?",
   "opts": [
    {
     "t": "$0$",
     "fb": "Only a flat line has slope $0$.",
     "ok": false,
     "y": "Added the $y$-values."
    },
    {
     "t": "$-2$",
     "fb": "A change of $-8$ over $4$.",
     "ok": true
    },
    {
     "t": "$-\\dfrac12$",
     "fb": "Rise goes on top.",
     "ok": false,
     "y": "Turned the fraction over."
    },
    {
     "t": "$2$",
     "fb": "The line falls, so the slope is negative.",
     "ok": false,
     "y": "Lost the sign."
    }
   ],
   "sol": [
    {
     "p": "Subtract the coordinates in the same order."
    },
    {
     "f": "[[plot -4 6 -6 6 | grid | line -2,2 | guide -1,4 3,4 | guide 3,4 3,-4 | pt -1,4 ne (−1, 4) | pt 3,-4 ne (3, −4) | tag 1,4 s 4 | tag 3,0 e −8 | tag 0,2 e slope m]]",
     "c": "Let $m$ be the slope. Go across $4$ and down $8$."
    },
    {
     "w": "$m = \\dfrac{-4 - 4}{3 - (-1)} = \\dfrac{-8}{4} = -2$",
     "r": "Substitute both points.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "$(-1, 4)$ and $(3, -4)$"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
    },
    {
     "k": "Four steps to the right at $-2$ each takes $4$ down to $-4$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g5-a-s-m5",
   "type": "mcq",
   "kind": "Equation",
   "stem": "$y$ varies directly with $x$, and $y = 4.5$ when $x = 3$. Which equation is right?",
   "opts": [
    {
     "t": "$y = 13.5x$",
     "fb": "Divide to find $k$.",
     "ok": false,
     "y": "Multiplied the two values."
    },
    {
     "t": "$y = x + 1.5$",
     "fb": "Direct variation multiplies.",
     "ok": false,
     "y": "Added the difference."
    },
    {
     "t": "$y = 1.5x$",
     "fb": "$4.5 \\div 3 = 1.5$.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac23 x$",
     "fb": "$k$ is $y$ over $x$.",
     "ok": false,
     "y": "Divided the wrong way round."
    }
   ],
   "sol": [
    {
     "p": "Find $k$ from the pair of values."
    },
    {
     "w": "$k = \\dfrac{4.5}{3} = 1.5$, so $y = 1.5x$",
     "r": "Divide and write the equation.",
     "rules": [
      [
       "Direct variation",
       "$y = kx$, so $\\dfrac{y}{x} = k$",
       "$x = 3$, $y = 4.5$"
      ]
     ],
     "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
    },
    {
     "k": "At $x = 3$ the equation gives $4.5$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "g5-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Two juice bottles",
   "stem": "A $1.5$ L bottle of juice costs $\\$2.40$. A $2$ L bottle costs $\\$3.10$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Which bottle is the better buy?",
     "sol": [
      {
       "p": "Compare the price of one liter."
      },
      {
       "w": "$2.40 \\div 1.5 = 1.60$",
       "r": "Price per liter of the small bottle.",
       "m": "M1",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "price over liters"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "w": "$3.10 \\div 2 = 1.55$",
       "r": "Price per liter of the large bottle.",
       "m": "M1"
      },
      {
       "w": "The $2$ L bottle",
       "r": "Choose the lower price for a liter.",
       "m": "A1"
      },
      {
       "k": "Six liters cost $\\$9.60$ in small bottles and $\\$9.30$ in large ones."
      }
     ],
     "ans": "The $2$ L bottle"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How much does $6$ L cost using the better buy?",
     "sol": [
      {
       "p": "Count the large bottles."
      },
      {
       "w": "$3 \\times 3.10 = 9.30$",
       "r": "Three bottles make $6$ L.",
       "m": "A1"
      },
      {
       "k": "At $\\$1.55$ a liter, $6$ liters cost $\\$9.30$."
      }
     ],
     "ans": "$\\$9.30$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g5-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Weekend pay",
   "stem": "| Hours ¦ $3$ ¦ $5$ ¦ $8$\n| Pay (dollars) ¦ $27$ ¦ $45$ ¦ $72$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that pay is proportional to hours.",
     "sol": [
      {
       "p": "Every quotient of pay by hours must match."
      },
      {
       "w": "$\\dfrac{27}{3} = \\dfrac{45}{5} = \\dfrac{72}{8} = 9$",
       "r": "Divide in each column.",
       "m": "M1"
      },
      {
       "w": "Yes, the rate is $\\$9$ an hour",
       "r": "State the conclusion.",
       "m": "R1",
       "rules": [
        [
         "Proportional relationship",
         "$y = kx$, where $k$ is the constant rate",
         "$k = 9$"
        ]
       ],
       "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
      },
      {
       "k": "$3 + 5 = 8$ hours pay $27 + 45 = 72$ dollars."
      }
     ],
     "ans": "Yes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write an equation for the pay $p$ for $h$ hours, and find the pay for $11$ hours.",
     "sol": [
      {
       "p": "Use the rate as the constant."
      },
      {
       "w": "$p = 9h$",
       "r": "Write the equation.",
       "m": "A1"
      },
      {
       "w": "$9 \\times 11 = 99$ dollars",
       "r": "Substitute $h = 11$.",
       "m": "A1",
       "rules": [
        [
         "Proportional relationship",
         "$y = kx$, where $k$ is the constant rate",
         "$k = 9$"
        ]
       ],
       "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
      },
      {
       "k": "$11$ hours is $3 + 8$, paying $27 + 72$."
      }
     ],
     "ans": "$p = 9h$, $\\$99$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g5-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Smoothie",
   "stem": "A smoothie uses $250$ mL of milk for every $2$ bananas.",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How much milk is needed for $7$ bananas?",
     "sol": [
      {
       "p": "Keep milk over bananas on both sides."
      },
      {
       "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 3.429,-0.18 3.429,0.18 | seg 3.429,1.02 3.429,1.38 | name 3.429,1.9 250 | name 3.429,-0.7 2 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 v | name 12,-0.7 7 | name -2.03,1.2 milk (mL) | name -2.03,0 bananas]]",
       "c": ""
      },
      {
       "w": "$\\dfrac{250}{2} = \\dfrac{v}{7}$",
       "r": "Write the proportion with $v$ for the milk.",
       "m": "M1"
      },
      {
       "w": "$v = 875$ mL",
       "r": "Multiply both sides by $7$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "$c = 7$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "One banana needs $125$ mL, and seven need $875$ mL."
      }
     ],
     "ans": "$875$ mL"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many bananas go with $1.5$ L of milk?",
     "sol": [
      {
       "p": "Change liters to milliliters first."
      },
      {
       "w": "$1.5$ L $= 1500$ mL",
       "r": "Use one unit.",
       "m": "M1"
      },
      {
       "w": "$1500 \\div 125 = 12$ bananas",
       "r": "Divide by the milk for one banana.",
       "m": "A1"
      },
      {
       "k": "$12$ bananas are $6$ lots of $2$, and $6 \\times 250 = 1500$."
      }
     ],
     "ans": "$12$ bananas"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g5-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A growing plant",
   "stem": "The graph shows the height of a plant.\n\n[[plot -0.5 6 -1 11 | step 1 2 | line 1.5,2 | pt 0,2 nw (0, 2) | pt 4,8 nw (4, 8) | xl Time (weeks) | yl Height (cm)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope and say what it means.",
     "sol": [
      {
       "p": "Use the two marked points."
      },
      {
       "f": "[[plot -0.5 6 -1 11 | step 1 2 | line 1.5,2 | guide 0,2 4,2 | guide 4,2 4,8 | tag 2,2 s 4 weeks | tag 4,5 e 6 cm | dots 0,2 4,8 | xl Time (weeks) | yl Height (cm)]]",
       "c": "Four weeks across, six centimeters up."
      },
      {
       "w": "$\\dfrac{8 - 2}{4 - 0} = 1.5$",
       "r": "Divide the change in height by the change in time.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(0, 2)$ and $(4, 8)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "The plant grows $1.5$ cm each week",
       "r": "Attach units.",
       "m": "A1"
      },
      {
       "k": "Four weeks of $1.5$ cm add $6$ cm to the starting $2$ cm."
      }
     ],
     "ans": "$1.5$ cm per week"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "If the growth stays the same, how tall is the plant after $10$ weeks?",
     "sol": [
      {
       "p": "Add the growth to the starting height."
      },
      {
       "w": "$2 + 1.5 \\times 10$",
       "r": "Start height plus ten weeks of growth.",
       "m": "M1"
      },
      {
       "w": "$17$ cm",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Week $4$ is $8$ cm, and six more weeks add $9$ cm."
      }
     ],
     "ans": "$17$ cm"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g5-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Wire",
   "stem": "The cost of wire varies directly with its length. A $12$ m length costs $\\$21$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the constant of variation and say what it means.",
     "sol": [
      {
       "p": "Cost depends on length, so divide cost by length."
      },
      {
       "w": "$k = \\dfrac{21}{12} = 1.75$",
       "r": "Divide the cost by the meters.",
       "m": "M1",
       "rules": [
        [
         "Direct variation",
         "$y = kx$, so $\\dfrac{y}{x} = k$",
         "$x = 12$, $y = 21$"
        ]
       ],
       "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
      },
      {
       "w": "$\\$1.75$ for each meter",
       "r": "Give the meaning.",
       "m": "A1"
      },
      {
       "k": "Twelve meters at $\\$1.75$ come to $\\$21$."
      }
     ],
     "ans": "$k = 1.75$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What length costs $\\$56$?",
     "sol": [
      {
       "p": "Divide the money by the price of one meter."
      },
      {
       "w": "$56 = 1.75L$",
       "r": "Write the equation with $L$ for length.",
       "m": "M1"
      },
      {
       "w": "$L = 32$ m",
       "r": "Divide by $1.75$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "divide by $1.75$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "Buying $32$ meters at the meter price spends exactly $\\$56$."
      }
     ],
     "ans": "$32$ m"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "g5-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A bakery",
   "stem": "A bakery machine makes $96$ rolls in $40$ minutes at a steady rate.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the number of rolls it makes each minute.",
     "sol": [
      {
       "p": "Divide rolls by minutes."
      },
      {
       "w": "$96 \\div 40$",
       "r": "Set up the rate.",
       "m": "M1",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "$96$ rolls over $40$ minutes"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "w": "$2.4$ rolls per minute",
       "r": "Carry out the division.",
       "m": "A1"
      },
      {
       "k": "Forty minutes at $2.4$ rolls give $96$."
      }
     ],
     "ans": "$2.4$ rolls per minute"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Write and solve a proportion for the minutes $t$ needed to make $300$ rolls.",
     "sol": [
      {
       "p": "Put rolls over minutes on both sides."
      },
      {
       "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 3.84,-0.18 3.84,0.18 | seg 3.84,1.02 3.84,1.38 | name 3.84,1.9 96 | name 3.84,-0.7 40 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 300 | name 12,-0.7 t | name -1.69,1.2 rolls | name -1.69,0 minutes]]",
       "c": ""
      },
      {
       "w": "$\\dfrac{96}{40} = \\dfrac{300}{t}$",
       "r": "Write the proportion.",
       "m": "M1"
      },
      {
       "w": "$96t = 12\\,000$",
       "r": "Cross multiply.",
       "m": "M1",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$a = 96$, $b = 40$, $c = 300$, $d = t$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "w": "$t = 125$ minutes",
       "r": "Divide by $96$.",
       "m": "A1"
      },
      {
       "k": "$125 \\times 2.4 = 300$ rolls."
      }
     ],
     "ans": "$125$ minutes"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A second machine makes $1.6$ rolls each minute. With both working, how long do $300$ rolls take?",
     "sol": [
      {
       "p": "The two rates add."
      },
      {
       "w": "$2.4 + 1.6 = 4$ rolls per minute",
       "r": "Add the rates.",
       "m": "M1"
      },
      {
       "w": "$300 \\div 4 = 75$ minutes",
       "r": "Divide the rolls by the joint rate.",
       "m": "A1"
      },
      {
       "k": "In $75$ minutes the machines make $180$ and $120$ rolls."
      }
     ],
     "ans": "$75$ minutes"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    2,
    3
   ],
   "calc": false
  },
  {
   "id": "g5-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Filling a tank",
   "stem": "A tank starts empty. It holds $21$ liters after $3$ minutes and $49$ liters after $7$ minutes, filling at a steady rate.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope of the graph of volume against time.",
     "sol": [
      {
       "p": "The slope is the change in volume over the change in time."
      },
      {
       "f": "[[plot -0.5 9 -5 62 | step 1 10 | fn 7*x ; 0 8.5 | guide 3,21 7,21 | guide 7,21 7,49 | tag 5,21 s 4 | tag 7,35 e 28 | pt 3,21 nw (3, 21) | pt 7,49 nw (7, 49) | xl time (min) | yl volume (L)]]",
       "c": "Four minutes across, $28$ liters up."
      },
      {
       "w": "$\\dfrac{49 - 21}{7 - 3}$",
       "r": "Use the two readings as points.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(3, 21)$ and $(7, 49)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$7$ liters per minute",
       "r": "Reduce the fraction.",
       "m": "A1"
      },
      {
       "k": "Four more minutes add $28$ liters."
      }
     ],
     "ans": "$7$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is the volume $V$ in direct variation with the time $t$? Give an equation.",
     "sol": [
      {
       "p": "Test whether $V \\div t$ is the same number each time."
      },
      {
       "w": "$\\dfrac{21}{3} = 7$ and $\\dfrac{49}{7} = 7$",
       "r": "Find both quotients.",
       "m": "M1"
      },
      {
       "w": "Yes, $V = 7t$",
       "r": "State the equation.",
       "m": "A1",
       "rules": [
        [
         "Direct variation",
         "$y = kx$, so $\\dfrac{y}{x} = k$",
         "$k = 7$"
        ]
       ],
       "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
      },
      {
       "k": "At $t = 0$ the equation gives an empty tank."
      }
     ],
     "ans": "Yes, $V = 7t$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "After how many minutes does the tank hold $105$ liters?",
     "sol": [
      {
       "p": "Put the volume into the equation."
      },
      {
       "w": "$105 = 7t$",
       "r": "Put the volume into the equation.",
       "m": "M1"
      },
      {
       "w": "$t = 15$ minutes",
       "r": "Divide by $7$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "divide by $7$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "$15 \\times 7 = 105$ liters."
      }
     ],
     "ans": "$15$ minutes"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    4,
    5
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "g5-b-s-m1",
   "type": "mcq",
   "kind": "Ratio with units",
   "stem": "What is the ratio of $2$ hours to $45$ minutes in simplest form?",
   "hint": "units",
   "opts": [
    {
     "t": "$3 : 8$",
     "fb": "The order of the words sets the order of the ratio.",
     "ok": false,
     "y": "Swapped the two times."
    },
    {
     "t": "$4 : 3$",
     "fb": "An hour has $60$ minutes, so $2$ hours are $120$.",
     "ok": false,
     "y": "Used one hour only."
    },
    {
     "t": "$2 : 45$",
     "fb": "Both times need the same unit first.",
     "ok": false,
     "y": "Kept hours and minutes mixed."
    },
    {
     "t": "$8 : 3$",
     "fb": "$120 : 45$ divided by $15$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Change both times to minutes, then simplify."
    },
    {
     "w": "$120 : 45 = 8 : 3$",
     "r": "Convert and divide by $15$.",
     "rules": [
      [
       "Greatest common factor",
       "the greatest number, with the lowest power of each variable, that divides every term",
       "$120$ and $45$"
      ]
     ],
     "y": "A higher power would not fit into the term that has the lowest one."
    },
    {
     "k": "Cross products match: eight lots of $45$ and three lots of $120$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g5-b-s-m2",
   "type": "mcq",
   "kind": "Same relationship",
   "stem": "A proportional relationship includes the point $(5, 8)$. Which other point belongs to it?",
   "opts": [
    {
     "t": "$(8, 5)$",
     "fb": "The order of the coordinates matters.",
     "ok": false,
     "y": "Swapped $x$ and $y$."
    },
    {
     "t": "$(10, 13)$",
     "fb": "Multiply both, do not add.",
     "ok": false,
     "y": "Doubled $x$ and added $5$ to $y$."
    },
    {
     "t": "$(8, 11)$",
     "fb": "Adding $3$ to each changes the ratio.",
     "ok": false,
     "y": "Added the same amount."
    },
    {
     "t": "$(15, 24)$",
     "fb": "Both coordinates are tripled.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Look for the point with the same quotient $y \\div x$."
    },
    {
     "w": "$\\dfrac{24}{15} = \\dfrac85$",
     "r": "Compare the quotients.",
     "rules": [
      [
       "Proportional relationship",
       "$y = kx$, where $k$ is the constant rate",
       "$k = \\dfrac85$"
      ]
     ],
     "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
    },
    {
     "k": "$\\dfrac85 = 1.6$ and $1.6 \\times 15 = 24$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g5-b-s-m3",
   "type": "mcq",
   "kind": "Which value",
   "stem": "Which value of $n$ makes $\\dfrac{12}{n} = \\dfrac{1.5}{2}$ true?",
   "opts": [
    {
     "t": "$n = 9$",
     "fb": "The product to use is $12 \\times 2$.",
     "ok": false,
     "y": "Multiplied $12$ by $1.5$ and halved."
    },
    {
     "t": "$n = 12.5$",
     "fb": "A ratio is kept by multiplying.",
     "ok": false,
     "y": "Added $0.5$ to $12$."
    },
    {
     "t": "$n = 16$",
     "fb": "$1.5n = 24$.",
     "ok": true
    },
    {
     "t": "$n = 24$",
     "fb": "That is $1.5n$, so divide once more.",
     "ok": false,
     "y": "Stopped early."
    }
   ],
   "sol": [
    {
     "p": "Cross multiply and divide."
    },
    {
     "w": "$1.5n = 24$, so $n = 16$",
     "r": "Cross multiply.",
     "rules": [
      [
       "Cross multiplication",
       "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
       "$a = 12$, $b = n$, $c = 1.5$, $d = 2$"
      ]
     ],
     "y": "Multiply both sides by $bd$ and each denominator cancels."
    },
    {
     "k": "$\\dfrac{12}{16}$ and $\\dfrac{1.5}{2}$ both equal $0.75$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g5-b-s-m4",
   "type": "mcq",
   "kind": "Run from rise",
   "stem": "A line has slope $\\dfrac35$. Between two points it rises $12$ units. How far does it go to the right?",
   "opts": [
    {
     "t": "$7.2$",
     "fb": "Rise is the top of the slope.",
     "ok": false,
     "y": "Multiplied $12$ by $\\dfrac35$."
    },
    {
     "t": "$20$",
     "fb": "$\\dfrac{12}{20} = \\dfrac35$.",
     "ok": true
    },
    {
     "t": "$60$",
     "fb": "That is $12 \\times 5$, which still needs dividing by $3$.",
     "ok": false,
     "y": "Stopped early."
    },
    {
     "t": "$14$",
     "fb": "Keep the ratio by multiplying.",
     "ok": false,
     "y": "Added $2$ to $12$."
    }
   ],
   "sol": [
    {
     "p": "Let $r$ be the run, and set rise over run equal to the slope."
    },
    {
     "f": "[[geo auto 230 150 | poly 0,0 20,0 20,12 | side 20,0 0,0 r | side 20,12 20,0 12 | rt 20,0 0,0 20,12 | name 7,7.6 slope 3/5]]",
     "c": ""
    },
    {
     "w": "$\\dfrac{12}{r} = \\dfrac35$, so $r = 20$",
     "r": "Solve for the run $r$.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "rise $12$ over run $r$"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
    },
    {
     "k": "$20$ is four lots of $5$, and $12$ is four lots of $3$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g5-b-s-m5",
   "type": "mcq",
   "kind": "Tripling",
   "stem": "$y$ varies directly with $x$. What happens to $y$ when $x$ is tripled?",
   "opts": [
    {
     "t": "$y$ increases by $3$",
     "fb": "Multiplying $x$ multiplies $y$.",
     "ok": false,
     "y": "Added instead of multiplied."
    },
    {
     "t": "$y$ is tripled",
     "fb": "$y = k(3x) = 3kx$.",
     "ok": true
    },
    {
     "t": "$y$ is divided by $3$",
     "fb": "The two move the same way.",
     "ok": false,
     "y": "Used the opposite kind of variation."
    },
    {
     "t": "$y$ stays the same",
     "fb": "Only $k$ stays the same.",
     "ok": false,
     "y": "Confused $y$ with the constant."
    }
   ],
   "sol": [
    {
     "p": "Put $3x$ into $y = kx$."
    },
    {
     "w": "$k(3x) = 3(kx)$",
     "r": "The new value is three times the old one.",
     "rules": [
      [
       "Direct variation",
       "$y = kx$, so $\\dfrac{y}{x} = k$",
       "$x$ replaced by $3x$"
      ]
     ],
     "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
    },
    {
     "k": "With $k = 2$: $x = 4$ gives $8$, and $x = 12$ gives $24$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "g5-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Two cars",
   "stem": "Car P goes $312$ km on $24$ liters of fuel. Car Q goes $14$ km on each liter.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How far does car P go on one liter?",
     "sol": [
      {
       "p": "Divide kilometers by liters."
      },
      {
       "w": "$312 \\div 24$",
       "r": "Set up the rate.",
       "m": "M1",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "$312$ km over $24$ liters"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "w": "$13$ km per liter",
       "r": "Carry out the division.",
       "m": "A1"
      },
      {
       "k": "$24$ liters at $13$ km each cover $312$ km."
      }
     ],
     "ans": "$13$ km per liter"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For a $546$ km trip, how much less fuel does Q use than P?",
     "sol": [
      {
       "p": "Find the fuel for each car, then subtract."
      },
      {
       "w": "$546 \\div 13 = 42$ and $546 \\div 14 = 39$",
       "r": "Divide the distance by each rate.",
       "m": "M1"
      },
      {
       "w": "$3$ liters",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "$3$ liters would take car Q another $42$ km."
      }
     ],
     "ans": "$3$ liters"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g5-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Three points",
   "stem": "The points $(2, 5)$, $(6, 15)$ and $(8, 21)$ are plotted.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Do the three points come from a proportional relationship? Explain.",
     "sol": [
      {
       "p": "Compare the quotient of the coordinates at each point."
      },
      {
       "f": "[[plot -0.5 10 -2 26 | grid | step 1 5 | fn 2.5*x ; 0 9.6 | dots 2,5 6,15 | pt 8,21 nw (8, 21)]]",
       "c": "The line through the origin and the first two points misses the third."
      },
      {
       "w": "$\\dfrac52 = 2.5,\\; \\dfrac{15}{6} = 2.5,\\; \\dfrac{21}{8} = 2.625$",
       "r": "Divide $y$ by $x$ at each point.",
       "m": "M1"
      },
      {
       "w": "No, since the third quotient differs",
       "r": "State why.",
       "m": "R1",
       "rules": [
        [
         "Proportional relationship",
         "$y = kx$, where $k$ is the constant rate",
         "one constant $k$ is needed"
        ]
       ],
       "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
      },
      {
       "k": "A line from the origin through $(2, 5)$ passes below $(8, 21)$."
      }
     ],
     "ans": "No"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Change one coordinate of the third point so that all three fit.",
     "sol": [
      {
       "p": "Keep $x = 8$ and use $k = 2.5$."
      },
      {
       "w": "$2.5 \\times 8$",
       "r": "Multiply by the constant.",
       "m": "M1"
      },
      {
       "w": "$(8, 20)$",
       "r": "Write the corrected point.",
       "m": "A1",
       "rules": [
        [
         "Proportional relationship",
         "$y = kx$, where $k$ is the constant rate",
         "$k = 2.5$"
        ]
       ],
       "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
      },
      {
       "k": "$\\dfrac{20}{8}$ reduces to $\\dfrac52$."
      }
     ],
     "ans": "$(8, 20)$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g5-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Protein",
   "stem": "A $250$ g serving of yogurt has $9$ g of protein.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How much protein is in $600$ g?",
     "sol": [
      {
       "p": "Keep protein over yogurt on both sides."
      },
      {
       "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 5,-0.18 5,0.18 | seg 5,1.02 5,1.38 | name 5,1.9 9 | name 5,-0.7 250 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 x | name 12,-0.7 600 | name -2.37,1.2 protein (g) | name -2.37,0 yogurt (g)]]",
       "c": ""
      },
      {
       "w": "$\\dfrac{9}{250} = \\dfrac{x}{600}$",
       "r": "Write the proportion with $x$ for the protein.",
       "m": "M1"
      },
      {
       "w": "$x = 21.6$ g",
       "r": "Multiply both sides by $600$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "$c = 600$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "$600$ g is $2.4$ servings, and $2.4 \\times 9 = 21.6$."
      }
     ],
     "ans": "$21.6$ g"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How much yogurt gives $27$ g of protein?",
     "sol": [
      {
       "p": "$27$ g is a whole number of servings."
      },
      {
       "w": "$27 \\div 9 = 3$ servings",
       "r": "Compare the protein amounts.",
       "m": "M1"
      },
      {
       "w": "$750$ g",
       "r": "Multiply by the serving size.",
       "m": "A1"
      },
      {
       "k": "$750$ g holds three lots of $9$ g."
      }
     ],
     "ans": "$750$ g"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g5-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A ski slope",
   "stem": "A ski run drops $45$ m over a horizontal distance of $180$ m, at a steady angle.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope, going downhill from left to right.",
     "sol": [
      {
       "p": "A drop is a negative rise."
      },
      {
       "f": "[[geo auto 260 120 | poly 0,0 180,0 0,45 | side 0,0 0,45 45 m | side 180,0 0,0 180 m | rt 0,0 180,0 0,45]]",
       "c": "The run goes down from left to right, so the rise is negative."
      },
      {
       "w": "$\\dfrac{-45}{180}$",
       "r": "Put the change in height over the horizontal change.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "rise $-45$ over run $180$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$-0.25$",
       "r": "Reduce the fraction.",
       "m": "A1"
      },
      {
       "k": "Every $4$ m across loses $1$ m of height."
      }
     ],
     "ans": "$-0.25$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "At the same slope, how far does the run drop over $300$ m horizontally?",
     "sol": [
      {
       "p": "Multiply the slope by the horizontal distance."
      },
      {
       "w": "$-0.25 \\times 300$",
       "r": "Find the change in height.",
       "m": "M1"
      },
      {
       "w": "A drop of $75$ m",
       "r": "State it as a drop.",
       "m": "A1"
      },
      {
       "k": "$300$ m is five thirds of $180$ m, and five thirds of $45$ is $75$."
      }
     ],
     "ans": "$75$ m"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g5-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Rope",
   "stem": "The mass of a rope varies directly with its length. An $8$ m length has a mass of $1.4$ kg.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation for the mass $M$ of a length of $L$ meters.",
     "sol": [
      {
       "p": "Mass depends on length, so divide mass by length."
      },
      {
       "w": "$k = \\dfrac{1.4}{8} = 0.175$",
       "r": "Find the mass of one meter.",
       "m": "M1",
       "rules": [
        [
         "Direct variation",
         "$y = kx$, so $\\dfrac{y}{x} = k$",
         "$x = 8$, $y = 1.4$"
        ]
       ],
       "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
      },
      {
       "w": "$M = 0.175L$",
       "r": "Write the equation.",
       "m": "A1"
      },
      {
       "k": "Eight meters at $0.175$ kg each weigh $1.4$ kg."
      }
     ],
     "ans": "$M = 0.175L$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What length has a mass of $5.6$ kg?",
     "sol": [
      {
       "p": "Solve the equation for $L$."
      },
      {
       "w": "$5.6 = 0.175L$",
       "r": "Substitute the mass.",
       "m": "M1"
      },
      {
       "w": "$L = 32$ m",
       "r": "Divide by $0.175$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "divide by $0.175$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "$5.6$ is four times $1.4$, and $32$ is four times $8$."
      }
     ],
     "ans": "$32$ m"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "g5-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Running laps",
   "stem": "Maya runs $5$ laps of a $400$ m track in $8$ minutes at a steady speed.",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find her speed in meters per minute.",
     "sol": [
      {
       "p": "Find the total distance, then divide by the time."
      },
      {
       "w": "$5 \\times 400 \\div 8$",
       "r": "Total meters over minutes.",
       "m": "M1",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "$2000$ m over $8$ minutes"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "w": "$250$ m per minute",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Eight minutes at $250$ m give $2000$ m."
      }
     ],
     "ans": "$250$ m per minute"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How long would she take to run $3$ km at this speed?",
     "sol": [
      {
       "p": "Change kilometers to meters, then use the speed."
      },
      {
       "w": "$\\dfrac{250}{1} = \\dfrac{3000}{t}$",
       "r": "Write the proportion with $t$ for minutes.",
       "m": "M1"
      },
      {
       "w": "$t = 12$ minutes",
       "r": "Cross multiply and divide by $250$.",
       "m": "A1",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$a = 250$, $b = 1$, $c = 3000$, $d = t$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "k": "$12 \\times 250 = 3000$ m."
      }
     ],
     "ans": "$12$ minutes"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Sam runs $1.2$ km in $5$ minutes. Who is faster, and by how many meters each minute?",
     "sol": [
      {
       "p": "Put Sam's speed in the same units."
      },
      {
       "w": "$1200 \\div 5 = 240$",
       "r": "Find Sam's meters per minute.",
       "m": "M1",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "$1200$ m over $5$ minutes"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "w": "Maya is faster",
       "r": "Compare $250$ with $240$.",
       "m": "A1"
      },
      {
       "w": "by $10$ m per minute",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "In $5$ minutes Maya covers $1250$ m against $1200$ m."
      }
     ],
     "ans": "Maya, by $10$ m per minute"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    2,
    3
   ],
   "calc": false
  },
  {
   "id": "g5-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A download",
   "stem": "A download has $84$ MB after $6$ seconds and $196$ MB after $14$ seconds. It began at $0$ MB.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope of the graph of size against time.",
     "sol": [
      {
       "p": "Divide the change in size by the change in time."
      },
      {
       "f": "[[plot -1 17 -15 235 | step 2 50 | fn 14*x ; 0 16 | guide 6,84 14,84 | guide 14,84 14,196 | tag 10,84 s 8 | tag 14,140 e 112 | pt 6,84 nw (6, 84) | pt 14,196 nw (14, 196) | xl time (s) | yl size (MB)]]",
       "c": "Eight seconds across, $112$ MB up."
      },
      {
       "w": "$\\dfrac{196 - 84}{14 - 6}$",
       "r": "Treat the readings as points.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(6, 84)$ and $(14, 196)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$14$ MB per second",
       "r": "Reduce the fraction.",
       "m": "A1"
      },
      {
       "k": "Eight more seconds bring $112$ MB."
      }
     ],
     "ans": "$14$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Show that the size $S$ varies directly with the time $t$, and write the equation.",
     "sol": [
      {
       "p": "Both quotients $S \\div t$ must equal the slope."
      },
      {
       "w": "$\\dfrac{84}{6} = 14$ and $\\dfrac{196}{14} = 14$",
       "r": "Check the two readings.",
       "m": "M1"
      },
      {
       "w": "$S = 14t$",
       "r": "Write the equation.",
       "m": "A1",
       "rules": [
        [
         "Direct variation",
         "$y = kx$, so $\\dfrac{y}{x} = k$",
         "$k = 14$"
        ]
       ],
       "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
      },
      {
       "k": "The equation gives $0$ MB at the start, as stated."
      }
     ],
     "ans": "$S = 14t$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The file is $1050$ MB. How long does the whole download take?",
     "sol": [
      {
       "p": "Solve for the time."
      },
      {
       "w": "$1050 = 14t$",
       "r": "Substitute the size.",
       "m": "M1"
      },
      {
       "w": "$t = 75$ seconds",
       "r": "Divide by $14$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "divide by $14$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "$75 \\times 14 = 1050$ MB."
      }
     ],
     "ans": "$75$ seconds"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    4,
    5
   ],
   "calc": false
  }
 ]
};
