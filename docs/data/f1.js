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
       "ok": false
      },
      {
       "t": "$x = -\\dfrac13$",
       "fb": "Add $\\tfrac12$ to both sides first.",
       "ok": false
      },
      {
       "t": "$x = \\dfrac{9}{16}$",
       "fb": "Divide by $\\tfrac34$, do not multiply.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac34 x = \\dfrac34$",
       "r": "Add $\\tfrac12$ to both sides."
      },
      {
       "w": "$x = 1$",
       "r": "Divide both sides by $\\tfrac34$."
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
         "h": "Method 1: Clear the fractions"
        },
        {
         "w": "$4x - 5 = 3$",
         "r": "Multiply every term by $6$, the least common denominator.",
         "m": "M1"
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
         "r": "Add $\\tfrac56$ to both sides.",
         "m": "M1"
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
       "ok": false
      },
      {
       "t": "The denominator should be $7$",
       "fb": "The least common denominator of $2$ and $5$ is $10$.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "Every term, including $3$, is multiplied by $10$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$10 \\cdot 3 = 30$",
       "r": "Multiply every term by $10$."
      },
      {
       "w": "$5x + 15 - 2x = 30$, so $x = 5$",
       "r": "Expand, collect and solve."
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
         "w": "$3(x - 2) + 2x = 24$",
         "r": "Multiply every term by $4$.",
         "m": "M1"
        },
        {
         "w": "$3x - 6 + 2x = 24$",
         "r": "Multiply out the bracket.",
         "m": "M1"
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
         "w": "$\\dfrac{3(6 - 2)}{4} = 3$",
         "r": "Substitute $x = 6$.",
         "m": "M1"
        },
        {
         "w": "Then $\\tfrac{x}{2} = 3$, and $3 + 3 = 6$",
         "r": "Check both terms.",
         "m": "R1"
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
       "ok": false
      },
      {
       "t": "$k = 4$",
       "fb": "Then both sides are $12x + 6$.",
       "ok": true
      },
      {
       "t": "$k = 12$",
       "fb": "Then the left side is $36x + 6$.",
       "ok": false
      },
      {
       "t": "$k = 6$",
       "fb": "The left side becomes $18x + 6$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3kx + 6 = 12x + 6$",
       "r": "Multiply out the bracket."
      },
      {
       "w": "$3k = 12$, so $k = 4$",
       "r": "Match the $x$ terms."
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
         "w": "$2x + 2a = 5x - 9$, so $3x = 2a + 9$",
         "r": "Expand, then collect $x$ on one side.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{2a + 9}{3}$",
         "r": "Divide by $3$.",
         "m": "A1"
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
         "w": "$\\dfrac{2a + 9}{3} = 7$",
         "r": "Set $x = 7$.",
         "m": "M1"
        },
        {
         "w": "$a = 6$",
         "r": "Multiply by $3$, subtract $9$, divide by $2$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$y = mx - b$",
       "fb": "$b$ must be added to undo the subtraction.",
       "ok": false
      },
      {
       "t": "$y = mx + b$",
       "fb": "Multiply by $m$, then add $b$.",
       "ok": true
      },
      {
       "t": "$y = \\dfrac{x}{m} + b$",
       "fb": "Multiply both sides by $m$, do not divide.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$y - b = mx$",
       "r": "Multiply both sides by $m$."
      },
      {
       "w": "$y = mx + b$",
       "r": "Add $b$."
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
         "w": "$A = P(1 + rt)$",
         "r": "Take $P$ out of both terms.",
         "m": "M1"
        },
        {
         "w": "$P = \\dfrac{A}{1 + rt}$",
         "r": "Divide both sides by $1 + rt$.",
         "m": "M1"
        },
        {
         "w": "Valid when $1 + rt \\ne 0$",
         "r": "The divisor cannot be zero.",
         "m": "R1"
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
         "w": "$P = \\dfrac{1150}{1 + 0.15}$",
         "r": "Substitute the values.",
         "m": "M1"
        },
        {
         "w": "$P = 1000$",
         "r": "Work out the division.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$x$ is greater than $6$",
       "fb": "This is an inequality, not this equation.",
       "ok": false
      },
      {
       "t": "$x$ is $6$",
       "fb": "$x = -6$ works too.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl -8 8 2 | {-6} U {6}]]",
       "c": "Both −6 and 6 are 6 units from 0."
      },
      {
       "w": "$|x|$ is the distance from $0$",
       "r": "Use the meaning of absolute value."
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
       "ok": false
      },
      {
       "t": "Infinitely many",
       "fb": "There are none.",
       "ok": false
      },
      {
       "t": "Two",
       "fb": "There is no negative distance.",
       "ok": false
      },
      {
       "t": "None",
       "fb": "An absolute value is never negative.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 8 -4 5 | grid | abs 1,3,0 | dash 0,-2]]",
       "c": "The graph of y = |x − 3| never goes below the x-axis, so it never reaches y = −2."
      },
      {
       "w": "$|x - 3| \\ge 0$ for all $x$",
       "r": "A distance cannot be negative."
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
       "ok": false
      },
      {
       "t": "The case $x + 1 = -7$, so $x = -8$",
       "fb": "Both $7$ and $-7$ have absolute value $7$.",
       "ok": true
      },
      {
       "t": "The case $x - 1 = 7$",
       "fb": "The expression inside stays $x + 1$.",
       "ok": false
      },
      {
       "t": "Nothing",
       "fb": "There are two solutions.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl -10 8 2 | {-8} U {6}]]",
       "c": "Both numbers are 7 units from −1."
      },
      {
       "w": "$x + 1 = 7$ or $x + 1 = -7$",
       "r": "Write both cases."
      },
      {
       "w": "$x = 6$ or $x = -8$",
       "r": "Subtract $1$ in each case."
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
         "w": "$x - 5 = 9$ or $x - 5 = -9$",
         "r": "Write the two cases.",
         "m": "M1"
        },
        {
         "w": "$x = 14$ or $x = -4$",
         "r": "Add $5$ in each case.",
         "m": "A1"
        },
        {
         "f": "[[nl -6 16 2 | {-4} U {14}]]",
         "c": "Both numbers are 9 units from 5."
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
         "w": "$2x = 10$ or $2x = -10$",
         "r": "Write the two cases.",
         "m": "M1"
        },
        {
         "w": "$x = 5$ or $x = -5$",
         "r": "Divide by $2$.",
         "m": "A1"
        },
        {
         "f": "[[nl -6 6 1 | {-5} U {5}]]",
         "c": ""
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
         "w": "$3|x + 4| = 21$, so $|x + 4| = 7$",
         "r": "Add $5$, then divide by $3$.",
         "m": "M1"
        },
        {
         "w": "$x + 4 = 7$ or $x + 4 = -7$",
         "r": "Write the two cases.",
         "m": "M1"
        },
        {
         "w": "$x = 3$ or $x = -11$",
         "r": "Subtract $4$ in each case.",
         "m": "A1"
        },
        {
         "f": "[[nl -14 6 2 | {-11} U {3}]]",
         "c": "Both numbers are 7 units from −4."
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
         "w": "$|x - 2| = -5$",
         "r": "Subtract $8$.",
         "m": "M1"
        },
        {
         "w": "No solution",
         "r": "An absolute value cannot be negative.",
         "m": "R1"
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
         "w": "$2x - 1 = x + 4$ or $2x - 1 = -(x + 4)$",
         "r": "Two expressions with equal size are equal or opposite.",
         "m": "M1"
        },
        {
         "w": "$x = 5$",
         "r": "Solve the first case.",
         "m": "A1"
        },
        {
         "w": "$2x - 1 = -x - 4$",
         "r": "Remove the bracket in the second case.",
         "m": "M1"
        },
        {
         "w": "$x = -1$",
         "r": "Add $x$ and $1$, then divide by $3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 8 -1 11 | grid | fn abs(2x-1) | fd abs(x+4) | pt 5,9 se (5, 9) | pt -1,3 w (−1, 3)]]",
         "c": "The two graphs cross at x = −1 and x = 5."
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
         "w": "Midpoint $6$, distance $4$",
         "r": "The solutions are equally far from the middle.",
         "m": "M1"
        },
        {
         "w": "$|x - 6| = 4$",
         "r": "Write the distance from $6$.",
         "m": "A1"
        },
        {
         "f": "[[nl 0 12 1 | {2} U {10}]]",
         "c": "The middle is 6, and each solution is 4 units from it."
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
     "ok": false
    },
    {
     "t": "$|x - 3| = 4$",
     "fb": "Both points are $4$ units from $3$.",
     "ok": true
    },
    {
     "t": "$|x| = 7$",
     "fb": "Its solutions are $-7$ and $7$.",
     "ok": false
    },
    {
     "t": "$|x + 3| = 4$",
     "fb": "Its solutions are $1$ and $-7$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Midpoint of $-1$ and $7$: $\\dfrac{-1 + 7}{2} = 3$",
     "r": "The solutions are the same distance from a center."
    },
    {
     "w": "Distance from the center: $7 - 3 = 4$, so $|x - 3| = 4$",
     "r": "Write the distance from $3$ as an absolute value."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f1-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A fraction coefficient",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $\\dfrac34 x - \\dfrac52 = 2$.",
     "sol": [
      {
       "h": "Method 1: Clear the fractions"
      },
      {
       "w": "$3x - 10 = 8$",
       "r": "Multiply every term by $4$.",
       "m": "M1"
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
       "w": "$90 - 2.5h = 62.5$",
       "r": "Subtract the water lost in $h$ hours from $90$.",
       "m": "M1"
      },
      {
       "w": "$h = \\dfrac{27.5}{2.5} = 11$",
       "r": "Rearrange to $2.5h = 27.5$ and divide by $2.5$.",
       "m": "A1"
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
       "w": "$8(x + 1) - 3x = 48$",
       "r": "Multiply every term by $12$, the lowest common denominator.",
       "m": "M1"
      },
      {
       "w": "$8x + 8 - 3x = 48$, so $5x = 40$",
       "r": "Multiply out the bracket and collect like terms.",
       "m": "M1"
      },
      {
       "w": "$x = 8$",
       "r": "Divide both sides by $5$.",
       "m": "A1"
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
       "w": "$\\dfrac{2(9)}{3} - \\dfrac84 = 6 - 2 = 4$",
       "r": "Substitute $x = 8$ into the left side.",
       "m": "R1"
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
       "w": "$3x - 2 = \\dfrac23 x + 5$",
       "r": "Multiply out the bracket.",
       "m": "M1"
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
       "w": "$\\dfrac13 (9x + 3) = 3x + 1$, so $a = 3$",
       "r": "The two sides must be the same expression.",
       "m": "A1"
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
       "w": "$ax - bx = -2 - 7$",
       "r": "Collect the terms with $x$ on one side.",
       "m": "M1"
      },
      {
       "w": "$x(a - b) = -9$",
       "r": "Take $x$ out as a common factor.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac{-9}{a - b}$",
       "r": "Divide both sides by $a - b$.",
       "m": "A1"
      },
      {
       "n": "$x = \\dfrac{9}{b - a}$ is the same answer."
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
       "w": "$x = \\dfrac{9}{5 - 2} = 3$",
       "r": "Substitute into the formula for $x$.",
       "m": "A1"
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
       "w": "$|x - 1| = 6$",
       "r": "Subtract $3$, then divide by $2$.",
       "m": "M1"
      },
      {
       "w": "$x = 7$ or $x = -5$",
       "r": "Solve $x - 1 = 6$ and $x - 1 = -6$.",
       "m": "A1"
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
       "w": "$|x - 40| = 0.3$",
       "r": "The distance from $40$ is $0.3$ at the limits.",
       "m": "M1"
      },
      {
       "w": "$39.7$ mm and $40.3$ mm",
       "r": "Solve $x - 40 = \\pm 0.3$.",
       "m": "A1"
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
       "w": "$2A = h(a + b)$",
       "r": "Multiply both sides by $2$.",
       "m": "M1"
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
       "w": "$39 = \\dfrac{6(x + 2x + 1)}{2}$",
       "r": "Substitute into the area formula.",
       "m": "M1"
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
   "id": "f1-a-s-f7",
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
       "h": "Method 1: Two cases"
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
       "m": "M1"
      },
      {
       "w": "So $X$ is halfway between them",
       "r": "Only the midpoint is equally far from both.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac{2 + 10}{2} = 6$",
       "r": "Find the midpoint.",
       "m": "A1"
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
       "w": "$x - 2 = 3(x - 10)$ or $x - 2 = -3(x - 10)$",
       "r": "Write the two cases.",
       "m": "M1"
      },
      {
       "w": "$x = 14$",
       "r": "The first gives $28 = 2x$.",
       "m": "A1"
      },
      {
       "w": "$x = 8$",
       "r": "The second gives $4x = 32$.",
       "m": "A1"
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
     "ok": false
    },
    {
     "t": "two",
     "fb": "There are two only when the absolute value equals a positive number.",
     "ok": false
    },
    {
     "t": "none",
     "fb": "It gives $|3x + 2| = -4$, and an absolute value is never negative.",
     "ok": true
    },
    {
     "t": "one",
     "fb": "A negative value is not possible at all.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$|3x + 2| = 1 - 5 = -4$",
     "r": "Subtract $5$ from both sides."
    },
    {
     "w": "No solution",
     "r": "An absolute value is a distance, so it cannot be negative."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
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
       "w": "$-\\dfrac23 t = -4$",
       "r": "Subtract $2.5$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$t = 6$",
       "r": "Multiply both sides by $-\\dfrac32$.",
       "m": "A1"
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
       "w": "$\\dfrac23 n - 5 = 9$",
       "r": "Write the sentence as an equation.",
       "m": "M1"
      },
      {
       "w": "$n = 14 \\times \\dfrac32 = 21$",
       "r": "Add $5$, then multiply by $\\dfrac32$.",
       "m": "A1"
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
       "w": "$x + \\dfrac{x + 3}{2} + \\dfrac{2x}{3} = 21$",
       "r": "Add the sides and set the sum equal to the perimeter.",
       "m": "M1"
      },
      {
       "w": "$6x + 3(x + 3) + 4x = 126$",
       "r": "Multiply every term by $6$.",
       "m": "M1"
      },
      {
       "w": "$x = 9$",
       "r": "Collect to $13x + 9 = 126$, then solve.",
       "m": "A1"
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
       "w": "Sides $9$, $6$ and $6$, so it is isosceles",
       "r": "Two sides are equal.",
       "m": "A1"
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
       "w": "$0.6x - 3 = 0.25x + 0.5$",
       "r": "Multiply out the bracket.",
       "m": "M1"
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
       "w": "$4x + 4c = 4x + 10$, so $c = 2.5$",
       "r": "The constants must match.",
       "m": "A1"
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
       "w": "$S - 2\\pi r^2 = 2\\pi r h$",
       "r": "Subtract $2\\pi r^2$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$h = \\dfrac{S - 2\\pi r^2}{2\\pi r}$",
       "r": "Divide both sides by $2\\pi r$.",
       "m": "A1"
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
       "w": "$h = \\dfrac{96\\pi - 32\\pi}{8\\pi}$",
       "r": "Substitute $S = 96\\pi$ and $r = 4$.",
       "m": "M1"
      },
      {
       "w": "$h = 8$",
       "r": "Simplify the fraction $\\dfrac{64\\pi}{8\\pi}$.",
       "m": "A1"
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
       "w": "Center $\\dfrac{1 + 6}{2} = 3.5$ and distance $2.5$",
       "r": "Find the midpoint and the distance to each end.",
       "m": "M1"
      },
      {
       "w": "$|t - 3.5| = 2.5$",
       "r": "Write the distance from the center as an absolute value.",
       "m": "A1"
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
       "w": "$2x - 5 = x + 1$ or $2x - 5 = -(x + 1)$",
       "r": "The inside equals $x + 1$ or its opposite.",
       "m": "M1"
      },
      {
       "w": "$x = 6$ or $x = \\dfrac43$",
       "r": "Solve both equations. Both make $x + 1$ positive.",
       "m": "A1"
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
   "level": "Multistage",
   "title": "Number puzzle",
   "stem": "Half of a number, plus $4$, is equal to one third of the same number, plus $7$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the number.",
     "sol": [
      {
       "w": "$\\dfrac12 n + 4 = \\dfrac13 n + 7$",
       "r": "Write the sentence as an equation.",
       "m": "M1"
      },
      {
       "w": "$3n + 24 = 2n + 42$",
       "r": "Multiply every term by $6$.",
       "m": "M1"
      },
      {
       "w": "$n = 18$",
       "r": "Subtract $2n$ and $24$.",
       "m": "A1"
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
       "w": "$\\dfrac12 m + 4 = \\dfrac12 m + 4$",
       "r": "Multiply out the bracket on the right side.",
       "m": "M1"
      },
      {
       "w": "Any number",
       "r": "Both sides are the same expression.",
       "m": "R1"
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
       "w": "No, because it gives $4 = 7$",
       "r": "Subtract $\\dfrac12 n$ from both sides.",
       "m": "R1"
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
   "id": "f1-b-s-f7",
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
       "w": "$C - 20 = 1.5$ or $C - 20 = -1.5$",
       "r": "Write the two cases.",
       "m": "M1"
      },
      {
       "w": "$C = 21.5$ or $C = 18.5$",
       "r": "Add $20$.",
       "m": "A1"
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
       "w": "$F = \\dfrac95 (18.5) + 32$ and $F = \\dfrac95 (21.5) + 32$",
       "r": "Substitute each limit into the formula.",
       "m": "M1"
      },
      {
       "w": "$65.3^\\circ$F and $70.7^\\circ$F",
       "r": "Work out both values.",
       "m": "A1"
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
       "w": "Center $68$ and distance $2.7$",
       "r": "Find the midpoint of $65.3$ and $70.7$, and the distance to each end.",
       "m": "M1"
      },
      {
       "w": "$|F - 68| = 2.7$",
       "r": "Write the distance from the center.",
       "m": "A1"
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
