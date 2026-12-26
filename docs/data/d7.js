window.UNITS=window.UNITS||{};
window.UNITS.d7={
 "id": "d7",
 "no": 7,
 "title": "Equations and Inequalities",
 "pages": [
  {
   "n": 1,
   "title": "Add and subtract equations",
   "skills": "Writing and solving addition and subtraction equations",
   "topic": "Equations and inequalities",
   "uses": [],
   "goal": "An equation stays balanced when you do the same thing to both sides.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d7-p1-m1",
     "type": "mcq",
     "kind": "Writing",
     "stem": "A jar holds $x$ marbles. After $14$ more are put in, it holds $41$. Which equation models this?",
     "opts": [
      {
       "t": "$x - 14 = 41$",
       "fb": "Marbles were put in, not taken out.",
       "ok": false,
       "y": "Used the opposite operation."
      },
      {
       "t": "$x + 41 = 14$",
       "fb": "$41$ is the total, so it stands alone.",
       "ok": false,
       "y": "Swapped the total and the change."
      },
      {
       "t": "$x + 14 = 41$",
       "fb": "Starting amount, plus what was added, equals the total.",
       "ok": true
      },
      {
       "t": "$14x = 41$",
       "fb": "Adding more is not multiplying.",
       "ok": false,
       "y": "Multiplied instead of adding."
      }
     ],
     "sol": [
      {
       "p": "Follow the story in order: start, change, finish."
      },
      {
       "f": "[[geo auto 280 90 | part 0,0 5,0 5,1.2 0,1.2 | name 2.5,0.6 x | poly 5,0 9,0 9,1.2 5,1.2 | name 7,0.6 14 | dim 0,1.2 9,1.2 41 | seg 4.5,2.409 4.5,2.409]]",
       "c": "The two parts together make $41$."
      },
      {
       "w": "$x + 14 = 41$",
       "r": "The marbles at the start and the ones added make the total.",
       "rules": [
        [
         "Writing an expression",
         "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
         "more means $+$"
        ]
       ],
       "y": "Each word names one operation on the quantities it joins."
      },
      {
       "k": "If $x = 27$, then $27 + 14$ is $41$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d7-p1-m2",
     "type": "mcq",
     "kind": "Solving",
     "stem": "Solve $n - 27 = 35$.",
     "opts": [
      {
       "t": "$52$",
       "fb": "Carry the ten when adding.",
       "ok": false,
       "y": "Added with a place value slip."
      },
      {
       "t": "$62$",
       "fb": "Adding $27$ to both sides undoes the subtraction.",
       "ok": true
      },
      {
       "t": "$8$",
       "fb": "Subtracting again does not undo a subtraction.",
       "ok": false,
       "y": "Subtracted $27$."
      },
      {
       "t": "$27$",
       "fb": "That is the number being taken away.",
       "ok": false,
       "y": "Picked a number from the equation."
      }
     ],
     "sol": [
      {
       "p": "A subtraction is undone by adding."
      },
      {
       "f": "[[geo auto 280 90 | poly 0,0 4,0 4,1.2 0,1.2 | name 2,0.6 27 | part 4,0 9,0 9,1.2 4,1.2 | name 6.5,0.6 35 | dim 0,1.2 9,1.2 n | seg 4.5,2.409 4.5,2.409]]",
       "c": "Taking $27$ from $n$ leaves $35$, so $n$ is the whole bar."
      },
      {
       "w": "$n = 35 + 27 = 62$",
       "r": "Add $27$ to both sides to leave $n$ alone.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "add $27$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "k": "Putting it back, $62 - 27$ gives $35$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d7-p1-m3",
     "type": "mcq",
     "kind": "Checking",
     "stem": "Which value is a solution of $p + 18 = 50$?",
     "opts": [
      {
       "t": "$32$",
       "fb": "$32 + 18$ is $50$.",
       "ok": true
      },
      {
       "t": "$68$",
       "fb": "$68 + 18$ is far more than $50$.",
       "ok": false,
       "y": "Added instead of subtracting."
      },
      {
       "t": "$38$",
       "fb": "$38 + 18$ is $56$.",
       "ok": false,
       "y": "Borrowing slip."
      },
      {
       "t": "$28$",
       "fb": "$28 + 18$ is $46$.",
       "ok": false,
       "y": "Subtraction slip."
      }
     ],
     "sol": [
      {
       "p": "A solution makes the two sides equal, so test or solve."
      },
      {
       "w": "$p = 50 - 18 = 32$",
       "r": "Take $18$ from both sides.",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "$p = 32$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "k": "Substituting gives $32 + 18 = 50$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d7-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solving",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$y + 46 = 83$",
       "sol": [
        {
         "p": "Undo the addition."
        },
        {
         "w": "$y = 83 - 46$",
         "r": "Take $46$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$y = 37$",
         "r": "Finish the subtraction.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $46$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "k": "The left side is $37 + 46$, which is $83$."
        }
       ],
       "ans": "$y = 37$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$w - 2.8 = 5.5$",
       "sol": [
        {
         "p": "Undo the subtraction."
        },
        {
         "w": "$w = 5.5 + 2.8$",
         "r": "Add $2.8$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$w = 8.3$",
         "r": "Line up the decimal points and add.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "add $2.8$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "k": "$8.3 - 2.8$ returns $5.5$."
        }
       ],
       "ans": "$w = 8.3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d7-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Saving for a helmet",
     "stem": "Noor has some savings. A gift of $35$ dollars brings the total to $92$ dollars.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write an equation using $s$ for the savings before the gift.",
       "sol": [
        {
         "p": "The savings and the gift together make the total."
        },
        {
         "w": "$s + 35 = 92$",
         "r": "Let $s$ be the savings; adding the gift gives the total.",
         "m": "A1",
         "rules": [
          [
           "Writing an expression",
           "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
           "the gift adds on"
          ]
         ],
         "y": "Each word names one operation on the quantities it joins."
        },
        {
         "k": "The unknown is the only missing amount."
        }
       ],
       "ans": "$s + 35 = 92$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve your equation.",
       "sol": [
        {
         "p": "Take the gift away from the total."
        },
        {
         "f": "[[geo auto | plain 0,0 8,0 8,1.4 0,1.4 | poly 8,0 12,0 12,1.4 8,1.4 | name 4.0,0.7 s | name 10.0,0.7 35 | seg 0,1.85 12,1.85 | seg 0,1.65 0,2.05 | seg 12,1.65 12,2.05 | name 6,2.55 92]]",
         "c": "The bar shows the two parts of the total."
        },
        {
         "w": "$s = 92 - 35$",
         "r": "Remove $35$ from each side.",
         "m": "M1"
        },
        {
         "w": "$s = 57$ dollars",
         "r": "This is what Noor had before.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $35$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "k": "Fifty seven and thirty five do make ninety two."
        }
       ],
       "ans": "$57$ dollars"
      }
     ],
     "marks": 3
    },
    {
     "id": "d7-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A rope",
     "stem": "A rope is $L$ metres long. After $3.75$ m is cut off, $8.4$ m remains.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an equation and find $L$.",
       "sol": [
        {
         "p": "Cutting off means subtracting from the starting length."
        },
        {
         "f": "[[geo auto | plain 0,0 8,0 8,1.4 0,1.4 | poly 8,0 12,0 12,1.4 8,1.4 | name 4.0,0.7 8.4 | name 10.0,0.7 3.75 | seg 0,1.85 12,1.85 | seg 0,1.65 0,2.05 | seg 12,1.65 12,2.05 | name 6,2.55 L]]",
         "c": "The whole rope is the two pieces joined."
        },
        {
         "w": "$L - 3.75 = 8.4$",
         "r": "Starting length, take the piece, gives what is left.",
         "m": "M1"
        },
        {
         "w": "$L = 8.4 + 3.75 = 12.15$",
         "r": "Add the piece back on.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "add $3.75$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "k": "$12.15 - 3.75$ leaves $8.4$."
        }
       ],
       "ans": "$12.15$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A second piece, $c$ metres long, is cut from the $8.4$ m so that $6$ m is left. Find $c$.",
       "sol": [
        {
         "p": "The new piece and what is left make up $8.4$."
        },
        {
         "w": "$c + 6 = 8.4$",
         "r": "Let $c$ be the second piece; both parts fill the rope.",
         "m": "M1"
        },
        {
         "w": "$c = 2.4$",
         "r": "Take $6$ from both sides.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $6$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "k": "Cutting $2.4$ from $8.4$ leaves $6$."
        }
       ],
       "ans": "$2.4$ m"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Multiply and divide equations",
   "skills": "Solving multiplication and division equations",
   "topic": "Equations and inequalities",
   "uses": [],
   "goal": "Undo multiplying by dividing, and undo dividing by multiplying.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d7-p2-m1",
     "type": "mcq",
     "kind": "Product",
     "stem": "Solve $8a = 96$.",
     "opts": [
      {
       "t": "$768$",
       "fb": "That multiplies by $8$ again.",
       "ok": false,
       "y": "Multiplied instead of dividing."
      },
      {
       "t": "$88$",
       "fb": "$8a$ means $8$ times $a$, so subtracting does not undo it.",
       "ok": false,
       "y": "Subtracted $8$."
      },
      {
       "t": "$104$",
       "fb": "Adding does not undo multiplying.",
       "ok": false,
       "y": "Added $8$."
      },
      {
       "t": "$12$",
       "fb": "Dividing both sides by $8$ leaves $a$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The unknown is multiplied, so divide."
      },
      {
       "f": "[[geo auto 290 90 | part 0,0 1.3,0 1.3,1.2 0,1.2 | name 0.65,0.6 a | poly 1.3,0 2.6,0 2.6,1.2 1.3,1.2 | name 1.95,0.6 a | poly 2.6,0 3.9,0 3.9,1.2 2.6,1.2 | name 3.25,0.6 a | poly 3.9,0 5.2,0 5.2,1.2 3.9,1.2 | name 4.55,0.6 a | poly 5.2,0 6.5,0 6.5,1.2 5.2,1.2 | name 5.85,0.6 a | poly 6.5,0 7.8,0 7.8,1.2 6.5,1.2 | name 7.15,0.6 a | poly 7.8,0 9.1,0 9.1,1.2 7.8,1.2 | name 8.45,0.6 a | poly 9.1,0 10.4,0 10.4,1.2 9.1,1.2 | name 9.75,0.6 a | dim 0,1.2 10.4,1.2 96 | seg 5.2,2.419 5.2,2.419]]",
       "c": "Eight equal parts make $96$."
      },
      {
       "w": "$a = 96 \\div 8 = 12$",
       "r": "Share both sides into $8$ equal parts.",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "divide by $8$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "Eight lots of twelve come to $96$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d7-p2-m2",
     "type": "mcq",
     "kind": "Quotient",
     "stem": "Solve $\\dfrac{k}{5} = 9$.",
     "opts": [
      {
       "t": "$45$",
       "fb": "Multiplying both sides by $5$ undoes the division.",
       "ok": true
      },
      {
       "t": "$1.8$",
       "fb": "Dividing again does not undo a division.",
       "ok": false,
       "y": "Divided by $5$."
      },
      {
       "t": "$14$",
       "fb": "The bar means divide, not subtract.",
       "ok": false,
       "y": "Added $5$."
      },
      {
       "t": "$4$",
       "fb": "Take care with which operation to undo.",
       "ok": false,
       "y": "Subtracted $5$."
      }
     ],
     "sol": [
      {
       "p": "The unknown is divided, so multiply."
      },
      {
       "w": "$k = 9 \\times 5 = 45$",
       "r": "Scale both sides up by $5$.",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "multiply by $5$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "Sharing $45$ into five parts gives $9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d7-p2-m3",
     "type": "mcq",
     "kind": "Writing",
     "stem": "Four friends split a bill equally. Each pays $13$ dollars. Which equation gives the bill, $b$?",
     "opts": [
      {
       "t": "$\\dfrac{b}{4} = 13$",
       "fb": "The bill shared four ways is one person's payment.",
       "ok": true
      },
      {
       "t": "$\\dfrac{4}{b} = 13$",
       "fb": "The bill is what gets divided.",
       "ok": false,
       "y": "Reversed the quotient."
      },
      {
       "t": "$b + 4 = 13$",
       "fb": "Splitting is division.",
       "ok": false,
       "y": "Added the number of friends."
      },
      {
       "t": "$4b = 13$",
       "fb": "That makes the bill smaller than one share.",
       "ok": false,
       "y": "Multiplied the bill."
      }
     ],
     "sol": [
      {
       "p": "Splitting equally means dividing the total."
      },
      {
       "f": "[[geo auto 280 90 | part 0,0 2.2,0 2.2,1.2 0,1.2 | name 1.1,0.6 13 | poly 2.2,0 4.4,0 4.4,1.2 2.2,1.2 | name 3.3,0.6 13 | poly 4.4,0 6.6,0 6.6,1.2 4.4,1.2 | name 5.5,0.6 13 | poly 6.6,0 8.8,0 8.8,1.2 6.6,1.2 | name 7.7,0.6 13 | dim 0,1.2 8.8,1.2 b | seg 4.4,2.409 4.4,2.409]]",
       "c": "Four equal shares make the bill."
      },
      {
       "w": "$\\dfrac{b}{4} = 13$",
       "r": "The total $b$ is shared among $4$ people.",
       "rules": [
        [
         "Writing an expression",
         "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
         "split means $\\div$"
        ]
       ],
       "y": "Each word names one operation on the quantities it joins."
      },
      {
       "k": "A bill of $52$ split four ways is $13$ each."
      }
     ],
     "marks": 1
    },
    {
     "id": "d7-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solving",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$7m = 91$",
       "sol": [
        {
         "p": "Divide to undo the multiplication."
        },
        {
         "w": "$m = 91 \\div 7$",
         "r": "Split both sides into sevens.",
         "m": "M1"
        },
        {
         "w": "$m = 13$",
         "r": "Work out the quotient.",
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
         "k": "Seven thirteens are $91$."
        }
       ],
       "ans": "$m = 13$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac{h}{3} = 2.5$",
       "sol": [
        {
         "p": "Multiply to undo the division."
        },
        {
         "w": "$h = 2.5 \\times 3$",
         "r": "Make both sides three times as big.",
         "m": "M1"
        },
        {
         "w": "$h = 7.5$",
         "r": "Triple two and a half.",
         "m": "A1",
         "rules": [
          [
           "Multiplying both sides",
           "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
           "multiply by $3$"
          ]
         ],
         "y": "Equal amounts stay equal when both are scaled in the same way."
        },
        {
         "k": "A third of $7.5$ is $2.5$."
        }
       ],
       "ans": "$h = 7.5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d7-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Ribbon",
     "stem": "A ribbon is cut into $6$ equal pieces, each $1.4$ m long.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an equation for the full length $r$ and solve it.",
       "sol": [
        {
         "p": "The whole length shared into six parts gives one piece."
        },
        {
         "f": "[[geo auto | plain 0,0 2.2,0 2.2,1.4 0,1.4 | plain 2.2,0 4.4,0 4.4,1.4 2.2,1.4 | plain 4.4,0 6.6,0 6.6,1.4 4.4,1.4 | plain 6.6,0 8.8,0 8.8,1.4 6.6,1.4 | plain 8.8,0 11,0 11,1.4 8.8,1.4 | plain 11,0 13.2,0 13.2,1.4 11,1.4 | name 1.1,0.7 1.4 | name 3.3,0.7 1.4 | name 5.5,0.7 1.4 | name 7.7,0.7 1.4 | name 9.9,0.7 1.4 | name 12.1,0.7 1.4 | seg 0,1.85 13.2,1.85 | seg 0,1.65 0,2.05 | seg 13.2,1.65 13.2,2.05 | name 6.6,2.55 r]]",
         "c": "Six equal pieces make the ribbon."
        },
        {
         "w": "$\\dfrac{r}{6} = 1.4$",
         "r": "Let $r$ be the full length, shared six ways.",
         "m": "M1"
        },
        {
         "w": "$r = 8.4$ m",
         "r": "Multiply both sides by $6$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying both sides",
           "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
           "multiply by $6$"
          ]
         ],
         "y": "Equal amounts stay equal when both are scaled in the same way."
        },
        {
         "k": "Six pieces of $1.4$ m add to $8.4$ m."
        }
       ],
       "ans": "$8.4$ m"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How many $0.7$ m pieces could the same ribbon make?",
       "sol": [
        {
         "p": "Count how many short pieces fit in the whole length."
        },
        {
         "w": "$8.4 \\div 0.7 = 12$ pieces",
         "r": "Divide the length by one piece.",
         "m": "A1",
         "rules": [
          [
           "Dividing decimals",
           "multiply both numbers by the same power of $10$ until the divisor is whole",
           "$84 \\div 7$"
          ]
         ],
         "y": "Scaling both numbers together leaves the quotient unchanged."
        },
        {
         "k": "Each long piece holds two short ones, and $6 \\times 2 = 12$."
        }
       ],
       "ans": "$12$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d7-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two ticket sales",
     "stem": "A school sells tickets at $4.50$ dollars each. On Friday the sales total $351$ dollars.",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many tickets were sold on Friday?",
       "sol": [
        {
         "p": "The price times the number of tickets is the total."
        },
        {
         "w": "$4.5t = 351$",
         "r": "Let $t$ be the number of tickets sold.",
         "m": "M1"
        },
        {
         "w": "$t = 351 \\div 4.5 = 78$",
         "r": "Divide by the price.",
         "m": "A1",
         "rules": [
          [
           "Multiplying both sides",
           "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
           "divide by $4.5$"
          ]
         ],
         "y": "Equal amounts stay equal when both are scaled in the same way."
        },
        {
         "k": "Selling $78$ at $4.50$ dollars brings in $351$."
        }
       ],
       "ans": "$78$ tickets"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Friday's sales are one third of the week's sales, $w$ dollars. Find $w$.",
       "sol": [
        {
         "p": "A third of the week is Friday's amount."
        },
        {
         "f": "[[geo auto | plain 0,0 3,0 3,1.4 0,1.4 | plain 3,0 6,0 6,1.4 3,1.4 | plain 6,0 9,0 9,1.4 6,1.4 | name 1.5,0.7 351 | name 4.5,0.7 351 | name 7.5,0.7 351 | seg 0,1.85 9,1.85 | seg 0,1.65 0,2.05 | seg 9,1.65 9,2.05 | name 4.5,2.55 w]]",
         "c": "The week is three equal blocks."
        },
        {
         "w": "$\\dfrac{w}{3} = 351$",
         "r": "Call $w$ the week's sales.",
         "m": "M1"
        },
        {
         "w": "$w = 1053$ dollars",
         "r": "Multiply both sides by $3$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying both sides",
           "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
           "multiply by $3$"
          ]
         ],
         "y": "Equal amounts stay equal when both are scaled in the same way."
        },
        {
         "k": "$1053 \\div 3$ brings back $351$."
        }
       ],
       "ans": "$1053$ dollars"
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
   "title": "Equations in two variables",
   "skills": "Independent and dependent variables, tables, graphs and equations",
   "topic": "Equations and inequalities",
   "uses": [],
   "goal": "One quantity is chosen, and the other depends on it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d7-p3-m1",
     "type": "mcq",
     "kind": "Solution pair",
     "stem": "Which ordered pair $(x, y)$ is a solution of $y = 4x$?",
     "opts": [
      {
       "t": "$(3, 7)$",
       "fb": "$4x$ means four times $x$.",
       "ok": false,
       "y": "Added $4$."
      },
      {
       "t": "$(12, 3)$",
       "fb": "The first number is $x$.",
       "ok": false,
       "y": "Swapped the coordinates."
      },
      {
       "t": "$(4, 8)$",
       "fb": "$4 \\times 4$ is not $8$.",
       "ok": false,
       "y": "Doubled instead."
      },
      {
       "t": "$(3, 12)$",
       "fb": "$4 \\times 3$ is $12$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Put each $x$ value in and compare with $y$."
      },
      {
       "w": "$4 \\times 3 = 12$",
       "r": "The second number matches, so the pair works.",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "$x = 3$, $y = 12$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "k": "Dividing $12$ by $4$ gets back to $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d7-p3-m2",
     "type": "mcq",
     "kind": "Dependent",
     "stem": "A baker uses $3$ eggs for each cake. With $c$ cakes and $e$ eggs, which is the dependent variable?",
     "opts": [
      {
       "t": "$c$",
       "fb": "The cakes are chosen first.",
       "ok": false,
       "y": "Picked the independent variable."
      },
      {
       "t": "$e$",
       "fb": "The number of eggs follows from how many cakes are baked.",
       "ok": true
      },
      {
       "t": "Neither",
       "fb": "Eggs change when cakes change.",
       "ok": false,
       "y": "Saw no link."
      },
      {
       "t": "$3$",
       "fb": "A fixed number is not a variable.",
       "ok": false,
       "y": "Picked the constant."
      }
     ],
     "sol": [
      {
       "p": "Ask which amount you decide and which follows."
      },
      {
       "w": "$e = 3c$, so $e$ depends on $c$",
       "r": "Choosing the cakes fixes the eggs.",
       "rules": [
        [
         "Independent and dependent variables",
         "the independent variable is the one you choose; the dependent variable is set by it",
         "$e = 3c$"
        ]
       ],
       "y": "Once the first is picked, the equation leaves only one value for the second."
      },
      {
       "k": "Five cakes force $15$ eggs."
      }
     ],
     "marks": 1
    },
    {
     "id": "d7-p3-m3",
     "type": "mcq",
     "kind": "Matching a table",
     "stem": "Which equation matches the table?\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$\n| $y$ ¦ $8$ ¦ $9$ ¦ $10$ ¦ $11$",
     "opts": [
      {
       "t": "$y = x + 7$",
       "fb": "Each $y$ is $7$ more than its $x$.",
       "ok": true
      },
      {
       "t": "$y = x + 1$",
       "fb": "This is how $y$ changes between columns.",
       "ok": false,
       "y": "Used the step, not the link."
      },
      {
       "t": "$y = 8x$",
       "fb": "It works only for the first column.",
       "ok": false,
       "y": "Checked one column."
      },
      {
       "t": "$y = x - 7$",
       "fb": "The $y$ values are larger than $x$.",
       "ok": false,
       "y": "Reversed the difference."
      }
     ],
     "sol": [
      {
       "p": "Compare each $y$ with the $x$ above it."
      },
      {
       "w": "$8 - 1 = 7$ and $11 - 4 = 7$",
       "r": "The gap between the rows never changes.",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$x + 7$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "k": "Putting in $x = 3$ gives $10$, as in the table."
      }
     ],
     "marks": 1
    },
    {
     "id": "d7-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Using an equation",
     "stem": "Use the equation $y = 5x$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find $y$ when $x = 7$.",
       "sol": [
        {
         "p": "Replace $x$ with its value."
        },
        {
         "w": "$y = 5 \\times 7 = 35$",
         "r": "Five times the chosen value.",
         "m": "A1",
         "rules": [
          [
           "Evaluating an expression",
           "replace each variable with its value, then follow the order of operations",
           "$x = 7$"
          ]
         ],
         "y": "The expression is a set of instructions, and the values say what to apply them to."
        },
        {
         "k": "$35$ shared by $5$ is $7$."
        }
       ],
       "ans": "$35$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $x$ when $y = 60$.",
       "sol": [
        {
         "p": "Now the output is known, so solve."
        },
        {
         "w": "$60 = 5x$",
         "r": "Put $60$ in place of $y$.",
         "m": "M1"
        },
        {
         "w": "$x = 12$",
         "r": "Divide both sides by $5$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying both sides",
           "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
           "divide by $5$"
          ]
         ],
         "y": "Equal amounts stay equal when both are scaled in the same way."
        },
        {
         "k": "Five twelves make sixty."
        }
       ],
       "ans": "$12$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d7-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Cycling",
     "stem": "A cyclist rides $14$ km each hour.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write an equation for the distance $d$ km after $t$ hours.",
       "sol": [
        {
         "p": "Each hour adds the same distance."
        },
        {
         "w": "$d = 14t$",
         "r": "Let $t$ be the hours; multiply by the speed.",
         "m": "A1",
         "rules": [
          [
           "Writing an expression",
           "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
           "each hour means $\\times$"
          ]
         ],
         "y": "Each word names one operation on the quantities it joins."
        },
        {
         "k": "After one hour the equation gives $14$ km."
        }
       ],
       "ans": "$d = 14t$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How far has the cyclist gone after $3.5$ hours?",
       "sol": [
        {
         "p": "Substitute the time."
        },
        {
         "f": "[[geo auto | seg 0,2 12,2 | seg 0,0 12,0 | name -2,2 hours | name -2,0 km | seg 0,1.75 0,2.25 | seg 0,-0.25 0,0.25 | name 0,2.9 0 | name 0,-0.9 0 | seg 3,1.75 3,2.25 | seg 3,-0.25 3,0.25 | name 3,2.9 1 | name 3,-0.9 14 | seg 6,1.75 6,2.25 | seg 6,-0.25 6,0.25 | name 6,2.9 2 | name 6,-0.9 28 | seg 9,1.75 9,2.25 | seg 9,-0.25 9,0.25 | name 9,2.9 3 | name 9,-0.9 42 | seg 12,1.75 12,2.25 | seg 12,-0.25 12,0.25 | name 12,2.9 4 | name 12,-0.9 56]]",
         "c": "Halfway from $3$ to $4$ hours is halfway from $42$ to $56$ km."
        },
        {
         "w": "$d = 14 \\times 3.5$",
         "r": "Use $t = 3.5$.",
         "m": "M1"
        },
        {
         "w": "$d = 49$ km",
         "r": "Three fourteens and half of fourteen.",
         "m": "A1",
         "rules": [
          [
           "Evaluating an expression",
           "replace each variable with its value, then follow the order of operations",
           "$t = 3.5$"
          ]
         ],
         "y": "The expression is a set of instructions, and the values say what to apply them to."
        },
        {
         "k": "$49$ sits between $42$ and $56$."
        }
       ],
       "ans": "$49$ km"
      }
     ],
     "marks": 3
    },
    {
     "id": "d7-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Bags of apples",
     "stem": "The graph shows the number of apples, $a$, in $b$ bags.\n\n[[plot -0.5 4.5 -1 21 | grid | step 1 3 | dots 1,6 2,12 3,18 | xl b | yl a]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an equation for $a$ in terms of $b$.",
       "sol": [
        {
         "p": "Compare the two coordinates of each point."
        },
        {
         "w": "$6 \\div 1 = 12 \\div 2 = 18 \\div 3 = 6$",
         "r": "Every bag holds the same number.",
         "m": "M1"
        },
        {
         "w": "$a = 6b$",
         "r": "Six apples for each bag.",
         "m": "A1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "apples per bag"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "k": "The point for two bags gives $6 \\times 2 = 12$."
        }
       ],
       "ans": "$a = 6b$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many bags hold $54$ apples?",
       "sol": [
        {
         "p": "Solve the equation for the number of bags."
        },
        {
         "w": "$54 = 6b$",
         "r": "Put $54$ in place of $a$.",
         "m": "M1"
        },
        {
         "w": "$b = 9$ bags",
         "r": "Divide both sides by $6$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying both sides",
           "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
           "divide by $6$"
          ]
         ],
         "y": "Equal amounts stay equal when both are scaled in the same way."
        },
        {
         "k": "Nine bags of six is $54$."
        }
       ],
       "ans": "$9$ bags"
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
   "title": "Writing and graphing inequalities",
   "skills": "Writing and graphing inequalities",
   "topic": "Equations and inequalities",
   "uses": [],
   "goal": "An inequality describes a whole range of values.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d7-p4-m1",
     "type": "mcq",
     "kind": "Words",
     "stem": "A lift can carry at most $8$ people. Which inequality describes the number of people, $p$?",
     "opts": [
      {
       "t": "$p < 8$",
       "fb": "Eight people are still allowed.",
       "ok": false,
       "y": "Left out the endpoint."
      },
      {
       "t": "$p \\ge 8$",
       "fb": "That would mean $8$ or more.",
       "ok": false,
       "y": "Reversed the sign."
      },
      {
       "t": "$p > 8$",
       "fb": "The lift cannot carry more than $8$.",
       "ok": false,
       "y": "Reversed and left out the endpoint."
      },
      {
       "t": "$p \\le 8$",
       "fb": "At most means $8$ or fewer.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Decide the side of the limit, then whether the limit counts."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.2,-0.15 1.2,0.15 | name 1.2,-0.65 1 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 2 | seg 3.6,-0.15 3.6,0.15 | name 3.6,-0.65 3 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 4 | seg 6,-0.15 6,0.15 | name 6,-0.65 5 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 6 | seg 8.4,-0.15 8.4,0.15 | name 8.4,-0.65 7 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 8 | seg 10.8,-0.15 10.8,0.15 | name 10.8,-0.65 9 | seg 12,-0.15 12,0.15 | name 12,-0.65 10 | dot 0,0 | dot 1.2,0 | dot 2.4,0 | dot 3.6,0 | dot 4.8,0 | dot 6,0 | dot 7.2,0 | dot 8.4,0 | dot 9.6,0]]",
       "c": "The lift may hold $8$ people or fewer."
      },
      {
       "w": "$p \\le 8$",
       "r": "At most includes $8$ and everything below.",
       "rules": [
        [
         "Inequality words",
         "more than $>$, less than $<$, at least $\\ge$, at most or no more than $\\le$",
         "at most means $\\le$"
        ]
       ],
       "y": "The words say which side of the limit is allowed and whether the limit counts."
      },
      {
       "k": "Seven fits and nine does not."
      }
     ],
     "marks": 1
    },
    {
     "id": "d7-p4-m2",
     "type": "mcq",
     "kind": "Reading a graph",
     "stem": "Which inequality is shown?\n\n[[nl -5 5 1 | [1,oo)]]",
     "opts": [
      {
       "t": "$x > 1$",
       "fb": "A filled dot means $1$ is included.",
       "ok": false,
       "y": "Ignored the filled dot."
      },
      {
       "t": "$x \\le 1$",
       "fb": "The shading points to larger numbers.",
       "ok": false,
       "y": "Reversed the direction."
      },
      {
       "t": "$x \\ge 1$",
       "fb": "The filled dot includes $1$, and the shading goes right.",
       "ok": true
      },
      {
       "t": "$x < 1$",
       "fb": "Both the dot and direction disagree.",
       "ok": false,
       "y": "Read the graph backwards."
      }
     ],
     "sol": [
      {
       "p": "Look at the dot first, then the direction of the shading."
      },
      {
       "w": "$x \\ge 1$",
       "r": "A filled dot with shading to the right.",
       "rules": [
        [
         "Graphing an inequality",
         "an open dot for $<$ or $>$, a filled dot for $\\le$ or $\\ge$, then shade the values that work",
         "filled dot at $1$"
        ]
       ],
       "y": "The dot shows whether the boundary is a solution and the shading shows the others."
      },
      {
       "k": "The value $3$ is shaded and is at least $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d7-p4-m3",
     "type": "mcq",
     "kind": "Testing values",
     "stem": "Which value is a solution of $y < 4$?",
     "opts": [
      {
       "t": "$3.9$",
       "fb": "$3.9$ is less than $4$.",
       "ok": true
      },
      {
       "t": "$7$",
       "fb": "$7$ is greater than $4$.",
       "ok": false,
       "y": "Reversed the sign."
      },
      {
       "t": "$4$",
       "fb": "$4$ is not less than itself.",
       "ok": false,
       "y": "Included the endpoint."
      },
      {
       "t": "$4.1$",
       "fb": "That is just above $4$.",
       "ok": false,
       "y": "Looked for a nearby number."
      }
     ],
     "sol": [
      {
       "p": "Put each value in and ask whether the statement is true."
      },
      {
       "f": "[[nl 0 6 1 | (-oo,4)]]",
       "c": "The open circle shows that $4$ itself is not a solution."
      },
      {
       "w": "$3.9 < 4$ is true",
       "r": "Only this value lies below $4$.",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "$y = 3.9$"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "k": "On a number line $3.9$ is left of $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d7-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Writing inequalities",
     "stem": "Write an inequality for each sentence.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "A number $h$ is more than $12$.",
       "sol": [
        {
         "p": "More than leaves out the number itself."
        },
        {
         "w": "$h > 12$",
         "r": "Larger values only.",
         "m": "A1",
         "rules": [
          [
           "Inequality words",
           "more than $>$, less than $<$, at least $\\ge$, at most or no more than $\\le$",
           "more than means $>$"
          ]
         ],
         "y": "The words say which side of the limit is allowed and whether the limit counts."
        },
        {
         "k": "Thirteen works and twelve does not."
        }
       ],
       "ans": "$h > 12$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "The temperature $c$ is at most $-3$ degrees.",
       "sol": [
        {
         "p": "At most includes the limit."
        },
        {
         "w": "$c \\le -3$",
         "r": "This value or anything colder.",
         "m": "A1",
         "rules": [
          [
           "Inequality words",
           "more than $>$, less than $<$, at least $\\ge$, at most or no more than $\\le$",
           "at most means $\\le$"
          ]
         ],
         "y": "The words say which side of the limit is allowed and whether the limit counts."
        },
        {
         "k": "Minus five is allowed and zero is not."
        }
       ],
       "ans": "$c \\le -3$"
      }
     ],
     "marks": 2
    },
    {
     "id": "d7-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Ride height",
     "stem": "Riders on a roller coaster must be at least $120$ cm tall.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write an inequality for the height $h$.",
       "sol": [
        {
         "p": "At least includes the limit and goes upward."
        },
        {
         "w": "$h \\ge 120$",
         "r": "Let $h$ be a rider's height in cm.",
         "m": "A1",
         "rules": [
          [
           "Inequality words",
           "more than $>$, less than $<$, at least $\\ge$, at most or no more than $\\le$",
           "at least means $\\ge$"
          ]
         ],
         "y": "The words say which side of the limit is allowed and whether the limit counts."
        },
        {
         "k": "A rider of $125$ cm is allowed."
        }
       ],
       "ans": "$h \\ge 120$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Graph the inequality.",
       "sol": [
        {
         "p": "Choose the dot, then the direction."
        },
        {
         "w": "Filled dot at $120$",
         "r": "A height of exactly $120$ cm is allowed.",
         "m": "M1"
        },
        {
         "w": "[[nl 100 140 5 | [120,oo)]]",
         "r": "Shade toward the taller heights.",
         "m": "A1",
         "rules": [
          [
           "Graphing an inequality",
           "an open dot for $<$ or $>$, a filled dot for $\\le$ or $\\ge$, then shade the values that work",
           "closed dot for $\\ge$"
          ]
         ],
         "y": "The dot shows whether the boundary is a solution and the shading shows the others."
        },
        {
         "k": "The shaded part holds $130$ and not $110$."
        }
       ],
       "ans": "Filled dot at $120$, shaded right"
      }
     ],
     "marks": 3
    },
    {
     "id": "d7-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A freezer",
     "stem": "A freezer must stay below $-15$ degrees.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an inequality for the temperature $t$ and graph it.",
       "sol": [
        {
         "p": "Below means strictly lower than the limit."
        },
        {
         "w": "$t < -15$",
         "r": "Let $t$ be the freezer temperature.",
         "m": "M1"
        },
        {
         "w": "[[nl -25 -5 5 | (-oo,-15)]]",
         "r": "An open dot, shaded to the colder side.",
         "m": "A1",
         "rules": [
          [
           "Graphing an inequality",
           "an open dot for $<$ or $>$, a filled dot for $\\le$ or $\\ge$, then shade the values that work",
           "open dot for $<$"
          ]
         ],
         "y": "The dot shows whether the boundary is a solution and the shading shows the others."
        },
        {
         "k": "The value $-20$ lies in the shaded part."
        }
       ],
       "ans": "$t < -15$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Is a temperature of exactly $-15$ degrees allowed? Explain.",
       "sol": [
        {
         "p": "Test the boundary value."
        },
        {
         "w": "No, since $-15 < -15$ is false",
         "r": "The number is not below itself.",
         "m": "R1",
         "rules": [
          [
           "Solution of an inequality",
           "a value that makes the statement true",
           "$t = -15$"
          ]
         ],
         "y": "Substituting the value shows at once whether the statement holds."
        },
        {
         "k": "The open dot on the graph shows the same thing."
        }
       ],
       "ans": "No"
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
   "title": "Solving inequalities",
   "skills": "Solving one-step inequalities",
   "topic": "Equations and inequalities",
   "uses": [],
   "goal": "Solve an inequality as you would an equation, when you multiply or divide by a positive number.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d7-p5-m1",
     "type": "mcq",
     "kind": "Adding",
     "stem": "Solve $a + 9 > 16$.",
     "opts": [
      {
       "t": "$a > 7$",
       "fb": "Subtract $9$ from both sides.",
       "ok": true
      },
      {
       "t": "$a < 7$",
       "fb": "Subtracting does not turn the sign around.",
       "ok": false,
       "y": "Flipped the sign."
      },
      {
       "t": "$a \\ge 7$",
       "fb": "The sign stays strict.",
       "ok": false,
       "y": "Changed the sign type."
      },
      {
       "t": "$a > 25$",
       "fb": "Undo the addition by subtracting.",
       "ok": false,
       "y": "Added $9$."
      }
     ],
     "sol": [
      {
       "p": "Undo the addition and keep the sign."
      },
      {
       "w": "$a > 16 - 9 = 7$",
       "r": "Take $9$ from both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $9$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "f": "[[nl 0 14 1 | (7,oo)]]",
       "c": "The circle is open because $7$ is not a solution."
      },
      {
       "k": "Eight works, since $17$ is more than $16$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d7-p5-m2",
     "type": "mcq",
     "kind": "Dividing",
     "stem": "Solve $6m \\le 42$.",
     "opts": [
      {
       "t": "$m \\ge 7$",
       "fb": "Dividing by a positive number keeps the sign.",
       "ok": false,
       "y": "Flipped the sign."
      },
      {
       "t": "$m \\le 252$",
       "fb": "Divide rather than multiply.",
       "ok": false,
       "y": "Multiplied by $6$."
      },
      {
       "t": "$m \\le 36$",
       "fb": "$6m$ means six times $m$.",
       "ok": false,
       "y": "Subtracted $6$."
      },
      {
       "t": "$m \\le 7$",
       "fb": "Dividing by $6$ keeps the sign.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The unknown is multiplied by a positive number, so divide."
      },
      {
       "w": "$m \\le 42 \\div 6 = 7$",
       "r": "Share both sides by $6$.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "divide by $6$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "f": "[[nl 0 14 1 | (-oo,7]]]",
       "c": "The circle is filled because $7$ is a solution."
      },
      {
       "k": "At $m = 7$ the two sides are equal, which is allowed."
      }
     ],
     "marks": 1
    },
    {
     "id": "d7-p5-m3",
     "type": "mcq",
     "kind": "From a graph",
     "stem": "Which inequality has the solutions shown?\n\n[[nl 0 12 1 | (-oo,8)]]",
     "opts": [
      {
       "t": "$q - 2 \\le 6$",
       "fb": "The open dot leaves out $8$.",
       "ok": false,
       "y": "Included the endpoint."
      },
      {
       "t": "$q - 2 < 6$",
       "fb": "Adding $2$ gives $q < 8$.",
       "ok": true
      },
      {
       "t": "$q + 2 < 6$",
       "fb": "That gives $q < 4$.",
       "ok": false,
       "y": "Used the wrong inverse."
      },
      {
       "t": "$q - 2 > 6$",
       "fb": "That shades the other way.",
       "ok": false,
       "y": "Reversed the direction."
      }
     ],
     "sol": [
      {
       "p": "Read the graph, then solve the choices."
      },
      {
       "w": "$q < 8$",
       "r": "Open dot at $8$, shaded left."
      },
      {
       "w": "$q - 2 < 6$ gives $q < 8$",
       "r": "Add $2$ to both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "add $2$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "k": "Testing $q = 5$ gives $3 < 6$, which is true."
      }
     ],
     "marks": 1
    },
    {
     "id": "d7-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solving",
     "stem": "Solve each inequality.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$z - 4 \\ge 9$",
       "sol": [
        {
         "p": "Undo the subtraction."
        },
        {
         "w": "$z \\ge 9 + 4$",
         "r": "Add $4$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$z \\ge 13$",
         "r": "Keep the same sign.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "add $4$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "f": "[[nl 8 18 1 | [13,oo)]]",
         "c": ""
        },
        {
         "k": "Thirteen minus four is exactly nine, which counts."
        }
       ],
       "ans": "$z \\ge 13$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac{r}{5} < 3$",
       "sol": [
        {
         "p": "Undo the division."
        },
        {
         "w": "$r < 3 \\times 5$",
         "r": "Multiply both sides by $5$.",
         "m": "M1"
        },
        {
         "w": "$r < 15$",
         "r": "The sign keeps its direction.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "multiply by $5$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "f": "[[nl 0 20 5 | (-oo,15)]]",
         "c": ""
        },
        {
         "k": "Ten gives $2$, which is under $3$."
        }
       ],
       "ans": "$r < 15$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d7-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve and graph",
     "stem": "Use the inequality $4d > 18$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve it.",
       "sol": [
        {
         "p": "Divide by the number on $d$."
        },
        {
         "w": "$d > 18 \\div 4$",
         "r": "Dividing by $4$ is safe for the sign.",
         "m": "M1"
        },
        {
         "w": "$d > 4.5$",
         "r": "Write the quotient as a decimal.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "divide by $4$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "k": "Five gives $20$, which beats $18$."
        }
       ],
       "ans": "$d > 4.5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Graph the solutions.",
       "sol": [
        {
         "p": "Mark the boundary and shade the solutions."
        },
        {
         "w": "Open dot at $4.5$",
         "r": "The boundary itself does not work.",
         "m": "M1"
        },
        {
         "w": "[[nl 0 10 1 | (4.5,oo)]]",
         "r": "Shade to the right.",
         "m": "A1",
         "rules": [
          [
           "Graphing an inequality",
           "an open dot for $<$ or $>$, a filled dot for $\\le$ or $\\ge$, then shade the values that work",
           "open dot for $>$"
          ]
         ],
         "y": "The dot shows whether the boundary is a solution and the shading shows the others."
        },
        {
         "k": "The number $6$ is shaded and $4 \\times 6$ exceeds $18$."
        }
       ],
       "ans": "Open dot at $4.5$, shaded right"
      }
     ],
     "marks": 4
    },
    {
     "id": "d7-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Notebooks",
     "stem": "Notebooks cost $3$ dollars each. Kiran has $20$ dollars.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write and solve an inequality for the number of notebooks, $n$.",
       "sol": [
        {
         "p": "The cost cannot pass the money available."
        },
        {
         "w": "$3n \\le 20$",
         "r": "Let $n$ be the number bought.",
         "m": "M1"
        },
        {
         "w": "$n \\le 6\\dfrac{2}{3}$",
         "r": "Divide both sides by $3$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "divide by $3$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "k": "Six notebooks cost $18$, within $20$."
        }
       ],
       "ans": "$n \\le 6\\dfrac{2}{3}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What is the greatest number of notebooks Kiran can buy?",
       "sol": [
        {
         "p": "Only whole notebooks can be bought."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 1 | seg 3,-0.15 3,0.15 | name 3,-0.65 2 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 3 | seg 6,-0.15 6,0.15 | name 6,-0.65 4 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 5 | seg 9,-0.15 9,0.15 | name 9,-0.65 6 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 7 | seg 12,-0.15 12,0.15 | name 12,-0.65 8 | arr 0,0.75 10,0.75 | name 5,1.25 can afford | dot 1.5,0 | dot 3,0 | dot 4.5,0 | dot 6,0 | dot 7.5,0 | dot 9,0]]",
         "c": "Only whole numbers of notebooks count, so stop at the last dot."
        },
        {
         "w": "$6$ notebooks",
         "r": "Round down, since a seventh costs too much.",
         "m": "A1",
         "rules": [
          [
           "Rounding to suit the context",
           "items that must cover an amount round up; items that fit inside it round down",
           "round down"
          ]
         ],
         "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
        },
        {
         "k": "Seven would cost $21$, which is too much."
        }
       ],
       "ans": "$6$"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "d7-a-s-m1",
   "type": "mcq",
   "kind": "Solving",
   "stem": "Solve $x + 29 = 74$.",
   "opts": [
    {
     "t": "$45$",
     "fb": "Subtract $29$.",
     "ok": true
    },
    {
     "t": "$103$",
     "fb": "Undo adding by subtracting.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$55$",
     "fb": "Check the borrowing.",
     "ok": false,
     "y": "Borrowing slip."
    },
    {
     "t": "$29$",
     "fb": "That is the number added.",
     "ok": false,
     "y": "Picked a number."
    }
   ],
   "sol": [
    {
     "p": "Twenty nine is added, so take it away."
    },
    {
     "w": "$x = 74 - 29 = 45$",
     "r": "Take $29$ from both sides.",
     "rules": [
      [
       "Balancing an equation",
       "if $a = b$, then $a + c = b + c$, and the same for subtracting",
       "subtract $29$"
      ]
     ],
     "y": "A balance stays level when the same weight is added to or taken from both sides."
    },
    {
     "k": "$45 + 29$ rebuilds $74$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d7-a-s-m2",
   "type": "mcq",
   "kind": "Solving",
   "stem": "Solve $9g = 108$.",
   "opts": [
    {
     "t": "$117$",
     "fb": "Adding does not undo multiplying.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$12$",
     "fb": "Divide by $9$.",
     "ok": true
    },
    {
     "t": "$99$",
     "fb": "$9g$ is a product.",
     "ok": false,
     "y": "Subtracted."
    },
    {
     "t": "$972$",
     "fb": "Divide rather than multiply.",
     "ok": false,
     "y": "Multiplied."
    }
   ],
   "sol": [
    {
     "p": "Divide to isolate the unknown."
    },
    {
     "w": "$g = 108 \\div 9 = 12$",
     "r": "Split both sides into nine parts.",
     "rules": [
      [
       "Multiplying both sides",
       "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
       "divide by $9$"
      ]
     ],
     "y": "Equal amounts stay equal when both are scaled in the same way."
    },
    {
     "k": "Nine twelves give $108$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d7-a-s-m3",
   "type": "mcq",
   "kind": "Pairs",
   "stem": "Which pair $(x, y)$ is a solution of $y = x + 6$?",
   "opts": [
    {
     "t": "$(11, 5)$",
     "fb": "$x$ comes first.",
     "ok": false,
     "y": "Swapped."
    },
    {
     "t": "$(5, 30)$",
     "fb": "The equation adds.",
     "ok": false,
     "y": "Multiplied."
    },
    {
     "t": "$(6, 6)$",
     "fb": "$6 + 6$ is $12$.",
     "ok": false,
     "y": "Ignored the addition."
    },
    {
     "t": "$(5, 11)$",
     "fb": "$5 + 6$ is $11$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Test each pair in the equation."
    },
    {
     "w": "$5 + 6 = 11$",
     "r": "Both sides agree for this pair.",
     "rules": [
      [
       "Solution of an equation",
       "a value that makes both sides equal",
       "$x = 5$, $y = 11$"
      ]
     ],
     "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
    },
    {
     "k": "Taking $6$ from $11$ returns $5$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d7-a-s-m4",
   "type": "mcq",
   "kind": "Words",
   "stem": "A team needs more than $30$ points to advance. Which inequality shows the points, $s$, needed?",
   "opts": [
    {
     "t": "$s \\le 30$",
     "fb": "That is at most $30$.",
     "ok": false,
     "y": "Reversed and included."
    },
    {
     "t": "$s \\ge 30$",
     "fb": "Exactly $30$ is not enough.",
     "ok": false,
     "y": "Included the limit."
    },
    {
     "t": "$s > 30$",
     "fb": "More than leaves out $30$.",
     "ok": true
    },
    {
     "t": "$s < 30$",
     "fb": "Points must be above $30$.",
     "ok": false,
     "y": "Reversed."
    }
   ],
   "sol": [
    {
     "p": "Decide which side of the limit and whether it counts."
    },
    {
     "w": "$s > 30$",
     "r": "The score has to pass $30$.",
     "rules": [
      [
       "Inequality words",
       "more than $>$, less than $<$, at least $\\ge$, at most or no more than $\\le$",
       "more than means $>$"
      ]
     ],
     "y": "The words say which side of the limit is allowed and whether the limit counts."
    },
    {
     "k": "A score of $31$ advances and $30$ does not."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d7-a-s-m5",
   "type": "mcq",
   "kind": "Solving",
   "stem": "Solve $\\dfrac{u}{4} \\ge 6$.",
   "opts": [
    {
     "t": "$u \\ge 10$",
     "fb": "The bar means divide.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$u \\ge 1.5$",
     "fb": "Undo dividing by multiplying.",
     "ok": false,
     "y": "Divided."
    },
    {
     "t": "$u \\le 24$",
     "fb": "A positive factor keeps the sign.",
     "ok": false,
     "y": "Flipped the sign."
    },
    {
     "t": "$u \\ge 24$",
     "fb": "Multiply by $4$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Undo the division by multiplying."
    },
    {
     "w": "$u \\ge 6 \\times 4 = 24$",
     "r": "Scale both sides by $4$.",
     "rules": [
      [
       "Multiplying by a positive number",
       "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
       "multiply by $4$"
      ]
     ],
     "y": "A positive factor stretches the number line without turning it, so the order stays."
    },
    {
     "f": "[[nl 18 30 2 | [24,oo)]]",
     "c": "The circle is filled because $24$ is a solution."
    },
    {
     "k": "At $24$ the quotient is exactly $6$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d7-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A bus",
   "stem": "A bus has some riders. After $17$ get off, $26$ are still on board.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write an equation with $r$ for the riders at the start.",
     "sol": [
      {
       "p": "Getting off takes riders away."
      },
      {
       "f": "[[geo auto 290 90 | poly 0,0 4.4,0 4.4,1.2 0,1.2 | name 2.2,0.6 17 get off | part 4.4,0 9.4,0 9.4,1.2 4.4,1.2 | name 6.9,0.6 26 stay on | dim 0,1.2 9.4,1.2 r | seg 4.7,2.409 4.7,2.409]]",
       "c": "The riders at the start are the whole bar."
      },
      {
       "w": "$r - 17 = 26$",
       "r": "Let $r$ be the number at the start.",
       "m": "A1",
       "rules": [
        [
         "Writing an expression",
         "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
         "off means $-$"
        ]
       ],
       "y": "Each word names one operation on the quantities it joins."
      },
      {
       "k": "The only unknown is the starting number."
      }
     ],
     "ans": "$r - 17 = 26$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve it.",
     "sol": [
      {
       "p": "Add the riders who left."
      },
      {
       "w": "$r = 26 + 17$",
       "r": "Add $17$ to both sides.",
       "m": "M1"
      },
      {
       "w": "$r = 43$",
       "r": "Total the two groups.",
       "m": "A1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "add $17$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "k": "$43$ riders less $17$ leaves $26$."
      }
     ],
     "ans": "$43$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d7-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Boxes",
   "stem": "Some boxes each hold $16$ books. Together they hold $144$ books.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation and find the number of boxes, $n$.",
     "sol": [
      {
       "p": "Equal boxes make a product."
      },
      {
       "w": "$16n = 144$",
       "r": "Let $n$ be the number of boxes.",
       "m": "M1"
      },
      {
       "w": "$n = 9$",
       "r": "Divide both sides by $16$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "divide by $16$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "Nine boxes of sixteen hold $144$."
      }
     ],
     "ans": "$9$"
    }
   ],
   "marks": 2,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d7-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A pool",
   "stem": "Water flows into a pool at $25$ litres per minute.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write an equation for the litres, $v$, after $m$ minutes.",
     "sol": [
      {
       "p": "The same amount arrives each minute."
      },
      {
       "w": "$v = 25m$",
       "r": "Let $m$ be minutes; multiply by the rate.",
       "m": "A1",
       "rules": [
        [
         "Writing an expression",
         "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
         "per minute means $\\times$"
        ]
       ],
       "y": "Each word names one operation on the quantities it joins."
      },
      {
       "k": "One minute gives $25$ litres."
      }
     ],
     "ans": "$v = 25m$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many minutes until there are $400$ litres?",
     "sol": [
      {
       "p": "Solve for the time."
      },
      {
       "w": "$400 = 25m$",
       "r": "Put $400$ in place of $v$.",
       "m": "M1"
      },
      {
       "w": "$m = 16$ minutes",
       "r": "Divide both sides by $25$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "divide by $25$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "Sixteen minutes at $25$ litres is $400$."
      }
     ],
     "ans": "$16$ minutes"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d7-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A parcel",
   "stem": "A parcel service accepts parcels of no more than $30$ kg.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write an inequality for the mass $k$.",
     "sol": [
      {
       "p": "No more than includes the limit."
      },
      {
       "w": "$k \\le 30$",
       "r": "Let $k$ be the parcel mass in kg.",
       "m": "A1",
       "rules": [
        [
         "Inequality words",
         "more than $>$, less than $<$, at least $\\ge$, at most or no more than $\\le$",
         "no more than means $\\le$"
        ]
       ],
       "y": "The words say which side of the limit is allowed and whether the limit counts."
      },
      {
       "k": "A parcel of $29$ kg is accepted."
      }
     ],
     "ans": "$k \\le 30$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Graph the inequality.",
     "sol": [
      {
       "p": "Choose the dot and the direction."
      },
      {
       "w": "Filled dot at $30$",
       "r": "Exactly $30$ kg is accepted.",
       "m": "M1"
      },
      {
       "w": "[[nl 0 40 5 | (-oo,30]]]",
       "r": "Shade toward the lighter parcels.",
       "m": "A1",
       "rules": [
        [
         "Graphing an inequality",
         "an open dot for $<$ or $>$, a filled dot for $\\le$ or $\\ge$, then shade the values that work",
         "closed dot for $\\le$"
        ]
       ],
       "y": "The dot shows whether the boundary is a solution and the shading shows the others."
      },
      {
       "k": "The value $20$ is shaded and $35$ is not."
      }
     ],
     "ans": "Filled dot at $30$, shaded left"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d7-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Solving",
   "stem": "Use the inequality $f + 3.5 < 10$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve it.",
     "sol": [
      {
       "p": "Treat it like an equation and remove $3.5$."
      },
      {
       "w": "$f < 10 - 3.5$",
       "r": "Subtract $3.5$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$f < 6.5$",
       "r": "Keep the sign.",
       "m": "A1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $3.5$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "k": "Six gives $9.5$, under $10$."
      }
     ],
     "ans": "$f < 6.5$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Is $6.5$ a solution? Explain.",
     "sol": [
      {
       "p": "Test the boundary."
      },
      {
       "f": "[[nl 3 10 1 | (-oo,6.5)]]",
       "c": "The open circle is at $6.5$."
      },
      {
       "w": "No, since $10 < 10$ is false",
       "r": "Equal is not less.",
       "m": "R1",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "$f = 6.5$"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "k": "The boundary would give exactly $10$."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d7-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Two jars",
   "stem": "Jar A has $x$ coins. Adding $18$ coins makes $63$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "The coins and the extras total $63$."
      },
      {
       "f": "[[geo auto 280 90 | part 0,0 6,0 6,1.2 0,1.2 | name 3,0.6 x | poly 6,0 9,0 9,1.2 6,1.2 | name 7.5,0.6 18 | dim 0,1.2 9,1.2 63 | seg 4.5,2.409 4.5,2.409]]",
       "c": ""
      },
      {
       "w": "$x + 18 = 63$",
       "r": "Write the story as an equation.",
       "m": "M1"
      },
      {
       "w": "$x = 45$",
       "r": "Take $18$ from both sides.",
       "m": "A1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "subtract $18$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "k": "Forty five coins and eighteen more fill out $63$."
      }
     ],
     "ans": "$45$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Jar A has $5$ times as many coins as Jar B. Find the number in Jar B, $y$.",
     "sol": [
      {
       "p": "Five lots of Jar B make Jar A."
      },
      {
       "f": "[[geo auto 280 110 | poly 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 y | poly 1.6,0 3.2,0 3.2,1.2 1.6,1.2 | name 2.4,0.6 y | poly 3.2,0 4.8,0 4.8,1.2 3.2,1.2 | name 4,0.6 y | poly 4.8,0 6.4,0 6.4,1.2 4.8,1.2 | name 5.6,0.6 y | poly 6.4,0 8,0 8,1.2 6.4,1.2 | name 7.2,0.6 y | name -1.15,0.6 Jar A | part 0,-1.75 1.6,-1.75 1.6,-0.55 0,-0.55 | name 0.8,-1.15 y | name -1.15,-1.15 Jar B]]",
       "c": "Jar A holds five times as many as Jar B, and it has $45$ coins."
      },
      {
       "w": "$5y = 45$",
       "r": "Let $y$ be the coins in Jar B.",
       "m": "M1"
      },
      {
       "w": "$y = 9$",
       "r": "Divide both sides by $5$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "divide by $5$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "Five nines are $45$."
      }
     ],
     "ans": "$9$"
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
   "id": "d7-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A fair",
   "stem": "At a fair, each ride costs $2$ dollars.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write an equation for the cost $c$ of $r$ rides.",
     "sol": [
      {
       "p": "Every ride costs the same."
      },
      {
       "w": "$c = 2r$",
       "r": "Let $r$ be the rides taken.",
       "m": "A1",
       "rules": [
        [
         "Writing an expression",
         "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
         "each means $\\times$"
        ]
       ],
       "y": "Each word names one operation on the quantities it joins."
      },
      {
       "k": "Three rides cost $6$ dollars."
      }
     ],
     "ans": "$c = 2r$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Sam has $15$ dollars. Write and solve an inequality for the number of rides, and give the greatest number.",
     "sol": [
      {
       "p": "The cost cannot be more than the money."
      },
      {
       "w": "$2r \\le 15$",
       "r": "Cost stays within the money.",
       "m": "M1"
      },
      {
       "w": "$r \\le 7.5$",
       "r": "Divide both sides by $2$.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.333,-0.15 1.333,0.15 | name 1.333,-0.65 1 | seg 2.667,-0.15 2.667,0.15 | name 2.667,-0.65 2 | seg 4,-0.15 4,0.15 | name 4,-0.65 3 | seg 5.333,-0.15 5.333,0.15 | name 5.333,-0.65 4 | seg 6.667,-0.15 6.667,0.15 | name 6.667,-0.65 5 | seg 8,-0.15 8,0.15 | name 8,-0.65 6 | seg 9.333,-0.15 9.333,0.15 | name 9.333,-0.65 7 | seg 10.667,-0.15 10.667,0.15 | name 10.667,-0.65 8 | seg 12,-0.15 12,0.15 | name 12,-0.65 9 | dot 0,0 | dot 1.333,0 | dot 2.667,0 | dot 4,0 | dot 5.333,0 | dot 6.667,0 | dot 8,0 | dot 9.333,0 | dot 10,0 | name 10,0.7 7.5]]",
       "c": "Only whole numbers of rides count, so stop at the last dot before $7.5$."
      },
      {
       "w": "$7$ rides",
       "r": "Only whole rides are sold.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "divide by $2$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "k": "Seven rides cost $14$ and eight cost $16$."
      }
     ],
     "ans": "$7$"
    }
   ],
   "marks": 4,
   "pages": [
    3,
    5
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "d7-b-s-m1",
   "type": "mcq",
   "kind": "Which equation",
   "stem": "Which equation has the solution $x = 18$?",
   "opts": [
    {
     "t": "$x + 7 = 11$",
     "fb": "That gives $4$.",
     "ok": false,
     "y": "Wrong operation."
    },
    {
     "t": "$x + 18 = 0$",
     "fb": "That gives a negative value.",
     "ok": false,
     "y": "Put the answer into the sum."
    },
    {
     "t": "$x - 11 = 25$",
     "fb": "That gives $36$.",
     "ok": false,
     "y": "Added without checking."
    },
    {
     "t": "$x - 7 = 11$",
     "fb": "$18 - 7$ is $11$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Substitute the value into each equation."
    },
    {
     "w": "$18 - 7 = 11$ is true",
     "r": "Only this statement holds.",
     "rules": [
      [
       "Solution of an equation",
       "a value that makes both sides equal",
       "$x = 18$"
      ]
     ],
     "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
    },
    {
     "k": "Adding $7$ to $11$ gives $18$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d7-b-s-m2",
   "type": "mcq",
   "kind": "Story",
   "stem": "A number divided by $7$ is $6$. What is the number?",
   "hint": "unknown",
   "opts": [
    {
     "t": "$13$",
     "fb": "Divided means a quotient.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$1$",
     "fb": "Do not subtract.",
     "ok": false,
     "y": "Subtracted."
    },
    {
     "t": "$\\dfrac{6}{7}$",
     "fb": "The number was divided, not $6$.",
     "ok": false,
     "y": "Divided $6$ by $7$."
    },
    {
     "t": "$42$",
     "fb": "Multiply $6$ by $7$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Undo the division."
    },
    {
     "w": "$\\dfrac{n}{7} = 6$, so $n = 42$",
     "r": "Let $n$ be the number and multiply by $7$.",
     "rules": [
      [
       "Multiplying both sides",
       "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
       "multiply by $7$"
      ]
     ],
     "y": "Equal amounts stay equal when both are scaled in the same way."
    },
    {
     "k": "$42$ shared into sevens is $6$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d7-b-s-m3",
   "type": "mcq",
   "kind": "Variables",
   "stem": "The cost $c$ of petrol depends on the litres $v$ bought. Which is the independent variable?",
   "opts": [
    {
     "t": "Neither",
     "fb": "The litres can be chosen.",
     "ok": false,
     "y": "Saw no variable."
    },
    {
     "t": "$v$",
     "fb": "The litres are chosen first.",
     "ok": true
    },
    {
     "t": "Both",
     "fb": "Only one is chosen.",
     "ok": false,
     "y": "Saw no difference."
    },
    {
     "t": "$c$",
     "fb": "Cost follows from the litres.",
     "ok": false,
     "y": "Picked the dependent variable."
    }
   ],
   "sol": [
    {
     "p": "Ask which amount is decided first."
    },
    {
     "w": "$v$ is chosen, then $c$ follows",
     "r": "The litres decide the price.",
     "rules": [
      [
       "Independent and dependent variables",
       "the independent variable is the one you choose; the dependent variable is set by it",
       "$c$ depends on $v$"
      ]
     ],
     "y": "Once the first is picked, the equation leaves only one value for the second."
    },
    {
     "k": "A fill of more litres costs more, not the reverse."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d7-b-s-m4",
   "type": "mcq",
   "kind": "Reading a graph",
   "stem": "Which inequality is shown?\n\n[[nl -8 2 1 | (-oo,-2)]]",
   "opts": [
    {
     "t": "$x \\ge -2$",
     "fb": "Neither the dot nor direction agrees.",
     "ok": false,
     "y": "Read it backwards."
    },
    {
     "t": "$x > -2$",
     "fb": "The shading goes to smaller values.",
     "ok": false,
     "y": "Reversed."
    },
    {
     "t": "$x \\le -2$",
     "fb": "The open dot leaves out $-2$.",
     "ok": false,
     "y": "Included the endpoint."
    },
    {
     "t": "$x < -2$",
     "fb": "Open dot and shading to the left.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Check the dot, then the direction."
    },
    {
     "w": "$x < -2$",
     "r": "Values left of the open dot.",
     "rules": [
      [
       "Graphing an inequality",
       "an open dot for $<$ or $>$, a filled dot for $\\le$ or $\\ge$, then shade the values that work",
       "open dot at $-2$"
      ]
     ],
     "y": "The dot shows whether the boundary is a solution and the shading shows the others."
    },
    {
     "k": "The value $-5$ is shaded and is below $-2$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d7-b-s-m5",
   "type": "mcq",
   "kind": "Which value",
   "stem": "Which value is a solution of $3w > 24$?",
   "opts": [
    {
     "t": "$8$",
     "fb": "$24$ is not more than $24$.",
     "ok": false,
     "y": "Included the boundary."
    },
    {
     "t": "$7$",
     "fb": "$21$ is below $24$.",
     "ok": false,
     "y": "Reversed the sign."
    },
    {
     "t": "$6$",
     "fb": "$18$ is below $24$.",
     "ok": false,
     "y": "Guessed a factor."
    },
    {
     "t": "$9$",
     "fb": "$27$ is more than $24$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Solve or test each value."
    },
    {
     "w": "$w > 24 \\div 3 = 8$",
     "r": "Divide both sides by $3$.",
     "rules": [
      [
       "Multiplying by a positive number",
       "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
       "divide by $3$"
      ]
     ],
     "y": "A positive factor stretches the number line without turning it, so the order stays."
    },
    {
     "k": "Trying $9$ gives $27 > 24$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d7-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A garden",
   "stem": "A garden bed was $z$ metres long. After being made $2.6$ m longer, it is $9.1$ m long.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write an equation.",
     "sol": [
      {
       "p": "Longer means adding."
      },
      {
       "f": "[[geo auto 280 90 | part 0,0 6,0 6,1.2 0,1.2 | name 3,0.6 z | poly 6,0 8.6,0 8.6,1.2 6,1.2 | name 7.3,0.6 2.6 | dim 0,1.2 8.6,1.2 9.1 | seg 4.3,2.409 4.3,2.409]]",
       "c": "The old length and the extra length make the new length."
      },
      {
       "w": "$z + 2.6 = 9.1$",
       "r": "Let $z$ be the old length.",
       "m": "A1",
       "rules": [
        [
         "Writing an expression",
         "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
         "longer means $+$"
        ]
       ],
       "y": "Each word names one operation on the quantities it joins."
      },
      {
       "k": "The old length is the only unknown."
      }
     ],
     "ans": "$z + 2.6 = 9.1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $z$.",
     "sol": [
      {
       "p": "Peel off the $2.6$ m that was added."
      },
      {
       "w": "$z = 9.1 - 2.6$",
       "r": "Subtract the added part.",
       "m": "M1"
      },
      {
       "w": "$z = 6.5$ m",
       "r": "Keep the decimal points aligned.",
       "m": "A1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "subtract $2.6$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "k": "Lengthening $6.5$ m gives the $9.1$ m bed."
      }
     ],
     "ans": "$6.5$ m"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d7-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Pages",
   "stem": "Lee reads the same number of pages each day and reads $168$ pages in $7$ days.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation and find the pages per day, $p$.",
     "sol": [
      {
       "p": "Seven equal days make the total."
      },
      {
       "w": "$7p = 168$",
       "r": "Let $p$ be the pages each day.",
       "m": "M1"
      },
      {
       "w": "$p = 24$",
       "r": "Divide both sides by $7$.",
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
       "k": "A week of $24$ pages is $168$."
      }
     ],
     "ans": "$24$"
    }
   ],
   "marks": 2,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d7-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A table",
   "stem": "The table shows the cost $y$ dollars of $x$ tickets.\n\n| $x$ ¦ $2$ ¦ $3$ ¦ $5$\n| $y$ ¦ $16$ ¦ $24$ ¦ $40$",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write an equation for $y$ in terms of $x$.",
     "sol": [
      {
       "p": "Find the price of one ticket."
      },
      {
       "w": "$y = 8x$",
       "r": "Each column has $y$ equal to eight times $x$.",
       "m": "A1",
       "rules": [
        [
         "Unit rate",
         "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
         "dollars per ticket"
        ]
       ],
       "y": "Sharing the amount equally over all the units leaves the amount for one unit."
      },
      {
       "k": "The middle column gives $8 \\times 3 = 24$."
      }
     ],
     "ans": "$y = 8x$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many tickets cost $96$ dollars?",
     "sol": [
      {
       "p": "Solve for the number of tickets."
      },
      {
       "w": "$96 = 8x$",
       "r": "Put $96$ in place of $y$.",
       "m": "M1"
      },
      {
       "w": "$x = 12$",
       "r": "Divide both sides by $8$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "divide by $8$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "Twelve tickets at $8$ dollars is $96$."
      }
     ],
     "ans": "$12$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d7-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A graph",
   "stem": "A road has a minimum speed. The graph shows the allowed speeds $s$, in km per hour.\n\n[[nl 0 100 10 | [40,oo)]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write the inequality shown.",
     "sol": [
      {
       "p": "Read the dot and the shading."
      },
      {
       "w": "$s \\ge 40$",
       "r": "A filled dot with shading to faster speeds.",
       "m": "A1",
       "rules": [
        [
         "Graphing an inequality",
         "an open dot for $<$ or $>$, a filled dot for $\\le$ or $\\ge$, then shade the values that work",
         "filled dot at $40$"
        ]
       ],
       "y": "The dot shows whether the boundary is a solution and the shading shows the others."
      },
      {
       "k": "A speed of $50$ lies in the shaded part."
      }
     ],
     "ans": "$s \\ge 40$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is $40$ permitted? Is $35$? Explain.",
     "sol": [
      {
       "p": "Test each value in the inequality."
      },
      {
       "w": "$40 \\ge 40$ is true",
       "r": "The filled dot includes the boundary.",
       "m": "R1"
      },
      {
       "w": "$35 \\ge 40$ is false",
       "r": "It lies left of the dot.",
       "m": "R1",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "test both"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "k": "The graph shades $40$ and not $35$."
      }
     ],
     "ans": "$40$ yes, $35$ no"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d7-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Solving",
   "stem": "Use the inequality $8e \\le 52$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve it.",
     "sol": [
      {
       "p": "Divide by the number on $e$."
      },
      {
       "w": "$e \\le 52 \\div 8$",
       "r": "Divide both sides by $8$.",
       "m": "M1"
      },
      {
       "w": "$e \\le 6.5$",
       "r": "Write the quotient.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "divide by $8$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "k": "Six gives $48$, within $52$."
      }
     ],
     "ans": "$e \\le 6.5$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What is the greatest whole number that works?",
     "sol": [
      {
       "p": "Pick the largest integer not above the limit."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 1 | seg 3,-0.15 3,0.15 | name 3,-0.65 2 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 3 | seg 6,-0.15 6,0.15 | name 6,-0.65 4 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 5 | seg 9,-0.15 9,0.15 | name 9,-0.65 6 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 7 | seg 12,-0.15 12,0.15 | name 12,-0.65 8 | dot 0,0 | dot 1.5,0 | dot 3,0 | dot 4.5,0 | dot 6,0 | dot 7.5,0 | dot 9,0 | dot 9.75,0 | name 9.75,0.7 6.5]]",
       "c": "The solutions stop at $6.5$. The last whole number is $6$."
      },
      {
       "w": "$6$",
       "r": "Seven would pass $6.5$.",
       "m": "A1",
       "rules": [
        [
         "Rounding to suit the context",
         "items that must cover an amount round up; items that fit inside it round down",
         "round down"
        ]
       ],
       "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
      },
      {
       "k": "$8 \\times 7$ is $56$, too big."
      }
     ],
     "ans": "$6$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d7-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A tank",
   "stem": "A tank holds $t$ litres. After $35$ litres are used, $85$ litres remain.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $t$.",
     "sol": [
      {
       "p": "Add back what was used."
      },
      {
       "f": "[[geo auto 290 90 | poly 0,0 3.5,0 3.5,1.2 0,1.2 | name 1.75,0.6 35 used | part 3.5,0 9.5,0 9.5,1.2 3.5,1.2 | name 6.5,0.6 85 left | dim 0,1.2 9.5,1.2 t | seg 4.75,2.409 4.75,2.409]]",
       "c": ""
      },
      {
       "w": "$t - 35 = 85$",
       "r": "Write the story as an equation.",
       "m": "M1"
      },
      {
       "w": "$t = 120$",
       "r": "Add $35$ to both sides.",
       "m": "A1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "add $35$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "k": "Using $35$ of the $120$ litres leaves $85$."
      }
     ],
     "ans": "$120$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "An alarm sounds when the amount $a$ falls below $20$ litres. Write an inequality and say whether $20$ litres sets it off.",
     "sol": [
      {
       "p": "Below leaves out the limit."
      },
      {
       "w": "$a < 20$",
       "r": "Let $a$ be the amount left.",
       "m": "M1"
      },
      {
       "w": "No, since $20 < 20$ is false",
       "r": "Equal is not below.",
       "m": "R1",
       "rules": [
        [
         "Inequality words",
         "more than $>$, less than $<$, at least $\\ge$, at most or no more than $\\le$",
         "below means $<$"
        ]
       ],
       "y": "The words say which side of the limit is allowed and whether the limit counts."
      },
      {
       "k": "A reading of $19$ does sound it."
      }
     ],
     "ans": "$a < 20$; no"
    }
   ],
   "marks": 4,
   "pages": [
    1,
    4
   ],
   "calc": true
  },
  {
   "id": "d7-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Stickers",
   "stem": "Each sheet has $12$ stickers.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write an equation for the stickers $k$ on $h$ sheets.",
     "sol": [
      {
       "p": "Each sheet adds twelve."
      },
      {
       "w": "$k = 12h$",
       "r": "Let $h$ be the number of sheets.",
       "m": "A1",
       "rules": [
        [
         "Writing an expression",
         "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
         "each means $\\times$"
        ]
       ],
       "y": "Each word names one operation on the quantities it joins."
      },
      {
       "k": "Two sheets carry $24$ stickers."
      }
     ],
     "ans": "$k = 12h$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "A class needs at least $100$ stickers. Write and solve an inequality for $h$, and give the fewest whole sheets.",
     "sol": [
      {
       "p": "The stickers must reach the target."
      },
      {
       "w": "$12h \\ge 100$",
       "r": "At least means the total may equal it.",
       "m": "M1"
      },
      {
       "w": "$h \\ge 8\\dfrac{1}{3}$",
       "r": "Divide both sides by $12$.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 6 | seg 2,-0.15 2,0.15 | name 2,-0.65 7 | seg 4,-0.15 4,0.15 | name 4,-0.65 8 | seg 6,-0.15 6,0.15 | name 6,-0.65 9 | seg 8,-0.15 8,0.15 | name 8,-0.65 10 | seg 10,-0.15 10,0.15 | name 10,-0.65 11 | seg 12,-0.15 12,0.15 | name 12,-0.65 12 | dot 4.667,0 | name 4.667,0.7 8 1/3 | dot 6,0 | dot 8,0 | dot 10,0 | dot 12,0]]",
       "c": "The first whole number that is large enough is $9$."
      },
      {
       "w": "$9$ sheets",
       "r": "Round up so there are enough.",
       "m": "A1",
       "rules": [
        [
         "Rounding to suit the context",
         "items that must cover an amount round up; items that fit inside it round down",
         "round up"
        ]
       ],
       "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
      },
      {
       "k": "Eight sheets give $96$, which is short."
      }
     ],
     "ans": "$9$"
    }
   ],
   "marks": 4,
   "pages": [
    2,
    5
   ],
   "calc": true
  }
 ]
};
