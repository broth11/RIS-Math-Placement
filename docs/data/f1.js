window.UNITS=window.UNITS||{};
window.UNITS.f1={
 "id": "f1",
 "no": 1,
 "title": "Solving Linear Equations",
 "pages": [
  {
   "n": 1,
   "title": "One- and two-step equations",
   "skills": "Solving simple equations",
   "topic": "Solving equations",
   "uses": [],
   "goal": "Undo operations in the right order, including with fractions and decimals.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f1-p1-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the first step to solve $\\dfrac{x}{4} = -12$?",
     "opts": [
      {
       "t": "Multiply both sides by $-12$",
       "fb": "This does not get $x$ alone.",
       "ok": false,
       "y": "Picked up the number on the right instead of the number attached to $x$."
      },
      {
       "t": "Divide both sides by $4$",
       "fb": "This gives $\\dfrac{x}{16}$, which moves further from $x$.",
       "ok": false,
       "y": "Divided again when the division needs to be undone."
      },
      {
       "t": "Add $4$ to both sides",
       "fb": "Addition does not undo a division.",
       "ok": false,
       "y": "Used addition to undo a division."
      },
      {
       "t": "Multiply both sides by $4$",
       "fb": "$x$ is divided by $4$, so multiplying by $4$ undoes it.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Ask what is being done to $x$. The first step is the operation that undoes it."
      },
      {
       "w": "$\\dfrac{x}{4} \\cdot 4 = -12 \\cdot 4$",
       "r": "Multiply both sides by $4$."
      },
      {
       "w": "$x = -48$",
       "r": "Simplify each side."
      },
      {
       "k": "A quarter of $-48$ is $-12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $x - 9 = -2$ and writes $x = -11$. What went wrong?",
     "opts": [
      {
       "t": "They subtracted $9$ instead of adding it",
       "fb": "To undo $-9$, add $9$ to both sides.",
       "ok": true
      },
      {
       "t": "The sign of $-2$ should change to $+2$",
       "fb": "A number keeps its sign unless an operation changes it.",
       "ok": false,
       "y": "Changed the sign of a term that was not being moved."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$-11 - 9 = -20$, not $-2$.",
       "ok": false,
       "y": "Did not put the value back into the equation."
      },
      {
       "t": "They should have multiplied by $9$",
       "fb": "$9$ is subtracted, not divided.",
       "ok": false,
       "y": "Treated a subtraction as if it were a multiplication."
      }
     ],
     "sol": [
      {
       "p": "Solve it correctly first, then compare with what the student wrote."
      },
      {
       "w": "$x - 9 + 9 = -2 + 9$",
       "r": "Add $9$ to both sides."
      },
      {
       "w": "$x = 7$",
       "r": "Simplify, and compare with $-11$."
      },
      {
       "k": "Putting it back gives $7 - 9 = -2$, while $-11 - 9 = -20$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p1-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation has the solution $x = -5$?",
     "opts": [
      {
       "t": "$x + 5 = 10$",
       "fb": "This gives $x = 5$.",
       "ok": false,
       "y": "Found the solution of $x - 5 = 0$ or missed the sign."
      },
      {
       "t": "$-3x = 15$",
       "fb": "$-3(-5) = 15$.",
       "ok": true
      },
      {
       "t": "$x - 5 = 0$",
       "fb": "This gives $x = 5$.",
       "ok": false,
       "y": "Undid the division but lost the sign."
      },
      {
       "t": "$\\dfrac{x}{5} = 1$",
       "fb": "This gives $x = 5$.",
       "ok": false,
       "y": "Took the sign of the $5$ on the left without moving it across."
      }
     ],
     "sol": [
      {
       "p": "A solution is a value that makes the equation true. Try $x = -5$ in each one."
      },
      {
       "w": "$-3(-5) = 15$",
       "r": "Substitute $x = -5$."
      },
      {
       "k": "The other three give $0$, $-1$ and $-10$ on the left, which miss their right sides."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One step",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$y + 7 = -4$",
       "sol": [
        {
         "p": "$7$ is added to $y$, so subtract it from both sides."
        },
        {
         "w": "$y = -4 - 7 = -11$",
         "r": "Subtract $7$ from both sides.",
         "m": "A1"
        },
        {
         "k": "Putting it back, $-11 + 7 = -4$."
        }
       ],
       "ans": "$y = -11$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$-6k = 42$",
       "sol": [
        {
         "p": "The unknown is multiplied by $-6$, and division undoes that."
        },
        {
         "w": "$k = \\dfrac{42}{-6} = -7$",
         "r": "Divide both sides by $-6$.",
         "m": "A1"
        },
        {
         "k": "Two negatives multiply to a positive: $-6 \\times (-7) = 42$."
        }
       ],
       "ans": "$k = -7$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$\\dfrac{m}{3} = 8$",
       "sol": [
        {
         "p": "Here $m$ is divided by $3$, so multiply both sides by $3$."
        },
        {
         "w": "$m = 8 \\times 3 = 24$",
         "r": "Multiply both sides by $3$.",
         "m": "A1"
        },
        {
         "k": "A third of $24$ is $8$."
        }
       ],
       "ans": "$m = 24$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f1-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two steps",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$4n - 9 = 27$",
       "sol": [
        {
         "p": "Undo the operations in reverse order. The $9$ was taken away last, so it is dealt with first."
        },
        {
         "w": "$4n = 36$",
         "r": "Add $9$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$n = 9$",
         "r": "Divide both sides by $4$.",
         "m": "A1"
        },
        {
         "k": "With $n = 9$ the left side is $36 - 9 = 27$."
        }
       ],
       "ans": "$n = 9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac{p}{5} + 6 = 2$",
       "sol": [
        {
         "p": "Clear the added number first, so that the fraction stands alone."
        },
        {
         "w": "$\\dfrac{p}{5} = -4$",
         "r": "Subtract $6$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$p = -20$",
         "r": "Multiply both sides by $5$.",
         "m": "A1"
        },
        {
         "k": "A fifth of $-20$ is $-4$, and $-4 + 6 = 2$."
        }
       ],
       "ans": "$p = -20$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "A taxi ride costs a fixed fee of $40$ baht plus $8$ baht for each kilometer. A ride costs $136$ baht. How far was it?",
       "sol": [
        {
         "p": "The fee is paid once and the other charge repeats for each kilometer. Build the total from those two."
        },
        {
         "w": "$40 + 8d = 136$",
         "r": "Let $d$ be the distance in kilometers, and write the cost of the ride.",
         "m": "M1"
        },
        {
         "w": "$8d = 96$",
         "r": "Subtract $40$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$d = 12$",
         "r": "Divide both sides by $8$. The ride was $12$ km.",
         "m": "A1"
        },
        {
         "k": "Twelve kilometers cost $96$ baht, and the fee brings it to $136$ baht."
        }
       ],
       "ans": "$12$ km"
      }
     ],
     "marks": 7
    },
    {
     "id": "f1-p1-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the solution of $\\dfrac{3}{4}x - \\dfrac12 = \\dfrac14$?",
     "opts": [
      {
       "t": "$x = 1$",
       "fb": "$\\tfrac34(1) - \\tfrac12 = \\tfrac14$.",
       "ok": true
      },
      {
       "t": "$x = 3$",
       "fb": "Divide $\\tfrac34$ by $\\tfrac34$.",
       "ok": false,
       "y": "Cleared the denominator but never divided by the $3$."
      },
      {
       "t": "$x = -\\dfrac13$",
       "fb": "Add $\\tfrac12$ to both sides first.",
       "ok": false,
       "y": "Subtracted a half where it should have been added."
      },
      {
       "t": "$x = \\dfrac{9}{16}$",
       "fb": "Divide by $\\tfrac34$, do not multiply.",
       "ok": false,
       "y": "Multiplied by $\\tfrac34$ at the last step where a division is needed."
      }
     ],
     "sol": [
      {
       "p": "Undo the subtraction first, then undo the multiplication by the fraction."
      },
      {
       "w": "$\\dfrac34 x = \\dfrac34$",
       "r": "Add $\\tfrac12$ to both sides."
      },
      {
       "w": "$x = 1$",
       "r": "Divide both sides by $\\tfrac34$."
      },
      {
       "k": "Three quarters of $1$, less a half, leaves one quarter."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Fraction and decimal coefficients",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $\\dfrac{2}{3}x - \\dfrac{5}{6} = \\dfrac{1}{2}$.",
       "sol": [
        {
         "p": "Three denominators share a multiple of $6$, so the fractions can be cleared at once or handled as they are."
        },
        {
         "h": "Method 1: Clear the fractions"
        },
        {
         "w": "$4x - 5 = 3$",
         "r": "Multiply every term by $6$, the least common denominator.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$6$ multiplies all three terms"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$4x = 8$",
         "r": "Add $5$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$x = 2$",
         "r": "Divide by $4$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Work with fractions"
        },
        {
         "w": "$\\dfrac23 x = \\dfrac12 + \\dfrac56 = \\dfrac43$",
         "r": "Add $\\tfrac56$ to both sides, using sixths.",
         "m": "M1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "$\\dfrac36 + \\dfrac56 = \\dfrac86$"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "w": "$x = \\dfrac43 \\times \\dfrac32$",
         "r": "Multiply by the reciprocal of $\\tfrac23$.",
         "m": "M1"
        },
        {
         "w": "$x = 2$",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "Two thirds of $2$ is $\\tfrac86$, and $\\tfrac86 - \\tfrac56 = \\tfrac12$."
        }
       ],
       "ans": "$x = 2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $0.4y + 1.25 = -0.35$.",
       "sol": [
        {
         "p": "The same two moves work for decimals: clear the added number, then divide by the coefficient."
        },
        {
         "w": "$0.4y = -1.6$",
         "r": "Subtract $1.25$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$y = \\dfrac{-1.6}{0.4}$",
         "r": "Divide both sides by $0.4$.",
         "m": "M1"
        },
        {
         "w": "$y = -4$",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "k": "Four tenths of $-4$ is $-1.6$, and adding $1.25$ gives $-0.35$."
        }
       ],
       "ans": "$y = -4$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 2,
   "title": "Multi-step equations",
   "skills": "Solving multi-step equations",
   "topic": "Solving equations",
   "uses": [
    1
   ],
   "goal": "Expand brackets, clear fractions and collect like terms.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f1-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which is a correct first step for $3(x + 4) - x = 20$?",
     "opts": [
      {
       "t": "$3x + 12 - x = 20$",
       "fb": "The $3$ multiplies both terms in the bracket.",
       "ok": true
      },
      {
       "t": "$x + 4 - x = 17$",
       "fb": "$3$ multiplies the bracket, so it cannot be subtracted.",
       "ok": false,
       "y": "Removed the multiplier as if it were something that had been added."
      },
      {
       "t": "$2x(x + 4) = 20$",
       "fb": "The $-x$ cannot join the $3$ outside the bracket.",
       "ok": false,
       "y": "Combined a term outside the bracket with the number in front of it."
      },
      {
       "t": "$3x + 4 - x = 20$",
       "fb": "The $3$ must multiply the $4$ as well.",
       "ok": false,
       "y": "Multiplied only the first term in the bracket."
      }
     ],
     "sol": [
      {
       "p": "The number in front of the bracket multiplies everything inside. Look for the line that does that."
      },
      {
       "w": "$3x + 12 - x = 20$",
       "r": "Multiply each term in the bracket by $3$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$a = 3$, $b = x$, $c = 4$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$2x + 12 = 20$, so $x = 4$",
       "r": "Collect the $x$ terms, then solve."
      },
      {
       "k": "In the original, $3(4 + 4) - 4 = 20$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $-2(x - 5) = -2x - 10$. What is wrong?",
     "opts": [
      {
       "t": "The first term should be $+2x$",
       "fb": "$-2 \\times x = -2x$ is correct.",
       "ok": false,
       "y": "Changed a term that was already correct."
      },
      {
       "t": "The second term should be $+10$",
       "fb": "$-2 \\times (-5) = +10$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "Try $x = 0$: the left side is $10$, the right side is $-10$.",
       "ok": false,
       "y": "Accepted the line without testing it with a number."
      },
      {
       "t": "The bracket should be removed with no change",
       "fb": "Each term must be multiplied by $-2$.",
       "ok": false,
       "y": "Dropped the multiplier altogether."
      }
     ],
     "sol": [
      {
       "p": "Expand the bracket yourself, watching the signs, and compare term by term."
      },
      {
       "w": "$-2(x - 5) = -2x + 10$",
       "r": "Multiply both terms by $-2$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$a = -2$, $b = x$, $c = 5$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $x = 0$ the left side is $10$, so the constant must be $+10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p2-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation is the same as $5x - 2x + 7 = 22$?",
     "opts": [
      {
       "t": "$3x + 7 = 22$",
       "fb": "$5x - 2x = 3x$.",
       "ok": true
      },
      {
       "t": "$7x + 7 = 22$",
       "fb": "The $2x$ is subtracted, not added.",
       "ok": false,
       "y": "Added the $x$ terms when one of them is subtracted."
      },
      {
       "t": "$3x = 29$",
       "fb": "$7$ must be subtracted from both sides, not added.",
       "ok": false,
       "y": "Moved $7$ across without changing what is done to it."
      },
      {
       "t": "$10x = 22$",
       "fb": "$x$ terms and numbers cannot be combined.",
       "ok": false,
       "y": "Combined terms that are not alike."
      }
     ],
     "sol": [
      {
       "p": "Tidy the left side before moving anything. Which terms can be combined?"
      },
      {
       "w": "$3x + 7 = 22$",
       "r": "Combine the two $x$ terms.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$5x - 2x = 3x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Both equations give $x = 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Expand and collect",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$2(x + 6) = 30$",
       "sol": [
        {
         "p": "The bracket is multiplied by $2$. You can expand it, or divide both sides by $2$ first."
        },
        {
         "h": "Method 1: Expand"
        },
        {
         "w": "$2x + 12 = 30$",
         "r": "Multiply each term by $2$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = 2$, $b = x$, $c = 6$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$2x = 18$, so $x = 9$",
         "r": "Subtract $12$ from both sides, then divide by $2$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Divide first"
        },
        {
         "w": "$x + 6 = 15$",
         "r": "Divide both sides by $2$.",
         "m": "M1"
        },
        {
         "w": "$x = 9$",
         "r": "Subtract $6$ from both sides.",
         "m": "A1"
        },
        {
         "k": "Twice the bracket is $2 \\times 15 = 30$."
        }
       ],
       "ans": "$x = 9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$7a + 3a - 4 = 46$",
       "sol": [
        {
         "p": "Collect the two $a$ terms first, which leaves an ordinary two-step equation."
        },
        {
         "w": "$10a - 4 = 46$",
         "r": "Combine the $a$ terms.",
         "m": "M1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$7a + 3a = 10a$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$10a = 50$, so $a = 5$",
         "r": "Add $4$ to both sides, then divide by $10$.",
         "m": "A1"
        },
        {
         "k": "Back in the question, $35 + 15 - 4 = 46$."
        }
       ],
       "ans": "$a = 5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f1-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Brackets and like terms",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $4(2y - 1) - 3y = 31$.",
       "sol": [
        {
         "p": "Remove the bracket first, so that the $y$ terms can be collected."
        },
        {
         "w": "$8y - 4 - 3y = 31$",
         "r": "Multiply each term in the bracket by $4$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = 4$, $b = 2y$, $c = 1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$5y - 4 = 31$, so $5y = 35$",
         "r": "Collect the $y$ terms, then add $4$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$y = 7$",
         "r": "Divide both sides by $5$.",
         "m": "A1"
        },
        {
         "k": "The bracket is then $13$, and $4 \\times 13 - 21 = 31$."
        }
       ],
       "ans": "$y = 7$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The angles of a triangle are $x^\\circ$, $2x^\\circ$ and $(x + 20)^\\circ$. Find $x$ and the largest angle.\n\n[[geo auto 300 230 | poly 0,0 8,0 6.969,5.848 | ang 0,0 6.969,5.848 8,0 x° | ang 8,0 0,0 6.969,5.848 2x° | ang 6.969,5.848 8,0 0,0 (x + 20)°]]",
       "sol": [
        {
         "p": "A fact about triangles turns the three labels into one equation."
        },
        {
         "w": "$x + 2x + (x + 20) = 180$",
         "r": "Add the three angles and set the total equal to $180$.",
         "m": "M1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "the angles are $x$, $2x$ and $x + 20$ degrees"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "w": "$4x + 20 = 180$, so $x = 40$",
         "r": "Collect like terms, subtract $20$, then divide by $4$.",
         "m": "A1"
        },
        {
         "w": "Largest angle: $2x = 80^\\circ$",
         "r": "Compare $40^\\circ$, $80^\\circ$ and $60^\\circ$.",
         "m": "A1"
        },
        {
         "k": "The three angles $40^\\circ$, $80^\\circ$ and $60^\\circ$ total $180^\\circ$."
        }
       ],
       "ans": "$x = 40$; largest angle $80^\\circ$"
      }
     ],
     "marks": 6
    },
    {
     "id": "f1-p2-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $\\dfrac{x + 3}{2} - \\dfrac{x}{5} = 3$ and writes $5(x + 3) - 2x = 3$. What is wrong?",
     "opts": [
      {
       "t": "The right side must also be multiplied by $10$",
       "fb": "It should be $5(x + 3) - 2x = 30$.",
       "ok": true
      },
      {
       "t": "The signs inside the bracket change",
       "fb": "No sign change is needed.",
       "ok": false,
       "y": "Multiplying by a positive number leaves every sign as it was."
      },
      {
       "t": "The denominator should be $7$",
       "fb": "The least common denominator of $2$ and $5$ is $10$.",
       "ok": false,
       "y": "The common denominator of $2$ and $5$ is their product."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Every term, including $3$, is multiplied by $10$.",
       "ok": false,
       "y": "Left the $3$ on the right out of the multiplication."
      }
     ],
     "sol": [
      {
       "p": "Clearing fractions means multiplying every term on both sides, so look for a term that was missed."
      },
      {
       "w": "$10 \\cdot 3 = 30$",
       "r": "Multiply every term by $10$, including the right side.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$10$ multiplies each term of the equation"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$5x + 15 - 2x = 30$, so $x = 5$",
       "r": "Expand, collect and solve."
      },
      {
       "k": "At $x = 5$ the left side is $4 - 1 = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Nested brackets and fractions",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $\\dfrac{3(x - 2)}{4} + \\dfrac{x}{2} = 6$.",
       "sol": [
        {
         "p": "Clear both denominators with $4$, then expand and collect."
        },
        {
         "w": "$3(x - 2) + 2x = 24$",
         "r": "Multiply every term by $4$.",
         "m": "M1"
        },
        {
         "w": "$3x - 6 + 2x = 24$",
         "r": "Multiply out the bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3$ multiplies $x$ and $-2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$5x = 30$",
         "r": "Collect the terms and add $6$.",
         "m": "A1"
        },
        {
         "w": "$x = 6$",
         "r": "Divide by $5$.",
         "m": "A1"
        },
        {
         "k": "At $x = 6$ the two terms are $3$ and $3$."
        }
       ],
       "ans": "$x = 6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Without solving again, explain why $x = 6$ makes $\\dfrac{3(x - 2)}{4} = 3$.",
       "sol": [
        {
         "p": "The answer from (a) is known, so substitute it and look at each term."
        },
        {
         "w": "$\\dfrac{3(6 - 2)}{4} = 3$",
         "r": "Substitute $x = 6$.",
         "m": "M1"
        },
        {
         "w": "Then $\\tfrac{x}{2} = 3$, and $3 + 3 = 6$",
         "r": "Check both terms: the whole equation holds with these values.",
         "m": "R1"
        },
        {
         "k": "The second term is $6 - 3 = 3$, as the equation requires."
        }
       ],
       "ans": "Both terms equal $3$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Variables on both sides",
   "skills": "Solving equations with variables on both sides",
   "topic": "Solving equations",
   "uses": [
    2
   ],
   "goal": "Collect the variable on one side, including equations with no solution or all numbers as solutions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f1-p3-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is a good first step for $8x - 3 = 5x + 12$?",
     "opts": [
      {
       "t": "Add $3x$ to both sides",
       "fb": "This makes more terms, not fewer.",
       "ok": false,
       "y": "Moved a variable term the wrong way, which adds more of it."
      },
      {
       "t": "Subtract $8$ from both sides",
       "fb": "$8$ is a coefficient, not a separate term.",
       "ok": false,
       "y": "Treated a coefficient as if it were added."
      },
      {
       "t": "Divide both sides by $8x$",
       "fb": "Dividing by the variable loses information and does not isolate $x$.",
       "ok": false,
       "y": "Divided by the unknown, which leaves it on both sides."
      },
      {
       "t": "Subtract $5x$ from both sides",
       "fb": "This puts the variable on one side only.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "With the unknown on both sides, the first aim is to get it onto one side only."
      },
      {
       "w": "$3x - 3 = 12$",
       "r": "Subtract $5x$ from both sides."
      },
      {
       "w": "$x = 5$",
       "r": "Add $3$, then divide by $3$."
      },
      {
       "k": "Both sides of the original equal $37$ when $x = 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p3-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Solving $4x + 1 = 4x - 3$ gives $1 = -3$. What does this mean?",
     "opts": [
      {
       "t": "There is no solution",
       "fb": "The statement is false for every $x$.",
       "ok": true
      },
      {
       "t": "The solution is $x = 1$",
       "fb": "There is no $x$ left to give a value.",
       "ok": false,
       "y": "Took the $1$ on the left to be the value of $x$."
      },
      {
       "t": "The solution is $x = -3$",
       "fb": "There is no $x$ left to give a value.",
       "ok": false,
       "y": "Read a leftover number as the value of $x$."
      },
      {
       "t": "Every number is a solution",
       "fb": "That happens when the statement is true, such as $1 = 1$.",
       "ok": false,
       "y": "Mixed up a false statement with one that is always true."
      }
     ],
     "sol": [
      {
       "p": "Watch what happens to $x$. Then ask whether the statement left behind is true."
      },
      {
       "w": "$4x + 1 - 4x = 4x - 3 - 4x$",
       "r": "Subtract $4x$ from both sides."
      },
      {
       "w": "$1 = -3$ is false",
       "r": "The variable has gone, so no value can repair it."
      },
      {
       "k": "Adding $1$ and subtracting $3$ from the same number can never give equal results."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p3-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation is true for every value of $x$?",
     "opts": [
      {
       "t": "$2(x + 5) = 2x + 5$",
       "fb": "This has no solution.",
       "ok": false,
       "y": "Expanded only one of the terms in the bracket."
      },
      {
       "t": "$2(x + 5) = 2x + 10$",
       "fb": "Both sides are the same expression.",
       "ok": true
      },
      {
       "t": "$2x + 5 = x + 5$",
       "fb": "This has only $x = 0$.",
       "ok": false,
       "y": "An equation with a single solution was taken to be always true."
      },
      {
       "t": "$x + 2 = 2x$",
       "fb": "This has only $x = 2$.",
       "ok": false,
       "y": "Picked an equation that holds at just one value."
      }
     ],
     "sol": [
      {
       "p": "An equation is true for every value when the two sides are the same expression."
      },
      {
       "w": "$2(x + 5) = 2x + 10$",
       "r": "Multiply out the left side.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$a = 2$, $b = x$, $c = 5$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "All real numbers are solutions",
       "r": "Both sides match term for term."
      },
      {
       "k": "Try $x = 0$ and $x = 3$: the sides give $10$ and $10$, then $16$ and $16$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Collect the variable",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$6x = 2x + 28$",
       "sol": [
        {
         "p": "Move the variable terms together on one side, then divide."
        },
        {
         "w": "$4x = 28$",
         "r": "Subtract $2x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$x = 7$",
         "r": "Divide both sides by $4$.",
         "m": "A1"
        },
        {
         "k": "Each side comes to $42$."
        }
       ],
       "ans": "$x = 7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$9w - 5 = 4w + 25$",
       "sol": [
        {
         "p": "Keep the variable on the side with more of it, so that its coefficient stays positive."
        },
        {
         "w": "$5w - 5 = 25$",
         "r": "Subtract $4w$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$5w = 30$, so $w = 6$",
         "r": "Add $5$ to both sides, then divide by $5$.",
         "m": "A1"
        },
        {
         "k": "The left side is $54 - 5$ and the right side is $24 + 25$, both $49$."
        }
       ],
       "ans": "$w = 6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f1-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Brackets on both sides",
     "stem": "",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $3(2t + 1) = 4(t - 2) + 1$.",
       "sol": [
        {
         "p": "Clear both brackets first. Then gather the variable on one side and the numbers on the other."
        },
        {
         "w": "$6t + 3 = 4t - 7$",
         "r": "Multiply out both brackets, then combine $-8 + 1$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3$ into $2t + 1$, and $4$ into $t - 2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$2t = -10$",
         "r": "Subtract $4t$ and $3$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$t = -5$",
         "r": "Divide both sides by $2$.",
         "m": "A1"
        },
        {
         "k": "With $t = -5$, the two sides are $3 \\times (-9)$ and $4 \\times (-7) + 1$, both $-27$."
        }
       ],
       "ans": "$t = -5$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Gym A charges $300$ baht to join and $120$ baht a visit. Gym B charges $600$ baht to join and $70$ baht a visit. After how many visits do they cost the same?",
       "sol": [
        {
         "p": "Write each gym's cost as an expression. The costs are the same when the two expressions are equal."
        },
        {
         "w": "$300 + 120v = 600 + 70v$",
         "r": "Let $v$ be the number of visits, and set the costs equal.",
         "m": "M1"
        },
        {
         "w": "$50v = 300$",
         "r": "Subtract $70v$ and $300$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$v = 6$",
         "r": "Divide both sides by $50$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 9 0 1500 | fn 300+120*x | fd 600+70*x | pt 6,1020 se (6, 1020) | xl v (visits) | yl cost (baht)]]",
         "c": "Gym A is the solid line and Gym B is the dashed line."
        },
        {
         "k": "At $6$ visits each gym has charged $1020$ baht."
        }
       ],
       "ans": "$6$ visits"
      }
     ],
     "marks": 6
    },
    {
     "id": "f1-p3-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For which value of $k$ does $3(kx + 2) = 12x + 6$ have every number as a solution?",
     "opts": [
      {
       "t": "$k = 3$",
       "fb": "The left side becomes $9x + 6$.",
       "ok": false,
       "y": "Used the number outside the bracket as $k$."
      },
      {
       "t": "$k = 4$",
       "fb": "Then both sides are $12x + 6$.",
       "ok": true
      },
      {
       "t": "$k = 12$",
       "fb": "Then the left side is $36x + 6$.",
       "ok": false,
       "y": "Matched $k$ with $12$ before the bracket multiplies it."
      },
      {
       "t": "$k = 6$",
       "fb": "The left side becomes $18x + 6$.",
       "ok": false,
       "y": "Used the constant $6$ as the value of $k$."
      }
     ],
     "sol": [
      {
       "p": "\"Every number is a solution\" means both sides are the same expression."
      },
      {
       "w": "$3kx + 6 = 12x + 6$",
       "r": "Multiply out the bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$3$ multiplies $kx$ and $2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$3k = 12$, so $k = 4$",
       "r": "The constants already agree, so match the $x$ terms."
      },
      {
       "k": "With $k = 4$, both sides are $18$ at $x = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Parameter",
     "stem": "The equation is $2(x + a) = 5x - 9$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve it for $x$ in terms of $a$.",
       "sol": [
        {
         "p": "Treat $a$ as a fixed number and collect every $x$ on one side."
        },
        {
         "w": "$2x + 2a = 5x - 9$, so $3x = 2a + 9$",
         "r": "Expand, then collect $x$ on one side.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$2$ multiplies $x$ and $a$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x = \\dfrac{2a + 9}{3}$",
         "r": "Divide by $3$.",
         "m": "A1"
        },
        {
         "k": "With $a = 0$ the equation is $2x = 5x - 9$, which gives $x = 3$."
        }
       ],
       "ans": "$x = \\dfrac{2a + 9}{3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For what value of $a$ is $x = 7$?",
       "sol": [
        {
         "p": "Part (a) links $x$ to $a$. Set it equal to $7$ and solve for $a$."
        },
        {
         "w": "$\\dfrac{2a + 9}{3} = 7$",
         "r": "Set $x = 7$.",
         "m": "M1"
        },
        {
         "w": "$a = 6$",
         "r": "Multiply by $3$, subtract $9$, divide by $2$.",
         "m": "A1"
        },
        {
         "k": "In the first equation both sides are $26$ when $x = 7$ and $a = 6$."
        }
       ],
       "ans": "$a = 6$"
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
   "title": "Rewriting equations and formulas",
   "skills": "Rewriting equations and formulas",
   "topic": "Solving equations",
   "uses": [
    1
   ],
   "goal": "Solve a formula for any letter, including letters that appear twice.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f1-p4-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To solve $y = mx + b$ for $x$, what is the first step?",
     "opts": [
      {
       "t": "Subtract $m$ from both sides",
       "fb": "$m$ multiplies $x$, it is not added.",
       "ok": false,
       "y": "Treated the multiplier of $x$ as if it were added."
      },
      {
       "t": "Multiply both sides by $b$",
       "fb": "$b$ is added, not divided.",
       "ok": false,
       "y": "Treated the added term as a divisor."
      },
      {
       "t": "Subtract $b$ from both sides",
       "fb": "Undo the addition before the multiplication.",
       "ok": true
      },
      {
       "t": "Divide both sides by $y$",
       "fb": "$y$ is not attached to $x$.",
       "ok": false,
       "y": "Moved the wrong letter off the right side."
      }
     ],
     "sol": [
      {
       "p": "Work out what is done to $x$, then undo the last operation first."
      },
      {
       "w": "$y - b = mx$",
       "r": "Subtract $b$ from both sides."
      },
      {
       "w": "$x = \\dfrac{y - b}{m}$",
       "r": "Divide both sides by $m$."
      },
      {
       "k": "With $m = 2$, $b = 1$ and $x = 3$ we get $y = 7$, and $\\dfrac{7 - 1}{2} = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $P = 2l + 2w$ for $l$ and writes $l = P - 2w$. What is missing?\n\n[[geo auto | poly 0,0 8,0 8,5 0,5 | side 8,0 0,0 l | side 8,5 8,0 w]]",
     "opts": [
      {
       "t": "Nothing is missing",
       "fb": "$l$ still has a coefficient of $2$ before this step.",
       "ok": false,
       "y": "Stopped one step early."
      },
      {
       "t": "Divide only $P$ by $2$",
       "fb": "Both terms must be divided by $2$.",
       "ok": false,
       "y": "Divided just one of the two terms on the right."
      },
      {
       "t": "Add $2w$ instead of subtracting",
       "fb": "$2w$ is added to $2l$, so subtract it.",
       "ok": false,
       "y": "Added a term that should be removed by subtraction."
      },
      {
       "t": "Divide the whole right side by $2$",
       "fb": "$2l = P - 2w$, so $l = \\dfrac{P - 2w}{2}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Solve for $l$ yourself and set your result beside the student's."
      },
      {
       "w": "$P - 2w = 2l$",
       "r": "Subtract $2w$ from both sides."
      },
      {
       "w": "$l = \\dfrac{P - 2w}{2}$",
       "r": "Divide every term by $2$."
      },
      {
       "k": "A $5$ by $3$ rectangle has $P = 16$, and $\\dfrac{16 - 6}{2} = 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p4-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which formula is $d = rt$ solved for $t$?",
     "opts": [
      {
       "t": "$t = \\dfrac{r}{d}$",
       "fb": "The fraction is upside down.",
       "ok": false,
       "y": "Divided the letters the wrong way round."
      },
      {
       "t": "$t = dr$",
       "fb": "This multiplies instead of dividing.",
       "ok": false,
       "y": "Multiplied by $r$ instead of dividing."
      },
      {
       "t": "$t = \\dfrac{d}{r}$",
       "fb": "Divide both sides by $r$.",
       "ok": true
      },
      {
       "t": "$t = d - r$",
       "fb": "$r$ multiplies $t$, so divide.",
       "ok": false,
       "y": "Subtracted a letter that is multiplying."
      }
     ],
     "sol": [
      {
       "p": "In $d = rt$ the letter $t$ is multiplied by $r$. Undo that."
      },
      {
       "w": "$\\dfrac{d}{r} = t$",
       "r": "Divide both sides by $r$."
      },
      {
       "k": "A trip of $120$ km at $60$ km per hour takes $\\dfrac{120}{60} = 2$ hours."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve for one letter",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Solve $A = lw$ for $w$.",
       "sol": [
        {
         "p": "The letter wanted is multiplied by $l$, so divide by $l$."
        },
        {
         "w": "$w = \\dfrac{A}{l}$",
         "r": "Divide both sides by $l$.",
         "m": "A1"
        },
        {
         "k": "Multiplying the result by $l$ gives back $A$."
        }
       ],
       "ans": "$w = \\dfrac{A}{l}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $3x + y = 10$ for $y$, then find $y$ when $x = -2$.",
       "sol": [
        {
         "p": "First get $y$ on its own. Then the value of $x$ can go straight in."
        },
        {
         "w": "$y = 10 - 3x$",
         "r": "Subtract $3x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$y = 10 - 3(-2) = 16$",
         "r": "Substitute $x = -2$.",
         "m": "A1"
        },
        {
         "k": "In the original, $3(-2) + 16 = 10$."
        }
       ],
       "ans": "$y = 10 - 3x$; $y = 16$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f1-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Use a formula backwards",
     "stem": "The area of a trapezoid is $A = \\dfrac{h(a + b)}{2}$.\n\n[[geo auto 240 150 | poly 0,0 8,0 6.2,5 1.2,5 | dash 1.2,5 1.2,0 | rt 1.2,0 8,0 1.2,5 | side 1.2,5 6.2,5 a | side 8,0 0,0 b | side 1.2,5 1.2,0 h]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve the formula for $h$.",
       "sol": [
        {
         "p": "$h$ sits inside a product that is divided by $2$. Undo the division, then the multiplication."
        },
        {
         "w": "$2A = h(a + b)$",
         "r": "Multiply both sides by $2$.",
         "m": "M1",
         "rules": [
          [
           "Area of a trapezoid",
           "$A = \\dfrac{h(a + b)}{2}$",
           "the formula being rearranged"
          ]
         ],
         "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
        },
        {
         "w": "$h = \\dfrac{2A}{a + b}$",
         "r": "Divide both sides by $a + b$.",
         "m": "A1"
        },
        {
         "k": "Put this $h$ back and $\\dfrac{h(a + b)}{2}$ simplifies to $A$."
        }
       ],
       "ans": "$h = \\dfrac{2A}{a + b}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A trapezoid has area $54$ cm², with parallel sides $8$ cm and $10$ cm. Find its height.",
       "sol": [
        {
         "p": "Use the rearranged result from (a), since the height is the unknown this time."
        },
        {
         "f": "[[geo auto 240 150 | poly 0,0 10,0 8.8,6 0.8,6 | dash 0.8,6 0.8,0 | rt 0.8,0 10,0 0.8,6 | side 0.8,6 8.8,6 8 cm | side 10,0 0,0 10 cm | side 0.8,6 0.8,0 h | name 6.2,3 54 cm²]]",
         "c": ""
        },
        {
         "w": "$h = \\dfrac{2(54)}{8 + 10}$",
         "r": "Substitute $A = 54$, $a = 8$ and $b = 10$.",
         "m": "M1",
         "rules": [
          [
           "Area of a trapezoid",
           "$A = \\dfrac{h(a + b)}{2}$",
           "solved for $h$"
          ]
         ],
         "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
        },
        {
         "w": "$h = \\dfrac{108}{18} = 6$ cm",
         "r": "Carry out the division.",
         "m": "A1"
        },
        {
         "k": "The average of $8$ and $10$ is $9$, and $9 \\times 6 = 54$ cm²."
        }
       ],
       "ans": "$h = 6$ cm"
      }
     ],
     "marks": 4
    },
    {
     "id": "f1-p4-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Solve $\\dfrac{y - b}{m} = x$ for $y$.",
     "opts": [
      {
       "t": "$y = m(x + b)$",
       "fb": "$b$ is added after multiplying.",
       "ok": false,
       "y": "Multiplied $b$ by $m$ as well."
      },
      {
       "t": "$y = mx - b$",
       "fb": "$b$ must be added to undo the subtraction.",
       "ok": false,
       "y": "Subtracted $b$ where it should be added."
      },
      {
       "t": "$y = mx + b$",
       "fb": "Multiply by $m$, then add $b$.",
       "ok": true
      },
      {
       "t": "$y = \\dfrac{x}{m} + b$",
       "fb": "Multiply both sides by $m$, do not divide.",
       "ok": false,
       "y": "Divided by $m$ where the step needs a multiplication."
      }
     ],
     "sol": [
      {
       "p": "Undo what is done to $y$ in reverse order: first the division, then the subtraction."
      },
      {
       "w": "$y - b = mx$",
       "r": "Multiply both sides by $m$."
      },
      {
       "w": "$y = mx + b$",
       "r": "Add $b$ to both sides.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "the form the result takes"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "With $m = 2$, $b = 1$ and $x = 3$, both forms give $y = 7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A letter that appears twice",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $A = P + Prt$ for $P$.",
       "sol": [
        {
         "p": "$P$ appears twice. Gather it into one place before dividing."
        },
        {
         "w": "$A = P(1 + rt)$",
         "r": "Take $P$ out of both terms.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $P$ as the common factor"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$P = \\dfrac{A}{1 + rt}$",
         "r": "Divide both sides by $1 + rt$.",
         "m": "M1"
        },
        {
         "w": "Valid when $1 + rt \\ne 0$",
         "r": "The divisor cannot be zero.",
         "m": "R1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           "the denominator here is $1 + rt$"
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "k": "With $P = 100$, $r = 0.1$ and $t = 2$, $A = 120$ and $\\tfrac{120}{1.2} = 100$."
        }
       ],
       "ans": "$P = \\dfrac{A}{1 + rt}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $P$ when $A = 1150$, $r = 0.05$ and $t = 3$.",
       "sol": [
        {
         "p": "The formula from (a) already has $P$ alone, so substitute."
        },
        {
         "w": "$P = \\dfrac{1150}{1 + 0.15}$",
         "r": "Substitute the values.",
         "m": "M1"
        },
        {
         "w": "$P = 1000$",
         "r": "Work out the division.",
         "m": "A1"
        },
        {
         "k": "Three years of $5\\%$ on $1000$ is $150$, giving $1150$."
        }
       ],
       "ans": "$1000$"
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
   "title": "Absolute value equations",
   "skills": "Solving absolute value equations",
   "topic": "Solving equations",
   "uses": [
    3
   ],
   "goal": "Use distance from zero to solve equations with $|x|$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f1-p5-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does $|x| = 6$ say?",
     "opts": [
      {
       "t": "$x$ is $6$ units from $0$",
       "fb": "So $x = 6$ or $x = -6$.",
       "ok": true
      },
      {
       "t": "$x$ is $-6$ only",
       "fb": "$6$ is also a solution.",
       "ok": false,
       "y": "Kept only the negative side of zero."
      },
      {
       "t": "$x$ is greater than $6$",
       "fb": "This is an inequality, not this equation.",
       "ok": false,
       "y": "Read an equals sign as an inequality."
      },
      {
       "t": "$x$ is $6$",
       "fb": "$x = -6$ works too.",
       "ok": false,
       "y": "Kept only the positive side of zero."
      }
     ],
     "sol": [
      {
       "p": "Read the bars as a distance, then find every point at that distance."
      },
      {
       "f": "[[nl -8 8 2 | {-6} U {6}]]",
       "c": "Both −6 and 6 are 6 units from 0."
      },
      {
       "w": "$|x|$ is the distance from $0$",
       "r": "Use the meaning of absolute value.",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 0$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "On the picture, each marked point is $6$ steps from $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many solutions does $|x - 3| = -2$ have?",
     "opts": [
      {
       "t": "One",
       "fb": "No value makes a distance negative.",
       "ok": false,
       "y": "A value that makes the inside zero gives $0$, not $-2$."
      },
      {
       "t": "Infinitely many",
       "fb": "There are none.",
       "ok": false,
       "y": "No value at all gives a negative distance."
      },
      {
       "t": "Two",
       "fb": "There is no negative distance.",
       "ok": false,
       "y": "Two solutions need a positive number on the right."
      },
      {
       "t": "None",
       "fb": "An absolute value is never negative.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Look at the right side before solving: can a distance be negative?"
      },
      {
       "f": "[[plot -2 8 -4 5 | grid | abs 1,3,0 | dash 0,-2]]",
       "c": "The graph of y = |x − 3| never goes below the x-axis, so it never reaches y = −2."
      },
      {
       "w": "$|x - 3| \\ge 0$ for all $x$",
       "r": "A distance cannot be negative.",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 3$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "The smallest value of $|x - 3|$ is $0$, at $x = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $|x + 1| = 7$ and writes $x = 6$ only. What is missing?",
     "opts": [
      {
       "t": "The solution $x = 7$",
       "fb": "$|7 + 1| = 8$.",
       "ok": false,
       "y": "Read the right side as the solution without solving."
      },
      {
       "t": "The case $x + 1 = -7$, so $x = -8$",
       "fb": "Both $7$ and $-7$ have absolute value $7$.",
       "ok": true
      },
      {
       "t": "The case $x - 1 = 7$",
       "fb": "The expression inside stays $x + 1$.",
       "ok": false,
       "y": "Changed the sign inside the bars, where only the right side splits."
      },
      {
       "t": "Nothing",
       "fb": "There are two solutions.",
       "ok": false,
       "y": "Missed that $-7$ also has an absolute value of $7$."
      }
     ],
     "sol": [
      {
       "p": "The inside of the bars can equal $7$ or $-7$, so there are two equations."
      },
      {
       "f": "[[nl -10 8 2 | {-8} U {6}]]",
       "c": "Both numbers are 7 units from −1."
      },
      {
       "w": "$x + 1 = 7$ or $x + 1 = -7$",
       "r": "Write both cases.",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = x + 1$, $k = 7$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$x = 6$ or $x = -8$",
       "r": "Subtract $1$ in each case."
      },
      {
       "k": "The insides are $7$ and $-7$, which are both $7$ from zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two cases",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$|x - 5| = 9$",
       "sol": [
        {
         "p": "The bars already stand alone, so split into two cases."
        },
        {
         "w": "$x - 5 = 9$ or $x - 5 = -9$",
         "r": "Write the two cases.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = x - 5$, $k = 9$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$x = 14$ or $x = -4$",
         "r": "Add $5$ in each case.",
         "m": "A1"
        },
        {
         "f": "[[nl -6 16 2 | {-4} U {14}]]",
         "c": "Both numbers are 9 units from 5."
        },
        {
         "k": "The midpoint of $-4$ and $14$ is $5$."
        }
       ],
       "ans": "$x = 14$ or $x = -4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$|2x| = 10$",
       "sol": [
        {
         "p": "Split first, then undo the doubling in each case."
        },
        {
         "w": "$2x = 10$ or $2x = -10$",
         "r": "Write the two cases.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = 2x$, $k = 10$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$x = 5$ or $x = -5$",
         "r": "Divide by $2$.",
         "m": "A1"
        },
        {
         "f": "[[nl -6 6 1 | {-5} U {5}]]",
         "c": ""
        },
        {
         "k": "Both $|2 \\times 5|$ and $|2 \\times (-5)|$ are $10$."
        }
       ],
       "ans": "$x = \\pm5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f1-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Isolate first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $3|x + 4| - 5 = 16$.",
       "sol": [
        {
         "p": "Get the absolute value alone before splitting into cases."
        },
        {
         "w": "$3|x + 4| = 21$, so $|x + 4| = 7$",
         "r": "Add $5$, then divide by $3$.",
         "m": "M1"
        },
        {
         "w": "$x + 4 = 7$ or $x + 4 = -7$",
         "r": "Write the two cases.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = x + 4$, $k = 7$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$x = 3$ or $x = -11$",
         "r": "Subtract $4$ in each case.",
         "m": "A1"
        },
        {
         "f": "[[nl -14 6 2 | {-11} U {3}]]",
         "c": "Both numbers are 7 units from −4."
        },
        {
         "k": "At both answers the left side is $3 \\times 7 - 5 = 16$."
        }
       ],
       "ans": "$x = 3$ or $x = -11$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $|x - 2| + 8 = 3$.",
       "sol": [
        {
         "p": "Isolate the bars and look at the sign of what is left."
        },
        {
         "w": "$|x - 2| = -5$",
         "r": "Subtract $8$.",
         "m": "M1"
        },
        {
         "w": "No solution",
         "r": "An absolute value cannot be negative.",
         "m": "R1"
        },
        {
         "k": "The left side of the first equation is never below $8$, so it cannot be $3$."
        }
       ],
       "ans": "No solution"
      }
     ],
     "marks": 5
    },
    {
     "id": "f1-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Absolute value on both sides",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $|2x - 1| = |x + 4|$.",
       "sol": [
        {
         "p": "Two sizes are equal when the insides are equal or opposite."
        },
        {
         "w": "$2x - 1 = x + 4$ or $2x - 1 = -(x + 4)$",
         "r": "Write both possibilities.",
         "m": "M1",
         "y": "Numbers with the same distance from zero are either the same number or opposites."
        },
        {
         "w": "$x = 5$",
         "r": "Solve the first case.",
         "m": "A1"
        },
        {
         "w": "$2x - 1 = -x - 4$",
         "r": "Remove the bracket in the second case.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "the minus sign multiplies $x$ and $4$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x = -1$",
         "r": "Add $x$ and $1$, then divide by $3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 8 -1 11 | grid | fn abs(2x-1) | fd abs(x+4) | pt 5,9 se (5, 9) | pt -1,3 w (−1, 3)]]",
         "c": "The two graphs cross at x = −1 and x = 5."
        },
        {
         "k": "At $x = -1$ both sides are $3$, and at $x = 5$ both are $9$."
        }
       ],
       "ans": "$x = 5$ or $x = -1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write an absolute value equation whose solutions are $x = 2$ and $x = 10$.",
       "sol": [
        {
         "p": "Work backwards: find the middle of the two solutions and how far each one is from it."
        },
        {
         "w": "Midpoint $6$, distance $4$",
         "r": "The solutions are equally far from the middle.",
         "m": "M1",
         "rules": [
          [
           "Midpoint on a number line",
           "$\\text{midpoint} = \\dfrac{p + q}{2}$",
           "$p = 2$, $q = 10$"
          ]
         ],
         "y": "The point halfway between two numbers is their average."
        },
        {
         "w": "$|x - 6| = 4$",
         "r": "Write the distance from $6$.",
         "m": "A1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "$c = 6$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "f": "[[nl 0 12 1 | {2} U {10}]]",
         "c": "The middle is 6, and each solution is 4 units from it."
        },
        {
         "k": "Both $|2 - 6|$ and $|10 - 6|$ are $4$."
        }
       ],
       "ans": "$|x - 6| = 4$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Units and accuracy",
   "skills": "Converting units and judging accuracy",
   "topic": "Solving equations",
   "uses": [
    1
   ],
   "goal": "Change units with conversion factors, and give answers only as accurate as the measurements allow.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f1-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which factor changes a length in inches into feet?",
     "opts": [
      {
       "t": "$\\dfrac{12 \\text{ in}}{1 \\text{ ft}}$",
       "fb": "Inches would not cancel.",
       "ok": false,
       "y": "Put the old unit on top, so it could not cancel."
      },
      {
       "t": "$\\dfrac{12 \\text{ ft}}{1 \\text{ in}}$",
       "fb": "$12$ feet is far longer than $1$ inch.",
       "ok": false,
       "y": "Swapped which unit is the larger."
      },
      {
       "t": "$\\dfrac{1 \\text{ in}}{12 \\text{ ft}}$",
       "fb": "This is not equal to $1$.",
       "ok": false,
       "y": "Attached the $12$ to the wrong unit."
      },
      {
       "t": "$\\dfrac{1 \\text{ ft}}{12 \\text{ in}}$",
       "fb": "Inches cancel and feet remain.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The unit you want to remove must sit on the bottom."
      },
      {
       "w": "$x \\text{ in} \\times \\dfrac{1 \\text{ ft}}{12 \\text{ in}} = \\dfrac{x}{12} \\text{ ft}$",
       "r": "Multiply and cancel the inches.",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$12$ in $= 1$ ft"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "k": "$24$ inches becomes $2$ feet."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p6-m2",
     "type": "mcq",
     "kind": "Most accurate",
     "stem": "A parcel weighs exactly $2$ kg. Which reading is the most accurate?",
     "opts": [
      {
       "t": "$1.996$ kg",
       "fb": "It is only $0.004$ kg away.",
       "ok": true
      },
      {
       "t": "$2.01$ kg",
       "fb": "It is $0.01$ kg away.",
       "ok": false,
       "y": "Preferred a reading above the true value without comparing the gaps."
      },
      {
       "t": "$1.9$ kg",
       "fb": "It is $0.1$ kg away.",
       "ok": false,
       "y": "Judged by how short the number is."
      },
      {
       "t": "$2.1$ kg",
       "fb": "It is $0.1$ kg away.",
       "ok": false,
       "y": "Looked only at the whole number part."
      }
     ],
     "sol": [
      {
       "p": "Accuracy is about how close a reading is to the true value."
      },
      {
       "w": "$|1.996 - 2| = 0.004$",
       "r": "Find the gap for each reading and pick the smallest.",
       "rules": [
        [
         "Measurement error",
         "error $= |\\text{measured} - \\text{true}|$",
         "measured $1.996$, true $2$"
        ]
       ],
       "y": "The smaller the gap from the true value, the more accurate the measurement is."
      },
      {
       "k": "The other gaps, $0.01$, $0.1$ and $0.1$, are all larger."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p6-m3",
     "type": "mcq",
     "kind": "Area units",
     "stem": "How many square feet are in $3$ square yards? One yard is $3$ feet.",
     "hint": "sketch",
     "opts": [
      {
       "t": "$27$",
       "fb": "Each square yard is $3 \\times 3 = 9$ square feet.",
       "ok": true
      },
      {
       "t": "$1$",
       "fb": "Feet are smaller, so there are more of them.",
       "ok": false,
       "y": "Divided by $3$."
      },
      {
       "t": "$9$",
       "fb": "That is one square yard.",
       "ok": false,
       "y": "Converted a single square yard and forgot there are three."
      },
      {
       "t": "$36$",
       "fb": "A square yard is $3$ ft by $3$ ft.",
       "ok": false,
       "y": "Used $12$ for each square yard."
      }
     ],
     "sol": [
      {
       "p": "A square unit converts twice, once for each direction."
      },
      {
       "f": "[[geo auto 130 130 | poly 0,0 3,0 3,3 0,3 | seg 1,0 1,3 | seg 2,0 2,3 | seg 0,1 3,1 | seg 0,2 3,2 | side 3,0 0,0 3 ft | side 3,3 3,0 3 ft]]",
       "c": "One square yard is 3 ft by 3 ft, so it holds 9 square feet."
      },
      {
       "w": "$1 \\text{ yd}^2 = 3^2 = 9 \\text{ ft}^2$",
       "r": "Square the length factor.",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$1$ yd $= 3$ ft, used twice"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "w": "$3 \\times 9 = 27$",
       "r": "Multiply by the number of square yards."
      },
      {
       "k": "The picture of one square yard holds $9$ small squares."
      }
     ],
     "marks": 1
    },
    {
     "id": "f1-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Change the unit",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Convert $56$ pints to gallons. There are $8$ pints in a gallon.",
       "sol": [
        {
         "p": "Use a factor that puts pints on the bottom so they cancel."
        },
        {
         "w": "$56 \\text{ pt} \\times \\dfrac{1 \\text{ gal}}{8 \\text{ pt}}$",
         "r": "Multiply by the conversion factor.",
         "m": "M1",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$8$ pt $= 1$ gal"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "w": "$7$ gallons",
         "r": "Divide $56$ by $8$.",
         "m": "A1"
        },
        {
         "k": "$7 \\times 8 = 56$ pints."
        }
       ],
       "ans": "$7$ gallons"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Convert $90$ km/h to meters per second.",
       "sol": [
        {
         "p": "Two units change: kilometers to meters, and hours to seconds."
        },
        {
         "w": "$90 \\times \\dfrac{1000}{3600}$",
         "r": "Multiply by $1000$ m per km and divide by $3600$ s per hour.",
         "m": "M1",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$1$ km $= 1000$ m, $1$ h $= 3600$ s"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "w": "$25$ m/s",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "$25$ m every second is $90\\,000$ m in $3600$ s."
        }
       ],
       "ans": "$25$ m/s"
      }
     ],
     "marks": 4
    },
    {
     "id": "f1-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Which is faster",
     "stem": "A cheetah runs at $30$ m/s. A car drives at $100$ km/h.",
     "hint": "units",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Which is faster?",
       "sol": [
        {
         "p": "Two speeds can only be compared in the same unit."
        },
        {
         "w": "$30 \\times 3600 = 108\\,000$ m in an hour",
         "r": "Find the distance the cheetah covers in one hour.",
         "m": "M1",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$1$ h $= 3600$ s"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "w": "$108$ km/h",
         "r": "Change meters to kilometers.",
         "m": "M1",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$1$ km $= 1000$ m"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "w": "The cheetah, since $108 > 100$",
         "r": "Compare the two speeds.",
         "m": "A1"
        },
        {
         "k": "The car in m/s is about $27.8$, which is less than $30$."
        }
       ],
       "ans": "The cheetah"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "At $30$ m/s, how many kilometers are covered in $5$ minutes?",
       "sol": [
        {
         "p": "The speed is per second, so change the time to seconds first."
        },
        {
         "w": "$30 \\times 300 = 9000$ m",
         "r": "Multiply the speed by $5 \\times 60 = 300$ seconds.",
         "m": "M1",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$1$ min $= 60$ s"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "w": "$9$ km",
         "r": "Change meters to kilometers.",
         "m": "A1"
        },
        {
         "k": "At $108$ km/h, one twelfth of an hour gives $9$ km."
        }
       ],
       "ans": "$9$ km"
      }
     ],
     "marks": 5
    },
    {
     "id": "f1-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A sensible volume",
     "stem": "A box measures $7.3$ cm by $2.8$ cm by $4.1$ cm. Each length is given to two significant figures.\n\n[[solid box 7.3 4.1 2.8 | w 7.3 cm | d 4.1 cm | h 2.8 cm]]",
     "hint": "units",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find its volume to a sensible accuracy, and say why.",
       "sol": [
        {
         "p": "Multiply first, then round to match the measurements."
        },
        {
         "w": "$7.3 \\times 2.8 \\times 4.1 = 83.804$",
         "r": "Multiply the three lengths.",
         "m": "M1",
         "rules": [
          [
           "Box volume",
           "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
           "$7.3$, $2.8$ and $4.1$"
          ]
         ],
         "y": "One layer of unit cubes covers the base, and the height counts the layers."
        },
        {
         "w": "$84$ cm³",
         "r": "Round to two significant figures.",
         "m": "A1",
         "rules": [
          [
           "Sensible accuracy",
           "give a product to the fewest significant figures among its measurements",
           "each length has $2$ significant figures"
          ]
         ],
         "y": "A measurement is only known to its last figure, so extra figures in the answer are not real."
        },
        {
         "w": "The lengths are only known to two figures, so more figures would not be real",
         "r": "Give the reason.",
         "m": "R1"
        },
        {
         "k": "$7 \\times 3 \\times 4 = 84$, a close estimate."
        }
       ],
       "ans": "$84$ cm³"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $84$ cm³ in cubic millimeters. There are $10$ mm in $1$ cm.",
       "sol": [
        {
         "p": "A cubic unit converts three times, once for each direction."
        },
        {
         "w": "$84 \\times 10^3$",
         "r": "Multiply by $10$ for each of the three directions.",
         "m": "M1",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$1$ cm $= 10$ mm, used three times"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "w": "$84\\,000$ mm³",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Millimeter cubes are tiny, so there should be far more than $84$ of them."
        }
       ],
       "ans": "$84\\,000$ mm³"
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
   "id": "f1-a-s-m1",
   "type": "mcq",
   "kind": "Solve",
   "stem": "The solution of $\\dfrac{x}{4} + 7 = 3$ is",
   "opts": [
    {
     "t": "$x = \\dfrac52$",
     "fb": "Both operations have been undone the wrong way.",
     "ok": false,
     "y": "Reversed both operations in the wrong way."
    },
    {
     "t": "$x = -1$",
     "fb": "After subtracting $7$, multiply by $4$, do not divide.",
     "ok": false,
     "y": "Used division where multiplication was needed."
    },
    {
     "t": "$x = -16$",
     "fb": "$\\dfrac{-16}{4} + 7 = 3$.",
     "ok": true
    },
    {
     "t": "$x = 40$",
     "fb": "$7$ has to be subtracted from both sides, not added.",
     "ok": false,
     "y": "Added the $7$ to the other side without changing its sign."
    }
   ],
   "sol": [
    {
     "p": "Undo the operations in reverse order: the $7$ first, then the division."
    },
    {
     "w": "$\\dfrac{x}{4} = 3 - 7 = -4$",
     "r": "Subtract $7$ from both sides."
    },
    {
     "w": "$x = -4 \\times 4 = -16$",
     "r": "Multiply both sides by $4$."
    },
    {
     "k": "A quarter of $-16$ is $-4$, and $-4 + 7 = 3$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f1-a-s-m2",
   "type": "mcq",
   "kind": "Solve",
   "stem": "What is the solution of $4(2x - 3) - 3x = 18$?",
   "opts": [
    {
     "t": "$x = \\dfrac{6}{5}$",
     "fb": "Add $12$ to both sides, do not subtract it.",
     "ok": false,
     "y": "Moved the constant across with the wrong sign."
    },
    {
     "t": "$x = 6$",
     "fb": "$4(9) - 18 = 18$.",
     "ok": true
    },
    {
     "t": "$x = \\dfrac{21}{5}$",
     "fb": "The $4$ must multiply the $3$ as well as the $2x$.",
     "ok": false,
     "y": "Only the first term in the bracket was multiplied."
    },
    {
     "t": "$x = \\dfrac{30}{11}$",
     "fb": "The $3x$ is subtracted from $8x$, not added.",
     "ok": false,
     "y": "Added the $x$ terms when one is subtracted."
    }
   ],
   "sol": [
    {
     "p": "Remove the bracket, combine like terms, then undo what is left."
    },
    {
     "w": "$8x - 12 - 3x = 18$",
     "r": "Multiply each term in the bracket by $4$.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$a = 4$, $b = 2x$, $c = 3$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "w": "$5x = 30$, so $x = 6$",
     "r": "Collect the $x$ terms, add $12$, then divide by $5$."
    },
    {
     "k": "The bracket is then $9$, and $36 - 18 = 18$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f1-a-s-m3",
   "type": "mcq",
   "kind": "No solution",
   "stem": "Which equation has no solution?",
   "opts": [
    {
     "t": "$3x + 6 = 2x$",
     "fb": "Its solution is $x = -6$.",
     "ok": false,
     "y": "This also has a single solution, a negative one."
    },
    {
     "t": "$3x + 2 = x + 2$",
     "fb": "Its solution is $x = 0$.",
     "ok": false,
     "y": "This has a single solution, zero."
    },
    {
     "t": "$3(x + 2) = 3x + 2$",
     "fb": "It gives $6 = 2$, which is never true.",
     "ok": true
    },
    {
     "t": "$3(x + 2) = 3x + 6$",
     "fb": "Every value of $x$ makes it true.",
     "ok": false,
     "y": "This is true for every value of $x$."
    }
   ],
   "sol": [
    {
     "p": "An equation has no solution when the $x$ terms cancel and leave something false."
    },
    {
     "w": "$3x + 6 = 3x + 2$",
     "r": "Multiply out the bracket.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$a = 3$, $b = x$, $c = 2$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "w": "$6 = 2$",
     "r": "Subtract $3x$ from both sides. The statement is false."
    },
    {
     "k": "Whatever $x$ is, the left side stays $4$ more than the right."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f1-a-s-m4",
   "type": "mcq",
   "kind": "Rearrange",
   "stem": "Which is $2x + 5y = 20$ solved for $y$?",
   "opts": [
    {
     "t": "$y = 4 - 2x$",
     "fb": "The $2x$ must be divided by $5$ too.",
     "ok": false,
     "y": "Divided only the constant by $5$."
    },
    {
     "t": "$y = 20 - \\dfrac25 x$",
     "fb": "The $20$ must be divided by $5$ too.",
     "ok": false,
     "y": "Divided only the $x$ term by $5$."
    },
    {
     "t": "$y = \\dfrac25 x - 4$",
     "fb": "Both signs have been changed.",
     "ok": false,
     "y": "Moved the terms across with the wrong signs."
    },
    {
     "t": "$y = 4 - \\dfrac25 x$",
     "fb": "Subtract $2x$, then divide every term by $5$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Get the $y$ term alone first, then divide the whole other side by its coefficient."
    },
    {
     "w": "$5y = 20 - 2x$",
     "r": "Subtract $2x$ from both sides."
    },
    {
     "w": "$y = 4 - \\dfrac25 x$",
     "r": "Divide every term by $5$."
    },
    {
     "k": "The point $(5, 2)$ satisfies both forms."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f1-a-s-m5",
   "type": "mcq",
   "kind": "Read the solutions",
   "stem": "The solutions of an equation are shown on the number line. The equation is\n\n[[nl -4 10 1 | [-1,-1] U [7,7] ]]",
   "opts": [
    {
     "t": "$|x - 4| = 3$",
     "fb": "Its solutions are $1$ and $7$.",
     "ok": false,
     "y": "Swapped the center and the distance."
    },
    {
     "t": "$|x - 3| = 4$",
     "fb": "Both points are $4$ units from $3$.",
     "ok": true
    },
    {
     "t": "$|x| = 7$",
     "fb": "Its solutions are $-7$ and $7$.",
     "ok": false,
     "y": "Used the larger point as the distance from $0$."
    },
    {
     "t": "$|x + 3| = 4$",
     "fb": "Its solutions are $1$ and $-7$.",
     "ok": false,
     "y": "Got the sign of the center wrong."
    }
   ],
   "sol": [
    {
     "p": "An equation $|x - c| = k$ has a center and a distance. Read both from the picture."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −4 | seg 0.857,-0.15 0.857,0.15 | name 0.857,-0.65 −3 | seg 1.714,-0.15 1.714,0.15 | name 1.714,-0.65 −2 | seg 2.571,-0.15 2.571,0.15 | name 2.571,-0.65 −1 | seg 3.429,-0.15 3.429,0.15 | name 3.429,-0.65 0 | seg 4.286,-0.15 4.286,0.15 | name 4.286,-0.65 1 | seg 5.143,-0.15 5.143,0.15 | name 5.143,-0.65 2 | seg 6,-0.15 6,0.15 | name 6,-0.65 3 | seg 6.857,-0.15 6.857,0.15 | name 6.857,-0.65 4 | seg 7.714,-0.15 7.714,0.15 | name 7.714,-0.65 5 | seg 8.571,-0.15 8.571,0.15 | name 8.571,-0.65 6 | seg 9.429,-0.15 9.429,0.15 | name 9.429,-0.65 7 | seg 10.286,-0.15 10.286,0.15 | name 10.286,-0.65 8 | seg 11.143,-0.15 11.143,0.15 | name 11.143,-0.65 9 | seg 12,-0.15 12,0.15 | name 12,-0.65 10 | arr 6,0.75 9.429,0.75 | name 7.714,1.25 4 | dot 6,0 | dot 9.429,0 | dot 2.571,0 | arr 6,0.75 2.571,0.75 | name 4.286,1.25 4]]",
     "c": "The middle of the two solutions is $4$ from each of them."
    },
    {
     "w": "$\\dfrac{-1 + 7}{2} = 3$",
     "r": "Find the center, halfway between the two marked points.",
     "rules": [
      [
       "Midpoint on a number line",
       "$\\text{midpoint} = \\dfrac{p + q}{2}$",
       "$p = -1$, $q = 7$"
      ]
     ],
     "y": "The point halfway between two numbers is their average."
    },
    {
     "w": "$|x - 3| = 4$",
     "r": "Each point is $7 - 3 = 4$ from the center, so write that distance.",
     "rules": [
      [
       "Distance on a number line",
       "$|x - c|$ is the distance from $x$ to $c$",
       "$c = 3$"
      ]
     ],
     "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
    },
    {
     "k": "The left point also works: $|-1 - 3| = 4$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f1-a-s-m6",
   "type": "mcq",
   "kind": "Longest length",
   "stem": "Which length is the longest?",
   "opts": [
    {
     "t": "$1.5$ km",
     "fb": "That is $1500$ m.",
     "ok": true
    },
    {
     "t": "$90\\,000$ cm",
     "fb": "That is $900$ m.",
     "ok": false,
     "y": "Took the biggest number to be the biggest length."
    },
    {
     "t": "$1400$ m",
     "fb": "Compare with $1.5$ km in meters.",
     "ok": false,
     "y": "Compared the numbers without changing units."
    },
    {
     "t": "$1\\,200\\,000$ mm",
     "fb": "That is $1200$ m.",
     "ok": false,
     "y": "Took the biggest number to be the biggest length."
    }
   ],
   "sol": [
    {
     "p": "Write all four lengths in meters before comparing."
    },
    {
     "w": "$1.5 \\text{ km} = 1500$ m",
     "r": "Convert each length to meters.",
     "rules": [
      [
       "Conversion factor",
       "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
       "$1$ km $= 1000$ m"
      ]
     ],
     "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
    },
    {
     "k": "The others are $1400$ m, $900$ m and $1200$ m, all shorter."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f1-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A fraction coefficient",
   "stem": "",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $\\dfrac34 x - \\dfrac52 = 2$.",
     "sol": [
      {
       "p": "Clear the fractions, or move the constant first and then multiply by a reciprocal."
      },
      {
       "h": "Method 1: Clear the fractions"
      },
      {
       "w": "$3x - 10 = 8$",
       "r": "Multiply every term by $4$.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$4$ multiplies all three terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x = 6$",
       "r": "Add $10$, then divide by $3$.",
       "m": "A1"
      },
      {
       "h": "Method 2: Work with fractions"
      },
      {
       "w": "$\\dfrac34 x = \\dfrac92$",
       "r": "Add $\\dfrac52$ to both sides.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac92 \\times \\dfrac43 = 6$",
       "r": "Multiply both sides by $\\dfrac43$.",
       "m": "A1"
      },
      {
       "k": "Three quarters of $6$ is $4.5$, and $4.5 - 2.5 = 2$."
      }
     ],
     "ans": "$x = 6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A tank holds $90$ liters and is leaking $2.5$ liters each hour. After how many hours are $62.5$ liters left?",
     "sol": [
      {
       "p": "The tank starts full and loses the same amount each hour."
      },
      {
       "f": "[[geo auto 290 100 | part 0,0 2.8,0 2.8,1.2 0,1.2 | name 1.4,0.6 2.5h | poly 2.8,0 9,0 9,1.2 2.8,1.2 | name 5.9,0.6 62.5 | dim 0,1.2 9,1.2 90 liters | seg 4.5,2.288 4.5,2.288]]",
       "c": "The water that leaked and the water left make $90$ liters."
      },
      {
       "w": "$90 - 2.5h = 62.5$",
       "r": "Let $h$ be the hours, and subtract the water lost from $90$.",
       "m": "M1"
      },
      {
       "w": "$h = \\dfrac{27.5}{2.5} = 11$",
       "r": "Rearrange to $2.5h = 27.5$ and divide by $2.5$.",
       "m": "A1"
      },
      {
       "k": "In $11$ hours it loses $27.5$ liters, and $90 - 27.5 = 62.5$."
      }
     ],
     "ans": "$11$ hours"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f1-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Two fractions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $\\dfrac{2(x + 1)}{3} - \\dfrac{x}{4} = 4$.",
     "sol": [
      {
       "p": "One common denominator, $12$, clears both fractions in a single step."
      },
      {
       "w": "$8(x + 1) - 3x = 48$",
       "r": "Multiply every term by $12$, the lowest common denominator.",
       "m": "M1"
      },
      {
       "w": "$8x + 8 - 3x = 48$, so $5x = 40$",
       "r": "Multiply out the bracket and collect like terms.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$8$ multiplies $x$ and $1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x = 8$",
       "r": "Divide both sides by $5$.",
       "m": "A1"
      },
      {
       "k": "The two fractions are then $6$ and $2$, and their difference is $4$."
      }
     ],
     "ans": "$x = 8$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Show that your answer is correct.",
     "sol": [
      {
       "p": "Put the answer into the left side and see that it gives the right side."
      },
      {
       "w": "$\\dfrac{2(9)}{3} - \\dfrac84 = 6 - 2 = 4$",
       "r": "Substitute $x = 8$ into the left side.",
       "m": "R1"
      },
      {
       "k": "The right side of the equation is also $4$."
      }
     ],
     "ans": "Both sides equal $4$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f1-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Fractions on both sides",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $\\dfrac12 (6x - 4) = \\dfrac23 x + 5$.",
     "sol": [
      {
       "p": "Expand the left side, then clear the remaining fraction."
      },
      {
       "w": "$3x - 2 = \\dfrac23 x + 5$",
       "r": "Multiply out the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$\\dfrac12$ multiplies $6x$ and $-4$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$9x - 6 = 2x + 15$",
       "r": "Multiply every term by $3$.",
       "m": "M1"
      },
      {
       "w": "$x = 3$",
       "r": "Subtract $2x$, add $6$, then divide by $7$.",
       "m": "A1"
      },
      {
       "k": "Half of $14$ is $7$, matching the right side $2 + 5$."
      }
     ],
     "ans": "$x = 3$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "For which value of $a$ is $ax + 1 = \\dfrac13 (9x + 3)$ true for every $x$?",
     "sol": [
      {
       "p": "\"True for every $x$\" means the two sides simplify to the same expression."
      },
      {
       "w": "$\\dfrac13 (9x + 3) = 3x + 1$, so $a = 3$",
       "r": "Expand the right side and match the $x$ terms.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$\\dfrac13$ multiplies $9x$ and $3$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "With $a = 3$, both sides are $7$ when $x = 2$."
      }
     ],
     "ans": "$a = 3$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f1-a-s-f4",
   "type": "frq",
   "level": "Advanced",
   "title": "A letter on both sides",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $ax + 7 = bx - 2$ for $x$, where $a \\ne b$.",
     "sol": [
      {
       "p": "$x$ is on both sides. Collect it, then take it out as a factor."
      },
      {
       "w": "$ax - bx = -2 - 7$",
       "r": "Collect the terms with $x$ on one side.",
       "m": "M1"
      },
      {
       "w": "$x(a - b) = -9$",
       "r": "Take $x$ out as a common factor.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "read backwards, with $x$ as the common factor"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x = \\dfrac{-9}{a - b}$",
       "r": "Divide both sides by $a - b$, which is not zero since $a \\ne b$.",
       "m": "A1",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "the denominator here is $a - b$"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "n": "$x = \\dfrac{9}{b - a}$ is the same answer."
      },
      {
       "k": "With $a = 1$ and $b = 2$, both $x + 7$ and $2x - 2$ equal $16$ at $x = 9$."
      }
     ],
     "ans": "$x = \\dfrac{9}{b - a}$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find $x$ when $a = 2$ and $b = 5$.",
     "sol": [
      {
       "p": "The formula from (a) does the work, so substitute the two values."
      },
      {
       "w": "$x = \\dfrac{9}{5 - 2} = 3$",
       "r": "Substitute into the expression for $x$.",
       "m": "A1"
      },
      {
       "k": "With $x = 3$ the original equation reads $13 = 13$."
      }
     ],
     "ans": "$x = 3$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f1-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Limits",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $2|x - 1| + 3 = 15$.",
     "sol": [
      {
       "p": "Isolate the absolute value, then split it."
      },
      {
       "w": "$|x - 1| = 6$",
       "r": "Subtract $3$, then divide by $2$.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −7 | seg 0.75,-0.15 0.75,0.15 | name 0.75,-0.65 −6 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 −5 | seg 2.25,-0.15 2.25,0.15 | name 2.25,-0.65 −4 | seg 3,-0.15 3,0.15 | name 3,-0.65 −3 | seg 3.75,-0.15 3.75,0.15 | name 3.75,-0.65 −2 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 −1 | seg 5.25,-0.15 5.25,0.15 | name 5.25,-0.65 0 | seg 6,-0.15 6,0.15 | name 6,-0.65 1 | seg 6.75,-0.15 6.75,0.15 | name 6.75,-0.65 2 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 3 | seg 8.25,-0.15 8.25,0.15 | name 8.25,-0.65 4 | seg 9,-0.15 9,0.15 | name 9,-0.65 5 | seg 9.75,-0.15 9.75,0.15 | name 9.75,-0.65 6 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 7 | seg 11.25,-0.15 11.25,0.15 | name 11.25,-0.65 8 | seg 12,-0.15 12,0.15 | name 12,-0.65 9 | arr 6,0.75 10.5,0.75 | name 8.25,1.25 6 | dot 6,0 | dot 10.5,0 | dot 1.5,0 | arr 6,0.75 1.5,0.75 | name 3.75,1.25 6]]",
       "c": "$x$ is $6$ away from $1$, on either side."
      },
      {
       "w": "$x = 7$ or $x = -5$",
       "r": "Solve $x - 1 = 6$ and $x - 1 = -6$.",
       "m": "A1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = x - 1$, $k = 6$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "k": "Both answers are $6$ units from $1$, and $2 \\times 6 + 3 = 15$."
      }
     ],
     "ans": "$x = 7$ or $x = -5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A metal rod should be $40$ mm long. It can differ by up to $0.3$ mm. Write an absolute value equation for the two limits and solve it.",
     "sol": [
      {
       "p": "The limits are the lengths exactly $0.3$ mm away from $40$ mm."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 39.5 | seg 1.2,-0.15 1.2,0.15 | name 1.2,-0.65 39.6 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 39.7 | seg 3.6,-0.15 3.6,0.15 | name 3.6,-0.65 39.8 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 39.9 | seg 6,-0.15 6,0.15 | name 6,-0.65 40 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 40.1 | seg 8.4,-0.15 8.4,0.15 | name 8.4,-0.65 40.2 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 40.3 | seg 10.8,-0.15 10.8,0.15 | name 10.8,-0.65 40.4 | seg 12,-0.15 12,0.15 | name 12,-0.65 40.5 | arr 6,0.75 9.6,0.75 | name 7.8,1.25 0.3 | dot 6,0 | dot 9.6,0 | dot 2.4,0 | arr 6,0.75 2.4,0.75 | name 4.2,1.25 0.3]]",
       "c": "The two limits are the same distance from $40$ mm."
      },
      {
       "w": "$|x - 40| = 0.3$",
       "r": "Let $x$ be the length in mm, and write its distance from $40$.",
       "m": "M1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 40$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "w": "$39.7$ mm and $40.3$ mm",
       "r": "Solve $x - 40 = \\pm 0.3$.",
       "m": "A1"
      },
      {
       "k": "The middle of the two limits is $40$ mm."
      }
     ],
     "ans": "$39.7$ mm and $40.3$ mm"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f1-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Filling a tank",
   "stem": "A tap fills a tank at $12$ liters per minute. One cubic meter is $1000$ liters.",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write this rate in cubic meters per hour.",
     "sol": [
      {
       "p": "Change the time unit and the volume unit one at a time."
      },
      {
       "w": "$12 \\times 60 = 720$ L per hour",
       "r": "Find the liters in one hour.",
       "m": "M1",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$1$ h $= 60$ min"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "w": "$720 \\div 1000$",
       "r": "Change liters to cubic meters.",
       "m": "M1",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$1$ m³ $= 1000$ L"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "w": "$0.72$ m³ per hour",
       "r": "Divide $720$ by $1000$.",
       "m": "A1"
      },
      {
       "k": "$0.72$ m³ is $720$ L, which is $12$ L in each of $60$ minutes."
      }
     ],
     "ans": "$0.72$ m³ per hour"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The tank measures $1.2$ m by $0.80$ m by $0.65$ m, each to two significant figures. Give its volume to a sensible accuracy.",
     "sol": [
      {
       "p": "Multiply, then round to match the measurements."
      },
      {
       "w": "$1.2 \\times 0.80 \\times 0.65 = 0.624$",
       "r": "Multiply the three lengths.",
       "m": "M1",
       "rules": [
        [
         "Box volume",
         "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
         "$1.2$, $0.80$ and $0.65$"
        ]
       ],
       "y": "One layer of unit cubes covers the base, and the height counts the layers."
      },
      {
       "w": "$0.62$ m³",
       "r": "Round to two significant figures.",
       "m": "A1",
       "rules": [
        [
         "Sensible accuracy",
         "give a product to the fewest significant figures among its measurements",
         "each length has $2$ significant figures"
        ]
       ],
       "y": "A measurement is only known to its last figure, so extra figures in the answer are not real."
      },
      {
       "k": "The base is close to $1$ m², and the height is a bit over $0.6$ m."
      }
     ],
     "ans": "$0.62$ m³"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f1-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Trapezoid formula",
   "stem": "The area of a trapezoid is $A = \\dfrac{h(a + b)}{2}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve the formula for $a$.",
     "sol": [
      {
       "p": "Peel away what is done to $a$: first the division, then the factor $h$, then the added $b$."
      },
      {
       "w": "$2A = h(a + b)$",
       "r": "Multiply both sides by $2$.",
       "m": "M1",
       "rules": [
        [
         "Area of a trapezoid",
         "$A = \\dfrac{h(a + b)}{2}$",
         "the formula being rearranged"
        ]
       ],
       "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
      },
      {
       "w": "$\\dfrac{2A}{h} = a + b$",
       "r": "Divide both sides by $h$.",
       "m": "M1"
      },
      {
       "w": "$a = \\dfrac{2A}{h} - b$",
       "r": "Subtract $b$ from both sides.",
       "m": "A1"
      },
      {
       "k": "With $h = 2$, $a = 3$, $b = 5$ the area is $8$, and $\\tfrac{16}{2} - 5 = 3$."
      }
     ],
     "ans": "$a = \\dfrac{2A}{h} - b$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "A trapezoid has parallel sides $x$ cm and $(2x + 1)$ cm, height $6$ cm and area $39$ cm². Find $x$.\n\n[[geo auto 240 150 | poly 0,0 9,0 6,6 2,6 | dash 2,6 2,0 | rt 2,0 9,0 2,6 | side 2,6 6,6 x | side 9,0 0,0 2x + 1 | side 2,6 2,0 6 cm]]",
     "sol": [
      {
       "p": "Read the height and the two parallel sides from the figure, and put them into the area formula."
      },
      {
       "w": "$39 = \\dfrac{6(x + 2x + 1)}{2}$",
       "r": "Substitute into the area formula.",
       "m": "M1",
       "rules": [
        [
         "Area of a trapezoid",
         "$A = \\dfrac{h(a + b)}{2}$",
         "$h = 6$, and the parallel sides are $x$ and $2x + 1$"
        ]
       ],
       "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
      },
      {
       "w": "$39 = 9x + 3$",
       "r": "Collect like terms and simplify the fraction.",
       "m": "M1"
      },
      {
       "w": "$x = 4$",
       "r": "Subtract $3$, then divide by $9$.",
       "m": "A1"
      },
      {
       "k": "Sides $4$ and $9$ with height $6$ give an area of $39$ cm²."
      }
     ],
     "ans": "$x = 4$"
    }
   ],
   "marks": 6,
   "pages": [
    2,
    4
   ],
   "calc": false
  },
  {
   "id": "f1-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Distances on a number line",
   "stem": "Points $P$ and $Q$ are at $2$ and $10$ on a number line. Point $X$ is at $x$.\n\n[[nl 0 16 2 | [2,2] U [10,10] ]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $|x - 2| = |x - 10|$.",
     "sol": [
      {
       "p": "The equation says that $X$ is equally far from $P$ and from $Q$. Solve by cases or by distance."
      },
      {
       "h": "Method 1: Two cases"
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1,-0.15 1,0.15 | name 1,-0.65 1 | seg 2,-0.15 2,0.15 | name 2,-0.65 2 | seg 3,-0.15 3,0.15 | name 3,-0.65 3 | seg 4,-0.15 4,0.15 | name 4,-0.65 4 | seg 5,-0.15 5,0.15 | name 5,-0.65 5 | seg 6,-0.15 6,0.15 | name 6,-0.65 6 | seg 7,-0.15 7,0.15 | name 7,-0.65 7 | seg 8,-0.15 8,0.15 | name 8,-0.65 8 | seg 9,-0.15 9,0.15 | name 9,-0.65 9 | seg 10,-0.15 10,0.15 | name 10,-0.65 10 | seg 11,-0.15 11,0.15 | name 11,-0.65 11 | seg 12,-0.15 12,0.15 | name 12,-0.65 12 | arr 2,0.75 6,0.75 | name 4,1.25 same | arr 10,1.9 6,1.9 | name 8,2.4 same | dot 2,0 | name 2,-1.4 P | dot 6,0 | name 6,-1.4 X | dot 10,0 | name 10,-1.4 Q]]",
       "c": "$X$ has to be the same distance from $P$ and from $Q$."
      },
      {
       "w": "$x - 2 = x - 10$ or $x - 2 = -(x - 10)$",
       "r": "The two insides are equal or opposite.",
       "m": "M1"
      },
      {
       "w": "The first gives $-2 = -10$, which is impossible",
       "r": "Subtract $x$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$x = 6$",
       "r": "The second gives $2x = 12$.",
       "m": "A1"
      },
      {
       "h": "Method 2: Use distance"
      },
      {
       "w": "$X$ is the same distance from $2$ and from $10$",
       "r": "$|x - 2|$ is the distance from $X$ to $P$.",
       "m": "M1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 2$ for $P$, and $c = 10$ for $Q$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "w": "So $X$ is halfway between them",
       "r": "Only the midpoint is equally far from both.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac{2 + 10}{2} = 6$",
       "r": "Find the midpoint.",
       "m": "A1",
       "rules": [
        [
         "Midpoint on a number line",
         "$\\text{midpoint} = \\dfrac{p + q}{2}$",
         "$p = 2$, $q = 10$"
        ]
       ],
       "y": "The point halfway between two numbers is their average."
      },
      {
       "k": "From $6$, both points are $4$ units away."
      }
     ],
     "ans": "$x = 6$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $|x - 2| = 3|x - 10|$.",
     "sol": [
      {
       "p": "Now $X$ is three times as far from $P$ as from $Q$. Two cases cover both sides of $Q$."
      },
      {
       "w": "$x - 2 = 3(x - 10)$ or $x - 2 = -3(x - 10)$",
       "r": "Write the two cases.",
       "m": "M1",
       "y": "Two expressions with the same size are equal or opposite."
      },
      {
       "w": "$x = 14$",
       "r": "The first gives $28 = 2x$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$3$ multiplies $x$ and $-10$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x = 8$",
       "r": "The second gives $4x = 32$.",
       "m": "A1"
      },
      {
       "k": "At $x = 8$ the distances are $6$ and $2$, and at $x = 14$ they are $12$ and $4$."
      }
     ],
     "ans": "$x = 14$ or $x = 8$"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    5
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "f1-b-s-m1",
   "type": "mcq",
   "kind": "Work backward",
   "stem": "Which equation has the solution $x = -6$?",
   "opts": [
    {
     "t": "$5 - x = -1$",
     "fb": "Its solution is $x = 6$.",
     "ok": false,
     "y": "Lost the negative sign when isolating $x$."
    },
    {
     "t": "$-2x + 1 = -11$",
     "fb": "Its solution is $x = 6$.",
     "ok": false,
     "y": "Picked an equation without testing the value."
    },
    {
     "t": "$\\dfrac{x}{2} - 3 = 0$",
     "fb": "Its solution is $x = 6$.",
     "ok": false,
     "y": "That equation is solved by the opposite sign."
    },
    {
     "t": "$3x + 4 = -14$",
     "fb": "$3(-6) + 4 = -14$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Try $x = -6$ in each equation and keep the one that is true."
    },
    {
     "w": "$3(-6) + 4 = -18 + 4 = -14$",
     "r": "Substitute $x = -6$. A solution makes the two sides equal."
    },
    {
     "k": "The others give $-6$, $11$ and $13$ on the left, none matching."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f1-b-s-m2",
   "type": "mcq",
   "kind": "Same solution",
   "stem": "Which equation has the same solution as $5 - 2(x - 4) = 1$?",
   "opts": [
    {
     "t": "$13 + 2x = 1$",
     "fb": "The $-2$ multiplies the $x$ too.",
     "ok": false,
     "y": "Did not multiply the $x$ by $-2$."
    },
    {
     "t": "$-3 - 2x = 1$",
     "fb": "$-2 \\times (-4)$ is $+8$, not $-8$.",
     "ok": false,
     "y": "Gave the product of two negatives a minus sign."
    },
    {
     "t": "$3x - 12 = 1$",
     "fb": "The $5 - 2$ cannot be done before the bracket is multiplied.",
     "ok": false,
     "y": "Combined numbers before removing the bracket."
    },
    {
     "t": "$13 - 2x = 1$",
     "fb": "$-2 \\times (-4) = +8$, and $5 + 8 = 13$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Expand the bracket carefully, then collect the numbers and see which equation appears."
    },
    {
     "w": "$5 - 2x + 8 = 1$",
     "r": "Multiply each term in the bracket by $-2$.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$a = -2$, $b = x$, $c = 4$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "w": "$13 - 2x = 1$",
     "r": "Collect the numbers."
    },
    {
     "k": "Both the first equation and this one give $x = 6$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f1-b-s-m3",
   "type": "mcq",
   "kind": "Missing number",
   "stem": "For which value of $n$ is $2(2x + 3) = 4x + n$ true for every value of $x$?",
   "opts": [
    {
     "t": "$n = 0$",
     "fb": "Then $6 = 0$, so there is no solution.",
     "ok": false,
     "y": "Made the constants differ, which leaves no value of $x$."
    },
    {
     "t": "$n = 6$",
     "fb": "Both sides are then $4x + 6$.",
     "ok": true
    },
    {
     "t": "$n = 2$",
     "fb": "The two sides must have the same constant, which is $2 \\times 3$.",
     "ok": false,
     "y": "Matched the constant without expanding."
    },
    {
     "t": "$n = 3$",
     "fb": "The $2$ multiplies the $3$ as well.",
     "ok": false,
     "y": "Multiplied only the $x$ term by $2$."
    }
   ],
   "sol": [
    {
     "p": "For every value of $x$ to work, the two sides have to be identical."
    },
    {
     "w": "$4x + 6 = 4x + n$",
     "r": "Multiply out the bracket.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$a = 2$, $b = 2x$, $c = 3$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "w": "$n = 6$",
     "r": "Match the constants, since the $x$ terms already match."
    },
    {
     "k": "With $n = 6$, both sides equal $10$ at $x = 1$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f1-b-s-m4",
   "type": "mcq",
   "kind": "Work backward",
   "stem": "A formula was solved for $b$, and the result is $b = \\dfrac{2A}{h}$. The original formula could be",
   "opts": [
    {
     "t": "$A = \\dfrac{2h}{b}$",
     "fb": "This gives $b = \\dfrac{2h}{A}$.",
     "ok": false,
     "y": "This puts $b$ in a denominator."
    },
    {
     "t": "$A = \\dfrac{bh}{2}$",
     "fb": "Multiply by $2$, then divide by $h$.",
     "ok": true
    },
    {
     "t": "$A = \\dfrac{b + h}{2}$",
     "fb": "This gives $b = 2A - h$.",
     "ok": false,
     "y": "This is a sum, so solving gives a subtraction."
    },
    {
     "t": "$A = 2bh$",
     "fb": "This gives $b = \\dfrac{A}{2h}$.",
     "ok": false,
     "y": "That formula has no division by $h$ that leaves $2A$ on top."
    }
   ],
   "sol": [
    {
     "p": "Solve a likely formula for $b$ and see whether the given result appears."
    },
    {
     "w": "$2A = bh$",
     "r": "Start from $A = \\dfrac{bh}{2}$ and multiply both sides by $2$."
    },
    {
     "w": "$b = \\dfrac{2A}{h}$",
     "r": "Divide both sides by $h$."
    },
    {
     "k": "A base of $6$ and height of $4$ give $A = 12$, and $\\dfrac{24}{4} = 6$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f1-b-s-m5",
   "type": "mcq",
   "kind": "How many",
   "stem": "How many solutions does $|3x + 2| + 5 = 1$ have?",
   "opts": [
    {
     "t": "infinitely many",
     "fb": "No value of $x$ works.",
     "ok": false,
     "y": "Read an impossible equation as one that is always true."
    },
    {
     "t": "two",
     "fb": "There are two only when the absolute value equals a positive number.",
     "ok": false,
     "y": "Split into two cases without noticing the right side is negative."
    },
    {
     "t": "none",
     "fb": "It gives $|3x + 2| = -4$, and an absolute value is never negative.",
     "ok": true
    },
    {
     "t": "one",
     "fb": "A negative value is not possible at all.",
     "ok": false,
     "y": "Kept a negative value and solved only one case."
    }
   ],
   "sol": [
    {
     "p": "Get the absolute value alone, then look at the sign of the other side."
    },
    {
     "w": "$|3x + 2| = 1 - 5 = -4$",
     "r": "Subtract $5$ from both sides."
    },
    {
     "w": "No solution",
     "r": "An absolute value is a distance, so it cannot be negative."
    },
    {
     "k": "The left side of the first equation is always at least $5$, never $1$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f1-b-s-m6",
   "type": "mcq",
   "kind": "Least accurate",
   "stem": "A rod is exactly $50$ cm long. Which measurement is the least accurate?",
   "opts": [
    {
     "t": "$49.2$ cm",
     "fb": "It is $0.8$ cm away, the largest gap.",
     "ok": true
    },
    {
     "t": "$50.5$ cm",
     "fb": "It is $0.5$ cm away.",
     "ok": false,
     "y": "Chose a reading above the true value without comparing the gaps."
    },
    {
     "t": "$49.6$ cm",
     "fb": "It is $0.4$ cm away.",
     "ok": false,
     "y": "Chose a reading below the true value without comparing the gaps."
    },
    {
     "t": "$50.1$ cm",
     "fb": "It is the closest of the four.",
     "ok": false,
     "y": "Picked the most accurate reading instead of the least."
    }
   ],
   "sol": [
    {
     "p": "The least accurate reading is the one farthest from the true value."
    },
    {
     "w": "$|49.2 - 50| = 0.8$",
     "r": "Find each gap and pick the largest.",
     "rules": [
      [
       "Measurement error",
       "error $= |\\text{measured} - \\text{true}|$",
       "measured $49.2$, true $50$"
      ]
     ],
     "y": "The smaller the gap from the true value, the more accurate the measurement is."
    },
    {
     "k": "The other gaps are $0.5$, $0.4$ and $0.1$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f1-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A negative fraction",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $2.5 - \\dfrac23 t = -\\dfrac32$.",
     "sol": [
      {
       "p": "Move the decimal across first, then deal with the negative fraction."
      },
      {
       "w": "$-\\dfrac23 t = -4$",
       "r": "Subtract $2.5$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$t = 6$",
       "r": "Multiply both sides by $-\\dfrac32$.",
       "m": "A1"
      },
      {
       "k": "Since $t = 6$ takes $4$ away from $2.5$, the result is $-1.5$."
      }
     ],
     "ans": "$t = 6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Two thirds of a number, less $5$, is $9$. Find the number.",
     "sol": [
      {
       "p": "\"Two thirds of\" means multiply and \"less $5$\" means subtract."
      },
      {
       "w": "$\\dfrac23 n - 5 = 9$",
       "r": "Let $n$ be the number, and write the sentence as an equation.",
       "m": "M1"
      },
      {
       "w": "$n = 14 \\times \\dfrac32 = 21$",
       "r": "Add $5$, then multiply by $\\dfrac32$.",
       "m": "A1"
      },
      {
       "k": "Two thirds of $21$ is $14$, and $14 - 5 = 9$."
      }
     ],
     "ans": "$21$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f1-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Sides with fractions",
   "stem": "The sides of a triangle are $x$ cm, $\\dfrac{x + 3}{2}$ cm and $\\dfrac{2x}{3}$ cm. The perimeter is $21$ cm.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "The perimeter is the sum of the three sides, which gives one equation."
      },
      {
       "f": "[[geo auto 230 140 | poly 0,0 9,0 4.5,3.97 | side 9,0 0,0 x | tag 6.75,1.98 ne (x + 3)/2 | tag 2.25,1.98 nw 2x/3]]",
       "c": "The three sides add to $21$ cm."
      },
      {
       "w": "$x + \\dfrac{x + 3}{2} + \\dfrac{2x}{3} = 21$",
       "r": "Add the sides and set the sum equal to the perimeter.",
       "m": "M1"
      },
      {
       "w": "$6x + 3(x + 3) + 4x = 126$",
       "r": "Multiply every term by $6$.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$6$ multiplies each of the four terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x = 9$",
       "r": "Collect to $13x + 9 = 126$, then solve.",
       "m": "A1"
      },
      {
       "k": "The sides are $9$, $6$ and $6$ cm, which add to $21$ cm."
      }
     ],
     "ans": "$x = 9$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What kind of triangle is it?",
     "sol": [
      {
       "p": "Work out all three sides from (a) and compare them."
      },
      {
       "w": "Sides $9$, $6$ and $6$, so it is isosceles",
       "r": "Two sides are equal.",
       "m": "A1"
      },
      {
       "k": "The longest side $9$ is less than $6 + 6$, so the triangle exists."
      }
     ],
     "ans": "Isosceles"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f1-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Decimals on both sides",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $0.6(x - 5) = 0.25x + 0.5$.",
     "sol": [
      {
       "p": "Expand the bracket, then collect the decimal terms on opposite sides."
      },
      {
       "w": "$0.6x - 3 = 0.25x + 0.5$",
       "r": "Multiply out the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$0.6$ multiplies $x$ and $-5$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$0.35x = 3.5$",
       "r": "Subtract $0.25x$ and add $3$.",
       "m": "M1"
      },
      {
       "w": "$x = 10$",
       "r": "Divide both sides by $0.35$.",
       "m": "A1"
      },
      {
       "k": "The left side is $0.6 \\times 5$, the same as $2.5 + 0.5$."
      }
     ],
     "ans": "$x = 10$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "For which value of $c$ is $4(x + c) = 4x + 10$ true for every $x$?",
     "sol": [
      {
       "p": "Both sides already have $4x$, so only the constants need to agree."
      },
      {
       "w": "$4x + 4c = 4x + 10$, so $c = 2.5$",
       "r": "Expand, then match the constants.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$4$ multiplies $x$ and $c$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "With $c = 2.5$, both sides are $14$ when $x = 1$."
      }
     ],
     "ans": "$c = 2.5$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f1-b-s-f4",
   "type": "frq",
   "level": "Advanced",
   "title": "Surface area of a cylinder",
   "stem": "The surface area of a cylinder is $S = 2\\pi r^2 + 2\\pi r h$.\n\n[[solid cyl 4 8 | r r | h h]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve the formula for $h$.",
     "sol": [
      {
       "p": "Only one term contains $h$. Move the other term away, then divide by everything beside $h$."
      },
      {
       "w": "$S - 2\\pi r^2 = 2\\pi r h$",
       "r": "Subtract $2\\pi r^2$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Cylinder surface area",
         "$S = 2\\pi r^2 + 2\\pi r h$",
         "the formula being rearranged"
        ]
       ],
       "y": "Two circles make the ends, and the curved side unrolls to a rectangle $2\\pi r$ wide."
      },
      {
       "w": "$h = \\dfrac{S - 2\\pi r^2}{2\\pi r}$",
       "r": "Divide both sides by $2\\pi r$.",
       "m": "A1"
      },
      {
       "k": "Putting it back gives $2\\pi r h = S - 2\\pi r^2$."
      }
     ],
     "ans": "$h = \\dfrac{S - 2\\pi r^2}{2\\pi r}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A cylinder has $S = 96\\pi$ and $r = 4$. Find $h$.",
     "sol": [
      {
       "p": "Substitute into the formula from (a), keeping $\\pi$ until it cancels."
      },
      {
       "w": "$h = \\dfrac{96\\pi - 32\\pi}{8\\pi}$",
       "r": "Substitute $S = 96\\pi$ and $r = 4$.",
       "m": "M1"
      },
      {
       "w": "$h = 8$",
       "r": "Simplify the fraction $\\dfrac{64\\pi}{8\\pi}$.",
       "m": "A1"
      },
      {
       "k": "The ends give $32\\pi$ and the side $2\\pi \\times 4 \\times 8 = 64\\pi$."
      }
     ],
     "ans": "$h = 8$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f1-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Fridge temperature",
   "stem": "The temperature in a fridge goes from a low of $1^\\circ$C to a high of $6^\\circ$C.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an absolute value equation whose solutions are $1$ and $6$.",
     "sol": [
      {
       "p": "The two values are equally far from a center, so find the center and the distance."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.714,-0.15 1.714,0.15 | name 1.714,-0.65 1 | seg 3.429,-0.15 3.429,0.15 | name 3.429,-0.65 2 | seg 5.143,-0.15 5.143,0.15 | name 5.143,-0.65 3 | seg 6.857,-0.15 6.857,0.15 | name 6.857,-0.65 4 | seg 8.571,-0.15 8.571,0.15 | name 8.571,-0.65 5 | seg 10.286,-0.15 10.286,0.15 | name 10.286,-0.65 6 | seg 12,-0.15 12,0.15 | name 12,-0.65 7 | arr 6,0.75 10.286,0.75 | name 8.143,1.25 2.5 | dot 6,0 | dot 10.286,0 | dot 1.714,0 | arr 6,0.75 1.714,0.75 | name 3.857,1.25 2.5 | name 6,-1.4 temperature t]]",
       "c": "Let $t$ be the temperature. The middle of the two values is the same distance from both."
      },
      {
       "w": "$\\dfrac{1 + 6}{2} = 3.5$",
       "r": "Find the center. Each limit is $2.5$ from it.",
       "m": "M1",
       "rules": [
        [
         "Midpoint on a number line",
         "$\\text{midpoint} = \\dfrac{p + q}{2}$",
         "$p = 1$, $q = 6$"
        ]
       ],
       "y": "The point halfway between two numbers is their average."
      },
      {
       "w": "$|t - 3.5| = 2.5$",
       "r": "Let $t$ be the temperature, and write its distance from the center.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 3.5$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "Both $1$ and $6$ are $2.5$ from $3.5$."
      }
     ],
     "ans": "$|t - 3.5| = 2.5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $|2x - 5| = x + 1$.",
     "sol": [
      {
       "p": "The inside equals $x + 1$ or its opposite. Then test that $x + 1$ is not negative."
      },
      {
       "w": "$2x - 5 = x + 1$ or $2x - 5 = -(x + 1)$",
       "r": "Write the two cases.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = 2x - 5$, $k = x + 1$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$x = 6$ or $x = \\dfrac43$",
       "r": "Solve both equations. Both make $x + 1$ positive.",
       "m": "A1"
      },
      {
       "k": "At $x = 6$ both sides are $7$."
      }
     ],
     "ans": "$x = 6$ or $x = \\dfrac43$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f1-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Two runners",
   "stem": "Mina runs $400$ m in $80$ s. Theo runs at $17$ km/h.",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Who is faster?",
     "sol": [
      {
       "p": "Put both speeds in kilometers per hour."
      },
      {
       "w": "$\\dfrac{400}{80} = 5$ m/s",
       "r": "Find Mina's speed.",
       "m": "M1"
      },
      {
       "w": "$5 \\times \\dfrac{3600}{1000} = 18$ km/h",
       "r": "Change to kilometers per hour.",
       "m": "M1",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$1$ h $= 3600$ s, $1$ km $= 1000$ m"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "w": "Mina, since $18 > 17$",
       "r": "Compare the speeds.",
       "m": "A1"
      },
      {
       "k": "Theo covers $400$ m in about $85$ s, which is slower than $80$ s."
      }
     ],
     "ans": "Mina"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A field measures $62$ m by $45$ m, each to two significant figures. Give its area to a sensible accuracy.",
     "sol": [
      {
       "p": "Multiply, then round to match the measurements."
      },
      {
       "w": "$62 \\times 45 = 2790$",
       "r": "Multiply the two lengths.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$62$ by $45$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$2800$ m²",
       "r": "Round to two significant figures.",
       "m": "A1",
       "rules": [
        [
         "Sensible accuracy",
         "give a product to the fewest significant figures among its measurements",
         "each length has $2$ significant figures"
        ]
       ],
       "y": "A measurement is only known to its last figure, so extra figures in the answer are not real."
      },
      {
       "k": "The area must lie between $60 \\times 40 = 2400$ and $70 \\times 50 = 3500$."
      }
     ],
     "ans": "$2800$ m²"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f1-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Number puzzle",
   "stem": "Half of a number, plus $4$, is equal to one third of the same number, plus $7$.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the number.",
     "sol": [
      {
       "p": "Write each phrase as an expression in the unknown number, then set them equal."
      },
      {
       "w": "$\\dfrac12 n + 4 = \\dfrac13 n + 7$",
       "r": "Let $n$ be the number, and write the sentence as an equation.",
       "m": "M1"
      },
      {
       "w": "$3n + 24 = 2n + 42$",
       "r": "Multiply every term by $6$.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$6$ multiplies all four terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$n = 18$",
       "r": "Subtract $2n$ and $24$.",
       "m": "A1"
      },
      {
       "k": "Half of $18$ plus $4$ and a third of $18$ plus $7$ are both $13$."
      }
     ],
     "ans": "$18$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Another number $m$ satisfies $\\dfrac12 m + 4 = \\dfrac12 (m + 8)$. What can $m$ be? Explain.",
     "sol": [
      {
       "p": "Expand the right side and compare it with the left."
      },
      {
       "w": "$\\dfrac12 m + 4 = \\dfrac12 m + 4$",
       "r": "Multiply out the bracket on the right side.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$\\dfrac12$ multiplies $m$ and $8$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "Any number",
       "r": "Both sides are the same expression.",
       "m": "R1"
      },
      {
       "k": "At $m = 0$ and at $m = 10$ the two sides agree."
      }
     ],
     "ans": "Any number"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Is there a number with $\\dfrac12 n + 4 = \\dfrac12 n + 7$?",
     "sol": [
      {
       "p": "The same term is on both sides. Remove it and read what is left."
      },
      {
       "w": "No, because it gives $4 = 7$",
       "r": "Subtract $\\dfrac12 n$ from both sides.",
       "m": "R1"
      },
      {
       "k": "The right side is always $3$ more than the left."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    3
   ],
   "calc": false
  },
  {
   "id": "f1-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "A temperature limit",
   "stem": "A medicine must be kept at a temperature $C$ with $|C - 20| = 1.5$ at its two limits, where $C$ is in degrees Celsius. The temperature in Fahrenheit is $F = \\dfrac95 C + 32$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the two limits in Celsius.",
     "sol": [
      {
       "p": "The limits are where the distance from $20$ is $1.5$."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 17 | seg 1,-0.15 1,0.15 | seg 2,-0.15 2,0.15 | name 2,-0.65 18 | seg 3,-0.15 3,0.15 | seg 4,-0.15 4,0.15 | name 4,-0.65 19 | seg 5,-0.15 5,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 20 | seg 7,-0.15 7,0.15 | seg 8,-0.15 8,0.15 | name 8,-0.65 21 | seg 9,-0.15 9,0.15 | seg 10,-0.15 10,0.15 | name 10,-0.65 22 | seg 11,-0.15 11,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 23 | arr 6,0.75 9,0.75 | name 7.5,1.25 1.5 | dot 6,0 | dot 9,0 | dot 3,0 | arr 6,0.75 3,0.75 | name 4.5,1.25 1.5]]",
       "c": ""
      },
      {
       "w": "$C - 20 = 1.5$ or $C - 20 = -1.5$",
       "r": "Write the two cases.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = C - 20$, $k = 1.5$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$C = 21.5$ or $C = 18.5$",
       "r": "Add $20$.",
       "m": "A1"
      },
      {
       "k": "The middle of $18.5$ and $21.5$ is $20$."
      }
     ],
     "ans": "$18.5^\\circ$C and $21.5^\\circ$C"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Change both limits to Fahrenheit.",
     "sol": [
      {
       "p": "Each Celsius limit converts on its own."
      },
      {
       "w": "$F = \\dfrac95 (18.5) + 32$ and $F = \\dfrac95 (21.5) + 32$",
       "r": "Substitute each limit into the formula.",
       "m": "M1",
       "rules": [
        [
         "Celsius to Fahrenheit",
         "$F = \\dfrac95 C + 32$",
         "$C = 18.5$, then $C = 21.5$"
        ]
       ],
       "y": "A step of $5$ degrees Celsius is a step of $9$ degrees Fahrenheit, and water freezes at $0$ and $32$."
      },
      {
       "w": "$65.3^\\circ$F and $70.7^\\circ$F",
       "r": "Work out both values.",
       "m": "A1"
      },
      {
       "k": "They differ by $5.4$, which is $\\tfrac95$ of the $3$ degrees in Celsius."
      }
     ],
     "ans": "$65.3^\\circ$F and $70.7^\\circ$F"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Write an absolute value equation in $F$ for the two limits.",
     "sol": [
      {
       "p": "Use the same pattern as before: center and distance, now in Fahrenheit."
      },
      {
       "w": "$\\dfrac{65.3 + 70.7}{2} = 68$",
       "r": "Find the center. Each limit is $2.7$ from it.",
       "m": "M1",
       "rules": [
        [
         "Midpoint on a number line",
         "$\\text{midpoint} = \\dfrac{p + q}{2}$",
         "$p = 65.3$, $q = 70.7$"
        ]
       ],
       "y": "The point halfway between two numbers is their average."
      },
      {
       "w": "$|F - 68| = 2.7$",
       "r": "Write the distance from the center.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 68$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "Changing $20^\\circ$C gives $68^\\circ$F, and $\\tfrac95$ of $1.5$ is $2.7$."
      }
     ],
     "ans": "$|F - 68| = 2.7$"
    }
   ],
   "marks": 6,
   "pages": [
    4,
    5
   ],
   "calc": false
  }
 ]
};
