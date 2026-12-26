window.UNITS=window.UNITS||{};
window.UNITS.g6={
 "id": "g6",
 "no": 6,
 "title": "Percents",
 "pages": [
  {
   "n": 1,
   "title": "Percents, decimals and fractions",
   "skills": "Converting between percents, decimals and fractions; comparing",
   "topic": "Percents",
   "uses": [],
   "goal": "Change between the three forms and put numbers in order.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g6-p1-m1",
     "type": "mcq",
     "kind": "Percent to decimal",
     "stem": "What is $4.5\\%$ as a decimal?",
     "opts": [
      {
       "t": "$0.45$",
       "fb": "The point moves two places.",
       "ok": false,
       "y": "Moved it only one place."
      },
      {
       "t": "$0.045$",
       "fb": "Divide by $100$.",
       "ok": true
      },
      {
       "t": "$450$",
       "fb": "Divide, do not multiply.",
       "ok": false,
       "y": "Multiplied by $100$."
      },
      {
       "t": "$4.5$",
       "fb": "The percent sign means \"out of $100$\".",
       "ok": false,
       "y": "Dropped the sign."
      }
     ],
     "sol": [
      {
       "p": "Percent means out of $100$."
      },
      {
       "w": "$4.5 \\div 100 = 0.045$",
       "r": "Move the point two places left.",
       "rules": [
        [
         "Percent as a decimal",
         "$p\\% = \\dfrac{p}{100}$",
         "$p = 4.5$"
        ]
       ],
       "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
      },
      {
       "k": "$45$ parts in $1000$ is the same share."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p1-m2",
     "type": "mcq",
     "kind": "Fraction to percent",
     "stem": "What is $\\dfrac{7}{25}$ as a percent?",
     "opts": [
      {
       "t": "$25\\%$",
       "fb": "That is the bottom number.",
       "ok": false,
       "y": "Read the wrong part."
      },
      {
       "t": "$28\\%$",
       "fb": "$\\dfrac{7}{25} = \\dfrac{28}{100}$.",
       "ok": true
      },
      {
       "t": "$2.8\\%$",
       "fb": "Multiply the top and bottom by $4$, then read hundredths.",
       "ok": false,
       "y": "Slipped a place."
      },
      {
       "t": "$7\\%$",
       "fb": "The bottom must be $100$ first.",
       "ok": false,
       "y": "Used the top as the percent."
      }
     ],
     "sol": [
      {
       "p": "Change the denominator to $100$."
      },
      {
       "w": "$\\dfrac{7}{25} = \\dfrac{28}{100} = 28\\%$",
       "r": "Multiply the top and bottom by $4$.",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "$k = 4$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "k": "Twenty-five lots of $28\\%$ make $700\\%$, which is $7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p1-m3",
     "type": "mcq",
     "kind": "Order",
     "stem": "Which list is in order from least to greatest?",
     "opts": [
      {
       "t": "$\\dfrac13,\\; 0.3,\\; 35\\%$",
       "fb": "A third is a little more than three tenths.",
       "ok": false,
       "y": "Took $\\dfrac13$ as smaller."
      },
      {
       "t": "$35\\%,\\; \\dfrac13,\\; 0.3$",
       "fb": "That runs from greatest to least.",
       "ok": false,
       "y": "Reversed the order."
      },
      {
       "t": "$0.3,\\; \\dfrac13,\\; 35\\%$",
       "fb": "In decimals they are $0.3$, $0.33\\ldots$ and $0.35$.",
       "ok": true
      },
      {
       "t": "$0.3,\\; 35\\%,\\; \\dfrac13$",
       "fb": "A third is less than $35$ hundredths.",
       "ok": false,
       "y": "Misplaced the fraction."
      }
     ],
     "sol": [
      {
       "p": "Write all three as decimals."
      },
      {
       "w": "$0.3,\\; 0.333\\ldots,\\; 0.35$",
       "r": "Convert each number.",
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
       "k": "In percent they are $30$, $33.3$ and $35$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Three forms",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $0.064$ as a percent and as a fraction in simplest form.",
       "sol": [
        {
         "p": "Multiply by $100$ for the percent, and read the place value for the fraction."
        },
        {
         "w": "$0.064 = 6.4\\%$",
         "r": "Move the point two places right.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{64}{1000} = \\dfrac{8}{125}$",
         "r": "Write the thousandths and reduce by $8$.",
         "m": "A1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$k = 8$, used backwards"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "k": "Working back, $8$ parts out of $125$ is the decimal $0.064$ again."
        }
       ],
       "ans": "$6.4\\%$ and $\\dfrac{8}{125}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $135\\%$ as a decimal and as a mixed number.",
       "sol": [
        {
         "p": "More than $100\\%$ is more than one whole."
        },
        {
         "w": "$1.35$",
         "r": "Divide by $100$.",
         "m": "A1"
        },
        {
         "w": "$1\\dfrac{7}{20}$",
         "r": "Write the decimal part over $100$ and reduce.",
         "m": "A1",
         "rules": [
          [
           "Percent as a decimal",
           "$p\\% = \\dfrac{p}{100}$",
           "$p = 135$"
          ]
         ],
         "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
        },
        {
         "k": "$1\\dfrac{7}{20} = \\dfrac{27}{20}$, and $27 \\div 20 = 1.35$."
        }
       ],
       "ans": "$1.35$ and $1\\dfrac{7}{20}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g6-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Which tank is fullest?",
     "stem": "Tank A is $\\dfrac{19}{25}$ full, tank B is $74\\%$ full and tank C is $0.765$ full.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Order the tanks from fullest to emptiest.",
       "sol": [
        {
         "p": "Put every amount in the same form."
        },
        {
         "w": "$\\dfrac{19}{25} = 76\\%$",
         "r": "Change the amount for tank A.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$k = 4$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$0.765 = 76.5\\%$",
         "r": "Change the amount for tank C.",
         "m": "M1"
        },
        {
         "w": "C, A, B",
         "r": "Order the percents.",
         "m": "A1"
        },
        {
         "k": "The percents are $76.5$, $76$ and $74$."
        }
       ],
       "ans": "C, A, B"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How many percentage points are between the fullest and the emptiest?",
       "sol": [
        {
         "p": "Subtract the two percents."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 73 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 74 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 75 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 76 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 77 | seg 12,-0.15 12,0.15 | name 12,-0.65 78 | dot 2.4,0 | name 2.4,0.7 B | dot 7.2,0 | name 7.2,0.7 A | dot 8.4,0 | name 8.4,0.7 C]]",
         "c": "All three tanks as percents."
        },
        {
         "w": "$76.5 - 74 = 2.5$",
         "r": "Take the lowest from the highest.",
         "m": "A1"
        },
        {
         "k": "Adding $2.5$ to $74$ gives $76.5$."
        }
       ],
       "ans": "$2.5$ points"
      }
     ],
     "marks": 4
    },
    {
     "id": "g6-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A fraction of a fraction",
     "stem": "In a school, $\\dfrac38$ of the students walk. Of the rest, $40\\%$ take the bus and the others come by car.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "What percent of all students come by car?",
       "sol": [
        {
         "p": "Work out the part that does not walk, then take $60\\%$ of it."
        },
        {
         "w": "$1 - \\dfrac38 = \\dfrac58$",
         "r": "Find the rest after the walkers.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 320 110 | plain 0,0 4.5,0 4.5,2 0,2 | poly 4.5,0 7.5,0 7.5,2 4.5,2 | part 7.5,0 12,0 12,2 7.5,2 | name 2.25,1 walk 3/8 | name 6,1 bus | name 9.75,1 car | dim 4.5,2 12,2 the rest 5/8 | dim 12,0 7.5,0 60% of the rest | seg 8.25,3.275 8.25,3.275 | seg 9.75,-1.275 9.75,-1.275]]",
         "c": "Split the rest of the school, not the whole school."
        },
        {
         "w": "$\\dfrac58 \\times 0.6 = 0.375$",
         "r": "Take $60\\%$ of the rest, since $40\\%$ use the bus.",
         "m": "M1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$p = 60$, $w = \\dfrac58$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "w": "$37.5\\%$",
         "r": "Change the decimal to a percent.",
         "m": "A1"
        },
        {
         "k": "Walkers $37.5\\%$, bus $25\\%$ and car $37.5\\%$ total $100\\%$."
        }
       ],
       "ans": "$37.5\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "If $240$ students walk, how many students are in the school?",
       "sol": [
        {
         "p": "The $240$ walkers are $\\dfrac38$ of the school."
        },
        {
         "w": "$\\dfrac38 n = 240$",
         "r": "Write an equation with $n$ students in all.",
         "m": "M1"
        },
        {
         "w": "$n = 640$",
         "r": "Multiply by $\\dfrac83$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying both sides",
           "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
           "$c = \\dfrac83$"
          ]
         ],
         "y": "Equal amounts stay equal when both are scaled in the same way."
        },
        {
         "k": "Three eighths of $640$ is $3 \\times 80$."
        }
       ],
       "ans": "$640$ students"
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
   "title": "The percent proportion",
   "skills": "Solving percent problems with a proportion",
   "topic": "Percents",
   "uses": [
    1
   ],
   "goal": "Set the part over the whole equal to the percent over 100.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g6-p2-m1",
     "type": "mcq",
     "kind": "Set up",
     "stem": "Which proportion answers \"$18$ is what percent of $45$?\"",
     "opts": [
      {
       "t": "$\\dfrac{45}{18} = \\dfrac{p}{100}$",
       "fb": "The whole goes on the bottom.",
       "ok": false,
       "y": "Turned the fraction over."
      },
      {
       "t": "$\\dfrac{p}{45} = \\dfrac{18}{100}$",
       "fb": "The percent sits over $100$.",
       "ok": false,
       "y": "Treated $18$ as the percent."
      },
      {
       "t": "$\\dfrac{18}{100} = \\dfrac{p}{45}$",
       "fb": "$100$ goes with the percent.",
       "ok": false,
       "y": "Paired $18$ with $100$."
      },
      {
       "t": "$\\dfrac{18}{45} = \\dfrac{p}{100}$",
       "fb": "The part is $18$ and the whole is $45$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Decide which number is the part and which is the whole."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 1.2,0 1.2,1.1 0,1.1 | part 1.2,0 2.4,0 2.4,1.1 1.2,1.1 | part 2.4,0 3.6,0 3.6,1.1 2.4,1.1 | part 3.6,0 4.8,0 4.8,1.1 3.6,1.1 | plain 4.8,0 6,0 6,1.1 4.8,1.1 | plain 6,0 7.2,0 7.2,1.1 6,1.1 | plain 7.2,0 8.4,0 8.4,1.1 7.2,1.1 | plain 8.4,0 9.6,0 9.6,1.1 8.4,1.1 | plain 9.6,0 10.8,0 10.8,1.1 9.6,1.1 | plain 10.8,0 12,0 12,1.1 10.8,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 4.8,-0.25 4.8,1.35 | name 4.8,1.85 p% | name 4.8,-0.8 18 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 45]]",
       "c": "The part is above $p\\%$ and the whole is above $100\\%$."
      },
      {
       "w": "$\\dfrac{18}{45} = \\dfrac{p}{100}$",
       "r": "Part over whole equals percent over $100$.",
       "rules": [
        [
         "Percent proportion",
         "$\\dfrac{a}{w} = \\dfrac{p}{100}$, where $a$ is the part, $w$ the whole and $p$ the percent",
         "$a = 18$, $w = 45$"
        ]
       ],
       "y": "Both sides give the part as a share of the whole, one out of the whole and one out of $100$."
      },
      {
       "k": "It gives $p = 40$, and $40\\%$ of $45$ is $18$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p2-m2",
     "type": "mcq",
     "kind": "Find the part",
     "stem": "What is $15\\%$ of $60$?",
     "opts": [
      {
       "t": "$4$",
       "fb": "That divides $60$ by $15$.",
       "ok": false,
       "y": "Divided the two numbers."
      },
      {
       "t": "$9$",
       "fb": "$\\dfrac{15}{100} \\times 60$.",
       "ok": true
      },
      {
       "t": "$900$",
       "fb": "Divide by $100$ at the end.",
       "ok": false,
       "y": "Forgot the hundred."
      },
      {
       "t": "$25$",
       "fb": "That is $15$ as a percent of $60$.",
       "ok": false,
       "y": "Swapped the question."
      }
     ],
     "sol": [
      {
       "p": "The unknown is the part."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 1.8,0 1.8,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 1.8,-0.25 1.8,1.35 | name 1.8,1.85 15% | name 1.8,-0.8 a | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 60]]",
       "c": "The part $a$ is a little more than one tenth of $60$."
      },
      {
       "w": "$\\dfrac{a}{60} = \\dfrac{15}{100}$, so $a = 9$",
       "r": "Solve for the part $a$.",
       "rules": [
        [
         "Percent proportion",
         "$\\dfrac{a}{w} = \\dfrac{p}{100}$, where $a$ is the part, $w$ the whole and $p$ the percent",
         "$p = 15$, $w = 60$"
        ]
       ],
       "y": "Both sides give the part as a share of the whole, one out of the whole and one out of $100$."
      },
      {
       "k": "$10\\%$ is $6$ and $5\\%$ is $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p2-m3",
     "type": "mcq",
     "kind": "Find the whole",
     "stem": "$24$ is $30\\%$ of what number?",
     "hint": "estimate",
     "opts": [
      {
       "t": "$80$",
       "fb": "$24 \\times \\dfrac{100}{30}$.",
       "ok": true
      },
      {
       "t": "$54$",
       "fb": "A percent cannot be added to a number.",
       "ok": false,
       "y": "Added $30$ to $24$."
      },
      {
       "t": "$72$",
       "fb": "$24$ is $30\\%$, so the whole is more than three times as big.",
       "ok": false,
       "y": "Multiplied by $3$."
      },
      {
       "t": "$7.2$",
       "fb": "That takes $30\\%$ of $24$.",
       "ok": false,
       "y": "Found a part, not the whole."
      }
     ],
     "sol": [
      {
       "p": "The whole $w$ is the unknown."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 1.2,0 1.2,1.1 0,1.1 | part 1.2,0 2.4,0 2.4,1.1 1.2,1.1 | part 2.4,0 3.6,0 3.6,1.1 2.4,1.1 | plain 3.6,0 4.8,0 4.8,1.1 3.6,1.1 | plain 4.8,0 6,0 6,1.1 4.8,1.1 | plain 6,0 7.2,0 7.2,1.1 6,1.1 | plain 7.2,0 8.4,0 8.4,1.1 7.2,1.1 | plain 8.4,0 9.6,0 9.6,1.1 8.4,1.1 | plain 9.6,0 10.8,0 10.8,1.1 9.6,1.1 | plain 10.8,0 12,0 12,1.1 10.8,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 3.6,-0.25 3.6,1.35 | name 3.6,1.85 30% | name 3.6,-0.8 24 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 w]]",
       "c": "Three of the ten parts make $24$. The whole is $w$."
      },
      {
       "w": "$\\dfrac{24}{w} = \\dfrac{30}{100}$, so $w = 80$",
       "r": "Solve for the whole $w$.",
       "rules": [
        [
         "Percent proportion",
         "$\\dfrac{a}{w} = \\dfrac{p}{100}$, where $a$ is the part, $w$ the whole and $p$ the percent",
         "$a = 24$, $p = 30$"
        ]
       ],
       "y": "Both sides give the part as a share of the whole, one out of the whole and one out of $100$."
      },
      {
       "k": "Three tenths of $80$ makes $24$, the number we started with."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two percent questions",
     "stem": "",
     "hint": "estimate",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$45$ is what percent of $180$?",
       "sol": [
        {
         "p": "The part is $45$ and the whole is $180$."
        },
        {
         "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 3,0 3,1.1 0,1.1 | plain 3,0 6,0 6,1.1 3,1.1 | plain 6,0 9,0 9,1.1 6,1.1 | plain 9,0 12,0 12,1.1 9,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 3,-0.25 3,1.35 | name 3,1.85 p% | name 3,-0.8 45 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 180]]",
         "c": "Let $p$ be the percent."
        },
        {
         "w": "$\\dfrac{45}{180} = \\dfrac{p}{100}$",
         "r": "Write the proportion.",
         "m": "M1",
         "rules": [
          [
           "Percent proportion",
           "$\\dfrac{a}{w} = \\dfrac{p}{100}$, where $a$ is the part, $w$ the whole and $p$ the percent",
           "$a = 45$, $w = 180$"
          ]
         ],
         "y": "Both sides give the part as a share of the whole, one out of the whole and one out of $100$."
        },
        {
         "w": "$p = 25$, so $25\\%$",
         "r": "Multiply both sides by $100$.",
         "m": "A1"
        },
        {
         "k": "Four lots of $45$ rebuild the whole of $180$."
        }
       ],
       "ans": "$25\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What is $120\\%$ of $35$?",
       "sol": [
        {
         "p": "More than $100\\%$ gives more than the whole."
        },
        {
         "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 10,0 10,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 10,-0.25 10,1.35 | name 9.985,1.85 100% | name 9.985,-0.8 35 | seg 12,-0.25 12,1.35 | name 12.015,1.85 120% | name 12.015,-0.8 a]]",
         "c": "The answer $a$ is more than the whole, $35$."
        },
        {
         "w": "$\\dfrac{a}{35} = \\dfrac{120}{100}$",
         "r": "Write the proportion for the part $a$.",
         "m": "M1",
         "rules": [
          [
           "Percent proportion",
           "$\\dfrac{a}{w} = \\dfrac{p}{100}$, where $a$ is the part, $w$ the whole and $p$ the percent",
           "$p = 120$, $w = 35$"
          ]
         ],
         "y": "Both sides give the part as a share of the whole, one out of the whole and one out of $100$."
        },
        {
         "w": "$a = 42$",
         "r": "Multiply by $35$.",
         "m": "A1"
        },
        {
         "k": "$35$ plus a fifth of $35$ is $35 + 7$."
        }
       ],
       "ans": "$42$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g6-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A survey",
     "stem": "In a survey of $240$ people, $84$ chose swimming.",
     "hint": "estimate",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What percent chose swimming?",
       "sol": [
        {
         "p": "Use the number who chose it as the part."
        },
        {
         "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 4.2,0 4.2,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 4.2,-0.25 4.2,1.35 | name 4.2,1.85 p% | name 4.2,-0.8 84 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 240]]",
         "c": "Let $p$ be the percent."
        },
        {
         "w": "$\\dfrac{84}{240} = \\dfrac{p}{100}$",
         "r": "Write the proportion.",
         "m": "M1",
         "rules": [
          [
           "Percent proportion",
           "$\\dfrac{a}{w} = \\dfrac{p}{100}$, where $a$ is the part, $w$ the whole and $p$ the percent",
           "$a = 84$, $w = 240$"
          ]
         ],
         "y": "Both sides give the part as a share of the whole, one out of the whole and one out of $100$."
        },
        {
         "w": "$p = 35$, so $35\\%$",
         "r": "Solve for $p$.",
         "m": "A1"
        },
        {
         "k": "Taking $35\\%$ of the whole group returns the $84$ swimmers."
        }
       ],
       "ans": "$35\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$45\\%$ of the same group chose cycling. How many more chose cycling than swimming?",
       "sol": [
        {
         "p": "Find the number for cycling first."
        },
        {
         "w": "$0.45 \\times 240 = 108$",
         "r": "Find $45\\%$ of the group.",
         "m": "M1"
        },
        {
         "w": "$108 - 84 = 24$",
         "r": "Subtract the swimmers.",
         "m": "A1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$p = 45$, $w = 240$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "k": "The difference of $10\\%$ points of $240$ is $24$."
        }
       ],
       "ans": "$24$ people"
      }
     ],
     "marks": 4
    },
    {
     "id": "g6-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Working backward",
     "stem": "After spending $35\\%$ of her savings, Lin has $\\$52$ left.",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find her savings before she spent any money.",
       "sol": [
        {
         "p": "What is left is $65\\%$ of the start."
        },
        {
         "w": "$100\\% - 35\\% = 65\\%$",
         "r": "Find the share that remains.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 7.8,0 7.8,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 7.8,-0.25 7.8,1.35 | name 7.8,1.85 65% | name 7.8,-0.8 52 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 w]]",
         "c": "The $\\$52$ is the $65\\%$ that is left. The whole savings are $w$."
        },
        {
         "w": "$\\dfrac{52}{w} = \\dfrac{65}{100}$",
         "r": "Write the proportion for the whole $w$.",
         "m": "M1",
         "rules": [
          [
           "Percent proportion",
           "$\\dfrac{a}{w} = \\dfrac{p}{100}$, where $a$ is the part, $w$ the whole and $p$ the percent",
           "$a = 52$, $p = 65$"
          ]
         ],
         "y": "Both sides give the part as a share of the whole, one out of the whole and one out of $100$."
        },
        {
         "w": "$w = 80$",
         "r": "Cross multiply and divide.",
         "m": "A1"
        },
        {
         "k": "Spending $35\\%$ of the answer removes $\\$28$ and leaves $\\$52$."
        }
       ],
       "ans": "$\\$80$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How much did she spend?",
       "sol": [
        {
         "p": "Spent money is the start less what remains."
        },
        {
         "w": "$80 - 52$",
         "r": "Subtract what is left.",
         "m": "M1"
        },
        {
         "w": "$\\$28$",
         "r": "Work out the difference.",
         "m": "A1"
        },
        {
         "k": "The amount spent, $\\$28$, is $0.35$ of the starting $\\$80$, as given."
        }
       ],
       "ans": "$\\$28$"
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
   "title": "The percent equation",
   "skills": "Solving percent problems with an equation",
   "topic": "Percents",
   "uses": [
    2
   ],
   "goal": "Write \"part = percent × whole\" and solve.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g6-p3-m1",
     "type": "mcq",
     "kind": "Equation",
     "stem": "Which equation answers \"what percent of $50$ is $12$?\"",
     "opts": [
      {
       "t": "$50 = 12p$",
       "fb": "The part comes before the whole.",
       "ok": false,
       "y": "Swapped the two."
      },
      {
       "t": "$12 = 50p$",
       "fb": "The percent $p$ is a decimal times the whole.",
       "ok": true
      },
      {
       "t": "$p = 12 \\times 50$",
       "fb": "The percent is part over whole.",
       "ok": false,
       "y": "Multiplied the two numbers."
      },
      {
       "t": "$12p = 50$",
       "fb": "The whole is multiplied by the percent.",
       "ok": false,
       "y": "Attached $p$ to the part."
      }
     ],
     "sol": [
      {
       "p": "Use $p$ for the percent written as a decimal."
      },
      {
       "w": "$12 = p \\times 50$",
       "r": "Write part equals percent times whole.",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$a = 12$, $w = 50$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "It gives $p = 0.24$, and $24\\%$ of $50$ is $12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p3-m2",
     "type": "mcq",
     "kind": "Part",
     "stem": "What is $7.5\\%$ of $200$?",
     "hint": "estimate",
     "opts": [
      {
       "t": "$26.7$",
       "fb": "A percent of a number is found by multiplying.",
       "ok": false,
       "y": "Divided $200$ by $7.5$."
      },
      {
       "t": "$150$",
       "fb": "The percent is $0.075$, not $0.75$.",
       "ok": false,
       "y": "Slipped one place."
      },
      {
       "t": "$15$",
       "fb": "$0.075 \\times 200$.",
       "ok": true
      },
      {
       "t": "$1.5$",
       "fb": "That takes $0.75\\%$.",
       "ok": false,
       "y": "Slipped the other way."
      }
     ],
     "sol": [
      {
       "p": "Change the percent to a decimal and multiply."
      },
      {
       "w": "$0.075 \\times 200 = 15$",
       "r": "Multiply.",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 7.5$, $w = 200$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "One percent of $200$ is $2$, and seven and a half of those make $15$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p3-m3",
     "type": "mcq",
     "kind": "Whole",
     "stem": "$18 = 0.6w$. What is $w$?",
     "opts": [
      {
       "t": "$3$",
       "fb": "Divide by $0.6$, not by $6$.",
       "ok": false,
       "y": "Dropped the decimal point."
      },
      {
       "t": "$10.8$",
       "fb": "That is $60\\%$ of $18$.",
       "ok": false,
       "y": "Multiplied instead of dividing."
      },
      {
       "t": "$17.4$",
       "fb": "Divide to undo the multiplication.",
       "ok": false,
       "y": "Subtracted $0.6$."
      },
      {
       "t": "$30$",
       "fb": "$18 \\div 0.6$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Divide both sides by the number next to $w$."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 1.2,0 1.2,1.1 0,1.1 | part 1.2,0 2.4,0 2.4,1.1 1.2,1.1 | part 2.4,0 3.6,0 3.6,1.1 2.4,1.1 | part 3.6,0 4.8,0 4.8,1.1 3.6,1.1 | part 4.8,0 6,0 6,1.1 4.8,1.1 | part 6,0 7.2,0 7.2,1.1 6,1.1 | plain 7.2,0 8.4,0 8.4,1.1 7.2,1.1 | plain 8.4,0 9.6,0 9.6,1.1 8.4,1.1 | plain 9.6,0 10.8,0 10.8,1.1 9.6,1.1 | plain 10.8,0 12,0 12,1.1 10.8,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 7.2,-0.25 7.2,1.35 | name 7.2,1.85 60% | name 7.2,-0.8 18 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 w]]",
       "c": "Six of the ten parts make $18$. The whole is $w$."
      },
      {
       "w": "$w = 18 \\div 0.6 = 30$",
       "r": "Divide by $0.6$.",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "divide by $0.6$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "Putting $30$ back into the left side returns $18$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use the equation",
     "stem": "",
     "hint": "estimate",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What percent of $64$ is $16$?",
       "sol": [
        {
         "p": "Put $p$ in front of the whole."
        },
        {
         "w": "$16 = 64p$",
         "r": "Write the equation.",
         "m": "M1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$a = 16$, $w = 64$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "w": "$p = 0.25$, so $25\\%$",
         "r": "Divide by $64$.",
         "m": "A1"
        },
        {
         "k": "Sixteen fits into sixty-four four times, so it is one quarter."
        }
       ],
       "ans": "$25\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$36$ is $45\\%$ of what number?",
       "sol": [
        {
         "p": "The unknown is the whole."
        },
        {
         "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 5.4,0 5.4,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 5.4,-0.25 5.4,1.35 | name 5.4,1.85 45% | name 5.4,-0.8 36 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 w]]",
         "c": ""
        },
        {
         "w": "$36 = 0.45w$",
         "r": "Write the equation.",
         "m": "M1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$a = 36$, $p = 45$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "w": "$w = 80$",
         "r": "Divide by $0.45$.",
         "m": "A1"
        },
        {
         "k": "Reversing the step, $0.45$ times $80$ gives back $36$."
        }
       ],
       "ans": "$80$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g6-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Marks on a test",
     "stem": "A test has $60$ marks, and Ravi needs $70\\%$ to pass.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many marks does he need?",
       "sol": [
        {
         "p": "The pass mark is the part."
        },
        {
         "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 1.2,0 1.2,1.1 0,1.1 | part 1.2,0 2.4,0 2.4,1.1 1.2,1.1 | part 2.4,0 3.6,0 3.6,1.1 2.4,1.1 | part 3.6,0 4.8,0 4.8,1.1 3.6,1.1 | part 4.8,0 6,0 6,1.1 4.8,1.1 | part 6,0 7.2,0 7.2,1.1 6,1.1 | part 7.2,0 8.4,0 8.4,1.1 7.2,1.1 | plain 8.4,0 9.6,0 9.6,1.1 8.4,1.1 | plain 9.6,0 10.8,0 10.8,1.1 9.6,1.1 | plain 10.8,0 12,0 12,1.1 10.8,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 8.4,-0.25 8.4,1.35 | name 8.4,1.85 70% | name 8.4,-0.8 ? | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 60]]",
         "c": ""
        },
        {
         "w": "$0.7 \\times 60$",
         "r": "Take $70\\%$ of the total.",
         "m": "M1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$p = 70$, $w = 60$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "w": "$42$ marks",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "$7$ tenths of $60$ is $7 \\times 6$."
        }
       ],
       "ans": "$42$ marks"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "He scores $39$ marks. What percent is that, and does he pass?",
       "sol": [
        {
         "p": "Find his share of the total and compare with $70\\%$."
        },
        {
         "w": "$39 \\div 60 = 0.65$",
         "r": "Divide his marks by the total.",
         "m": "M1"
        },
        {
         "w": "$65\\%$, so he does not pass",
         "r": "Compare with $70\\%$.",
         "m": "R1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$a = 39$, $w = 60$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "k": "He is $3$ marks short of $42$."
        }
       ],
       "ans": "$65\\%$, no"
      }
     ],
     "marks": 4
    },
    {
     "id": "g6-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Percent of a percent",
     "stem": "In a club of $150$ members, $60\\%$ are students. Of the students, $20\\%$ play chess.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many students play chess?",
       "sol": [
        {
         "p": "Take one percent after the other."
        },
        {
         "w": "$0.6 \\times 150 = 90$ students",
         "r": "Find the number of students.",
         "m": "M1"
        },
        {
         "w": "$0.2 \\times 90 = 18$",
         "r": "Take $20\\%$ of the students.",
         "m": "A1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$p = 20$, $w = 90$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "k": "$18$ is one fifth of $90$."
        }
       ],
       "ans": "$18$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What percent of all members are students who play chess?",
       "sol": [
        {
         "p": "Compare the answer with the whole club."
        },
        {
         "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 1.44,0 1.44,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 1.44,-0.25 1.44,1.35 | name 1.44,1.85 ? | name 1.44,-0.8 18 | seg 7.2,-0.25 7.2,1.35 | name 7.2,1.85 60% | name 7.2,-0.8 90 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 150]]",
         "c": "The chess players are a part of the students, who are a part of the club."
        },
        {
         "w": "$\\dfrac{18}{150} = 0.12$",
         "r": "Divide by all members.",
         "m": "M1"
        },
        {
         "w": "$12\\%$",
         "r": "Change to a percent.",
         "m": "A1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$a = 18$, $w = 150$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "k": "Multiplying the two shares, $0.2$ by $0.6$, gives $0.12$ too."
        }
       ],
       "ans": "$12\\%$"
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
   "title": "Percent of change",
   "skills": "Percent increase and decrease",
   "topic": "Percents",
   "uses": [
    3
   ],
   "goal": "Compare a change with the starting amount.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g6-p4-m1",
     "type": "mcq",
     "kind": "Increase",
     "stem": "A price rises from $\\$40$ to $\\$46$. What is the percent increase?",
     "opts": [
      {
       "t": "$13\\%$",
       "fb": "Divide by the starting price.",
       "ok": false,
       "y": "Divided by the new price."
      },
      {
       "t": "$15\\%$",
       "fb": "$6 \\div 40 = 0.15$.",
       "ok": true
      },
      {
       "t": "$115\\%$",
       "fb": "That is the new price as a percent of the old.",
       "ok": false,
       "y": "Forgot to take the change."
      },
      {
       "t": "$6\\%$",
       "fb": "The change is dollars, not percent.",
       "ok": false,
       "y": "Used the change as the percent."
      }
     ],
     "sol": [
      {
       "p": "Find the change and divide by the old price."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 10.435,0 10.435,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 10.435,-0.25 10.435,1.35 | name 10.412,1.85 100% | name 10.412,-0.8 40 | seg 12,-0.25 12,1.35 | name 12.022,1.85 ? | name 12.022,-0.8 46]]",
       "c": "The increase is compared with the original $40$."
      },
      {
       "w": "$\\dfrac{46 - 40}{40} = 0.15$",
       "r": "Put in the change over the original.",
       "rules": [
        [
         "Percent of change",
         "$\\dfrac{\\text{amount of change}}{\\text{original amount}} \\times 100$",
         "change $6$, original $40$"
        ]
       ],
       "y": "The change is measured against where it started, so the same change counts for more on a small amount."
      },
      {
       "k": "The increase of $6$ dollars matches fifteen hundredths of $40$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p4-m2",
     "type": "mcq",
     "kind": "Decrease",
     "stem": "A tree lost leaves and the count fell from $500$ to $420$. What is the percent decrease?",
     "opts": [
      {
       "t": "$16\\%$",
       "fb": "$80 \\div 500$.",
       "ok": true
      },
      {
       "t": "$80\\%$",
       "fb": "$80$ is the number of leaves lost.",
       "ok": false,
       "y": "Used the change as the percent."
      },
      {
       "t": "$84\\%$",
       "fb": "That is what remains.",
       "ok": false,
       "y": "Gave the percent left."
      },
      {
       "t": "$19\\%$",
       "fb": "Divide by the first count.",
       "ok": false,
       "y": "Divided by $420$."
      }
     ],
     "sol": [
      {
       "p": "The change is compared with where it started."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 10.08,0 10.08,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 10.08,-0.25 10.08,1.35 | name 10.08,1.85 ? | name 10.08,-0.8 420 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 500]]",
       "c": "The decrease is compared with the original $500$."
      },
      {
       "w": "$\\dfrac{500 - 420}{500} = 0.16$",
       "r": "Subtract, then divide by the original.",
       "rules": [
        [
         "Percent of change",
         "$\\dfrac{\\text{amount of change}}{\\text{original amount}} \\times 100$",
         "change $80$, original $500$"
        ]
       ],
       "y": "The change is measured against where it started, so the same change counts for more on a small amount."
      },
      {
       "k": "$500$ less $16\\%$ of it is $420$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p4-m3",
     "type": "mcq",
     "kind": "New value",
     "stem": "A $\\$70$ jacket goes up by $20\\%$. What is the new price?",
     "opts": [
      {
       "t": "$\\$84$",
       "fb": "$70 \\times 1.2$.",
       "ok": true
      },
      {
       "t": "$\\$14$",
       "fb": "That is only the increase.",
       "ok": false,
       "y": "Stopped before adding."
      },
      {
       "t": "$\\$90$",
       "fb": "Add a share of the price, not $20$ dollars.",
       "ok": false,
       "y": "Added $20$."
      },
      {
       "t": "$\\$56$",
       "fb": "An increase makes the price larger.",
       "ok": false,
       "y": "Took $20\\%$ off."
      }
     ],
     "sol": [
      {
       "p": "The new price is the old price plus $20\\%$ of it."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 10,0 10,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 10,-0.25 10,1.35 | name 9.985,1.85 100% | name 9.985,-0.8 70 | seg 12,-0.25 12,1.35 | name 12.015,1.85 120% | name 12.015,-0.8 ?]]",
       "c": "The new price is the whole bar, $20\\%$ longer than the original."
      },
      {
       "w": "$70 + 0.2 \\times 70 = 84$",
       "r": "Add the increase.",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 20$, $w = 70$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "$14$ more on $70$ is a fifth more."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two changes",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A class grows from $24$ to $30$ students. Find the percent increase.",
       "sol": [
        {
         "p": "Use the change over the starting number."
        },
        {
         "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 9.6,0 9.6,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 9.6,-0.25 9.6,1.35 | name 9.6,1.85 100% | name 9.6,-0.8 24 | seg 12,-0.25 12,1.35 | name 12,1.85 ? | name 12,-0.8 30]]",
         "c": ""
        },
        {
         "w": "$\\dfrac{30 - 24}{24}$",
         "r": "Set up the fraction.",
         "m": "M1",
         "rules": [
          [
           "Percent of change",
           "$\\dfrac{\\text{amount of change}}{\\text{original amount}} \\times 100$",
           "change $6$, original $24$"
          ]
         ],
         "y": "The change is measured against where it started, so the same change counts for more on a small amount."
        },
        {
         "w": "$25\\%$",
         "r": "Change $0.25$ to a percent.",
         "m": "A1"
        },
        {
         "k": "The class gained $6$, and six is one quarter of the first count."
        }
       ],
       "ans": "$25\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A tank level drops from $80$ cm to $68$ cm. Find the percent decrease.",
       "sol": [
        {
         "p": "A drop is a decrease, measured against $80$."
        },
        {
         "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 10.2,0 10.2,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 10.2,-0.25 10.2,1.35 | name 10.2,1.85 ? | name 10.2,-0.8 68 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 80]]",
         "c": ""
        },
        {
         "w": "$\\dfrac{80 - 68}{80}$",
         "r": "Set up the fraction.",
         "m": "M1",
         "rules": [
          [
           "Percent of change",
           "$\\dfrac{\\text{amount of change}}{\\text{original amount}} \\times 100$",
           "change $12$, original $80$"
          ]
         ],
         "y": "The change is measured against where it started, so the same change counts for more on a small amount."
        },
        {
         "w": "$15\\%$",
         "r": "Change $0.15$ to a percent.",
         "m": "A1"
        },
        {
         "k": "The drop of $12$ cm equals $0.15$ times the first height."
        }
       ],
       "ans": "$15\\%$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g6-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Attendance",
     "stem": "Attendance at a club was $160$ last year. This year it is $12.5\\%$ higher.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find this year's attendance.",
       "sol": [
        {
         "p": "Add the increase to the old number."
        },
        {
         "w": "$0.125 \\times 160 = 20$",
         "r": "Find the increase.",
         "m": "M1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$p = 12.5$, $w = 160$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "w": "$180$",
         "r": "Add it to $160$.",
         "m": "A1"
        },
        {
         "k": "$12.5\\%$ is one eighth, and an eighth of $160$ is $20$."
        }
       ],
       "ans": "$180$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Next year it falls back to $160$. Find the percent decrease.",
       "sol": [
        {
         "p": "The starting amount for this change is now $180$."
        },
        {
         "w": "$\\dfrac{20}{180}$",
         "r": "Divide the drop by $180$.",
         "m": "M1",
         "rules": [
          [
           "Percent of change",
           "$\\dfrac{\\text{amount of change}}{\\text{original amount}} \\times 100$",
           "change $20$, original $180$"
          ]
         ],
         "y": "The change is measured against where it started, so the same change counts for more on a small amount."
        },
        {
         "w": "about $11.1\\%$",
         "r": "Change to a percent.",
         "m": "A1"
        },
        {
         "k": "Taking the found percent of the new figure gives back about $20$."
        }
       ],
       "ans": "about $11.1\\%$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g6-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Up then down",
     "stem": "A price of $\\$200$ rises by $10\\%$ and then falls by $10\\%$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the final price.",
       "sol": [
        {
         "p": "The second percent is taken from the new price."
        },
        {
         "f": "[[bars 200 220 198 | start after_rise after_fall | yl Price | vals]]",
         "c": "The fall is $10\\%$ of a taller bar, so it is bigger than the rise."
        },
        {
         "w": "$200 \\times 1.10 = 220$",
         "r": "Apply the rise.",
         "m": "M1"
        },
        {
         "w": "$220 \\times 0.90 = 198$",
         "r": "Apply the fall.",
         "m": "A1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$p = 10$, taken from each new price"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "k": "The rise added $20$ and the fall removed $22$."
        }
       ],
       "ans": "$\\$198$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Explain why the price does not return to $\\$200$, and state the overall percent change.",
       "sol": [
        {
         "p": "Compare the two bases of the percents."
        },
        {
         "w": "The fall is taken from a larger price than the rise was",
         "r": "Give the reason.",
         "m": "R1"
        },
        {
         "w": "A $1\\%$ decrease",
         "r": "Compare $198$ with $200$.",
         "m": "A1",
         "rules": [
          [
           "Percent of change",
           "$\\dfrac{\\text{amount of change}}{\\text{original amount}} \\times 100$",
           "change $2$, original $200$"
          ]
         ],
         "y": "The change is measured against where it started, so the same change counts for more on a small amount."
        },
        {
         "k": "$2$ is one hundredth of $200$."
        }
       ],
       "ans": "A $1\\%$ decrease"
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
   "title": "Discounts and markups",
   "skills": "Discounts, sale prices and markups",
   "topic": "Percents",
   "uses": [
    4
   ],
   "goal": "Take a percent off a price, or add a percent to a cost.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g6-p5-m1",
     "type": "mcq",
     "kind": "Sale price",
     "stem": "A $\\$45$ bag has a $20\\%$ discount. What is the sale price?",
     "opts": [
      {
       "t": "$\\$9$",
       "fb": "That is the discount.",
       "ok": false,
       "y": "Stopped before subtracting."
      },
      {
       "t": "$\\$36$",
       "fb": "$45 - 9$.",
       "ok": true
      },
      {
       "t": "$\\$54$",
       "fb": "A discount lowers the price.",
       "ok": false,
       "y": "Added the discount."
      },
      {
       "t": "$\\$25$",
       "fb": "Take $20\\%$ of the price, not $20$ dollars.",
       "ok": false,
       "y": "Subtracted $20$."
      }
     ],
     "sol": [
      {
       "p": "Find the discount and subtract it."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 9.6,0 9.6,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 9.6,-0.25 9.6,1.35 | name 9.6,1.85 80% | name 9.6,-0.8 ? | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 45]]",
       "c": "Taking off $20\\%$ leaves $80\\%$."
      },
      {
       "w": "$45 - 0.2 \\times 45 = 36$",
       "r": "Subtract $20\\%$ of the price.",
       "rules": [
        [
         "Discount",
         "$\\text{sale price} = \\text{original price} - \\text{discount}$, with discount $=$ rate $\\times$ original price",
         "rate $20\\%$, original $45$"
        ]
       ],
       "y": "The percent taken off is a share of the starting price."
      },
      {
       "k": "$36$ is $80\\%$ of $45$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p5-m2",
     "type": "mcq",
     "kind": "Markup",
     "stem": "A shop buys a lamp for $\\$24$ and marks it up by $50\\%$. What is the selling price?",
     "opts": [
      {
       "t": "$\\$74$",
       "fb": "Add half of $24$, not $50$ dollars.",
       "ok": false,
       "y": "Added $50$."
      },
      {
       "t": "$\\$48$",
       "fb": "That is a markup of $100\\%$.",
       "ok": false,
       "y": "Doubled the cost."
      },
      {
       "t": "$\\$12$",
       "fb": "That is the markup alone.",
       "ok": false,
       "y": "Stopped early."
      },
      {
       "t": "$\\$36$",
       "fb": "$24 + 12$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Markup is added to what the shop paid."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 8,0 8,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 8,-0.25 8,1.35 | name 8,1.85 100% | name 8,-0.8 24 | seg 12,-0.25 12,1.35 | name 12,1.85 150% | name 12,-0.8 ?]]",
       "c": "The markup is added to the cost."
      },
      {
       "w": "$24 + 0.5 \\times 24 = 36$",
       "r": "Add $50\\%$ of the cost.",
       "rules": [
        [
         "Markup",
         "$\\text{selling price} = \\text{cost} + \\text{markup}$, with markup $=$ rate $\\times$ cost",
         "rate $50\\%$, cost $24$"
        ]
       ],
       "y": "A shop adds a share of what it paid to cover its costs."
      },
      {
       "k": "$36$ is one and a half lots of $24$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p5-m3",
     "type": "mcq",
     "kind": "Find the original",
     "stem": "A sale price is $\\$51$ after a $15\\%$ discount. What was the original price?",
     "hint": "unknown",
     "opts": [
      {
       "t": "$\\$43.35$",
       "fb": "The original price is larger than the sale price.",
       "ok": false,
       "y": "Took another $15\\%$ off."
      },
      {
       "t": "$\\$66$",
       "fb": "Subtracting dollars is not a percent.",
       "ok": false,
       "y": "Added $15$ dollars."
      },
      {
       "t": "$\\$58.65$",
       "fb": "Adding $15\\%$ of the sale price uses the wrong base.",
       "ok": false,
       "y": "Added $15\\%$ to $51$."
      },
      {
       "t": "$\\$60$",
       "fb": "$51 \\div 0.85$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Let $P$ be the original price. The sale price is $85\\%$ of it."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 10.2,0 10.2,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 10.2,-0.25 10.2,1.35 | name 10.19,1.85 85% | name 10.19,-0.8 51 | seg 12,-0.25 12,1.35 | name 12.01,1.85 100% | name 12.01,-0.8 P]]",
       "c": "The sale price is $85\\%$ of the original price $P$."
      },
      {
       "w": "$51 = 0.85P$, so $P = 60$",
       "r": "Solve for the original price $P$.",
       "rules": [
        [
         "Discount",
         "$\\text{sale price} = \\text{original price} - \\text{discount}$, with discount $=$ rate $\\times$ original price",
         "rate $15\\%$, sale price $51$"
        ]
       ],
       "y": "The percent taken off is a share of the starting price."
      },
      {
       "k": "Discounting the answer by $\\$9$ brings it down to the sale price."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One discount, one markup",
     "stem": "",
     "hint": "estimate",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the sale price of a $\\$64$ coat with a $25\\%$ discount.",
       "sol": [
        {
         "p": "The discount is a share of the price."
        },
        {
         "w": "$0.25 \\times 64 = 16$",
         "r": "Find the discount.",
         "m": "M1",
         "rules": [
          [
           "Discount",
           "$\\text{sale price} = \\text{original price} - \\text{discount}$, with discount $=$ rate $\\times$ original price",
           "rate $25\\%$, original $64$"
          ]
         ],
         "y": "The percent taken off is a share of the starting price."
        },
        {
         "w": "$\\$48$",
         "r": "Subtract from $64$.",
         "m": "A1"
        },
        {
         "k": "$48$ is three quarters of $64$."
        }
       ],
       "ans": "$\\$48$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A bike shop pays $\\$150$ for a frame and adds $30\\%$. Find the selling price.",
       "sol": [
        {
         "p": "The markup is a share of the cost."
        },
        {
         "w": "$0.3 \\times 150 = 45$",
         "r": "Find the markup.",
         "m": "M1",
         "rules": [
          [
           "Markup",
           "$\\text{selling price} = \\text{cost} + \\text{markup}$, with markup $=$ rate $\\times$ cost",
           "rate $30\\%$, cost $150$"
          ]
         ],
         "y": "A shop adds a share of what it paid to cover its costs."
        },
        {
         "w": "$\\$195$",
         "r": "Add to $150$.",
         "m": "A1"
        },
        {
         "k": "A one-step version agrees: selling price is $1.3$ times the cost."
        }
       ],
       "ans": "$\\$195$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g6-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two offers",
     "stem": "A $\\$55$ game can be bought with $20\\%$ off or with $\\$9$ off.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Which offer gives the lower price, and by how much?",
       "sol": [
        {
         "p": "Find the price under each offer and compare."
        },
        {
         "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 9.6,0 9.6,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 9.6,-0.25 9.6,1.35 | name 9.6,1.85 80% | name 9.6,-0.8 ? | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 55]]",
         "c": "Taking off $20\\%$ leaves $80\\%$ of the price."
        },
        {
         "w": "$55 \\times 0.8 = 44$",
         "r": "Find the price with the percent offer.",
         "m": "M1",
         "rules": [
          [
           "Discount",
           "$\\text{sale price} = \\text{original price} - \\text{discount}$, with discount $=$ rate $\\times$ original price",
           "rate $20\\%$, original $55$"
          ]
         ],
         "y": "The percent taken off is a share of the starting price."
        },
        {
         "w": "$20\\%$ off, by $\\$2$",
         "r": "Compare with $55 - 9 = 46$.",
         "m": "A1"
        },
        {
         "k": "The percent offer takes $11$ off and the other takes $9$ off."
        }
       ],
       "ans": "$20\\%$ off, by $\\$2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For what starting price would the two offers give the same amount off?",
       "sol": [
        {
         "p": "Set the percent discount equal to the fixed one, with $P$ for the price."
        },
        {
         "w": "$0.2P = 9$",
         "r": "Write the equation.",
         "m": "M1"
        },
        {
         "w": "$P = 45$ dollars",
         "r": "Divide by $0.2$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying both sides",
           "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
           "divide by $0.2$"
          ]
         ],
         "y": "Equal amounts stay equal when both are scaled in the same way."
        },
        {
         "k": "A fifth of $45$ is exactly $9$."
        }
       ],
       "ans": "$\\$45$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g6-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Markup then discount",
     "stem": "A shop buys a jacket for $\\$40$, marks it up by $60\\%$ and later discounts that price by $25\\%$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the final price.",
       "sol": [
        {
         "p": "Do the changes in order, each on the latest price."
        },
        {
         "f": "[[bars 40 64 48 | cost marked_up sale | yl Price | vals]]",
         "c": "The discount is taken from the marked-up price, not from the cost."
        },
        {
         "w": "$40 \\times 1.6 = 64$",
         "r": "Apply the markup.",
         "m": "M1"
        },
        {
         "w": "$64 \\times 0.75 = 48$",
         "r": "Apply the discount.",
         "m": "A1",
         "rules": [
          [
           "Discount",
           "$\\text{sale price} = \\text{original price} - \\text{discount}$, with discount $=$ rate $\\times$ original price",
           "rate $25\\%$, original $64$"
          ]
         ],
         "y": "The percent taken off is a share of the starting price."
        },
        {
         "k": "The discount of $16$ is a quarter of $64$."
        }
       ],
       "ans": "$\\$48$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What percent of the cost is the profit?",
       "sol": [
        {
         "p": "Profit is the final price less the cost."
        },
        {
         "w": "$48 - 40 = 8$",
         "r": "Find the profit.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{8}{40} = 20\\%$",
         "r": "Compare with the cost.",
         "m": "A1",
         "rules": [
          [
           "Percent of change",
           "$\\dfrac{\\text{amount of change}}{\\text{original amount}} \\times 100$",
           "change $8$, original $40$"
          ]
         ],
         "y": "The change is measured against where it started, so the same change counts for more on a small amount."
        },
        {
         "k": "Twenty percent of $40$ is $8$."
        }
       ],
       "ans": "$20\\%$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Sales tax, tips and total cost",
   "skills": "Sales tax, tips and total cost",
   "topic": "Percents",
   "uses": [
    5
   ],
   "goal": "Add a percent for tax or a tip to find what is paid.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g6-p6-m1",
     "type": "mcq",
     "kind": "Tax",
     "stem": "A $\\$30$ book has $8\\%$ tax. What is the total?",
     "opts": [
      {
       "t": "$\\$27.60$",
       "fb": "Tax adds to the price.",
       "ok": false,
       "y": "Subtracted it."
      },
      {
       "t": "$\\$38$",
       "fb": "Take $8\\%$ of the price, not $8$ dollars.",
       "ok": false,
       "y": "Added $8$."
      },
      {
       "t": "$\\$2.40$",
       "fb": "That is the tax alone.",
       "ok": false,
       "y": "Stopped early."
      },
      {
       "t": "$\\$32.40$",
       "fb": "$30 + 2.40$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Work out the tax and add it to the price."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 11.111,0 11.111,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 11.111,-0.25 11.111,1.35 | name 10.541,1.85 100% | name 10.541,-0.8 30 | seg 12,-0.25 12,1.35 | name 12.571,1.85 108% | name 12.571,-0.8 ?]]",
       "c": "The tax is added to the price."
      },
      {
       "w": "$30 + 0.08 \\times 30 = 32.40$",
       "r": "Add $8\\%$ of $30$.",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 8$, $w = 30$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "Each percent of $30$ is thirty cents, and eight of them come to $\\$2.40$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p6-m2",
     "type": "mcq",
     "kind": "Tip",
     "stem": "A meal costs $\\$22$ and the tip is $15\\%$. How much is the tip?",
     "opts": [
      {
       "t": "$\\$15$",
       "fb": "The tip is a percent, not dollars.",
       "ok": false,
       "y": "Took $15$ dollars."
      },
      {
       "t": "$\\$3.30$",
       "fb": "$0.15 \\times 22$.",
       "ok": true
      },
      {
       "t": "$\\$1.47$",
       "fb": "Multiply by the percent.",
       "ok": false,
       "y": "Divided $22$ by $15$."
      },
      {
       "t": "$\\$25.30$",
       "fb": "That is the total.",
       "ok": false,
       "y": "Added the tip to the meal."
      }
     ],
     "sol": [
      {
       "p": "The tip is a share of the meal's price."
      },
      {
       "w": "$0.15 \\times 22 = 3.30$",
       "r": "Multiply.",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 15$, $w = 22$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "$10\\%$ is $2.20$ and $5\\%$ is $1.10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p6-m3",
     "type": "mcq",
     "kind": "Reverse",
     "stem": "The total with $5\\%$ tax is $\\$84$. What was the price before tax?",
     "hint": "unknown",
     "opts": [
      {
       "t": "$\\$79$",
       "fb": "A percent is not the same as dollars.",
       "ok": false,
       "y": "Subtracted $5$."
      },
      {
       "t": "$\\$88.20$",
       "fb": "The price before tax is smaller.",
       "ok": false,
       "y": "Added another $5\\%$."
      },
      {
       "t": "$\\$80$",
       "fb": "$84 \\div 1.05$.",
       "ok": true
      },
      {
       "t": "$\\$79.80$",
       "fb": "Taking $5\\%$ off the total uses the wrong base.",
       "ok": false,
       "y": "Subtracted $5\\%$ of $84$."
      }
     ],
     "sol": [
      {
       "p": "Let $P$ be the price before tax. The total is $105\\%$ of it."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 11.429,0 11.429,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 11.429,-0.25 11.429,1.35 | name 10.699,1.85 100% | name 10.699,-0.8 P | seg 12,-0.25 12,1.35 | name 12.729,1.85 105% | name 12.729,-0.8 84]]",
       "c": "The total is $105\\%$ of the price $P$."
      },
      {
       "w": "$84 = 1.05P$, so $P = 80$",
       "r": "Solve for the price $P$.",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 105$, $a = 84$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "Adding the tax of $\\$4$ to the answer rebuilds the total."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Total cost",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A $\\$120$ chair has $6\\%$ tax. Find the total.",
       "sol": [
        {
         "p": "Add the tax to the price."
        },
        {
         "w": "$0.06 \\times 120 = 7.20$",
         "r": "Find the tax.",
         "m": "M1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$p = 6$, $w = 120$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "w": "$\\$127.20$",
         "r": "Add the tax.",
         "m": "A1"
        },
        {
         "k": "One multiplier does both jobs at once, $1.06$ times the price."
        }
       ],
       "ans": "$\\$127.20$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A $\\$36$ dinner gets an $18\\%$ tip. Find the total.",
       "sol": [
        {
         "p": "Add the tip to the dinner."
        },
        {
         "w": "$0.18 \\times 36 = 6.48$",
         "r": "Find the tip.",
         "m": "M1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$p = 18$, $w = 36$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "w": "$\\$42.48$",
         "r": "Add the tip.",
         "m": "A1"
        },
        {
         "k": "Multiplying by $1.18$ adds the tip in a single step and agrees."
        }
       ],
       "ans": "$\\$42.48$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g6-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Lunch with friends",
     "stem": "Lunch costs $\\$48$. A $12\\%$ tip is added and then the bill is shared equally among $4$ people.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How much does each person pay?",
       "sol": [
        {
         "p": "Total first, then share."
        },
        {
         "w": "$48 \\times 0.12 = 5.76$",
         "r": "Find the tip.",
         "m": "M1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$p = 12$, $w = 48$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "w": "$48 + 5.76 = 53.76$",
         "r": "Add the tip.",
         "m": "M1"
        },
        {
         "w": "$\\$13.44$",
         "r": "Divide by $4$.",
         "m": "A1"
        },
        {
         "k": "Four shares of $13.44$ rebuild the whole bill of $53.76$."
        }
       ],
       "ans": "$\\$13.44$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Is $\\$15$ each enough?",
       "sol": [
        {
         "p": "Compare with what is owed."
        },
        {
         "w": "Yes, $15 > 13.44$",
         "r": "Compare the amounts.",
         "m": "A1"
        },
        {
         "k": "Four people paying $\\$15$ give $\\$60$, above the $\\$53.76$ total."
        }
       ],
       "ans": "Yes"
      }
     ],
     "marks": 4
    },
    {
     "id": "g6-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Discount and tax",
     "stem": "A $\\$90$ camera has a $20\\%$ discount, then $10\\%$ tax is added to the sale price.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the total paid.",
       "sol": [
        {
         "p": "Discount first, then tax the new price."
        },
        {
         "f": "[[bars 90 72 79.2 | price sale with_tax | yl Dollars | vals]]",
         "c": "The tax is added to the sale price."
        },
        {
         "w": "$90 \\times 0.8 = 72$",
         "r": "Apply the discount.",
         "m": "M1"
        },
        {
         "w": "$72 \\times 1.1 = 79.20$",
         "r": "Add the tax.",
         "m": "A1",
         "rules": [
          [
           "Discount",
           "$\\text{sale price} = \\text{original price} - \\text{discount}$, with discount $=$ rate $\\times$ original price",
           "rate $20\\%$, original $90$"
          ]
         ],
         "y": "The percent taken off is a share of the starting price."
        },
        {
         "k": "The tax of $7.20$ is a tenth of $72$."
        }
       ],
       "ans": "$\\$79.20$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Would the total differ if the tax were added first and the discount second? Explain.",
       "sol": [
        {
         "p": "Swap the order of the two multipliers."
        },
        {
         "w": "$90 \\times 1.1 \\times 0.8 = 79.20$",
         "r": "Work out the other order.",
         "m": "M1"
        },
        {
         "w": "No, multiplying can be done in either order",
         "r": "Give the reason.",
         "m": "R1"
        },
        {
         "k": "$0.8 \\times 1.1 = 0.88$ either way."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "Percent error",
   "skills": "Percent error",
   "topic": "Percents",
   "uses": [
    4
   ],
   "goal": "Say how far an estimate is from the true value.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g6-p7-m1",
     "type": "mcq",
     "kind": "Error",
     "stem": "You estimate $50$ pages and the real number is $40$. What is the percent error?",
     "opts": [
      {
       "t": "$80\\%$",
       "fb": "That compares actual with estimate.",
       "ok": false,
       "y": "Gave a ratio, not an error."
      },
      {
       "t": "$20\\%$",
       "fb": "Divide by the actual value.",
       "ok": false,
       "y": "Divided by the estimate."
      },
      {
       "t": "$10\\%$",
       "fb": "$10$ is the number of pages off.",
       "ok": false,
       "y": "Used the difference as the percent."
      },
      {
       "t": "$25\\%$",
       "fb": "$10 \\div 40$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find the size of the miss and compare with the true value."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 30 | seg 4,-0.15 4,0.15 | name 4,-0.65 40 | seg 8,-0.15 8,0.15 | name 8,-0.65 50 | seg 12,-0.15 12,0.15 | name 12,-0.65 60 | arr 4,0.75 8,0.75 | name 6,1.25 error 10 | dot 4,0 | name 4,-1.4 actual | dot 8,0 | name 8,-1.4 estimate]]",
       "c": "Compare the error with the actual value, $40$."
      },
      {
       "w": "$\\dfrac{|50 - 40|}{40} = 0.25$",
       "r": "Put in the estimate and actual.",
       "rules": [
        [
         "Percent error",
         "$\\dfrac{|\\text{estimate} - \\text{actual}|}{\\text{actual}} \\times 100$",
         "estimate $50$, actual $40$"
        ]
       ],
       "y": "It compares the size of the miss with the true amount."
      },
      {
       "k": "Since $25\\%$ is one quarter, the miss of $10$ fits the true value of $40$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p7-m2",
     "type": "mcq",
     "kind": "Under",
     "stem": "A length is measured as $19$ cm, and the true length is $20$ cm. What is the percent error?",
     "opts": [
      {
       "t": "$5\\%$",
       "fb": "$1 \\div 20$.",
       "ok": true
      },
      {
       "t": "$1\\%$",
       "fb": "The error is $1$ cm, not $1\\%$.",
       "ok": false,
       "y": "Took centimeters as percent."
      },
      {
       "t": "$5.3\\%$",
       "fb": "Divide by the true length.",
       "ok": false,
       "y": "Divided by $19$."
      },
      {
       "t": "$95\\%$",
       "fb": "That is how much of the length was measured.",
       "ok": false,
       "y": "Gave the share, not the error."
      }
     ],
     "sol": [
      {
       "p": "The error is a size, so it is never negative."
      },
      {
       "w": "$\\dfrac{|19 - 20|}{20} = 0.05$",
       "r": "Use the absolute value of the difference.",
       "rules": [
        [
         "Percent error",
         "$\\dfrac{|\\text{estimate} - \\text{actual}|}{\\text{actual}} \\times 100$",
         "estimate $19$, actual $20$"
        ]
       ],
       "y": "It compares the size of the miss with the true amount."
      },
      {
       "k": "One twentieth is five hundredths."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p7-m3",
     "type": "mcq",
     "kind": "Which is better",
     "stem": "Ann guesses $90$ for a true value of $100$. Bo guesses $45$ for a true value of $50$. Whose percent error is smaller?",
     "opts": [
      {
       "t": "Neither, they are equal",
       "fb": "Both are $10\\%$.",
       "ok": true
      },
      {
       "t": "Ann, because $90$ is a larger number",
       "fb": "Percent error compares the miss with the true value.",
       "ok": false,
       "y": "Looked at the size of the guess."
      },
      {
       "t": "Bo, because Bo's miss is only $5$",
       "fb": "The miss of $5$ is out of $50$.",
       "ok": false,
       "y": "Compared the differences only."
      },
      {
       "t": "Ann, because Ann's true value is larger",
       "fb": "The share is what counts.",
       "ok": false,
       "y": "Looked at the size of the true value."
      }
     ],
     "sol": [
      {
       "p": "Work out each error as a percent."
      },
      {
       "w": "$\\dfrac{10}{100} = \\dfrac{5}{50} = 10\\%$",
       "r": "Find both percent errors.",
       "rules": [
        [
         "Percent error",
         "$\\dfrac{|\\text{estimate} - \\text{actual}|}{\\text{actual}} \\times 100$",
         "each miss over its true value"
        ]
       ],
       "y": "It compares the size of the miss with the true amount."
      },
      {
       "k": "Both guesses are $\\dfrac{9}{10}$ of the true value."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two errors",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A crowd is estimated at $510$ and counted at $600$. Find the percent error.",
       "sol": [
        {
         "p": "The counted number is the true one."
        },
        {
         "w": "$\\dfrac{|510 - 600|}{600}$",
         "r": "Set up the fraction.",
         "m": "M1",
         "rules": [
          [
           "Percent error",
           "$\\dfrac{|\\text{estimate} - \\text{actual}|}{\\text{actual}} \\times 100$",
           "estimate $510$, actual $600$"
          ]
         ],
         "y": "It compares the size of the miss with the true amount."
        },
        {
         "w": "$15\\%$",
         "r": "Change $0.15$ to a percent.",
         "m": "A1"
        },
        {
         "k": "A shortfall of $90$ people from $600$ matches the answer."
        }
       ],
       "ans": "$15\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A bag is labelled $2$ kg but weighs $1.9$ kg. Find the percent error of the label.",
       "sol": [
        {
         "p": "The weight is the true value."
        },
        {
         "w": "$\\dfrac{|2 - 1.9|}{1.9}$",
         "r": "Set up the fraction.",
         "m": "M1",
         "rules": [
          [
           "Percent error",
           "$\\dfrac{|\\text{estimate} - \\text{actual}|}{\\text{actual}} \\times 100$",
           "estimate $2$, actual $1.9$"
          ]
         ],
         "y": "It compares the size of the miss with the true amount."
        },
        {
         "w": "about $5.3\\%$",
         "r": "Divide and change to a percent.",
         "m": "A1"
        },
        {
         "k": "$0.1$ is a little more than $5\\%$ of $1.9$."
        }
       ],
       "ans": "about $5.3\\%$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g6-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Within the limit",
     "stem": "A part should be $80$ mm long. It passes if its percent error is at most $2\\%$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A part measures $81.2$ mm. Does it pass?",
       "sol": [
        {
         "p": "Work out its percent error and compare with $2\\%$."
        },
        {
         "w": "$\\dfrac{1.2}{80} = 1.5\\%$",
         "r": "Find the percent error.",
         "m": "M1",
         "rules": [
          [
           "Percent error",
           "$\\dfrac{|\\text{estimate} - \\text{actual}|}{\\text{actual}} \\times 100$",
           "estimate $81.2$, actual $80$"
          ]
         ],
         "y": "It compares the size of the miss with the true amount."
        },
        {
         "w": "Yes, since $1.5\\% \\le 2\\%$",
         "r": "Compare.",
         "m": "R1"
        },
        {
         "k": "$2\\%$ of $80$ is $1.6$ mm, and the miss is only $1.2$ mm."
        }
       ],
       "ans": "Yes"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What is the shortest length that passes?",
       "sol": [
        {
         "p": "Take $2\\%$ of the target off."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | seg 1.2,-0.15 1.2,0.15 | seg 2.4,-0.15 2.4,0.15 | seg 3.6,-0.15 3.6,0.15 | seg 4.8,-0.15 4.8,0.15 | seg 6,-0.15 6,0.15 | seg 7.2,-0.15 7.2,0.15 | seg 8.4,-0.15 8.4,0.15 | seg 9.6,-0.15 9.6,0.15 | seg 10.8,-0.15 10.8,0.15 | seg 12,-0.15 12,0.15 | dot 1.2,0 | name 1.2,0.7 ? | dot 6,0 | name 6,0.7 80 | dot 10.8,0 | name 10.8,0.7 81.6]]",
         "c": "A part passes if it is at most $1.6$ mm from $80$ mm."
        },
        {
         "w": "$0.02 \\times 80 = 1.6$",
         "r": "Find the largest allowed miss.",
         "m": "M1"
        },
        {
         "w": "$78.4$ mm",
         "r": "Subtract from $80$.",
         "m": "A1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$p = 2$, $w = 80$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "k": "A part of $78.4$ mm misses by exactly the allowed share of $80$."
        }
       ],
       "ans": "$78.4$ mm"
      }
     ],
     "marks": 4
    },
    {
     "id": "g6-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the estimate",
     "stem": "The actual number of seats is $250$. An estimate had a percent error of $8\\%$ and was too low.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What was the estimate?",
       "sol": [
        {
         "p": "A $8\\%$ error on $250$ is a fixed number of seats."
        },
        {
         "w": "$0.08 \\times 250 = 20$",
         "r": "Find the size of the miss.",
         "m": "M1"
        },
        {
         "w": "$230$ seats",
         "r": "Subtract, because the estimate was low.",
         "m": "A1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$p = 8$, $w = 250$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "k": "Testing $230$ against the true $250$ gives the stated $8\\%$."
        }
       ],
       "ans": "$230$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Another estimate was $8\\%$ too high. How far apart are the two estimates?",
       "sol": [
        {
         "p": "A high estimate is the same miss above."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 220 | seg 2,-0.15 2,0.15 | name 2,-0.65 230 | seg 4,-0.15 4,0.15 | name 4,-0.65 240 | seg 6,-0.15 6,0.15 | name 6,-0.65 250 | seg 8,-0.15 8,0.15 | name 8,-0.65 260 | seg 10,-0.15 10,0.15 | name 10,-0.65 270 | seg 12,-0.15 12,0.15 | name 12,-0.65 280 | arr 2,0.75 10,0.75 | name 6,1.25 ? | dot 2,0 | dot 6,0 | name 6,-1.4 actual | dot 10,0]]",
         "c": "The two estimates are the same distance from the actual number, one on each side."
        },
        {
         "w": "$250 + 20 = 270$",
         "r": "Find the high estimate.",
         "m": "M1"
        },
        {
         "w": "$40$ seats",
         "r": "Subtract the low one.",
         "m": "A1"
        },
        {
         "k": "The two misses of $20$ add to $40$."
        }
       ],
       "ans": "$40$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 8,
   "title": "Simple interest",
   "skills": "Simple interest and balances",
   "topic": "Percents",
   "uses": [
    3
   ],
   "goal": "Use I = Prt for money saved or borrowed.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g6-p8-m1",
     "type": "mcq",
     "kind": "Interest",
     "stem": "What is the simple interest on $\\$500$ at $4\\%$ a year for $3$ years?",
     "opts": [
      {
       "t": "$\\$20$",
       "fb": "That is one year only.",
       "ok": false,
       "y": "Left out the time."
      },
      {
       "t": "$\\$560$",
       "fb": "That is the balance.",
       "ok": false,
       "y": "Added the principal."
      },
      {
       "t": "$\\$60$",
       "fb": "$500 \\times 0.04 \\times 3$.",
       "ok": true
      },
      {
       "t": "$\\$6000$",
       "fb": "The rate must be a decimal.",
       "ok": false,
       "y": "Used $4$ instead of $0.04$."
      }
     ],
     "sol": [
      {
       "p": "Multiply principal, rate and time."
      },
      {
       "w": "$I = 500 \\times 0.04 \\times 3 = 60$",
       "r": "Substitute into the formula.",
       "rules": [
        [
         "Simple interest",
         "$I = Prt$",
         "$P = 500$, $r = 0.04$, $t = 3$"
        ]
       ],
       "y": "Each year earns the fraction $r$ of the amount $P$, and there are $t$ equal years."
      },
      {
       "k": "Each year earns $20$, and three years earn $60$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p8-m2",
     "type": "mcq",
     "kind": "Months",
     "stem": "How many years is $9$ months?",
     "opts": [
      {
       "t": "$0.75$",
       "fb": "$9 \\div 12$.",
       "ok": true
      },
      {
       "t": "$0.9$",
       "fb": "A year has $12$ months, not $10$.",
       "ok": false,
       "y": "Divided by $10$."
      },
      {
       "t": "$9$",
       "fb": "The rate is per year, so change months to years.",
       "ok": false,
       "y": "Used months as years."
      },
      {
       "t": "$1.33$",
       "fb": "That is $12 \\div 9$.",
       "ok": false,
       "y": "Divided the wrong way round."
      }
     ],
     "sol": [
      {
       "p": "Time in the formula is measured in years."
      },
      {
       "w": "$9 \\div 12 = 0.75$",
       "r": "Divide by the months in a year.",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "$12$ months in $1$ year"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "Three quarters of $12$ is $9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p8-m3",
     "type": "mcq",
     "kind": "Rate",
     "stem": "$\\$300$ earns $\\$27$ simple interest in $2$ years. What is the yearly rate?",
     "opts": [
      {
       "t": "$9\\%$",
       "fb": "The interest was earned over two years.",
       "ok": false,
       "y": "Left out the time."
      },
      {
       "t": "$2.25\\%$",
       "fb": "Divide by $300$ and by $2$, not by $600$ twice.",
       "ok": false,
       "y": "Halved again."
      },
      {
       "t": "$4.5\\%$",
       "fb": "$27 \\div (300 \\times 2)$.",
       "ok": true
      },
      {
       "t": "$13.5\\%$",
       "fb": "That is interest per year in dollars.",
       "ok": false,
       "y": "Gave dollars as percent."
      }
     ],
     "sol": [
      {
       "p": "Solve $I = Prt$ for the rate."
      },
      {
       "w": "$27 = 600r$, so $r = 0.045$",
       "r": "Divide by $P \\times t$.",
       "rules": [
        [
         "Simple interest",
         "$I = Prt$",
         "$I = 27$, $P = 300$, $t = 2$"
        ]
       ],
       "y": "Each year earns the fraction $r$ of the amount $P$, and there are $t$ equal years."
      },
      {
       "k": "$4.5\\%$ of $300$ is $13.50$ a year."
      }
     ],
     "marks": 1
    },
    {
     "id": "g6-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Interest and balance",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the interest on $\\$800$ at $3\\%$ for $5$ years.",
       "sol": [
        {
         "p": "Multiply the three values."
        },
        {
         "w": "$800 \\times 0.03 \\times 5$",
         "r": "Put the values into the formula.",
         "m": "M1",
         "rules": [
          [
           "Simple interest",
           "$I = Prt$",
           "$P = 800$, $r = 0.03$, $t = 5$"
          ]
         ],
         "y": "Each year earns the fraction $r$ of the amount $P$, and there are $t$ equal years."
        },
        {
         "w": "$\\$120$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "Each year earns $24$, and $5 \\times 24 = 120$."
        }
       ],
       "ans": "$\\$120$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the balance after the $5$ years.",
       "sol": [
        {
         "p": "The balance is the deposit plus the interest."
        },
        {
         "f": "[[plot -0.5 6 -80 1050 | step 1 200 | fn 800+24*x ; 0 5 | dash 0,800 | pt 0,800 ne | pt 5,920 n (5, 920) | tag 5,860 e interest | xl years | yl balance]]",
         "c": "The balance starts at $\\$800$ and grows by the same amount each year."
        },
        {
         "w": "$800 + 120 = 920$",
         "r": "Add.",
         "m": "A1"
        },
        {
         "k": "The balance is above the deposit, as it should be."
        }
       ],
       "ans": "$\\$920$"
      }
     ],
     "marks": 3
    },
    {
     "id": "g6-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A short loan",
     "stem": "Sam borrows $\\$1200$ at $6\\%$ simple interest for $18$ months.",
     "hint": "units",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How much interest does Sam pay?",
       "sol": [
        {
         "p": "Change the months to years first."
        },
        {
         "w": "$18 \\div 12 = 1.5$ years",
         "r": "Convert the time.",
         "m": "M1"
        },
        {
         "w": "$1200 \\times 0.06 \\times 1.5$",
         "r": "Substitute into the formula.",
         "m": "M1",
         "rules": [
          [
           "Simple interest",
           "$I = Prt$",
           "$P = 1200$, $r = 0.06$, $t = 1.5$"
          ]
         ],
         "y": "Each year earns the fraction $r$ of the amount $P$, and there are $t$ equal years."
        },
        {
         "w": "$\\$108$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "One year costs $72$ and half a year costs $36$."
        }
       ],
       "ans": "$\\$108$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sam repays the loan and interest in $18$ equal monthly payments. Find each payment.",
       "sol": [
        {
         "p": "Total owed shared over the months."
        },
        {
         "w": "$1200 + 108 = 1308$",
         "r": "Add the interest to the loan.",
         "m": "M1"
        },
        {
         "w": "$\\$72.67$ (to the nearest cent)",
         "r": "Divide by $18$.",
         "m": "A1"
        },
        {
         "k": "$18 \\times 72.67$ is about $1308.06$."
        }
       ],
       "ans": "$\\$72.67$"
      }
     ],
     "marks": 5
    },
    {
     "id": "g6-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "How long?",
     "stem": "Kim deposits $\\$350$ at $2.4\\%$ simple interest.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How long until the balance is $\\$392$?",
       "sol": [
        {
         "p": "First find how much interest is needed."
        },
        {
         "w": "$392 - 350 = 42$",
         "r": "Find the interest needed.",
         "m": "M1"
        },
        {
         "w": "$42 = 350 \\times 0.024 \\times t$",
         "r": "Put the values into the formula.",
         "m": "M1",
         "rules": [
          [
           "Simple interest",
           "$I = Prt$",
           "$I = 42$, $P = 350$, $r = 0.024$"
          ]
         ],
         "y": "Each year earns the fraction $r$ of the amount $P$, and there are $t$ equal years."
        },
        {
         "w": "$t = 5$ years",
         "r": "Divide by $8.4$.",
         "m": "A1"
        },
        {
         "k": "Each year earns $8.40$, so $5$ years earn $42$."
        }
       ],
       "ans": "$5$ years"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What rate would give the same balance in $4$ years?",
       "sol": [
        {
         "p": "The interest is still $42$, now over $4$ years."
        },
        {
         "w": "$42 = 350 \\times r \\times 4$",
         "r": "Put the values in, with $r$ unknown.",
         "m": "M1"
        },
        {
         "w": "$r = 0.03$, so $3\\%$",
         "r": "Divide by $1400$.",
         "m": "A1",
         "rules": [
          [
           "Simple interest",
           "$I = Prt$",
           "$I = 42$, $P = 350$, $t = 4$"
          ]
         ],
         "y": "Each year earns the fraction $r$ of the amount $P$, and there are $t$ equal years."
        },
        {
         "k": "$3\\%$ of $350$ is $10.50$, and four lots are $42$."
        }
       ],
       "ans": "$3\\%$"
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
   "id": "g6-a-s-m1",
   "type": "mcq",
   "kind": "Decimal to percent",
   "stem": "Which percent is equal to $0.625$?",
   "opts": [
    {
     "t": "$6.25\\%$",
     "fb": "The point moves two places.",
     "ok": false,
     "y": "Moved it one place."
    },
    {
     "t": "$0.625\\%$",
     "fb": "A percent sign divides by $100$.",
     "ok": false,
     "y": "Only added the sign."
    },
    {
     "t": "$62.5\\%$",
     "fb": "Multiply by $100$.",
     "ok": true
    },
    {
     "t": "$625\\%$",
     "fb": "That would be more than six wholes.",
     "ok": false,
     "y": "Moved it three places."
    }
   ],
   "sol": [
    {
     "p": "A percent is the number of hundredths."
    },
    {
     "w": "$0.625 \\times 100 = 62.5\\%$",
     "r": "Move the point two places right.",
     "rules": [
      [
       "Percent as a decimal",
       "$p\\% = \\dfrac{p}{100}$",
       "$p = 62.5$"
      ]
     ],
     "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
    },
    {
     "k": "$62.5\\%$ is five eighths, which is $0.625$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-m2",
   "type": "mcq",
   "kind": "What percent",
   "stem": "$12$ is what percent of $48$?",
   "opts": [
    {
     "t": "$4\\%$",
     "fb": "That is $48 \\div 12$.",
     "ok": false,
     "y": "Divided the wrong way round."
    },
    {
     "t": "$25\\%$",
     "fb": "$\\dfrac{12}{48} = \\dfrac14$.",
     "ok": true
    },
    {
     "t": "$36\\%$",
     "fb": "Divide, do not subtract.",
     "ok": false,
     "y": "Subtracted $12$ from $48$."
    },
    {
     "t": "$12\\%$",
     "fb": "The number itself is not the percent.",
     "ok": false,
     "y": "Read the part as the percent."
    }
   ],
   "sol": [
    {
     "p": "Put the part over the whole."
    },
    {
     "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 3,0 3,1.1 0,1.1 | plain 3,0 6,0 6,1.1 3,1.1 | plain 6,0 9,0 9,1.1 6,1.1 | plain 9,0 12,0 12,1.1 9,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 3,-0.25 3,1.35 | name 3,1.85 ? | name 3,-0.8 12 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 48]]",
     "c": ""
    },
    {
     "w": "$\\dfrac{12}{48} = \\dfrac{25}{100}$",
     "r": "Write the share out of $100$.",
     "rules": [
      [
       "Percent proportion",
       "$\\dfrac{a}{w} = \\dfrac{p}{100}$, where $a$ is the part, $w$ the whole and $p$ the percent",
       "$a = 12$, $w = 48$"
      ]
     ],
     "y": "Both sides give the part as a share of the whole, one out of the whole and one out of $100$."
    },
    {
     "k": "Four lots of $12$ make $48$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-m3",
   "type": "mcq",
   "kind": "Percent of",
   "stem": "What is $35\\%$ of $140$?",
   "hint": "estimate",
   "opts": [
    {
     "t": "$4$",
     "fb": "A percent of a number is a product.",
     "ok": false,
     "y": "Divided $140$ by $35$."
    },
    {
     "t": "$490$",
     "fb": "Check the place of the point.",
     "ok": false,
     "y": "Multiplied by $3.5$."
    },
    {
     "t": "$49$",
     "fb": "$0.35 \\times 140$.",
     "ok": true
    },
    {
     "t": "$105$",
     "fb": "That takes $35$ away.",
     "ok": false,
     "y": "Subtracted."
    }
   ],
   "sol": [
    {
     "p": "Change the percent to a decimal and multiply."
    },
    {
     "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 4.2,0 4.2,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 4.2,-0.25 4.2,1.35 | name 4.2,1.85 35% | name 4.2,-0.8 ? | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 140]]",
     "c": ""
    },
    {
     "w": "$0.35 \\times 140 = 49$",
     "r": "Multiply.",
     "rules": [
      [
       "Percent equation",
       "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
       "$p = 35$, $w = 140$"
      ]
     ],
     "y": "Taking $p\\%$ of a number means taking that fraction of it."
    },
    {
     "k": "Built from tenths: three lots of $14$ and half of one more."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-m4",
   "type": "mcq",
   "kind": "Decrease",
   "stem": "A price falls from $\\$25$ to $\\$21$. What is the percent decrease?",
   "opts": [
    {
     "t": "$16\\%$",
     "fb": "$4 \\div 25$.",
     "ok": true
    },
    {
     "t": "$4\\%$",
     "fb": "$4$ dollars is not $4$ percent.",
     "ok": false,
     "y": "Used the change."
    },
    {
     "t": "$84\\%$",
     "fb": "That is what is left.",
     "ok": false,
     "y": "Gave the remaining share."
    },
    {
     "t": "$19\\%$",
     "fb": "The starting price is the base.",
     "ok": false,
     "y": "Divided by $21$."
    }
   ],
   "sol": [
    {
     "p": "Change over original."
    },
    {
     "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 10.08,0 10.08,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 10.08,-0.25 10.08,1.35 | name 10.08,1.85 ? | name 10.08,-0.8 21 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 25]]",
     "c": "The decrease is compared with the original price."
    },
    {
     "w": "$\\dfrac{25 - 21}{25} = 0.16$",
     "r": "Subtract and divide by $25$.",
     "rules": [
      [
       "Percent of change",
       "$\\dfrac{\\text{amount of change}}{\\text{original amount}} \\times 100$",
       "change $4$, original $25$"
      ]
     ],
     "y": "The change is measured against where it started, so the same change counts for more on a small amount."
    },
    {
     "k": "Four dollars out of twenty-five is sixteen out of a hundred."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-m5",
   "type": "mcq",
   "kind": "Sale price",
   "stem": "An item is $\\$84$ with $25\\%$ off. What is the sale price?",
   "opts": [
    {
     "t": "$\\$21$",
     "fb": "That is the discount.",
     "ok": false,
     "y": "Stopped early."
    },
    {
     "t": "$\\$105$",
     "fb": "A discount reduces the price.",
     "ok": false,
     "y": "Added the discount."
    },
    {
     "t": "$\\$63$",
     "fb": "$84 \\times 0.75$.",
     "ok": true
    },
    {
     "t": "$\\$59$",
     "fb": "$25$ percent is not $25$ dollars.",
     "ok": false,
     "y": "Subtracted $25$."
    }
   ],
   "sol": [
    {
     "p": "The buyer pays $75\\%$."
    },
    {
     "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 9,0 9,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 9,-0.25 9,1.35 | name 9,1.85 75% | name 9,-0.8 ? | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 84]]",
     "c": "Taking off $25\\%$ leaves $75\\%$."
    },
    {
     "w": "$84 \\times 0.75 = 63$",
     "r": "Multiply.",
     "rules": [
      [
       "Discount",
       "$\\text{sale price} = \\text{original price} - \\text{discount}$, with discount $=$ rate $\\times$ original price",
       "rate $25\\%$, original $84$"
      ]
     ],
     "y": "The percent taken off is a share of the starting price."
    },
    {
     "k": "A quarter of $84$ is $21$, and $84 - 21 = 63$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-m6",
   "type": "mcq",
   "kind": "With tax",
   "stem": "A $\\$50$ game has $7\\%$ tax. What is the total?",
   "opts": [
    {
     "t": "$\\$46.50$",
     "fb": "Tax increases the total.",
     "ok": false,
     "y": "Subtracted."
    },
    {
     "t": "$\\$57$",
     "fb": "Add $7\\%$ of the price, not $7$ dollars.",
     "ok": false,
     "y": "Added $7$."
    },
    {
     "t": "$\\$3.50$",
     "fb": "That is only the tax.",
     "ok": false,
     "y": "Stopped early."
    },
    {
     "t": "$\\$53.50$",
     "fb": "$50 + 3.50$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Add the tax to the price."
    },
    {
     "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 11.215,0 11.215,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 11.215,-0.25 11.215,1.35 | name 10.592,1.85 100% | name 10.592,-0.8 50 | seg 12,-0.25 12,1.35 | name 12.622,1.85 107% | name 12.622,-0.8 ?]]",
     "c": "The tax is added to the price."
    },
    {
     "w": "$50 + 0.07 \\times 50 = 53.50$",
     "r": "Find the tax and add it.",
     "rules": [
      [
       "Percent equation",
       "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
       "$p = 7$, $w = 50$"
      ]
     ],
     "y": "Taking $p\\%$ of a number means taking that fraction of it."
    },
    {
     "k": "Using a single multiplier, $1.07$, lands on the same total."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-m7",
   "type": "mcq",
   "kind": "Error",
   "stem": "The estimate is $27$ and the actual value is $30$. What is the percent error?",
   "opts": [
    {
     "t": "$3\\%$",
     "fb": "The miss is $3$, not $3\\%$.",
     "ok": false,
     "y": "Used the difference."
    },
    {
     "t": "$10\\%$",
     "fb": "$3 \\div 30$.",
     "ok": true
    },
    {
     "t": "$90\\%$",
     "fb": "That is the estimate as a share.",
     "ok": false,
     "y": "Gave a ratio."
    },
    {
     "t": "$11.1\\%$",
     "fb": "Divide by the actual value.",
     "ok": false,
     "y": "Divided by $27$."
    }
   ],
   "sol": [
    {
     "p": "Compare the miss with the actual value."
    },
    {
     "w": "$\\dfrac{|27 - 30|}{30} = 0.1$",
     "r": "Put into the formula.",
     "rules": [
      [
       "Percent error",
       "$\\dfrac{|\\text{estimate} - \\text{actual}|}{\\text{actual}} \\times 100$",
       "estimate $27$, actual $30$"
      ]
     ],
     "y": "It compares the size of the miss with the true amount."
    },
    {
     "k": "A tenth of $30$ is $3$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-m8",
   "type": "mcq",
   "kind": "Interest",
   "stem": "What is the simple interest on $\\$600$ at $5\\%$ a year for $2$ years?",
   "opts": [
    {
     "t": "$\\$6000$",
     "fb": "Write $5\\%$ as $0.05$.",
     "ok": false,
     "y": "Used $5$."
    },
    {
     "t": "$\\$660$",
     "fb": "That is the balance.",
     "ok": false,
     "y": "Added the principal."
    },
    {
     "t": "$\\$30$",
     "fb": "That is one year.",
     "ok": false,
     "y": "Left out the time."
    },
    {
     "t": "$\\$60$",
     "fb": "$600 \\times 0.05 \\times 2$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Multiply the three values."
    },
    {
     "w": "$600 \\times 0.05 \\times 2 = 60$",
     "r": "Substitute into the formula.",
     "rules": [
      [
       "Simple interest",
       "$I = Prt$",
       "$P = 600$, $r = 0.05$, $t = 2$"
      ]
     ],
     "y": "Each year earns the fraction $r$ of the amount $P$, and there are $t$ equal years."
    },
    {
     "k": "Each year earns $30$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Three amounts",
   "stem": "Consider $\\dfrac58$, $61\\%$ and $0.6$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Order them from least to greatest.",
     "sol": [
      {
       "p": "Change all three to percents."
      },
      {
       "w": "$\\dfrac58 = 62.5\\%$ and $0.6 = 60\\%$",
       "r": "Convert the fraction and the decimal.",
       "m": "M1"
      },
      {
       "w": "$0.6,\\; 61\\%,\\; \\dfrac58$",
       "r": "Order the percents.",
       "m": "A1",
       "rules": [
        [
         "Percent as a decimal",
         "$p\\% = \\dfrac{p}{100}$",
         "$p = 62.5$ and $p = 60$"
        ]
       ],
       "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
      },
      {
       "k": "In decimals the order is $0.600$, $0.610$, $0.625$."
      }
     ],
     "ans": "$0.6,\\; 61\\%,\\; \\dfrac58$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A jar is $\\dfrac58$ full. What percent is empty?",
     "sol": [
      {
       "p": "The empty part is the rest of $100\\%$."
      },
      {
       "w": "$\\dfrac58 = 62.5\\%$",
       "r": "Write the full part as a percent.",
       "m": "M1"
      },
      {
       "w": "$37.5\\%$",
       "r": "Subtract from $100\\%$.",
       "m": "A1",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "$k = 12.5$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "k": "The empty share is three eighths, and that is $0.375$ as a decimal."
      }
     ],
     "ans": "$37.5\\%$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Concert seats",
   "stem": "A hall has $300$ seats and $171$ of them are sold.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What percent of the seats are sold?",
     "sol": [
      {
       "p": "Sold seats are the part."
      },
      {
       "w": "$\\dfrac{171}{300} = \\dfrac{p}{100}$",
       "r": "Write the proportion.",
       "m": "M1",
       "rules": [
        [
         "Percent proportion",
         "$\\dfrac{a}{w} = \\dfrac{p}{100}$, where $a$ is the part, $w$ the whole and $p$ the percent",
         "$a = 171$, $w = 300$"
        ]
       ],
       "y": "Both sides give the part as a share of the whole, one out of the whole and one out of $100$."
      },
      {
       "w": "$57\\%$",
       "r": "Solve for $p$.",
       "m": "A1"
      },
      {
       "k": "$300$ is three hundreds, and $171 \\div 3 = 57$."
      }
     ],
     "ans": "$57\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many more must be sold to reach $80\\%$?",
     "sol": [
      {
       "p": "Find the number for $80\\%$ and subtract."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 6.84,0 6.84,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 6.84,-0.25 6.84,1.35 | name 6.84,1.85 57% | name 6.84,-0.8 171 | seg 9.6,-0.25 9.6,1.35 | name 9.6,1.85 80% | name 9.6,-0.8 ? | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 300]]",
       "c": "The seats still to sell are between the two marks."
      },
      {
       "w": "$0.8 \\times 300 = 240$",
       "r": "Find $80\\%$ of the seats.",
       "m": "M1"
      },
      {
       "w": "$69$ seats",
       "r": "Subtract those already sold.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 80$, $w = 300$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "$57\\% + 23\\% = 80\\%$, and $23\\%$ of $300$ is $69$."
      }
     ],
     "ans": "$69$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Muffins",
   "stem": "A baker made $225$ muffins and sold $64\\%$ of them.",
   "hint": "estimate",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many did the baker sell?",
     "sol": [
      {
       "p": "The number sold is a part of the total."
      },
      {
       "w": "$0.64 \\times 225$",
       "r": "Take $64\\%$ of the batch.",
       "m": "M1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 64$, $w = 225$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "w": "$144$ muffins",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "$64 \\times 225 = 14400$, then divide by $100$."
      }
     ],
     "ans": "$144$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The next day $117$ sold, which was $52\\%$ of that day's batch. How many were made?",
     "sol": [
      {
       "p": "The whole is unknown."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 6.24,0 6.24,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 6.24,-0.25 6.24,1.35 | name 6.24,1.85 52% | name 6.24,-0.8 117 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 w]]",
       "c": "The $117$ sold muffins are $52\\%$ of the batch $w$."
      },
      {
       "w": "$117 = 0.52w$",
       "r": "Write the equation with $w$ made.",
       "m": "M1"
      },
      {
       "w": "$w = 225$",
       "r": "Divide by $0.52$.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$a = 117$, $p = 52$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "Going forward, $0.52$ times $225$ returns the $117$ muffins sold."
      }
     ],
     "ans": "$225$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A plant",
   "stem": "A plant grows from $45$ cm to $54$ cm.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the percent increase.",
     "sol": [
      {
       "p": "Divide the growth by the starting height."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 10,0 10,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 10,-0.25 10,1.35 | name 10,1.85 100% | name 10,-0.8 45 | seg 12,-0.25 12,1.35 | name 12,1.85 ? | name 12,-0.8 54]]",
       "c": "The growth is compared with the original height."
      },
      {
       "w": "$\\dfrac{54 - 45}{45}$",
       "r": "Set up the change over the original.",
       "m": "M1",
       "rules": [
        [
         "Percent of change",
         "$\\dfrac{\\text{amount of change}}{\\text{original amount}} \\times 100$",
         "change $9$, original $45$"
        ]
       ],
       "y": "The change is measured against where it started, so the same change counts for more on a small amount."
      },
      {
       "w": "$20\\%$",
       "r": "Change $0.2$ to a percent.",
       "m": "A1"
      },
      {
       "k": "A fifth of $45$ is $9$."
      }
     ],
     "ans": "$20\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "It then grows by another $25\\%$. How tall is it now?",
     "sol": [
      {
       "p": "The new percent uses $54$ cm."
      },
      {
       "w": "$0.25 \\times 54 = 13.5$",
       "r": "Find the new growth.",
       "m": "M1"
      },
      {
       "w": "$67.5$ cm",
       "r": "Add to $54$.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 25$, $w = 54$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "A single multiplier of $1.25$ applied to $54$ agrees."
      }
     ],
     "ans": "$67.5$ cm"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Shoe shop",
   "stem": "A shop buys a pair of shoes for $\\$35$ and marks it up by $80\\%$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the selling price.",
     "sol": [
      {
       "p": "Add the markup to the cost."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 6.667,0 6.667,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 6.667,-0.25 6.667,1.35 | name 6.667,1.85 100% | name 6.667,-0.8 35 | seg 12,-0.25 12,1.35 | name 12,1.85 180% | name 12,-0.8 ?]]",
       "c": "The markup is added to the cost."
      },
      {
       "w": "$35 \\times 0.8 = 28$",
       "r": "Find the markup.",
       "m": "M1",
       "rules": [
        [
         "Markup",
         "$\\text{selling price} = \\text{cost} + \\text{markup}$, with markup $=$ rate $\\times$ cost",
         "rate $80\\%$, cost $35$"
        ]
       ],
       "y": "A shop adds a share of what it paid to cover its costs."
      },
      {
       "w": "$\\$63$",
       "r": "Add it to $35$.",
       "m": "A1"
      },
      {
       "k": "The whole price is $1.8$ lots of the cost, which gives $63$ too."
      }
     ],
     "ans": "$\\$63$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Later the price is cut by one third. Find the new price and the profit.",
     "sol": [
      {
       "p": "Take a third off the selling price."
      },
      {
       "w": "$63 \\times \\dfrac23 = 42$",
       "r": "Apply the cut.",
       "m": "M1"
      },
      {
       "w": "Profit $\\$7$",
       "r": "Subtract the cost.",
       "m": "A1",
       "rules": [
        [
         "Discount",
         "$\\text{sale price} = \\text{original price} - \\text{discount}$, with discount $=$ rate $\\times$ original price",
         "a third off, original $63$"
        ]
       ],
       "y": "The percent taken off is a share of the starting price."
      },
      {
       "k": "$63 - 21 = 42$, and $42 - 35 = 7$."
      }
     ],
     "ans": "$\\$42$, profit $\\$7$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Family dinner",
   "stem": "A dinner costs $\\$72$. Tax is $5\\%$ and the tip is $15\\%$, both worked out on the $\\$72$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the total paid.",
     "sol": [
      {
       "p": "Find each extra amount and add."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 10,0 10,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 10,-0.25 10,1.35 | name 9.655,1.85 100% | name 9.655,-0.8 72 | seg 10.5,-0.25 10.5,1.35 | seg 12,-0.25 12,1.35 | name 12,1.85 120% | name 12,-0.8 ?]]",
       "c": "Tax and tip together add $20\\%$ to the price of the food."
      },
      {
       "w": "$0.05 \\times 72 = 3.60$",
       "r": "Find the tax.",
       "m": "M1"
      },
      {
       "w": "$0.15 \\times 72 = 10.80$",
       "r": "Find the tip.",
       "m": "M1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$w = 72$ each time"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "w": "$\\$86.40$",
       "r": "Add the three amounts.",
       "m": "A1"
      },
      {
       "k": "Both extras are $20\\%$ together, and $1.2 \\times 72 = 86.4$."
      }
     ],
     "ans": "$\\$86.40$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Three people share it equally. How much is each share?",
     "sol": [
      {
       "p": "Divide the total by $3$."
      },
      {
       "w": "$\\$28.80$",
       "r": "Share the total by three.",
       "m": "A1"
      },
      {
       "k": "Three lots of $28.80$ make $86.40$."
      }
     ],
     "ans": "$\\$28.80$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Sweets in a jar",
   "stem": "A jar holds $375$ sweets. Jo guesses $450$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find Jo's percent error.",
     "sol": [
      {
       "p": "The true number is $375$."
      },
      {
       "w": "$\\dfrac{|450 - 375|}{375}$",
       "r": "Set up the error fraction.",
       "m": "M1",
       "rules": [
        [
         "Percent error",
         "$\\dfrac{|\\text{estimate} - \\text{actual}|}{\\text{actual}} \\times 100$",
         "estimate $450$, actual $375$"
        ]
       ],
       "y": "It compares the size of the miss with the true amount."
      },
      {
       "w": "$20\\%$",
       "r": "Change $0.2$ to a percent.",
       "m": "A1"
      },
      {
       "k": "A fifth of $375$ is $75$."
      }
     ],
     "ans": "$20\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Kai's guess is too low with a percent error of $4\\%$. What did Kai guess?",
     "sol": [
      {
       "p": "Take $4\\%$ of the true value off."
      },
      {
       "w": "$0.04 \\times 375 = 15$",
       "r": "Find the miss.",
       "m": "M1"
      },
      {
       "w": "$360$",
       "r": "Subtract from $375$.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 4$, $w = 375$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "A miss of $15$ sweets out of $375$ is the stated $4\\%$."
      }
     ],
     "ans": "$360$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Savings account",
   "stem": "Mia deposits $\\$1500$ at $4\\%$ simple interest for $30$ months.",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the interest.",
     "sol": [
      {
       "p": "Change months to years, then use the formula."
      },
      {
       "w": "$1500 \\times 0.04 \\times 2.5$",
       "r": "Use $2.5$ years.",
       "m": "M1",
       "rules": [
        [
         "Simple interest",
         "$I = Prt$",
         "$P = 1500$, $r = 0.04$, $t = 2.5$"
        ]
       ],
       "y": "Each year earns the fraction $r$ of the amount $P$, and there are $t$ equal years."
      },
      {
       "w": "$\\$150$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "One year earns $60$, so $2.5$ years earn $150$."
      }
     ],
     "ans": "$\\$150$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the balance at the end.",
     "sol": [
      {
       "p": "Balance is deposit plus interest."
      },
      {
       "w": "$\\$1650$",
       "r": "Add $150$ to $1500$.",
       "m": "A1"
      },
      {
       "k": "The gain is a tenth of the deposit."
      }
     ],
     "ans": "$\\$1650$"
    }
   ],
   "marks": 3,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "A club over two years",
   "stem": "Last year a club had $80$ members and $65\\%$ of them were girls.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many girls were in the club?",
     "sol": [
      {
       "p": "Take $65\\%$ of $80$."
      },
      {
       "w": "$0.65 \\times 80$",
       "r": "Multiply by the decimal.",
       "m": "M1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 65$, $w = 80$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "w": "$52$ girls",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Forty plus twelve from the two smaller percents also makes $52$."
      }
     ],
     "ans": "$52$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "This year membership is $15\\%$ higher. How many members are there?",
     "sol": [
      {
       "p": "Add $15\\%$ of $80$."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 10.435,0 10.435,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 10.435,-0.25 10.435,1.35 | name 10.202,1.85 100% | name 10.202,-0.8 80 | seg 12,-0.25 12,1.35 | name 12.232,1.85 115% | name 12.232,-0.8 ?]]",
       "c": ""
      },
      {
       "w": "$0.15 \\times 80 = 12$",
       "r": "Find the increase.",
       "m": "M1"
      },
      {
       "w": "$92$ members",
       "r": "Add it to $80$.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 15$, $w = 80$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "Growth by $15\\%$ means a multiplier of $1.15$, and that gives $92$."
      }
     ],
     "ans": "$92$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Now $46$ members are girls. What percent is that, and did the number of girls rise or fall?",
     "sol": [
      {
       "p": "Compare $46$ with $92$, and then with last year."
      },
      {
       "w": "$\\dfrac{46}{92}$",
       "r": "Part over the new total.",
       "m": "M1",
       "rules": [
        [
         "Percent proportion",
         "$\\dfrac{a}{w} = \\dfrac{p}{100}$, where $a$ is the part, $w$ the whole and $p$ the percent",
         "$a = 46$, $w = 92$"
        ]
       ],
       "y": "Both sides give the part as a share of the whole, one out of the whole and one out of $100$."
      },
      {
       "w": "$50\\%$",
       "r": "Simplify to a percent.",
       "m": "A1"
      },
      {
       "w": "The number of girls fell from $52$ to $46$",
       "r": "Compare the counts.",
       "m": "R1"
      },
      {
       "k": "The share fell from $65\\%$ to $50\\%$ as well."
      }
     ],
     "ans": "$50\\%$, fallen"
    }
   ],
   "marks": 7,
   "pages": [
    2,
    3,
    4
   ],
   "calc": false
  },
  {
   "id": "g6-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Buying a bike",
   "stem": "A bike costs $\\$240$. The shop raises the price by $5\\%$ and later offers $10\\%$ off the new price.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the price after the rise.",
     "sol": [
      {
       "p": "Add $5\\%$ to $240$."
      },
      {
       "w": "$240 \\times 1.05$",
       "r": "Apply the increase.",
       "m": "M1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 5$, $w = 240$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "w": "$\\$252$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "The rise of $12$ is $5\\%$ of $240$."
      }
     ],
     "ans": "$\\$252$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the price after the discount.",
     "sol": [
      {
       "p": "The discount is taken from $252$."
      },
      {
       "w": "$252 \\times 0.9$",
       "r": "Apply the discount.",
       "m": "M1",
       "rules": [
        [
         "Discount",
         "$\\text{sale price} = \\text{original price} - \\text{discount}$, with discount $=$ rate $\\times$ original price",
         "rate $10\\%$, original $252$"
        ]
       ],
       "y": "The percent taken off is a share of the starting price."
      },
      {
       "w": "$\\$226.80$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "Taking a tenth, $25.20$, away from $252$ leaves the same price."
      }
     ],
     "ans": "$\\$226.80$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Ana borrows $\\$226.80$ for one year at $5\\%$ simple interest. What does she repay?",
     "sol": [
      {
       "p": "Interest for one year, added to the loan."
      },
      {
       "w": "$226.80 \\times 0.05 \\times 1$",
       "r": "Find the interest.",
       "m": "M1",
       "rules": [
        [
         "Simple interest",
         "$I = Prt$",
         "$P = 226.8$, $r = 0.05$, $t = 1$"
        ]
       ],
       "y": "Each year earns the fraction $r$ of the amount $P$, and there are $t$ equal years."
      },
      {
       "w": "$11.34$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "w": "$\\$238.14$",
       "r": "Add to the amount borrowed.",
       "m": "A1"
      },
      {
       "k": "Borrowed money grows by the multiplier $1.05$ in one year."
      }
     ],
     "ans": "$\\$238.14$"
    }
   ],
   "marks": 7,
   "pages": [
    4,
    5,
    8
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "g6-b-s-m1",
   "type": "mcq",
   "kind": "Greatest",
   "stem": "Which number is the greatest?",
   "opts": [
    {
     "t": "$65\\%$",
     "fb": "That is $0.65$, below two thirds.",
     "ok": false,
     "y": "Took the percent as largest."
    },
    {
     "t": "$\\dfrac23$",
     "fb": "It is $0.666\\ldots$, above the others.",
     "ok": true
    },
    {
     "t": "$0.66$",
     "fb": "Two thirds is a little more.",
     "ok": false,
     "y": "Took $0.66$ as equal to two thirds."
    },
    {
     "t": "$\\dfrac{33}{50}$",
     "fb": "That is $0.66$.",
     "ok": false,
     "y": "Trusted the large numbers in the fraction."
    }
   ],
   "sol": [
    {
     "p": "Write every number as a decimal."
    },
    {
     "w": "$0.666\\ldots$ beats $0.65,\\; 0.66,\\; 0.66$",
     "r": "Convert and compare.",
     "rules": [
      [
       "Fraction as a division",
       "$\\dfrac{a}{b} = a \\div b$",
       "$2 \\div 3$"
      ]
     ],
     "y": "Sharing $a$ wholes among $b$ people gives each one $\\dfrac{a}{b}$ of a whole."
    },
    {
     "k": "Two thirds of $300$ is $200$, above $195$ and $198$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-m2",
   "type": "mcq",
   "kind": "Small percent",
   "stem": "What is $4\\%$ of $350$?",
   "hint": "estimate",
   "opts": [
    {
     "t": "$1400$",
     "fb": "Divide by $100$ too.",
     "ok": false,
     "y": "Multiplied by $4$ only."
    },
    {
     "t": "$140$",
     "fb": "$4\\%$ is $0.04$.",
     "ok": false,
     "y": "Multiplied by $0.4$."
    },
    {
     "t": "$87.5$",
     "fb": "That is $350 \\div 4$.",
     "ok": false,
     "y": "Divided by $4$."
    },
    {
     "t": "$14$",
     "fb": "$0.04 \\times 350$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "One percent is easy to find first."
    },
    {
     "w": "$0.04 \\times 350 = 14$",
     "r": "Multiply.",
     "rules": [
      [
       "Percent proportion",
       "$\\dfrac{a}{w} = \\dfrac{p}{100}$, where $a$ is the part, $w$ the whole and $p$ the percent",
       "$p = 4$, $w = 350$"
      ]
     ],
     "y": "Both sides give the part as a share of the whole, one out of the whole and one out of $100$."
    },
    {
     "k": "Find one percent first, $3.5$, then take four of them."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-m3",
   "type": "mcq",
   "kind": "Whole",
   "stem": "$27$ is $90\\%$ of what number?",
   "hint": "estimate",
   "opts": [
    {
     "t": "$3$",
     "fb": "That is the other $10\\%$.",
     "ok": false,
     "y": "Gave the remainder."
    },
    {
     "t": "$24.3$",
     "fb": "That is $90\\%$ of $27$.",
     "ok": false,
     "y": "Multiplied."
    },
    {
     "t": "$117$",
     "fb": "Percents are not added.",
     "ok": false,
     "y": "Added $90$."
    },
    {
     "t": "$30$",
     "fb": "$27 \\div 0.9$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The unknown is the whole $w$."
    },
    {
     "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 1.2,0 1.2,1.1 0,1.1 | part 1.2,0 2.4,0 2.4,1.1 1.2,1.1 | part 2.4,0 3.6,0 3.6,1.1 2.4,1.1 | part 3.6,0 4.8,0 4.8,1.1 3.6,1.1 | part 4.8,0 6,0 6,1.1 4.8,1.1 | part 6,0 7.2,0 7.2,1.1 6,1.1 | part 7.2,0 8.4,0 8.4,1.1 7.2,1.1 | part 8.4,0 9.6,0 9.6,1.1 8.4,1.1 | part 9.6,0 10.8,0 10.8,1.1 9.6,1.1 | plain 10.8,0 12,0 12,1.1 10.8,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 10.8,-0.25 10.8,1.35 | name 10.49,1.85 90% | name 10.49,-0.8 27 | seg 12,-0.25 12,1.35 | name 12.31,1.85 100% | name 12.31,-0.8 w]]",
     "c": "Nine of the ten parts make $27$. Let $w$ be the whole."
    },
    {
     "w": "$27 = 0.9w$, so $w = 30$",
     "r": "Divide by $0.9$.",
     "rules": [
      [
       "Percent equation",
       "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
       "$a = 27$, $p = 90$"
      ]
     ],
     "y": "Taking $p\\%$ of a number means taking that fraction of it."
    },
    {
     "k": "Taking nine tenths of the answer returns $27$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-m4",
   "type": "mcq",
   "kind": "Which change",
   "stem": "Which change is a $40\\%$ increase?",
   "opts": [
    {
     "t": "From $30$ to $42$",
     "fb": "$12 \\div 30 = 0.4$.",
     "ok": true
    },
    {
     "t": "From $100$ to $60$",
     "fb": "That is a decrease.",
     "ok": false,
     "y": "Took a $40\\%$ decrease."
    },
    {
     "t": "From $60$ to $100$",
     "fb": "That is $40$ more, not $40\\%$.",
     "ok": false,
     "y": "Read the difference as the percent."
    },
    {
     "t": "From $42$ to $30$",
     "fb": "That is a fall.",
     "ok": false,
     "y": "Ignored the direction."
    }
   ],
   "sol": [
    {
     "p": "Divide each change by where it starts."
    },
    {
     "w": "$\\dfrac{42 - 30}{30} = 0.4$",
     "r": "Check the first option.",
     "rules": [
      [
       "Percent of change",
       "$\\dfrac{\\text{amount of change}}{\\text{original amount}} \\times 100$",
       "change $12$, original $30$"
      ]
     ],
     "y": "The change is measured against where it started, so the same change counts for more on a small amount."
    },
    {
     "k": "Adding $12$ to the start of $30$ is two fifths more."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-m5",
   "type": "mcq",
   "kind": "Discount rate",
   "stem": "A $\\$50$ toy now costs $\\$41$. What percent discount is that?",
   "opts": [
    {
     "t": "$82\\%$",
     "fb": "That is the share still paid.",
     "ok": false,
     "y": "Gave what remains."
    },
    {
     "t": "$18\\%$",
     "fb": "$9 \\div 50$.",
     "ok": true
    },
    {
     "t": "$22\\%$",
     "fb": "The original price is the base.",
     "ok": false,
     "y": "Divided by $41$."
    },
    {
     "t": "$9\\%$",
     "fb": "$9$ is dollars.",
     "ok": false,
     "y": "Used the change."
    }
   ],
   "sol": [
    {
     "p": "Discount divided by the original price."
    },
    {
     "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 9.84,0 9.84,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 9.84,-0.25 9.84,1.35 | name 9.84,1.85 ? | name 9.84,-0.8 41 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 50]]",
     "c": "The discount is the unshaded part."
    },
    {
     "w": "$\\dfrac{50 - 41}{50} = 0.18$",
     "r": "Divide the saving by $50$.",
     "rules": [
      [
       "Percent of change",
       "$\\dfrac{\\text{amount of change}}{\\text{original amount}} \\times 100$",
       "change $9$, original $50$"
      ]
     ],
     "y": "The change is measured against where it started, so the same change counts for more on a small amount."
    },
    {
     "k": "The saving of $9$ dollars is $18$ out of every $100$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-m6",
   "type": "mcq",
   "kind": "Which tip",
   "stem": "A $\\$50$ bill is paid with $\\$57.50$, tip included. What percent was the tip?",
   "opts": [
    {
     "t": "$13\\%$",
     "fb": "The bill is the base.",
     "ok": false,
     "y": "Divided by $57.50$."
    },
    {
     "t": "$115\\%$",
     "fb": "That is the whole payment.",
     "ok": false,
     "y": "Gave the total share."
    },
    {
     "t": "$15\\%$",
     "fb": "$7.50 \\div 50$.",
     "ok": true
    },
    {
     "t": "$7.5\\%$",
     "fb": "$7.50$ is dollars.",
     "ok": false,
     "y": "Used the dollar amount."
    }
   ],
   "sol": [
    {
     "p": "Find the tip in dollars first."
    },
    {
     "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 10.435,0 10.435,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 10.435,-0.25 10.435,1.35 | name 10.097,1.85 100% | name 10.097,-0.8 50 | seg 12,-0.25 12,1.35 | name 12.337,1.85 ? | name 12.337,-0.8 57.50]]",
     "c": "The tip is the part added after $100\\%$."
    },
    {
     "w": "$\\dfrac{57.50 - 50}{50} = 0.15$",
     "r": "Divide the tip by the bill.",
     "rules": [
      [
       "Percent equation",
       "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
       "$a = 7.5$, $w = 50$"
      ]
     ],
     "y": "Taking $p\\%$ of a number means taking that fraction of it."
    },
    {
     "k": "The tip of $7.50$ is what $0.15$ times the bill gives."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-m7",
   "type": "mcq",
   "kind": "Which estimate",
   "stem": "The actual value is $20$. Which estimate has a percent error of $10\\%$?",
   "opts": [
    {
     "t": "$18$",
     "fb": "The miss of $2$ is a tenth of $20$.",
     "ok": true
    },
    {
     "t": "$10$",
     "fb": "$10$ is the percent, not the estimate.",
     "ok": false,
     "y": "Used the percent as the answer."
    },
    {
     "t": "$30$",
     "fb": "That is $50\\%$ off.",
     "ok": false,
     "y": "Added $10$."
    },
    {
     "t": "$19$",
     "fb": "That is $5\\%$ off.",
     "ok": false,
     "y": "Took a miss of $1$."
    }
   ],
   "sol": [
    {
     "p": "A $10\\%$ error on $20$ is a miss of $2$."
    },
    {
     "w": "$20 - 2 = 18$",
     "r": "Subtract the miss.",
     "rules": [
      [
       "Percent error",
       "$\\dfrac{|\\text{estimate} - \\text{actual}|}{\\text{actual}} \\times 100$",
       "estimate $18$, actual $20$"
      ]
     ],
     "y": "It compares the size of the miss with the true amount."
    },
    {
     "k": "$22$ would also give $10\\%$, but it is not listed."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-m8",
   "type": "mcq",
   "kind": "Time",
   "stem": "How long does $\\$400$ take to earn $\\$60$ at $5\\%$ simple interest?",
   "opts": [
    {
     "t": "$1.5$ years",
     "fb": "Each year earns $20$, not $40$.",
     "ok": false,
     "y": "Doubled the yearly interest."
    },
    {
     "t": "$30$ years",
     "fb": "Use $0.05$.",
     "ok": false,
     "y": "Slipped a place."
    },
    {
     "t": "$3$ years",
     "fb": "$60 \\div 20$.",
     "ok": true
    },
    {
     "t": "$12$ years",
     "fb": "The yearly interest is $20$, not $5$.",
     "ok": false,
     "y": "Divided $60$ by $5$."
    }
   ],
   "sol": [
    {
     "p": "Find the interest for one year first."
    },
    {
     "w": "$60 = 400 \\times 0.05 \\times t$, so $t = 3$",
     "r": "Solve for the time.",
     "rules": [
      [
       "Simple interest",
       "$I = Prt$",
       "$I = 60$, $P = 400$, $r = 0.05$"
      ]
     ],
     "y": "Each year earns the fraction $r$ of the amount $P$, and there are $t$ equal years."
    },
    {
     "k": "Three years of $20$ make $60$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A small percent",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $3.2\\%$ as a decimal and as a fraction in simplest form.",
     "sol": [
      {
       "p": "Divide by $100$, then reduce."
      },
      {
       "w": "$0.032$",
       "r": "Move the point two places left.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{4}{125}$",
       "r": "Write $\\dfrac{32}{1000}$ and reduce by $8$.",
       "m": "A1",
       "rules": [
        [
         "Percent as a decimal",
         "$p\\% = \\dfrac{p}{100}$",
         "$p = 3.2$"
        ]
       ],
       "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
      },
      {
       "k": "Dividing the top by the bottom returns the decimal $0.032$."
      }
     ],
     "ans": "$0.032$ and $\\dfrac{4}{125}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which is larger, $3.2\\%$ or $\\dfrac{1}{30}$?",
     "sol": [
      {
       "p": "Compare both as decimals."
      },
      {
       "w": "$\\dfrac{1}{30} = 0.0333\\ldots$",
       "r": "Divide $1$ by $30$.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{1}{30}$ is larger",
       "r": "Compare with $0.032$.",
       "m": "A1",
       "rules": [
        [
         "Fraction as a division",
         "$\\dfrac{a}{b} = a \\div b$",
         "$1 \\div 30$"
        ]
       ],
       "y": "Sharing $a$ wholes among $b$ people gives each one $\\dfrac{a}{b}$ of a whole."
      },
      {
       "k": "As percents they are $3.33\\%$ and $3.2\\%$."
      }
     ],
     "ans": "$\\dfrac{1}{30}$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Glasses",
   "stem": "In a class of $32$ students, $12$ wear glasses.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What percent wear glasses?",
     "sol": [
      {
       "p": "Use the number with glasses as the part."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 1.5,0 1.5,1.1 0,1.1 | part 1.5,0 3,0 3,1.1 1.5,1.1 | part 3,0 4.5,0 4.5,1.1 3,1.1 | plain 4.5,0 6,0 6,1.1 4.5,1.1 | plain 6,0 7.5,0 7.5,1.1 6,1.1 | plain 7.5,0 9,0 9,1.1 7.5,1.1 | plain 9,0 10.5,0 10.5,1.1 9,1.1 | plain 10.5,0 12,0 12,1.1 10.5,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 4.5,-0.25 4.5,1.35 | name 4.5,1.85 p% | name 4.5,-0.8 12 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 32]]",
       "c": "Let $p$ be the percent."
      },
      {
       "w": "$\\dfrac{12}{32} = \\dfrac{p}{100}$",
       "r": "Write the proportion.",
       "m": "M1",
       "rules": [
        [
         "Percent proportion",
         "$\\dfrac{a}{w} = \\dfrac{p}{100}$, where $a$ is the part, $w$ the whole and $p$ the percent",
         "$a = 12$, $w = 32$"
        ]
       ],
       "y": "Both sides give the part as a share of the whole, one out of the whole and one out of $100$."
      },
      {
       "w": "$37.5\\%$",
       "r": "Solve for $p$.",
       "m": "A1"
      },
      {
       "k": "$12 \\div 32$ is three eighths."
      }
     ],
     "ans": "$37.5\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many more students with glasses would make it half the class, if nobody leaves?",
     "sol": [
      {
       "p": "Each student who starts wearing glasses adds one, and the class stays at $32$."
      },
      {
       "w": "$0.5 \\times 32 = 16$",
       "r": "Find half the class.",
       "m": "M1"
      },
      {
       "w": "$4$ students",
       "r": "Subtract the $12$.",
       "m": "A1"
      },
      {
       "k": "$16 \\div 32$ is exactly one half."
      }
     ],
     "ans": "$4$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Practice time",
   "stem": "A practice lasts $90$ minutes and $40\\%$ of it is drills. Passing takes $25\\%$ of the drill time.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How long are the drills?",
     "sol": [
      {
       "p": "Take $40\\%$ of $90$."
      },
      {
       "w": "$0.4 \\times 90$",
       "r": "Multiply by the decimal.",
       "m": "M1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 40$, $w = 90$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "w": "$36$ minutes",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "$10\\%$ of $90$ is $9$, and four lots make $36$."
      }
     ],
     "ans": "$36$ minutes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What percent of the whole practice is passing?",
     "sol": [
      {
       "p": "Find the passing time and compare with $90$."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 1.2,0 1.2,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 1.2,-0.25 1.2,1.35 | name 1.2,1.85 ? | name 1.2,-0.8 9 | seg 4.8,-0.25 4.8,1.35 | name 4.8,1.85 40% | name 4.8,-0.8 36 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 90]]",
       "c": "Passing is a part of the drills, which are a part of the whole practice."
      },
      {
       "w": "$0.25 \\times 36 = 9$ minutes",
       "r": "Take a quarter of the drills.",
       "m": "M1"
      },
      {
       "w": "$10\\%$",
       "r": "Divide $9$ by $90$.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$a = 9$, $w = 90$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "Since drills are $0.4$ of the time, passing is $0.25 \\times 0.4 = 0.1$."
      }
     ],
     "ans": "$10\\%$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A town",
   "stem": "A town of $1250$ people shrinks by $6\\%$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the new population.",
     "sol": [
      {
       "p": "Subtract $6\\%$ of $1250$."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 11.28,0 11.28,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 11.28,-0.25 11.28,1.35 | name 10.73,1.85 94% | name 10.73,-0.8 ? | seg 12,-0.25 12,1.35 | name 12.55,1.85 100% | name 12.55,-0.8 1250]]",
       "c": "Shrinking by $6\\%$ leaves $94\\%$."
      },
      {
       "w": "$0.06 \\times 1250 = 75$",
       "r": "Find the decrease.",
       "m": "M1"
      },
      {
       "w": "$1175$",
       "r": "Subtract it.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 6$, $w = 1250$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "The town keeps $94\\%$, and that multiplier gives $1175$."
      }
     ],
     "ans": "$1175$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What percent increase would bring it back to $1250$?",
     "sol": [
      {
       "p": "The base is now the smaller population."
      },
      {
       "w": "$\\dfrac{75}{1175}$",
       "r": "Divide the change by $1175$.",
       "m": "M1",
       "rules": [
        [
         "Percent of change",
         "$\\dfrac{\\text{amount of change}}{\\text{original amount}} \\times 100$",
         "change $75$, original $1175$"
        ]
       ],
       "y": "The change is measured against where it started, so the same change counts for more on a small amount."
      },
      {
       "w": "about $6.4\\%$",
       "r": "Change to a percent.",
       "m": "A1"
      },
      {
       "k": "$1175 \\times 1.064$ is close to $1250$."
      }
     ],
     "ans": "about $6.4\\%$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Two coupons",
   "stem": "A $\\$60$ jacket is $30\\%$ off, and a coupon takes another $20\\%$ off the sale price.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the final price.",
     "sol": [
      {
       "p": "Apply the two discounts one after the other."
      },
      {
       "w": "$60 \\times 0.7 = 42$",
       "r": "Apply the first.",
       "m": "M1"
      },
      {
       "w": "$42 \\times 0.8 = 33.60$",
       "r": "Apply the second.",
       "m": "A1",
       "rules": [
        [
         "Discount",
         "$\\text{sale price} = \\text{original price} - \\text{discount}$, with discount $=$ rate $\\times$ original price",
         "rate $20\\%$, original $42$"
        ]
       ],
       "y": "The percent taken off is a share of the starting price."
      },
      {
       "k": "Keeping $70\\%$ and then $80\\%$ means keeping $56\\%$ overall."
      }
     ],
     "ans": "$\\$33.60$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What single discount gives the same price?",
     "sol": [
      {
       "p": "Compare the saving with $60$."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 6.72,0 6.72,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 6.72,-0.25 6.72,1.35 | name 6.72,1.85 ? | name 6.72,-0.8 33.60 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 60]]",
       "c": "The single discount is the unshaded part of the bar."
      },
      {
       "w": "$\\dfrac{60 - 33.60}{60}$",
       "r": "Divide the saving by the original.",
       "m": "M1",
       "rules": [
        [
         "Percent of change",
         "$\\dfrac{\\text{amount of change}}{\\text{original amount}} \\times 100$",
         "change $26.4$, original $60$"
        ]
       ],
       "y": "The change is measured against where it started, so the same change counts for more on a small amount."
      },
      {
       "w": "$44\\%$",
       "r": "Change to a percent.",
       "m": "A1"
      },
      {
       "k": "It is less than $30\\% + 20\\% = 50\\%$."
      }
     ],
     "ans": "$44\\%$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A receipt",
   "stem": "A bill of $\\$64.80$ includes $8\\%$ tax.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the price before tax.",
     "sol": [
      {
       "p": "Let $P$ be the price before tax. The bill is $108\\%$ of it."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 11.111,0 11.111,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 11.111,-0.25 11.111,1.35 | name 10.436,1.85 100% | name 10.436,-0.8 P | seg 12,-0.25 12,1.35 | name 12.676,1.85 108% | name 12.676,-0.8 64.80]]",
       "c": "The bill is $108\\%$ of the price $P$ before tax."
      },
      {
       "w": "$64.80 = 1.08P$",
       "r": "Write the equation.",
       "m": "M1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 108$, $a = 64.8$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "w": "$\\$60$",
       "r": "Divide by $1.08$.",
       "m": "A1"
      },
      {
       "k": "The tax of $4.80$ added to $60$ gives the printed bill."
      }
     ],
     "ans": "$\\$60$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A $20\\%$ tip is given on the price before tax. What is paid in all?",
     "sol": [
      {
       "p": "Add the tip to the bill."
      },
      {
       "w": "$0.2 \\times 60 = 12$",
       "r": "Find the tip.",
       "m": "M1"
      },
      {
       "w": "$\\$76.80$",
       "r": "Add it to $64.80$.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 20$, $w = 60$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "Adding price, tax and tip separately gives $76.80$ as well."
      }
     ],
     "ans": "$\\$76.80$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "GPS distance",
   "stem": "A course is exactly $5$ km long, and a watch records $5.2$ km.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the percent error of the watch.",
     "sol": [
      {
       "p": "The course length is the true value."
      },
      {
       "w": "$\\dfrac{|5.2 - 5|}{5}$",
       "r": "Set up the error fraction.",
       "m": "M1",
       "rules": [
        [
         "Percent error",
         "$\\dfrac{|\\text{estimate} - \\text{actual}|}{\\text{actual}} \\times 100$",
         "estimate $5.2$, actual $5$"
        ]
       ],
       "y": "It compares the size of the miss with the true amount."
      },
      {
       "w": "$4\\%$",
       "r": "Change $0.04$ to a percent.",
       "m": "A1"
      },
      {
       "k": "$4\\%$ of $5$ km is $0.2$ km."
      }
     ],
     "ans": "$4\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A second watch is $2\\%$ short. What does it show?",
     "sol": [
      {
       "p": "Take $2\\%$ of $5$ km off."
      },
      {
       "w": "$0.02 \\times 5 = 0.1$",
       "r": "Find the miss.",
       "m": "M1"
      },
      {
       "w": "$4.9$ km",
       "r": "Subtract from $5$.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 2$, $w = 5$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "The shortfall of $0.1$ km is one fiftieth of the course."
      }
     ],
     "ans": "$4.9$ km"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Earning interest",
   "stem": "Leo deposits $\\$950$ at $2\\%$ simple interest.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the interest after $4$ years.",
     "sol": [
      {
       "p": "Multiply principal, rate and time."
      },
      {
       "w": "$950 \\times 0.02 \\times 4$",
       "r": "Substitute into the formula.",
       "m": "M1",
       "rules": [
        [
         "Simple interest",
         "$I = Prt$",
         "$P = 950$, $r = 0.02$, $t = 4$"
        ]
       ],
       "y": "Each year earns the fraction $r$ of the amount $P$, and there are $t$ equal years."
      },
      {
       "w": "$\\$76$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "One year earns $19$."
      }
     ],
     "ans": "$\\$76$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "After how many years has the deposit earned $\\$133$?",
     "sol": [
      {
       "p": "Divide the interest wanted by one year's interest."
      },
      {
       "w": "$133 = 19t$",
       "r": "Write the equation with $t$ years.",
       "m": "M1"
      },
      {
       "w": "$t = 7$ years",
       "r": "Divide by $19$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "divide by $19$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "Seven years at $\\$19$ each total $\\$133$."
      }
     ],
     "ans": "$7$ years"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Library books",
   "stem": "A library has $1200$ books and $35\\%$ are fiction.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many books are fiction?",
     "sol": [
      {
       "p": "Take $35\\%$ of the total."
      },
      {
       "w": "$0.35 \\times 1200$",
       "r": "Multiply by the decimal.",
       "m": "M1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 35$, $w = 1200$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "w": "$420$ books",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "$10\\%$ is $120$, and three and a half lots make $420$."
      }
     ],
     "ans": "$420$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The library buys $80$ more fiction books. What percent is fiction now?",
     "sol": [
      {
       "p": "Both the fiction count and the total grow by $80$."
      },
      {
       "w": "$500$ fiction of $1280$ books",
       "r": "Add to both numbers.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{500}{1280} = 0.3906\\ldots$",
       "r": "Divide the part by the new whole.",
       "m": "M1",
       "rules": [
        [
         "Percent proportion",
         "$\\dfrac{a}{w} = \\dfrac{p}{100}$, where $a$ is the part, $w$ the whole and $p$ the percent",
         "$a = 500$, $w = 1280$"
        ]
       ],
       "y": "Both sides give the part as a share of the whole, one out of the whole and one out of $100$."
      },
      {
       "w": "about $39.1\\%$",
       "r": "Change to a percent.",
       "m": "A1"
      },
      {
       "k": "Multiplying back, $0.391 \\times 1280$ lands near $500$ books."
      }
     ],
     "ans": "about $39.1\\%$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the percent increase in fiction books.",
     "sol": [
      {
       "p": "Compare the $80$ added books with the old fiction count."
      },
      {
       "w": "$\\dfrac{80}{420}$",
       "r": "Divide the change by $420$.",
       "m": "M1",
       "rules": [
        [
         "Percent of change",
         "$\\dfrac{\\text{amount of change}}{\\text{original amount}} \\times 100$",
         "change $80$, original $420$"
        ]
       ],
       "y": "The change is measured against where it started, so the same change counts for more on a small amount."
      },
      {
       "w": "about $19\\%$",
       "r": "Change to a percent.",
       "m": "A1"
      },
      {
       "k": "About a fifth of the old $420$ is near the $80$ added."
      }
     ],
     "ans": "about $19\\%$"
    }
   ],
   "marks": 7,
   "pages": [
    2,
    3,
    4
   ],
   "calc": false
  },
  {
   "id": "g6-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A television",
   "stem": "A shop buys a television for $\\$300$ and marks it up by $40\\%$.",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the selling price.",
     "sol": [
      {
       "p": "Add the markup to the cost."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 8.571,0 8.571,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 8.571,-0.25 8.571,1.35 | name 8.571,1.85 100% | name 8.571,-0.8 300 | seg 12,-0.25 12,1.35 | name 12,1.85 140% | name 12,-0.8 ?]]",
       "c": ""
      },
      {
       "w": "$300 \\times 1.4$",
       "r": "Apply the markup.",
       "m": "M1",
       "rules": [
        [
         "Markup",
         "$\\text{selling price} = \\text{cost} + \\text{markup}$, with markup $=$ rate $\\times$ cost",
         "rate $40\\%$, cost $300$"
        ]
       ],
       "y": "A shop adds a share of what it paid to cover its costs."
      },
      {
       "w": "$\\$420$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "The markup is $120$."
      }
     ],
     "ans": "$\\$420$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "In a sale the price is cut by $15\\%$. Find the sale price.",
     "sol": [
      {
       "p": "The cut is taken from $420$."
      },
      {
       "w": "$420 \\times 0.85$",
       "r": "Apply the cut.",
       "m": "M1",
       "rules": [
        [
         "Discount",
         "$\\text{sale price} = \\text{original price} - \\text{discount}$, with discount $=$ rate $\\times$ original price",
         "rate $15\\%$, original $420$"
        ]
       ],
       "y": "The percent taken off is a share of the starting price."
      },
      {
       "w": "$\\$357$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "Removing the saving of $63$ from the ticket price leaves $357$."
      }
     ],
     "ans": "$\\$357$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A buyer borrows $\\$357$ at $8\\%$ a year for $6$ months. How much interest is owed?",
     "sol": [
      {
       "p": "Six months is half a year."
      },
      {
       "w": "$357 \\times 0.08 \\times 0.5$",
       "r": "Substitute into the formula.",
       "m": "M1",
       "rules": [
        [
         "Simple interest",
         "$I = Prt$",
         "$P = 357$, $r = 0.08$, $t = 0.5$"
        ]
       ],
       "y": "Each year earns the fraction $r$ of the amount $P$, and there are $t$ equal years."
      },
      {
       "w": "$\\$14.28$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "$8\\%$ of $357$ is $28.56$ a year, and half is $14.28$."
      }
     ],
     "ans": "$\\$14.28$"
    }
   ],
   "marks": 6,
   "pages": [
    4,
    5,
    8
   ],
   "calc": false
  }
 ]
};
