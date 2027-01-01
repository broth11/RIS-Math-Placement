window.UNITS=window.UNITS||{};
window.UNITS.b1={
 "id": "b1",
 "no": 1,
 "title": "Linear Equations",
 "pages": [
  {
   "n": 1,
   "title": "One- and two-step equations",
   "skills": "1.01, 1.02",
   "topic": "Solving equations",
   "uses": [],
   "goal": "Undo each operation in the opposite order, doing the same to both sides.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b1-p1-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which first step keeps the numbers simplest when you solve $\\dfrac{x}{4} + 3 = 10$?",
     "opts": [
      {
       "t": "Add $3$ to both sides",
       "fb": "This gives $\\dfrac{x}{4} + 6 = 13$, which does not remove the $3$.",
       "ok": false,
       "y": "Repeated the operation on $x$ instead of undoing it."
      },
      {
       "t": "Multiply only $\\dfrac{x}{4}$ by $4$",
       "fb": "You must multiply every term on both sides, including the $3$ and the $10$.",
       "ok": false,
       "y": "Scaled one term only, so the two sides are no longer equal."
      },
      {
       "t": "Divide both sides by $4$",
       "fb": "The $x$ is already divided by $4$. Multiplication undoes that.",
       "ok": false,
       "y": "Divided again, although $x$ has already been divided by $4$."
      },
      {
       "t": "Subtract $3$ from both sides",
       "fb": "Undo the addition first, then undo the division.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Look at what has been done to $x$: divided by $4$, then $3$ added. Undo the last one first."
      },
      {
       "w": "$\\dfrac{x}{4} + 3 - 3 = 10 - 3$",
       "r": "Subtract $3$ from both sides, because $3$ was added."
      },
      {
       "w": "$\\dfrac{x}{4} = 7$",
       "r": "Now only the division is left."
      },
      {
       "w": "$x = 7 \\times 4 = 28$",
       "r": "Multiply both sides by $4$.",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "both sides are multiplied by $4$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "k": "In the first equation, $28 \\div 4$ is $7$, and $7 + 3 = 10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $5 - 2x = 17$ and writes $2x = 12$, so $x = 6$. What went wrong?",
     "opts": [
      {
       "t": "They should have added $5$ to both sides",
       "fb": "The $5$ is positive, so subtract it.",
       "ok": false,
       "y": "Undid the $+5$ by adding $5$ again, which gives $10 - 2x = 22$."
      },
      {
       "t": "Nothing, $x = 6$ is correct",
       "fb": "$5 - 2(6) = -7$, not $17$.",
       "ok": false,
       "y": "Accepted $x = 6$ without putting it back into the equation."
      },
      {
       "t": "They should have divided by $5$",
       "fb": "The coefficient of $x$ is $-2$.",
       "ok": false,
       "y": "Treated $5$ as the number that multiplies $x$, when it is $-2$."
      },
      {
       "t": "The minus sign in front of $2x$ was lost",
       "fb": "Subtracting $5$ leaves $-2x = 12$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Redo the student's steps one at a time and watch the sign that belongs to the $x$-term."
      },
      {
       "w": "$5 - 2x - 5 = 17 - 5$",
       "r": "Subtract $5$ from both sides."
      },
      {
       "w": "$-2x = 12$",
       "r": "Keep the minus sign with the $2x$."
      },
      {
       "w": "$x = \\dfrac{12}{-2} = -6$",
       "r": "Divide both sides by $-2$.",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "both sides are divided by $-2$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "k": "Put $-6$ into the start: $5 - 2(-6) = 5 + 12 = 17$. The student's $6$ gives $-7$ there."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p1-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation has the solution $x = -4$?",
     "opts": [
      {
       "t": "$9 + 2x = 17$",
       "fb": "Test it: $9 + 2(-4) = 1$.",
       "ok": false,
       "y": "Lost the minus sign in front of $2x$."
      },
      {
       "t": "$-2x = -8$",
       "fb": "A negative divided by a negative is positive.",
       "ok": false,
       "y": "Used the wrong sign for the quotient."
      },
      {
       "t": "$9 - 2x = 17$",
       "fb": "Substitute: $9 - 2(-4) = 9 + 8 = 17$.",
       "ok": true
      },
      {
       "t": "$2x - 9 = 17$",
       "fb": "Here $2x = 26$, so $x$ is positive.",
       "ok": false,
       "y": "Swapped the order of the subtraction."
      }
     ],
     "sol": [
      {
       "p": "You do not have to solve four equations. A solution makes both sides equal, so test $x = -4$ in each one."
      },
      {
       "w": "$9 - 2(-4) = 9 + 8 = 17$",
       "r": "Put $-4$ in place of $x$ in the first equation.",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "$x = -4$ gives $17 = 17$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "k": "Solve it: $-2x = 17 - 9 = 8$, so $x = -4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One step, then two",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$n - 7 = -3$",
       "sol": [
        {
         "p": "$7$ is subtracted from $n$, so add $7$ to undo it."
        },
        {
         "w": "$n = -3 + 7 = 4$",
         "r": "Add $7$ to both sides.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "$c = 7$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "k": "Start at $4$ and count back $7$: you land on $-3$."
        }
       ],
       "ans": "$n = 4$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$-5p = 45$",
       "sol": [
        {
         "p": "$p$ is multiplied by $-5$, so divide by $-5$ to undo it."
        },
        {
         "w": "$p = \\dfrac{45}{-5} = -9$",
         "r": "Divide both sides by $-5$.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "divide by $-5$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "k": "A negative times a negative is positive: $-5 \\times (-9) = 45$."
        }
       ],
       "ans": "$p = -9$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$8k + 11 = -29$",
       "sol": [
        {
         "p": "The $11$ was added last, so undo it first. Then undo the multiplication by $8$."
        },
        {
         "w": "$8k = -29 - 11 = -40$",
         "r": "Subtract $11$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $11$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$k = \\dfrac{-40}{8} = -5$",
         "r": "Divide both sides by $8$.",
         "m": "A1"
        },
        {
         "k": "Work forward from $k = -5$: times $8$ is $-40$, and adding $11$ gives $-29$."
        }
       ],
       "ans": "$k = -5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "b1-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From words to an equation",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an expression for \"seven more than half of the sum of a number $n$ and $3$\".",
       "sol": [
        {
         "p": "Work from the inside of the sentence outward: first the sum, then half of it, then seven more."
        },
        {
         "w": "The sum is $n + 3$, and half of it is $\\tfrac12(n + 3)$",
         "r": "Use brackets, because the whole sum is halved.",
         "m": "M1"
        },
        {
         "w": "$\\tfrac12(n + 3) + 7$",
         "r": "\"Seven more than\" means add $7$ at the end.",
         "m": "A1"
        },
        {
         "k": "Try $n = 5$ in words: the sum is $8$, half is $4$, seven more is $11$. The expression also gives $11$."
        },
        {
         "n": "$\\tfrac12 n + 3 + 7$ is not correct. It halves only the number."
        }
       ],
       "ans": "$\\tfrac12(n + 3) + 7$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The value of the expression is $15$. Find $n$.",
       "sol": [
        {
         "p": "The expression now has a known value. Set them equal, then peel off the layers from the outside in."
        },
        {
         "w": "$\\tfrac12(n + 3) + 7 = 15$",
         "r": "Set the expression equal to $15$.",
         "m": "M1"
        },
        {
         "w": "$\\tfrac12(n + 3) = 8$, so $n + 3 = 16$",
         "r": "Subtract $7$ from both sides, then multiply both sides by $2$.",
         "m": "A1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "both sides are multiplied by $2$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$n = 13$",
         "r": "Subtract $3$ from both sides.",
         "m": "A1"
        },
        {
         "k": "With $13$: the sum is $16$, half of it is $8$, and seven more is $15$."
        }
       ],
       "ans": "$n = 13$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b1-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A delivery bill",
     "stem": "A shop charges $45$ baht for delivery and $32$ baht for each bottle of milk. A bill is $301$ baht.",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Let $b$ be the number of bottles. Write an equation for the bill.",
       "sol": [
        {
         "p": "One amount is paid once and the other is paid for every bottle, so only the $32$ is multiplied by $b$."
        },
        {
         "w": "$32b$",
         "r": "Write the cost of $b$ bottles.",
         "m": "M1"
        },
        {
         "w": "$32b + 45 = 301$",
         "r": "Add the delivery charge, and set the total equal to $301$.",
         "m": "A1"
        },
        {
         "k": "With $1$ bottle the left side is $32 + 45 = 77$ baht, which is the bill you would expect."
        }
       ],
       "ans": "$32b + 45 = 301$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many bottles were bought?",
       "sol": [
        {
         "p": "Take away the delivery charge first. What is left was spent on bottles."
        },
        {
         "w": "$32b = 301 - 45 = 256$",
         "r": "Subtract $45$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $45$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$b = \\dfrac{256}{32} = 8$",
         "r": "Divide both sides by $32$.",
         "m": "A1"
        },
        {
         "k": "$8$ bottles cost $256$ baht, and $256 + 45 = 301$."
        }
       ],
       "ans": "$8$ bottles"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "The shop stops charging for delivery and raises the price of a bottle to $36$ baht. Is the same order now cheaper?",
       "sol": [
        {
         "p": "Work out the new bill for the same $8$ bottles and compare."
        },
        {
         "w": "$8 \\times 36 = 288 < 301$, so yes",
         "r": "Multiply the new price by $8$ and compare the bills.",
         "m": "A1"
        },
        {
         "k": "Each bottle costs $4$ baht more, which is $32$ baht in all. That is less than the $45$ baht saved."
        }
       ],
       "ans": "Yes, by $13$ baht"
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
   "title": "Multi-step equations",
   "skills": "1.04, 1.07",
   "topic": "Solving equations",
   "uses": [
    1
   ],
   "goal": "Expand brackets, collect like terms, and bring the variable to one side.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b1-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is a correct first step for $7 - 3(x - 2) = 1$?",
     "opts": [
      {
       "t": "Write $7 - 3x - 6 = 1$",
       "fb": "$-3 \\times (-2)$ is $+6$, not $-6$.",
       "ok": false,
       "y": "Carried the minus sign of $-2$ into the product, as if only one factor were negative."
      },
      {
       "t": "Write $4(x - 2) = 1$",
       "fb": "The $3$ is attached to the bracket by multiplication, so $7 - 3$ cannot be done first.",
       "ok": false,
       "y": "Subtracted $7 - 3$ first, ignoring that the multiplication comes before that subtraction."
      },
      {
       "t": "Write $7 - 3x + 6 = 1$",
       "fb": "The $-3$ multiplies both terms, and $-3 \\times (-2) = +6$.",
       "ok": true
      },
      {
       "t": "Write $7 - 3x - 2 = 1$",
       "fb": "The $-3$ must multiply the $-2$ as well.",
       "ok": false,
       "y": "Multiplied the $x$ by $-3$ but copied the $-2$ unchanged."
      }
     ],
     "sol": [
      {
       "p": "The minus sign and the $3$ sit against the bracket, so they multiply into it before anything joins the $7$."
      },
      {
       "w": "$7 - 3x + 6 = 1$",
       "r": "Multiply each term in the bracket by $-3$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$a = -3$, $b = x$, $c = 2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$13 - 3x = 1$",
       "r": "Combine $7 + 6$."
      },
      {
       "w": "$-3x = -12$, so $x = 4$",
       "r": "Subtract $13$ from both sides, then divide by $-3$."
      },
      {
       "k": "Put $4$ into the first equation: $7 - 3(4 - 2) = 7 - 6 = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $9 - 2(x - 4) = 3$ and writes $9 - 2x - 8 = 3$. What went wrong?",
     "opts": [
      {
       "t": "$-2 \\times -4$ is $+8$, not $-8$",
       "fb": "The $-2$ multiplies both terms, and a negative times a negative is positive.",
       "ok": true
      },
      {
       "t": "They should have worked out $9 - 2$ first",
       "fb": "Multiplying by the bracket comes before subtracting, so 9 has to wait.",
       "ok": false,
       "y": "Thought the subtraction comes before the multiplication by the bracket."
      },
      {
       "t": "The 4 should not be multiplied",
       "fb": "The number outside multiplies every term in the bracket.",
       "ok": false,
       "y": "Believed the number outside reaches only the variable."
      },
      {
       "t": "Nothing, the line is correct",
       "fb": "Look again at the sign of the last term in the expansion.",
       "ok": false,
       "y": "Did not test the sign of a negative times a negative."
      }
     ],
     "sol": [
      {
       "p": "Expand the bracket yourself and compare term by term. Watch the sign that travels with the $2$."
      },
      {
       "w": "$9 - 2(x) - 2(-4) = 9 - 2x + 8$",
       "r": "Multiply both terms in the bracket by $-2$.",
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
       "w": "$17 - 2x = 3$",
       "r": "Combine $9 + 8$."
      },
      {
       "w": "$-2x = -14$, so $x = 7$",
       "r": "Subtract $17$ from both sides, then divide by $-2$."
      },
      {
       "k": "In the original, $x = 7$ gives $9 - 2 \\times 3 = 3$. The student's line leads to $x = -1$, which gives $19$ instead."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which first step puts the variable on one side of $3x - 8 = 7x + 12$?",
     "opts": [
      {
       "t": "Add $8$ to both sides",
       "fb": "This is allowed, but $x$ is still on both sides.",
       "ok": false,
       "y": "Moved a number, not the variable."
      },
      {
       "t": "Add $3x$ to both sides",
       "fb": "This gives $6x$ on the left, so $x$ is still on both sides.",
       "ok": false,
       "y": "Added a term that should be taken away."
      },
      {
       "t": "Divide both sides by $3$",
       "fb": "This makes fractions and leaves $x$ on both sides.",
       "ok": false,
       "y": "Divided before collecting the terms."
      },
      {
       "t": "Subtract $3x$ from both sides",
       "fb": "This leaves $-8 = 4x + 12$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "There is an $x$-term on each side. Remove the smaller one to avoid a negative number of $x$."
      },
      {
       "w": "$3x - 8 - 3x = 7x + 12 - 3x$",
       "r": "Subtract $3x$ from both sides.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "subtract $3x$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$-8 = 4x + 12$",
       "r": "Collect like terms. Now $x$ is on one side only."
      },
      {
       "k": "Finish it: $4x = -20$ and $x = -5$. Both sides of the first equation are then $-23$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Expand and collect",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$5(y + 2) = 35$",
       "sol": [
        {
         "p": "One bracket multiplied by one number: either open the bracket, or divide the number away first."
        },
        {
         "h": "Method 1: Expand"
        },
        {
         "w": "$5y + 10 = 35$",
         "r": "Multiply both terms in the bracket by $5$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = 5$, $b = y$, $c = 2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$5y = 25$, so $y = 5$",
         "r": "Subtract $10$ from both sides, then divide by $5$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Divide first"
        },
        {
         "w": "$y + 2 = \\dfrac{35}{5} = 7$",
         "r": "Divide both sides by $5$, which is exact here.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "both sides are divided by $5$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$y = 5$",
         "r": "Subtract $2$ from both sides.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "The bracket is then $5 + 2 = 7$, and five sevens are $35$."
        }
       ],
       "ans": "$y = 5$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$9x - 4 = 5x + 16$",
       "sol": [
        {
         "p": "The unknown appears on both sides, so gather the $x$-terms on one side before anything else."
        },
        {
         "w": "$4x - 4 = 16$",
         "r": "Subtract $5x$ from both sides, so that $x$ is on one side only.",
         "m": "M1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$9x - 5x = 4x$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$4x = 20$",
         "r": "Add $4$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$x = 5$",
         "r": "Divide both sides by $4$.",
         "m": "A1"
        },
        {
         "k": "Put $5$ into both sides: $9(5) - 4$ and $5(5) + 16$ each come to $41$."
        }
       ],
       "ans": "$x = 5$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b1-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Brackets on both sides",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$4(x + 3) = 2(x - 5)$",
       "sol": [
        {
         "p": "The brackets hide the $x$-terms, so expand both sides before collecting anything."
        },
        {
         "w": "$4x + 12 = 2x - 10$",
         "r": "Multiply out both brackets.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$4(x + 3)$ and $2(x - 5)$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$2x = -22$",
         "r": "Subtract $2x$ and $12$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           ""
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$x = -11$",
         "r": "Divide both sides by $2$.",
         "m": "A1"
        },
        {
         "k": "Left: $4(-8) = -32$. Right: $2(-16) = -32$."
        }
       ],
       "ans": "$x = -11$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$7 - 3(2x - 1) = 4 - 4x$",
       "sol": [
        {
         "p": "Only the $-3$ multiplies the bracket. The $7$ is a separate term and waits outside."
        },
        {
         "w": "$7 - 6x + 3 = 4 - 4x$",
         "r": "Multiply both terms in the bracket by $-3$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-3(2x - 1) = -6x + 3$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$10 - 6x = 4 - 4x$, so $6 = 2x$",
         "r": "Collect the numbers, then add $6x$ and subtract $4$ on both sides.",
         "m": "M1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           ""
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$x = 3$",
         "r": "Divide both sides by $2$.",
         "m": "A1"
        },
        {
         "k": "Put $x = 3$ in the first line: $7 - 15$ and $4 - 12$ are both $-8$."
        },
        {
         "n": "A minus sign in front of the bracket changes both signs: $-3 \\times (-1) = +3$."
        }
       ],
       "ans": "$x = 3$"
      }
     ],
     "marks": 6
    },
    {
     "id": "b1-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Solve, then build",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $3(4 - x) + 5x = 5(x - 3)$.",
       "sol": [
        {
         "p": "There is a bracket on each side. Open both, then gather the $x$-terms where there are more of them."
        },
        {
         "w": "$12 - 3x + 5x = 5x - 15$",
         "r": "Expand both brackets.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3$ multiplies $4 - x$, and $5$ multiplies $x - 3$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$12 + 2x = 5x - 15$, so $27 = 3x$",
         "r": "Combine like terms. Then subtract $2x$ and add $15$.",
         "m": "M1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$-3x + 5x = 2x$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$x = 9$",
         "r": "Divide both sides by $3$.",
         "m": "A1"
        },
        {
         "k": "Put in $9$: the left gives $-15 + 45$, the right gives $5(6)$, and each is $30$."
        }
       ],
       "ans": "$x = 9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the number $k$ for which $4(x + 3) = 4x + k$ is true for every value of $x$.",
       "sol": [
        {
         "p": "For the equation to hold for every $x$, the two sides must be the same expression."
        },
        {
         "w": "$4x + 12 = 4x + k$",
         "r": "Expand the bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$4$ multiplies $x + 3$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$k = 12$",
         "r": "Compare the constants after $4x$ cancels: $12 = k$ must be true.",
         "m": "A1",
         "rules": [
          [
           "Variable cancels out",
           "a true statement left: every real number is a solution; a false one: no solution",
           "the statement left is $12 = k$"
          ]
         ],
         "y": "With the variable gone, no choice of it can change whether the statement is true."
        },
        {
         "k": "The number $12$ comes from $4 \\times 3$, which is the left side when $x$ is $0$."
        }
       ],
       "ans": "$k = 12$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "One solution, no solution or all numbers",
   "skills": "1.08",
   "topic": "Solving equations",
   "uses": [
    2
   ],
   "goal": "Decide what it means when the variable disappears.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b1-p3-m1",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "After correct steps, an equation becomes $6 = 6$. What does this mean?",
     "opts": [
      {
       "t": "The solution is $x = 0$",
       "fb": "$0$ works, but so does every other number.",
       "ok": false,
       "y": "Took the missing $x$ to mean that $x$ is zero."
      },
      {
       "t": "The solution is $x = 6$",
       "fb": "There is no $x$ left, so this is not a value of $x$.",
       "ok": false,
       "y": "Read a number from the last line as if it were the value of $x$."
      },
      {
       "t": "There is no solution",
       "fb": "That happens when the statement left is false, such as $6 = 2$.",
       "ok": false,
       "y": "Mixed up a true statement with a false one."
      },
      {
       "t": "Every real number is a solution",
       "fb": "The statement is true whatever $x$ is.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The letter has vanished, so ask one thing about the statement that is left: is it true or false?"
      },
      {
       "w": "$6 = 6$ is always true",
       "r": "The variable is gone, so the truth of the statement cannot depend on $x$.",
       "rules": [
        [
         "Variable cancels out",
         "a true statement left: every real number is a solution; a false one: no solution",
         "the statement $6 = 6$ is true"
        ]
       ],
       "y": "With the variable gone, no choice of it can change whether the statement is true."
      },
      {
       "w": "All real numbers",
       "r": "Both sides of the original equation are equal for every $x$."
      },
      {
       "k": "An example is $2(x + 3) = 2x + 6$, which ends in $6 = 6$. Both $x = 0$ and $x = 10$ make it true."
      },
      {
       "n": "A false statement such as $6 = 2$ means no solution."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation has no solution?",
     "opts": [
      {
       "t": "$4x + 1 = x + 1$",
       "fb": "This gives $3x = 0$, so $x = 0$. Zero is a solution.",
       "ok": false,
       "y": "Mistook the solution $x = 0$ for having no solution."
      },
      {
       "t": "$2(2x + 1) = 4x + 2$",
       "fb": "Both sides are the same, so every number is a solution.",
       "ok": false,
       "y": "Both sides are one expression, so it is always true rather than never."
      },
      {
       "t": "$4x + 1 = 4x + 9$",
       "fb": "Subtracting $4x$ leaves $1 = 9$, which is false.",
       "ok": true
      },
      {
       "t": "$4x + 1 = 9$",
       "fb": "This gives $x = 2$.",
       "ok": false,
       "y": "This equation behaves normally and has the single solution $x = 2$."
      }
     ],
     "sol": [
      {
       "p": "Look for the same $x$-term on both sides with different constants, since then the $x$-terms cancel."
      },
      {
       "w": "$4x + 1 - 4x = 4x + 9 - 4x$",
       "r": "Subtract $4x$ from both sides."
      },
      {
       "w": "$1 = 9$ is false",
       "r": "No value of $x$ can make this true, so there is no solution.",
       "rules": [
        [
         "Variable cancels out",
         "a true statement left: every real number is a solution; a false one: no solution",
         "the statement $1 = 9$ is false"
        ]
       ],
       "y": "With the variable gone, no choice of it can change whether the statement is true."
      },
      {
       "f": "[[plot -3 3 -6 14 | grid | fn 4*x+1 | fd 4*x+9 | tag 1.2,3 e 4x + 1 | tag -0.6,9 w 4x + 9]]",
       "c": "The graphs of the two sides are parallel, so they are never equal."
      },
      {
       "k": "At $x = 0$ the sides are $1$ and $9$, and at $x = 5$ they are $21$ and $29$: always $8$ apart."
      },
      {
       "n": "Look for equal $x$-terms with different constants."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p3-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graphs of $y = 2x + 5$ and $y = 2x - 1$ are parallel. What does this say about $2x + 5 = 2x - 1$?",
     "opts": [
      {
       "t": "It has one solution",
       "fb": "One solution needs one crossing point, and parallel lines don't cross.",
       "ok": false,
       "y": "Expected every linear equation to have one answer, without looking at the slopes."
      },
      {
       "t": "Its solution is $x = 2$",
       "fb": "2 is the gradient of both lines, not a place where they meet.",
       "ok": false,
       "y": "Took the shared slope for the meeting point."
      },
      {
       "t": "Every number is a solution",
       "fb": "That needs the two graphs to be the same line.",
       "ok": false,
       "y": "Confused two lines with equal slopes with one line drawn twice."
      },
      {
       "t": "It has no solution",
       "fb": "The lines never meet, so the two sides are never equal.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A solution is an $x$ at which the two graphs have the same height. Picture whether parallel lines ever share a point."
      },
      {
       "f": "[[plot -5 5 -6 8 | grid | line 2,5 | dash 2,-1]]",
       "c": "Parallel lines never meet, so the two sides are never equal."
      },
      {
       "w": "$2x + 5 = 2x - 1$ asks where the two lines meet",
       "r": "Read each side as the height of a line.",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "both slopes are $2$, and the intercepts $5$ and $-1$ differ"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "w": "$5 = -1$, which is false",
       "r": "Subtract $2x$ from both sides.",
       "rules": [
        [
         "Variable cancels out",
         "a true statement left: every real number is a solution; a false one: no solution",
         "the statement left is false"
        ]
       ],
       "y": "With the variable gone, no choice of it can change whether the statement is true."
      },
      {
       "k": "The first line is always $6$ units higher, since $(2x + 5) - (2x - 1) = 6$. So the gap never closes."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "What does the last line say?",
     "stem": "A student solves three equations correctly. For each last line, say how many solutions the equation has.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$5 = -2$",
       "sol": [
        {
         "p": "The variable is gone, so ask if the statement that is left is true or false."
        },
        {
         "w": "$5 = -2$ is false, so there is no solution",
         "r": "Decide if the statement can ever be true.",
         "m": "A1",
         "rules": [
          [
           "Variable cancels out",
           "a true statement left: every real number is a solution; a false one: no solution",
           "a false statement"
          ]
         ],
         "y": "With the variable gone, no choice of it can change whether the statement is true."
        },
        {
         "k": "A false statement stays false for every $x$, so nothing you substitute can work."
        }
       ],
       "ans": "No solution"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$-3 = -3$",
       "sol": [
        {
         "p": "Again there is no variable. Is the statement true?"
        },
        {
         "w": "$-3 = -3$ is true, so every number is a solution",
         "r": "Decide if the statement is true.",
         "m": "A1",
         "rules": [
          [
           "Variable cancels out",
           "a true statement left: every real number is a solution; a false one: no solution",
           "a true statement"
          ]
         ],
         "y": "With the variable gone, no choice of it can change whether the statement is true."
        },
        {
         "k": "The two sides were the same expression, so any $x$ makes them equal."
        }
       ],
       "ans": "Infinitely many solutions (every real number)"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$x = 0$",
       "sol": [
        {
         "p": "This line still has the variable in it, so it gives a value."
        },
        {
         "w": "One solution, which is the number $0$",
         "r": "Read the value of $x$.",
         "m": "A1",
         "rules": [
          [
           "Solution of an equation",
           "a value that makes both sides equal",
           "$x = 0$"
          ]
         ],
         "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
        },
        {
         "k": "$0$ is a number like any other. \"No solution\" would need a false statement."
        }
       ],
       "ans": "One solution, $x = 0$"
      }
     ],
     "marks": 3
    },
    {
     "id": "b1-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Three endings",
     "stem": "Solve each equation. Say if there is no solution or if every real number is a solution.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$3(2x - 5) = 4(x + 1) + 1$",
       "sol": [
        {
         "p": "There are brackets on both sides. Open both, tidy each side, then bring the $x$-terms together."
        },
        {
         "w": "$6x - 15 = 4x + 4 + 1$",
         "r": "Expand both brackets.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3$ multiplies $2x - 5$, and $4$ multiplies $x + 1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$6x - 15 = 4x + 5$, so $2x = 20$",
         "r": "Combine $4 + 1$. Then subtract $4x$ from both sides and add $15$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$x = 10$",
         "r": "Divide both sides by $2$.",
         "m": "A1"
        },
        {
         "k": "Left side: $3(20 - 5) = 45$. Right side: $4(11) + 1 = 45$."
        }
       ],
       "ans": "$x = 10$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$2(3x + 4) - x = 5(x - 1)$",
       "sol": [
        {
         "p": "Open the brackets and tidy each side. Then compare how many $x$ are on the left and on the right."
        },
        {
         "w": "$6x + 8 - x = 5x - 5$",
         "r": "Expand both brackets.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$2$ multiplies $3x + 4$, and $5$ multiplies $x - 1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$5x + 8 = 5x - 5$, so $8 = -5$",
         "r": "Combine $6x - x$, then subtract $5x$ from both sides.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$6x - x = 5x$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "No solution",
         "r": "$8 = -5$ is false for every $x$.",
         "m": "R1",
         "rules": [
          [
           "Variable cancels out",
           "a true statement left: every real number is a solution; a false one: no solution",
           "the statement $8 = -5$ is false"
          ]
         ],
         "y": "With the variable gone, no choice of it can change whether the statement is true."
        },
        {
         "k": "At $x = 0$ the sides are $8$ and $-5$, and at $x = 1$ they are $13$ and $0$: always $13$ apart."
        }
       ],
       "ans": "No solution"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "$8 - 2(3 - 4x) = 2(4x + 1)$",
       "sol": [
        {
         "p": "The $-2$ multiplies both terms of its bracket before anything joins the $8$. Watch for two negatives."
        },
        {
         "w": "$8 - 6 + 8x = 8x + 2$",
         "r": "Expand. Remember that $-2 \\times (-4x) = +8x$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-2$ multiplies $3 - 4x$, and $2$ multiplies $4x + 1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$2 + 8x = 8x + 2$, so $2 = 2$",
         "r": "Combine $8 - 6$, then subtract $8x$ from both sides.",
         "m": "A1"
        },
        {
         "w": "All real numbers",
         "r": "$2 = 2$ is true for every $x$.",
         "m": "R1",
         "rules": [
          [
           "Variable cancels out",
           "a true statement left: every real number is a solution; a false one: no solution",
           "the statement $2 = 2$ is true"
          ]
         ],
         "y": "With the variable gone, no choice of it can change whether the statement is true."
        },
        {
         "k": "At $x = 1$: $8 - 2(-1) = 10$ and $2(5) = 10$. At $x = 0$: both sides are $2$."
        }
       ],
       "ans": "All real numbers"
      }
     ],
     "marks": 9
    },
    {
     "id": "b1-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Choose the constants",
     "stem": "Consider $3(x + a) = bx + 12$, where $a$ and $b$ are constants.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $a$ and $b$ if every real number is a solution.",
       "sol": [
        {
         "p": "For every $x$ to work, the two sides must be one and the same expression: same $x$-term, same constant."
        },
        {
         "w": "$3x + 3a = bx + 12$",
         "r": "Expand the bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3$ multiplies $x$ and $a$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$b = 3$",
         "r": "The $x$-terms must match.",
         "m": "A1",
         "rules": [
          [
           "Variable cancels out",
           "a true statement left: every real number is a solution; a false one: no solution",
           "$3x$ and $bx$ cancel only when $b = 3$"
          ]
         ],
         "y": "With the variable gone, no choice of it can change whether the statement is true."
        },
        {
         "w": "$3a = 12$, so $a = 4$",
         "r": "The constant terms must match too.",
         "m": "A1"
        },
        {
         "k": "With these values the equation reads $3(x + 4) = 3x + 12$, and both sides are $3x + 12$."
        }
       ],
       "ans": "$a = 4$, $b = 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe the values of $a$ and $b$ for which there is no solution.",
       "sol": [
        {
         "p": "No solution means a false statement is left, so $x$ must cancel while the constants disagree."
        },
        {
         "w": "$b = 3$",
         "r": "Make the $x$-terms cancel, which leaves $3a = 12$.",
         "m": "M1",
         "rules": [
          [
           "Variable cancels out",
           "a true statement left: every real number is a solution; a false one: no solution",
           "what is left, $3a = 12$, must be false"
          ]
         ],
         "y": "With the variable gone, no choice of it can change whether the statement is true."
        },
        {
         "w": "$a \\ne 4$",
         "r": "This makes $3a = 12$ false, so there is no solution.",
         "m": "A1"
        },
        {
         "k": "Take $a = 1$ and $b = 3$: then $3x + 3 = 3x + 12$, which says $3 = 12$."
        }
       ],
       "ans": "$b = 3$ and $a \\ne 4$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Solve the equation when $a = -1$ and $b = 8$.",
       "sol": [
        {
         "p": "With both letters given, this is an ordinary equation with $x$ on both sides."
        },
        {
         "w": "$3x - 3 = 8x + 12$",
         "r": "Put in both values and expand.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3$ multiplies $x$ and $-1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$-15 = 5x$, so $x = -3$",
         "r": "Subtract $3x$ and $12$ from both sides, then divide by $5$.",
         "m": "A1"
        },
        {
         "k": "Substituting $-3$ makes $3x - 3$ equal $-12$, and $8x + 12$ is also $-12$."
        }
       ],
       "ans": "$x = -3$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Absolute value equations",
   "skills": "Absolute value equations",
   "topic": "Solving equations",
   "uses": [
    2,
    3
   ],
   "goal": "Get the absolute value alone, then write two equations, or say why there is no solution.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b1-p8-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does $|x - 2| = 5$ say about $x$ on a number line?",
     "opts": [
      {
       "t": "$x$ is $5$ more than $2$ only",
       "fb": "$x$ can also be $5$ less than $2$.",
       "ok": false,
       "y": "Went in one direction from $2$ only."
      },
      {
       "t": "$x$ is $5$ units away from $-2$",
       "fb": "That would be $|x + 2| = 5$.",
       "ok": false,
       "y": "Put the center on the wrong side of zero: $x + 2$ measures from $-2$."
      },
      {
       "t": "$x$ is $5$ units away from $2$",
       "fb": "Absolute value measures distance, so $x$ is $7$ or $-3$.",
       "ok": true
      },
      {
       "t": "$x$ is $2$ units away from $5$",
       "fb": "The $2$ is the center and the $5$ is the distance.",
       "ok": false,
       "y": "Swapped the center with the distance."
      }
     ],
     "sol": [
      {
       "p": "Read the bars as a distance, and ask which point it is measured from and how far it reaches."
      },
      {
       "f": "[[nl -5 9 1 | {-3} U {7}]]",
       "c": "Both −3 and 7 are 5 units from 2."
      },
      {
       "w": "$|x - 2|$ is the distance from $x$ to $2$",
       "r": "Read the absolute value as a distance.",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 2$, and the distance is $5$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "w": "$2 + 5 = 7$ and $2 - 5 = -3$",
       "r": "Move $5$ units each way from $2$."
      },
      {
       "k": "Both fit the equation: $|7 - 2| = 5$ and $|-3 - 2| = |-5| = 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p8-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you do first to solve $3|x + 1| - 4 = 14$?",
     "opts": [
      {
       "t": "Write $3x + 1 - 4 = 14$ or $3x + 1 - 4 = -14$",
       "fb": "You cannot split until the absolute value is alone.",
       "ok": false,
       "y": "Split at once, while the $3$ and the $-4$ were still outside the bars."
      },
      {
       "t": "Subtract $1$ from both sides",
       "fb": "The $1$ is inside the bars, so it stays until you split.",
       "ok": false,
       "y": "Tried to remove the $1$ while it is still inside the bars."
      },
      {
       "t": "Write $3|x| + 3 - 4 = 14$",
       "fb": "Absolute value bars are not brackets that you can expand like this.",
       "ok": false,
       "y": "Expanded the bars as if they were brackets, which can change the value."
      },
      {
       "t": "Add $4$ to both sides",
       "fb": "Get the absolute value alone before you split.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The two cases can only be written once the bars stand alone, so clear what is outside them first."
      },
      {
       "w": "$3|x + 1| = 18$",
       "r": "Add $4$ to both sides."
      },
      {
       "w": "$|x + 1| = 6$",
       "r": "Divide both sides by $3$."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −9 | seg 0.75,-0.15 0.75,0.15 | name 0.75,-0.65 −8 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 −7 | seg 2.25,-0.15 2.25,0.15 | name 2.25,-0.65 −6 | seg 3,-0.15 3,0.15 | name 3,-0.65 −5 | seg 3.75,-0.15 3.75,0.15 | name 3.75,-0.65 −4 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 −3 | seg 5.25,-0.15 5.25,0.15 | name 5.25,-0.65 −2 | seg 6,-0.15 6,0.15 | name 6,-0.65 −1 | seg 6.75,-0.15 6.75,0.15 | name 6.75,-0.65 0 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 1 | seg 8.25,-0.15 8.25,0.15 | name 8.25,-0.65 2 | seg 9,-0.15 9,0.15 | name 9,-0.65 3 | seg 9.75,-0.15 9.75,0.15 | name 9.75,-0.65 4 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 5 | seg 11.25,-0.15 11.25,0.15 | name 11.25,-0.65 6 | seg 12,-0.15 12,0.15 | name 12,-0.65 7 | arr 6,0.75 10.5,0.75 | name 8.25,1.25 6 | dot 6,0 | dot 10.5,0 | dot 1.5,0 | arr 6,0.75 1.5,0.75 | name 3.75,1.25 6]]",
       "c": "$x$ is $6$ away from $-1$, on either side."
      },
      {
       "w": "$x + 1 = 6$ or $x + 1 = -6$",
       "r": "Split into two equations.",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = x + 1$ and $k = 6$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$x = 5$ or $x = -7$",
       "r": "Subtract $1$ in each."
      },
      {
       "k": "At $x = 5$: $3(6) - 4 = 14$. At $x = -7$: $3|-6| - 4 = 14$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p8-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How many solutions does $|2x + 7| + 9 = 4$ have?",
     "opts": [
      {
       "t": "Infinitely many",
       "fb": "No value of $x$ works here at all.",
       "ok": false,
       "y": "Took an impossible equation to be true for every $x$."
      },
      {
       "t": "Two",
       "fb": "This happens only when the absolute value equals a positive number.",
       "ok": false,
       "y": "Split into two equations without looking at the sign of the right side."
      },
      {
       "t": "None",
       "fb": "It gives $|2x + 7| = -5$, and an absolute value is never negative.",
       "ok": true
      },
      {
       "t": "One",
       "fb": "This happens only when the absolute value equals $0$.",
       "ok": false,
       "y": "Counted one answer, as if the absolute value came out equal to zero."
      }
     ],
     "sol": [
      {
       "p": "Get the bars alone and look at the sign of what they must equal before doing anything else."
      },
      {
       "f": "[[plot -12 5 -7 8 | fn abs(2x+7) | dash 0,-5]]",
       "c": "The graph of y = |2x + 7| never reaches y = −5."
      },
      {
       "w": "$|2x + 7| = 4 - 9 = -5$",
       "r": "Subtract $9$ from both sides."
      },
      {
       "w": "$|2x + 7| \\ge 0$",
       "r": "Compare: a distance is never negative, so it cannot equal $-5$.",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$A = 2x + 7$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "w": "No solution",
       "r": "Stop here. Do not split the equation."
      },
      {
       "k": "The left side is smallest at $x = -3.5$, where it is $0 + 9 = 9$. That is already more than $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Split into two",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$|x + 6| = 11$",
       "sol": [
        {
         "p": "The bars are alone and equal a positive number, so the inside can be that number or its opposite."
        },
        {
         "w": "$x + 6 = 11$ or $x + 6 = -11$",
         "r": "Write one equation for each sign.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = x + 6$ and $k = 11$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$x = 5$ or $x = -17$",
         "r": "Subtract $6$ in each equation.",
         "m": "A1"
        },
        {
         "f": "[[nl -20 8 2 | {-17} U {5}]]",
         "c": "Both numbers are 11 units from −6."
        },
        {
         "k": "Both give a distance of $11$: $|5 + 6| = 11$ and $|-17 + 6| = |-11| = 11$."
        }
       ],
       "ans": "$x = 5$ or $x = -17$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$|2x - 3| = 9$",
       "sol": [
        {
         "p": "Again the bars are alone, so write the two cases for the whole expression $2x - 3$."
        },
        {
         "w": "$2x - 3 = 9$ or $2x - 3 = -9$",
         "r": "Write both equations.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = 2x - 3$ and $k = 9$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$2x = 12$, so $x = 6$",
         "r": "Add $3$, then divide by $2$.",
         "m": "A1"
        },
        {
         "w": "$2x = -6$, so $x = -3$",
         "r": "Do the same with the second equation.",
         "m": "A1"
        },
        {
         "f": "[[nl -5 8 1 | {-3} U {6}]]",
         "c": ""
        },
        {
         "k": "At $6$ the inside is $9$, and at $-3$ it is $-9$. Both have absolute value $9$."
        }
       ],
       "ans": "$x = 6$ or $x = -3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b1-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Isolate first",
     "stem": "Solve each equation. If there is no solution, explain why.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "$5|2x + 1| - 8 = 27$",
       "sol": [
        {
         "p": "Two things surround the bars, a factor of $5$ and a $-8$. Strip them off before splitting."
        },
        {
         "w": "$5|2x + 1| = 35$",
         "r": "Add $8$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$|2x + 1| = 7$",
         "r": "Divide both sides by $5$.",
         "m": "A1"
        },
        {
         "w": "$2x + 1 = 7$ or $2x + 1 = -7$",
         "r": "Split now that the absolute value is alone.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = 2x + 1$ and $k = 7$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$x = 3$ or $x = -4$",
         "r": "Subtract $1$, then divide by $2$.",
         "m": "A1"
        },
        {
         "f": "[[nl -6 5 1 | {-4} U {3}]]",
         "c": ""
        },
        {
         "k": "At $3$: $5(7) - 8 = 27$. At $-4$: $5|-7| - 8 = 27$."
        }
       ],
       "ans": "$x = 3$ or $x = -4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$12 + 3|x - 5| = 6$",
       "sol": [
        {
         "p": "Isolate the bars and read the sign of the other side before splitting anything."
        },
        {
         "w": "$3|x - 5| = -6$, so $|x - 5| = -2$",
         "r": "Subtract $12$, then divide by $3$.",
         "m": "M1"
        },
        {
         "w": "No solution",
         "r": "An absolute value is never negative.",
         "m": "R1",
         "rules": [
          [
           "Absolute value is never negative",
           "$|A| \\ge 0$",
           "$A = x - 5$"
          ]
         ],
         "y": "It is a distance from $0$, and a distance cannot be less than $0$."
        },
        {
         "k": "The smallest the left side can be is $12$, at $x = 5$, and that is already above $6$."
        }
       ],
       "ans": "No solution"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "$10 - 2|x - 3| = 2$",
       "sol": [
        {
         "p": "The number in front of the bars is negative here. Remove the $10$ first, then divide by it."
        },
        {
         "w": "$-2|x - 3| = -8$, so $|x - 3| = 4$",
         "r": "Subtract $10$, then divide by $-2$.",
         "m": "M1"
        },
        {
         "w": "$x - 3 = 4$ or $x - 3 = -4$",
         "r": "Split into two equations.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = x - 3$ and $k = 4$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$x = 7$ or $x = -1$",
         "r": "Add $3$ in each.",
         "m": "A1"
        },
        {
         "f": "[[nl -3 9 1 | {-1} U {7}]]",
         "c": "Both numbers are 4 units from 3."
        },
        {
         "k": "At $7$ and at $-1$ the bars give $4$, and $10 - 2(4) = 2$."
        }
       ],
       "ans": "$x = 7$ or $x = -1$"
      }
     ],
     "marks": 9
    },
    {
     "id": "b1-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Making bolts",
     "stem": "A bolt should be $40$ mm long. The machine makes some that are $0.3$ mm too long or too short.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an absolute value equation for the lengths, $L$, that are exactly $0.3$ mm from the target.",
       "sol": [
        {
         "p": "\"Exactly $0.3$ mm from the target\" is a sentence about distance, which is what the bars measure."
        },
        {
         "w": "The distance from $L$ to $40$ is $|L - 40|$",
         "r": "Write the gap between the length and the target.",
         "m": "M1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "$x = L$ and $c = 40$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "w": "$|L - 40| = 0.3$",
         "r": "Set the distance equal to $0.3$.",
         "m": "A1"
        },
        {
         "k": "A bolt of $40.3$ mm is $0.3$ mm too long, and $|40.3 - 40| = 0.3$."
        }
       ],
       "ans": "$|L - 40| = 0.3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve your equation.",
       "sol": [
        {
         "p": "The bars are alone, so the length is $0.3$ mm on one side of $40$ or on the other."
        },
        {
         "w": "$L - 40 = 0.3$ or $L - 40 = -0.3$",
         "r": "Split into two equations.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = L - 40$ and $k = 0.3$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$L = 40.3$ or $L = 39.7$",
         "r": "Add $40$ in each.",
         "m": "A1"
        },
        {
         "f": "[[nl 39.5 40.5 0.1 | {39.7} U {40.3}]]",
         "c": "Both lengths are 0.3 mm from 40 mm."
        },
        {
         "k": "The two lengths average $40$ mm and are $0.6$ mm apart."
        }
       ],
       "ans": "$L = 40.3$ mm or $L = 39.7$ mm"
      },
      {
       "label": "c",
       "marks": 4,
       "text": "Solve $|2x - 5| = x + 2$. Check your answers.",
       "sol": [
        {
         "p": "The other side contains $x$, so split as usual but test each result, since that side must not be negative."
        },
        {
         "w": "$2x - 5 = x + 2$ or $2x - 5 = -(x + 2)$",
         "r": "Make the whole right side negative in the second equation.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = 2x - 5$ and $k = x + 2$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$x = 7$",
         "r": "Subtract $x$ and add $5$ in the first equation.",
         "m": "A1"
        },
        {
         "w": "$3x = 3$, so $x = 1$",
         "r": "Add $x$ and add $5$ in the second equation.",
         "m": "A1"
        },
        {
         "w": "$|2(7) - 5| = 9 = 7 + 2$ and $|2(1) - 5| = 3 = 1 + 2$",
         "r": "Check both, because $x + 2$ must not be negative. Both work.",
         "m": "R1"
        },
        {
         "f": "[[plot -4 10 -1 12 | grid | fn abs(2x-5) | dash 1,2 | pt 7,9 se (7, 9) | pt 1,3 w (1, 3)]]",
         "c": "The two graphs cross at x = 1 and x = 7."
        },
        {
         "k": "Squaring both sides gives $3x^2 - 24x + 21 = 0$, which factors as $3(x - 1)(x - 7) = 0$."
        }
       ],
       "ans": "$x = 7$ or $x = 1$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Real-life problems with equations",
   "skills": "1.03, 1.05",
   "topic": "Using equations",
   "uses": [
    2
   ],
   "goal": "Name the unknown, write an equation, solve it, and answer the question that was asked.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b1-p4-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Three consecutive odd numbers add to $111$. If the smallest is $n$, which equation is correct?",
     "opts": [
      {
       "t": "$3n = 111$",
       "fb": "The three numbers are not equal.",
       "ok": false,
       "y": "Counted the same number three times."
      },
      {
       "t": "$n + (n + 1) + (n + 2) = 111$",
       "fb": "These are consecutive integers, so one or two of them are even.",
       "ok": false,
       "y": "Stepped up by $1$, which reaches the even numbers in between."
      },
      {
       "t": "$n + (n + 1) + (n + 3) = 111$",
       "fb": "$n + 1$ is even when $n$ is odd.",
       "ok": false,
       "y": "Mixed a step of $1$ with a step of $2$, so the middle number is even."
      },
      {
       "t": "$n + (n + 2) + (n + 4) = 111$",
       "fb": "Odd numbers go up by $2$ each time.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Think about how far apart neighboring odd numbers are, then add the three of them."
      },
      {
       "f": "[[geo auto 320 170 | poly 0,0 5,0 5,1.2 0,1.2 | name 2.5,0.6 n | name -0.83,0.6 1st | poly 0,-1.75 5,-1.75 5,-0.55 0,-0.55 | name 2.5,-1.15 n | part 5,-1.75 6.2,-1.75 6.2,-0.55 5,-0.55 | name 5.6,-1.15 2 | name -0.83,-1.15 2nd | poly 0,-3.5 5,-3.5 5,-2.3 0,-2.3 | name 2.5,-2.9 n | part 5,-3.5 7.4,-3.5 7.4,-2.3 5,-2.3 | name 6.2,-2.9 4 | name -0.83,-2.9 3rd]]",
       "c": "Odd numbers go up in twos."
      },
      {
       "w": "$n$, $n + 2$ and $n + 4$",
       "r": "Write each next odd number as $2$ more.",
       "rules": [
        [
         "Consecutive numbers",
         "integers: $n$, $n+1$, $n+2$; odd or even: $n$, $n+2$, $n+4$",
         "the numbers are odd"
        ]
       ],
       "y": "Neighboring integers are $1$ apart. Odd numbers skip the even ones, so they are $2$ apart, and even numbers are too."
      },
      {
       "w": "$n + (n + 2) + (n + 4) = 111$",
       "r": "Add them and set the total equal to $111$."
      },
      {
       "w": "$3n + 6 = 111$, so $n = 35$",
       "r": "Subtract $6$, then divide by $3$."
      },
      {
       "k": "The numbers are $35$, $37$ and $39$: all odd, and their sum is $111$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Ann has $x$ stickers. Ben has $12$ fewer than Ann. Together they have $50$. Which equation is correct?",
     "opts": [
      {
       "t": "$x + (x - 12) = 50$",
       "fb": "Ann has $x$ and Ben has $x - 12$.",
       "ok": true
      },
      {
       "t": "$x + (12 - x) = 50$",
       "fb": "This says Ben has $12 - x$, which is negative when $x$ is large.",
       "ok": false,
       "y": "Took Ann's number away from $12$ instead of $12$ away from Ann's."
      },
      {
       "t": "$x + 12x = 50$",
       "fb": "\"$12$ fewer\" is a subtraction, not a multiplication.",
       "ok": false,
       "y": "Read \"fewer\" as a multiplication."
      },
      {
       "t": "$x - 12 = 50$",
       "fb": "This gives only Ben's stickers.",
       "ok": false,
       "y": "Left Ann's own stickers out of the total."
      }
     ],
     "sol": [
      {
       "p": "Write each person's number using $x$ first. \"Together\" then tells you how to join them."
      },
      {
       "f": "[[geo auto 320 130 | poly 0,0 7,0 7,1.2 0,1.2 | name 3.5,0.6 x | name -0.83,0.6 Ann | poly 0,-1.75 4.4,-1.75 4.4,-0.55 0,-0.55 | name 2.2,-1.15 x − 12 | name -0.83,-1.15 Ben | dim 7,-1.75 4.4,-1.75 12 | seg 5.7,-3.045 5.7,-3.045]]",
       "c": "Ben's bar is $12$ shorter."
      },
      {
       "w": "Ann: $x$. Ben: $x - 12$",
       "r": "Start from Ann's number and subtract $12$ for Ben."
      },
      {
       "w": "$x + (x - 12) = 50$",
       "r": "Add the two amounts to get the total."
      },
      {
       "w": "$2x = 62$, so $x = 31$",
       "r": "Add $12$, then divide by $2$."
      },
      {
       "k": "Ann has $31$ and Ben has $19$: the difference is $12$ and the total is $50$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A student solves a problem about the number of buses needed for a trip and gets $x = 4.3$. What should they write?",
     "opts": [
      {
       "t": "$4.3$ buses",
       "fb": "The number of buses must be whole.",
       "ok": false,
       "y": "Copied the number from the equation, but part of a bus cannot be booked."
      },
      {
       "t": "$4$ buses",
       "fb": "Some students would have no seat.",
       "ok": false,
       "y": "Rounded to the nearest whole number without asking who is left behind."
      },
      {
       "t": "There is no solution",
       "fb": "The equation is fine. The answer only needs to fit the situation.",
       "ok": false,
       "y": "Thought that a decimal result means the problem has no answer."
      },
      {
       "t": "$5$ buses",
       "fb": "$4$ buses are not enough, so one more is needed.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The equation is solved. What is left is to make the number fit the real thing being counted."
      },
      {
       "w": "$4 < 4.3$",
       "r": "Compare: four buses do not have enough seats."
      },
      {
       "w": "$5$ buses",
       "r": "Round **up**, because every student needs a seat."
      },
      {
       "k": "Say a bus seats $10$ and there are $43$ students: four buses seat only $40$, and five seat $50$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Numbers and lengths",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Four times a number, less $9$, is the same as the number plus $18$. Find the number.",
       "sol": [
        {
         "p": "One number is unknown. Name it, then translate the two sides of \"is the same as\"."
        },
        {
         "w": "$4n - 9 = n + 18$",
         "r": "Let $n$ be the number and translate each side.",
         "m": "M1"
        },
        {
         "w": "$3n = 27$",
         "r": "Subtract $n$ from both sides and add $9$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$n = 9$",
         "r": "Divide both sides by $3$.",
         "m": "A1"
        },
        {
         "k": "Four times $9$, less $9$, is $27$. The number plus $18$ is also $27$."
        }
       ],
       "ans": "$9$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A rectangle is $5$ m longer than it is wide. Its perimeter is $46$ m. Find its width and length.\n\n[[geo auto 220 120 | poly 0,0 9,0 9,5 0,5 | side 9,0 0,0 w + 5 | side 9,5 9,0 w]]",
       "sol": [
        {
         "p": "The perimeter goes round all four sides, and both lengths can be written with the width."
        },
        {
         "w": "$2w + 2(w + 5) = 46$",
         "r": "Let $w$ be the width. The length is $w + 5$.",
         "m": "M1",
         "rules": [
          [
           "Perimeter of a rectangle",
           "$P = 2(l + w)$",
           "the length is $w + 5$ and the width is $w$"
          ]
         ],
         "y": "Going once round the rectangle passes two lengths and two widths."
        },
        {
         "w": "$4w + 10 = 46$, so $w = 9$",
         "r": "Expand and combine, then subtract $10$ and divide by $4$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$2$ multiplies $w + 5$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "Width $9$ m and length $14$ m",
         "r": "Add $5$ to get the length.",
         "m": "A1"
        },
        {
         "k": "Going round: $9 + 14 + 9 + 14 = 46$, and $14$ is $5$ more than $9$."
        }
       ],
       "ans": "$9$ m by $14$ m"
      }
     ],
     "marks": 6
    },
    {
     "id": "b1-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Phone plans",
     "stem": "Plan A costs $250$ baht a month plus $1.50$ baht for each minute. Plan B costs $400$ baht a month plus $0.90$ baht for each minute.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an expression for the monthly cost of each plan for $m$ minutes.",
       "sol": [
        {
         "p": "Each plan is a fixed charge plus a charge that grows with the minutes. Add the two pieces."
        },
        {
         "w": "Plan A: $250 + 1.5m$",
         "r": "Add the fixed cost to the cost of $m$ minutes.",
         "m": "A1"
        },
        {
         "w": "Plan B: $400 + 0.9m$",
         "r": "Do the same with the other two numbers.",
         "m": "A1"
        },
        {
         "k": "At $100$ minutes, plan A costs $250 + 150 = 400$ baht and plan B costs $400 + 90 = 490$ baht."
        }
       ],
       "ans": "$A = 250 + 1.5m$ and $B = 400 + 0.9m$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "For how many minutes do the plans cost the same?",
       "sol": [
        {
         "p": "\"Cost the same\" means the two expressions from part (a) are equal for the same number of minutes."
        },
        {
         "h": "Method 1: Algebra"
        },
        {
         "w": "$250 + 1.5m = 400 + 0.9m$",
         "r": "Set the two costs equal.",
         "m": "M1"
        },
        {
         "w": "$0.6m = 150$",
         "r": "Subtract $0.9m$ and $250$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$1.5m - 0.9m = 0.6m$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$m = \\dfrac{150}{0.6} = 250$",
         "r": "Divide both sides by $0.6$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$y_1 = 250 + 1.5x$ and $y_2 = 400 + 0.9x$",
         "r": "Graph both costs. Use a window such as $0 \\le x \\le 500$ and $0 \\le y \\le 1000$.",
         "m": "M1"
        },
        {
         "w": "$(250, 625)$",
         "r": "Use G-Solv, then INTSECT.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = 250 + 1.5x$ and $g(x) = 400 + 0.9x$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$m = 250$",
         "r": "Read the $x$-coordinate, which is the number of minutes.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 500 0 1100 | fn 1.5x+250 | fd 0.9x+400 | pt 250,625 nw (250, 625) | xl minutes m | yl cost (baht)]]",
         "c": "Plan A is the solid line and Plan B is the dashed line."
        },
        {
         "h": "Then"
        },
        {
         "k": "At $250$ minutes, plan A costs $250 + 375 = 625$ baht and plan B costs $400 + 225 = 625$ baht."
        }
       ],
       "ans": "$250$ minutes"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Which plan is cheaper for $400$ minutes?",
       "sol": [
        {
         "p": "Put the same number of minutes into both plans and see which total is smaller."
        },
        {
         "w": "Plan A: $250 + 1.5(400) = 850$. Plan B: $400 + 0.9(400) = 760$. So plan B",
         "r": "Work out both costs and compare them.",
         "m": "A1"
        },
        {
         "k": "The plans tie at $250$ minutes. After that the cheaper price per minute, plan B's, must win."
        }
       ],
       "ans": "Plan B"
      }
     ],
     "marks": 6
    },
    {
     "id": "b1-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Tickets",
     "stem": "A school sells $180$ tickets for a show. Adult tickets cost $120$ baht and student tickets cost $70$ baht. The total is $15\\,600$ baht.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Let $a$ be the number of adult tickets. Write an equation for the total.",
       "sol": [
        {
         "p": "The two kinds of ticket add to $180$, so one letter is enough to count both."
        },
        {
         "w": "Student tickets: $180 - a$",
         "r": "Take the adult tickets from the total number sold.",
         "m": "M1"
        },
        {
         "w": "$120a + 70(180 - a) = 15\\,600$",
         "r": "Multiply each number of tickets by its price and add.",
         "m": "A1"
        },
        {
         "k": "With $a = 0$ the left side is $70 \\times 180$, the money from $180$ student tickets, as it should be."
        }
       ],
       "ans": "$120a + 70(180 - a) = 15\\,600$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "How many of each ticket did the school sell?",
       "sol": [
        {
         "p": "The equation from part (a) has one unknown, so expand and collect."
        },
        {
         "w": "$120a + 12\\,600 - 70a = 15\\,600$",
         "r": "Expand the bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$70$ multiplies $180 - a$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$50a = 3000$, so $a = 60$",
         "r": "Combine like terms, subtract $12\\,600$, then divide by $50$.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$120a - 70a = 50a$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$60$ adult and $120$ student tickets",
         "r": "Subtract $60$ from $180$.",
         "m": "A1"
        },
        {
         "k": "The money is $60 \\times 120 + 120 \\times 70 = 7200 + 8400 = 15\\,600$ baht."
        }
       ],
       "ans": "$60$ adult and $120$ student tickets"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Units and unit analysis",
   "skills": "1.06",
   "topic": "Using equations",
   "uses": [
    1
   ],
   "goal": "Multiply by fractions that equal $1$, so that the units you do not want cancel.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b1-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why does multiplying by $\\dfrac{60 \\text{ min}}{1 \\text{ h}}$ not change the size of a measurement?",
     "opts": [
      {
       "t": "The hours always cancel",
       "fb": "Units cancel only if hours are in the other fraction, and that is not the reason.",
       "ok": false,
       "y": "Looked at which units cancel, which chooses the fraction but does not explain its size."
      },
      {
       "t": "It changes the size, but only a little",
       "fb": "$60$ minutes and $1$ hour are exactly the same time.",
       "ok": false,
       "y": "Thought that a new number of units means a new amount of time."
      },
      {
       "t": "The top and bottom are equal, so the fraction equals $1$",
       "fb": "Multiplying by $1$ changes the units but not the amount.",
       "ok": true
      },
      {
       "t": "$60$ is a large number",
       "fb": "The size of the number does not matter.",
       "ok": false,
       "y": "Judged by the number $60$ alone and ignored the units."
      }
     ],
     "sol": [
      {
       "p": "Compare the top of the fraction with its bottom: are they really different amounts?"
      },
      {
       "w": "$60 \\text{ min} = 1 \\text{ h}$",
       "r": "Compare the two times: they are the same length."
      },
      {
       "w": "$\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$",
       "r": "Divide equal amounts, which gives $1$.",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$60$ minutes over $1$ hour"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "k": "Try it on $2$ h: $2 \\text{ h} \\times \\dfrac{60 \\text{ min}}{1 \\text{ h}} = 120$ min, which is the same stretch of time."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p5-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to change $5$ kilometers to miles, and $1$ mile is $1.61$ km. Which product is set up correctly?",
     "opts": [
      {
       "t": "$5 \\text{ km} + 1.61 \\text{ mi}$",
       "fb": "Conversions multiply. They do not add.",
       "ok": false,
       "y": "Added two different units, but a change of unit is a multiplication."
      },
      {
       "t": "$5 \\text{ km} \\times \\dfrac{1 \\text{ mi}}{1.61 \\text{ km}}$",
       "fb": "Kilometers cancel and miles stay on top.",
       "ok": true
      },
      {
       "t": "$5 \\text{ km} \\times \\dfrac{1.61 \\text{ km}}{1 \\text{ mi}}$",
       "fb": "The kilometers do not cancel here.",
       "ok": false,
       "y": "Put the unit to be removed on top, so kilometers would not cancel."
      },
      {
       "t": "$5 \\text{ km} \\times \\dfrac{1.61 \\text{ mi}}{1 \\text{ km}}$",
       "fb": "This says that $1$ km is $1.61$ miles, which is backward.",
       "ok": false,
       "y": "Swapped which unit goes with $1.61$."
      }
     ],
     "sol": [
      {
       "p": "Kilometers must disappear, so choose the fraction that has kilometers on the bottom."
      },
      {
       "w": "Put km on the bottom",
       "r": "Place the unit you want to remove underneath, so that it cancels."
      },
      {
       "w": "$5 \\times \\dfrac{1}{1.61} = 3.11$ $(3.1055\\ldots)$ miles",
       "r": "Divide by $1.61$.",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$1$ mile over $1.61$ km"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "k": "A mile is longer than a kilometer, so there should be fewer miles than $5$. Going back, $3.11 \\times 1.61 \\approx 5.0$ km."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student changes $4$ hours to seconds and writes $4 \\times 60 = 240$ seconds. What was left out?",
     "opts": [
      {
       "t": "Nothing",
       "fb": "One hour already has more than $240$ seconds.",
       "ok": false,
       "y": "Did not compare the answer with a known time."
      },
      {
       "t": "A second factor of $60$",
       "fb": "$4 \\times 60$ gives minutes. Each minute has $60$ seconds.",
       "ok": true
      },
      {
       "t": "A factor of $24$",
       "fb": "That changes days to hours.",
       "ok": false,
       "y": "Used a fact about days."
      },
      {
       "t": "Dividing by $60$",
       "fb": "Seconds are smaller than hours, so there must be more of them.",
       "ok": false,
       "y": "Divided when changing to a smaller unit."
      }
     ],
     "sol": [
      {
       "p": "Follow the units. Hours change to minutes first, and minutes change to seconds next."
      },
      {
       "w": "$4 \\text{ h} \\times \\dfrac{60 \\text{ min}}{1 \\text{ h}} = 240 \\text{ min}$",
       "r": "Multiply by a factor that cancels hours.",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$60$ min and $1$ h"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "w": "$240 \\text{ min} \\times \\dfrac{60 \\text{ s}}{1 \\text{ min}} = 14\\,400 \\text{ s}$",
       "r": "Multiply by a factor that cancels minutes.",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$60$ s and $1$ min"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "k": "One hour is $3600$ s, and $4 \\times 3600 = 14\\,400$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p5-f1",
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
     "id": "b1-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Conversions with working",
     "stem": "Show the units in your working.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A recipe needs $12$ ounces of rice. Change this to grams, using $1$ ounce $= 28.35$ g.",
       "sol": [
        {
         "p": "Ounces must be replaced by grams, so multiply by a fraction that has ounces underneath."
        },
        {
         "w": "$12 \\text{ oz} \\times \\dfrac{28.35 \\text{ g}}{1 \\text{ oz}}$",
         "r": "Put ounces on the bottom so that they cancel.",
         "m": "M1",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$28.35$ g over $1$ oz"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "w": "$= 340.2$ g",
         "r": "Multiply $12 \\times 28.35$.",
         "m": "A1"
        },
        {
         "k": "An ounce is a bit less than $30$ g, so the answer should be a bit less than $12 \\times 30 = 360$ g."
        }
       ],
       "ans": "$340.2$ g"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A room is $18$ feet long. Change this to meters, using $1$ inch $= 2.54$ cm and $1$ foot $= 12$ inches.",
       "sol": [
        {
         "p": "No direct feet-to-meters number is given, so build a chain: each fraction trades one unit for the next."
        },
        {
         "w": "$18 \\text{ ft} \\times \\dfrac{12 \\text{ in}}{1 \\text{ ft}} \\times \\dfrac{2.54 \\text{ cm}}{1 \\text{ in}} \\times \\dfrac{1 \\text{ m}}{100 \\text{ cm}}$",
         "r": "Change feet to inches, then to centimeters, then to meters.",
         "m": "M2",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "three fractions, each worth $1$"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "w": "$= \\dfrac{18 \\times 12 \\times 2.54}{100} = 5.49$ $(5.4864)$ m",
         "r": "Cancel the units, leaving meters, and work out the number.",
         "m": "A1"
        },
        {
         "k": "A foot is about $0.3$ m, so $18$ feet should be about $5.4$ m."
        }
       ],
       "ans": "$5.49$ m"
      }
     ],
     "marks": 5
    },
    {
     "id": "b1-p5-f3",
     "type": "frq",
     "level": "Advanced",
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
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Rewriting formulas",
   "skills": "1.09, 1.10",
   "topic": "Using equations",
   "uses": [
    2
   ],
   "goal": "Solve for a letter by the same steps that you use with numbers.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b1-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which formula is $P = 2l + 2w$ solved for $w$?",
     "opts": [
      {
       "t": "$w = \\dfrac{P}{2} - 2l$",
       "fb": "The $2l$ must be divided by $2$ as well.",
       "ok": false,
       "y": "Halved $P$ but forgot to halve $2l$ too."
      },
      {
       "t": "$w = \\dfrac{P - 2l}{2}$",
       "fb": "Subtract $2l$, then divide everything by $2$.",
       "ok": true
      },
      {
       "t": "$w = \\dfrac{P + 2l}{2}$",
       "fb": "The $2l$ is added on the right, so subtract it.",
       "ok": false,
       "y": "Moved $2l$ to the other side without changing its sign."
      },
      {
       "t": "$w = P - 2l - 2$",
       "fb": "The $2$ multiplies $w$, so divide by it instead of subtracting.",
       "ok": false,
       "y": "Took away the $2$ that multiplies $w$, when a factor is undone by dividing."
      }
     ],
     "sol": [
      {
       "p": "Treat $w$ as the only unknown. It is multiplied by $2$ and then $2l$ is added, so undo in reverse."
      },
      {
       "w": "$P - 2l = 2w$",
       "r": "Subtract $2l$ from both sides."
      },
      {
       "w": "$\\dfrac{P - 2l}{2} = w$",
       "r": "Divide the whole left side by $2$.",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "both sides are divided by $2$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "k": "A $5$ by $3$ rectangle has $P = 16$, and $\\dfrac{16 - 10}{2} = 3$, the width."
      },
      {
       "n": "$w = \\dfrac{P}{2} - l$ is an equivalent answer."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p6-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to solve $A = \\dfrac{1}{2}bh$ for $h$. What is the best first step?",
     "opts": [
      {
       "t": "Subtract $\\dfrac{1}{2}$ from both sides",
       "fb": "The $\\tfrac12$ multiplies $bh$. It is not added.",
       "ok": false,
       "y": "Treated the factor $\\tfrac12$ as an added term."
      },
      {
       "t": "Subtract $b$ from both sides",
       "fb": "$b$ multiplies $h$, so divide by it later.",
       "ok": false,
       "y": "Removed $b$ by subtracting, but a factor is removed by dividing."
      },
      {
       "t": "Multiply both sides by $2$",
       "fb": "This clears the fraction and gives $2A = bh$.",
       "ok": true
      },
      {
       "t": "Divide both sides by $2$",
       "fb": "This gives $\\tfrac14 bh$ on the right, which is worse.",
       "ok": false,
       "y": "Halved again, when the $\\tfrac12$ needed to be doubled away."
      }
     ],
     "sol": [
      {
       "p": "The fraction is the awkward part, so look for the move that makes it disappear in one go."
      },
      {
       "w": "$2A = bh$",
       "r": "Multiply both sides by $2$ to clear the fraction.",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "both sides are multiplied by $2$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$\\dfrac{2A}{b} = h$",
       "r": "Divide both sides by $b$."
      },
      {
       "w": "$h = \\dfrac{2A}{b}$",
       "r": "Write the new subject on the left."
      },
      {
       "k": "With $b = 6$ and $h = 4$ the area is $12$, and $\\dfrac{2(12)}{6}$ gives back $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $y = mx + b$ for $x$ and writes $x = \\dfrac{y}{m} - b$. What is wrong?",
     "opts": [
      {
       "t": "They divided only $y$ by $m$",
       "fb": "The $b$ must be divided too: $x = \\dfrac{y - b}{m}$.",
       "ok": true
      },
      {
       "t": "They should have added $b$",
       "fb": "Subtracting $b$ is the correct inverse.",
       "ok": false,
       "y": "Changed the wrong operation: $b$ was added, so it is taken away."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Try $m = 2$, $b = 4$, $y = 10$: then $x = 3$, but this formula gives $1$.",
       "ok": false,
       "y": "Trusted the formula without testing it with numbers."
      },
      {
       "t": "They should have subtracted $m$",
       "fb": "$m$ multiplies $x$, so dividing is right.",
       "ok": false,
       "y": "Tried to subtract a number that multiplies $x$."
      }
     ],
     "sol": [
      {
       "p": "To free $x$, undo the added $b$ before the multiplication by $m$, and see which part the student divided."
      },
      {
       "w": "$y - b = mx$",
       "r": "Subtract $b$ from both sides."
      },
      {
       "w": "$x = \\dfrac{y - b}{m}$",
       "r": "Divide the **whole** left side by $m$.",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "both sides are divided by $m$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "k": "With $m = 2$, $b = 4$ and $y = 10$: $\\dfrac{10 - 4}{2} = 3$, and $2(3) + 4 = 10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One or two steps",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Solve $d = rt$ for $r$.",
       "sol": [
        {
         "p": "The letter wanted, $r$, is only multiplied by $t$, so a single move frees it."
        },
        {
         "w": "$r = \\dfrac{d}{t}$",
         "r": "Divide both sides by $t$, because $t$ multiplies $r$.",
         "m": "A1"
        },
        {
         "k": "Travel $120$ km in $3$ hours: the rate is $40$ km/h, and $40 \\times 3 = 120$."
        }
       ],
       "ans": "$r = \\dfrac{d}{t}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $4x + y = 9$ for $y$, then for $x$.",
       "sol": [
        {
         "p": "Each time, pick out the term that holds the wanted letter and move everything else away from it."
        },
        {
         "w": "$y = 9 - 4x$",
         "r": "Subtract $4x$ from both sides.",
         "m": "A1"
        },
        {
         "w": "$4x = 9 - y$, so $x = \\dfrac{9 - y}{4}$",
         "r": "Go back to the original equation. Subtract $y$, then divide by $4$.",
         "m": "A1"
        },
        {
         "k": "The pair $x = 2$, $y = 1$ fits $4x + y = 9$: $9 - 4(2) = 1$ and $\\dfrac{9 - 1}{4} = 2$."
        }
       ],
       "ans": "$y = 9 - 4x$ and $x = \\dfrac{9 - y}{4}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Solve $v = u + at$ for $a$.",
       "sol": [
        {
         "p": "In $u + at$ the letter $a$ is multiplied first and then $u$ is added, so remove $u$ first."
        },
        {
         "w": "$v - u = at$",
         "r": "Subtract $u$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$a = \\dfrac{v - u}{t}$",
         "r": "Divide both sides by $t$.",
         "m": "A1"
        },
        {
         "k": "With $u = 2$, $a = 3$ and $t = 4$, $v$ is $14$, and $\\dfrac{14 - 2}{4} = 3$."
        }
       ],
       "ans": "$a = \\dfrac{v - u}{t}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b1-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Temperature",
     "stem": "The formula $C = \\dfrac{5}{9}(F - 32)$ changes degrees Fahrenheit to degrees Celsius.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve the formula for $F$.",
       "sol": [
        {
         "p": "The wanted letter $F$ is inside a bracket that is multiplied by a fraction. Undo from the outside in."
        },
        {
         "w": "$9C = 5(F - 32)$",
         "r": "Multiply both sides by $9$.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "both sides are multiplied by $9$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$\\dfrac{9C}{5} = F - 32$",
         "r": "Divide both sides by $5$.",
         "m": "M1"
        },
        {
         "w": "$F = \\dfrac{9}{5}C + 32$",
         "r": "Add $32$ to both sides.",
         "m": "A1"
        },
        {
         "k": "Water boils at $212^\\circ$F, which is $100^\\circ$C. The new equation gives $\\tfrac95(100) + 32 = 212$."
        }
       ],
       "ans": "$F = \\dfrac{9}{5}C + 32$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A day in Bangkok reaches $35^\\circ$C. Find this temperature in degrees Fahrenheit.",
       "sol": [
        {
         "p": "The temperature given is in Celsius, so use the version from part (a) that starts with $C$."
        },
        {
         "w": "$F = \\dfrac{9}{5}(35) + 32$",
         "r": "Put $C = 35$ into the new formula.",
         "m": "M1",
         "rules": [
          [
           "Celsius to Fahrenheit",
           "$F = \\dfrac95 C + 32$",
           "$C = 35$"
          ]
         ],
         "y": "A step of $5$ degrees Celsius is a step of $9$ degrees Fahrenheit, and water freezes at $0$ and $32$."
        },
        {
         "w": "$F = 63 + 32 = 95$, so $95^\\circ$F",
         "r": "Multiply before you add.",
         "m": "A1"
        },
        {
         "k": "Go back with the first formula: $\\tfrac59(95 - 32) = \\tfrac59(63) = 35$."
        }
       ],
       "ans": "$95^\\circ$F"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "At which temperature are the two readings the same number?",
       "sol": [
        {
         "p": "\"The same number\" means $F$ and $C$ have one value, so one letter can stand for both."
        },
        {
         "f": "[[plot -70 40 -90 100 | fn 1.8*x+32 | fd x | pt -40,-40 se (x, x) | xl °C | yl °F | step 20 20]]",
         "c": "Let $x$ be the shared reading. The dashed line is where the two readings are equal."
        },
        {
         "w": "$x = \\dfrac{9}{5}x + 32$",
         "r": "Write $x$ for the shared reading, in place of both $F$ and $C$.",
         "m": "M1",
         "rules": [
          [
           "Celsius to Fahrenheit",
           "$F = \\dfrac95 C + 32$",
           "$F = x$ and $C = x$"
          ]
         ],
         "y": "A step of $5$ degrees Celsius is a step of $9$ degrees Fahrenheit, and water freezes at $0$ and $32$."
        },
        {
         "w": "$-\\dfrac{4}{5}x = 32$, so $x = -40$",
         "r": "Subtract $\\tfrac95 x$ from both sides, then multiply by $-\\tfrac54$.",
         "m": "A1"
        },
        {
         "k": "Change $-40^\\circ$F to Celsius: $\\tfrac59(-40 - 32) = \\tfrac59(-72) = -40$."
        }
       ],
       "ans": "$-40$ degrees"
      }
     ],
     "marks": 7
    },
    {
     "id": "b1-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "The volume of a pyramid",
     "stem": "A pyramid has the volume $V = \\dfrac{1}{3}Bh$, where $B$ is the area of its base and $h$ is its height.\n\n[[solid pyr 6 9 | h h]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve the formula for $B$.",
       "sol": [
        {
         "p": "$B$ is multiplied by $h$ and by a third, so undo the fraction first and then the $h$."
        },
        {
         "w": "$3V = Bh$",
         "r": "Multiply both sides by $3$.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "both sides are multiplied by $3$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$B = \\dfrac{3V}{h}$",
         "r": "Divide both sides by $h$.",
         "m": "A1"
        },
        {
         "k": "Put it back into the first equation: $\\tfrac13 \\cdot \\dfrac{3V}{h} \\cdot h = V$."
        }
       ],
       "ans": "$B = \\dfrac{3V}{h}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the base area of a pyramid with volume $120$ cm$^3$ and height $9$ cm.",
       "sol": [
        {
         "p": "The volume and height are known, so the new version from part (a) gives the base area at once."
        },
        {
         "w": "$B = \\dfrac{3(120)}{9} = \\dfrac{360}{9}$",
         "r": "Put in $V = 120$ and $h = 9$.",
         "m": "M1",
         "rules": [
          [
           "Pyramid volume",
           "$V = \\dfrac13 \\times \\text{base area} \\times h$",
           "$V = 120$ and $h = 9$, solved for $B$"
          ]
         ],
         "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
        },
        {
         "w": "$B = 40$ cm$^2$",
         "r": "Divide $360$ by $9$. An area has square units.",
         "m": "A1"
        },
        {
         "k": "A pyramid with base $40$ and height $9$ has volume $\\tfrac13 \\cdot 40 \\cdot 9 = 120$."
        }
       ],
       "ans": "$40$ cm$^2$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Function notation",
   "skills": "N1.01",
   "topic": "Functions",
   "uses": [
    1
   ],
   "goal": "Find the output for an input, and find the input for an output.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b1-p7-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does $f(3) = 8$ mean?",
     "opts": [
      {
       "t": "$f$ equals $\\tfrac83$",
       "fb": "$f$ is the name of a function, not a number.",
       "ok": false,
       "y": "Treated the letter $f$ as a number to solve for."
      },
      {
       "t": "When the input is $8$, the output is $3$",
       "fb": "The number in the bracket is the input.",
       "ok": false,
       "y": "Swapped the input with the output."
      },
      {
       "t": "When the input is $3$, the output is $8$",
       "fb": "The point $(3, 8)$ is on the graph of $f$.",
       "ok": true
      },
      {
       "t": "$f$ times $3$ equals $8$",
       "fb": "The brackets do not mean multiplication here.",
       "ok": false,
       "y": "Read the brackets as a multiplication."
      }
     ],
     "sol": [
      {
       "p": "Read the notation from the inside out: what is put in, and what comes out?"
      },
      {
       "w": "$f(\\text{input}) = \\text{output}$",
       "r": "Place the input inside the brackets.",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$a = 3$, and the output is $8$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "f": "[[plot 0 6 0 11 | fn x^2/3+5 ; 0 5 | guide 3,0 3,8 | guide 0,8 3,8 | pt 3,8 nw (3, 8)]]",
       "c": "One function with this value. The input is on the $x$-axis and the output is on the $y$-axis."
      },
      {
       "w": "$x = 3$ and $y = 8$, so $(3, 8)$ is on the graph",
       "r": "Translate to a point, since $f(x)$ is another name for $y$."
      },
      {
       "k": "For $f(x) = 2x + 2$, putting in $3$ does give $8$, and $(3, 8)$ is on that line."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p7-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Let $g(x) = 7 - 2x$. What do you do first to solve $g(x) = 15$?",
     "opts": [
      {
       "t": "Write $7 - 2x = 15$",
       "fb": "The output is $15$, so replace $g(x)$ with $15$.",
       "ok": true
      },
      {
       "t": "Work out $7 - 2(15)$",
       "fb": "That is $g(15)$, where $15$ is the input.",
       "ok": false,
       "y": "Put $15$ in as the input, but it is the output."
      },
      {
       "t": "Write $x = 15$",
       "fb": "$15$ is the output here.",
       "ok": false,
       "y": "Took the number on the right to be the value of $x$."
      },
      {
       "t": "Write $g = 15x$",
       "fb": "The bracket does not mean multiply.",
       "ok": false,
       "y": "Read $g(x)$ as $g$ times $x$."
      }
     ],
     "sol": [
      {
       "p": "The $15$ sits where the output goes, so ask what expression stands for the output."
      },
      {
       "w": "$7 - 2x = 15$",
       "r": "Replace $g(x)$ by its expression and set it equal to $15$.",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$g(x)$ is the output"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$-2x = 8$, so $x = -4$",
       "r": "Subtract $7$, then divide by $-2$."
      },
      {
       "f": "[[plot -7 4 -3 18 | grid | fn 7-2*x | ha 15 | pt -4,15 e (−4, 15)]]",
       "c": "The graph of $g$ has height $15$ at $x = -4$."
      },
      {
       "k": "Put the answer back: seven minus twice $-4$ is $7 + 8$, which gives the output $15$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Let $f(x) = 3x - 4$. A student is asked to solve $f(x) = 11$ and writes $3(11) - 4 = 29$. What went wrong?",
     "opts": [
      {
       "t": "$11$ is the output, not the input",
       "fb": "Set the whole rule equal to $11$ and solve for $x$.",
       "ok": true
      },
      {
       "t": "$3(11)$ should be $311$",
       "fb": "$3(11)$ means $3 \\times 11$.",
       "ok": false,
       "y": "Read $3x$ as putting digits side by side."
      },
      {
       "t": "The student should subtract $4$ first",
       "fb": "The order was correct for finding $f(11)$.",
       "ok": false,
       "y": "Looked for an error in the arithmetic."
      },
      {
       "t": "Nothing went wrong",
       "fb": "$29$ is $f(11)$. The question gave the output.",
       "ok": false,
       "y": "Mixed up finding an output and finding an input."
      }
     ],
     "sol": [
      {
       "p": "Look at where the number stands. In $f(x) = 11$ the number is on the output side."
      },
      {
       "w": "$3x - 4 = 11$",
       "r": "Replace $f(x)$ with its rule.",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "the output is $11$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$3x = 15$, so $x = 5$",
       "r": "Add $4$ to both sides, then divide by $3$.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "add $4$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "k": "The input $5$ gives $15 - 4$, which is the output $11$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b1-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Input and output",
     "stem": "Let $f(x) = 6x - 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(4)$ and $f(-1)$.",
       "sol": [
        {
         "p": "Both questions give an input, so each one is a substitution into the same expression."
        },
        {
         "w": "$f(4) = 6(4) - 5 = 19$",
         "r": "Replace $x$ with $4$.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$a = 4$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$f(-1) = 6(-1) - 5 = -11$",
         "r": "Replace $x$ with $-1$.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$a = -1$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "k": "The inputs differ by $5$, so with slope $6$ the outputs should differ by $30$: $19 - (-11) = 30$."
        }
       ],
       "ans": "$f(4) = 19$ and $f(-1) = -11$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $x$ if $f(x) = 13$.",
       "sol": [
        {
         "p": "This time the output, $13$, is given and the input is wanted."
        },
        {
         "f": "[[plot -3 5 -12 20 | fn 6*x-5 | guide 3,0 3,13 | guide 0,13 3,13 | pt 3,13 nw (?, 13)]]",
         "c": ""
        },
        {
         "w": "$6x - 5 = 13$",
         "r": "Set the expression for $f(x)$ equal to $13$.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$f(x) = 13$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$6x = 18$, so $x = 3$",
         "r": "Add $5$, then divide by $6$.",
         "m": "A1"
        },
        {
         "k": "Six lots of $3$ are $18$, and taking $5$ leaves $13$, the output asked for."
        }
       ],
       "ans": "$x = 3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "b1-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A context",
     "stem": "The function $P(h) = 45h + 20$ gives pay in baht for $h$ hours of work.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $P(6)$ and say what it means.",
       "sol": [
        {
         "p": "Substitute the hours, then say what the number means with its unit."
        },
        {
         "w": "$P(6) = 45(6) + 20 = 290$",
         "r": "Substitute $h = 6$.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "the input $h = 6$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$6$ hours of work pays $290$ baht",
         "r": "Say it in words.",
         "m": "A1"
        },
        {
         "k": "Five hours would pay $245$ baht, which is $45$ baht less."
        }
       ],
       "ans": "$290$ baht"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $P(h) = 470$.",
       "sol": [
        {
         "p": "The pay is given and the hours are unknown."
        },
        {
         "w": "$45h + 20 = 470$",
         "r": "Set the pay equal to $470$.",
         "m": "M1"
        },
        {
         "w": "$h = 10$",
         "r": "Subtract $20$ and divide by $45$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 0 600 | fn 45x+20 | ha 470 | pt 10,470 nw (10, 470) | xl hours h | yl pay (baht)]]",
         "c": ""
        },
        {
         "k": "Ten hours at $45$ baht is $450$, plus $20$."
        }
       ],
       "ans": "$10$ hours"
      }
     ],
     "marks": 4
    },
    {
     "id": "b1-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From a graph",
     "stem": "The graph shows $y = f(x)$.\n\n[[plot -8 8 -6 6 | grid | seg -6,-2 -2,4 cc | seg -2,4 4,-2 -c]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(-2)$ and $f(4)$.",
       "sol": [
        {
         "p": "On a graph the input is read along the bottom and the output up the side."
        },
        {
         "w": "$f(-2) = 4$",
         "r": "Find $-2$ on the $x$-axis, go to the graph and read the height.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$a = -2$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$f(4) = -2$",
         "r": "Do the same with $4$.",
         "m": "A1"
        },
        {
         "k": "The graph's highest point is $(-2, 4)$ and its right end is $(4, -2)$."
        }
       ],
       "ans": "$f(-2) = 4$ and $f(4) = -2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find all the values of $x$ with $f(x) = 1$.",
       "sol": [
        {
         "p": "$f(x) = 1$ fixes the height, so look for every point of the graph at that height."
        },
        {
         "w": "Draw the horizontal line $y = 1$",
         "r": "Look for points at height $1$, since $1$ is the output.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = 1$, so the second graph is $y = 1$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$x = -4$ and $x = 1$",
         "r": "Read the two places where the line meets the graph.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | seg -6,-2 -2,4 cc | seg -2,4 4,-2 -c | ha 1 | pt -4,1 nw (−4, 1) | pt 1,1 ne (1, 1)]]",
         "c": ""
        },
        {
         "k": "From $(-6, -2)$, two steps across climb $3$ to $(-4, 1)$. From $(-2, 4)$, three steps drop $3$ to $(1, 1)$."
        }
       ],
       "ans": "$x = -4$ and $x = 1$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The function $T(h)$ gives the temperature of an oven, in $^\\circ$C, $h$ minutes after it is turned on. Explain what $T(5) = 120$ and $T(0) = T(40)$ mean.",
       "sol": [
        {
         "p": "In $T(h)$ the number in the brackets is a time and the value is a temperature. Say each statement that way."
        },
        {
         "w": "$T(5) = 120$: after $5$ minutes the oven is at $120^\\circ$C",
         "r": "Read the input as time and the output as temperature.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$a = 5$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$T(0) = T(40)$: the oven has the same temperature after $40$ minutes as at the start",
         "r": "Read the equal outputs for two different times.",
         "m": "A1"
        },
        {
         "k": "An oven that heats up and later cools can pass through its starting temperature again."
        }
       ],
       "ans": "After $5$ minutes it is $120^\\circ$C. After $40$ minutes it is back to its starting temperature."
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "b1-a-s-m1",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which phrase matches $3(n + 4)$?",
   "opts": [
    {
     "t": "The sum of three times a number and $4$",
     "fb": "This is also $3n + 4$.",
     "ok": false,
     "y": "Made the same slip in other words: the sum is formed after tripling."
    },
    {
     "t": "Three more than four times a number",
     "fb": "This is $4n + 3$.",
     "ok": false,
     "y": "Swapped the jobs of the $3$ and the $4$."
    },
    {
     "t": "Three times the sum of a number and $4$",
     "fb": "The bracket is worked out first, then multiplied by $3$.",
     "ok": true
    },
    {
     "t": "Four more than three times a number",
     "fb": "This is $3n + 4$.",
     "ok": false,
     "y": "Multiplied only the number $n$ by $3$ and left the $4$ outside."
    }
   ],
   "sol": [
    {
     "p": "The bracket is worked out first, so the phrase must say that the adding happens before the tripling."
    },
    {
     "w": "$n + 4$ is \"the sum of a number and $4$\"",
     "r": "Read the bracket first."
    },
    {
     "w": "$3(n + 4)$ is \"three times the sum of a number and $4$\"",
     "r": "Apply the $3$ to the whole sum."
    },
    {
     "k": "With $n = 1$: the sum is $5$ and three times it is $15$, which matches $3(1 + 4)$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is $5 - 2(x - 4) = 9$ after the bracket is expanded?",
   "opts": [
    {
     "t": "$5 - 2x - 4 = 9$",
     "fb": "The $-2$ multiplies both terms.",
     "ok": false,
     "y": "Multiplied only the first term."
    },
    {
     "t": "$3(x - 4) = 9$",
     "fb": "Multiply before you subtract. The $2$ belongs to the bracket.",
     "ok": false,
     "y": "Worked out $5 - 2$ first."
    },
    {
     "t": "$5 - 2x - 8 = 9$",
     "fb": "Check the sign of $-2 \\times (-4)$.",
     "ok": false,
     "y": "Kept a minus sign on the last term."
    },
    {
     "t": "$5 - 2x + 8 = 9$",
     "fb": "$-2 \\times (-4) = +8$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Multiplying comes before subtracting, so $-2$ goes to both terms in the bracket and $5$ waits."
    },
    {
     "w": "$-2(x - 4) = -2x + 8$",
     "r": "Multiply each term by $-2$.",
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
     "w": "$5 - 2x + 8 = 9$",
     "r": "Put the $5$ back in front."
    },
    {
     "k": "Both forms have the solution $x = 2$: $5 - 2(-2) = 9$ and $5 - 4 + 8 = 9$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Solving an equation gives $0 = 7$ after correct steps. What is true about the equation?",
   "opts": [
    {
     "t": "Every number is a solution",
     "fb": "This needs a true statement, such as $7 = 7$.",
     "ok": false,
     "y": "Treated a false statement as if it were always true."
    },
    {
     "t": "Its solution is $7$",
     "fb": "The variable has disappeared.",
     "ok": false,
     "y": "Took the right side of the last line to be the value of the variable."
    },
    {
     "t": "It has no solution",
     "fb": "$0 = 7$ is false for every value of the variable.",
     "ok": true
    },
    {
     "t": "Its solution is $0$",
     "fb": "The $0$ is not a value of the variable.",
     "ok": false,
     "y": "Took the left side of the last line to be the value of the variable."
    }
   ],
   "sol": [
    {
     "p": "No letter is left in $0 = 7$, so the only question is whether the statement is true."
    },
    {
     "w": "$0 = 7$ is false",
     "r": "Judge the statement. The variable has gone, so no value can change it.",
     "rules": [
      [
       "Variable cancels out",
       "a true statement left: every real number is a solution; a false one: no solution",
       "the statement $0 = 7$ is false"
      ]
     ],
     "y": "With the variable gone, no choice of it can change whether the statement is true."
    },
    {
     "w": "No solution",
     "r": "The original equation can never be true."
    },
    {
     "k": "An equation like $x + 7 = x$ gives $7 = 0$, and no number equals itself plus $7$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "A taxi charges $35$ baht to start and $6$ baht for each kilometer. A ride costs $113$ baht. Which equation finds the distance, $d$ km?",
   "opts": [
    {
     "t": "$35d + 6 = 113$",
     "fb": "The $35$ baht is paid only once.",
     "ok": false,
     "y": "Multiplied the fixed charge by the distance."
    },
    {
     "t": "$6(d + 35) = 113$",
     "fb": "This charges $6$ baht for each of the $35$ baht.",
     "ok": false,
     "y": "Put the fixed charge inside the bracket."
    },
    {
     "t": "$41d = 113$",
     "fb": "The two charges cannot be joined before multiplying.",
     "ok": false,
     "y": "Added a fixed amount and a rate."
    },
    {
     "t": "$35 + 6d = 113$",
     "fb": "The start charge is paid once, and $6$ baht is paid $d$ times.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Decide which amount depends on the distance. That one is multiplied by $d$."
    },
    {
     "w": "cost $= 35 + 6 \\times d$",
     "r": "Add the start charge to the charge for $d$ kilometers."
    },
    {
     "w": "$35 + 6d = 113$",
     "r": "Set the cost equal to $113$."
    },
    {
     "k": "It gives $6d = 78$ and $d = 13$, a sensible distance for a taxi."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-m5",
   "type": "mcq",
   "kind": "Longest length",
   "stem": "Which length is the longest?",
   "opts": [
    {
     "t": "$1400$ m",
     "fb": "Compare with $1.5$ km in meters.",
     "ok": false,
     "y": "Compared the numbers without changing units."
    },
    {
     "t": "$90\\,000$ cm",
     "fb": "That is $900$ m.",
     "ok": false,
     "y": "Took the biggest number to be the biggest length."
    },
    {
     "t": "$1.5$ km",
     "fb": "That is $1500$ m.",
     "ok": true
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
    5
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-m6",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which is $y$ from the equation $4x - 2y = 10$?",
   "opts": [
    {
     "t": "$y = 4x - 10$",
     "fb": "The $y$ still has a number in front.",
     "ok": false,
     "y": "Stopped before dividing by the coefficient."
    },
    {
     "t": "$y = 2x + 5$",
     "fb": "Watch the sign of $10$ when dividing by $-2$.",
     "ok": false,
     "y": "Lost the negative sign on one term."
    },
    {
     "t": "$y = 5 - 2x$",
     "fb": "Both signs change when dividing by a negative.",
     "ok": false,
     "y": "Divided by $2$ instead of $-2$."
    },
    {
     "t": "$y = 2x - 5$",
     "fb": "Subtract $4x$, then divide every term by $-2$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Get the term with $y$ alone, then divide by everything in front of $y$."
    },
    {
     "w": "$-2y = 10 - 4x$",
     "r": "Subtract $4x$ from both sides.",
     "rules": [
      [
       "Balancing an equation",
       "if $a = b$, then $a + c = b + c$, and the same for subtracting",
       "subtract $4x$"
      ]
     ],
     "y": "A balance stays level when the same weight is added to or taken from both sides."
    },
    {
     "w": "$y = 2x - 5$",
     "r": "Divide every term by $-2$."
    },
    {
     "k": "The point $(3, 1)$ satisfies both forms: $2(3) - 5 = 1$ and $12 - 2 = 10$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A plant is $h(t) = 4 + 3t$ cm tall after $t$ weeks. What does $h(5) = 19$ mean?",
   "opts": [
    {
     "t": "$h$ times $5$ is $19$",
     "fb": "The brackets show an input, not multiplication.",
     "ok": false,
     "y": "Read function notation as a product."
    },
    {
     "t": "The plant grows $19$ cm in $5$ weeks",
     "fb": "It was already $4$ cm tall at the start.",
     "ok": false,
     "y": "Took the height for the growth."
    },
    {
     "t": "After $19$ weeks the plant is $5$ cm tall",
     "fb": "The number in the bracket is the input.",
     "ok": false,
     "y": "Swapped the input and the output."
    },
    {
     "t": "After $5$ weeks the plant is $19$ cm tall",
     "fb": "The input is weeks and the output is centimeters.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Match each number to its unit: the number in the bracket is $t$ and the result is $h$."
    },
    {
     "w": "$t = 5$ weeks, $h = 19$ cm",
     "r": "Name the input and the output.",
     "rules": [
      [
       "Function notation",
       "$f(a)$ is the output when the input is $a$",
       "$a = 5$"
      ]
     ],
     "y": "The brackets name what goes into the rule."
    },
    {
     "k": "$4 + 3(5) = 19$, so the statement is true for this rule."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which equation has exactly one solution?",
   "opts": [
    {
     "t": "$|x - 8| = 0$",
     "fb": "Only $x = 8$ is $0$ units away from $8$.",
     "ok": true
    },
    {
     "t": "$|x - 8| = -3$",
     "fb": "This has no solution.",
     "ok": false,
     "y": "A distance cannot be negative, so nothing fits."
    },
    {
     "t": "$|x - 8| = 3$",
     "fb": "This has two solutions, $11$ and $5$.",
     "ok": false,
     "y": "A positive distance can be walked in two directions from $8$."
    },
    {
     "t": "$|x| = 8$",
     "fb": "This has two solutions, $8$ and $-8$.",
     "ok": false,
     "y": "Both $8$ and $-8$ are $8$ away from zero."
    }
   ],
   "sol": [
    {
     "p": "Think of each equation as a distance from a point, and ask when only one number can have it."
    },
    {
     "f": "[[nl 4 12 1 | {8}]]",
     "c": "Only 8 is 0 units from 8."
    },
    {
     "w": "$x - 8 = 0$",
     "r": "Remove the bars: $0$ is the only number whose absolute value is $0$.",
     "rules": [
      [
       "Distance on a number line",
       "$|x - c|$ is the distance from $x$ to $c$",
       "$c = 8$ and the distance is $0$"
      ]
     ],
     "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
    },
    {
     "w": "$x = 8$",
     "r": "Add $8$. One equation gives one solution."
    },
    {
     "k": "Any other number, such as $9$, is a positive distance from $8$, so it cannot give $0$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Two-step equations",
   "stem": "Solve each equation.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$\\dfrac{n}{3} - 8 = -2$",
     "sol": [
      {
       "p": "$n$ is divided by $3$ and then $8$ is taken away, so undo the subtraction first."
      },
      {
       "w": "$\\dfrac{n}{3} = 6$",
       "r": "Add $8$ to both sides.",
       "m": "M1"
      },
      {
       "w": "$n = 18$",
       "r": "Multiply both sides by $3$.",
       "m": "A1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "both sides are multiplied by $3$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "k": "A third of $18$ is $6$, and $6 - 8 = -2$."
      }
     ],
     "ans": "$n = 18$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$4 - 7t = 32$",
     "sol": [
      {
       "p": "The $4$ is a separate term, so remove it first and keep the minus sign with $7t$."
      },
      {
       "w": "$-7t = 28$",
       "r": "Subtract $4$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$t = -4$",
       "r": "Divide both sides by $-7$.",
       "m": "A1"
      },
      {
       "k": "Seven times $-4$ is $-28$, and $4 - (-28) = 32$."
      }
     ],
     "ans": "$t = -4$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Solve",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $7 - 2(3x - 4) = 3 - 2x$.",
     "sol": [
      {
       "p": "Open the bracket before combining anything, since the $-2$ belongs to both terms inside."
      },
      {
       "w": "$7 - 6x + 8 = 3 - 2x$",
       "r": "Expand the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-2$ multiplies both $3x$ and $-4$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$15 - 6x = 3 - 2x$",
       "r": "Combine $7 + 8$.",
       "m": "A1"
      },
      {
       "w": "$12 = 4x$, so $x = 3$",
       "r": "Add $6x$ and subtract $3$ on both sides, then divide by $4$.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 6 -12 18 | line -6,15 | dash -2,3 | pt 3,-3 ne (3, −3)]]",
       "c": "The graphs of the two sides meet at x = 3."
      },
      {
       "k": "Each side of the original comes to $-3$ when $x = 3$."
      }
     ],
     "ans": "$x = 3$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "One, none or all",
   "stem": "State whether each equation has one solution, no solution or all real numbers as solutions. If it has one, find it.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$4(2x - 1) - 3x = 5x + 6$",
     "sol": [
      {
       "p": "Three outcomes are possible, so tidy both sides fully and only then compare the $x$-terms."
      },
      {
       "w": "$8x - 4 - 3x = 5x + 6$",
       "r": "Expand the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$4$ multiplies both $2x$ and $-1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$5x - 4 = 5x + 6$",
       "r": "Combine $8x - 3x$.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$8x$ and $-3x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$-4 = 6$, which is false, so there is no solution",
       "r": "Subtract $5x$ from both sides. The $x$-terms cancel.",
       "m": "A1",
       "rules": [
        [
         "Variable cancels out",
         "a true statement left: every real number is a solution; a false one: no solution",
         "the statement left is false"
        ]
       ],
       "y": "With the variable gone, no choice of it can change whether the statement is true."
      },
      {
       "k": "At $x = 1$ the sides are $1$ and $11$. At $x = 2$ they are $6$ and $16$. They stay $10$ apart."
      }
     ],
     "ans": "No solution"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "$6 - 2(x - 1) = 8 - 5x$",
     "sol": [
      {
       "p": "Expand with care over the minus sign. If the $x$-terms on the two sides differ, expect exactly one solution."
      },
      {
       "w": "$6 - 2x + 2 = 8 - 5x$",
       "r": "Expand the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-2$ multiplies both $x$ and $-1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$8 - 2x = 8 - 5x$",
       "r": "Combine $6 + 2$.",
       "m": ""
      },
      {
       "w": "$3x = 0$",
       "r": "Add $5x$ to both sides, then subtract $8$.",
       "m": "A1"
      },
      {
       "w": "One solution, $x = 0$",
       "r": "Divide by $3$. Zero is an ordinary solution.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 5 -4 14 | grid | line -2,8 | dash -5,8 | pt 0,8 ne (0, 8)]]",
       "c": "The two sides are equal only at x = 0."
      },
      {
       "k": "At $x = 0$ the left side is $6 - 2(-1) = 8$, and the right side is also $8$."
      }
     ],
     "ans": "One solution, $x = 0$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Two shelves",
   "stem": "A plank is $210$ cm long. It is cut into two shelves. One shelf is $36$ cm longer than the other.\n\n[[geo auto 320 70 | poly 0,0 8.7,0 8.7,1.2 0,1.2 | poly 8.7,0 21,0 21,1.2 8.7,1.2 | side 8.7,0 0,0 s | side 21,0 8.7,0 s + 36]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Let the shorter shelf be $s$ cm. Write an equation for the length of the plank.",
     "sol": [
      {
       "p": "The two pieces together make the whole plank, so add their lengths."
      },
      {
       "w": "longer shelf $= s + 36$",
       "r": "Write the longer shelf in terms of $s$.",
       "m": "M1"
      },
      {
       "w": "$s + (s + 36) = 210$",
       "r": "Add the two lengths, and set the sum equal to $210$.",
       "m": "A1"
      },
      {
       "k": "If the shelves were equal each would be $105$ cm, so $s$ must be less than $105$."
      }
     ],
     "ans": "$s + (s + 36) = 210$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the length of each shelf.",
     "sol": [
      {
       "p": "Collect the $s$-terms first. Then it is a two-step equation."
      },
      {
       "w": "$2s + 36 = 210$",
       "r": "Add the like terms.",
       "m": "M1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$s + s$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$2s = 174$, so $s = 87$",
       "r": "Subtract $36$ from both sides, then divide by $2$.",
       "m": "A1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "subtract $36$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$87 + 36 = 123$",
       "r": "Find the longer shelf too.",
       "m": "A1"
      },
      {
       "k": "$87 + 123 = 210$, and the difference is $36$."
      }
     ],
     "ans": "$87$ cm and $123$ cm"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Water from a tap",
   "stem": "A tap fills a $1.5$ liter bottle in $20$ seconds.",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How long does it take to fill a $60$ liter tank?",
     "sol": [
      {
       "p": "The tap runs steadily, so liters and seconds stay in proportion."
      },
      {
       "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 1.44,-0.18 1.44,0.18 | seg 1.44,1.02 1.44,1.38 | name 1.44,1.9 1.5 | name 1.44,-0.7 20 | seg 11.4,-0.18 11.4,0.18 | seg 11.4,1.02 11.4,1.38 | name 11.4,1.9 60 | name 11.4,-0.7 x | name -1.69,1.2 liters | name -1.69,0 seconds]]",
       "c": "Let $x$ be the time in seconds. The spacing is not to scale."
      },
      {
       "w": "$\\dfrac{1.5 \\text{ L}}{20 \\text{ s}} = \\dfrac{60 \\text{ L}}{x \\text{ s}}$",
       "r": "Write a proportion with liters on top on both sides.",
       "m": "M1"
      },
      {
       "w": "$1.5x = 1200$, so $x = 800$ s",
       "r": "Cross multiply, then divide by $1.5$.",
       "m": "A1",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$a = 1.5$, $b = 20$, $c = 60$, $d = x$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "k": "The tank holds $40$ bottles, since $40 \\times 1.5 = 60$, and $40 \\times 20 = 800$ seconds."
      }
     ],
     "ans": "$800$ seconds"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Write the flow of the tap in liters per hour. Show the units.",
     "sol": [
      {
       "p": "Liters per hour needs hours on the bottom, so replace seconds with a fraction equal to $1$."
      },
      {
       "w": "$\\dfrac{1.5 \\text{ L}}{20 \\text{ s}} \\times \\dfrac{3600 \\text{ s}}{1 \\text{ h}}$",
       "r": "Put seconds on top in the second fraction so that they cancel.",
       "m": "M1",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$3600$ s over $1$ h"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "w": "$= \\dfrac{5400}{20}$",
       "r": "Multiply $1.5 \\times 3600$.",
       "m": "A1"
      },
      {
       "w": "$= 270$ L/h",
       "r": "Divide by $20$.",
       "m": "A1"
      },
      {
       "k": "In one minute the tap gives three lots of $1.5$, or $4.5$ L, and $60 \\times 4.5 = 270$."
      }
     ],
     "ans": "$270$ liters per hour"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A taxi fare",
   "stem": "The fare $C$, in baht, for a taxi ride of $d$ km is $C = 35 + 8d$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Make $d$ the subject.",
     "sol": [
      {
       "p": "Undo the adding first and the multiplying second."
      },
      {
       "w": "$C - 35 = 8d$",
       "r": "Subtract $35$ from both sides.",
       "m": "M1",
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
       "w": "$d = \\dfrac{C - 35}{8}$",
       "r": "Divide by $8$.",
       "m": "A1"
      },
      {
       "k": "A $2$ km ride costs $51$, and $\\dfrac{51 - 35}{8} = 2$."
      }
     ],
     "ans": "$d = \\dfrac{C - 35}{8}$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How far can a passenger travel for $131$ baht?",
     "sol": [
      {
       "p": "Put the fare into the rearranged formula."
      },
      {
       "w": "$d = \\dfrac{131 - 35}{8} = 12$ km",
       "r": "Substitute $C = 131$.",
       "m": "A1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$C = 131$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "k": "The fare for $12$ km is $35 + 96 = 131$."
      }
     ],
     "ans": "$12$ km"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A second company charges $C = f + rd$. Make $r$ the subject.",
     "sol": [
      {
       "p": "The rate multiplies the distance and has the fixed charge added to it."
      },
      {
       "w": "$C - f = rd$",
       "r": "Subtract $f$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$r = \\dfrac{C - f}{d}$",
       "r": "Divide by $d$.",
       "m": "A1"
      },
      {
       "k": "With $f = 35$, $d = 12$, $C = 131$ this gives the rate $8$."
      }
     ],
     "ans": "$r = \\dfrac{C - f}{d}$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A phone battery",
   "stem": "The battery level of a phone, in percent, after $t$ hours is $B(t) = 96 - 8t$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $B(5)$ and explain what it means.",
     "sol": [
      {
       "p": "The $5$ is a time in hours, so put it into the function and read the result as a percent."
      },
      {
       "w": "$B(5) = 96 - 8(5) = 56$",
       "r": "Put in $t = 5$.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "the input is $t = 5$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "After $5$ hours the battery is at $56\\%$",
       "r": "Say it in words: time goes in, level comes out.",
       "m": "A1"
      },
      {
       "k": "Losing $8$ points an hour for $5$ hours takes $40$ from $96$."
      }
     ],
     "ans": "$56$; the battery is at $56\\%$ after $5$ hours"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $B(t) = 20$.",
     "sol": [
      {
       "p": "This time the level is given and the time is unknown."
      },
      {
       "w": "$96 - 8t = 20$",
       "r": "Set the level equal to $20$.",
       "m": "M1"
      },
      {
       "w": "$-8t = -76$, so $t = 9.5$ hours",
       "r": "Subtract $96$, then divide by $-8$.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$B(t) = 20$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "f": "[[plot 0 14 0 110 | fn 96-8x ; 0 12 | pt 5,56 ne (5, 56) | pt 9.5,20 ne (9.5, 20) | xl time (hours) | yl battery (%)]]",
       "c": ""
      },
      {
       "k": "The battery must fall $76$ points, and $76 \\div 8 = 9.5$."
      }
     ],
     "ans": "$t = 9.5$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Two answers",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $4|3x + 2| - 10 = 34$.",
     "sol": [
      {
       "p": "Peel off the $-10$ and then the $4$, so that the bars stand alone before splitting."
      },
      {
       "w": "$4|3x + 2| = 44$, so $|3x + 2| = 11$",
       "r": "Add $10$, then divide by $4$.",
       "m": "M1"
      },
      {
       "w": "$3x + 2 = 11$ or $3x + 2 = -11$",
       "r": "Split into two equations.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = 3x + 2$ and $k = 11$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$x = 3$",
       "r": "Subtract $2$, then divide by $3$.",
       "m": "A1"
      },
      {
       "w": "$x = -\\dfrac{13}{3}$",
       "r": "Do the same with the second equation.",
       "m": "A1"
      },
      {
       "f": "[[nl -6 5 1 | {-4.333} U {3}]]",
       "c": ""
      },
      {
       "k": "At both values the inside is $\\pm 11$, and $4(11) - 10 = 34$."
      }
     ],
     "ans": "$x = 3$ or $x = -\\dfrac{13}{3}$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Fencing a garden",
   "stem": "A rectangular garden is $w$ meters wide. Its length is $4$ meters less than three times its width.\n\n[[geo auto 230 110 | poly 0,0 10,0 10,4.2 0,4.2 | side 10,4.2 10,0 w | name 5,2.1 garden]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write an expression for the length.",
     "sol": [
      {
       "p": "Translate \"$4$ meters less than three times its width\" from the end: triple the width, then take $4$."
      },
      {
       "f": "[[geo auto 230 110 | poly 0,0 10,0 10,4.2 0,4.2 | side 10,0 0,0 3w − 4 | side 10,4.2 10,0 w]]",
       "c": "Label the width $w$, then write the length from it."
      },
      {
       "w": "$3w - 4$",
       "r": "Take $4$ from three times the width.",
       "m": "A1"
      },
      {
       "k": "A width of $9$ m gives a length of $27 - 4 = 23$ m."
      }
     ],
     "ans": "$3w - 4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Show that the perimeter is $P = 8w - 8$.",
     "sol": [
      {
       "p": "A rectangle has two widths and two lengths, and the length is already written with $w$."
      },
      {
       "w": "$P = 2w + 2(3w - 4)$",
       "r": "Put the width and the length round the rectangle.",
       "m": "M1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$l = 3w - 4$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "w": "$P = 2w + 6w - 8 = 8w - 8$",
       "r": "Expand and combine like terms.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ multiplies $3w - 4$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "With $w = 9$ the sides are $9$ and $23$, so the perimeter is $64$, and $8(9) - 8 = 64$."
      }
     ],
     "ans": "$P = 8w - 8$ (AG)"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Solve this formula for $w$.",
     "sol": [
      {
       "p": "$w$ is multiplied by $8$ and then $8$ is taken away, so undo those in reverse order."
      },
      {
       "w": "$P + 8 = 8w$",
       "r": "Add $8$ to both sides.",
       "m": "M1"
      },
      {
       "w": "$w = \\dfrac{P + 8}{8}$",
       "r": "Divide the whole side by $8$.",
       "m": "A1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "both sides are divided by $8$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "k": "A width of $9$ gives $P = 64$, and $\\dfrac{64 + 8}{8} = 9$ returns it."
      }
     ],
     "ans": "$w = \\dfrac{P + 8}{8}$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "There are $64$ m of fence. Find the area of the largest garden of this shape.",
     "sol": [
      {
       "p": "All the fence is used, so the perimeter is $64$. Find the width, then the length, then the area."
      },
      {
       "w": "$w = \\dfrac{64 + 8}{8} = 9$ m",
       "r": "Use part (c) with $P = 64$.",
       "m": "M1"
      },
      {
       "w": "Length: $3(9) - 4 = 23$ m",
       "r": "Put the width into part (a).",
       "m": "A1"
      },
      {
       "w": "Area: $9 \\times 23 = 207$ m$^2$",
       "r": "Multiply the width and the length.",
       "m": "A1"
      },
      {
       "k": "Going round the garden: $9 + 23 + 9 + 23 = 64$ m, exactly the fence available."
      }
     ],
     "ans": "$207$ m$^2$"
    }
   ],
   "marks": 8,
   "pages": [
    4,
    2,
    6
   ],
   "calc": true
  },
  {
   "id": "b1-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Two water tanks",
   "stem": "Tank A holds $P(t) = 40 + 12t$ liters after $t$ minutes. Tank B holds $Q(t) = 100 + 8t$ liters after $t$ minutes.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $P(10)$ and $Q(10)$. Which tank holds more water after $10$ minutes?",
     "sol": [
      {
       "p": "The input is the time, so replace $t$ with $10$ in both rules."
      },
      {
       "w": "$P(10) = 40 + 120 = 160$ and $Q(10) = 100 + 80 = 180$",
       "r": "Substitute $t = 10$ in each function.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$a = 10$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "Tank B",
       "r": "Compare the two amounts.",
       "m": "A1"
      },
      {
       "k": "B starts $60$ liters ahead and loses $4$ liters of its lead each minute. After $10$ minutes it leads by $20$."
      }
     ],
     "ans": "Tank B ($180$ L against $160$ L)"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "When do the tanks hold the same amount?",
     "sol": [
      {
       "p": "\"The same amount\" means equal outputs, so set the two rules equal."
      },
      {
       "w": "$40 + 12t = 100 + 8t$",
       "r": "Write $P(t) = Q(t)$.",
       "m": "M1"
      },
      {
       "w": "$4t = 60$",
       "r": "Subtract $8t$ and $40$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         ""
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$t = 15$",
       "r": "Divide both sides by $4$.",
       "m": "A1"
      },
      {
       "k": "At that time both tanks hold $220$ liters: $40 + 180$ and $100 + 120$."
      }
     ],
     "ans": "After $15$ minutes"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Tank C holds $R(t) = 55 + 12t$ liters. Is there a time when tanks A and C hold the same amount? Explain.",
     "sol": [
      {
       "p": "Both tanks gain $12$ liters a minute. Think about what that does to the gap between them."
      },
      {
       "w": "$40 + 12t = 55 + 12t$ gives $40 = 55$",
       "r": "Set the rules equal, and subtract $12t$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Variable cancels out",
         "a true statement left: every real number is a solution; a false one: no solution",
         "a false statement"
        ]
       ],
       "y": "With the variable gone, no choice of it can change whether the statement is true."
      },
      {
       "w": "$40 = 55$ is false, so there is no such time",
       "r": "State what a false statement means.",
       "m": "R1"
      },
      {
       "k": "Tank C is always $15$ liters ahead."
      }
     ],
     "ans": "No, tank C always holds $15$ liters more"
    }
   ],
   "marks": 7,
   "pages": [
    3,
    4,
    7
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "b1-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which situation matches the expression $60n + 25$?",
   "opts": [
    {
     "t": "$n$ tickets at $85$ baht each",
     "fb": "The $60$ and the $25$ are not like terms.",
     "ok": false,
     "y": "Added $60$ and $25$ first. Only the $60$ has the $n$."
    },
    {
     "t": "$n$ tickets at $60$ baht each, plus one booking fee of $25$ baht",
     "fb": "The $60$ repeats for each ticket and the $25$ is paid once.",
     "ok": true
    },
    {
     "t": "$n$ tickets at $60$ baht each, plus a snack of $25$ baht with every ticket",
     "fb": "Then the $25$ would also be multiplied by $n$.",
     "ok": false,
     "y": "This is $60n + 25n$. A cost for every ticket needs its own $n$."
    },
    {
     "t": "$60$ tickets at $25$ baht each, plus a fee of $n$ baht",
     "fb": "Here $n$ would be added, not multiplied.",
     "ok": false,
     "y": "This is $60(25) + n$. The letter should count the thing that repeats."
    }
   ],
   "sol": [
    {
     "p": "Look at which number is attached to $n$. That amount repeats, and the other amount happens once."
    },
    {
     "w": "$60n + 25 = 60 \\times n + 25$",
     "r": "Read the expression one piece at a time."
    },
    {
     "k": "For $2$ tickets the cost is $60 + 60 + 25 = 145$, and $60(2) + 25 = 145$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student solves $6x + 5 = 2x - 7$ in three lines. Which line has the first mistake?\n\nLine 1: $4x + 5 = -7$\n\nLine 2: $4x = -2$\n\nLine 3: $x = -\\dfrac12$",
   "opts": [
    {
     "t": "Line 3",
     "fb": "It follows from line 2, so the mistake is earlier.",
     "ok": false,
     "y": "Chose the line with the wrong answer, not the first wrong line."
    },
    {
     "t": "There is no mistake",
     "fb": "Test it: $6(-\\tfrac12) + 5 = 2$, but $2(-\\tfrac12) - 7 = -8$.",
     "ok": false,
     "y": "Trusted the working without testing the answer."
    },
    {
     "t": "Line 2",
     "fb": "$-7 - 5 = -12$, not $-2$.",
     "ok": true
    },
    {
     "t": "Line 1",
     "fb": "Subtracting $2x$ from both sides gives this line.",
     "ok": false,
     "y": "Expected $8x$ and added the terms."
    }
   ],
   "sol": [
    {
     "p": "Redo each line from the one above it, and stop at the first that does not agree."
    },
    {
     "w": "$6x - 2x + 5 = -7$, so $4x + 5 = -7$",
     "r": "Subtract $2x$ from both sides. Line 1 is correct.",
     "rules": [
      [
       "Balancing an equation",
       "if $a = b$, then $a + c = b + c$, and the same for subtracting",
       "subtract $2x$"
      ]
     ],
     "y": "A balance stays level when the same weight is added to or taken from both sides."
    },
    {
     "w": "$4x = -7 - 5 = -12$",
     "r": "Subtract $5$ from both sides. Line 2 should be $4x = -12$.",
     "rules": [
      [
       "Balancing an equation",
       "if $a = b$, then $a + c = b + c$, and the same for subtracting",
       "subtract $5$"
      ]
     ],
     "y": "A balance stays level when the same weight is added to or taken from both sides."
    },
    {
     "k": "The correct solution is $x = -3$, and both sides are then $-13$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which equation is true for every value of $x$?",
   "opts": [
    {
     "t": "$2(x + 5) = 2x + 5$",
     "fb": "Expand the left side and compare the constants.",
     "ok": false,
     "y": "Forgot to multiply the $5$ by $2$. This equation gives $10 = 5$, so it has no solution."
    },
    {
     "t": "$2(x + 5) = 10$",
     "fb": "Try $x = 1$.",
     "ok": false,
     "y": "This is true only for $x = 0$."
    },
    {
     "t": "$2(x + 5) = x + 10$",
     "fb": "Try $x = 1$.",
     "ok": false,
     "y": "This is true only for $x = 0$. The $x$-terms on the two sides differ."
    },
    {
     "t": "$2(x + 5) = 2x + 10$",
     "fb": "Both sides are the same expression.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Every option starts with the same bracket. Expand it once, then look for an identical right side."
    },
    {
     "w": "$2(x + 5) = 2x + 10$",
     "r": "Expand the bracket.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$2$ multiplies $x + 5$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "w": "$2x + 10 = 2x + 10$",
     "r": "Compare the two sides: subtracting $2x$ leaves $10 = 10$.",
     "rules": [
      [
       "Variable cancels out",
       "a true statement left: every real number is a solution; a false one: no solution",
       "$10 = 10$ is always true"
      ]
     ],
     "y": "With the variable gone, no choice of it can change whether the statement is true."
    },
    {
     "k": "Both sides of the first equation are $4$ when $x$ is $-3$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A rope is cut into $4$ equal pieces, and $15$ cm is left over. The rope was $375$ cm long. Which equation gives the length of a piece, $p$ cm?",
   "opts": [
    {
     "t": "$4p - 15 = 375$",
     "fb": "The part left over belongs to the rope, so it is added.",
     "ok": false,
     "y": "Read \"left over\" as a subtraction."
    },
    {
     "t": "$\\dfrac{p}{4} + 15 = 375$",
     "fb": "$p$ is one piece, not the whole rope.",
     "ok": false,
     "y": "Divided the unknown piece again."
    },
    {
     "t": "$4p + 15 = 375$",
     "fb": "Four pieces and the part left over make the whole rope.",
     "ok": true
    },
    {
     "t": "$4(p + 15) = 375$",
     "fb": "This leaves $15$ cm over for each piece.",
     "ok": false,
     "y": "Put the leftover length inside the bracket."
    }
   ],
   "sol": [
    {
     "p": "Rebuild the rope from its parts: four equal pieces and one short end."
    },
    {
     "w": "pieces $= 4p$",
     "r": "Write the length of four pieces."
    },
    {
     "w": "$4p + 15 = 375$",
     "r": "Add the end that is left, and set the total equal to $375$."
    },
    {
     "k": "It gives $4p = 360$ and $p = 90$. Then $4(90) + 15 = 375$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A tap fills $18$ liters in $1$ minute. Which calculation changes this rate to liters per hour?",
   "opts": [
    {
     "t": "$\\dfrac{18 \\text{ L}}{1 \\text{ min}} \\times \\dfrac{60 \\text{ min}}{1 \\text{ h}}$",
     "fb": "Minutes cancel, and liters per hour are left.",
     "ok": true
    },
    {
     "t": "$\\dfrac{18 \\text{ L}}{1 \\text{ min}} \\times \\dfrac{60 \\text{ s}}{1 \\text{ min}}$",
     "fb": "This factor changes seconds, not hours.",
     "ok": false,
     "y": "Used a factor with the wrong units."
    },
    {
     "t": "$18 \\text{ L} + 60 \\text{ min}$",
     "fb": "Liters and minutes cannot be added.",
     "ok": false,
     "y": "Added the numbers."
    },
    {
     "t": "$\\dfrac{18 \\text{ L}}{1 \\text{ min}} \\times \\dfrac{1 \\text{ h}}{60 \\text{ min}}$",
     "fb": "Look at the units: minutes do not cancel.",
     "ok": false,
     "y": "Turned the conversion factor upside down."
    }
   ],
   "sol": [
    {
     "p": "Minutes must cancel, so they have to be on the top of the second fraction."
    },
    {
     "w": "$\\dfrac{18 \\text{ L}}{1 \\text{ min}} \\times \\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1080 \\text{ L/h}$",
     "r": "Multiply by a factor equal to $1$ with minutes on top.",
     "rules": [
      [
       "Conversion factor",
       "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
       "$60$ min and $1$ h"
      ]
     ],
     "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
    },
    {
     "k": "An hour is much longer than a minute, so the number of liters should be much greater. It is."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A formula was solved for $h$, and the result was $h = \\dfrac{S - a}{p}$. What was the formula before?",
   "opts": [
    {
     "t": "$S = \\dfrac{h}{p} + a$",
     "fb": "Here you would multiply by $p$ at the end.",
     "ok": false,
     "y": "This leads to $h = p(S - a)$. Dividing by $p$ undoes multiplying by $p$."
    },
    {
     "t": "$S = ph - a$",
     "fb": "Here you would add $a$, not subtract it.",
     "ok": false,
     "y": "This leads to $h = \\dfrac{S + a}{p}$. Subtracting $a$ undoes adding $a$."
    },
    {
     "t": "$S = p(h + a)$",
     "fb": "Expand this and solve it for $h$.",
     "ok": false,
     "y": "From this formula the first step would be to divide by $p$, which gives $h = \\dfrac{S}{p} - a$."
    },
    {
     "t": "$S = ph + a$",
     "fb": "Subtract $a$, then divide by $p$, and you get $h$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Run the steps backwards. Dividing by $p$ came last, so undo it first."
    },
    {
     "w": "$ph = S - a$",
     "r": "Multiply both sides by $p$.",
     "rules": [
      [
       "Scaling an equation",
       "multiplying both sides by the same nonzero number keeps the solutions",
       "both sides are multiplied by $p$"
      ]
     ],
     "y": "A balance stays level when everything on both sides is scaled alike."
    },
    {
     "w": "$ph + a = S$",
     "r": "Add $a$ to both sides."
    },
    {
     "k": "With $p = 2$, $h = 3$ and $a = 4$: $S = 10$, and $\\dfrac{10 - 4}{2} = 3$, which is $h$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-m7",
   "type": "mcq",
   "kind": "Find the input",
   "stem": "If $g(x) = \\dfrac{x}{2} + 5$ and $g(x) = 9$, then $x$ is",
   "opts": [
    {
     "t": "$8$",
     "fb": "$\\dfrac{8}{2} + 5 = 9$.",
     "ok": true
    },
    {
     "t": "$28$",
     "fb": "Subtract $5$ before doubling.",
     "ok": false,
     "y": "Doubled before taking away the $5$."
    },
    {
     "t": "$2$",
     "fb": "$\\dfrac x2 = 4$, so $x = 8$.",
     "ok": false,
     "y": "Stopped at $\\tfrac x2$ without doubling."
    },
    {
     "t": "$9.5$",
     "fb": "That is $g(9)$.",
     "ok": false,
     "y": "Put $9$ in as the input."
    }
   ],
   "sol": [
    {
     "p": "The output is $9$. Undo the rule to find the input."
    },
    {
     "w": "$\\dfrac x2 = 4$, so $x = 8$",
     "r": "Set the rule equal to $9$ and solve.",
     "rules": [
      [
       "Function notation",
       "$f(a)$ is the output when the input is $a$",
       "$g(x)$ is the output"
      ]
     ],
     "y": "The brackets name what goes into the rule."
    },
    {
     "k": "Half of $8$ plus $5$ is $9$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The solutions of $|x - c| = 4$ are $x = -1$ and $x = 7$. What is $c$?",
   "opts": [
    {
     "t": "$4$",
     "fb": "That is the distance, not the center.",
     "ok": false,
     "y": "Took the distance on the right side. The center is halfway between the solutions."
    },
    {
     "t": "$-3$",
     "fb": "Look at the sign inside the bars.",
     "ok": false,
     "y": "Changed the sign as well, but $|x - c|$ already has the minus sign in it."
    },
    {
     "t": "$8$",
     "fb": "That is how far apart the solutions are.",
     "ok": false,
     "y": "Found $7 - (-1)$, which is twice the distance from the center."
    },
    {
     "t": "$3$",
     "fb": "$3$ is $4$ units from both $-1$ and $7$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The two solutions are the same distance from $c$ on the number line, one on each side."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −3 | seg 1,-0.15 1,0.15 | name 1,-0.65 −2 | seg 2,-0.15 2,0.15 | name 2,-0.65 −1 | seg 3,-0.15 3,0.15 | name 3,-0.65 0 | seg 4,-0.15 4,0.15 | name 4,-0.65 1 | seg 5,-0.15 5,0.15 | name 5,-0.65 2 | seg 6,-0.15 6,0.15 | name 6,-0.65 3 | seg 7,-0.15 7,0.15 | name 7,-0.65 4 | seg 8,-0.15 8,0.15 | name 8,-0.65 5 | seg 9,-0.15 9,0.15 | name 9,-0.65 6 | seg 10,-0.15 10,0.15 | name 10,-0.65 7 | seg 11,-0.15 11,0.15 | name 11,-0.65 8 | seg 12,-0.15 12,0.15 | name 12,-0.65 9 | arr 6,0.75 10,0.75 | name 8,1.25 4 | dot 6,0 | name 6,-1.4 c | dot 10,0 | dot 2,0 | arr 6,0.75 2,0.75 | name 4,1.25 4]]",
     "c": "$c$ is the same distance from both solutions."
    },
    {
     "w": "$c = \\dfrac{-1 + 7}{2} = 3$",
     "r": "Find the number halfway between the solutions.",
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
     "k": "Both solutions are $4$ units from $3$: $-1$ on the left and $7$ on the right."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "From words and with division",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "A number $n$ is multiplied by $6$. Then $5$ is subtracted, and the result is $-29$. Write an equation and find $n$.",
     "sol": [
      {
       "p": "The words follow the order of the operations, so write them down from left to right."
      },
      {
       "w": "$6n - 5 = -29$",
       "r": "Write the equation.",
       "m": "M1"
      },
      {
       "w": "$n = -4$",
       "r": "Add $5$ to both sides to get $6n = -24$. Then divide by $6$.",
       "m": "A1"
      },
      {
       "k": "Follow the words with $-4$: it becomes $-24$, and $5$ less is $-29$."
      }
     ],
     "ans": "$n = -4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $9 = 2 - \\dfrac{w}{5}$.",
     "sol": [
      {
       "p": "The variable is on the right, and a minus sign stands in front of its fraction. Move the $2$ first and keep that sign."
      },
      {
       "w": "$7 = -\\dfrac{w}{5}$",
       "r": "Subtract $2$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$w = -35$",
       "r": "Multiply both sides by $-5$.",
       "m": "A1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "both sides are multiplied by $-5$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "k": "A fifth of $-35$ is $-7$. Taking $-7$ from $2$ leaves $9$."
      }
     ],
     "ans": "$w = -35$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Equal perimeters",
   "stem": "The rectangle and the square have the same perimeter. All lengths are in centimeters.\n\n[[geo auto 330 130 | poly 0,0 17,0 17,7 0,7 | poly 22,0 34,0 34,12 22,12 | side 17,0 0,0 2x + 3 | side 0,7 0,0 x | side 34,0 22,0 x + 5]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "Write each perimeter with brackets. Setting them equal gives an equation with $x$ on both sides."
      },
      {
       "w": "$2(x + 2x + 3) = 4(x + 5)$",
       "r": "A rectangle has two pairs of sides, and a square has four equal sides.",
       "m": "M1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$l = 2x + 3$, $w = x$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "w": "$6x + 6 = 4x + 20$",
       "r": "Combine the like terms and expand.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ multiplies $3x + 3$, and $4$ multiplies $x + 5$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$2x = 14$, so $x = 7$",
       "r": "Subtract $4x$ and $6$, then divide by $2$.",
       "m": "A1"
      },
      {
       "k": "The rectangle is $17$ by $7$ with perimeter $48$. The square has side $12$ and perimeter $48$."
      }
     ],
     "ans": "$x = 7$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Complete the equation",
   "stem": "A number is missing from the right side: $\\; 5(x - 2) + 3 = 5x + \\square$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Which number in the box makes every value of $x$ a solution?",
     "sol": [
      {
       "p": "For every $x$ to work, the two sides must be the same expression. Simplify the left side to see it."
      },
      {
       "w": "$5x - 10 + 3 = 5x - 7$",
       "r": "Expand the bracket and collect the numbers.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$5(x - 2) = 5x - 10$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "The number is $-7$",
       "r": "Compare with the right side.",
       "m": "A1",
       "rules": [
        [
         "Variable cancels out",
         "a true statement left: every real number is a solution; a false one: no solution",
         "$-7 = -7$ is true"
        ]
       ],
       "y": "With the variable gone, no choice of it can change whether the statement is true."
      },
      {
       "k": "Try $x = 0$: the left side is $-10 + 3 = -7$, and so is the right side."
      }
     ],
     "ans": "$-7$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Kai writes $4$ in the box. How many solutions does Kai's equation have? Show why.",
     "sol": [
      {
       "p": "Use the simplified left side from part (a) and look at what is left when $5x$ goes."
      },
      {
       "w": "$5x - 7 = 5x + 4$ gives $-7 = 4$",
       "r": "Subtract $5x$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Variable cancels out",
         "a true statement left: every real number is a solution; a false one: no solution",
         "a false statement"
        ]
       ],
       "y": "With the variable gone, no choice of it can change whether the statement is true."
      },
      {
       "w": "No solutions",
       "r": "State what a false statement means.",
       "m": "A1"
      },
      {
       "k": "The left side is always $11$ less than the right side."
      }
     ],
     "ans": "None"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Mia changes the right side to $3x + 5$. Solve Mia's equation.",
     "sol": [
      {
       "p": "Now the two sides have different numbers of $x$, so there is one solution."
      },
      {
       "w": "$5x - 7 = 3x + 5$, so $2x = 12$",
       "r": "Subtract $3x$ from both sides and add $7$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         ""
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$x = 6$",
       "r": "Divide both sides by $2$.",
       "m": "A1"
      },
      {
       "k": "At $x = 6$ the bracket is $4$, so the left side is $23$, the same as $18 + 5$."
      }
     ],
     "ans": "$x = 6$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "An isosceles triangle",
   "stem": "The two equal sides of a triangle are each $4$ cm longer than twice the base. The perimeter is $43$ cm.\n\n[[geo auto 150 200 | poly 0,0 7,0 3.5,17.7 | tick 7,0 3.5,17.7 1 | tick 3.5,17.7 0,0 1 | side 7,0 0,0 b]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Let $b$ cm be the length of the base. Write an equation for the perimeter.",
     "sol": [
      {
       "p": "Both long sides are described using the base, so one letter is enough for all three sides."
      },
      {
       "w": "Each equal side: $2b + 4$",
       "r": "Double the base and add $4$.",
       "m": "M1"
      },
      {
       "w": "$b + 2(2b + 4) = 43$",
       "r": "Add the base and two equal sides.",
       "m": "A1"
      },
      {
       "k": "If the base were $1$ cm, the sides would be $6$ cm each, $13$ cm in all, and $1 + 2(6) = 13$."
      }
     ],
     "ans": "$b + 2(2b + 4) = 43$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the length of each side.",
     "sol": [
      {
       "p": "Expand and collect to find the base. Then remember that the question asks for all the sides."
      },
      {
       "f": "[[geo auto 150 200 | poly 0,0 7,0 3.5,17.7 | side 7,0 0,0 b | side 3.5,17.7 7,0 2b + 4 | tick 7,0 3.5,17.7 1 | tick 3.5,17.7 0,0 1]]",
       "c": "The marked sides are equal, so each one is $2b + 4$."
      },
      {
       "w": "$b + 4b + 8 = 43$",
       "r": "Expand the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ multiplies $2b + 4$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$5b = 35$, so $b = 7$",
       "r": "Combine like terms, subtract $8$, then divide by $5$.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$b + 4b = 5b$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "Equal sides: $2(7) + 4 = 18$ cm",
       "r": "Put $b = 7$ into the expression for an equal side.",
       "m": "A1"
      },
      {
       "k": "The three sides add to $7 + 18 + 18 = 43$ cm."
      }
     ],
     "ans": "Base $7$ cm, equal sides $18$ cm"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A cyclist",
   "stem": "A cyclist rides $150$ m in $20$ seconds at a steady speed.",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How far does the cyclist ride in $90$ seconds?",
     "sol": [
      {
       "p": "The speed is steady, so distance and time grow in the same ratio."
      },
      {
       "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 2.533,-0.18 2.533,0.18 | seg 2.533,1.02 2.533,1.38 | name 2.533,1.9 20 | name 2.533,-0.7 150 | seg 11.4,-0.18 11.4,0.18 | seg 11.4,1.02 11.4,1.38 | name 11.4,1.9 90 | name 11.4,-0.7 x | name -1.69,1.2 seconds | name -1.69,0 meters]]",
       "c": "Let $x$ be the distance in meters."
      },
      {
       "w": "$\\dfrac{150 \\text{ m}}{20 \\text{ s}} = \\dfrac{x \\text{ m}}{90 \\text{ s}}$",
       "r": "Let $x$ be the distance. Write a proportion with meters on top on both sides.",
       "m": "M1"
      },
      {
       "w": "$20x = 13\\,500$, so $x = 675$ m",
       "r": "Cross multiply, then divide by $20$.",
       "m": "A1",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$a = 150$, $b = 20$, $c = x$, $d = 90$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "k": "$90$ s is four and a half lots of $20$ s, and $4.5 \\times 150 = 675$."
      }
     ],
     "ans": "$675$ m"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Write the speed in kilometers per hour. Show the units.",
     "sol": [
      {
       "p": "Two units have to change, meters and seconds. Use one fraction equal to $1$ for each."
      },
      {
       "w": "$\\dfrac{150 \\text{ m}}{20 \\text{ s}} \\times \\dfrac{3600 \\text{ s}}{1 \\text{ h}} \\times \\dfrac{1 \\text{ km}}{1000 \\text{ m}}$",
       "r": "Place seconds on top and meters below, so that both cancel.",
       "m": "M1",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$3600$ s over $1$ h, and $1$ km over $1000$ m"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "w": "$= \\dfrac{540\\,000}{20\\,000}$",
       "r": "Multiply the tops and multiply the bottoms.",
       "m": "A1"
      },
      {
       "w": "$= 27$ km/h",
       "r": "Divide the numbers and keep the units that are left.",
       "m": "A1"
      },
      {
       "k": "In one hour there are $180$ lots of $20$ s, and $180 \\times 150 = 27\\,000$ m."
      }
     ],
     "ans": "$27$ km/h"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Printing shirts",
   "stem": "A shop prints team shirts. The cost of an order is $C = 250 + 90n$ baht, where $n$ is the number of shirts.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve the formula for $n$.",
     "sol": [
      {
       "p": "To reach $C$, $n$ was multiplied by $90$ and then $250$ was added. Undo these in the opposite order."
      },
      {
       "w": "$C - 250 = 90n$",
       "r": "Subtract $250$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$n = \\dfrac{C - 250}{90}$",
       "r": "Divide the whole left side by $90$.",
       "m": "A1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "both sides are divided by $90$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "k": "An order of one shirt costs $340$ baht, and $\\dfrac{340 - 250}{90} = 1$."
      }
     ],
     "ans": "$n = \\dfrac{C - 250}{90}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "An order costs $5200$ baht. How many shirts are in it?",
     "sol": [
      {
       "p": "The cost is known and the number of shirts is not, so use the version with $n$ alone."
      },
      {
       "f": "[[plot 0 70 0 7000 | fn 90*x+250 | guide 55,0 55,5200 | guide 0,5200 55,5200 | pt 55,5200 nw (?, 5200) | xl shirts n | yl cost C (baht)]]",
       "c": ""
      },
      {
       "w": "$n = \\dfrac{5200 - 250}{90} = \\dfrac{4950}{90}$",
       "r": "Put in $C = 5200$.",
       "m": "M1"
      },
      {
       "w": "$n = 55$",
       "r": "Divide $4950$ by $90$.",
       "m": "A1"
      },
      {
       "k": "$55$ shirts cost $90(55) = 4950$ baht, and the extra $250$ makes $5200$."
      }
     ],
     "ans": "$55$ shirts"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Filling a fish tank",
   "stem": "The depth of the water in a fish tank, in centimeters, after $t$ minutes is $D(t) = 15 + 2.5t$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $D(t) = 40$ and explain what the answer means.",
     "sol": [
      {
       "p": "The number $40$ stands where the output is, so it is a depth. The time is what you are looking for."
      },
      {
       "f": "[[plot 0 16 0 60 | fn 2.5*x+15 ; 0 16 | guide 10,0 10,40 | guide 0,40 10,40 | pt 10,40 nw (?, 40) | xl time t (min) | yl depth D (cm)]]",
       "c": ""
      },
      {
       "w": "$15 + 2.5t = 40$, so $2.5t = 25$",
       "r": "Write the rule equal to $40$. Subtract $15$.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "the output is $40$ and the input is wanted"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$t = 10$. The water is $40$ cm deep after $10$ minutes.",
       "r": "Divide by $2.5$ and use the units.",
       "m": "A1"
      },
      {
       "k": "In $10$ minutes the depth grows by $25$ cm, from $15$ cm to $40$ cm."
      }
     ],
     "ans": "$t = 10$; the water is $40$ cm deep after $10$ minutes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $D(12) - D(8)$ and explain what it means.",
     "sol": [
      {
       "p": "Each value is a depth at one time, so their difference tells how the depth changed between the two times."
      },
      {
       "f": "[[plot 0 16 0 60 | fn 2.5*x+15 ; 0 16 | slope 8,35 12,45 | pt 8,35 nw (8, 35) | pt 12,45 nw (12, 45) | xl time t (min) | yl depth D (cm)]]",
       "c": "$D(12) - D(8)$ is the height of the triangle."
      },
      {
       "w": "$D(12) - D(8) = 45 - 35 = 10$",
       "r": "Put in $t = 12$ and $t = 8$, then subtract.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$D(12) = 15 + 30$ and $D(8) = 15 + 20$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "The water rises $10$ cm from minute $8$ to minute $12$.",
       "r": "Say what the difference measures.",
       "m": "R1"
      },
      {
       "k": "The depth grows $2.5$ cm each minute, and $4 \\times 2.5 = 10$."
      }
     ],
     "ans": "$10$; the water rises $10$ cm between $8$ and $12$ minutes"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "From one solution to the other",
   "stem": "One solution of $k|x - 4| - 3 = 12$ is $x = 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $k$.",
     "sol": [
      {
       "p": "A solution makes the equation true, so put it in. Then $k$ is the only unknown."
      },
      {
       "w": "$k|1 - 4| - 3 = 12$, so $3k - 3 = 12$",
       "r": "Substitute $x = 1$. The absolute value of $-3$ is $3$.",
       "m": "M1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "$x = 1$ is a solution"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "$k = 5$",
       "r": "Add $3$ to both sides, then divide by $3$.",
       "m": "A1"
      },
      {
       "k": "With $k = 5$ the left side at $x = 1$ is $15$ take away $3$, which is $12$."
      }
     ],
     "ans": "$k = 5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the other solution.",
     "sol": [
      {
       "p": "Isolate the bars. They say how far $x$ is from $4$, and $1$ is only one of the two places at that distance."
      },
      {
       "w": "$5|x - 4| = 15$, so $|x - 4| = 3$",
       "r": "Add $3$ to both sides, then divide by $5$.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −1 | seg 1.2,-0.15 1.2,0.15 | name 1.2,-0.65 0 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 1 | seg 3.6,-0.15 3.6,0.15 | name 3.6,-0.65 2 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 3 | seg 6,-0.15 6,0.15 | name 6,-0.65 4 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 5 | seg 8.4,-0.15 8.4,0.15 | name 8.4,-0.65 6 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 7 | seg 10.8,-0.15 10.8,0.15 | name 10.8,-0.65 8 | seg 12,-0.15 12,0.15 | name 12,-0.65 9 | arr 6,0.75 9.6,0.75 | name 7.8,1.25 3 | dot 6,0 | dot 9.6,0 | dot 2.4,0 | arr 6,0.75 2.4,0.75 | name 4.2,1.25 3]]",
       "c": "$x$ is $3$ away from $4$. The solution $1$ is on the left, so the other is on the right."
      },
      {
       "w": "$x - 4 = 3$, so $x = 7$",
       "r": "Take the positive case. The negative case, $x - 4 = -3$, gives the known solution $1$.",
       "m": "A1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = x - 4$, $k = 3$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "k": "$1$ and $7$ are both $3$ units from $4$."
      }
     ],
     "ans": "$x = 7$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "A wire frame",
   "stem": "The frame of a lantern is made from straight pieces of wire along the edges of a box. The base is a square with sides of $w$ cm. The height is $5$ cm more than twice the width.\n\n[[solid box 8 8 21 | w w | d w]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write an expression for the height.",
     "sol": [
      {
       "p": "Translate the last sentence, starting from the width."
      },
      {
       "w": "$2w + 5$",
       "r": "Double the width, then add $5$.",
       "m": "A1"
      },
      {
       "k": "A lantern $10$ cm wide would be $25$ cm high, which is $5$ more than $20$."
      }
     ],
     "ans": "$2w + 5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Show that the total length of wire is $L = 16w + 20$.",
     "sol": [
      {
       "p": "A box has $12$ edges: $4$ at the top, $4$ at the bottom and $4$ standing up. Count them in groups."
      },
      {
       "w": "$L = 8w + 4(2w + 5)$",
       "r": "Add $8$ edges of length $w$ and $4$ edges of length $2w + 5$.",
       "m": "M1"
      },
      {
       "w": "$L = 8w + 8w + 20$",
       "r": "Expand the bracket.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$4$ multiplies $2w + 5$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$L = 16w + 20$",
       "r": "Combine the like terms.",
       "m": "AG",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$8w + 8w = 16w$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "For $w = 1$ the edges are $8$ of $1$ cm and $4$ of $7$ cm, $36$ cm in all, and $16 + 20 = 36$."
      }
     ],
     "ans": "$L = 16w + 20$ (AG)"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Solve $L = 16w + 20$ for $w$.",
     "sol": [
      {
       "p": "Treat $L$ like a number, and undo the addition before the multiplication."
      },
      {
       "w": "$L - 20 = 16w$",
       "r": "Subtract $20$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$w = \\dfrac{L - 20}{16}$",
       "r": "Divide both sides by $16$.",
       "m": "A1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "both sides are divided by $16$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "k": "A width of $1$ uses $36$ cm of wire, and $\\dfrac{36 - 20}{16} = 1$."
      }
     ],
     "ans": "$w = \\dfrac{L - 20}{16}$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "A lantern uses $148$ cm of wire. Find the volume inside the frame.",
     "sol": [
      {
       "p": "The wire gives the width, the width gives the height, and then the volume follows."
      },
      {
       "w": "$w = \\dfrac{148 - 20}{16} = 8$",
       "r": "Find the width from the length of wire.",
       "m": "M1"
      },
      {
       "w": "Height: $2(8) + 5 = 21$ cm",
       "r": "Use the expression for the height.",
       "m": "A1"
      },
      {
       "w": "$V = 8 \\times 8 \\times 21 = 1344$ cm$^3$",
       "r": "Let $V$ be the volume. Multiply the three lengths.",
       "m": "A1",
       "rules": [
        [
         "Box volume",
         "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
         "length $8$, width $8$, height $21$"
        ]
       ],
       "y": "One layer of unit cubes covers the base, and the height counts the layers."
      },
      {
       "f": "[[solid box 8 8 21 | w 8 | d 8 | h 21 | cap V = 1344 cm³]]",
       "c": ""
      },
      {
       "k": "The wire for this box is $8(8) + 4(21) = 64 + 84 = 148$ cm."
      }
     ],
     "ans": "$1344$ cm$^3$"
    }
   ],
   "marks": 8,
   "pages": [
    4,
    2,
    6
   ],
   "calc": true
  },
  {
   "id": "b1-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Printing a yearbook",
   "stem": "Printer A charges $A(n) = 5000 + 180n$ baht for $n$ yearbooks. Printer B charges $B(n) = 2000 + 220n$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $B(n) = 19\\,600$ and say what the answer means.",
     "sol": [
      {
       "p": "$19\\,600$ is an output, so set the rule for $B$ equal to it."
      },
      {
       "w": "$2000 + 220n = 19\\,600$, so $220n = 17\\,600$",
       "r": "Replace $B(n)$ with its rule, and subtract $2000$.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "the output is $19\\,600$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$n = 80$",
       "r": "Divide both sides by $220$, and say what $n$ counts.",
       "m": "A1"
      },
      {
       "k": "$220 \\times 80 = 17\\,600$, and $17\\,600 + 2000 = 19\\,600$."
      }
     ],
     "ans": "$n = 80$; printer B makes $80$ yearbooks for $19\\,600$ baht"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "For how many yearbooks do the printers charge the same?",
     "sol": [
      {
       "p": "Equal charges mean equal outputs, so write $A(n) = B(n)$."
      },
      {
       "w": "$5000 + 180n = 2000 + 220n$",
       "r": "Set the two rules equal.",
       "m": "M1"
      },
      {
       "w": "$3000 = 40n$",
       "r": "Subtract $180n$ and $2000$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         ""
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$n = 75$",
       "r": "Divide both sides by $40$.",
       "m": "A1"
      },
      {
       "k": "$A(75) = 5000 + 13\\,500 = 18\\,500$ and $B(75) = 2000 + 16\\,500 = 18\\,500$."
      }
     ],
     "ans": "$75$ yearbooks"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Printer C charges $C(n) = 5600 + 180n$ baht. Explain why printers A and C never charge the same.",
     "sol": [
      {
       "p": "Compare what each printer charges for one more book."
      },
      {
       "w": "$5000 + 180n = 5600 + 180n$ gives $5000 = 5600$",
       "r": "Set the rules equal, and subtract $180n$.",
       "m": "M1",
       "rules": [
        [
         "Variable cancels out",
         "a true statement left: every real number is a solution; a false one: no solution",
         "a false statement"
        ]
       ],
       "y": "With the variable gone, no choice of it can change whether the statement is true."
      },
      {
       "w": "This is false for every $n$, so the charges are never equal",
       "r": "State the conclusion.",
       "m": "R1"
      },
      {
       "k": "Both charge $180$ baht for each book, so the gap stays at $600$ baht."
      }
     ],
     "ans": "Printer C always charges $600$ baht more"
    }
   ],
   "marks": 7,
   "pages": [
    3,
    4,
    7
   ],
   "calc": true
  }
 ]
};
