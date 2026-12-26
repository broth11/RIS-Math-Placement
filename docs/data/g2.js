window.UNITS=window.UNITS||{};
window.UNITS.g2={
 "id": "g2",
 "no": 2,
 "title": "Rational Numbers",
 "pages": [
  {
   "n": 1,
   "title": "Rational numbers and decimals",
   "skills": "Rational numbers; converting between fractions and decimals",
   "topic": "Rational numbers",
   "uses": [],
   "goal": "Change between fractions and decimals, including decimals that repeat.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g2-p1-m1",
     "type": "mcq",
     "kind": "Meaning",
     "stem": "Which number is **not** rational?",
     "opts": [
      {
       "t": "$2\\dfrac15$",
       "fb": "It equals $\\dfrac{11}{5}$.",
       "ok": false,
       "y": "Thought a mixed number is not a fraction."
      },
      {
       "t": "$-4$",
       "fb": "$-4 = \\dfrac{-4}{1}$.",
       "ok": false,
       "y": "Thought a negative integer is not a fraction."
      },
      {
       "t": "$0.\\overline{6}$",
       "fb": "It equals $\\dfrac23$.",
       "ok": false,
       "y": "Thought a repeating decimal cannot be a fraction."
      },
      {
       "t": "$\\pi$",
       "fb": "Its decimal never ends and never repeats.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A rational number can be written as one integer over another. Test each choice for that."
      },
      {
       "w": "$-4 = \\dfrac{-4}{1},\\; 0.\\overline{6} = \\dfrac{2}{3},\\; 2\\dfrac15 = \\dfrac{11}{5}$",
       "r": "Write three of the numbers as fractions of integers.",
       "rules": [
        [
         "Rational number",
         "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
         ""
        ]
       ],
       "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
      },
      {
       "k": "The remaining number, $\\pi$, has no such fraction."
      }
     ],
     "marks": 1
    },
    {
     "id": "g2-p1-m2",
     "type": "mcq",
     "kind": "To a decimal",
     "stem": "What is $\\dfrac{7}{8}$ as a decimal?",
     "opts": [
      {
       "t": "$1.14\\ldots$",
       "fb": "The fraction is less than $1$.",
       "ok": false,
       "y": "Divided the denominator by the numerator."
      },
      {
       "t": "$0.78$",
       "fb": "The digits of the fraction are not the digits of the decimal.",
       "ok": false,
       "y": "Wrote the numerator and denominator after the point."
      },
      {
       "t": "$0.875$",
       "fb": "$7 \\div 8 = 0.875$.",
       "ok": true
      },
      {
       "t": "$0.7$",
       "fb": "Eighths are not tenths.",
       "ok": false,
       "y": "Read the numerator as a number of tenths."
      }
     ],
     "sol": [
      {
       "p": "A fraction bar means divide, so divide the top by the bottom."
      },
      {
       "w": "$7 \\div 8 = 0.875$",
       "r": "Carry out the division.",
       "rules": [
        [
         "Fraction as a division",
         "$\\dfrac{a}{b} = a \\div b$",
         "$a = 7$, $b = 8$"
        ]
       ],
       "y": "Sharing $a$ wholes among $b$ people gives each one $\\dfrac{a}{b}$ of a whole."
      },
      {
       "k": "Multiplying back by the denominator, $0.875 \\times 8$ returns the numerator $7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g2-p1-m3",
     "type": "mcq",
     "kind": "Repeating",
     "stem": "What is $\\dfrac{5}{11}$ as a decimal?",
     "opts": [
      {
       "t": "$0.4\\overline{5}$",
       "fb": "Both digits repeat.",
       "ok": false,
       "y": "Put the bar over the last digit only."
      },
      {
       "t": "$0.\\overline{45}$",
       "fb": "The digits $45$ repeat for ever.",
       "ok": true
      },
      {
       "t": "$0.45$",
       "fb": "That equals $\\dfrac{9}{20}$.",
       "ok": false,
       "y": "Stopped the division and dropped the repeat."
      },
      {
       "t": "$0.\\overline{4}$",
       "fb": "That equals $\\dfrac49$.",
       "ok": false,
       "y": "Repeated only one digit."
      }
     ],
     "sol": [
      {
       "p": "Divide, and watch for a remainder that has appeared before."
      },
      {
       "w": "$5 \\div 11 = 0.454545\\ldots$",
       "r": "Divide until the digits start again."
      },
      {
       "w": "$0.\\overline{45}$",
       "r": "Put a bar over the block that repeats.",
       "rules": [
        [
         "Repeating decimal",
         "if a block of $n$ digits repeats, $10^n x - x$ is a whole number",
         ""
        ]
       ],
       "y": "Moving one full block lines up the endless tails, so subtracting removes them."
      },
      {
       "k": "$11 \\times 0.4545 = 4.9995$, very close to $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g2-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Both directions",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $-\\dfrac{11}{20}$ as a decimal.",
       "sol": [
        {
         "p": "Turn the denominator into $100$, and keep the negative sign."
        },
        {
         "w": "$\\dfrac{11}{20} = \\dfrac{55}{100}$",
         "r": "Multiply the top and bottom by $5$.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$k = 5$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$-0.55$",
         "r": "Write the hundredths as a decimal and attach the sign.",
         "m": "A1"
        },
        {
         "k": "A little over one half, and $0.55$ is a little over $0.5$."
        }
       ],
       "ans": "$-0.55$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $1.24$ as a mixed number in simplest form.",
       "sol": [
        {
         "p": "Read the place value of the last digit, then reduce."
        },
        {
         "w": "$1.24 = 1\\dfrac{24}{100}$",
         "r": "Write the decimal part as hundredths.",
         "m": "M1"
        },
        {
         "w": "$1\\dfrac{6}{25}$",
         "r": "Divide the top and bottom by $4$.",
         "m": "A1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$k = 4$, used backwards"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "k": "A calculator division $6 \\div 25$ shows $0.24$, the decimal part we started with."
        }
       ],
       "ans": "$1\\dfrac{6}{25}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g2-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Which is greater?",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $\\dfrac{5}{6}$ as a decimal.",
       "sol": [
        {
         "p": "The denominator has a factor of $3$, so expect the digits to repeat."
        },
        {
         "w": "$5 \\div 6 = 0.8333\\ldots$",
         "r": "Divide $5$ by $6$.",
         "m": "M1",
         "rules": [
          [
           "Fraction as a division",
           "$\\dfrac{a}{b} = a \\div b$",
           "$a = 5$, $b = 6$"
          ]
         ],
         "y": "Sharing $a$ wholes among $b$ people gives each one $\\dfrac{a}{b}$ of a whole."
        },
        {
         "w": "$0.8\\overline{3}$",
         "r": "Put the bar over the digit that repeats.",
         "m": "A1",
         "rules": [
          [
           "Repeating decimal",
           "if a block of $n$ digits repeats, $10^n x - x$ is a whole number",
           ""
          ]
         ],
         "y": "Moving one full block lines up the endless tails, so subtracting removes them."
        },
        {
         "k": "$\\dfrac56$ is one sixth short of $1$, about $0.17$ short."
        }
       ],
       "ans": "$0.8\\overline{3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "One plant is $\\dfrac56$ m tall and another is $0.82$ m tall. Which is taller?",
       "sol": [
        {
         "p": "Compare two decimals digit by digit."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0.80 | seg 2.4,-0.15 2.4,0.15 | seg 4.8,-0.15 4.8,0.15 | seg 7.2,-0.15 7.2,0.15 | seg 9.6,-0.15 9.6,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 0.85 | dot 4.8,0 | name 4.8,0.7 0.82 | dot 8,0 | name 8,0.7 5/6]]",
         "c": "Zoom in between $0.80$ and $0.85$."
        },
        {
         "w": "$0.833\\ldots$ and $0.820$",
         "r": "Write both to the same number of places.",
         "m": "M1"
        },
        {
         "w": "The $\\dfrac56$ m plant is taller",
         "r": "Compare the hundredths digits.",
         "m": "A1"
        },
        {
         "k": "The difference is about $1.3$ cm."
        }
       ],
       "ans": "The $\\dfrac56$ m plant"
      }
     ],
     "marks": 4
    },
    {
     "id": "g2-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From repeating to fraction",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $0.\\overline{27}$ as a fraction in simplest form.",
       "sol": [
        {
         "p": "Two digits repeat, so a shift of two places lines the tails up and they cancel."
        },
        {
         "w": "$x = 0.272727\\ldots$ and $100x = 27.272727\\ldots$",
         "r": "Let $x$ be the decimal and multiply by $100$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying both sides",
           "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
           "$c = 100$"
          ]
         ],
         "y": "Equal amounts stay equal when both are scaled in the same way."
        },
        {
         "w": "$99x = 27$",
         "r": "Subtract the first equation from the second.",
         "m": "M1",
         "y": "Both numbers have the same endless tail, so the difference is a whole number."
        },
        {
         "w": "$x = \\dfrac{27}{99} = \\dfrac{3}{11}$",
         "r": "Divide by $99$ and reduce.",
         "m": "A1"
        },
        {
         "k": "Long division of $3$ by $11$ brings back the digits $2$ and $7$ again and again."
        }
       ],
       "ans": "$\\dfrac{3}{11}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A rational number lies between $\\dfrac{2}{7}$ and $\\dfrac13$. Write one as a fraction and explain.",
       "sol": [
        {
         "p": "Give both fractions a larger common denominator so that there is room between them."
        },
        {
         "w": "$\\dfrac{2}{7} = \\dfrac{12}{42}$ and $\\dfrac{1}{3} = \\dfrac{14}{42}$",
         "r": "Use the denominator $42$.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$k = 6$ and $k = 14$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$\\dfrac{13}{42}$ lies between them",
         "r": "Choose the fraction in the gap.",
         "m": "A1"
        },
        {
         "k": "In decimals, $0.2857 < 0.3095 < 0.3333$."
        }
       ],
       "ans": "$\\dfrac{13}{42}$"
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
   "title": "Adding rational numbers",
   "skills": "Adding rational numbers",
   "topic": "Rational numbers",
   "uses": [
    1
   ],
   "goal": "Add positive and negative fractions and decimals.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g2-p2-m1",
     "type": "mcq",
     "kind": "Decimals",
     "stem": "What is $-4.6 + 1.9$?",
     "opts": [
      {
       "t": "$-6.5$",
       "fb": "The signs differ, so the sizes subtract.",
       "ok": false,
       "y": "Added the sizes."
      },
      {
       "t": "$2.7$",
       "fb": "The larger size is negative.",
       "ok": false,
       "y": "Dropped the sign."
      },
      {
       "t": "$-2.7$",
       "fb": "The negative size is larger by $2.7$.",
       "ok": true
      },
      {
       "t": "$6.5$",
       "fb": "The answer must be below $1.9$.",
       "ok": false,
       "y": "Added the sizes and lost the sign."
      }
     ],
     "sol": [
      {
       "p": "The signs differ, so take the smaller size from the larger one."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −5 | seg 1,-0.15 1,0.15 | seg 2,-0.15 2,0.15 | name 2,-0.65 −4 | seg 3,-0.15 3,0.15 | seg 4,-0.15 4,0.15 | name 4,-0.65 −3 | seg 5,-0.15 5,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 −2 | seg 7,-0.15 7,0.15 | seg 8,-0.15 8,0.15 | name 8,-0.65 −1 | seg 9,-0.15 9,0.15 | seg 10,-0.15 10,0.15 | name 10,-0.65 0 | seg 11,-0.15 11,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 1 | arr 10,0.75 0.8,0.75 | name 5.4,1.25 −4.6 | arr 0.8,1.9 4.6,1.9 | name 2.7,2.4 +1.9 | dash 0.8,0.75 0.8,1.9]]",
       "c": "Go left $4.6$, then come back $1.9$."
      },
      {
       "w": "$4.6 - 1.9 = 2.7$, so the sum is $-2.7$",
       "r": "Subtract the sizes and keep the sign of $-4.6$.",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "sizes $4.6$ and $1.9$"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "k": "Taking the $1.9$ away again from $-2.7$ returns the starting value $-4.6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g2-p2-m2",
     "type": "mcq",
     "kind": "Fractions",
     "stem": "What is $-\\dfrac{3}{8} + \\left(-\\dfrac14\\right)$?",
     "opts": [
      {
       "t": "$-\\dfrac58$",
       "fb": "$\\dfrac14 = \\dfrac28$, and both are negative.",
       "ok": true
      },
      {
       "t": "$\\dfrac58$",
       "fb": "A sum of two negatives is negative.",
       "ok": false,
       "y": "Lost the sign."
      },
      {
       "t": "$-\\dfrac{4}{12}$",
       "fb": "Denominators are not added.",
       "ok": false,
       "y": "Added tops and bottoms separately."
      },
      {
       "t": "$-\\dfrac18$",
       "fb": "The signs match, so the sizes add.",
       "ok": false,
       "y": "Subtracted the sizes."
      }
     ],
     "sol": [
      {
       "p": "Use a common denominator, then add as two negative numbers."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −1 | seg 1.5,-0.15 1.5,0.15 | seg 3,-0.15 3,0.15 | seg 4.5,-0.15 4.5,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 −1/2 | seg 7.5,-0.15 7.5,0.15 | seg 9,-0.15 9,0.15 | seg 10.5,-0.15 10.5,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 0 | arr 12,0.75 7.5,0.75 | name 9.75,1.25 −3/8 | arr 7.5,1.9 4.5,1.9 | name 6,2.4 −2/8 | dash 7.5,0.75 7.5,1.9]]",
       "c": "Mark eighths. Both arrows go left."
      },
      {
       "w": "$-\\dfrac38 + \\left(-\\dfrac28\\right) = -\\dfrac58$",
       "r": "Write both fractions in eighths and add the sizes.",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "$c = 8$"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "k": "On a ruler marked in eighths, three marks and two more make five."
      }
     ],
     "marks": 1
    },
    {
     "id": "g2-p2-m3",
     "type": "mcq",
     "kind": "Sign",
     "stem": "If $a$ is positive, $b$ is negative and $|b| > a$, then $a + b$ is",
     "opts": [
      {
       "t": "negative",
       "fb": "The negative number is further from zero.",
       "ok": true
      },
      {
       "t": "impossible to tell",
       "fb": "The sizes are compared in the question.",
       "ok": false,
       "y": "Did not use the information about the sizes."
      },
      {
       "t": "zero",
       "fb": "That needs equal sizes.",
       "ok": false,
       "y": "Treated any two opposite signs as cancelling."
      },
      {
       "t": "positive",
       "fb": "The larger size decides the sign.",
       "ok": false,
       "y": "Took the sign of the positive number."
      }
     ],
     "sol": [
      {
       "p": "Try numbers that fit the description and see what sign appears."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | seg 1.333,-0.15 1.333,0.15 | seg 2.667,-0.15 2.667,0.15 | seg 4,-0.15 4,0.15 | seg 5.333,-0.15 5.333,0.15 | seg 6.667,-0.15 6.667,0.15 | seg 8,-0.15 8,0.15 | name 8,-0.65 0 | seg 9.333,-0.15 9.333,0.15 | seg 10.667,-0.15 10.667,0.15 | seg 12,-0.15 12,0.15 | arr 8,0.75 10.667,0.75 | name 9.333,1.25 a | arr 10.667,1.9 4,1.9 | name 7.333,2.4 b | dash 10.667,0.75 10.667,1.9]]",
       "c": "The arrow for $b$ is longer, so it goes past zero."
      },
      {
       "w": "$a = 2,\\; b = -5$ gives $a + b = -3$",
       "r": "Choose an example with $|b| > a$.",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "the larger size is $|b|$"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "k": "Another example, $1 + (-9) = -8$, agrees."
      }
     ],
     "marks": 1
    },
    {
     "id": "g2-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two sums",
     "stem": "",
     "hint": "estimate",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$-\\dfrac{5}{6} + \\dfrac{1}{4}$",
       "sol": [
        {
         "p": "Twelfths hold both sixths and quarters."
        },
        {
         "w": "$-\\dfrac{10}{12} + \\dfrac{3}{12}$",
         "r": "Write both fractions with denominator $12$.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$k = 2$ and $k = 3$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −1 | seg 1,-0.15 1,0.15 | seg 2,-0.15 2,0.15 | seg 3,-0.15 3,0.15 | seg 4,-0.15 4,0.15 | seg 5,-0.15 5,0.15 | seg 6,-0.15 6,0.15 | seg 7,-0.15 7,0.15 | seg 8,-0.15 8,0.15 | seg 9,-0.15 9,0.15 | seg 10,-0.15 10,0.15 | seg 11,-0.15 11,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 0 | arr 12,0.75 2,0.75 | name 7,1.25 −10/12 | arr 2,1.9 5,1.9 | name 3.5,2.4 +3/12 | dash 2,0.75 2,1.9]]",
         "c": "Mark twelfths. Go left $10$, then come back $3$."
        },
        {
         "w": "$-\\dfrac{7}{12}$",
         "r": "Subtract the sizes and keep the negative sign.",
         "m": "A1",
         "rules": [
          [
           "Adding with different signs",
           "subtract the smaller size from the larger, and keep the sign of the larger",
           "sizes $\\dfrac{10}{12}$ and $\\dfrac{3}{12}$"
          ]
         ],
         "y": "The two moves go opposite ways, so part of the longer one is undone."
        },
        {
         "k": "$-\\dfrac{7}{12}$ is between $-1$ and $0$, as it should be."
        }
       ],
       "ans": "$-\\dfrac{7}{12}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$-2.35 + (-4.8)$",
       "sol": [
        {
         "p": "Line up the decimal points."
        },
        {
         "w": "$2.35 + 4.80 = 7.15$",
         "r": "Add the sizes with a zero filling the empty place.",
         "m": "M1"
        },
        {
         "w": "$-7.15$",
         "r": "Keep the negative sign.",
         "m": "A1",
         "rules": [
          [
           "Adding with the same sign",
           "add the two sizes and keep the sign",
           "both negative"
          ]
         ],
         "y": "Two moves in the same direction on a number line add up."
        },
        {
         "k": "Rounded, $-2 - 5 = -7$."
        }
       ],
       "ans": "$-7.15$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g2-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A stock price",
     "stem": "A share costs $\\$24.50$ on Monday. It changes by $-\\$1.75$ on Tuesday and $+\\$0.40$ on Wednesday.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the price after Wednesday.",
       "sol": [
        {
         "p": "Add the two changes to the starting price, with their signs."
        },
        {
         "w": "$24.50 + (-1.75) + 0.40$",
         "r": "Write the price as a sum.",
         "m": "M1"
        },
        {
         "w": "$\\$23.15$",
         "r": "Add from left to right.",
         "m": "A1",
         "rules": [
          [
           "Adding with different signs",
           "subtract the smaller size from the larger, and keep the sign of the larger",
           "first $24.50$ and $1.75$"
          ]
         ],
         "y": "The two moves go opposite ways, so part of the longer one is undone."
        },
        {
         "k": "The net change is $-1.35$, and $24.50 - 1.35 = 23.15$."
        }
       ],
       "ans": "$\\$23.15$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What change on Thursday would bring the price back to $\\$24.50$?",
       "sol": [
        {
         "p": "Find the change that undoes the net fall."
        },
        {
         "w": "$24.50 - 23.15$",
         "r": "Subtract the current price from the target.",
         "m": "M1",
         "rules": [
          [
           "Change",
           "$\\text{change} = \\text{new} - \\text{old}$",
           "new $24.50$, old $23.15$"
          ]
         ],
         "y": "The change is what must be added to the old value to reach the new one."
        },
        {
         "w": "$+\\$1.35$",
         "r": "Work out the difference.",
         "m": "A1"
        },
        {
         "k": "Buying at $\\$23.15$ and gaining $\\$1.35$ brings the share to $\\$24.50$."
        }
       ],
       "ans": "$+\\$1.35$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g2-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A water tank",
     "stem": "A tank is $\\dfrac34$ full. Then $\\dfrac{2}{3}$ of a tank is pumped out and $\\dfrac{1}{2}$ of a tank is pumped in.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "What fraction of the tank is full now?",
       "sol": [
        {
         "p": "Pumping out is negative and pumping in is positive. Twelfths fit all three fractions."
        },
        {
         "w": "$\\dfrac34 + \\left(-\\dfrac23\\right) + \\dfrac12$",
         "r": "Write the three amounts as one sum.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 empty | seg 1,-0.15 1,0.15 | seg 2,-0.15 2,0.15 | seg 3,-0.15 3,0.15 | seg 4,-0.15 4,0.15 | seg 5,-0.15 5,0.15 | seg 6,-0.15 6,0.15 | seg 7,-0.15 7,0.15 | seg 8,-0.15 8,0.15 | seg 9,-0.15 9,0.15 | seg 10,-0.15 10,0.15 | seg 11,-0.15 11,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 full | arr 0,0.75 9,0.75 | name 4.5,1.25 9/12 | arr 9,1.9 1,1.9 | name 5,2.4 −8/12 | dash 9,0.75 9,1.9 | arr 1,3.05 7,3.05 | name 4,3.55 +6/12 | dash 1,1.9 1,3.05]]",
         "c": "Mark the tank in twelfths and follow the changes."
        },
        {
         "w": "$\\dfrac{9}{12} - \\dfrac{8}{12} + \\dfrac{6}{12}$",
         "r": "Change each fraction into twelfths.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$k = 3, 4, 6$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$\\dfrac{7}{12}$",
         "r": "Combine the numerators.",
         "m": "A1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "$c = 12$"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "k": "The tank never goes below empty or above full: $\\dfrac{1}{12}$ then $\\dfrac{7}{12}$."
        }
       ],
       "ans": "$\\dfrac{7}{12}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The tank holds $240$ liters. How many more liters fill it?",
       "sol": [
        {
         "p": "The empty part is what is left of one whole tank."
        },
        {
         "w": "$1 - \\dfrac{7}{12} = \\dfrac{5}{12}$",
         "r": "Find the empty fraction.",
         "m": "M1"
        },
        {
         "w": "$100$ liters",
         "r": "Take $\\dfrac{5}{12}$ of $240$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying fractions",
           "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
           "$\\dfrac{5}{12}$ of $240$"
          ]
         ],
         "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
        },
        {
         "k": "There are $140$ liters inside, and $140 + 100 = 240$."
        }
       ],
       "ans": "$100$ liters"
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
   "title": "Subtracting rational numbers",
   "skills": "Subtracting rational numbers; distance on a number line",
   "topic": "Rational numbers",
   "uses": [
    2
   ],
   "goal": "Subtract by adding the opposite, and find the distance between two points.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g2-p3-m1",
     "type": "mcq",
     "kind": "Fractions",
     "stem": "What is $\\dfrac25 - \\dfrac{7}{10}$?",
     "opts": [
      {
       "t": "$\\dfrac{3}{10}$",
       "fb": "More is taken away than there is.",
       "ok": false,
       "y": "Subtracted the smaller from the larger."
      },
      {
       "t": "$-\\dfrac{5}{5}$",
       "fb": "Denominators are not subtracted.",
       "ok": false,
       "y": "Subtracted tops and bottoms separately."
      },
      {
       "t": "$-\\dfrac{3}{10}$",
       "fb": "$\\dfrac{4}{10} - \\dfrac{7}{10}$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{11}{10}$",
       "fb": "This is a subtraction.",
       "ok": false,
       "y": "Added the fractions."
      }
     ],
     "sol": [
      {
       "p": "Write both in tenths, then see which part is larger."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | seg 1.2,-0.15 1.2,0.15 | seg 2.4,-0.15 2.4,0.15 | seg 3.6,-0.15 3.6,0.15 | seg 4.8,-0.15 4.8,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 0 | seg 7.2,-0.15 7.2,0.15 | seg 8.4,-0.15 8.4,0.15 | seg 9.6,-0.15 9.6,0.15 | seg 10.8,-0.15 10.8,0.15 | seg 12,-0.15 12,0.15 | arr 6,0.75 10.8,0.75 | name 8.4,1.25 4/10 | arr 10.8,1.9 2.4,1.9 | name 6.6,2.4 −7/10 | dash 10.8,0.75 10.8,1.9]]",
       "c": "Mark tenths. The second arrow goes past zero."
      },
      {
       "w": "$\\dfrac{4}{10} - \\dfrac{7}{10} = -\\dfrac{3}{10}$",
       "r": "Subtract the numerators over tenths.",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "$c = 10$"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "k": "In tenths this is three short plus seven forward, leaving four tenths."
      }
     ],
     "marks": 1
    },
    {
     "id": "g2-p3-m2",
     "type": "mcq",
     "kind": "Distance",
     "stem": "What is the distance between $-2.5$ and $4$ on a number line?",
     "opts": [
      {
       "t": "$-1.5$",
       "fb": "A distance comes from subtracting positions.",
       "ok": false,
       "y": "Subtracted the sizes in the wrong order."
      },
      {
       "t": "$6.5$",
       "fb": "$2.5$ units to zero and $4$ more.",
       "ok": true
      },
      {
       "t": "$-6.5$",
       "fb": "A distance is never negative.",
       "ok": false,
       "y": "Left out the absolute value."
      },
      {
       "t": "$1.5$",
       "fb": "The points are on opposite sides of zero.",
       "ok": false,
       "y": "Subtracted the sizes, $4 - 2.5$."
      }
     ],
     "sol": [
      {
       "p": "Distance is the size of the difference of the two positions."
      },
      {
       "f": "[[geo -4 5 -1.2 1.6 | seg -3.5,0 4.6,0 | dot -2.5,0 | dot 4,0 | dot 0,0 | tag -2.5,0 s -2.5 | tag 4,0 s 4 | tag 0,0 s 0 | dim -2.5,0.6 4,0.6 ?]]",
       "c": "Mark both points."
      },
      {
       "w": "$|4 - (-2.5)| = 6.5$",
       "r": "Subtract the positions and take the size.",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$x = 4$, $c = -2.5$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "Counting from $-2.5$ to $-0.5$, $1.5$ and then $4$ covers $2 + 2 + 2.5$ units."
      }
     ],
     "marks": 1
    },
    {
     "id": "g2-p3-m3",
     "type": "mcq",
     "kind": "Negative decimals",
     "stem": "What is $-1.2 - (-3.05)$?",
     "opts": [
      {
       "t": "$-1.85$",
       "fb": "The positive size is larger.",
       "ok": false,
       "y": "Kept the sign of the first number."
      },
      {
       "t": "$1.85$",
       "fb": "$-1.2 + 3.05$.",
       "ok": true
      },
      {
       "t": "$-4.25$",
       "fb": "Taking away a negative adds.",
       "ok": false,
       "y": "Added $-3.05$."
      },
      {
       "t": "$2.93$",
       "fb": "Line up the decimal points.",
       "ok": false,
       "y": "Lined up the last digits instead."
      }
     ],
     "sol": [
      {
       "p": "Change to addition of the opposite and line up the decimal points."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −1.5 | seg 1.714,-0.15 1.714,0.15 | name 1.714,-0.65 −1 | seg 3.429,-0.15 3.429,0.15 | name 3.429,-0.65 −0.5 | seg 5.143,-0.15 5.143,0.15 | name 5.143,-0.65 0 | seg 6.857,-0.15 6.857,0.15 | name 6.857,-0.65 0.5 | seg 8.571,-0.15 8.571,0.15 | name 8.571,-0.65 1 | seg 10.286,-0.15 10.286,0.15 | name 10.286,-0.65 1.5 | seg 12,-0.15 12,0.15 | name 12,-0.65 2 | arr 5.143,0.75 1.029,0.75 | name 3.086,1.25 −1.2 | arr 1.029,1.9 11.486,1.9 | name 6.257,2.4 +3.05 | dash 1.029,0.75 1.029,1.9]]",
       "c": "Subtracting a negative number goes to the right."
      },
      {
       "w": "$-1.20 + 3.05 = 1.85$",
       "r": "Add the opposite of $-3.05$.",
       "rules": [
        [
         "Subtracting a number",
         "$a - b = a + (-b)$",
         "$a = -1.2$, $b = -3.05$"
        ]
       ],
       "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
      },
      {
       "k": "Putting $-3.05$ back onto $1.85$ lands on the starting number."
      }
     ],
     "marks": 1
    },
    {
     "id": "g2-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two differences",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$-\\dfrac{2}{3} - \\dfrac{5}{9}$",
       "sol": [
        {
         "p": "Both moves are to the left, and ninths hold thirds."
        },
        {
         "w": "$-\\dfrac{6}{9} + \\left(-\\dfrac59\\right)$",
         "r": "Change to adding the opposite, in ninths.",
         "m": "M1",
         "rules": [
          [
           "Subtracting a number",
           "$a - b = a + (-b)$",
           "$b = \\dfrac59$"
          ]
         ],
         "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
        },
        {
         "w": "$-\\dfrac{11}{9} = -1\\dfrac29$",
         "r": "Add the sizes and keep the sign.",
         "m": "A1",
         "rules": [
          [
           "Adding with the same sign",
           "add the two sizes and keep the sign",
           "both negative"
          ]
         ],
         "y": "Two moves in the same direction on a number line add up."
        },
        {
         "k": "The result is below $-1$, since $\\dfrac23 + \\dfrac59$ is more than one."
        }
       ],
       "ans": "$-1\\dfrac29$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$6.4 - (-2.75)$",
       "sol": [
        {
         "p": "Subtracting a negative turns into adding."
        },
        {
         "w": "$6.4 + 2.75$",
         "r": "Add the opposite of $-2.75$.",
         "m": "M1",
         "rules": [
          [
           "Subtracting a number",
           "$a - b = a + (-b)$",
           "$a = 6.4$, $b = -2.75$"
          ]
         ],
         "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
        },
        {
         "w": "$9.15$",
         "r": "Line up the points and add.",
         "m": "A1"
        },
        {
         "k": "Taking the added amount off again leaves the $6.4$ we began with."
        }
       ],
       "ans": "$9.15$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g2-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Paint in a tin",
     "stem": "A tin holds $2\\dfrac14$ liters of paint. $\\dfrac{5}{8}$ liter is used on a door and $\\dfrac12$ liter on a window frame.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How much paint is left?",
       "sol": [
        {
         "p": "Write the mixed number in eighths so that every amount uses the same unit."
        },
        {
         "f": "[[geo auto 300 90 | poly 0,0 3.25,0 3.25,1.2 0,1.2 | name 1.625,0.6 5/8 | poly 3.25,0 5.85,0 5.85,1.2 3.25,1.2 | name 4.55,0.6 4/8 | part 5.85,0 11.7,0 11.7,1.2 5.85,1.2 | name 8.775,0.6 ? | dim 0,1.2 11.7,1.2 18/8 liters | seg 5.85,2.526 5.85,2.526]]",
         "c": "The bar is all the paint. Take off the door and the window frame."
        },
        {
         "w": "$\\dfrac{18}{8} - \\dfrac{5}{8} - \\dfrac{4}{8}$",
         "r": "Change all three amounts into eighths.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$2\\dfrac14 = \\dfrac94 = \\dfrac{18}{8}$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$\\dfrac{9}{8}$",
         "r": "Subtract the numerators.",
         "m": "M1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "$c = 8$"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "w": "$1\\dfrac18$ liters",
         "r": "Write it as a mixed number.",
         "m": "A1"
        },
        {
         "k": "About $1.1$ liters were used, and $1.1 + 1.1$ is close to $2.25$."
        }
       ],
       "ans": "$1\\dfrac18$ liters"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Is there enough for a fence that needs $1.2$ liters?",
       "sol": [
        {
         "p": "Compare the two amounts as decimals."
        },
        {
         "w": "No, because $1.125 < 1.2$",
         "r": "Change $1\\dfrac18$ to a decimal.",
         "m": "A1",
         "rules": [
          [
           "Fraction as a division",
           "$\\dfrac{a}{b} = a \\div b$",
           "$1 \\div 8 = 0.125$"
          ]
         ],
         "y": "Sharing $a$ wholes among $b$ people gives each one $\\dfrac{a}{b}$ of a whole."
        },
        {
         "k": "The fence is short by $0.075$ liter."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 4
    },
    {
     "id": "g2-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Points on a line",
     "stem": "Point $A$ is at $-2\\dfrac13$ on a number line. Point $B$ is at $1\\dfrac56$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the distance $AB$.",
       "sol": [
        {
         "p": "Take the left position from the right one."
        },
        {
         "f": "[[geo auto 330 120 | arr 0,0 11,0 | arr 0,0 -1,0 | dot 0.0,0 | name 0.0,0.7 A | name 0.0,-1 −2 1/3 | dot 5.6,0 | name 5.6,-1 0 | dot 10.0,0 | name 10.0,0.7 B | name 10.0,-1 1 5/6]]",
         "c": "$A$ and $B$ are on opposite sides of zero, so the distance is the two sizes added."
        },
        {
         "w": "$1\\dfrac56 - \\left(-2\\dfrac13\\right)$",
         "r": "Subtract the position of $A$ from that of $B$.",
         "m": "M1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "$x = 1\\dfrac56$, $c = -2\\dfrac13$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "w": "$\\dfrac{11}{6} + \\dfrac{14}{6} = \\dfrac{25}{6}$",
         "r": "Add the opposite in sixths.",
         "m": "A1"
        },
        {
         "k": "In rounded decimals the two sizes are $2.33$ and $1.83$, together close to $4.17$."
        }
       ],
       "ans": "$\\dfrac{25}{6}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Point $C$ is halfway between $A$ and $B$. Find its position.",
       "sol": [
        {
         "p": "Halfway means moving half of the distance from $A$."
        },
        {
         "f": "[[geo -3 2.5 -1.2 1.4 | seg -2.8,0 2.3,0 | dot -2.333,0 | dot 1.833,0 | dot -0.25,0 | tag -2.333,0 s A | tag 1.833,0 s B | tag -0.25,0 s C | tag 0,0 n 0 | dot 0,0]]",
         "c": "$C$ is the middle point of the segment from $A$ to $B$."
        },
        {
         "w": "$\\dfrac12 \\times \\dfrac{25}{6} = \\dfrac{25}{12}$",
         "r": "Halve the distance.",
         "m": "M1",
         "rules": [
          [
           "Multiplying fractions",
           "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
           "half of $\\dfrac{25}{6}$"
          ]
         ],
         "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
        },
        {
         "w": "$-\\dfrac{28}{12} + \\dfrac{25}{12}$",
         "r": "Add it to the position of $A$.",
         "m": "M1"
        },
        {
         "w": "$-\\dfrac14$",
         "r": "Combine and reduce.",
         "m": "A1",
         "rules": [
          [
           "Adding with different signs",
           "subtract the smaller size from the larger, and keep the sign of the larger",
           "sizes $28$ and $25$ twelfths"
          ]
         ],
         "y": "The two moves go opposite ways, so part of the longer one is undone."
        },
        {
         "k": "From $B$, taking away $\\dfrac{25}{12}$ lands on the same point: $\\dfrac{22}{12} - \\dfrac{25}{12} = -\\dfrac{3}{12}$."
        }
       ],
       "ans": "$-\\dfrac14$"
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
   "title": "Multiplying and dividing rational numbers",
   "skills": "Multiplying and dividing rational numbers",
   "topic": "Rational numbers",
   "uses": [
    3
   ],
   "goal": "Find the sign, then multiply or divide the sizes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g2-p4-m1",
     "type": "mcq",
     "kind": "Product",
     "stem": "What is $-\\dfrac34 \\times \\dfrac{8}{9}$?",
     "opts": [
      {
       "t": "$\\dfrac23$",
       "fb": "One factor is negative.",
       "ok": false,
       "y": "Lost the sign."
      },
      {
       "t": "$-\\dfrac{27}{32}$",
       "fb": "Do not flip when multiplying.",
       "ok": false,
       "y": "Used the reciprocal of the second fraction."
      },
      {
       "t": "$-\\dfrac{11}{13}$",
       "fb": "Multiply, do not add.",
       "ok": false,
       "y": "Added the tops and the bottoms."
      },
      {
       "t": "$-\\dfrac23$",
       "fb": "$\\dfrac{24}{36}$ reduces to $\\dfrac23$, and the sign is negative.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "One negative factor makes a negative product. Cancel common factors first."
      },
      {
       "w": "$-\\dfrac{3 \\times 8}{4 \\times 9} = -\\dfrac23$",
       "r": "Multiply the tops and the bottoms, then reduce.",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "$\\dfrac34$ and $\\dfrac89$"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "k": "Three quarters of $\\dfrac89$ is six ninths."
      }
     ],
     "marks": 1
    },
    {
     "id": "g2-p4-m2",
     "type": "mcq",
     "kind": "Quotient",
     "stem": "What is $-4.8 \\div (-0.6)$?",
     "hint": "estimate",
     "opts": [
      {
       "t": "$8$",
       "fb": "Both numbers are negative, and $48 \\div 6 = 8$.",
       "ok": true
      },
      {
       "t": "$0.8$",
       "fb": "Shift both decimals the same way.",
       "ok": false,
       "y": "Moved the point in only one number."
      },
      {
       "t": "$2.88$",
       "fb": "This is a division.",
       "ok": false,
       "y": "Multiplied the sizes."
      },
      {
       "t": "$-8$",
       "fb": "Matching signs give a positive quotient.",
       "ok": false,
       "y": "Kept a negative sign."
      }
     ],
     "sol": [
      {
       "p": "Make the divisor a whole number by multiplying both numbers by ten."
      },
      {
       "w": "$48 \\div 6 = 8$, and the quotient is positive",
       "r": "Multiply both numbers by $10$, then divide.",
       "rules": [
        [
         "Signs in a quotient",
         "same signs give a positive quotient, different signs a negative one",
         "both negative"
        ]
       ],
       "y": "Division undoes multiplication, so the signs follow the same pattern."
      },
      {
       "k": "The answer times the divisor, $8$ lots of $-0.6$, rebuilds $-4.8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g2-p4-m3",
     "type": "mcq",
     "kind": "Reciprocal",
     "stem": "Which is equal to $\\dfrac25 \\div \\left(-\\dfrac{3}{7}\\right)$?",
     "opts": [
      {
       "t": "$\\dfrac25 \\times \\left(-\\dfrac37\\right)$",
       "fb": "The divisor must be turned over.",
       "ok": false,
       "y": "Multiplied without the reciprocal."
      },
      {
       "t": "$\\dfrac52 \\times \\left(-\\dfrac37\\right)$",
       "fb": "Only the second fraction is turned over.",
       "ok": false,
       "y": "Flipped the first fraction."
      },
      {
       "t": "$\\dfrac25 \\times \\dfrac73$",
       "fb": "The sign stays with the number.",
       "ok": false,
       "y": "Dropped the negative sign."
      },
      {
       "t": "$\\dfrac25 \\times \\left(-\\dfrac73\\right)$",
       "fb": "Multiply by the reciprocal of the divisor.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Dividing by a fraction becomes multiplying by it upside down."
      },
      {
       "w": "$\\dfrac25 \\times \\left(-\\dfrac73\\right)$",
       "r": "Replace the divisor with its reciprocal.",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$c = -3$, $d = 7$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "k": "Both give $-\\dfrac{14}{15}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g2-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Products",
     "stem": "",
     "hint": "estimate",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$-2\\dfrac12 \\times 1\\dfrac15$",
       "sol": [
        {
         "p": "Change the mixed numbers to improper fractions before multiplying."
        },
        {
         "f": "[[geo auto 230 130 | poly 0,0 8,0 8,4 0,4 | part 8,0 10,0 10,4 8,4 | part 0,-1 8,-1 8,0 0,0 | poly 8,-1 10,-1 10,0 8,0 | side 8,4 10,4 1/2 | side 0,4 8,4 2 | side 0,0 0,4 1 | side 0,-1 0,0 1/5]]",
         "c": "The size of the product is the area of this rectangle, about $3$. One factor is negative, so the product is negative."
        },
        {
         "w": "$-\\dfrac52 \\times \\dfrac65$",
         "r": "Write each as an improper fraction.",
         "m": "M1"
        },
        {
         "w": "$-3$",
         "r": "Cancel the $5$ and the $2$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying fractions",
           "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
           "after cancelling"
          ]
         ],
         "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
        },
        {
         "k": "Rounding the factors to halves and fifths gives $2.5$ times $1.2$, with one negative sign."
        }
       ],
       "ans": "$-3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac{9}{14} \\div \\dfrac{3}{7}$",
       "sol": [
        {
         "p": "Turn the divisor over and multiply."
        },
        {
         "w": "$\\dfrac{9}{14} \\times \\dfrac{7}{3}$",
         "r": "Multiply by the reciprocal.",
         "m": "M1",
         "rules": [
          [
           "Reciprocal",
           "the reciprocal of $\\dfrac{a}{b}$ is $\\dfrac{b}{a}$, and their product is $1$",
           "of $\\dfrac37$"
          ]
         ],
         "y": "$\\dfrac{a}{b} \\cdot \\dfrac{b}{a} = \\dfrac{ab}{ab}$, and a number over itself is $1$."
        },
        {
         "w": "$\\dfrac32$",
         "r": "Cancel $3$ and $7$.",
         "m": "A1"
        },
        {
         "k": "Multiplying the quotient by the divisor gives back the first fraction, $\\dfrac{9}{14}$."
        }
       ],
       "ans": "$\\dfrac32$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g2-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Loaves of bread",
     "stem": "A baker has $7\\dfrac12$ kg of dough and makes loaves of $\\dfrac38$ kg.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many loaves can be made?",
       "sol": [
        {
         "p": "Ask how many three eighths fit into the total."
        },
        {
         "w": "$\\dfrac{15}{2} \\div \\dfrac38$",
         "r": "Divide the total by the size of one loaf.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{15}{2} \\times \\dfrac83 = 20$ loaves",
         "r": "Multiply by the reciprocal.",
         "m": "A1",
         "rules": [
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           "$\\dfrac{15}{2}$ by $\\dfrac38$"
          ]
         ],
         "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
        },
        {
         "k": "Twenty loaves of $\\dfrac38$ kg weigh $\\dfrac{60}{8} = 7.5$ kg."
        }
       ],
       "ans": "$20$ loaves"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Each loaf sells for $\\$4.25$. Find the total money if all the loaves sell.",
       "sol": [
        {
         "p": "Multiply the number of loaves by the price."
        },
        {
         "w": "$20 \\times 4.25$",
         "r": "Multiply loaves by price.",
         "m": "M1"
        },
        {
         "w": "$\\$85$",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "Twenty times $4$ is $80$, plus twenty quarters."
        }
       ],
       "ans": "$\\$85$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g2-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A falling temperature",
     "stem": "The temperature changes by $-1.5^\\circ$C each hour for $4$ hours, then by $+0.8^\\circ$C each hour for $5$ hours.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the total change.",
       "sol": [
        {
         "p": "Each stretch is a rate times a time, and the two results are added."
        },
        {
         "w": "$4 \\times (-1.5) = -6$",
         "r": "Find the change in the first four hours.",
         "m": "M1",
         "rules": [
          [
           "Signs in a product",
           "same signs give a positive product, different signs a negative one",
           "one negative factor"
          ]
         ],
         "y": "$3 \\times (-4)$ is three moves of $-4$, and turning the sign of a factor turns the product."
        },
        {
         "w": "$5 \\times 0.8 = 4$",
         "r": "Find the change in the next five hours.",
         "m": "M1"
        },
        {
         "w": "$-2^\\circ$C",
         "r": "Add the two changes.",
         "m": "A1",
         "rules": [
          [
           "Adding with different signs",
           "subtract the smaller size from the larger, and keep the sign of the larger",
           "sizes $6$ and $4$"
          ]
         ],
         "y": "The two moves go opposite ways, so part of the longer one is undone."
        },
        {
         "k": "The warming is smaller than the cooling, so the total is negative."
        }
       ],
       "ans": "$-2^\\circ$C"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the average change per hour over all $9$ hours, as a fraction.",
       "sol": [
        {
         "p": "Share the total change equally among the hours."
        },
        {
         "w": "$\\dfrac{-2}{9}$",
         "r": "Divide the total change by $9$.",
         "m": "M1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "total change over number of hours"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "w": "$-\\dfrac29{}^\\circ$C per hour",
         "r": "State it with its sign.",
         "m": "A1"
        },
        {
         "k": "It is about $-0.22$, between the two hourly rates."
        }
       ],
       "ans": "$-\\dfrac29{}^\\circ$C per hour"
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
   "id": "g2-a-s-m1",
   "type": "mcq",
   "kind": "Decimal form",
   "stem": "What is $-\\dfrac{9}{40}$ as a decimal?",
   "opts": [
    {
     "t": "$-4.\\overline{4}$",
     "fb": "The size is less than $1$.",
     "ok": false,
     "y": "Divided $40$ by $9$."
    },
    {
     "t": "$-0.0225$",
     "fb": "Check the place value.",
     "ok": false,
     "y": "Moved the point one place too far."
    },
    {
     "t": "$-0.94$",
     "fb": "The digits of a fraction are not its decimal.",
     "ok": false,
     "y": "Wrote $9$ and $4$ after the point."
    },
    {
     "t": "$-0.225$",
     "fb": "$9 \\div 40 = 0.225$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Divide, and keep the negative sign."
    },
    {
     "w": "$-\\dfrac{9}{40} = -\\dfrac{225}{1000} = -0.225$",
     "r": "Scale the fraction to thousandths.",
     "rules": [
      [
       "Equivalent fractions",
       "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
       "$k = 25$"
      ]
     ],
     "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
    },
    {
     "k": "Forty copies of $0.225$ make exactly $9$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g2-a-s-m2",
   "type": "mcq",
   "kind": "Sum",
   "stem": "What is $\\dfrac{1}{3} + \\left(-\\dfrac{3}{4}\\right)$?",
   "opts": [
    {
     "t": "$\\dfrac{5}{12}$",
     "fb": "The negative size is larger.",
     "ok": false,
     "y": "Took the wrong sign."
    },
    {
     "t": "$-\\dfrac{2}{7}$",
     "fb": "Use a common denominator.",
     "ok": false,
     "y": "Added tops and bottoms."
    },
    {
     "t": "$-\\dfrac{13}{12}$",
     "fb": "The signs differ.",
     "ok": false,
     "y": "Added the sizes."
    },
    {
     "t": "$-\\dfrac{5}{12}$",
     "fb": "$\\dfrac{4}{12} - \\dfrac{9}{12}$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Put both over twelve and compare the sizes."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | seg 0.857,-0.15 0.857,0.15 | seg 1.714,-0.15 1.714,0.15 | seg 2.571,-0.15 2.571,0.15 | seg 3.429,-0.15 3.429,0.15 | seg 4.286,-0.15 4.286,0.15 | seg 5.143,-0.15 5.143,0.15 | seg 6,-0.15 6,0.15 | seg 6.857,-0.15 6.857,0.15 | seg 7.714,-0.15 7.714,0.15 | name 7.714,-0.65 0 | seg 8.571,-0.15 8.571,0.15 | seg 9.429,-0.15 9.429,0.15 | seg 10.286,-0.15 10.286,0.15 | seg 11.143,-0.15 11.143,0.15 | seg 12,-0.15 12,0.15 | arr 7.714,0.75 11.143,0.75 | name 9.429,1.25 4/12 | arr 11.143,1.9 3.429,1.9 | name 7.286,2.4 −9/12 | dash 11.143,0.75 11.143,1.9]]",
     "c": "Mark twelfths. The second arrow goes past zero."
    },
    {
     "w": "$\\dfrac{4}{12} + \\left(-\\dfrac{9}{12}\\right) = -\\dfrac{5}{12}$",
     "r": "Change to twelfths and combine.",
     "rules": [
      [
       "Adding with different signs",
       "subtract the smaller size from the larger, and keep the sign of the larger",
       "sizes $\\dfrac{9}{12}$ and $\\dfrac{4}{12}$"
      ]
     ],
     "y": "The two moves go opposite ways, so part of the longer one is undone."
    },
    {
     "k": "Adding $\\dfrac34$ to the result returns $\\dfrac13$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g2-a-s-m3",
   "type": "mcq",
   "kind": "Distance",
   "stem": "The distance between $-6.2$ and $x$ is $2.5$, and $x > -6.2$. What is $x$?",
   "opts": [
    {
     "t": "$-8.7$",
     "fb": "That is to the left of $-6.2$.",
     "ok": false,
     "y": "Moved the wrong way."
    },
    {
     "t": "$8.7$",
     "fb": "Only $2.5$ units from $-6.2$.",
     "ok": false,
     "y": "Added the sizes."
    },
    {
     "t": "$-3.7$",
     "fb": "$-6.2 + 2.5$.",
     "ok": true
    },
    {
     "t": "$3.7$",
     "fb": "The point is still left of zero.",
     "ok": false,
     "y": "Dropped the sign."
    }
   ],
   "sol": [
    {
     "p": "Moving right means adding the distance."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −9 | seg 2,-0.15 2,0.15 | name 2,-0.65 −8 | seg 4,-0.15 4,0.15 | name 4,-0.65 −7 | seg 6,-0.15 6,0.15 | name 6,-0.65 −6 | seg 8,-0.15 8,0.15 | name 8,-0.65 −5 | seg 10,-0.15 10,0.15 | name 10,-0.65 −4 | seg 12,-0.15 12,0.15 | name 12,-0.65 −3 | arr 5.6,0.75 10.6,0.75 | name 8.1,1.25 2.5 | dot 5.6,0 | name 5.6,-1.4 −6.2 | dot 10.6,0 | name 10.6,-1.4 x]]",
     "c": "$x$ is greater, so it is on the right."
    },
    {
     "w": "$x = -6.2 + 2.5 = -3.7$",
     "r": "Move $2.5$ units to the right of $-6.2$.",
     "rules": [
      [
       "Distance on a number line",
       "$|x - c|$ is the distance from $x$ to $c$",
       "$c = -6.2$"
      ]
     ],
     "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
    },
    {
     "k": "The gap between the answer and $-6.2$ is the required $2.5$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g2-a-s-m4",
   "type": "mcq",
   "kind": "Product",
   "stem": "What is $\\left(-\\dfrac{2}{3}\\right)^2 \\times (-9)$?",
   "opts": [
    {
     "t": "$-6$",
     "fb": "Square both top and bottom.",
     "ok": false,
     "y": "Squared neither and multiplied $\\dfrac23$ by $9$."
    },
    {
     "t": "$-4$",
     "fb": "$\\dfrac49 \\times (-9)$.",
     "ok": true
    },
    {
     "t": "$12$",
     "fb": "The fraction is squared, not doubled.",
     "ok": false,
     "y": "Doubled the fraction and lost a sign."
    },
    {
     "t": "$4$",
     "fb": "Only the square becomes positive.",
     "ok": false,
     "y": "Lost the sign of $-9$."
    }
   ],
   "sol": [
    {
     "p": "Do the power first, then the multiplication."
    },
    {
     "w": "$\\dfrac49 \\times (-9) = -4$",
     "r": "Square the fraction and multiply by $-9$.",
     "rules": [
      [
       "Order of operations",
       "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
       "power before multiplication"
      ]
     ],
     "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
    },
    {
     "k": "One negative factor remains after squaring."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g2-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Comparing lengths",
   "stem": "Three planks measure $\\dfrac{13}{8}$ m, $1.6$ m and $1\\dfrac{2}{3}$ m.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Order them from shortest to longest.",
     "sol": [
      {
       "p": "Change all three into decimals, keeping enough places to tell them apart."
      },
      {
       "w": "$\\dfrac{13}{8} = 1.625$",
       "r": "Divide $13$ by $8$.",
       "m": "M1",
       "rules": [
        [
         "Fraction as a division",
         "$\\dfrac{a}{b} = a \\div b$",
         "$a = 13$, $b = 8$"
        ]
       ],
       "y": "Sharing $a$ wholes among $b$ people gives each one $\\dfrac{a}{b}$ of a whole."
      },
      {
       "w": "$1\\dfrac23 = 1.6666\\ldots$",
       "r": "Divide $2$ by $3$.",
       "m": "M1",
       "rules": [
        [
         "Repeating decimal",
         "if a block of $n$ digits repeats, $10^n x - x$ is a whole number",
         ""
        ]
       ],
       "y": "Moving one full block lines up the endless tails, so subtracting removes them."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 1.58 | seg 1.2,-0.15 1.2,0.15 | seg 2.4,-0.15 2.4,0.15 | seg 3.6,-0.15 3.6,0.15 | seg 4.8,-0.15 4.8,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 1.63 | seg 7.2,-0.15 7.2,0.15 | seg 8.4,-0.15 8.4,0.15 | seg 9.6,-0.15 9.6,0.15 | seg 10.8,-0.15 10.8,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 1.68 | dot 2.4,0 | name 2.4,0.7 1.6 | dot 5.4,0 | name 5.4,0.7 13/8 | dot 10.4,0 | name 10.4,0.7 1 2/3]]",
       "c": "Zoom in to see the order."
      },
      {
       "w": "$1.6,\\; \\dfrac{13}{8},\\; 1\\dfrac23$",
       "r": "Compare digit by digit.",
       "m": "A1"
      },
      {
       "k": "The gaps are about $2.5$ cm and $4$ cm."
      }
     ],
     "ans": "$1.6,\\; \\dfrac{13}{8},\\; 1\\dfrac23$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the difference between the longest and the shortest as a fraction.",
     "sol": [
      {
       "p": "Write $1.6$ as a fraction and subtract."
      },
      {
       "w": "$\\dfrac53 - \\dfrac85 = \\dfrac{1}{15}$ m",
       "r": "Subtract using denominator $15$.",
       "m": "A1",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "$\\dfrac{25}{15} - \\dfrac{24}{15}$"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "k": "One fifteenth of a meter is about $6.7$ cm."
      }
     ],
     "ans": "$\\dfrac{1}{15}$ m"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g2-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A bank card",
   "stem": "A card balance is $-\\$36.80$. A payment of $\\$50$ is made, then a purchase of $\\$27.45$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the balance now.",
     "sol": [
      {
       "p": "A payment raises the balance and a purchase lowers it."
      },
      {
       "w": "$-36.80 + 50 + (-27.45)$",
       "r": "Write the balance as a signed sum.",
       "m": "M1"
      },
      {
       "w": "$13.20 + (-27.45)$",
       "r": "Add the payment first.",
       "m": "M1",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "sizes $50$ and $36.80$"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "w": "$-\\$14.25$",
       "r": "Add the purchase.",
       "m": "A1",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "sizes $27.45$ and $13.20$"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "k": "Both debts total $64.25$, which is $14.25$ more than the payment."
      }
     ],
     "ans": "$-\\$14.25$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What payment clears the balance?",
     "sol": [
      {
       "p": "The payment must be the opposite of the balance."
      },
      {
       "w": "$\\$14.25$",
       "r": "Take the opposite.",
       "m": "A1",
       "rules": [
        [
         "Opposites",
         "$a + (-a) = 0$",
         "$a = -14.25$"
        ]
       ],
       "y": "Moving $a$ steps one way and then $a$ steps back ends where you began."
      },
      {
       "k": "After paying, the balance is zero."
      }
     ],
     "ans": "$\\$14.25$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g2-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Two elevations",
   "stem": "A lake surface is at $12\\dfrac12$ m and its deepest point is at $-20\\dfrac34$ m.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How deep is the lake at this point?",
     "sol": [
      {
       "p": "The depth is the distance between the two elevations."
      },
      {
       "f": "[[geo auto 260 230 | dash -3,0 5,0 | name -4.8,-0.2 sea level | dot 0,2.5 | name -2.6,2.3 surface 12½ | dot 0,-4.15 | name -2.6,-4.3500000000000005 bottom −20¾ | arr 1.2,0 1.2,2.5 | name 2.4,1.05 12½ | arr 1.2,0 1.2,-4.15 | name 2.4,-2.2750000000000004 20¾]]",
       "c": "The surface is above sea level and the bottom is below it, so the two sizes add."
      },
      {
       "w": "$12\\dfrac12 - \\left(-20\\dfrac34\\right)$",
       "r": "Subtract the bottom elevation from the top.",
       "m": "M1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$x = 12\\dfrac12$, $c = -20\\dfrac34$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "w": "$33\\dfrac14$ m",
       "r": "Add the two sizes.",
       "m": "A1"
      },
      {
       "k": "Climbing $33.25$ m from the deepest point reaches the surface height."
      }
     ],
     "ans": "$33\\dfrac14$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The water level drops by $1\\dfrac{5}{8}$ m. Find the new surface elevation.",
     "sol": [
      {
       "p": "A drop is taken away from the surface level."
      },
      {
       "w": "$12\\dfrac48 - 1\\dfrac58$",
       "r": "Write both in eighths and subtract.",
       "m": "M1",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "$\\dfrac12 = \\dfrac48$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "w": "$10\\dfrac78$ m",
       "r": "Borrow one whole as eight eighths.",
       "m": "A1"
      },
      {
       "k": "Putting the lost water back restores the old level of $12.5$ m."
      }
     ],
     "ans": "$10\\dfrac78$ m"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g2-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Ribbon",
   "stem": "A roll holds $9.6$ m of ribbon.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many pieces of $\\dfrac{4}{5}$ m can be cut?",
     "sol": [
      {
       "p": "Count how many pieces fit into the roll."
      },
      {
       "w": "$9.6 \\div 0.8$",
       "r": "Write the piece length as a decimal and divide.",
       "m": "M1",
       "rules": [
        [
         "Fraction as a division",
         "$\\dfrac{a}{b} = a \\div b$",
         "$4 \\div 5 = 0.8$"
        ]
       ],
       "y": "Sharing $a$ wholes among $b$ people gives each one $\\dfrac{a}{b}$ of a whole."
      },
      {
       "w": "$12$ pieces",
       "r": "Work out the quotient.",
       "m": "A1"
      },
      {
       "k": "Laying twelve pieces end to end uses the whole roll."
      }
     ],
     "ans": "$12$ pieces"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Each piece is cut into thirds. How long is each small piece?",
     "sol": [
      {
       "p": "One third of a piece is a multiplication by one third."
      },
      {
       "w": "$\\dfrac45 \\times \\dfrac13$",
       "r": "Take one third of the piece.",
       "m": "M1",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "$\\dfrac45$ and $\\dfrac13$"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "w": "$\\dfrac{4}{15}$ m",
       "r": "Multiply tops and bottoms.",
       "m": "A1"
      },
      {
       "k": "Three of them make $\\dfrac{12}{15} = \\dfrac45$ m."
      }
     ],
     "ans": "$\\dfrac{4}{15}$ m"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g2-a-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "A hiking day",
   "stem": "A hiker starts at an elevation of $150.5$ m. She walks downhill, changing elevation by $-12.4$ m each kilometer for $5$ km.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find her elevation after the $5$ km.",
     "sol": [
      {
       "p": "Five equal changes make one product."
      },
      {
       "w": "$150.5 + 5 \\times (-12.4)$",
       "r": "Add five changes to the start.",
       "m": "M1",
       "rules": [
        [
         "Signs in a product",
         "same signs give a positive product, different signs a negative one",
         "one negative factor"
        ]
       ],
       "y": "$3 \\times (-4)$ is three moves of $-4$, and turning the sign of a factor turns the product."
      },
      {
       "w": "$88.5$ m",
       "r": "Take $62$ from $150.5$.",
       "m": "A1",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "sizes $150.5$ and $62$"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "k": "Rounding to whole numbers, she starts near $150$ and drops about $60$."
      }
     ],
     "ans": "$88.5$ m"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "She then climbs to $130$ m over $\\dfrac{5}{2}$ km. Find the average change per kilometer.",
     "sol": [
      {
       "p": "Find the change first, then share it over the distance."
      },
      {
       "w": "$130 - 88.5 = 41.5$",
       "r": "Subtract the start of the climb from the end.",
       "m": "M1",
       "rules": [
        [
         "Change",
         "$\\text{change} = \\text{new} - \\text{old}$",
         "new $130$, old $88.5$"
        ]
       ],
       "y": "The change is what must be added to the old value to reach the new one."
      },
      {
       "w": "$41.5 \\div \\dfrac52$",
       "r": "Divide by the distance.",
       "m": "M1",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "divide by $\\dfrac52$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "w": "$16.6$ m per km",
       "r": "Multiply by $\\dfrac25$.",
       "m": "A1"
      },
      {
       "k": "At that rate, two and a half kilometers gain $41.5$ m, as needed."
      }
     ],
     "ans": "$16.6$ m per km"
    }
   ],
   "marks": 5,
   "pages": [
    2,
    3,
    4
   ],
   "calc": false
  },
  {
   "id": "g2-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A recipe",
   "stem": "A recipe for $6$ people uses $\\dfrac{3}{4}$ kg of rice and $0.45$ liter of stock.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How much rice is needed for each person?",
     "sol": [
      {
       "p": "Share the total rice among six."
      },
      {
       "w": "$\\dfrac34 \\div 6$",
       "r": "Divide the rice by the number of people.",
       "m": "M1",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$6 = \\dfrac61$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "w": "$\\dfrac18$ kg",
       "r": "Multiply by $\\dfrac16$ and reduce.",
       "m": "A1"
      },
      {
       "k": "Six eighths make three quarters."
      }
     ],
     "ans": "$\\dfrac18$ kg"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How much stock is needed for $10$ people? Give a fraction.",
     "sol": [
      {
       "p": "Find the amount for one person, then multiply by ten."
      },
      {
       "w": "$0.45 \\div 6 = 0.075$",
       "r": "Find the stock for one person.",
       "m": "M1"
      },
      {
       "w": "$0.075 \\times 10 = 0.75$",
       "r": "Multiply by ten people.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac34$ liter",
       "r": "Write the decimal as a fraction.",
       "m": "A1",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "$\\dfrac{75}{100} = \\dfrac34$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "k": "Ten people is $\\dfrac53$ of six, and $\\dfrac53 \\times 0.45 = 0.75$."
      }
     ],
     "ans": "$\\dfrac34$ liter"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    4
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "g2-b-s-m1",
   "type": "mcq",
   "kind": "Fraction form",
   "stem": "Which fraction equals $0.375$?",
   "opts": [
    {
     "t": "$\\dfrac{3}{7}$",
     "fb": "That is about $0.43$.",
     "ok": false,
     "y": "Matched digits without checking by division."
    },
    {
     "t": "$\\dfrac{37}{5}$",
     "fb": "That is more than $1$.",
     "ok": false,
     "y": "Split the digits and ignored the point."
    },
    {
     "t": "$\\dfrac38$",
     "fb": "$375$ thousandths reduce to three eighths.",
     "ok": true
    },
    {
     "t": "$\\dfrac{3}{75}$",
     "fb": "That is $0.04$.",
     "ok": false,
     "y": "Split the digits into top and bottom."
    }
   ],
   "sol": [
    {
     "p": "Write the decimal over $1000$ and reduce."
    },
    {
     "w": "$\\dfrac{375}{1000} = \\dfrac38$",
     "r": "Divide top and bottom by $125$.",
     "rules": [
      [
       "Equivalent fractions",
       "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
       "$k = 125$, used backwards"
      ]
     ],
     "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
    },
    {
     "k": "Dividing three by eight by hand gives the same decimal."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g2-b-s-m2",
   "type": "mcq",
   "kind": "Opposite",
   "stem": "What number must be added to $-2\\dfrac35$ to give $1$?",
   "opts": [
    {
     "t": "$-3\\dfrac35$",
     "fb": "A positive number is needed.",
     "ok": false,
     "y": "Gave the wrong sign."
    },
    {
     "t": "$3\\dfrac35$",
     "fb": "$-2\\dfrac35 + 3\\dfrac35 = 1$.",
     "ok": true
    },
    {
     "t": "$1\\dfrac35$",
     "fb": "That gives $-1$.",
     "ok": false,
     "y": "Subtracted instead of adding."
    },
    {
     "t": "$2\\dfrac35$",
     "fb": "That gives $0$.",
     "ok": false,
     "y": "Found the opposite only."
    }
   ],
   "sol": [
    {
     "p": "Go from $-2\\dfrac35$ up to zero, then one more."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −3 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 −2 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 −1 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 0 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 1 | seg 12,-0.15 12,0.15 | name 12,-0.65 2 | arr 0.96,0.75 9.6,0.75 | name 5.28,1.25 ? | dot 0.96,0 | name 0.96,-1.4 −2 3/5 | dot 9.6,0]]",
     "c": "The jump goes from $-2\\frac35$ up to $1$."
    },
    {
     "w": "$1 - \\left(-2\\dfrac35\\right) = 3\\dfrac35$",
     "r": "Subtract the start from the target.",
     "rules": [
      [
       "Subtracting a number",
       "$a - b = a + (-b)$",
       "$a = 1$, $b = -2\\dfrac35$"
      ]
     ],
     "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
    },
    {
     "k": "In decimals, going $3.6$ up from $-2.6$ arrives at one."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g2-b-s-m3",
   "type": "mcq",
   "kind": "Temperatures",
   "stem": "One city is at $-7.5^\\circ$C and another at $-12^\\circ$C. Which expression gives how much warmer the first is?",
   "opts": [
    {
     "t": "$-7.5 + (-12)$",
     "fb": "That is a total.",
     "ok": false,
     "y": "Added instead of finding a difference."
    },
    {
     "t": "$-7.5 - (-12)$",
     "fb": "Warmer minus colder.",
     "ok": true
    },
    {
     "t": "$-7.5 - 12$",
     "fb": "The second temperature is negative.",
     "ok": false,
     "y": "Dropped a negative sign."
    },
    {
     "t": "$-12 - (-7.5)$",
     "fb": "That gives a negative gap.",
     "ok": false,
     "y": "Subtracted in the wrong order."
    }
   ],
   "sol": [
    {
     "p": "A difference is the warmer value minus the colder one."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −13 | seg 1.714,-0.15 1.714,0.15 | name 1.714,-0.65 −12 | seg 3.429,-0.15 3.429,0.15 | name 3.429,-0.65 −11 | seg 5.143,-0.15 5.143,0.15 | name 5.143,-0.65 −10 | seg 6.857,-0.15 6.857,0.15 | name 6.857,-0.65 −9 | seg 8.571,-0.15 8.571,0.15 | name 8.571,-0.65 −8 | seg 10.286,-0.15 10.286,0.15 | name 10.286,-0.65 −7 | seg 12,-0.15 12,0.15 | name 12,-0.65 −6 | arr 1.714,0.75 9.429,0.75 | name 5.571,1.25 ? | dot 1.714,0 | dot 9.429,0]]",
     "c": "Count from the colder city up to the warmer one."
    },
    {
     "w": "$-7.5 - (-12) = 4.5$",
     "r": "Subtract the colder temperature from the warmer.",
     "rules": [
      [
       "Subtracting a number",
       "$a - b = a + (-b)$",
       "$a = -7.5$, $b = -12$"
      ]
     ],
     "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
    },
    {
     "k": "The colder city plus the gap equals the warmer reading."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g2-b-s-m4",
   "type": "mcq",
   "kind": "Quotient",
   "stem": "$\\dfrac{-3}{5} \\div n = \\dfrac{9}{10}$. What is $n$?",
   "opts": [
    {
     "t": "$-\\dfrac23$",
     "fb": "$-\\dfrac35 \\div \\dfrac{9}{10} = -\\dfrac23$.",
     "ok": true
    },
    {
     "t": "$-\\dfrac{27}{50}$",
     "fb": "A missing divisor is found by dividing.",
     "ok": false,
     "y": "Multiplied the two numbers."
    },
    {
     "t": "$\\dfrac23$",
     "fb": "The quotient of unlike signs is positive, so $n$ is negative.",
     "ok": false,
     "y": "Ignored the signs."
    },
    {
     "t": "$-\\dfrac32$",
     "fb": "Divide the dividend by the quotient.",
     "ok": false,
     "y": "Divided the wrong way round."
    }
   ],
   "sol": [
    {
     "p": "A missing divisor is the dividend divided by the quotient."
    },
    {
     "w": "$n = -\\dfrac35 \\times \\dfrac{10}{9} = -\\dfrac23$",
     "r": "Divide $-\\dfrac35$ by $\\dfrac{9}{10}$.",
     "rules": [
      [
       "Dividing fractions",
       "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
       "$-\\dfrac35$ by $\\dfrac{9}{10}$"
      ]
     ],
     "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
    },
    {
     "k": "With this divisor the division gives the stated nine tenths."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g2-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Race times",
   "stem": "Runners finish $\\dfrac{7}{9}$, $0.78$ and $\\dfrac{19}{25}$ of a lap in one minute.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Who covers the most, and who the least?",
     "sol": [
      {
       "p": "Turn each share into a decimal with three places."
      },
      {
       "w": "$\\dfrac79 = 0.777\\ldots$",
       "r": "Divide $7$ by $9$.",
       "m": "M1",
       "rules": [
        [
         "Repeating decimal",
         "if a block of $n$ digits repeats, $10^n x - x$ is a whole number",
         ""
        ]
       ],
       "y": "Moving one full block lines up the endless tails, so subtracting removes them."
      },
      {
       "w": "$\\dfrac{19}{25} = 0.76$",
       "r": "Scale to hundredths.",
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
       "w": "Most $0.78$, least $\\dfrac{19}{25}$",
       "r": "Compare the three decimals.",
       "m": "A1"
      },
      {
       "k": "To three places the order is least $0.760$, then $0.778$, then $0.780$."
      }
     ],
     "ans": "Most $0.78$, least $\\dfrac{19}{25}$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Write $0.78$ as a fraction in simplest form.",
     "sol": [
      {
       "p": "Hundredths, then reduce by two."
      },
      {
       "w": "$\\dfrac{39}{50}$",
       "r": "Divide $78$ and $100$ by $2$.",
       "m": "A1",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "$k = 2$, used backwards"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "k": "Doubling top and bottom returns seventy-eight hundredths."
      }
     ],
     "ans": "$\\dfrac{39}{50}$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g2-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A science record",
   "stem": "A liquid is at $-3.75^\\circ$C. It warms by $5.2^\\circ$C and then cools by $2.6^\\circ$C.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find its temperature now.",
     "sol": [
      {
       "p": "Warming adds and cooling adds a negative amount."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −4 | seg 2,-0.15 2,0.15 | name 2,-0.65 −3 | seg 4,-0.15 4,0.15 | name 4,-0.65 −2 | seg 6,-0.15 6,0.15 | name 6,-0.65 −1 | seg 8,-0.15 8,0.15 | name 8,-0.65 0 | seg 10,-0.15 10,0.15 | name 10,-0.65 1 | seg 12,-0.15 12,0.15 | name 12,-0.65 2 | arr 0.5,0.75 10.9,0.75 | name 5.7,1.25 +5.2 | arr 10.9,1.9 5.7,1.9 | name 8.3,2.4 −2.6 | dash 10.9,0.75 10.9,1.9 | dot 0.5,0]]",
       "c": "Warming goes right and cooling goes left."
      },
      {
       "w": "$-3.75 + 5.2 + (-2.6)$",
       "r": "Write the changes as a signed sum.",
       "m": "M1"
      },
      {
       "w": "$1.45 + (-2.6)$",
       "r": "Add the warming first.",
       "m": "M1",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "sizes $5.2$ and $3.75$"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "w": "$-1.15^\\circ$C",
       "r": "Add the cooling.",
       "m": "A1",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "sizes $2.6$ and $1.45$"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "k": "The net change is $+2.6$, and $-3.75 + 2.6 = -1.15$."
      }
     ],
     "ans": "$-1.15^\\circ$C"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What change returns it to $-3.75^\\circ$C?",
     "sol": [
      {
       "p": "Undo the net change of the two steps."
      },
      {
       "w": "$-2.6^\\circ$C",
       "r": "Take the opposite of the net change $+2.6$.",
       "m": "A1",
       "rules": [
        [
         "Opposites",
         "$a + (-a) = 0$",
         "the net change is $2.6$"
        ]
       ],
       "y": "Moving $a$ steps one way and then $a$ steps back ends where you began."
      },
      {
       "k": "Cooling by the net gain brings the liquid back to the start."
      }
     ],
     "ans": "$-2.6^\\circ$C"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g2-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A number line",
   "stem": "On a number line, $P$ is at $-\\dfrac{7}{4}$ and $Q$ is $\\dfrac{11}{3}$ units to the right of $P$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the position of $Q$.",
     "sol": [
      {
       "p": "Moving right adds the distance."
      },
      {
       "f": "[[geo auto 330 120 | arr 0,0 11,0 | arr 0,0 -1,0 | dot 0.0,0 | name 0.0,0.7 P | name 0.0,-1 −7/4 | dot 4.773,0 | name 4.773,-1 0 | dot 10.0,0 | name 10.0,0.7 Q | name 10.0,-1 ? | arr 0,1.6 10,1.6 | name 5,2 11/3]]",
       "c": "Start at $P$ and move right."
      },
      {
       "w": "$-\\dfrac74 + \\dfrac{11}{3}$",
       "r": "Add the distance to the position of $P$.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{23}{12}$",
       "r": "Use twelfths: $-\\dfrac{21}{12} + \\dfrac{44}{12}$.",
       "m": "A1",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "sizes $44$ and $21$ twelfths"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "k": "In decimals the start is $1.75$ left of zero and the move is about $3.67$ right."
      }
     ],
     "ans": "$\\dfrac{23}{12}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$R$ is at $-4$. How far is it from $P$?",
     "sol": [
      {
       "p": "Distance is the size of the difference."
      },
      {
       "f": "[[geo auto 330 120 | arr 0,0 11,0 | arr 0,0 -1,0 | dot 0.0,0 | name 0.0,0.7 R | name 0.0,-1 −4 | dot 5.625,0 | name 5.625,0.7 P | name 5.625,-1 −7/4 | dot 10.0,0 | name 10.0,-1 0]]",
       "c": "$R$ is to the left of $P$, so subtract the position of $R$."
      },
      {
       "w": "$-\\dfrac74 - (-4)$",
       "r": "Subtract the position of $R$ from that of $P$.",
       "m": "M1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$x = -\\dfrac74$, $c = -4$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "w": "$\\dfrac94$",
       "r": "Add $4$ as $\\dfrac{16}{4}$.",
       "m": "A1"
      },
      {
       "k": "It is $2\\dfrac14$, a bit more than two units."
      }
     ],
     "ans": "$\\dfrac94$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g2-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Paint",
   "stem": "A wall of area $14\\dfrac25$ m² is painted. One can covers $3\\dfrac{3}{5}$ m².",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many cans are needed?",
     "sol": [
      {
       "p": "Count how many can areas fit into the wall."
      },
      {
       "w": "$\\dfrac{72}{5} \\div \\dfrac{18}{5}$",
       "r": "Write both as improper fractions and divide.",
       "m": "M1",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$\\dfrac{72}{5}$ by $\\dfrac{18}{5}$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "w": "$4$ cans",
       "r": "Cancel the fifths and divide.",
       "m": "A1"
      },
      {
       "k": "Four cans cover four lots of $3.6$ m², the whole wall."
      }
     ],
     "ans": "$4$ cans"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Each can holds $2.5$ liters. Find the paint used per square meter.",
     "sol": [
      {
       "p": "Total paint divided by total area."
      },
      {
       "w": "$4 \\times 2.5 = 10$ liters",
       "r": "Find the total paint.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{25}{36}$ liter per m²",
       "r": "Divide $10$ by $\\dfrac{72}{5}$.",
       "m": "A1",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$10 \\div \\dfrac{72}{5}$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "k": "About $0.69$, and $0.69 \\times 14.4$ is close to $10$."
      }
     ],
     "ans": "$\\dfrac{25}{36}$ liter per m²"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g2-b-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "A submarine drill",
   "stem": "A submarine is at $-84.6$ m. It rises $7.2$ m each minute for $6$ minutes.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its depth after the drill.",
     "sol": [
      {
       "p": "Six equal rises added to the starting position."
      },
      {
       "f": "[[geo auto 190 190 | seg 0,-6.4 0,0.4 | dash -1.5,0 1.5,0 | tag -1.5,0 w surface 0 | dot 0,-6 | tag 0,-6 e −84.6 m | dot 0,-2.936 | tag 0,-2.936 e ? | arr -0.7,-6 -0.7,-2.936 | tag -0.7,-4.468 w 6 × 7.2]]",
       "c": "Rising moves the submarine toward the surface."
      },
      {
       "w": "$-84.6 + 6 \\times 7.2$",
       "r": "Add six rises to the start.",
       "m": "M1"
      },
      {
       "w": "$-41.4$ m",
       "r": "Work out $43.2$ and combine.",
       "m": "A1",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "sizes $84.6$ and $43.2$"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "k": "The start is near $-85$ and six rises of about $7$ bring it up by about $43$."
      }
     ],
     "ans": "$-41.4$ m"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "It then returns to $-84.6$ m in $\\dfrac{9}{2}$ minutes. Find the change each minute.",
     "sol": [
      {
       "p": "The change is negative this time. Divide it by the time."
      },
      {
       "w": "$-84.6 - (-41.4) = -43.2$",
       "r": "Find the change in position.",
       "m": "M1",
       "rules": [
        [
         "Change",
         "$\\text{change} = \\text{new} - \\text{old}$",
         "new $-84.6$, old $-41.4$"
        ]
       ],
       "y": "The change is what must be added to the old value to reach the new one."
      },
      {
       "w": "$-43.2 \\div \\dfrac92$",
       "r": "Divide by the time.",
       "m": "M1",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "divide by $\\dfrac92$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "w": "$-9.6$ m per minute",
       "r": "Multiply by $\\dfrac29$.",
       "m": "A1",
       "rules": [
        [
         "Signs in a quotient",
         "same signs give a positive quotient, different signs a negative one",
         "signs differ"
        ]
       ],
       "y": "Division undoes multiplication, so the signs follow the same pattern."
      },
      {
       "k": "Four and a half minutes of falling $9.6$ m covers the $43.2$ m."
      }
     ],
     "ans": "$-9.6$ m per minute"
    }
   ],
   "marks": 5,
   "pages": [
    2,
    3,
    4
   ],
   "calc": false
  },
  {
   "id": "g2-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Sharing a cake",
   "stem": "$\\dfrac{5}{6}$ of a cake is shared equally among $4$ friends.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What fraction of the whole cake does each get?",
     "sol": [
      {
       "p": "Dividing by four is taking a quarter."
      },
      {
       "f": "[[geo auto 190 150 | part 0,4.5 1,4.5 1,6 0,6 | poly 0,3 1,3 1,4.5 0,4.5 | poly 0,1.5 1,1.5 1,3 0,3 | poly 0,0 1,0 1,1.5 0,1.5 | part 1,4.5 2,4.5 2,6 1,6 | poly 1,3 2,3 2,4.5 1,4.5 | poly 1,1.5 2,1.5 2,3 1,3 | poly 1,0 2,0 2,1.5 1,1.5 | part 2,4.5 3,4.5 3,6 2,6 | poly 2,3 3,3 3,4.5 2,4.5 | poly 2,1.5 3,1.5 3,3 2,3 | poly 2,0 3,0 3,1.5 2,1.5 | part 3,4.5 4,4.5 4,6 3,6 | poly 3,3 4,3 4,4.5 3,4.5 | poly 3,1.5 4,1.5 4,3 3,3 | poly 3,0 4,0 4,1.5 3,1.5 | part 4,4.5 5,4.5 5,6 4,6 | poly 4,3 5,3 5,4.5 4,4.5 | poly 4,1.5 5,1.5 5,3 4,3 | poly 4,0 5,0 5,1.5 4,1.5 | poly 5,4.5 6,4.5 6,6 5,6 | plain 5,3 6,3 6,4.5 5,4.5 | plain 5,1.5 6,1.5 6,3 5,3 | plain 5,0 6,0 6,1.5 5,1.5 | dim 0,6 5,6 5/6 of the cake | dim 0,4.5 0,6 one share | seg 2.5,7.813 2.5,7.813 | seg -1.813,5.25 -1.813,5.25]]",
       "c": "Cut the $\\frac56$ into $4$ equal rows. Each share is $5$ of the $24$ pieces."
      },
      {
       "w": "$\\dfrac56 \\div 4$",
       "r": "Divide the shared part by the number of friends.",
       "m": "M1",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$4 = \\dfrac41$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "w": "$\\dfrac{5}{24}$",
       "r": "Multiply by $\\dfrac14$.",
       "m": "A1"
      },
      {
       "k": "Four shares make $\\dfrac{20}{24} = \\dfrac56$."
      }
     ],
     "ans": "$\\dfrac{5}{24}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The cake weighs $1.2$ kg. Find the weight of one share in kilograms as a decimal.",
     "sol": [
      {
       "p": "Take that fraction of the total weight."
      },
      {
       "w": "$\\dfrac{5}{24} \\times \\dfrac{6}{5}$",
       "r": "Write $1.2$ as $\\dfrac65$ and multiply.",
       "m": "M1",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "$\\dfrac{5}{24}$ of $\\dfrac65$"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "w": "$\\dfrac14$",
       "r": "Cancel the common factors.",
       "m": "M1"
      },
      {
       "w": "$0.25$ kg",
       "r": "Change the fraction to a decimal.",
       "m": "A1",
       "rules": [
        [
         "Fraction as a division",
         "$\\dfrac{a}{b} = a \\div b$",
         "$1 \\div 4$"
        ]
       ],
       "y": "Sharing $a$ wholes among $b$ people gives each one $\\dfrac{a}{b}$ of a whole."
      },
      {
       "k": "Four shares weigh $1$ kg, which is $\\dfrac56$ of $1.2$ kg."
      }
     ],
     "ans": "$0.25$ kg"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    4
   ],
   "calc": false
  }
 ]
};
