window.UNITS=window.UNITS||{};
window.UNITS.e1={
 "id": "e1",
 "no": 1,
 "title": "Equations",
 "pages": [
  {
   "n": 1,
   "title": "One- and two-step equations",
   "skills": "Solving simple equations",
   "topic": "Solving equations",
   "uses": [],
   "goal": "Undo operations in the right order to solve an equation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e1-p1-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the first step to solve $\\dfrac{x}{4} = -12$?",
     "opts": [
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
      },
      {
       "t": "Multiply both sides by $-12$",
       "fb": "This does not get $x$ alone.",
       "ok": false,
       "y": "Picked up the number on the right instead of the number attached to $x$."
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
     "id": "e1-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $x - 9 = -2$ and writes $x = -11$. What went wrong?",
     "opts": [
      {
       "t": "They should have multiplied by $9$",
       "fb": "$9$ is subtracted, not divided.",
       "ok": false,
       "y": "Treated a subtraction as if it were a multiplication."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$-11 - 9 = -20$, not $-2$.",
       "ok": false,
       "y": "Did not put the value back into the equation."
      },
      {
       "t": "The sign of $-2$ should change to $+2$",
       "fb": "A number keeps its sign unless an operation changes it.",
       "ok": false,
       "y": "Changed the sign of a term that was not being moved."
      },
      {
       "t": "They subtracted $9$ instead of adding it",
       "fb": "To undo $-9$, add $9$ to both sides.",
       "ok": true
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
     "id": "e1-p1-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation has the solution $x = -5$?",
     "opts": [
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
       "t": "$x + 5 = 10$",
       "fb": "This gives $x = 5$.",
       "ok": false,
       "y": "Found the solution of $x - 5 = 0$ or missed the sign."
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
     "id": "e1-p1-f1",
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
     "id": "e1-p1-f2",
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
     "id": "e1-p1-m4",
     "type": "mcq",
     "kind": "Decimals",
     "stem": "What is the solution of $0.4x = 1.2$?",
     "opts": [
      {
       "t": "$x = 0.3$",
       "fb": "Check the place value: $0.4 \\times 0.3 = 0.12$.",
       "ok": false,
       "y": "Placed the decimal point one place wrongly."
      },
      {
       "t": "$x = 3$",
       "fb": "$0.4 \\times 3 = 1.2$.",
       "ok": true
      },
      {
       "t": "$x = 0.48$",
       "fb": "Divide by $0.4$, do not multiply.",
       "ok": false,
       "y": "Multiplied by the coefficient instead of dividing."
      },
      {
       "t": "$x = 0.8$",
       "fb": "Subtracting does not undo multiplying.",
       "ok": false,
       "y": "Subtracted a number that is multiplying."
      }
     ],
     "sol": [
      {
       "p": "Here $x$ is multiplied by a decimal. Undo that with a division."
      },
      {
       "w": "$x = \\dfrac{1.2}{0.4} = 3$",
       "r": "Divide both sides by $0.4$."
      },
      {
       "k": "Four tenths of $3$ is $1.2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e1-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A number puzzle",
     "stem": "",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "I think of a number, divide it by $3$, then subtract $7$. The result is $-2$. Write an equation and find the number.",
       "sol": [
        {
         "p": "Turn the puzzle into an equation in the order it is told, then undo the steps from the end."
        },
        {
         "w": "$\\dfrac{n}{3} - 7 = -2$",
         "r": "Let $n$ be the number, and write each step of the puzzle.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{n}{3} = 5$",
         "r": "Add $7$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$n = 15$",
         "r": "Multiply both sides by $3$.",
         "m": "A1"
        },
        {
         "k": "A third of $15$ is $5$, and $5 - 7 = -2$."
        }
       ],
       "ans": "$n = 15$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For what value of $k$ is $x = 6$ a solution of $kx - 4 = 20$?",
       "sol": [
        {
         "p": "This time $x$ is known and $k$ is not. Put the value of $x$ in first."
        },
        {
         "w": "$6k - 4 = 20$",
         "r": "Substitute $x = 6$ into the equation.",
         "m": "M1"
        },
        {
         "w": "$k = 4$",
         "r": "Add $4$ to both sides, then divide by $6$.",
         "m": "A1"
        },
        {
         "k": "The equation $4x - 4 = 20$ does have the solution $6$."
        }
       ],
       "ans": "$k = 4$"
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
   "title": "Multi-step equations",
   "skills": "Solving multi-step equations",
   "topic": "Solving equations",
   "uses": [
    1
   ],
   "goal": "Expand brackets and collect like terms before solving.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e1-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which is a correct first step for $3(x + 4) - x = 20$?",
     "opts": [
      {
       "t": "$2x(x + 4) = 20$",
       "fb": "The $-x$ cannot join the $3$ outside the bracket.",
       "ok": false,
       "y": "Combined a term outside the bracket with the number in front of it."
      },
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
     "id": "e1-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $-2(x - 5) = -2x - 10$. What is wrong?",
     "opts": [
      {
       "t": "The bracket should be removed with no change",
       "fb": "Each term must be multiplied by $-2$.",
       "ok": false,
       "y": "Dropped the multiplier altogether."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Try $x = 0$: the left side is $10$, the right side is $-10$.",
       "ok": false,
       "y": "Accepted the line without testing it with a number."
      },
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
     "id": "e1-p2-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation is the same as $5x - 2x + 7 = 22$?",
     "opts": [
      {
       "t": "$10x = 22$",
       "fb": "$x$ terms and numbers cannot be combined.",
       "ok": false,
       "y": "Combined terms that are not alike."
      },
      {
       "t": "$7x + 7 = 22$",
       "fb": "The $2x$ is subtracted, not added.",
       "ok": false,
       "y": "Added the $x$ terms when one of them is subtracted."
      },
      {
       "t": "$3x + 7 = 22$",
       "fb": "$5x - 2x = 3x$.",
       "ok": true
      },
      {
       "t": "$3x = 29$",
       "fb": "$7$ must be subtracted from both sides, not added.",
       "ok": false,
       "y": "Moved $7$ across without changing what is done to it."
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
     "id": "e1-p2-f1",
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
     "id": "e1-p2-f2",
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
     "id": "e1-p2-m4",
     "type": "mcq",
     "kind": "Fractions",
     "stem": "What is the solution of $\\dfrac{1}{2}(x - 8) = \\dfrac{1}{4}x$?",
     "opts": [
      {
       "t": "$x = 32$",
       "fb": "Multiply every term by $4$: $2x - 16 = x$.",
       "ok": false,
       "y": "Multiplied by $4$ and then lost the sign."
      },
      {
       "t": "$x = 8$",
       "fb": "The left side is then $0$.",
       "ok": false,
       "y": "Stopped where one side is zero and the other is not."
      },
      {
       "t": "$x = \\dfrac{32}{3}$",
       "fb": "Subtract the $x$ terms, do not add them.",
       "ok": false,
       "y": "Added the two $x$ terms when one had to be subtracted."
      },
      {
       "t": "$x = 16$",
       "fb": "$\\tfrac12(8) = 4$ and $\\tfrac14(16) = 4$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Clear the fractions first by multiplying every term by the larger denominator."
      },
      {
       "w": "$2(x - 8) = x$",
       "r": "Multiply both sides by $4$."
      },
      {
       "w": "$x = 16$",
       "r": "Multiply out and collect the $x$ terms.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ multiplies $x$ and $-8$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "Half of $8$ and a quarter of $16$ are both $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e1-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A perimeter",
     "stem": "A rectangle is $5$ cm longer than it is wide.\n\n[[geo auto | poly 0,0 14,0 14,9 0,9 | side 14,0 0,0 w + 5 | side 14,9 14,0 w]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Its perimeter is $46$ cm. Find its width.",
       "sol": [
        {
         "p": "The perimeter goes round all four sides. The labels give each side in terms of $w$."
        },
        {
         "w": "$2w + 2(w + 5) = 46$",
         "r": "Let $w$ be the width, and write the perimeter.",
         "m": "M1",
         "rules": [
          [
           "Perimeter of a rectangle",
           "$P = 2(l + w)$",
           "$l = w + 5$"
          ]
         ],
         "y": "Going once round the rectangle passes two lengths and two widths."
        },
        {
         "w": "$4w + 10 = 46$, so $4w = 36$",
         "r": "Expand, collect like terms and subtract $10$.",
         "m": "M1"
        },
        {
         "w": "$w = 9$ cm",
         "r": "Divide by $4$.",
         "m": "A1"
        },
        {
         "k": "The sides $9$ and $14$ give a perimeter of $46$ cm."
        }
       ],
       "ans": "$9$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A second rectangle has the same perimeter but is a square. Find its area.",
       "sol": [
        {
         "p": "A square has four equal sides, so the perimeter gives the side."
        },
        {
         "w": "Side $= \\dfrac{46}{4} = 11.5$ cm",
         "r": "Divide the perimeter by $4$.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 150 140 | poly 0,0 4,0 4,4 0,4 | side 4,0 0,0 11.5 cm | side 4,4 4,0 11.5 cm | name 2,2 ?]]",
         "c": "A square splits the $46$ cm into four equal sides."
        },
        {
         "w": "Area $= 11.5^2 = 132.25$ cm²",
         "r": "Square the side.",
         "m": "A1"
        },
        {
         "k": "It is a little more than the rectangle's $9 \\times 14 = 126$ cm²."
        }
       ],
       "ans": "$132.25$ cm²"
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
   "title": "Variables on both sides",
   "skills": "Solving equations with variables on both sides",
   "topic": "Solving equations",
   "uses": [
    2
   ],
   "goal": "Move the variable to one side, and spot equations with no solution or with every number as a solution.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e1-p3-m1",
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
       "t": "Subtract $5x$ from both sides",
       "fb": "This puts the variable on one side only.",
       "ok": true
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
     "id": "e1-p3-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Solving $4x + 1 = 4x - 3$ gives $1 = -3$. What does this mean?",
     "opts": [
      {
       "t": "Every number is a solution",
       "fb": "That happens when the statement is true, such as $1 = 1$.",
       "ok": false,
       "y": "Mixed up a false statement with one that is always true."
      },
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
     "id": "e1-p3-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation is true for every value of $x$?",
     "opts": [
      {
       "t": "$2(x + 5) = 2x + 10$",
       "fb": "Both sides are the same expression.",
       "ok": true
      },
      {
       "t": "$x + 2 = 2x$",
       "fb": "This has only $x = 2$.",
       "ok": false,
       "y": "Picked an equation that holds at just one value."
      },
      {
       "t": "$2(x + 5) = 2x + 5$",
       "fb": "This has no solution.",
       "ok": false,
       "y": "Expanded only one of the terms in the bracket."
      },
      {
       "t": "$2x + 5 = x + 5$",
       "fb": "This has only $x = 0$.",
       "ok": false,
       "y": "An equation with a single solution was taken to be always true."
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
     "id": "e1-p3-f1",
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
     "id": "e1-p3-f2",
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
     "id": "e1-p3-m4",
     "type": "mcq",
     "kind": "Fractions on both sides",
     "stem": "What is the solution of $\\dfrac{5}{3}w - 6 = \\dfrac{2}{3}w$?",
     "opts": [
      {
       "t": "$w = \\dfrac{18}{7}$",
       "fb": "The $w$ terms are subtracted, not added.",
       "ok": false,
       "y": "Added the $w$ terms instead of subtracting."
      },
      {
       "t": "$w = 2$",
       "fb": "Subtract the fractions: $\\tfrac53 - \\tfrac23 = 1$.",
       "ok": false,
       "y": "Subtracted the fractions wrongly."
      },
      {
       "t": "$w = -6$",
       "fb": "Add $6$ to both sides.",
       "ok": false,
       "y": "Added $6$ on one side only."
      },
      {
       "t": "$w = 6$",
       "fb": "$\\tfrac53 w - \\tfrac23 w = w$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Bring both $w$ terms to the same side. Their fractions have the same denominator."
      },
      {
       "w": "$w - 6 = 0$",
       "r": "Subtract $\\dfrac23 w$ from both sides."
      },
      {
       "w": "$w = 6$",
       "r": "Add $6$."
      },
      {
       "k": "Substituting $w = 6$ gives $4$ on the left and $4$ on the right."
      }
     ],
     "marks": 1
    },
    {
     "id": "e1-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "How many solutions",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $5(x - 2) + 4 = 5x - 6$. How many solutions are there?",
       "sol": [
        {
         "p": "Simplify the left side fully, then compare it with the right side."
        },
        {
         "w": "$5x - 10 + 4 = 5x - 6$",
         "r": "Multiply out the bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$5$ multiplies $x$ and $-2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$5x - 6 = 5x - 6$",
         "r": "Combine $-10 + 4$.",
         "m": "M1"
        },
        {
         "w": "Infinitely many solutions",
         "r": "The two sides are identical.",
         "m": "R1"
        },
        {
         "k": "At $x = 0$ and at $x = 2$ the two sides agree."
        }
       ],
       "ans": "All real numbers"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Change one number on the right side so that the equation has no solution.",
       "sol": [
        {
         "p": "No solution means the $x$ terms cancel and leave a false statement."
        },
        {
         "w": "Keep $5x$ and change the $-6$, for example to $5x - 1$",
         "r": "The $x$ terms must match and the numbers must differ.",
         "m": "M1"
        },
        {
         "w": "$-6 = -1$ is false, so there is no solution",
         "r": "Subtract $5x$ from both sides to check.",
         "m": "R1"
        },
        {
         "k": "The left side is then always $5$ less than the right."
        }
       ],
       "ans": "For example, $5x - 1$"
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
   "title": "Rewriting equations and formulas",
   "skills": "Rewriting equations and formulas",
   "topic": "Solving equations",
   "uses": [
    1
   ],
   "goal": "Solve a formula for any one of its letters.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e1-p4-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To solve $y = mx + b$ for $x$, what is the first step?",
     "opts": [
      {
       "t": "Multiply both sides by $b$",
       "fb": "$b$ is added, not divided.",
       "ok": false,
       "y": "Treated the added term as a divisor."
      },
      {
       "t": "Divide both sides by $y$",
       "fb": "$y$ is not attached to $x$.",
       "ok": false,
       "y": "Moved the wrong letter off the right side."
      },
      {
       "t": "Subtract $b$ from both sides",
       "fb": "Undo the addition before the multiplication.",
       "ok": true
      },
      {
       "t": "Subtract $m$ from both sides",
       "fb": "$m$ multiplies $x$, it is not added.",
       "ok": false,
       "y": "Treated the multiplier of $x$ as if it were added."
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
     "id": "e1-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $P = 2l + 2w$ for $l$ and writes $l = P - 2w$. What is missing?\n\n[[geo auto | poly 0,0 8,0 8,5 0,5 | side 8,0 0,0 l | side 8,5 8,0 w]]",
     "opts": [
      {
       "t": "Divide the whole right side by $2$",
       "fb": "$2l = P - 2w$, so $l = \\dfrac{P - 2w}{2}$.",
       "ok": true
      },
      {
       "t": "Divide only $P$ by $2$",
       "fb": "Both terms must be divided by $2$.",
       "ok": false,
       "y": "Divided just one of the two terms on the right."
      },
      {
       "t": "Nothing is missing",
       "fb": "$l$ still has a coefficient of $2$ before this step.",
       "ok": false,
       "y": "Stopped one step early."
      },
      {
       "t": "Add $2w$ instead of subtracting",
       "fb": "$2w$ is added to $2l$, so subtract it.",
       "ok": false,
       "y": "Added a term that should be removed by subtraction."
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
     "id": "e1-p4-m3",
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
       "t": "$t = \\dfrac{d}{r}$",
       "fb": "Divide both sides by $r$.",
       "ok": true
      },
      {
       "t": "$t = dr$",
       "fb": "This multiplies instead of dividing.",
       "ok": false,
       "y": "Multiplied by $r$ instead of dividing."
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
     "id": "e1-p4-f1",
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
     "id": "e1-p4-f2",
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
     "id": "e1-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Temperature formula",
     "stem": "The formula $F = \\dfrac{9}{5}C + 32$ converts Celsius to Fahrenheit.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve the formula for $C$.",
       "sol": [
        {
         "p": "Peel away what is done to $C$, starting with the last operation."
        },
        {
         "w": "$F - 32 = \\dfrac95 C$",
         "r": "Subtract $32$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Celsius to Fahrenheit",
           "$F = \\dfrac95 C + 32$",
           "the formula being rearranged"
          ]
         ],
         "y": "A step of $5$ degrees Celsius is a step of $9$ degrees Fahrenheit, and water freezes at $0$ and $32$."
        },
        {
         "w": "$5(F - 32) = 9C$",
         "r": "Multiply both sides by $5$.",
         "m": "M1"
        },
        {
         "w": "$C = \\dfrac59(F - 32)$",
         "r": "Divide both sides by $9$.",
         "m": "A1"
        },
        {
         "k": "With $F = 32$ this gives $C = 0$, the freezing point."
        }
       ],
       "ans": "$C = \\dfrac59(F - 32)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $C$ when $F = 68$.",
       "sol": [
        {
         "p": "Use the rearranged form from (a), so no solving is needed."
        },
        {
         "w": "$C = \\dfrac59(68 - 32)$",
         "r": "Substitute $F = 68$.",
         "m": "M1",
         "rules": [
          [
           "Celsius to Fahrenheit",
           "$F = \\dfrac95 C + 32$",
           "solved for $C$"
          ]
         ],
         "y": "A step of $5$ degrees Celsius is a step of $9$ degrees Fahrenheit, and water freezes at $0$ and $32$."
        },
        {
         "w": "$C = 20$",
         "r": "Work out $\\tfrac59 \\times 36$.",
         "m": "A1"
        },
        {
         "k": "Going back, $\\tfrac95 (20) + 32 = 68$."
        }
       ],
       "ans": "$20^\\circ$C"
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
   "id": "e1-a-s-m1",
   "type": "mcq",
   "kind": "Solve",
   "stem": "The solution of $\\dfrac{x}{4} + 7 = 3$ is",
   "opts": [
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
    },
    {
     "t": "$x = -1$",
     "fb": "After subtracting $7$, multiply by $4$, do not divide.",
     "ok": false,
     "y": "Used division where multiplication was needed."
    },
    {
     "t": "$x = \\dfrac52$",
     "fb": "Both operations have been undone the wrong way.",
     "ok": false,
     "y": "Reversed both operations in the wrong way."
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
   "id": "e1-a-s-m2",
   "type": "mcq",
   "kind": "Solve",
   "stem": "What is the solution of $4(2x - 3) - 3x = 18$?",
   "opts": [
    {
     "t": "$x = \\dfrac{30}{11}$",
     "fb": "The $3x$ is subtracted from $8x$, not added.",
     "ok": false,
     "y": "Added the $x$ terms when one is subtracted."
    },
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
   "id": "e1-a-s-m3",
   "type": "mcq",
   "kind": "No solution",
   "stem": "Which equation has no solution?",
   "opts": [
    {
     "t": "$3(x + 2) = 3x + 6$",
     "fb": "Every value of $x$ makes it true.",
     "ok": false,
     "y": "This is true for every value of $x$."
    },
    {
     "t": "$3(x + 2) = 3x + 2$",
     "fb": "It gives $6 = 2$, which is never true.",
     "ok": true
    },
    {
     "t": "$3x + 2 = x + 2$",
     "fb": "Its solution is $x = 0$.",
     "ok": false,
     "y": "This has a single solution, zero."
    },
    {
     "t": "$3x + 6 = 2x$",
     "fb": "Its solution is $x = -6$.",
     "ok": false,
     "y": "This also has a single solution, a negative one."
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
   "id": "e1-a-s-m4",
   "type": "mcq",
   "kind": "Rearrange",
   "stem": "Which is $2x + 5y = 20$ solved for $y$?",
   "opts": [
    {
     "t": "$y = 4 - \\dfrac25 x$",
     "fb": "Subtract $2x$, then divide every term by $5$.",
     "ok": true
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
     "t": "$y = 4 - 2x$",
     "fb": "The $2x$ must be divided by $5$ too.",
     "ok": false,
     "y": "Divided only the constant by $5$."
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
   "id": "e1-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Phone bill",
   "stem": "A phone plan costs $250$ baht a month plus $3$ baht for each minute of calls. One month the bill is $520$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation for the number of minutes, $m$.",
     "sol": [
      {
       "p": "The bill has one fixed part and one part that grows with the minutes."
      },
      {
       "f": "[[geo auto 290 100 | poly 0,0 4.3,0 4.3,1.2 0,1.2 | name 2.15,0.6 250 | part 4.3,0 9,0 9,1.2 4.3,1.2 | name 6.65,0.6 3m | dim 0,1.2 9,1.2 520 baht | seg 4.5,2.288 4.5,2.288]]",
       "c": "The fixed cost and the cost of the calls make the whole bill."
      },
      {
       "w": "Cost of calls $= 3m$",
       "r": "Multiply the price of one minute by the number of minutes.",
       "m": "M1"
      },
      {
       "w": "$250 + 3m = 520$",
       "r": "Add the monthly fee and set the total equal to the bill.",
       "m": "A1"
      },
      {
       "k": "With no calls the bill would be $250$ baht, the monthly fee."
      }
     ],
     "ans": "$250 + 3m = 520$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve the equation.",
     "sol": [
      {
       "p": "Remove the fixed fee first, then share out what is left."
      },
      {
       "w": "$3m = 270$",
       "r": "Subtract $250$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$m = 90$",
       "r": "Divide both sides by $3$.",
       "m": "A1"
      },
      {
       "k": "Ninety minutes cost $270$ baht, and the fee brings it to $520$."
      }
     ],
     "ans": "$90$ minutes"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e1-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A triangle",
   "stem": "The sides of a triangle are $x$ cm, $(2x - 1)$ cm and $(x + 5)$ cm. The perimeter is $40$ cm.\n\n[[geo auto | poly 0,0 17,0 6,7 | side 17,0 0,0 (2x − 1) cm | side 6,7 17,0 (x + 5) cm | side 0,0 6,7 x cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "The perimeter is the sum of the three sides shown."
      },
      {
       "w": "$x + (2x - 1) + (x + 5) = 40$",
       "r": "Add the three sides and set the sum equal to the perimeter.",
       "m": "M1"
      },
      {
       "w": "$4x + 4 = 40$",
       "r": "Collect the like terms.",
       "m": "M1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$x + 2x + x = 4x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$x = 9$",
       "r": "Subtract $4$, then divide by $4$.",
       "m": "A1"
      },
      {
       "k": "The sides $9$, $17$ and $14$ add to $40$."
      }
     ],
     "ans": "$x = 9$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the length of the longest side.",
     "sol": [
      {
       "p": "Turn each expression into a length before comparing."
      },
      {
       "f": "[[geo auto 260 150 | poly 0,0 17,0 5.647,7.007 | side 17,0 0,0 17 cm | side 5.647,7.007 17,0 14 cm | side 0,0 5.647,7.007 9 cm]]",
       "c": "Put $x = 9$ into each side."
      },
      {
       "w": "$9$, $17$ and $14$, so the longest side is $17$ cm",
       "r": "Put $x = 9$ into each side.",
       "m": "A1"
      },
      {
       "k": "Seventeen is less than $9 + 14$, so the triangle can be drawn."
      }
     ],
     "ans": "$17$ cm"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "e1-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Two data plans",
   "stem": "Plan A costs $199$ baht plus $2$ baht for each GB of data. Plan B costs $99$ baht plus $12$ baht for each GB.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "For how many GB do the two plans cost the same?",
     "sol": [
      {
       "p": "Each plan's cost is a fixed fee plus a price per GB. Set the two costs equal."
      },
      {
       "w": "$199 + 2g = 99 + 12g$",
       "r": "Let $g$ be the number of GB, and set the costs equal.",
       "m": "M1"
      },
      {
       "w": "$100 = 10g$",
       "r": "Subtract $2g$ and $99$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$g = 10$",
       "r": "Divide both sides by $10$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 16 0 300 | fn 199+2*x | fd 99+12*x | pt 10,219 se (10, 219) | xl g, data (GB) | yl cost (baht)]]",
       "c": "Plan A is the solid line and Plan B is the dashed line."
      },
      {
       "k": "At $10$ GB both plans charge $219$ baht."
      }
     ],
     "ans": "$10$ GB"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Which plan is cheaper for $14$ GB?",
     "sol": [
      {
       "p": "Work out both bills for the same amount of data."
      },
      {
       "w": "Plan A: $199 + 2(14) = 227$. Plan B: $99 + 12(14) = 267$. Plan A is cheaper.",
       "r": "Substitute $g = 14$ into both costs.",
       "m": "A1"
      },
      {
       "k": "Past $10$ GB the flatter line, Plan A, stays below."
      }
     ],
     "ans": "Plan A"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "e1-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Perimeter formula",
   "stem": "The perimeter of a rectangle is $P = 2(l + w)$.\n\n[[geo auto 240 150 | poly 0,0 9,0 9,6 0,6 | side 9,0 0,0 l | side 9,6 9,0 w]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve the formula for $w$.",
     "sol": [
      {
       "p": "The letter $w$ is inside a bracket that is doubled. Undo the doubling, or multiply out."
      },
      {
       "h": "Method 1: Divide first"
      },
      {
       "w": "$\\dfrac{P}{2} = l + w$",
       "r": "Divide both sides by $2$.",
       "m": "M1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "the formula being rearranged"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "w": "$w = \\dfrac{P}{2} - l$",
       "r": "Subtract $l$ from both sides.",
       "m": "A1"
      },
      {
       "h": "Method 2: Multiply out first"
      },
      {
       "w": "$P - 2l = 2w$",
       "r": "Multiply out the bracket, then subtract $2l$.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2(l + w) = 2l + 2w$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$w = \\dfrac{P - 2l}{2}$",
       "r": "Divide both sides by $2$.",
       "m": "A1"
      },
      {
       "k": "A $5$ by $3$ rectangle has $P = 16$, and $8 - 5 = 3$."
      }
     ],
     "ans": "$w = \\dfrac{P}{2} - l$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A rectangle has perimeter $54$ cm and length $16$ cm. Find its width.",
     "sol": [
      {
       "p": "Use the result of (a) with the numbers given."
      },
      {
       "w": "$w = \\dfrac{54}{2} - 16$",
       "r": "Substitute $P = 54$ and $l = 16$.",
       "m": "M1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "solved for $w$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "w": "$w = 11$ cm",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "Twice $16 + 11$ is $54$ cm."
      }
     ],
     "ans": "$11$ cm"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "e1-a-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "Angles and sides",
   "stem": "A quadrilateral has angles $x^\\circ$, $2x^\\circ$, $(x + 20)^\\circ$ and $100^\\circ$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $x$. The angles of a quadrilateral add to $360^\\circ$.",
     "sol": [
      {
       "p": "One fact about quadrilaterals turns the four angles into an equation."
      },
      {
       "f": "[[geo auto 240 180 | poly 0,0 7,0 6.3,4 1.9,3.3 | name 1,0.6 x° | name 5.9,0.7 (x + 20)° | name 5.4,3.2 100° | name 2.5,2.7 2x°]]",
       "c": "Label the four angles. Not to scale."
      },
      {
       "w": "$x + 2x + (x + 20) + 100 = 360$",
       "r": "Set the sum of the angles equal to $360$.",
       "m": "M1",
       "rules": [
        [
         "Angle sum of a quadrilateral",
         "$A + B + C + D = 360^\\circ$",
         "angles $x$, $2x$, $x + 20$ and $100$ degrees"
        ]
       ],
       "y": "One diagonal cuts the shape into two triangles, and each holds $180^\\circ$."
      },
      {
       "w": "$4x = 240$, so $x = 60$",
       "r": "Collect like terms, subtract $120$, then divide by $4$.",
       "m": "A1"
      },
      {
       "k": "The angles $60$, $120$, $80$ and $100$ total $360$."
      }
     ],
     "ans": "$x = 60$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the largest angle.",
     "sol": [
      {
       "p": "Evaluate every angle that contains $x$ before picking the biggest."
      },
      {
       "w": "$2x = 120^\\circ$",
       "r": "The angles are $60^\\circ$, $120^\\circ$, $80^\\circ$ and $100^\\circ$.",
       "m": "A1"
      },
      {
       "k": "No other angle passes $100^\\circ$."
      }
     ],
     "ans": "$120^\\circ$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The angles of a polygon with $n$ sides add to $S = 180(n - 2)$ degrees. Solve for $n$, then find $n$ when $S = 1260$.",
     "sol": [
      {
       "p": "Treat $S$ as known and peel away what surrounds $n$."
      },
      {
       "w": "$\\dfrac{S}{180} = n - 2$",
       "r": "Divide both sides by $180$.",
       "m": "M1",
       "rules": [
        [
         "Angle sum of a polygon",
         "$S = 180^\\circ (n - 2)$",
         "the formula being rearranged"
        ]
       ],
       "y": "Diagonals from one corner cut a shape with $n$ sides into $n - 2$ triangles."
      },
      {
       "w": "$n = \\dfrac{S}{180} + 2$",
       "r": "Add $2$ to both sides.",
       "m": "A1"
      },
      {
       "w": "$n = \\dfrac{1260}{180} + 2 = 9$",
       "r": "Substitute $S = 1260$.",
       "m": "A1"
      },
      {
       "k": "Nine sides make $7$ triangles, and $7 \\times 180 = 1260$."
      }
     ],
     "ans": "$n = \\dfrac{S}{180} + 2$; $9$ sides"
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
   "id": "e1-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Two bike shops",
   "stem": "Shop A rents a bike for $150$ baht plus $40$ baht an hour. Shop B has no fixed fee and charges $60$ baht an hour.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "After how many hours do the two shops cost the same?",
     "sol": [
      {
       "p": "Write each shop's charge in terms of the hours, then find when they match."
      },
      {
       "f": "[[plot 0 12 0 750 | step 2 150 | fn 150+40*x | fd 60*x | pt 7.5,450 se (?, 450) | tag 3,270 nw A | tag 3,180 se B | xl hours h | yl cost (baht)]]",
       "c": "Let $h$ be the hours. The costs are the same where the lines cross."
      },
      {
       "w": "$150 + 40h = 60h$",
       "r": "Let $h$ be the number of hours, and set the costs equal.",
       "m": "M1"
      },
      {
       "w": "$150 = 20h$",
       "r": "Subtract $40h$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$h = 7.5$",
       "r": "Divide both sides by $20$.",
       "m": "A1"
      },
      {
       "k": "Both shops charge $450$ baht for $7.5$ hours."
      }
     ],
     "ans": "$7.5$ hours"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Which shop is cheaper for a $5$ hour rental?",
     "sol": [
      {
       "p": "Compare the two totals for five hours."
      },
      {
       "w": "Shop A: $150 + 40(5) = 350$. Shop B: $60(5) = 300$. Shop B is cheaper.",
       "r": "Substitute $h = 5$ into both costs.",
       "m": "A1"
      },
      {
       "k": "Five hours is short of $7.5$, where the fixed fee has not yet paid off."
      }
     ],
     "ans": "Shop B"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "You have $510$ baht. Which shop lets you rent for longer, and for how long?",
     "sol": [
      {
       "p": "The money is fixed now, so solve each cost equation for the hours."
      },
      {
       "f": "[[plot 0 12 0 750 | step 2 150 | fn 150+40*x | fd 60*x | ha 510 | pt 8.5,510 nw B | pt 9,510 se A | xl hours | yl cost (baht)]]",
       "c": "Go across at $510$ baht. The line for shop A is met later."
      },
      {
       "w": "A: $150 + 40h = 510$ gives $h = 9$. B: $60h = 510$ gives $h = 8.5$.",
       "r": "Set each cost equal to $510$ and solve.",
       "m": "M1"
      },
      {
       "w": "Shop A, for $9$ hours",
       "r": "$9$ hours is longer than $8.5$ hours.",
       "m": "A1"
      },
      {
       "k": "Nine hours at Shop B would cost $540$ baht, more than you have."
      }
     ],
     "ans": "Shop A, $9$ hours"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    1
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "e1-b-s-m1",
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
   "id": "e1-b-s-m2",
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
     "t": "$13 - 2x = 1$",
     "fb": "$-2 \\times (-4) = +8$, and $5 + 8 = 13$.",
     "ok": true
    },
    {
     "t": "$3x - 12 = 1$",
     "fb": "The $5 - 2$ cannot be done before the bracket is multiplied.",
     "ok": false,
     "y": "Combined numbers before removing the bracket."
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
   "id": "e1-b-s-m3",
   "type": "mcq",
   "kind": "Missing number",
   "stem": "For which value of $n$ is $2(2x + 3) = 4x + n$ true for every value of $x$?",
   "opts": [
    {
     "t": "$n = 2$",
     "fb": "The two sides must have the same constant, which is $2 \\times 3$.",
     "ok": false,
     "y": "Matched the constant without expanding."
    },
    {
     "t": "$n = 6$",
     "fb": "Both sides are then $4x + 6$.",
     "ok": true
    },
    {
     "t": "$n = 3$",
     "fb": "The $2$ multiplies the $3$ as well.",
     "ok": false,
     "y": "Multiplied only the $x$ term by $2$."
    },
    {
     "t": "$n = 0$",
     "fb": "Then $6 = 0$, so there is no solution.",
     "ok": false,
     "y": "Made the constants differ, which leaves no value of $x$."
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
   "id": "e1-b-s-m4",
   "type": "mcq",
   "kind": "Work backward",
   "stem": "A formula was solved for $b$, and the result is $b = \\dfrac{2A}{h}$. The original formula could be",
   "opts": [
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
    },
    {
     "t": "$A = \\dfrac{2h}{b}$",
     "fb": "This gives $b = \\dfrac{2h}{A}$.",
     "ok": false,
     "y": "This puts $b$ in a denominator."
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
   "id": "e1-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Find the mistake",
   "stem": "A student solves $5 - \\dfrac{x}{3} = 11$ like this.\n\n| Line ¦ Working |\n| 1 ¦ $-\\dfrac{x}{3} = 6$ |\n| 2 ¦ $x = 18$ |",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Which line is wrong? Explain the mistake.",
     "sol": [
      {
       "p": "Check each line against the one before it."
      },
      {
       "w": "Line 2 is wrong",
       "r": "Line 1 comes from subtracting $5$ from both sides, which is correct.",
       "m": "A1"
      },
      {
       "w": "Both sides must be multiplied by $-3$, not by $3$",
       "r": "The fraction has a minus sign in front of it.",
       "m": "R1"
      },
      {
       "k": "With $x = 18$ the left side would be $-1$, not $11$."
      }
     ],
     "ans": "Line 2"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the correct solution and check it.",
     "sol": [
      {
       "p": "Start again from the correct line and multiply by the right number."
      },
      {
       "w": "$x = 6 \\times (-3) = -18$",
       "r": "Multiply both sides of line 1 by $-3$.",
       "m": "A1"
      },
      {
       "w": "$5 - \\dfrac{-18}{3} = 5 + 6 = 11$",
       "r": "Substitute $x = -18$ into the equation to check it.",
       "m": "R1"
      },
      {
       "k": "The sign is right, because taking away a negative quantity raises $5$."
      }
     ],
     "ans": "$x = -18$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e1-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A mean",
   "stem": "The mean of the three numbers $x + 2$, $3x$ and $2(x + 2)$ is $12$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "The mean is the total divided by how many numbers there are."
      },
      {
       "w": "$\\dfrac{(x + 2) + 3x + 2(x + 2)}{3} = 12$",
       "r": "Add the three numbers and divide by $3$.",
       "m": "M1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "three values"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "$6x + 6 = 36$",
       "r": "Multiply both sides by $3$, then collect like terms.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2(x + 2) = 2x + 4$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x = 5$",
       "r": "Subtract $6$, then divide by $6$.",
       "m": "A1"
      },
      {
       "k": "The numbers $7$, $15$, $14$ total $36$, and a third of that is $12$."
      }
     ],
     "ans": "$x = 5$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Write the largest of the three numbers.",
     "sol": [
      {
       "p": "Work out all three numbers first."
      },
      {
       "w": "$7$, $15$ and $14$, so the largest is $15$",
       "r": "Put $x = 5$ into each expression.",
       "m": "A1"
      },
      {
       "k": "A largest value above the mean of $12$ makes sense."
      }
     ],
     "ans": "$15$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "e1-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Savings",
   "stem": "Mia has $600$ baht and saves $50$ baht each week. Nate has $1200$ baht and spends $25$ baht each week.\n\n| Week ¦ $0$ ¦ $1$ ¦ $2$ |\n| Mia ¦ $600$ ¦ $650$ ¦ $700$ |\n| Nate ¦ $1200$ ¦ $1175$ ¦ $1150$ |",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "After how many weeks do they have the same amount?",
     "sol": [
      {
       "p": "One saves and one spends, so the gap between them closes every week."
      },
      {
       "h": "Method 1: Solve an equation"
      },
      {
       "f": "[[plot 0 14 0 1400 | step 2 200 | fn 600+50*x | fd 1200-25*x | pt 8,1000 s (?, 1000) | tag 2,700 se Mia | tag 2,1150 ne Nate | xl weeks w | yl baht]]",
       "c": "Let $w$ be the weeks. One line goes up and the other goes down. They meet when the amounts are equal."
      },
      {
       "w": "$600 + 50w = 1200 - 25w$",
       "r": "Let $w$ be the number of weeks, and set the amounts equal.",
       "m": "M1"
      },
      {
       "w": "$75w = 600$",
       "r": "Add $25w$ to both sides and subtract $600$.",
       "m": "M1"
      },
      {
       "w": "$w = 8$",
       "r": "Divide both sides by $75$.",
       "m": "A1"
      },
      {
       "h": "Method 2: Close the gap"
      },
      {
       "w": "Gap now: $1200 - 600 = 600$ baht",
       "r": "Subtract Mia's amount from Nate's amount.",
       "m": "M1"
      },
      {
       "w": "The gap shrinks by $50 + 25 = 75$ baht each week",
       "r": "Add what Mia saves to what Nate spends.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{600}{75} = 8$ weeks",
       "r": "Divide the gap by the change each week.",
       "m": "A1"
      },
      {
       "k": "After $8$ weeks Mia has gained $400$ and Nate has lost $200$, and both hold $1000$ baht."
      }
     ],
     "ans": "$8$ weeks"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How much does each have then?",
     "sol": [
      {
       "p": "Put the number of weeks into either person's amount."
      },
      {
       "w": "$600 + 50(8) = 1000$ baht",
       "r": "Substitute $w = 8$.",
       "m": "A1"
      },
      {
       "k": "Nate's side agrees: $1200 - 25(8) = 1000$."
      }
     ],
     "ans": "$1000$ baht"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "e1-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Simple interest",
   "stem": "Simple interest is $I = Prt$, where $P$ is the amount, $r$ is the yearly rate and $t$ is the time in years.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve the formula for $t$.",
     "sol": [
      {
       "p": "In $I = Prt$ the letter $t$ is multiplied by both $P$ and $r$."
      },
      {
       "w": "$\\dfrac{I}{Pr} = t$",
       "r": "Divide both sides by $Pr$.",
       "m": "M1",
       "rules": [
        [
         "Simple interest",
         "$I = Prt$",
         "the formula being rearranged"
        ]
       ],
       "y": "Each year earns the fraction $r$ of the amount $P$, and there are $t$ equal years."
      },
      {
       "w": "$t = \\dfrac{I}{Pr}$",
       "r": "Write $t$ on the left.",
       "m": "A1"
      },
      {
       "k": "Multiplying the result by $Pr$ gives back $I$."
      }
     ],
     "ans": "$t = \\dfrac{I}{Pr}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "An amount of $3000$ baht earns $360$ baht of interest at $4\\%$ a year. For how many years?",
     "sol": [
      {
       "p": "Write the percentage as a decimal, then use the result of (a)."
      },
      {
       "w": "$t = \\dfrac{360}{3000 \\times 0.04}$",
       "r": "Substitute $I = 360$, $P = 3000$ and $r = 0.04$.",
       "m": "M1",
       "rules": [
        [
         "Simple interest",
         "$I = Prt$",
         "solved for $t$"
        ]
       ],
       "y": "Each year earns the fraction $r$ of the amount $P$, and there are $t$ equal years."
      },
      {
       "w": "$t = 3$ years",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "Each year earns $120$ baht, and three years earn $360$."
      }
     ],
     "ans": "$3$ years"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "e1-b-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "Equal perimeters",
   "stem": "A square has sides of $(x + 3)$ cm. A rectangle is $2x$ cm long and $x$ cm wide. They have the same perimeter.\n\n[[geo auto | poly 0,0 9,0 9,9 0,9 | side 9,0 0,0 x + 3 | poly 13,0 25,0 25,6 13,6 | side 25,0 13,0 2x | side 25,6 25,0 x]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "Each perimeter can be written with $x$. Equal perimeters give the equation."
      },
      {
       "w": "$4(x + 3) = 2(2x + x)$",
       "r": "Write both perimeters and set them equal.",
       "m": "M1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$l = 2x$ and $w = x$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "w": "$4x + 12 = 6x$",
       "r": "Multiply out the brackets.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$4(x + 3) = 4x + 12$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x = 6$",
       "r": "Subtract $4x$ from both sides, then divide by $2$.",
       "m": "A1"
      },
      {
       "k": "The square has side $9$ and perimeter $36$, and so does the $12$ by $6$ rectangle."
      }
     ],
     "ans": "$x = 6$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Which shape has the greater area, and by how much?",
     "sol": [
      {
       "p": "The perimeters match but the shapes differ, so work out each area."
      },
      {
       "f": "[[geo auto 320 170 | poly 0,0 9,0 9,9 0,9 | side 9,0 0,0 9 cm | side 9,9 9,0 9 cm | poly 14,0 26,0 26,6 14,6 | side 26,0 14,0 12 cm | side 26,6 26,0 6 cm]]",
       "c": "Put $x = 6$ into each side."
      },
      {
       "w": "Square: $(6 + 3)^2 = 81$ cm²",
       "r": "Multiply the side by itself.",
       "m": "M1"
      },
      {
       "w": "Rectangle: $12 \\times 6 = 72$ cm²",
       "r": "Multiply the length by the width.",
       "m": "M1"
      },
      {
       "w": "The square, by $9$ cm²",
       "r": "Subtract the smaller area from the larger.",
       "m": "A1"
      },
      {
       "k": "For a fixed perimeter the square encloses the most, so it should win."
      }
     ],
     "ans": "The square, by $9$ cm²"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    2
   ],
   "calc": false
  },
  {
   "id": "e1-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Two temperature scales",
   "stem": "The formula $F = \\dfrac95 C + 32$ changes a temperature in degrees Celsius, $C$, into degrees Fahrenheit, $F$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve the formula for $C$.",
     "sol": [
      {
       "p": "Undo the addition and then the multiplication that act on $C$."
      },
      {
       "w": "$F - 32 = \\dfrac95 C$",
       "r": "Subtract $32$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Celsius to Fahrenheit",
         "$F = \\dfrac95 C + 32$",
         "the formula being rearranged"
        ]
       ],
       "y": "A step of $5$ degrees Celsius is a step of $9$ degrees Fahrenheit, and water freezes at $0$ and $32$."
      },
      {
       "w": "$C = \\dfrac59 (F - 32)$",
       "r": "Multiply both sides by $\\dfrac59$.",
       "m": "A1"
      },
      {
       "k": "At $F = 212$ it gives $C = 100$, the boiling point."
      }
     ],
     "ans": "$C = \\dfrac59 (F - 32)$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find $C$ when $F = 77$.",
     "sol": [
      {
       "p": "The rearranged formula gives $C$ directly."
      },
      {
       "w": "$C = \\dfrac59 (77 - 32) = 25$",
       "r": "Substitute $F = 77$.",
       "m": "A1",
       "rules": [
        [
         "Celsius to Fahrenheit",
         "$F = \\dfrac95 C + 32$",
         "solved for $C$"
        ]
       ],
       "y": "A step of $5$ degrees Celsius is a step of $9$ degrees Fahrenheit, and water freezes at $0$ and $32$."
      },
      {
       "k": "Converting back, $\\tfrac95 (25) + 32 = 77$."
      }
     ],
     "ans": "$25$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "At one temperature the number in Fahrenheit is twice the number in Celsius. Find that temperature in Celsius.",
     "sol": [
      {
       "p": "\"Twice\" means $F = 2C$. That leaves a single unknown."
      },
      {
       "w": "$2C = \\dfrac95 C + 32$",
       "r": "Replace $F$ with $2C$ in the formula.",
       "m": "M1",
       "rules": [
        [
         "Celsius to Fahrenheit",
         "$F = \\dfrac95 C + 32$",
         "with $F = 2C$"
        ]
       ],
       "y": "A step of $5$ degrees Celsius is a step of $9$ degrees Fahrenheit, and water freezes at $0$ and $32$."
      },
      {
       "w": "$\\dfrac15 C = 32$",
       "r": "Subtract $\\dfrac95 C$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$C = 160$",
       "r": "Multiply both sides by $5$.",
       "m": "A1"
      },
      {
       "k": "At $160$ degrees Celsius the Fahrenheit value is $320$, exactly double."
      }
     ],
     "ans": "$160^\\circ$C"
    }
   ],
   "marks": 6,
   "pages": [
    4,
    3
   ],
   "calc": false
  }
 ]
};
