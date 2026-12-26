window.UNITS=window.UNITS||{};
window.UNITS.r1={
 "id": "r1",
 "no": 1,
 "title": "Linear Equations and Inequalities",
 "pages": [
  {
   "n": 1,
   "title": "Expressions, and one- and two-step equations",
   "skills": "1.04",
   "topic": "Solving equations",
   "uses": [],
   "goal": "Turn words into algebra, then solve equations that need one or two steps.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r1-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which expression means \"five less than twice a number $n$\"?",
     "opts": [
      {
       "t": "$5n - 2$",
       "fb": "The number is multiplied by $2$, not by $5$.",
       "ok": false,
       "y": "Swapped the jobs of the two numbers $2$ and $5$."
      },
      {
       "t": "$2n - 5$",
       "fb": "Start with twice the number, then take $5$ away from it.",
       "ok": true
      },
      {
       "t": "$2(n - 5)$",
       "fb": "This is twice the result of taking $5$ from the number.",
       "ok": false,
       "y": "Subtracted before doubling, so the bracket changes what is doubled."
      },
      {
       "t": "$5 - 2n$",
       "fb": "\"Less than\" reverses the order. The $5$ is taken away from $2n$.",
       "ok": false,
       "y": "Took $2n$ away from $5$, which builds \"twice a number less than five\"."
      }
     ],
     "sol": [
      {
       "p": "The words \"less than\" turn the order round, so first build the part after \"than\", then take five from it."
      },
      {
       "w": "Twice a number: $2n$",
       "r": "Translate the part after \"than\" first."
      },
      {
       "w": "Five less than that: $2n - 5$",
       "r": "\"Five less than\" something means take $5$ away from it."
      },
      {
       "k": "With $n = 10$: twice $10$ is $20$, and five less than $20$ is $15$. The expression gives $2(10) - 5 = 15$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p1-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which first step keeps the numbers simplest when you solve $\\dfrac{x}{4} + 3 = 10$?",
     "opts": [
      {
       "t": "Divide both sides by $4$",
       "fb": "The $x$ is already divided by $4$. Multiplication undoes that.",
       "ok": false,
       "y": "Divided again, although $x$ has already been divided by $4$."
      },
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
     "id": "r1-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $5 - 2x = 17$ and writes $2x = 12$, so $x = 6$. What went wrong?",
     "opts": [
      {
       "t": "Nothing, $x = 6$ is correct",
       "fb": "$5 - 2(6) = -7$, not $17$.",
       "ok": false,
       "y": "Accepted $x = 6$ without putting it back into the equation."
      },
      {
       "t": "They should have added $5$ to both sides",
       "fb": "The $5$ is positive, so subtract it.",
       "ok": false,
       "y": "Undid the $+5$ by adding $5$ again, which gives $10 - 2x = 22$."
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
     "id": "r1-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One and two steps",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$\\dfrac{3}{5}k = 12$",
       "sol": [
        {
         "p": "The unknown is multiplied by a fraction, so one multiplication by the flipped fraction leaves it alone."
        },
        {
         "w": "$k = 12 \\times \\dfrac{5}{3} = 20$",
         "r": "Multiply both sides by the reciprocal, $\\tfrac53$.",
         "m": "A1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "both sides are multiplied by $\\tfrac53$"
          ]
         ],
         "y": "A fraction times its reciprocal is $1$: $\\tfrac53 \\cdot \\tfrac35 = 1$, so only $k$ is left on the left side."
        },
        {
         "k": "Three fifths of $20$: one fifth is $4$, so three fifths are $12$."
        },
        {
         "n": "You can also multiply by $5$ to get $3k = 60$, then divide by $3$."
        }
       ],
       "ans": "$k = 20$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$6m + 13 = -11$",
       "sol": [
        {
         "p": "First $m$ was multiplied by $6$, then $13$ was added. Undo those two moves in the reverse order."
        },
        {
         "w": "$6m + 13 - 13 = -11 - 13$, so $6m = -24$",
         "r": "Subtract $13$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$m = \\dfrac{-24}{6} = -4$",
         "r": "Divide both sides by $6$.",
         "m": "A1"
        },
        {
         "k": "Six times $-4$ is $-24$, and $-24 + 13 = -11$, which is the right side."
        }
       ],
       "ans": "$m = -4$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$9 = 21 - 4r$",
       "sol": [
        {
         "p": "The unknown is on the right, which is fine. Clear the $21$ first, and keep the minus sign with $4r$."
        },
        {
         "w": "$9 - 21 = 21 - 4r - 21$, so $-12 = -4r$",
         "r": "Subtract $21$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$r = \\dfrac{-12}{-4} = 3$",
         "r": "Divide both sides by $-4$.",
         "m": "A1"
        },
        {
         "k": "Four times $3$ is $12$, and $21 - 12 = 9$."
        }
       ],
       "ans": "$r = 3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r1-p1-f2",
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
     "id": "r1-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An unknown coefficient",
     "stem": "The equation $ax - 8 = 10$ has the solution $x = -3$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $a$.",
       "sol": [
        {
         "p": "A solution is a value that works, so put $-3$ in place of $x$. Then $a$ is the only unknown."
        },
        {
         "w": "$a(-3) - 8 = 10$",
         "r": "Put $x = -3$ into the equation.",
         "m": "M1",
         "rules": [
          [
           "Solution of an equation",
           "a value that makes both sides equal",
           "the solution is $x = -3$"
          ]
         ],
         "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
        },
        {
         "w": "$-3a = 18$, so $a = -6$",
         "r": "Add $8$ to both sides, then divide by $-3$.",
         "m": "A1"
        },
        {
         "k": "The equation is then $-6x - 8 = 10$. At $x = -3$ the left side is $18 - 8 = 10$."
        }
       ],
       "ans": "$a = -6$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "For which value of $a$ would the solution be $x = \\tfrac14$ instead, and for which value of $a$ is there no solution?",
       "sol": [
        {
         "p": "Put the new solution in to find $a$. For no solution, find the value of $a$ that removes $x$ completely."
        },
        {
         "w": "$\\tfrac14 a - 8 = 10$, so $\\tfrac14 a = 18$",
         "r": "Put $x = \\tfrac14$ in, then add $8$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Solution of an equation",
           "a value that makes both sides equal",
           "the new solution is $x = \\tfrac14$"
          ]
         ],
         "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
        },
        {
         "w": "$a = 18 \\times 4 = 72$",
         "r": "Multiply both sides by $4$.",
         "m": "A1",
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
         "w": "$a = 0$ gives $0x = 18$, which is never true",
         "r": "With $a = 0$ the $x$ disappears and $-8 = 10$ is left.",
         "m": "R1",
         "rules": [
          [
           "Variable cancels out",
           "a true statement left: every real number is a solution; a false one: no solution",
           "the statement left, $-8 = 10$, is false"
          ]
         ],
         "y": "With the variable gone, no choice of it can change whether the statement is true."
        },
        {
         "k": "A quarter of $72$ is $18$, and $18 - 8 = 10$. With $a = 0$ the left side is always $-8$."
        }
       ],
       "ans": "$a = 72$; no solution when $a = 0$"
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
   "title": "Multi-step equations and special cases",
   "skills": "1.05, 1.07",
   "topic": "Solving equations",
   "uses": [
    1
   ],
   "goal": "Expand brackets, collect the variable on one side, and recognize equations with no solution or with every number as a solution.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r1-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is a correct first step for $7 - 3(x - 2) = 1$?",
     "opts": [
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
      },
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
     "id": "r1-p2-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "After correct steps, an equation becomes $6 = 6$. What does this mean?",
     "opts": [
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
      },
      {
       "t": "The solution is $x = 0$",
       "fb": "$0$ works, but so does every other number.",
       "ok": false,
       "y": "Took the missing $x$ to mean that $x$ is zero."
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
     "id": "r1-p2-m3",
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
       "t": "$4x + 1 = 9$",
       "fb": "This gives $x = 2$.",
       "ok": false,
       "y": "This equation behaves normally and has the single solution $x = 2$."
      },
      {
       "t": "$4x + 1 = 4x + 9$",
       "fb": "Subtracting $4x$ leaves $1 = 9$, which is false.",
       "ok": true
      },
      {
       "t": "$2(2x + 1) = 4x + 2$",
       "fb": "Both sides are the same, so every number is a solution.",
       "ok": false,
       "y": "Both sides are one expression, so it is always true rather than never."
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
     "id": "r1-p2-f1",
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
     "id": "r1-p2-f2",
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
     "id": "r1-p2-f3",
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
   "n": 3,
   "title": "Equations with fractions",
   "skills": "1.08",
   "topic": "Solving equations",
   "uses": [
    2
   ],
   "goal": "Multiply every term by the least common denominator (LCD) to clear the fractions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r1-p3-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To clear the fractions in $\\dfrac{x}{6} + \\dfrac{3}{4} = \\dfrac{5}{3}$, what do you multiply every term by?",
     "opts": [
      {
       "t": "$6$",
       "fb": "$4$ does not divide into $6$, so one fraction would stay.",
       "ok": false,
       "y": "Chose the largest denominator, but $6 \\cdot \\tfrac34 = \\tfrac92$ is still a fraction."
      },
      {
       "t": "$13$",
       "fb": "Do not add the denominators. Look for a common multiple.",
       "ok": false,
       "y": "Added the denominators instead of finding a number they all divide into."
      },
      {
       "t": "$4$",
       "fb": "Neither $6$ nor $3$ divides into $4$.",
       "ok": false,
       "y": "Cleared one fraction only: $4 \\cdot \\tfrac53$ is still a fraction."
      },
      {
       "t": "$12$",
       "fb": "It is the smallest number that $6$, $4$ and $3$ all divide into.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "One multiplier has to remove all three fractions, so it must be divisible by $6$, by $4$ and by $3$."
      },
      {
       "w": "Multiples of $6$: $6$, $12$, $18, \\ldots$",
       "r": "List multiples of the largest denominator."
      },
      {
       "w": "$12 \\div 6 = 2$, $\\; 12 \\div 4 = 3$, $\\; 12 \\div 3 = 4$",
       "r": "Stop at the first multiple that all three divide into.",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "the denominators are $6$, $4$ and $3$"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$2x + 9 = 20$",
       "r": "See the result: multiplying every term by $12$ leaves no fractions."
      },
      {
       "k": "The only smaller multiple of $6$ is $6$ itself, and $4$ does not divide into it."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student multiplies $\\dfrac{x}{5} + 2 = \\dfrac{x}{3}$ by $15$ and writes $3x + 2 = 5x$. What is the mistake?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "Try the result, $x = 1$: $\\tfrac15 + 2$ is not $\\tfrac13$.",
       "ok": false,
       "y": "Accepted the line without testing its solution in the first equation."
      },
      {
       "t": "$15 \\times \\dfrac{x}{5}$ should be $5x$",
       "fb": "$15 \\div 5 = 3$, so $3x$ is right.",
       "ok": false,
       "y": "Turned the division $15 \\div 5$ into a multiplication."
      },
      {
       "t": "The $2$ was not multiplied by $15$",
       "fb": "Every term must be multiplied, so it becomes $30$.",
       "ok": true
      },
      {
       "t": "They should have multiplied by $8$",
       "fb": "$15$ is the correct LCD of $5$ and $3$.",
       "ok": false,
       "y": "Looked for the sum $3 + 5$, but the multiplier must be a common multiple."
      }
     ],
     "sol": [
      {
       "p": "Multiply each of the three terms by $15$ yourself, then compare your line with the student's."
      },
      {
       "w": "$15\\left(\\dfrac{x}{5}\\right) + 15(2) = 15\\left(\\dfrac{x}{3}\\right)$",
       "r": "Multiply **every** term by the LCD.",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "the denominators are $5$ and $3$"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$3x + 30 = 5x$",
       "r": "Work out each product, including the whole number."
      },
      {
       "w": "$30 = 2x$, so $x = 15$",
       "r": "Subtract $3x$ from both sides, then divide by $2$."
      },
      {
       "k": "At $x = 15$ the left side is $3 + 2 = 5$ and the right side is $15 \\div 3 = 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p3-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation is equivalent to $\\dfrac{x + 1}{2} - \\dfrac{x - 3}{4} = 5$?",
     "opts": [
      {
       "t": "$2(x + 1) - (x - 3) = 20$",
       "fb": "Every term is multiplied by $4$, and the brackets keep the numerators together.",
       "ok": true
      },
      {
       "t": "$2x + 1 - x - 3 = 20$",
       "fb": "Without brackets the $1$ is not doubled and the $-3$ has the wrong sign.",
       "ok": false,
       "y": "Dropped the brackets, so the $2$ missed the $1$ and the minus sign missed the $-3$."
      },
      {
       "t": "$4(x + 1) - 2(x - 3) = 5$",
       "fb": "This multiplies the left side by $8$, so the right side would have to be $40$.",
       "ok": false,
       "y": "Borrowed the other fraction's denominator for each numerator and left $5$ unchanged."
      },
      {
       "t": "$2(x + 1) - (x - 3) = 5$",
       "fb": "The right side must be multiplied by $4$ as well.",
       "ok": false,
       "y": "Multiplied the left side by $4$ but left the right side alone."
      }
     ],
     "sol": [
      {
       "p": "Multiply all terms by one number, and keep each numerator together in its own bracket while cancelling."
      },
      {
       "w": "$4\\left(\\dfrac{x + 1}{2}\\right) - 4\\left(\\dfrac{x - 3}{4}\\right) = 4(5)$",
       "r": "Multiply every term by the LCD of $2$ and $4$.",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "the denominators are $2$ and $4$"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$2(x + 1) - (x - 3) = 20$",
       "r": "Cancel. Keep each numerator in a bracket."
      },
      {
       "k": "Both equations give $x = 15$: in the first one, $\\tfrac{16}{2} - \\tfrac{12}{4} = 8 - 3 = 5$."
      },
      {
       "n": "The minus sign applies to the whole numerator, so $-(x - 3) = -x + 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Clear the fractions",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\dfrac{x}{2} + \\dfrac{x}{3} = 10$",
       "sol": [
        {
         "p": "Two different denominators get in the way, so multiply every term by a number both divide into."
        },
        {
         "w": "$6\\left(\\dfrac{x}{2}\\right) + 6\\left(\\dfrac{x}{3}\\right) = 6(10)$",
         "r": "Multiply every term by the LCD, $6$.",
         "m": "M1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "the denominators are $2$ and $3$"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$3x + 2x = 60$, so $5x = 60$ and $x = 12$",
         "r": "Combine like terms, then divide by $5$.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$3x + 2x = 5x$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "Half of $12$ is $6$ and a third of $12$ is $4$, and $6 + 4 = 10$."
        }
       ],
       "ans": "$x = 12$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\dfrac{3}{4}x - \\dfrac{1}{2} = \\dfrac{5}{8}x$",
       "sol": [
        {
         "p": "The denominators are $4$, $2$ and $8$, and $8$ holds all of them, so multiply each term by $8$."
        },
        {
         "w": "$8\\left(\\dfrac{3}{4}x\\right) - 8\\left(\\dfrac{1}{2}\\right) = 8\\left(\\dfrac{5}{8}x\\right)$",
         "r": "Multiply every term by the LCD, $8$.",
         "m": "M1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "the denominators are $4$, $2$ and $8$"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$6x - 4 = 5x$",
         "r": "Work out each product.",
         "m": "A1"
        },
        {
         "w": "$x = 4$",
         "r": "Subtract $5x$ from both sides and add $4$ to both sides.",
         "m": "A1"
        },
        {
         "k": "Left side: $3 - \\tfrac12 = 2.5$. Right side: $\\tfrac58 \\cdot 4 = 2.5$."
        }
       ],
       "ans": "$x = 4$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r1-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Longer numerators",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$\\dfrac{2x - 1}{3} = \\dfrac{x + 7}{4}$",
       "sol": [
        {
         "p": "Each side is a single fraction, so both denominators can be cleared in one move."
        },
        {
         "h": "Method 1: Multiply by the LCD"
        },
        {
         "w": "$12\\left(\\dfrac{2x - 1}{3}\\right) = 12\\left(\\dfrac{x + 7}{4}\\right)$",
         "r": "Multiply both sides by the LCD of $3$ and $4$.",
         "m": "M1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "the denominators are $3$ and $4$"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$4(2x - 1) = 3(x + 7)$, so $8x - 4 = 3x + 21$",
         "r": "Cancel, then expand both brackets.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$4$ multiplies $2x - 1$, and $3$ multiplies $x + 7$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$5x = 25$, so $x = 5$",
         "r": "Subtract $3x$ and add $4$, then divide by $5$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Cross multiply"
        },
        {
         "w": "$4(2x - 1) = 3(x + 7)$",
         "r": "Multiply each numerator by the other denominator.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$a = 2x - 1$, $b = 3$, $c = x + 7$, $d = 4$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$8x - 4 = 3x + 21$",
         "r": "Expand both brackets.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$4$ multiplies $2x - 1$, and $3$ multiplies $x + 7$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$5x = 25$, so $x = 5$",
         "r": "Collect the $x$-terms on the left and the numbers on the right.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "Both fractions are worth $3$ when $x = 5$, since the tops become $9$ and $12$."
        },
        {
         "n": "Cross multiplying works only when each side is a single fraction."
        }
       ],
       "ans": "$x = 5$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "$\\dfrac{x + 5}{2} - \\dfrac{x - 1}{5} = 4$",
       "sol": [
        {
         "p": "Two fractions are subtracted, so clear them with one multiplier and protect each numerator with brackets."
        },
        {
         "w": "$10\\left(\\dfrac{x + 5}{2}\\right) - 10\\left(\\dfrac{x - 1}{5}\\right) = 10(4)$",
         "r": "Multiply every term by the LCD, $10$.",
         "m": "M1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "the denominators are $2$ and $5$"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$5(x + 5) - 2(x - 1) = 40$",
         "r": "Cancel. Keep both numerators in brackets.",
         "m": "A1"
        },
        {
         "w": "$5x + 25 - 2x + 2 = 40$",
         "r": "Expand. Here $-2 \\times (-1) = +2$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$5$ multiplies $x + 5$, and $-2$ multiplies $x - 1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$3x = 13$, so $x = \\dfrac{13}{3}$",
         "r": "Combine to $3x + 27 = 40$, subtract $27$, then divide by $3$.",
         "m": "A1"
        },
        {
         "k": "The two fractions are $\\tfrac{14}{3}$ and $\\tfrac23$, and $\\tfrac{14}{3} - \\tfrac23 = \\tfrac{12}{3} = 4$."
        }
       ],
       "ans": "$x = \\dfrac{13}{3}$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r1-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A water tank",
     "stem": "A tank is $\\tfrac23$ full. After $45$ liters are taken out, it is $\\tfrac14$ full.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an equation for the capacity of the tank, $C$ liters.",
       "sol": [
        {
         "p": "Describe the water twice with the capacity $C$: the amount before, and the amount after."
        },
        {
         "f": "[[geo auto 330 120 | plain 0,0 12,0 12,1.2 0,1.2 | poly 0,0 8,0 8,1.2 0,1.2 | part 0,0 3,0 3,1.2 0,1.2 | name 1.5,0.6 1/4 | dim 3,1.2 8,1.2 45 L | dim 8,-0.1 0,-0.1 2/3 | dim 12,-1.6 0,-1.6 C | seg 5.5,2.56 5.5,2.56 | seg 4,-1.46 4,-1.46 | seg 6,-2.96 6,-2.96]]",
         "c": "Let $C$ be the capacity. The $45$ liters are the gap between the two levels."
        },
        {
         "w": "$\\tfrac23 C$ liters at the start and $\\tfrac14 C$ liters at the end",
         "r": "Write both amounts in terms of the capacity.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{2}{3}C - 45 = \\dfrac{1}{4}C$",
         "r": "Take the $45$ liters from the start amount to get the end amount.",
         "m": "A1"
        },
        {
         "k": "The drop, $\\tfrac23 - \\tfrac14 = \\tfrac5{12}$ of the tank, should be the $45$ liters. The equation says $\\tfrac5{12}C = 45$."
        }
       ],
       "ans": "$\\dfrac{2}{3}C - 45 = \\dfrac{1}{4}C$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the capacity.",
       "sol": [
        {
         "p": "The equation has fractions of $C$, so clear them before collecting the $C$-terms."
        },
        {
         "w": "$12\\left(\\dfrac{2}{3}C\\right) - 12(45) = 12\\left(\\dfrac{1}{4}C\\right)$",
         "r": "Multiply every term by the LCD, $12$.",
         "m": "M1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "the denominators are $3$ and $4$"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$8C - 540 = 3C$",
         "r": "Work out each product.",
         "m": "A1"
        },
        {
         "w": "$5C = 540$, so $C = 108$ liters",
         "r": "Subtract $3C$, add $540$, then divide by $5$.",
         "m": "A1"
        },
        {
         "k": "Two thirds of $108$ is $72$. Take out $45$ and $27$ is left, which is a quarter of $108$."
        }
       ],
       "ans": "$108$ liters"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "How many more liters are needed to fill the tank from $\\tfrac14$ full?",
       "sol": [
        {
         "p": "\"Fill the tank\" means reach the capacity, so compare what is in it at one quarter with the full amount."
        },
        {
         "h": "Method 1: Subtract"
        },
        {
         "f": "[[geo auto 330 120 | plain 0,0 12,0 12,1.2 0,1.2 | part 0,0 3,0 3,1.2 0,1.2 | name 1.5,0.6 1/4 | name 7.5,0.6 ? | dim 12,-0.1 0,-0.1 108 L | seg 6,-1.336 6,-1.336]]",
         "c": ""
        },
        {
         "w": "$\\tfrac14(108) = 27$",
         "r": "Find how much water is in the tank.",
         "m": "M1"
        },
        {
         "w": "$108 - 27 = 81$ liters",
         "r": "Subtract from the capacity.",
         "m": "A1"
        },
        {
         "h": "Method 2: Use the missing fraction"
        },
        {
         "w": "$1 - \\tfrac14 = \\tfrac34$",
         "r": "Find the fraction of the tank that is empty.",
         "m": "M1"
        },
        {
         "w": "$\\tfrac34(108) = 81$ liters",
         "r": "Find that fraction of the capacity.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "The $45$ L change was $\\tfrac5{12}$ of the tank, so one twelfth is $9$ L. The empty part is $\\tfrac9{12}$, which is $81$ L."
        }
       ],
       "ans": "$81$ liters"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Rearranging formulas",
   "skills": "1.09",
   "topic": "Using equations",
   "uses": [
    2,
    3
   ],
   "goal": "Solve a formula for one letter by treating the other letters like numbers.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r1-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which formula is $P = 2l + 2w$ solved for $w$?",
     "opts": [
      {
       "t": "$w = P - 2l - 2$",
       "fb": "The $2$ multiplies $w$, so divide by it instead of subtracting.",
       "ok": false,
       "y": "Took away the $2$ that multiplies $w$, when a factor is undone by dividing."
      },
      {
       "t": "$w = \\dfrac{P - 2l}{2}$",
       "fb": "Subtract $2l$, then divide everything by $2$.",
       "ok": true
      },
      {
       "t": "$w = \\dfrac{P}{2} - 2l$",
       "fb": "The $2l$ must be divided by $2$ as well.",
       "ok": false,
       "y": "Halved $P$ but forgot to halve $2l$ too."
      },
      {
       "t": "$w = \\dfrac{P + 2l}{2}$",
       "fb": "The $2l$ is added on the right, so subtract it.",
       "ok": false,
       "y": "Moved $2l$ to the other side without changing its sign."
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
     "id": "r1-p4-m2",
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
       "t": "Multiply both sides by $2$",
       "fb": "This clears the fraction and gives $2A = bh$.",
       "ok": true
      },
      {
       "t": "Subtract $b$ from both sides",
       "fb": "$b$ multiplies $h$, so divide by it later.",
       "ok": false,
       "y": "Removed $b$ by subtracting, but a factor is removed by dividing."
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
     "id": "r1-p4-m3",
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
     "id": "r1-p4-f1",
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
     "id": "r1-p4-f2",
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
     "id": "r1-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "The letter appears twice",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The surface area of a box with a square base is $S = 2x^2 + 4xh$. Solve for $h$.",
       "sol": [
        {
         "p": "Only one term contains $h$. Move the other term away, then divide by everything that multiplies $h$."
        },
        {
         "w": "$S - 2x^2 = 4xh$",
         "r": "Subtract $2x^2$ from both sides, because it does not contain $h$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{S - 2x^2}{4x} = h$",
         "r": "Divide both sides by $4x$.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "both sides are divided by $4x$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$h = \\dfrac{S - 2x^2}{4x}$",
         "r": "Write $h$ on the left.",
         "m": "A1"
        },
        {
         "k": "A box with $x = 2$ and $h = 3$ has $S = 8 + 24 = 32$, and $\\dfrac{32 - 8}{8} = 3$."
        },
        {
         "n": "Do not cancel $x$ with only part of the top. $S$ does not contain $x$."
        }
       ],
       "ans": "$h = \\dfrac{S - 2x^2}{4x}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The total cost of an item with tax is $T = p + pr$. Solve for $p$.",
       "sol": [
        {
         "p": "The wanted letter is in two terms, so it must first be written once, as a common factor."
        },
        {
         "w": "$T = p(1 + r)$",
         "r": "Take out $p$, which is in both terms.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards: $p + pr = p(1 + r)$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$\\dfrac{T}{1 + r} = p$",
         "r": "Divide both sides by the whole bracket.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "both sides are divided by $1 + r$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$p = \\dfrac{T}{1 + r}$",
         "r": "Write $p$ on the left.",
         "m": "A1"
        },
        {
         "k": "With $p = 200$ and $r = 0.1$ the total is $220$, and $220 \\div 1.1 = 200$."
        }
       ],
       "ans": "$p = \\dfrac{T}{1 + r}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Use part (b) to find the price before a $7\\%$ tax, if the total is $856$ baht.",
       "sol": [
        {
         "p": "The total is given and the price before tax is wanted, which is the letter just solved for."
        },
        {
         "w": "$p = \\dfrac{856}{1 + 0.07} = \\dfrac{856}{1.07}$",
         "r": "Write $7\\%$ as a decimal and put the values in.",
         "m": "M1",
         "rules": [
          [
           "Percent as a decimal",
           "$p\\% = \\dfrac{p}{100}$",
           "$7\\% = 0.07$"
          ]
         ],
         "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
        },
        {
         "w": "$p = 800$ baht",
         "r": "Divide $856$ by $1.07$.",
         "m": "A1"
        },
        {
         "k": "The tax on $800$ baht is $7 \\times 8 = 56$ baht, and $800 + 56 = 856$."
        },
        {
         "n": "Taking $7\\%$ off $856$ gives $796.08$, which is wrong. The tax was $7\\%$ of the smaller price."
        }
       ],
       "ans": "$800$ baht"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Proportions and converting units",
   "skills": "1.10, 1.11",
   "topic": "Using equations",
   "uses": [
    3
   ],
   "goal": "Solve proportions, and change units by multiplying by fractions that are equal to $1$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r1-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why does multiplying by $\\dfrac{60 \\text{ min}}{1 \\text{ h}}$ not change the size of a measurement?",
     "opts": [
      {
       "t": "$60$ is a large number",
       "fb": "The size of the number does not matter.",
       "ok": false,
       "y": "Judged by the number $60$ alone and ignored the units."
      },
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
     "id": "r1-p5-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to change $5$ kilometers to miles, and $1$ mile is $1.61$ km. Which product is set up correctly?",
     "opts": [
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
      },
      {
       "t": "$5 \\text{ km} + 1.61 \\text{ mi}$",
       "fb": "Conversions multiply. They do not add.",
       "ok": false,
       "y": "Added two different units, but a change of unit is a multiplication."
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
     "id": "r1-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$3$ notebooks cost $84$ baht. A student finds the cost, $x$, of $7$ notebooks with $\\dfrac{3}{84} = \\dfrac{x}{7}$. What is wrong?",
     "opts": [
      {
       "t": "The student should have added",
       "fb": "The cost grows in proportion, so ratios are right.",
       "ok": false,
       "y": "Thought that costs grow by adding, but they grow by the same factor."
      },
      {
       "t": "Nothing is wrong",
       "fb": "This gives $x = 0.25$ baht for $7$ notebooks, which makes no sense.",
       "ok": false,
       "y": "Accepted a price of $0.25$ baht without asking whether it is sensible."
      },
      {
       "t": "The notebooks and baht are in different positions on the two sides",
       "fb": "Both fractions must be in the same order.",
       "ok": true
      },
      {
       "t": "$3$ and $84$ have a common factor",
       "fb": "Simplifying is allowed, but it is not the problem.",
       "ok": false,
       "y": "Thought the first fraction had to be simplified before anything else."
      }
     ],
     "sol": [
      {
       "p": "Write the unit beside every number, and see whether the two fractions are built the same way round."
      },
      {
       "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 4.886,-0.18 4.886,0.18 | seg 4.886,1.02 4.886,1.38 | name 4.886,1.9 3 | name 4.886,-0.7 84 | seg 11.4,-0.18 11.4,0.18 | seg 11.4,1.02 11.4,1.38 | name 11.4,1.9 7 | name 11.4,-0.7 x | name -2.03,1.2 notebooks | name -2.03,0 baht]]",
       "c": "Notebooks are on one line and baht on the other. Matching numbers are above each other."
      },
      {
       "w": "$\\dfrac{3 \\text{ notebooks}}{84 \\text{ baht}} = \\dfrac{7 \\text{ notebooks}}{x \\text{ baht}}$",
       "r": "Keep notebooks on top and baht on the bottom on both sides."
      },
      {
       "w": "$3x = 84 \\times 7 = 588$",
       "r": "Cross multiply.",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$a = 3$, $b = 84$, $c = 7$, $d = x$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "w": "$x = 196$ baht",
       "r": "Divide both sides by $3$."
      },
      {
       "k": "One notebook costs $84 \\div 3 = 28$ baht, so seven cost $7 \\times 28 = 196$ baht."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve the proportion",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $\\dfrac{x}{15} = \\dfrac{8}{6}$.",
       "sol": [
        {
         "p": "One fraction equals another with the unknown on top, so the denominators are easy to remove."
        },
        {
         "h": "Method 1: Cross multiply"
        },
        {
         "w": "$6x = 15 \\times 8 = 120$",
         "r": "Multiply each numerator by the other denominator.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$a = x$, $b = 15$, $c = 8$, $d = 6$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$x = 20$",
         "r": "Divide both sides by $6$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Multiply by the denominator"
        },
        {
         "w": "$x = 15 \\times \\dfrac{8}{6}$",
         "r": "Multiply both sides by $15$.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "both sides are multiplied by $15$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$x = \\dfrac{120}{6} = 20$",
         "r": "Work out the product, then divide.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "Both fractions reduce to $\\tfrac43$: $\\tfrac{20}{15} = \\tfrac43$ and $\\tfrac86 = \\tfrac43$."
        }
       ],
       "ans": "$x = 20$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $\\dfrac{5}{x + 2} = \\dfrac{3}{x - 4}$.",
       "sol": [
        {
         "p": "The unknown is in both denominators. One fraction equals one fraction, so cross multiplying clears both."
        },
        {
         "w": "$5(x - 4) = 3(x + 2)$",
         "r": "Cross multiply. Put brackets around each denominator.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$a = 5$, $b = x + 2$, $c = 3$, $d = x - 4$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$5x - 20 = 3x + 6$",
         "r": "Expand both brackets.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$5$ multiplies $x - 4$, and $3$ multiplies $x + 2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$2x = 26$, so $x = 13$",
         "r": "Subtract $3x$ and add $20$, then divide by $2$.",
         "m": "A1"
        },
        {
         "k": "At $x = 13$ the two sides are $\\tfrac5{15}$ and $\\tfrac39$, and both equal $\\tfrac13$."
        }
       ],
       "ans": "$x = 13$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r1-p5-f2",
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
     "id": "r1-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two units at once",
     "stem": "A sky train moves at $72$ km/h.",
     "hint": "units",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Change this speed to meters per second.",
       "sol": [
        {
         "p": "A speed has two units, one of length and one of time, so each needs its own fraction."
        },
        {
         "w": "$\\dfrac{72 \\text{ km}}{1 \\text{ h}} \\times \\dfrac{1000 \\text{ m}}{1 \\text{ km}} \\times \\dfrac{1 \\text{ h}}{3600 \\text{ s}}$",
         "r": "Change the length and the time. Put hours on top in the last fraction so they cancel.",
         "m": "M2",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$1000$ m over $1$ km, and $1$ h over $3600$ s"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "w": "$= \\dfrac{72 \\times 1000}{3600} = 20$ m/s",
         "r": "Multiply across the top, then divide by $3600$.",
         "m": "A1"
        },
        {
         "k": "At $20$ m each second, one hour gives $20 \\times 3600 = 72\\,000$ m, which is $72$ km."
        }
       ],
       "ans": "$20$ m/s"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How long does the train take to travel $850$ m at this speed?",
       "sol": [
        {
         "p": "The distance is in meters and the speed from part (a) is in meters per second, so the units already match."
        },
        {
         "w": "Time $= \\dfrac{850}{20}$",
         "r": "Divide the distance by the speed.",
         "m": "M1",
         "rules": [
          [
           "Speed",
           "$\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}$",
           "distance $= 850$ m and speed $= 20$ m/s"
          ]
         ],
         "y": "Speed is distance divided by time, so time is distance divided by speed: it counts how many lots of $20$ m fit into $850$ m."
        },
        {
         "w": "Time $= 42.5$ s",
         "r": "Divide $850$ by $20$.",
         "m": "A1"
        },
        {
         "k": "In $42.5$ seconds at $20$ m each second the train covers $850$ m."
        }
       ],
       "ans": "$42.5$ s"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "On a map, $2$ cm stands for $5$ km. Two stations are $6.4$ cm apart on the map. How many minutes does the train take to go between them without stopping?",
       "sol": [
        {
         "p": "The map gives a ratio. Turn the map distance into a real one first, then use the speed to get a time."
        },
        {
         "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 3.562,-0.18 3.562,0.18 | seg 3.562,1.02 3.562,1.38 | name 3.562,1.9 2 | name 3.562,-0.7 5 | seg 11.4,-0.18 11.4,0.18 | seg 11.4,1.02 11.4,1.38 | name 11.4,1.9 6.4 | name 11.4,-0.7 ? | name -1.86,1.2 map (cm) | name -1.86,0 km]]",
         "c": ""
        },
        {
         "w": "$\\dfrac{2 \\text{ cm}}{5 \\text{ km}} = \\dfrac{6.4 \\text{ cm}}{x \\text{ km}}$",
         "r": "Set up a proportion with the units in the same order.",
         "m": "M1"
        },
        {
         "w": "$2x = 32$, so $x = 16$ km",
         "r": "Cross multiply, then divide by $2$.",
         "m": "A1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$a = 2$, $b = 5$, $c = 6.4$, $d = x$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$\\dfrac{16 \\text{ km}}{72 \\text{ km/h}} \\times 60 = 13.3$ $(13.333\\ldots)$ minutes",
         "r": "Divide by the speed to get hours, then multiply by $60$.",
         "m": "A1",
         "rules": [
          [
           "Speed",
           "$\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}$",
           "distance $= 16$ km and speed $= 72$ km/h"
          ]
         ],
         "y": "Speed is the distance covered in one unit of time."
        },
        {
         "k": "The train covers $72 \\div 60 = 1.2$ km each minute, and $16 \\div 1.2 = 13.3$."
        }
       ],
       "ans": "$13.3$ minutes"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Word problems with linear equations",
   "skills": "1.05",
   "topic": "Using equations",
   "uses": [
    1,
    2
   ],
   "goal": "Choose a variable, write an equation, solve it, and answer the question in context.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r1-p6-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Three consecutive odd numbers add to $111$. If the smallest is $n$, which equation is correct?",
     "opts": [
      {
       "t": "$n + (n + 2) + (n + 4) = 111$",
       "fb": "Odd numbers go up by $2$ each time.",
       "ok": true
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
       "t": "$3n = 111$",
       "fb": "The three numbers are not equal.",
       "ok": false,
       "y": "Counted the same number three times."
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
     "id": "r1-p6-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Ann has $x$ stickers. Ben has $12$ fewer than Ann. Together they have $50$. Which equation is correct?",
     "opts": [
      {
       "t": "$x + 12x = 50$",
       "fb": "\"$12$ fewer\" is a subtraction, not a multiplication.",
       "ok": false,
       "y": "Read \"fewer\" as a multiplication."
      },
      {
       "t": "$x + (12 - x) = 50$",
       "fb": "This says Ben has $12 - x$, which is negative when $x$ is large.",
       "ok": false,
       "y": "Took Ann's number away from $12$ instead of $12$ away from Ann's."
      },
      {
       "t": "$x + (x - 12) = 50$",
       "fb": "Ann has $x$ and Ben has $x - 12$.",
       "ok": true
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
     "id": "r1-p6-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A student solves a problem about the number of buses needed for a trip and gets $x = 4.3$. What should they write?",
     "opts": [
      {
       "t": "There is no solution",
       "fb": "The equation is fine. The answer only needs to fit the situation.",
       "ok": false,
       "y": "Thought that a decimal result means the problem has no answer."
      },
      {
       "t": "$4.3$ buses",
       "fb": "The number of buses must be whole.",
       "ok": false,
       "y": "Copied the number from the equation, but part of a bus cannot be booked."
      },
      {
       "t": "$5$ buses",
       "fb": "$4$ buses are not enough, so one more is needed.",
       "ok": true
      },
      {
       "t": "$4$ buses",
       "fb": "Some students would have no seat.",
       "ok": false,
       "y": "Rounded to the nearest whole number without asking who is left behind."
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
     "id": "r1-p6-f1",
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
     "id": "r1-p6-f2",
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
     "id": "r1-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Savings",
     "stem": "Nina has saved twice as much as Ploy. Then Nina spends $600$ baht and Ploy saves $500$ baht more. Nina now has $300$ baht more than Ploy.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Let Ploy have $p$ baht at the start. Write expressions for the amounts they have now.",
       "sol": [
        {
         "p": "Describe each person in two moments: what they started with, then what spending or saving does."
        },
        {
         "w": "Nina: $2p - 600$",
         "r": "Start from $2p$ for Nina and subtract what is spent.",
         "m": "A1"
        },
        {
         "w": "Ploy: $p + 500$",
         "r": "Start from $p$ for Ploy and add what is saved.",
         "m": "A1"
        },
        {
         "k": "Try $p = 1000$: Nina goes from $2000$ to $1400$, and Ploy from $1000$ to $1500$. The expressions agree."
        }
       ],
       "ans": "Nina $2p - 600$, Ploy $p + 500$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find how much each had at the start.",
       "sol": [
        {
         "p": "The new amounts differ by $300$ with Nina ahead, so Nina's equals Ploy's plus $300$."
        },
        {
         "f": "[[geo auto 320 130 | poly 0,0 5,0 5,1.2 0,1.2 | name 2.5,0.6 p + 500 | part 5,0 7.6,0 7.6,1.2 5,1.2 | name 6.3,0.6 300 | name -0.99,0.6 Nina | poly 0,-1.75 5,-1.75 5,-0.55 0,-0.55 | name 2.5,-1.15 p + 500 | name -0.99,-1.15 Ploy]]",
         "c": "Now Nina has $300$ baht more than Ploy."
        },
        {
         "w": "$2p - 600 = (p + 500) + 300$",
         "r": "Write Nina's amount as $300$ more than Ploy's.",
         "m": "M1"
        },
        {
         "w": "$p = 1400$",
         "r": "Combine $500 + 300 = 800$, subtract $p$ and add $600$.",
         "m": "A1"
        },
        {
         "w": "Ploy $1400$ baht and Nina $2800$ baht",
         "r": "Double Ploy's amount to get Nina's.",
         "m": "A1"
        },
        {
         "k": "Afterwards Nina has $2800 - 600 = 2200$ and Ploy has $1900$. The difference is $300$."
        }
       ],
       "ans": "Ploy $1400$ baht, Nina $2800$ baht"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "A month later they have $4300$ baht in total. Nina has $100$ baht more than half of Ploy's amount. How much does each have?",
       "sol": [
        {
         "p": "This is a new moment with new amounts, so use a new letter for Ploy and write Nina's amount from it."
        },
        {
         "w": "$q + \\left(\\dfrac{q}{2} + 100\\right) = 4300$",
         "r": "Let Ploy have $q$ baht. Nina has $\\tfrac{q}{2} + 100$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{3q}{2} = 4200$, so $q = 2800$",
         "r": "Subtract $100$, then multiply by $\\tfrac23$.",
         "m": "A1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "both sides are multiplied by $\\tfrac23$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "Ploy $2800$ baht and Nina $1500$ baht",
         "r": "Put $2800$ into Nina's expression.",
         "m": "A1"
        },
        {
         "k": "Half of $2800$ is $1400$, and $100$ more is $1500$. Together $2800 + 1500 = 4300$."
        }
       ],
       "ans": "Ploy $2800$ baht, Nina $1500$ baht"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Writing and graphing inequalities",
   "skills": "1.01, 1.02, 1.03, 1.06",
   "topic": "Inequalities",
   "uses": [
    1
   ],
   "goal": "Move between words, inequality symbols, number lines and interval notation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r1-p7-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which inequality means \"$x$ is at most $7$\"?",
     "opts": [
      {
       "t": "$x > 7$",
       "fb": "This means more than $7$.",
       "ok": false,
       "y": "Chose the values that \"at most $7$\" rules out."
      },
      {
       "t": "$x \\le 7$",
       "fb": "The greatest value allowed is $7$, and $7$ itself is included.",
       "ok": true
      },
      {
       "t": "$x < 7$",
       "fb": "\"At most $7$\" includes $7$.",
       "ok": false,
       "y": "Left out $7$, the largest value that \"at most\" still allows."
      },
      {
       "t": "$x \\ge 7$",
       "fb": "This means at least $7$.",
       "ok": false,
       "y": "Read \"at most\" as \"at least\", which points the other way."
      }
     ],
     "sol": [
      {
       "p": "Ask two things: may $x$ equal $7$, and are the other allowed values below it or above it?"
      },
      {
       "f": "[[nl 2 10 1 | (-oo,7]]]",
       "c": "The closed circle shows that 7 is included."
      },
      {
       "w": "\"At most $7$\" allows $7$, $6$, $5, \\ldots$",
       "r": "Test some values: $7$ is allowed, $8$ is not."
      },
      {
       "w": "$x \\le 7$",
       "r": "Choose the symbol for less than or equal to.",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at most\" with the boundary $7$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "The statement $7 \\le 7$ is true and $8 \\le 7$ is false, as the words require."
      },
      {
       "n": "\"At least\" is $\\ge$. \"No more than\" is $\\le$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p7-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which interval matches this graph?\n\n[[nl -6 6 | [-4,2)]]",
     "opts": [
      {
       "t": "$(-4, 2]$",
       "fb": "The bracket and parenthesis are the wrong way around.",
       "ok": false,
       "y": "Put the round and square brackets at the opposite ends from the circles."
      },
      {
       "t": "$[-4, 2)$",
       "fb": "The closed circle at $-4$ includes it. The open circle at $2$ does not.",
       "ok": true
      },
      {
       "t": "$[-4, 2]$",
       "fb": "The open circle means that $2$ is not included.",
       "ok": false,
       "y": "Included $2$, although its circle is open."
      },
      {
       "t": "$(2, -4]$",
       "fb": "The smaller number is always written first.",
       "ok": false,
       "y": "Wrote the ends from right to left."
      }
     ],
     "sol": [
      {
       "p": "Look at the two circles: a filled one keeps its number and an empty one leaves it out."
      },
      {
       "w": "Closed circle at $-4$: use $[$",
       "r": "Read the left end first.",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "the closed circle includes $-4$"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "w": "Open circle at $2$: use $)$",
       "r": "Read the right end."
      },
      {
       "w": "$[-4, 2)$, or $-4 \\le x < 2$",
       "r": "Write the smaller end first.",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "from $-4$ included to $2$ left out"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "The graph shades $-4$ and $0$ but not $2$, and $-4 \\le x < 2$ says the same."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $x \\ge 3$ as $[3, \\infty]$. What should be changed?",
     "opts": [
      {
       "t": "The bracket next to $\\infty$ should be a parenthesis",
       "fb": "Infinity is not a number, so it can never be included.",
       "ok": true
      },
      {
       "t": "It should be $[\\infty, 3]$",
       "fb": "The smaller end goes first.",
       "ok": false,
       "y": "Put the larger end first."
      },
      {
       "t": "The $3$ should have a parenthesis",
       "fb": "$x = 3$ is allowed, so $[$ is right.",
       "ok": false,
       "y": "Changed the correct end: $3$ satisfies $x \\ge 3$, so its square bracket stays."
      },
      {
       "t": "It should be $(-\\infty, 3]$",
       "fb": "This is $x \\le 3$.",
       "ok": false,
       "y": "Shaded the other direction, which is $x \\le 3$."
      }
     ],
     "sol": [
      {
       "p": "Check each end of the interval in turn: is there a real number there that can be included?"
      },
      {
       "f": "[[nl 0 8 1 | [3,oo)]]",
       "c": "The graph goes on forever, so there is no last number to include."
      },
      {
       "w": "$x \\ge 3$ starts at $3$ and includes it: $[3$",
       "r": "Give the closed end a square bracket."
      },
      {
       "w": "$[3, \\infty)$",
       "r": "Put a parenthesis beside $\\infty$, since the values never end.",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "the end $3$ is included and the other end is $\\infty$"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "No largest number exists: $1000$ and $1\\,000\\,001$ are both in the set."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Three ways to write it",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an inequality for each sentence: \"a number $n$ is less than $-2$\" and \"a number $n$ is no less than $10$\".",
       "sol": [
        {
         "p": "For each sentence, decide whether the boundary number itself fits the words."
        },
        {
         "w": "$n < -2$",
         "r": "Leave out $-2$, since a number is not less than itself.",
         "m": "A1"
        },
        {
         "w": "$n \\ge 10$",
         "r": "Read \"no less than $10$\" as $10$ or more.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"less than $-2$\" and \"no less than $10$\""
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "f": "[[nl -6 1 1 | (-oo,-2)]]",
         "c": ""
        },
        {
         "k": "Test the boundaries: $-2 < -2$ is false, and $10 \\ge 10$ is true."
        }
       ],
       "ans": "$n < -2$ and $n \\ge 10$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Graph $x \\le 1$ on a number line and write it in interval notation.",
       "sol": [
        {
         "p": "The symbol $\\le$ answers both questions: whether $1$ belongs, and which way to shade."
        },
        {
         "w": "[[nl -5 5 | (-oo,1]]]",
         "r": "Draw a closed circle at $1$, because $1$ is included. Shade to the left.",
         "m": "A1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           "$\\le$ means a closed circle at $1$"
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "w": "$(-\\infty, 1]$",
         "r": "Start at $-\\infty$, since there is no lower end, and stop at $1$.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "no lower end, and $1$ included"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "k": "The number $0$ is shaded and $0 \\le 1$ is true. The number $2$ is not shaded and $2 \\le 1$ is false."
        }
       ],
       "ans": "$(-\\infty, 1]$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r1-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Read the graph",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an inequality and an interval for this graph.\n\n[[nl -6 6 | (-3,oo)]]",
       "sol": [
        {
         "p": "Read the circle to decide whether $-3$ counts, and the shading to decide the direction."
        },
        {
         "w": "$x > -3$",
         "r": "Read an open circle with shading to the right.",
         "m": "A1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           "an open circle at $-3$"
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "w": "$(-3, \\infty)$",
         "r": "Use a parenthesis at both ends.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "from $-3$, left out, with no upper end"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "k": "The point $0$ is shaded, and $0 > -3$ is true. The point $-5$ is not shaded, and $-5 > -3$ is false."
        }
       ],
       "ans": "$x > -3$, or $(-3, \\infty)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A lift can carry at most $630$ kg. The people in it have a total mass of $m$ kg. Write an inequality for $m$ that also makes sense in this situation.",
       "sol": [
        {
         "p": "\"At most\" gives the top limit. Then think about which values a mass can have at all."
        },
        {
         "w": "$m \\le 630$",
         "r": "Include $630$, because the lift can carry exactly that much.",
         "m": "M1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"at most $630$\""
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "w": "$0 \\le m \\le 630$",
         "r": "Add the lower limit, since a mass cannot be negative.",
         "m": "A1"
        },
        {
         "f": "[[nl 0 700 100 | [0,630]]]",
         "c": ""
        },
        {
         "k": "A load of $630$ kg is allowed, $631$ kg is not, and $-5$ kg makes no sense."
        }
       ],
       "ans": "$0 \\le m \\le 630$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Explain in words what $-5 \\le T < 4$ says about a temperature of $T$ degrees.",
       "sol": [
        {
         "p": "Split the chain into its two comparisons and say each one in words."
        },
        {
         "w": "$T$ is at least $-5$",
         "r": "Read $-5 \\le T$: the value $-5$ is included.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "$\\le$ on the left"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "w": "$T$ is less than $4$",
         "r": "Read $T < 4$: the value $4$ is left out.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "$<$ on the right"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "f": "[[nl -7 6 1 | [-5,4)]]",
         "c": ""
        },
        {
         "k": "A temperature of $-5$ degrees fits both statements, and $4$ degrees fits only the first."
        }
       ],
       "ans": "The temperature is at least $-5$ degrees and less than $4$ degrees."
      }
     ],
     "marks": 6
    },
    {
     "id": "r1-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Integers in an interval",
     "stem": "",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "List the integers in $(-3, 2]$.",
       "sol": [
        {
         "p": "Write the interval as an inequality first, so that it is clear which ends belong."
        },
        {
         "w": "$-3 < x \\le 2$",
         "r": "Change the interval to an inequality.",
         "m": "M1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "$($ at $-3$ and $]$ at $2$"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "w": "$-2, -1, 0, 1, 2$",
         "r": "List the whole numbers, without $-3$ and with $2$.",
         "m": "A1"
        },
        {
         "k": "The interval is $5$ units long with one end left out, so it holds exactly $5$ integers."
        }
       ],
       "ans": "$-2, -1, 0, 1, 2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write an inequality for the values that are in both $[-6, 1)$ and $(-2, 5]$. Then write the interval.",
       "sol": [
        {
         "p": "A value in both sets must pass two tests at once, so draw the two sets and find the overlap."
        },
        {
         "w": "[[nl -7 6 | A: [-6,1) | B: (-2,5]]]",
         "r": "Draw both intervals and look for where they overlap.",
         "m": "M1"
        },
        {
         "w": "$-2 < x < 1$",
         "r": "Read the overlap. Each of $-2$ and $1$ is missing from one set.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "the values must be in the first set AND in the second"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "w": "$(-2, 1)$",
         "r": "Use parentheses, since both ends are left out.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "neither end is included"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "f": "[[nl -7 6 1 | [-6,1) | (-2,5] | (-2,1)]]",
         "c": "The top two rows are the given intervals. The bottom row is where they overlap."
        },
        {
         "k": "The number $0$ is in both sets. The number $1$ is missing from the first, and $-2$ from the second."
        }
       ],
       "ans": "$-2 < x < 1$, or $(-2, 1)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The interval $[a, a + 4]$ is completely inside $(-1, 7)$. Write an inequality for $a$.",
       "sol": [
        {
         "p": "An interval lies inside another when both of its ends do, so write one condition for each end."
        },
        {
         "w": "$a > -1$ and $a + 4 < 7$",
         "r": "Require both ends to be inside. The values $-1$ and $7$ are not allowed.",
         "m": "M1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "the left end AND the right end must be inside"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "w": "$-1 < a < 3$",
         "r": "Subtract $4$ from both sides of the second inequality.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $4$ from each side of $a + 4 < 7$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "k": "At $a = 0$ the interval $[0, 4]$ fits inside. At $a = 3$ it is $[3, 7]$, and $7$ is outside."
        }
       ],
       "ans": "$-1 < a < 3$"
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
   "title": "Solving linear inequalities",
   "skills": "1.04, 1.05, 1.07",
   "topic": "Inequalities",
   "uses": [
    2,
    7
   ],
   "goal": "Solve an inequality like an equation, and reverse the symbol when you multiply or divide by a negative number.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r1-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "When do you reverse an inequality symbol?",
     "opts": [
      {
       "t": "When you subtract a number from both sides",
       "fb": "Subtracting moves both sides the same distance, so the order stays.",
       "ok": false,
       "y": "Thought that moving a number to the other side turns the order round."
      },
      {
       "t": "When you multiply or divide both sides by a negative number",
       "fb": "For example, $2 < 5$ but $-2 > -5$.",
       "ok": true
      },
      {
       "t": "Whenever there is a negative number in the inequality",
       "fb": "$2x < -6$ gives $x < -3$ with no change.",
       "ok": false,
       "y": "Looked for negative numbers anywhere, instead of at the operation being done."
      },
      {
       "t": "When the variable is on the right side",
       "fb": "The position of the variable does not matter.",
       "ok": false,
       "y": "Linked the order of the two sides with which side holds the variable."
      }
     ],
     "sol": [
      {
       "p": "Try each kind of move on a statement you know is true, and see which one breaks it."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −6 | seg 1,-0.15 1,0.15 | name 1,-0.65 −5 | seg 2,-0.15 2,0.15 | name 2,-0.65 −4 | seg 3,-0.15 3,0.15 | name 3,-0.65 −3 | seg 4,-0.15 4,0.15 | name 4,-0.65 −2 | seg 5,-0.15 5,0.15 | name 5,-0.65 −1 | seg 6,-0.15 6,0.15 | name 6,-0.65 0 | seg 7,-0.15 7,0.15 | name 7,-0.65 1 | seg 8,-0.15 8,0.15 | name 8,-0.65 2 | seg 9,-0.15 9,0.15 | name 9,-0.65 3 | seg 10,-0.15 10,0.15 | name 10,-0.65 4 | seg 11,-0.15 11,0.15 | name 11,-0.65 5 | seg 12,-0.15 12,0.15 | name 12,-0.65 6 | dot 8,0 | name 8,0.7 2 | dot 11,0 | name 11,0.7 5 | dot 4,0 | name 4,0.7 −2 | dot 1,0 | name 1,0.7 −5]]",
       "c": "$5$ is to the right of $2$, but $-5$ is to the left of $-2$. Changing the signs swaps the order."
      },
      {
       "w": "$2 < 5$ is true",
       "r": "Start with a true statement."
      },
      {
       "w": "$2 \\times (-1) = -2$ and $5 \\times (-1) = -5$",
       "r": "Multiply both sides by $-1$."
      },
      {
       "w": "$-2 > -5$",
       "r": "Compare the new numbers: the order is reversed, so the symbol must be too.",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$a = 2$, $b = 5$, $c = -1$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "k": "Subtracting $1$ instead gives $1 < 4$, so there the order stays."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p8-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $4x > -20$ and writes $x < -5$. What is wrong?",
     "opts": [
      {
       "t": "They should have added $20$",
       "fb": "The $4$ multiplies $x$, so divide.",
       "ok": false,
       "y": "Treated the $4$ as an added number, although it multiplies $x$."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Try $x = 0$: $0 > -20$ is true, but $0 < -5$ is false.",
       "ok": false,
       "y": "Accepted the answer without testing one value."
      },
      {
       "t": "The answer should be $x > 5$",
       "fb": "$-20 \\div 4 = -5$.",
       "ok": false,
       "y": "Lost the negative sign of $-20$ in the division."
      },
      {
       "t": "The symbol should not be reversed",
       "fb": "They divided by $4$, which is positive. The sign of $-20$ does not matter.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Solve it yourself and watch the sign of the number you divide by, not the sign of the other side."
      },
      {
       "f": "[[nl -8 2 1 | (-5,oo)]]",
       "c": "The solution is x > −5. For example, 4(0) = 0 is greater than −20."
      },
      {
       "w": "$x > \\dfrac{-20}{4}$",
       "r": "Divide both sides by $4$. It is positive, so keep the symbol.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "$4x > -20$ divided by $c = 4$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$x > -5$",
       "r": "Work out the division."
      },
      {
       "k": "At $x = 0$ the original says $0 > -20$, which is true, so $0$ must be a solution. It is in $x > -5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p8-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Solving $3(x + 2) > 3x + 1$ gives $6 > 1$. What is the solution?",
     "opts": [
      {
       "t": "$x > 1$",
       "fb": "There is no $x$ left to compare.",
       "ok": false,
       "y": "Kept an $x$ in the answer after it had cancelled."
      },
      {
       "t": "All real numbers",
       "fb": "The statement left is true for every $x$.",
       "ok": true
      },
      {
       "t": "No solution",
       "fb": "This happens when the statement left is false.",
       "ok": false,
       "y": "Read the true statement $6 > 1$ as a false one."
      },
      {
       "t": "$x > 6$",
       "fb": "The $6$ is not a value of $x$.",
       "ok": false,
       "y": "Used a number from the last line as a bound for $x$."
      }
     ],
     "sol": [
      {
       "p": "The $x$-terms have cancelled, so decide whether the statement left behind is true or false."
      },
      {
       "f": "[[nl -5 5 1 | (-oo,oo)]]",
       "c": "Every number on the line is a solution."
      },
      {
       "w": "$3x + 6 > 3x + 1$",
       "r": "Expand the bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$3$ multiplies $x + 2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$6 > 1$",
       "r": "Subtract $3x$ from both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "$c = -3x$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "All real numbers, or $(-\\infty, \\infty)$",
       "r": "Keep every $x$, because $6 > 1$ is always true.",
       "rules": [
        [
         "Variable cancels out",
         "a true statement left: every real number is a solution; a false one: no solution",
         "the statement $6 > 1$ is true"
        ]
       ],
       "y": "With the variable gone, no choice of it can change whether the statement is true."
      },
      {
       "k": "At $x = 0$: $6 > 1$. At $x = -100$: $-294 > -299$. Both are true."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve and graph",
     "stem": "Solve each inequality and graph the solution.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$5x + 3 < 18$",
       "sol": [
        {
         "p": "Solve it like an equation: undo the $+3$, then the multiplication by $5$."
        },
        {
         "w": "$5x < 15$",
         "r": "Subtract $3$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $3$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$x < 3$",
         "r": "Divide both sides by $5$. It is positive, so keep the symbol.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "divide by $c = 5$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "[[nl -5 5 | (-oo,3)]]",
         "r": "Use an open circle at $3$, because $3$ is not included.",
         "m": "A1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           "$<$ means an open circle at $3$"
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "k": "At $x = 3$ the left side is exactly $18$, the boundary. At $x = 0$ it is $3$, which is less than $18$."
        }
       ],
       "ans": "$x < 3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$10 - 3x \\le 16$",
       "sol": [
        {
         "p": "The $x$-term is negative, so expect to divide by a negative number and turn the symbol round."
        },
        {
         "w": "$-3x \\le 6$",
         "r": "Subtract $10$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $10$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$x \\ge -2$",
         "r": "Divide both sides by $-3$ and **reverse** the symbol.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "divide by $c = -3$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "[[nl -5 5 | [-2,oo)]]",
         "r": "Use a closed circle at $-2$.",
         "m": "A1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           "$\\ge$ means a closed circle at $-2$"
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "k": "The boundary $-2$ gives $10 + 6 = 16$. One step below, at $-3$, the left side is $19$, which is too big."
        },
        {
         "n": "Check with $x = 0$: $10 \\le 16$ is true, and $0$ is in the solution."
        }
       ],
       "ans": "$x \\ge -2$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r1-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Variables on both sides",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $3(x - 4) + 5 \\ge 5(x + 1)$. Give your answer in interval notation.",
       "sol": [
        {
         "p": "Brackets on both sides: expand, tidy, then collect the $x$-terms. Watch the sign when dividing."
        },
        {
         "w": "$3x - 12 + 5 \\ge 5x + 5$",
         "r": "Expand both brackets.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3$ multiplies $x - 4$, and $5$ multiplies $x + 1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$3x - 7 \\ge 5x + 5$, so $-2x \\ge 12$",
         "r": "Combine like terms, then subtract $5x$ and add $7$.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $5x$ and add $7$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$x \\le -6$",
         "r": "Divide by $-2$ and reverse the symbol.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "divide by $c = -2$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$(-\\infty, -6]$",
         "r": "Write the interval with the smaller end first.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "no lower end, and $-6$ included"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "f": "[[nl -10 -2 1 | (-oo,-6]]]",
         "c": ""
        },
        {
         "k": "At $x = -6$ both sides are $-25$. At $x = -7$ the sides are $-28$ and $-30$, and $-28 \\ge -30$."
        }
       ],
       "ans": "$(-\\infty, -6]$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $\\dfrac{x}{2} - 1 < \\dfrac{x}{5} + 2$.",
       "sol": [
        {
         "p": "Fractions on both sides: clear them with one positive multiplier, which leaves the symbol alone."
        },
        {
         "w": "$5x - 10 < 2x + 20$",
         "r": "Multiply every term by the LCD, $10$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "$c = 10$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "$3x < 30$",
         "r": "Subtract $2x$ and add $10$.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $2x$ and add $10$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$x < 10$",
         "r": "Divide both sides by $3$.",
         "m": "A1"
        },
        {
         "f": "[[nl 4 13 1 | (-oo,10)]]",
         "c": ""
        },
        {
         "k": "At $x = 10$ both sides are $4$, so that is the boundary. At $x = 0$: $-1 < 2$ is true."
        }
       ],
       "ans": "$x < 10$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r1-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Test scores",
     "stem": "Mali has scores of $78$, $85$ and $80$ on three tests. There is one more test, marked out of $100$. The final grade is the mean of the four scores.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an inequality for the scores, $s$, that give a mean of at least $83$.",
       "sol": [
        {
         "p": "A mean adds all the scores and shares the total by the number of tests, and here there are four."
        },
        {
         "w": "Mean $= \\dfrac{78 + 85 + 80 + s}{4}$",
         "r": "Add the four scores and divide by $4$.",
         "m": "M1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "four values: $78$, $85$, $80$ and $s$"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "w": "$\\dfrac{243 + s}{4} \\ge 83$",
         "r": "Set the mean to be $83$ or more.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"at least $83$\""
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "k": "The first three scores have mean $81$. Putting $s = 81$ in gives $\\tfrac{324}{4} = 81$, as it should."
        }
       ],
       "ans": "$\\dfrac{243 + s}{4} \\ge 83$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve it, and give all the possible scores.",
       "sol": [
        {
         "p": "Solve for $s$, then ask which of those numbers can really be a test score."
        },
        {
         "w": "$243 + s \\ge 332$, so $s \\ge 89$",
         "r": "Multiply both sides by $4$, then subtract $243$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "$c = 4$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "$89 \\le s \\le 100$",
         "r": "Stop at $100$, the most the test can give.",
         "m": "A1"
        },
        {
         "f": "[[nl 80 102 2 | [89,100]]]",
         "c": "The top score is 100."
        },
        {
         "k": "With $89$ the total is $243 + 89 = 332$, and $332 \\div 4 = 83$."
        }
       ],
       "ans": "$89 \\le s \\le 100$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Can Mali get a mean of at least $86$? Explain.",
       "sol": [
        {
         "p": "Find the score that a mean of $86$ would need, and compare it with the highest score there is."
        },
        {
         "w": "$\\dfrac{243 + s}{4} \\ge 86$, so $s \\ge 344 - 243 = 101$",
         "r": "Solve the inequality with $86$ in place of $83$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "$c = 4$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "$101 > 100$, so this is not possible",
         "r": "Compare with the highest score, $100$.",
         "m": "R1"
        },
        {
         "k": "Even a perfect $100$ gives a mean of $343 \\div 4 = 85.75$, which is below $86$."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 9,
   "title": "Compound inequalities",
   "skills": "1.13",
   "topic": "Inequalities",
   "uses": [
    7,
    8
   ],
   "goal": "Solve AND and OR inequalities, and decide when there is no solution.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r1-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which values satisfy $x > -1$ AND $x \\le 4$?",
     "opts": [
      {
       "t": "The values in both graphs, $-1 < x \\le 4$",
       "fb": "AND means that both statements must be true.",
       "ok": true
      },
      {
       "t": "$x > -1$",
       "fb": "$x = 10$ is more than $-1$, but it is not at most $4$.",
       "ok": false,
       "y": "Kept only the first condition and forgot the second."
      },
      {
       "t": "All real numbers",
       "fb": "This would be the answer for OR.",
       "ok": false,
       "y": "Treated AND as OR, which keeps everything either graph covers."
      },
      {
       "t": "No values",
       "fb": "$x = 0$ makes both statements true.",
       "ok": false,
       "y": "Assumed the two conditions clash without testing a number."
      }
     ],
     "sol": [
      {
       "p": "AND asks for numbers that pass both tests, so look for where the two graphs overlap."
      },
      {
       "f": "[[nl -5 7 | A: (-1,oo) | B: (-oo,4]]]",
       "c": "Graph each inequality."
      },
      {
       "w": "$-1 < x \\le 4$",
       "r": "Keep the part where both graphs are shaded.",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "the word is AND"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "k": "The number $0$ passes both tests. The number $5$ passes only the first, so it is left out."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p9-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the solution of $x < 2$ AND $x > 6$?",
     "opts": [
      {
       "t": "All real numbers",
       "fb": "$x = 4$ makes both statements false.",
       "ok": false,
       "y": "Took two graphs that miss each other as covering the whole line."
      },
      {
       "t": "No solution",
       "fb": "No number is less than $2$ and more than $6$ at the same time.",
       "ok": true
      },
      {
       "t": "$x < 2$ or $x > 6$",
       "fb": "This would be right for OR.",
       "ok": false,
       "y": "Read the word AND as OR."
      },
      {
       "t": "$2 < x < 6$",
       "fb": "These numbers are more than $2$ and less than $6$, which is the opposite.",
       "ok": false,
       "y": "Joined $2$ and $6$ into one interval, which reverses both conditions."
      }
     ],
     "sol": [
      {
       "p": "Graph both and check for an overlap, because AND keeps nothing else."
      },
      {
       "f": "[[nl -1 9 | A: (-oo,2) | B: (6,oo)]]",
       "c": "Graph both inequalities."
      },
      {
       "w": "No solution",
       "r": "Look for a shared part: the two graphs never meet.",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "AND, with no overlap"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "k": "Any number below $2$ is also below $6$, so it can never be above $6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p9-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you begin to solve $-7 < 2x + 1 < 9$?",
     "opts": [
      {
       "t": "Reverse both symbols",
       "fb": "Reverse them only after multiplying or dividing by a negative number.",
       "ok": false,
       "y": "Turned the symbols, although nothing is multiplied or divided by a negative number."
      },
      {
       "t": "Divide the first part by $2$",
       "fb": "Every part must be divided, and the $1$ should go first.",
       "ok": false,
       "y": "Divided before removing the $1$, and only one part."
      },
      {
       "t": "Subtract $1$ from the middle only",
       "fb": "You must do the same to every part.",
       "ok": false,
       "y": "Changed the middle alone, so it no longer matches the two ends."
      },
      {
       "t": "Subtract $1$ from all three parts",
       "fb": "This keeps the order and leaves $2x$ alone in the middle.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The $x$ sits in the middle of a chain, so every move must be done to all three parts."
      },
      {
       "w": "$-7 - 1 < 2x + 1 - 1 < 9 - 1$",
       "r": "Do the same thing to all three parts.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $1$ from all three parts"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$-8 < 2x < 8$",
       "r": "Work out each part."
      },
      {
       "w": "$-4 < x < 4$",
       "r": "Divide all three parts by $2$.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "divide by $c = 2$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "f": "[[nl -6 6 1 | (-4,4)]]",
       "c": ""
      },
      {
       "k": "At $x = 4$ the middle is exactly $9$, and at $x = -4$ it is exactly $-7$: the two ends."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One AND, one OR",
     "stem": "Solve each compound inequality and graph the solution.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$1 \\le 4x - 3 < 13$",
       "sol": [
        {
         "p": "One chain with $x$ in the middle: undo the $-3$, then the multiplication by $4$, in all three parts."
        },
        {
         "w": "$4 \\le 4x < 16$",
         "r": "Add $3$ to all three parts.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "add $3$ to all three parts"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$1 \\le x < 4$",
         "r": "Divide all three parts by $4$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "divide by $c = 4$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "[[nl -3 7 | [1,4)]]",
         "r": "Closed circle at $1$, open circle at $4$, shaded between.",
         "m": "A1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           "closed at $1$ for $\\le$, open at $4$ for $<$"
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "k": "At $x = 1$ the middle is $1$, which is allowed. At $x = 4$ it is $13$, which is not."
        }
       ],
       "ans": "$1 \\le x < 4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$x + 5 < 2$ or $2x > 6$",
       "sol": [
        {
         "p": "Two separate inequalities joined by OR: solve each one, then keep everything either one allows."
        },
        {
         "w": "$x < -3$",
         "r": "Subtract $5$ from both sides of the first inequality.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $5$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$x > 3$",
         "r": "Divide both sides of the second inequality by $2$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "divide by $c = 2$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "[[nl -6 6 | (-oo,-3) U (3,oo)]]",
         "r": "OR keeps both parts.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "the word is OR, so both pieces stay"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "k": "At $x = -4$ the first one is true, at $x = 4$ the second is, and at $x = 0$ neither is."
        }
       ],
       "ans": "$x < -3$ or $x > 3$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r1-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Watch the sign",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $-5 \\le 3 - 2x \\le 11$. Give your answer in interval notation.",
       "sol": [
        {
         "p": "The $x$-term is negative, so both symbols of the chain will have to turn when dividing."
        },
        {
         "w": "$-8 \\le -2x \\le 8$",
         "r": "Subtract $3$ from all three parts.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $3$ from all three parts"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$4 \\ge x \\ge -4$",
         "r": "Divide all three parts by $-2$ and reverse **both** symbols.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "divide by $c = -2$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$-4 \\le x \\le 4$, so $[-4, 4]$",
         "r": "Write it again with the smaller number first.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "both ends included"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "f": "[[nl -6 6 1 | [-4,4]]]",
         "c": ""
        },
        {
         "k": "The ends give $3 - 2(-4) = 11$ and $3 - 2(4) = -5$, the two limits."
        }
       ],
       "ans": "$[-4, 4]$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Solve $7 - 3x > 19$ or $7 - 3x \\le 1$. Graph the solution.",
       "sol": [
        {
         "p": "Treat the two inequalities one at a time. Each divides by a negative number, so each symbol turns."
        },
        {
         "w": "$-3x > 12$, so $x < -4$",
         "r": "Subtract $7$, then divide by $-3$ and reverse the symbol.",
         "m": "M1A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "divide by $c = -3$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$-3x \\le -6$, so $x \\ge 2$",
         "r": "Do the same with the second inequality.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "divide by $c = -3$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "[[nl -7 5 | (-oo,-4) U [2,oo)]]",
         "r": "Open circle at $-4$, closed circle at $2$.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "the word is OR, so both pieces stay"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "k": "At $x = -5$: $22 > 19$. At $x = 2$: $1 \\le 1$. At $x = 0$ neither is true, so $0$ is out."
        }
       ],
       "ans": "$x < -4$ or $x \\ge 2$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r1-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Overlap or not",
     "stem": "",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $2x + 1 > 9$ and $5 - x > 3$.",
       "sol": [
        {
         "p": "AND means one number must satisfy both, so solve each and then look for an overlap."
        },
        {
         "w": "$2x > 8$, so $x > 4$",
         "r": "Subtract $1$, then divide by $2$.",
         "m": "A1"
        },
        {
         "w": "$-x > -2$, so $x < 2$",
         "r": "Subtract $5$, then multiply by $-1$ and reverse the symbol.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -1$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "f": "[[nl -1 7 1 | (4,oo) | (-oo,2)]]",
         "c": "The two graphs do not overlap."
        },
        {
         "w": "No solution",
         "r": "No number is more than $4$ and less than $2$.",
         "m": "R1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "AND, with no overlap"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "k": "At $x = 5$ the first statement holds, since $11 > 9$, but the second fails, since $0 > 3$ is false."
        }
       ],
       "ans": "No solution"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $x + 4 < 3x \\le 2x + 7$.",
       "sol": [
        {
         "p": "The unknown is in all three parts, so the chain cannot be solved in one line. Cut it into two."
        },
        {
         "w": "$x + 4 < 3x$ and $3x \\le 2x + 7$",
         "r": "Split the chain into two inequalities joined by AND.",
         "m": "M1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "a chain means AND"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "w": "$4 < 2x$, so $x > 2$, and $x \\le 7$",
         "r": "Subtract $x$ from the first, and $2x$ from the second.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $x$, then subtract $2x$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "f": "[[nl 0 9 1 | (2,oo) | (-oo,7] | (2,7]]]",
         "c": "The bottom row is the overlap."
        },
        {
         "w": "$2 < x \\le 7$",
         "r": "Keep the values that satisfy both.",
         "m": "A1"
        },
        {
         "k": "At $x = 3$: $7 < 9 \\le 13$. At $x = 2$: $6 < 6$ fails. At $x = 7$: $11 < 21 \\le 21$ holds."
        }
       ],
       "ans": "$2 < x \\le 7$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For which values of $k$ does \"$x > k$ and $x < 5$\" have no solution?",
       "sol": [
        {
         "p": "A number must be above $k$ and below $5$, so think about when no room is left between them."
        },
        {
         "w": "$k < 5$ gives numbers between $k$ and $5$",
         "r": "Find when there is an overlap: $k$ is less than $5$.",
         "m": "M1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "AND needs an overlap"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "f": "[[nl 2 9 1 | (6,oo) | (-oo,5)]]",
         "c": "An example with k = 6: no overlap."
        },
        {
         "w": "$k \\ge 5$",
         "r": "Take all other values. At $k = 5$ no number is both above and below $5$.",
         "m": "A1"
        },
        {
         "k": "With $k = 4$ the number $4.5$ works. With $k = 5$ or $k = 6$, nothing does."
        }
       ],
       "ans": "$k \\ge 5$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 10,
   "title": "Absolute value equations",
   "skills": "1.12",
   "topic": "Absolute value",
   "uses": [
    2
   ],
   "goal": "Isolate the absolute value, then split the equation into two.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r1-p10-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does $|x - 2| = 5$ say about $x$ on a number line?",
     "opts": [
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
      },
      {
       "t": "$x$ is $5$ units away from $-2$",
       "fb": "That would be $|x + 2| = 5$.",
       "ok": false,
       "y": "Put the center on the wrong side of zero: $x + 2$ measures from $-2$."
      },
      {
       "t": "$x$ is $5$ more than $2$ only",
       "fb": "$x$ can also be $5$ less than $2$.",
       "ok": false,
       "y": "Went in one direction from $2$ only."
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
     "id": "r1-p10-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you do first to solve $3|x + 1| - 4 = 14$?",
     "opts": [
      {
       "t": "Subtract $1$ from both sides",
       "fb": "The $1$ is inside the bars, so it stays until you split.",
       "ok": false,
       "y": "Tried to remove the $1$ while it is still inside the bars."
      },
      {
       "t": "Write $3x + 1 - 4 = 14$ or $3x + 1 - 4 = -14$",
       "fb": "You cannot split until the absolute value is alone.",
       "ok": false,
       "y": "Split at once, while the $3$ and the $-4$ were still outside the bars."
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
     "id": "r1-p10-m3",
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
       "t": "None",
       "fb": "It gives $|2x + 7| = -5$, and an absolute value is never negative.",
       "ok": true
      },
      {
       "t": "Two",
       "fb": "This happens only when the absolute value equals a positive number.",
       "ok": false,
       "y": "Split into two equations without looking at the sign of the right side."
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
     "id": "r1-p10-f1",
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
     "id": "r1-p10-f2",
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
     "id": "r1-p10-f3",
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
   "n": 11,
   "title": "Absolute value inequalities",
   "skills": "1.12, 1.13",
   "topic": "Absolute value",
   "uses": [
    9,
    10
   ],
   "goal": "Change an absolute value inequality into an AND or an OR.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r1-p11-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which compound inequality has the same meaning as $|x| < 6$?",
     "opts": [
      {
       "t": "$x < 6$ or $x > -6$",
       "fb": "OR would include every number.",
       "ok": false,
       "y": "Joined the two sides with OR, so that every number passes."
      },
      {
       "t": "$x < -6$ or $x > 6$",
       "fb": "This is $|x| > 6$.",
       "ok": false,
       "y": "Used the pattern that belongs to \"greater than\"."
      },
      {
       "t": "$x < 6$",
       "fb": "This includes $-10$, but $|-10| = 10$.",
       "ok": false,
       "y": "Removed the bars and kept only the positive side."
      },
      {
       "t": "$-6 < x < 6$",
       "fb": "These numbers are less than $6$ units from $0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Say it as a distance: which numbers are less than $6$ units from zero?"
      },
      {
       "w": "$|x| < 6$ means the distance from $0$ is less than $6$",
       "r": "Read absolute value as distance."
      },
      {
       "f": "[[nl -8 8 2 | (-6,6)]]",
       "c": "All these numbers are close to $0$."
      },
      {
       "w": "$-6 < x < 6$",
       "r": "Write the single middle piece as a chain.",
       "rules": [
        [
         "Absolute value inside a bound",
         "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
         "$A = x$ and $k = 6$"
        ]
       ],
       "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
      },
      {
       "k": "The number $-5$ is in: $|-5| < 6$. The number $-10$ is out: $|-10| = 10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p11-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the solution of $|x + 3| > -2$?",
     "opts": [
      {
       "t": "$x < -5$ or $x > -1$",
       "fb": "The right side is $-2$, not $2$. Check its sign before you split.",
       "ok": false,
       "y": "Split as though the bound were $+2$, losing the minus sign."
      },
      {
       "t": "No solution",
       "fb": "This is true for $|x + 3| < -2$.",
       "ok": false,
       "y": "Saw a negative number and said \"no solution\" without looking at the symbol's direction."
      },
      {
       "t": "$x > -5$",
       "fb": "You do not need to split. Check the sign of the right side first.",
       "ok": false,
       "y": "Kept one side only of a split that was not needed."
      },
      {
       "t": "All real numbers",
       "fb": "An absolute value is always at least $0$, so it is always more than $-2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The right side is negative, so first ask what values an absolute value can take."
      },
      {
       "f": "[[plot -9 4 -4 6 | fn abs(x+3) | dash 0,-2]]",
       "c": "The graph of y = |x + 3| is always above y = −2."
      },
      {
       "w": "$|x + 3| \\ge 0$",
       "r": "Recall that a distance is never negative.",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$A = x + 3$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "w": "$0 > -2$, so $|x + 3| > -2$ for every $x$",
       "r": "Compare: every absolute value is more than $-2$."
      },
      {
       "k": "The smallest value is at $x = -3$, where $0 > -2$ is still true."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p11-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "The absolute value is alone in $|4x - 1| \\ge 7$. What is the next step?",
     "opts": [
      {
       "t": "$4x + 1 \\ge 7$",
       "fb": "The bars do not just change the sign inside.",
       "ok": false,
       "y": "Changed one sign inside the bars instead of writing two cases."
      },
      {
       "t": "$4x - 1 \\ge 7$ or $4x - 1 \\le -7$",
       "fb": "\"Greater than\" gives two separate parts.",
       "ok": true
      },
      {
       "t": "$4x - 1 \\ge 7$ or $4x - 1 \\ge -7$",
       "fb": "The second symbol must be reversed.",
       "ok": false,
       "y": "Kept the same symbol in the negative case."
      },
      {
       "t": "$-7 \\ge 4x - 1 \\ge 7$",
       "fb": "This says that $-7 \\ge 7$, which is false.",
       "ok": false,
       "y": "Used the chain that belongs to \"less than\", which here says $-7 \\ge 7$."
      }
     ],
     "sol": [
      {
       "p": "\"At least $7$ units from zero\" describes two regions, one on each side, so expect two inequalities."
      },
      {
       "w": "$4x - 1 \\ge 7$ or $4x - 1 \\le -7$",
       "r": "Write one inequality for each side of zero.",
       "rules": [
        [
         "Absolute value outside a bound",
         "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
         "$A = 4x - 1$ and $k = 7$"
        ]
       ],
       "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
      },
      {
       "w": "$x \\ge 2$ or $x \\le -\\tfrac32$",
       "r": "Add $1$, then divide by $4$ in each."
      },
      {
       "f": "[[nl -4 4 0.5 | (-oo,-1.5] U [2,oo)]]",
       "c": "The solution has two parts, x ≤ −1.5 or x ≥ 2."
      },
      {
       "k": "At $x = 2$: $|7| \\ge 7$ is true. At $x = 0$: $|-1| \\ge 7$ is false, and $0$ is in neither part."
      }
     ],
     "marks": 1
    },
    {
     "id": "r1-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Less than, greater than",
     "stem": "Solve each inequality and graph the solution.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$|x - 1| \\le 4$",
       "sol": [
        {
         "p": "The bars are alone with \"less than or equal to\", so the answer is one piece around a center."
        },
        {
         "w": "$-4 \\le x - 1 \\le 4$",
         "r": "Write the chain with both limits.",
         "m": "M1",
         "rules": [
          [
           "Absolute value inside a bound",
           "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
           "$A = x - 1$ and $k = 4$"
          ]
         ],
         "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
        },
        {
         "w": "$-3 \\le x \\le 5$",
         "r": "Add $1$ to all three parts.",
         "m": "A1"
        },
        {
         "w": "[[nl -6 8 | [-3,5]]]",
         "r": "Use closed circles at both ends.",
         "m": "A1"
        },
        {
         "k": "The ends $-3$ and $5$ are each $4$ units from $1$."
        }
       ],
       "ans": "$-3 \\le x \\le 5$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$|2x| > 6$",
       "sol": [
        {
         "p": "With \"greater than\" the allowed values are far from zero, on both sides, so write two inequalities."
        },
        {
         "w": "$2x > 6$ or $2x < -6$",
         "r": "Write one for each side.",
         "m": "M1",
         "rules": [
          [
           "Absolute value outside a bound",
           "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
           "$A = 2x$ and $k = 6$"
          ]
         ],
         "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
        },
        {
         "w": "$x > 3$ or $x < -3$",
         "r": "Divide by $2$ in each.",
         "m": "A1"
        },
        {
         "w": "[[nl -6 6 | (-oo,-3) U (3,oo)]]",
         "r": "Use open circles, and shade outward.",
         "m": "A1"
        },
        {
         "k": "At $x = -4$: $|-8| = 8 > 6$. At $x = 0$: $0 > 6$ is false."
        }
       ],
       "ans": "$x < -3$ or $x > 3$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r1-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Isolate, then split",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $2|3x - 6| + 5 < 23$. Graph the solution.",
       "sol": [
        {
         "p": "Get the bars by themselves first, then choose the pattern from the symbol next to them."
        },
        {
         "w": "$2|3x - 6| < 18$, so $|3x - 6| < 9$",
         "r": "Subtract $5$, then divide by $2$.",
         "m": "M1"
        },
        {
         "w": "$-9 < 3x - 6 < 9$",
         "r": "Write the AND inequality.",
         "m": "M1",
         "rules": [
          [
           "Absolute value inside a bound",
           "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
           "$A = 3x - 6$ and $k = 9$"
          ]
         ],
         "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
        },
        {
         "w": "$-3 < 3x < 15$, so $-1 < x < 5$",
         "r": "Add $6$, then divide by $3$.",
         "m": "A1"
        },
        {
         "w": "[[nl -4 8 | (-1,5)]]",
         "r": "Use open circles at both ends.",
         "m": "A1"
        },
        {
         "k": "At $x = 2$: $2(0) + 5 = 5 < 23$. At $x = 5$: $2(9) + 5 = 23$, which is not less."
        }
       ],
       "ans": "$-1 < x < 5$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Solve $1 - 3|x + 2| \\le -14$.",
       "sol": [
        {
         "p": "Dividing by the $-3$ in front of the bars will turn the symbol, so only choose the pattern after that."
        },
        {
         "w": "$-3|x + 2| \\le -15$",
         "r": "Subtract $1$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$|x + 2| \\ge 5$",
         "r": "Divide by $-3$ and reverse the symbol.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "divide by $c = -3$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$x + 2 \\ge 5$ or $x + 2 \\le -5$",
         "r": "Use the new symbol to choose the pattern: two parts.",
         "m": "M1",
         "rules": [
          [
           "Absolute value outside a bound",
           "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
           "$A = x + 2$ and $k = 5$"
          ]
         ],
         "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
        },
        {
         "w": "$x \\ge 3$ or $x \\le -7$",
         "r": "Subtract $2$ in each.",
         "m": "A1"
        },
        {
         "f": "[[nl -9 5 1 | (-oo,-7] U [3,oo)]]",
         "c": ""
        },
        {
         "k": "At $x = 3$: $1 - 15 = -14$, the boundary. At $x = 0$: $1 - 6 = -5$, which is not $\\le -14$."
        }
       ],
       "ans": "$x \\le -7$ or $x \\ge 3$"
      }
     ],
     "marks": 8
    },
    {
     "id": "r1-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From the graph",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write an absolute value inequality for this graph.\n\n[[nl -4 10 | (-1,7)]]",
       "sol": [
        {
         "p": "One piece between two ends means \"within some distance of the middle\". Find the middle and the distance."
        },
        {
         "w": "Middle: $\\dfrac{-1 + 7}{2} = 3$",
         "r": "Find the point halfway between the ends.",
         "m": "M1",
         "rules": [
          [
           "Midpoint on a number line",
           "$\\text{midpoint} = \\dfrac{p + q}{2}$",
           "$p = -1$ and $q = 7$"
          ]
         ],
         "y": "The point halfway between two numbers is their average."
        },
        {
         "w": "Distance: $7 - 3 = 4$",
         "r": "Find how far each end is from the middle.",
         "m": "A1"
        },
        {
         "w": "$|x - 3| < 4$",
         "r": "Write \"less than $4$ units from $3$\". The open circles give $<$.",
         "m": "A1",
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
         "k": "At each end, $x = -1$ and $x = 7$, the left side is exactly $4$, and at $x = 3$ it is $0$."
        }
       ],
       "ans": "$|x - 3| < 4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write an absolute value inequality for this graph.\n\n[[nl -10 4 | (-oo,-8] U [2,oo)]]",
       "sol": [
        {
         "p": "Two outer pieces mean \"at least some distance from the middle of the gap\". Find that middle first."
        },
        {
         "w": "Middle: $\\dfrac{-8 + 2}{2} = -3$",
         "r": "Find the center of the gap.",
         "m": "M1",
         "rules": [
          [
           "Midpoint on a number line",
           "$\\text{midpoint} = \\dfrac{p + q}{2}$",
           "$p = -8$ and $q = 2$"
          ]
         ],
         "y": "The point halfway between two numbers is their average."
        },
        {
         "w": "Distance: $2 - (-3) = 5$",
         "r": "Find how far each end is from the center.",
         "m": "A1"
        },
        {
         "w": "$|x + 3| \\ge 5$",
         "r": "Write \"$5$ units or more from $-3$\", using $x - (-3) = x + 3$.",
         "m": "A1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "$c = -3$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "k": "The unshaded $0$ gives $|3| \\ge 5$, false. The shaded $4$ gives $|7| \\ge 5$, true."
        }
       ],
       "ans": "$|x + 3| \\ge 5$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A factory accepts bags of rice with a mass within $15$ g of $1000$ g. Write this as an absolute value inequality, and give the range of masses.",
       "sol": [
        {
         "p": "\"Within $15$ g of $1000$ g\" is a distance limit, measured from $1000$."
        },
        {
         "w": "$|m - 1000| \\le 15$",
         "r": "Let $m$ be the mass of a bag in grams. Limit its distance from $1000$.",
         "m": "M1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "$x = m$ and $c = 1000$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "w": "$985 \\le m \\le 1015$",
         "r": "Subtract $15$ from $1000$ and add $15$ to $1000$.",
         "m": "A1",
         "rules": [
          [
           "Absolute value inside a bound",
           "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
           "$A = m - 1000$ and $k = 15$"
          ]
         ],
         "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
        },
        {
         "f": "[[nl 970 1030 5 | [985,1015]]]",
         "c": ""
        },
        {
         "k": "A $990$ g bag is $10$ g off and accepted. A $1020$ g bag is $20$ g off and rejected."
        }
       ],
       "ans": "$|m - 1000| \\le 15$, so $985 \\le m \\le 1015$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "r1-a-s-m1",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which phrase matches $3(n + 4)$?",
   "opts": [
    {
     "t": "Four more than three times a number",
     "fb": "This is $3n + 4$.",
     "ok": false,
     "y": "Multiplied only the number $n$ by $3$ and left the $4$ outside."
    },
    {
     "t": "Three times the sum of a number and $4$",
     "fb": "The bracket is worked out first, then multiplied by $3$.",
     "ok": true
    },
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
   "id": "r1-a-s-m2",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Solving an equation gives $0 = 7$ after correct steps. What is true about the equation?",
   "opts": [
    {
     "t": "Its solution is $0$",
     "fb": "The $0$ is not a value of the variable.",
     "ok": false,
     "y": "Took the left side of the last line to be the value of the variable."
    },
    {
     "t": "It has no solution",
     "fb": "$0 = 7$ is false for every value of the variable.",
     "ok": true
    },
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
    2
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-m3",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is the LCD of the fractions in $\\dfrac{x}{8} - \\dfrac{5}{6} = \\dfrac{x}{12}$?",
   "opts": [
    {
     "t": "$576$",
     "fb": "Multiplying the denominators gives a much larger number than needed.",
     "ok": false,
     "y": "Multiplied all three denominators together."
    },
    {
     "t": "$12$",
     "fb": "$8$ does not divide into $12$.",
     "ok": false,
     "y": "Took the largest denominator, which $8$ does not divide."
    },
    {
     "t": "$24$",
     "fb": "$8$, $6$ and $12$ all divide into $24$, and no smaller number works.",
     "ok": true
    },
    {
     "t": "$48$",
     "fb": "This is a common multiple, but not the least one.",
     "ok": false,
     "y": "Found a common multiple but not the smallest one."
    }
   ],
   "sol": [
    {
     "p": "The least common denominator is the first number that all of $8$, $6$ and $12$ divide into."
    },
    {
     "w": "Multiples of $12$: $12$, $24$",
     "r": "Check each multiple of the largest denominator."
    },
    {
     "w": "$24 \\div 8 = 3$, $\\; 24 \\div 6 = 4$, $\\; 24 \\div 12 = 2$",
     "r": "Stop at $24$, the first one all three divide into.",
     "rules": [
      [
       "Least common denominator",
       "multiply every term by the smallest number that all the denominators divide into",
       "the denominators are $8$, $6$ and $12$"
      ]
     ],
     "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
    },
    {
     "w": "$3x - 20 = 2x$, so $x = 20$",
     "r": "Multiply every term by $24$, then subtract $2x$ and add $20$."
    },
    {
     "k": "At $x = 20$: $\\tfrac{20}{8} - \\tfrac56 = \\tfrac{40}{24} = \\tfrac{20}{12}$, so the two sides agree."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student solves $A = \\dfrac{h(a + b)}{2}$ for $b$ and writes $b = \\dfrac{2A}{h} + a$. What is the mistake?",
   "opts": [
    {
     "t": "The $2$ should be on the bottom",
     "fb": "Multiplying both sides by $2$ puts it on top.",
     "ok": false,
     "y": "Left the $2$ on the wrong side of the fraction after multiplying both sides by it."
    },
    {
     "t": "The $a$ should be subtracted",
     "fb": "$\\dfrac{2A}{h} = a + b$, so subtract $a$ from both sides.",
     "ok": true
    },
    {
     "t": "Nothing is wrong",
     "fb": "Try $h = 2$, $a = 1$, $b = 3$: then $A = 4$, but this formula gives $5$.",
     "ok": false,
     "y": "Did not test the result with numbers."
    },
    {
     "t": "The $h$ should be subtracted",
     "fb": "$h$ multiplies the bracket, so divide by it.",
     "ok": false,
     "y": "Subtracted $h$, which is a factor and has to be divided away."
    }
   ],
   "sol": [
    {
     "p": "The wanted letter $b$ is inside a bracket, so clear what multiplies the bracket before moving $a$."
    },
    {
     "w": "$2A = h(a + b)$",
     "r": "Multiply both sides by $2$.",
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
     "w": "$\\dfrac{2A}{h} = a + b$",
     "r": "Divide both sides by $h$."
    },
    {
     "w": "$b = \\dfrac{2A}{h} - a$",
     "r": "Subtract $a$ from both sides."
    },
    {
     "k": "With $h = 2$, $a = 1$ and $b = 3$, $A = 4$, and $\\dfrac{8}{2} - 1$ gives back $3$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which inequality has the same solution as $-2x \\ge 14$?",
   "opts": [
    {
     "t": "$x \\le 7$",
     "fb": "$14 \\div (-2) = -7$.",
     "ok": false,
     "y": "Lost the negative sign of the quotient $14 \\div (-2)$."
    },
    {
     "t": "$x \\le -7$",
     "fb": "Dividing by $-2$ reverses the symbol.",
     "ok": true
    },
    {
     "t": "$x \\ge -7$",
     "fb": "The symbol must be reversed.",
     "ok": false,
     "y": "Divided by $-2$ and left the symbol pointing the same way."
    },
    {
     "t": "$x \\ge 7$",
     "fb": "The sign and the symbol are both wrong.",
     "ok": false,
     "y": "Dropped the minus sign of $-2$ and so did not reverse."
    }
   ],
   "sol": [
    {
     "p": "The number multiplying $x$ is negative, so the division will change both the sign of $14$ and the symbol."
    },
    {
     "f": "[[nl -12 -2 1 | (-oo,-7]]]",
     "c": "The graph of x ≤ −7."
    },
    {
     "w": "$x \\le \\dfrac{14}{-2}$",
     "r": "Divide both sides by $-2$ and reverse the symbol.",
     "rules": [
      [
       "Multiplying by a negative number",
       "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
       "divide by $c = -2$"
      ]
     ],
     "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
    },
    {
     "w": "$x \\le -7$",
     "r": "Work out the division."
    },
    {
     "k": "At $x = -10$: $20 \\ge 14$ is true. At $x = 0$: $0 \\ge 14$ is false."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is the solution of $x > 1$ OR $x < 5$?",
   "opts": [
    {
     "t": "$x < 1$ or $x > 5$",
     "fb": "These numbers do work, but so do the ones in between.",
     "ok": false,
     "y": "Kept the two outer parts and lost the middle."
    },
    {
     "t": "All real numbers",
     "fb": "Every number is more than $1$, or less than $5$, or both.",
     "ok": true
    },
    {
     "t": "No solution",
     "fb": "$x = 3$ makes both statements true.",
     "ok": false,
     "y": "Saw two conditions and assumed that they clash."
    },
    {
     "t": "$1 < x < 5$",
     "fb": "This would be right for AND.",
     "ok": false,
     "y": "Read OR as AND and kept only the overlap."
    }
   ],
   "sol": [
    {
     "p": "OR keeps a number that passes either test, so picture what the two graphs cover together."
    },
    {
     "f": "[[nl -3 9 | A: (1,oo) | B: (-oo,5)]]",
     "c": "Graph each inequality."
    },
    {
     "w": "All real numbers",
     "r": "Keep everything shaded in at least one row. Together they cover the whole line.",
     "rules": [
      [
       "Compound inequality",
       "AND: both statements are true; OR: at least one is true",
       "the word is OR"
      ]
     ],
     "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
    },
    {
     "k": "Try $0$, $3$ and $100$: $0 < 5$, $3$ passes both, and $100 > 1$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which equation has exactly one solution?",
   "opts": [
    {
     "t": "$|x| = 8$",
     "fb": "This has two solutions, $8$ and $-8$.",
     "ok": false,
     "y": "Both $8$ and $-8$ are $8$ away from zero."
    },
    {
     "t": "$|x - 8| = 3$",
     "fb": "This has two solutions, $11$ and $5$.",
     "ok": false,
     "y": "A positive distance can be walked in two directions from $8$."
    },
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
    10
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which inequality matches this graph?\n\n[[nl -6 6 | (-oo,-4] U [4,oo)]]",
   "opts": [
    {
     "t": "$|x| > 4$",
     "fb": "The closed circles show that $-4$ and $4$ are included.",
     "ok": false,
     "y": "Used a strict symbol, which would need open circles."
    },
    {
     "t": "$|x| \\ge 4$",
     "fb": "The shaded numbers are $4$ or more units from $0$.",
     "ok": true
    },
    {
     "t": "$|x| \\le 4$",
     "fb": "This would shade between $-4$ and $4$.",
     "ok": false,
     "y": "Shaded the middle instead of the two ends."
    },
    {
     "t": "$x \\ge 4$",
     "fb": "This leaves out the left side of the graph.",
     "ok": false,
     "y": "Described only the right-hand piece."
    }
   ],
   "sol": [
    {
     "p": "The shading is two outer pieces, the same distance from $0$ on each side."
    },
    {
     "w": "The shading is outside $-4$ and $4$",
     "r": "Read it as a distance from $0$ of $4$ or more."
    },
    {
     "w": "$|x| \\ge 4$",
     "r": "Use $\\ge$, because the closed circles include the ends.",
     "rules": [
      [
       "Absolute value outside a bound",
       "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
       "$A = x$ and $k = 4$"
      ]
     ],
     "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
    },
    {
     "k": "The shaded $-5$ gives $5 \\ge 4$, true. The unshaded $0$ gives $0 \\ge 4$, false."
    }
   ],
   "marks": 1,
   "pages": [
    7,
    11
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-f1",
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
   "id": "r1-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Brackets on both sides",
   "stem": "Solve each equation, or say what is special about it.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$4(2x - 3) - 3x = 2(x + 6)$",
     "sol": [
      {
       "p": "Brackets hide the like terms, so expand both sides before collecting anything."
      },
      {
       "w": "$8x - 12 - 3x = 2x + 12$",
       "r": "Expand both brackets.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$4$ multiplies $2x - 3$, and $2$ multiplies $x + 6$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$5x - 12 = 2x + 12$, so $3x = 24$",
       "r": "Combine like terms. Then subtract $2x$ and add $12$.",
       "m": "M1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$8x - 3x = 5x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$x = 8$",
       "r": "Divide both sides by $3$.",
       "m": "A1"
      },
      {
       "k": "With $8$ in place of $x$, $4(13) - 24$ and $2(14)$ both equal $28$."
      }
     ],
     "ans": "$x = 8$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$6(x - 2) = 3(2x - 4)$",
     "sol": [
      {
       "p": "Expand both brackets and compare the two sides, since they may turn out to be the same."
      },
      {
       "w": "$6x - 12 = 6x - 12$",
       "r": "Expand both brackets.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$6$ multiplies $x - 2$, and $3$ multiplies $2x - 4$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "All real numbers",
       "r": "Read the two sides: they are the same expression, so every $x$ works.",
       "m": "R1",
       "rules": [
        [
         "Variable cancels out",
         "a true statement left: every real number is a solution; a false one: no solution",
         "subtracting $6x$ leaves $-12 = -12$, which is true"
        ]
       ],
       "y": "With the variable gone, no choice of it can change whether the statement is true."
      },
      {
       "k": "At $x = 0$ both sides are $-12$, and at $x = 5$ both are $18$."
      }
     ],
     "ans": "All real numbers"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Clear the fractions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $\\dfrac{x - 2}{3} + \\dfrac{x}{6} = \\dfrac{7}{2}$.",
     "sol": [
      {
       "p": "Three denominators, $3$, $6$ and $2$, all divide into $6$, so one multiplication removes every fraction."
      },
      {
       "w": "$6\\left(\\dfrac{x - 2}{3}\\right) + 6\\left(\\dfrac{x}{6}\\right) = 6\\left(\\dfrac{7}{2}\\right)$",
       "r": "Multiply every term by the LCD, $6$.",
       "m": "M1",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "the denominators are $3$, $6$ and $2$"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$2(x - 2) + x = 21$",
       "r": "Cancel. Keep the numerator in a bracket.",
       "m": "A1"
      },
      {
       "w": "$3x - 4 = 21$, so $3x = 25$",
       "r": "Expand and combine, then add $4$.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ multiplies $x - 2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x = \\dfrac{25}{3}$",
       "r": "Divide both sides by $3$.",
       "m": "A1"
      },
      {
       "k": "The two fractions are $\\tfrac{19}{9}$ and $\\tfrac{25}{18}$, and their sum is $\\tfrac{63}{18} = \\tfrac72$."
      }
     ],
     "ans": "$x = \\dfrac{25}{3}$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-f4",
   "type": "frq",
   "level": "On-level",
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
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-f5",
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
   "id": "r1-a-s-f6",
   "type": "frq",
   "level": "On-level",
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
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Speed limit",
   "stem": "A road sign shows a lowest speed of $40$ km/h and a highest speed of $80$ km/h.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the allowed speeds, $v$, as an inequality and in interval notation.",
     "sol": [
      {
       "p": "The sign gives a lowest and a highest speed, and driving at either limit is allowed."
      },
      {
       "w": "$40 \\le v \\le 80$",
       "r": "Include both limits.",
       "m": "A1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "lowest means at least, highest means at most"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "$[40, 80]$",
       "r": "Use square brackets, because both ends are included.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "both $40$ and $80$ are included"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "f": "[[nl 20 100 10 | [40,80]]]",
       "c": ""
      },
      {
       "k": "The speeds $40$, $60$ and $80$ are inside, while $39$ and $81$ are not."
      }
     ],
     "ans": "$40 \\le v \\le 80$, or $[40, 80]$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the speeds that are **not** allowed as an inequality. Assume that $v \\ge 0$.",
     "sol": [
      {
       "p": "\"Not allowed\" is everything outside the interval, which comes in two pieces."
      },
      {
       "w": "$v < 40$ or $v > 80$",
       "r": "List the speeds below $40$ or above $80$.",
       "m": "M1",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "OR joins the two separate pieces"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "w": "$0 \\le v < 40$ or $v > 80$",
       "r": "Add the lower limit, since a speed here cannot be negative.",
       "m": "A1"
      },
      {
       "f": "[[nl 0 120 10 | [0,40) U (80,oo)]]",
       "c": ""
      },
      {
       "k": "The ends $40$ and $80$ are legal, so they must not appear here, and they do not."
      }
     ],
     "ans": "$0 \\le v < 40$ or $v > 80$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Solve and graph",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $2(5 - x) < 3x - 15$ and graph the solution.",
     "sol": [
      {
       "p": "Expand first, then collect. The $x$-terms will leave a negative number to divide by."
      },
      {
       "w": "$10 - 2x < 3x - 15$",
       "r": "Expand the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ multiplies $5 - x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$-5x < -25$",
       "r": "Subtract $3x$ and $10$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $3x$ and $10$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$x > 5$",
       "r": "Divide by $-5$ and reverse the symbol.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "divide by $c = -5$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "[[nl 0 10 | (5,oo)]]",
       "r": "Open circle at $5$, shaded to the right.",
       "m": "A1"
      },
      {
       "k": "At $x = 5$ both sides are $0$, the boundary. At $x = 6$: $-2 < 3$ is true."
      }
     ],
     "ans": "$x > 5$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Three parts",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $-1 < \\dfrac{x + 4}{3} \\le 2$.",
     "sol": [
      {
       "p": "The fraction is in the middle of a chain, so clear it by multiplying all three parts."
      },
      {
       "w": "$-3 < x + 4 \\le 6$",
       "r": "Multiply all three parts by $3$.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "$c = 3$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$-7 < x \\le 2$",
       "r": "Subtract $4$ from all three parts.",
       "m": "A1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $4$ from all three parts"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "[[nl -9 5 | (-7,2]]]",
       "r": "Open circle at $-7$, closed circle at $2$.",
       "m": "A1"
      },
      {
       "k": "At $x = 2$ the middle is $2$, which is allowed. At $x = -7$ it is $-1$, which is not."
      }
     ],
     "ans": "$-7 < x \\le 2$"
    }
   ],
   "marks": 3,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-f10",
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
    10
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Which kind?",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $|5 - x| \\le 3$.",
     "sol": [
      {
       "p": "The bars are alone with \"less than or equal to\", so write one chain."
      },
      {
       "w": "$-3 \\le 5 - x \\le 3$",
       "r": "Write the chain with both limits.",
       "m": "M1",
       "rules": [
        [
         "Absolute value inside a bound",
         "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
         "$A = 5 - x$ and $k = 3$"
        ]
       ],
       "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
      },
      {
       "w": "$-8 \\le -x \\le -2$",
       "r": "Subtract $5$ from all three parts.",
       "m": "M1"
      },
      {
       "w": "$2 \\le x \\le 8$",
       "r": "Multiply by $-1$, reverse both symbols, and write the smaller number first.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -1$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "f": "[[nl 0 10 1 | [2,8]]]",
       "c": "The numbers at most 3 units from 5."
      },
      {
       "k": "The ends $2$ and $8$ are each $3$ units from $5$."
      }
     ],
     "ans": "$2 \\le x \\le 8$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Explain why $|5 - x| + 4 < 1$ has no solution.",
     "sol": [
      {
       "p": "Get the bars alone and look at what they would have to be less than."
      },
      {
       "w": "$|5 - x| < -3$",
       "r": "Subtract $4$ from both sides.",
       "m": "M1"
      },
      {
       "w": "An absolute value is never negative, so it cannot be less than $-3$",
       "r": "Compare: distances are $0$ or more.",
       "m": "R1",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$A = 5 - x$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "k": "The smallest the left side can be is $0 + 4 = 4$, at $x = 5$, and $4$ is not less than $1$."
      }
     ],
     "ans": "The absolute value would have to be less than $-3$."
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-f12",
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
    2,
    4,
    6
   ],
   "calc": true
  },
  {
   "id": "r1-a-s-f13",
   "type": "frq",
   "level": "Multistage",
   "title": "Keeping food cold",
   "stem": "A food truck must keep its fridge within $2.5^\\circ$C of $3^\\circ$C.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an absolute value inequality for the temperature $T$.",
     "sol": [
      {
       "p": "\"Within $2.5$ degrees of $3$\" limits how far the temperature is from $3$, in either direction."
      },
      {
       "w": "The distance from $T$ to $3$ is $|T - 3|$",
       "r": "Write the gap between the temperature and the target.",
       "m": "M1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$x = T$ and $c = 3$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "w": "$|T - 3| \\le 2.5$",
       "r": "Limit the distance to at most $2.5$.",
       "m": "A1"
      },
      {
       "k": "Both $5.5$ and $0.5$ degrees are exactly $2.5$ from $3$, and both are allowed."
      }
     ],
     "ans": "$|T - 3| \\le 2.5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve it.",
     "sol": [
      {
       "p": "The bars are alone with $\\le$, so the answer is one piece around $3$."
      },
      {
       "w": "$-2.5 \\le T - 3 \\le 2.5$",
       "r": "Change it to an AND inequality.",
       "m": "M1",
       "rules": [
        [
         "Absolute value inside a bound",
         "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
         "$A = T - 3$ and $k = 2.5$"
        ]
       ],
       "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
      },
      {
       "w": "$0.5 \\le T \\le 5.5$",
       "r": "Add $3$ to all three parts.",
       "m": "A1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "add $3$ to all three parts"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "f": "[[nl -1 7 0.5 | [0.5,5.5]]]",
       "c": "The temperatures at most 2.5 units from 3."
      },
      {
       "k": "The middle of $0.5$ and $5.5$ is $3$, and each end is $2.5$ away."
      }
     ],
     "ans": "$0.5 \\le T \\le 5.5$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The power fails when the fridge is at $2^\\circ$C. The temperature then goes up by $1.4^\\circ$C each hour. For how many hours, $h$, is the food safe?",
     "sol": [
      {
       "p": "The fridge warms steadily from $2$ degrees, and the food is safe up to the top of the safe range."
      },
      {
       "w": "$2 + 1.4h \\le 5.5$",
       "r": "Keep the temperature after $h$ hours at or below $5.5$.",
       "m": "M1"
      },
      {
       "w": "$1.4h \\le 3.5$",
       "r": "Subtract $2$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $2$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$0 \\le h \\le 2.5$",
       "r": "Divide by $1.4$. Time cannot be negative.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "divide by $c = 1.4$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "k": "After $2.5$ hours the temperature is $2 + 1.4(2.5) = 5.5$ degrees, the limit."
      }
     ],
     "ans": "For up to $2.5$ hours"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "The truck is $110$ km from the kitchen. The driver goes at $48$ km/h. Is the food still safe on arrival?",
     "sol": [
      {
       "p": "Compare two times: how long the drive takes and how long the food stays safe."
      },
      {
       "w": "$\\dfrac{110 \\text{ km}}{48 \\text{ km/h}} = 2.29$ $(2.2916\\ldots)$ h",
       "r": "Divide the distance by the speed to get the driving time.",
       "m": "M1",
       "rules": [
        [
         "Speed",
         "$\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}$",
         "distance $= 110$ km and speed $= 48$ km/h"
        ]
       ],
       "y": "Speed is the distance covered in one unit of time."
      },
      {
       "w": "$2.29 < 2.5$",
       "r": "Compare with the safe time from part (c).",
       "m": "A1"
      },
      {
       "w": "Yes, the food is still safe",
       "r": "State that the truck arrives before the temperature passes $5.5^\\circ$C.",
       "m": "R1"
      },
      {
       "k": "In the $2.5$ safe hours the truck could cover $48 \\times 2.5 = 120$ km, more than the $110$ km needed."
      }
     ],
     "ans": "Yes"
    }
   ],
   "marks": 10,
   "pages": [
    5,
    8,
    9,
    11
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "r1-b-s-m1",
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
    },
    {
     "t": "$n$ tickets at $60$ baht each, plus one booking fee of $25$ baht",
     "fb": "The $60$ repeats for each ticket and the $25$ is paid once.",
     "ok": true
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
   "id": "r1-b-s-m2",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which equation is true for every value of $x$?",
   "opts": [
    {
     "t": "$2(x + 5) = 2x + 10$",
     "fb": "Both sides are the same expression.",
     "ok": true
    },
    {
     "t": "$2(x + 5) = 2x + 5$",
     "fb": "Expand the left side and compare the constants.",
     "ok": false,
     "y": "Forgot to multiply the $5$ by $2$. This equation gives $10 = 5$, so it has no solution."
    },
    {
     "t": "$2(x + 5) = x + 10$",
     "fb": "Try $x = 1$.",
     "ok": false,
     "y": "This is true only for $x = 0$. The $x$-terms on the two sides differ."
    },
    {
     "t": "$2(x + 5) = 10$",
     "fb": "Try $x = 1$.",
     "ok": false,
     "y": "This is true only for $x = 0$."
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
    2
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-m3",
   "type": "mcq",
   "kind": "First step",
   "stem": "Every term of $\\dfrac{x}{4} + 2 = \\dfrac{5x}{6}$ is multiplied by $12$. What is the result?",
   "opts": [
    {
     "t": "$3x + 2 = 10x$",
     "fb": "The $2$ is a term as well.",
     "ok": false,
     "y": "Cleared the fractions but left the $2$ as it was."
    },
    {
     "t": "$3x + 24 = 5x$",
     "fb": "Find $12 \\div 6$ and look at the numerator again.",
     "ok": false,
     "y": "Removed the $6$ without multiplying $5x$ by $12 \\div 6 = 2$."
    },
    {
     "t": "$3x + 24 = 10x$",
     "fb": "Each term, also the $2$, is multiplied by $12$.",
     "ok": true
    },
    {
     "t": "$48x + 24 = 60x$",
     "fb": "The denominators should cancel.",
     "ok": false,
     "y": "Multiplied the numerators by $12$ and then left out the denominators."
    }
   ],
   "sol": [
    {
     "p": "There are three terms, and only two of them are fractions. All three get the same treatment."
    },
    {
     "w": "$12\\left(\\dfrac{x}{4}\\right) + 12(2) = 12\\left(\\dfrac{5x}{6}\\right)$",
     "r": "Multiply each term by $12$.",
     "rules": [
      [
       "Least common denominator",
       "multiply every term by the smallest number that all the denominators divide into",
       "$4$ and $6$ both divide into $12$"
      ]
     ],
     "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
    },
    {
     "w": "$3x + 24 = 10x$",
     "r": "Cancel: $12 \\div 4 = 3$ and $12 \\div 6 = 2$."
    },
    {
     "k": "At $x = 12$ the first equation gives $3 + 2 = 5$ on the left and $10$ on the right. The new one gives $60$ and $120$, each $12$ times as big."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A formula was solved for $h$, and the result was $h = \\dfrac{S - a}{p}$. What was the formula before?",
   "opts": [
    {
     "t": "$S = p(h + a)$",
     "fb": "Expand this and solve it for $h$.",
     "ok": false,
     "y": "From this formula the first step would be to divide by $p$, which gives $h = \\dfrac{S}{p} - a$."
    },
    {
     "t": "$S = \\dfrac{h}{p} + a$",
     "fb": "Here you would multiply by $p$ at the end.",
     "ok": false,
     "y": "This leads to $h = p(S - a)$. Dividing by $p$ undoes multiplying by $p$."
    },
    {
     "t": "$S = ph + a$",
     "fb": "Subtract $a$, then divide by $p$, and you get $h$.",
     "ok": true
    },
    {
     "t": "$S = ph - a$",
     "fb": "Here you would add $a$, not subtract it.",
     "ok": false,
     "y": "This leads to $h = \\dfrac{S + a}{p}$. Subtracting $a$ undoes adding $a$."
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
    4
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "For which inequality must the symbol be reversed when you solve it?",
   "opts": [
    {
     "t": "$3x < -12$",
     "fb": "You divide by $3$, which is positive.",
     "ok": false,
     "y": "Reacted to the minus sign on the right. Only the number you divide by matters."
    },
    {
     "t": "$\\dfrac{x}{3} < -12$",
     "fb": "You multiply by $3$, which is positive.",
     "ok": false,
     "y": "Reacted to the minus sign on the right. Multiplying by $3$ keeps the order."
    },
    {
     "t": "$-3x < 12$",
     "fb": "You divide both sides by $-3$.",
     "ok": true
    },
    {
     "t": "$x - 3 < -12$",
     "fb": "You add $3$ to both sides.",
     "ok": false,
     "y": "Adding or subtracting never changes the order of two numbers."
    }
   ],
   "sol": [
    {
     "p": "Do not look for minus signs in general. Ask what you do to both sides in the last step."
    },
    {
     "w": "$-3x < 12$ gives $x > -4$",
     "r": "Divide both sides by $-3$ and reverse the symbol.",
     "rules": [
      [
       "Multiplying by a negative number",
       "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
       "dividing by $c = -3$"
      ]
     ],
     "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
    },
    {
     "k": "$x = 0$ is greater than $-4$, and $-3(0) = 0 < 12$ is true."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which compound inequality has no solution?",
   "opts": [
    {
     "t": "$x > -2$ AND $x > 3$",
     "fb": "Try $x = 4$.",
     "ok": false,
     "y": "These graphs point the same way and overlap for $x > 3$."
    },
    {
     "t": "$x > -2$ AND $x < 3$",
     "fb": "Try $x = 0$.",
     "ok": false,
     "y": "These graphs overlap between $-2$ and $3$."
    },
    {
     "t": "$x < -2$ OR $x > 3$",
     "fb": "OR needs only one statement to be true.",
     "ok": false,
     "y": "This has solutions in two pieces. For example, $x = 5$ works."
    },
    {
     "t": "$x < -2$ AND $x > 3$",
     "fb": "No number is below $-2$ and above $3$ at once.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "AND keeps only the overlap of two graphs. Look for two graphs that never overlap."
    },
    {
     "f": "[[nl -6 7 | A: (-oo,-2) | B: (3,oo)]]",
     "c": "Row A shows x < −2 and row B shows x > 3."
    },
    {
     "w": "$x < -2$ and $x > 3$ share no number",
     "r": "Compare the two rows: they point away from each other.",
     "rules": [
      [
       "Compound inequality",
       "AND: both statements are true; OR: at least one is true",
       "AND keeps only the overlap"
      ]
     ],
     "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
    },
    {
     "k": "The numbers $-5$, $0$ and $5$ each fail at least one of the two statements."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The solutions of $|x - c| = 4$ are $x = -1$ and $x = 7$. What is $c$?",
   "opts": [
    {
     "t": "$8$",
     "fb": "That is how far apart the solutions are.",
     "ok": false,
     "y": "Found $7 - (-1)$, which is twice the distance from the center."
    },
    {
     "t": "$4$",
     "fb": "That is the distance, not the center.",
     "ok": false,
     "y": "Took the distance on the right side. The center is halfway between the solutions."
    },
    {
     "t": "$3$",
     "fb": "$3$ is $4$ units from both $-1$ and $7$.",
     "ok": true
    },
    {
     "t": "$-3$",
     "fb": "Look at the sign inside the bars.",
     "ok": false,
     "y": "Changed the sign as well, but $|x - c|$ already has the minus sign in it."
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
    10
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which graph shows the solution of $|x| < 3$?",
   "opts": [
    {
     "t": "[[nl -6 6 | (-3,3)]]",
     "fb": "These numbers are less than $3$ units from $0$.",
     "ok": true
    },
    {
     "t": "[[nl -6 6 | [-3,3]]]",
     "fb": "Test $x = 3$ in the inequality.",
     "ok": false,
     "y": "The closed circles let in $-3$ and $3$, but $|3| < 3$ is false."
    },
    {
     "t": "[[nl -6 6 | (-oo,-3) U (3,oo)]]",
     "fb": "Test $x = 5$ in the inequality.",
     "ok": false,
     "y": "This is $|x| > 3$, the numbers that are more than $3$ units from $0$."
    },
    {
     "t": "[[nl -6 6 | (-oo,3)]]",
     "fb": "Test $x = -5$ in the inequality.",
     "ok": false,
     "y": "This is $x < 3$. It forgets that numbers far to the left are also far from $0$."
    }
   ],
   "sol": [
    {
     "p": "Read $|x|$ as the distance from $0$. Then decide if the ends belong."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −6 | seg 1,-0.15 1,0.15 | name 1,-0.65 −5 | seg 2,-0.15 2,0.15 | name 2,-0.65 −4 | seg 3,-0.15 3,0.15 | name 3,-0.65 −3 | seg 4,-0.15 4,0.15 | name 4,-0.65 −2 | seg 5,-0.15 5,0.15 | name 5,-0.65 −1 | seg 6,-0.15 6,0.15 | name 6,-0.65 0 | seg 7,-0.15 7,0.15 | name 7,-0.65 1 | seg 8,-0.15 8,0.15 | name 8,-0.65 2 | seg 9,-0.15 9,0.15 | name 9,-0.65 3 | seg 10,-0.15 10,0.15 | name 10,-0.65 4 | seg 11,-0.15 11,0.15 | name 11,-0.65 5 | seg 12,-0.15 12,0.15 | name 12,-0.65 6 | arr 6,0.75 9,0.75 | name 7.5,1.25 3 | dot 6,0 | dot 9,0 | dot 3,0 | arr 6,0.75 3,0.75 | name 4.5,1.25 3]]",
     "c": "The numbers closer than $3$ to zero are between the two ends."
    },
    {
     "w": "$-3 < x < 3$",
     "r": "Write the numbers less than $3$ units from $0$ as one AND statement.",
     "rules": [
      [
       "Absolute value inside a bound",
       "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
       "$A = x$, $k = 3$"
      ]
     ],
     "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
    },
    {
     "w": "Open circles at $-3$ and $3$",
     "r": "Leave the ends out, because the symbol is $<$.",
     "rules": [
      [
       "Circles on a number line",
       "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
       "the symbol is $<$"
      ]
     ],
     "y": "A closed circle marks an end value that is itself a solution."
    },
    {
     "k": "$|-2| = 2$ is less than $3$, but $|-4| = 4$ is not."
    }
   ],
   "marks": 1,
   "pages": [
    7,
    11
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-f1",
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
   "id": "r1-b-s-f2",
   "type": "frq",
   "level": "On-level",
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
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Watch the minus sign",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $\\dfrac{2x + 1}{5} - \\dfrac{x - 1}{2} = 1$.",
     "sol": [
      {
       "p": "Clear both denominators in one step. The second fraction is subtracted, so keep its whole numerator together."
      },
      {
       "w": "$10\\left(\\dfrac{2x + 1}{5}\\right) - 10\\left(\\dfrac{x - 1}{2}\\right) = 10(1)$",
       "r": "Multiply every term by the LCD, $10$.",
       "m": "M1",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "the denominators are $5$ and $2$"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$2(2x + 1) - 5(x - 1) = 10$",
       "r": "Cancel. Keep each numerator in a bracket.",
       "m": "A1"
      },
      {
       "w": "$4x + 2 - 5x + 5 = 10$, so $-x + 7 = 10$",
       "r": "Expand and combine.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-5$ multiplies both $x$ and $-1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x = -3$",
       "r": "Subtract $7$, then change both signs.",
       "m": "A1"
      },
      {
       "k": "The fractions are $\\dfrac{-5}{5} = -1$ and $\\dfrac{-4}{2} = -2$, and $-1 - (-2) = 1$."
      },
      {
       "n": "The last term is $+5$, because $-5 \\times (-1) = 5$."
      }
     ],
     "ans": "$x = -3$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-f4",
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
    4
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-f5",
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
   "id": "r1-b-s-f6",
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
    6
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Camp ages",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The graph shows the ages, $a$ years, of the children who can join a camp. Write the ages as an inequality and in interval notation.\n\n[[nl 6 17 1 | [9,14)]]",
     "sol": [
      {
       "p": "Look at the circle at each end to decide if that age is allowed."
      },
      {
       "w": "$9 \\le a < 14$",
       "r": "Include $9$ (closed circle) and leave out $14$ (open circle).",
       "m": "A1",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "closed at $9$, open at $14$"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "w": "$[9, 14)$",
       "r": "Use a square bracket for the end that is included.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "$9$ is included and $14$ is not"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "A child of $9$ can join, a child of $13$ can join, and a child of $14$ cannot."
      }
     ],
     "ans": "$9 \\le a < 14$, or $[9, 14)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Entry to a museum is free for children younger than $5$ and for people who are $60$ or older. Write the ages with free entry as an inequality, and graph them.",
     "sol": [
      {
       "p": "A person cannot be in both groups, so there are two separate pieces. Decide if each end belongs."
      },
      {
       "w": "$0 \\le a < 5$ or $a \\ge 60$",
       "r": "Join the two groups with OR. An age is not negative.",
       "m": "A1",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "OR keeps both pieces"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "w": "[[nl 0 90 10 | [0,5) U [60,oo)]]",
       "r": "Draw an open circle at $5$ and a closed circle at $60$.",
       "m": "A1",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "$5$ is not included and $60$ is"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "k": "A person of $60$ gets in free, and a child of exactly $5$ has to pay."
      }
     ],
     "ans": "$0 \\le a < 5$ or $a \\ge 60$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Brackets and interval notation",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $7 - 4(x + 1) \\ge 15 - x$. Give your answer in interval notation.",
     "sol": [
      {
       "p": "Only the $4$ and its minus sign multiply the bracket, not the $7$. Expand before you collect."
      },
      {
       "w": "$7 - 4x - 4 \\ge 15 - x$",
       "r": "Expand the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-4$ multiplies both $x$ and $1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$-3x \\ge 12$",
       "r": "Combine $7 - 4 = 3$. Then add $x$ to both sides and subtract $3$.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "add $x$, then subtract $3$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$x \\le -4$",
       "r": "Divide by $-3$ and reverse the symbol.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "divide by $c = -3$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$(-\\infty, -4]$",
       "r": "Include $-4$, because the symbol is $\\le$.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "$-4$ is included, and infinity takes a parenthesis"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "f": "[[nl -10 2 | (-oo,-4]]]",
       "c": ""
      },
      {
       "k": "At $-4$ both sides are $19$. At $-5$ the sides are $23$ and $20$, which is true."
      }
     ],
     "ans": "$(-\\infty, -4]$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Two statements",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $3x + 2 < -7$ or $4 - x \\le 1$, and graph the solution.",
     "sol": [
      {
       "p": "OR joins two separate inequalities. Solve each one alone, then keep both results."
      },
      {
       "w": "$3x < -9$, so $x < -3$",
       "r": "Solve the first one: subtract $2$, then divide by $3$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $c = 3$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$-x \\le -3$, so $x \\ge 3$",
       "r": "Solve the second one: subtract $4$, then multiply by $-1$ and reverse the symbol.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -1$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "[[nl -7 7 | (-oo,-3) U [3,oo)]]",
       "r": "Draw both pieces, with an open circle at $-3$ and a closed circle at $3$.",
       "m": "A1",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "OR keeps both pieces"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "k": "$x = 0$ lies in the gap: $2 < -7$ is false and $4 \\le 1$ is false, as they should be."
      }
     ],
     "ans": "$x < -3$ or $x \\ge 3$"
    }
   ],
   "marks": 3,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-f10",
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
    10
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Solve and explain",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $|2x + 1| > 7$.",
     "sol": [
      {
       "p": "The bars are alone already. \"Greater than\" asks for distances beyond $7$, on both sides."
      },
      {
       "w": "$2x + 1 > 7$ or $2x + 1 < -7$",
       "r": "Split into two inequalities joined by OR.",
       "m": "M1",
       "rules": [
        [
         "Absolute value outside a bound",
         "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
         "$A = 2x + 1$, $k = 7$"
        ]
       ],
       "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
      },
      {
       "w": "$x > 3$",
       "r": "Solve the first one: subtract $1$, then divide by $2$.",
       "m": "A1"
      },
      {
       "w": "$x < -4$",
       "r": "Solve the second one in the same way: $2x < -8$.",
       "m": "A1"
      },
      {
       "f": "[[nl -8 7 | (-oo,-4) U (3,oo)]]",
       "c": ""
      },
      {
       "k": "At $3$ and at $-4$ the bars equal exactly $7$, so these are the correct boundaries."
      }
     ],
     "ans": "$x < -4$ or $x > 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Explain why $|x + 2| + 6 > 1$ is true for every value of $x$.",
     "sol": [
      {
       "p": "Get the bars alone, then think about which values an absolute value can take."
      },
      {
       "w": "$|x + 2| > -5$",
       "r": "Subtract $6$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $6$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "An absolute value is $0$ or more, so it is always greater than $-5$.",
       "r": "Compare the smallest possible value, $0$, with $-5$.",
       "m": "R1",
       "rules": [
        [
         "Absolute value is never negative",
         "$|A| \\ge 0$",
         "$A = x + 2$"
        ]
       ],
       "y": "It is a distance from $0$, and a distance cannot be less than $0$."
      },
      {
       "k": "At $x = -2$ the left side is as small as it can be, $6$, and $6 > 1$."
      }
     ],
     "ans": "$|x + 2|$ is at least $0$, so it is always greater than $-5$."
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-f12",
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
    2,
    4,
    6
   ],
   "calc": true
  },
  {
   "id": "r1-b-s-f13",
   "type": "frq",
   "level": "Multistage",
   "title": "A drone",
   "stem": "A drone may fly only at heights from $45$ m to $75$ m.",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the allowed heights, $h$ meters, as an absolute value inequality.",
     "sol": [
      {
       "p": "An absolute value measures distance from a center, so first find the middle of the allowed heights."
      },
      {
       "w": "Middle: $\\dfrac{45 + 75}{2} = 60$",
       "r": "Find the height halfway between the limits.",
       "m": "M1",
       "rules": [
        [
         "Midpoint on a number line",
         "$\\text{midpoint} = \\dfrac{p + q}{2}$",
         "$p = 45$, $q = 75$"
        ]
       ],
       "y": "The point halfway between two numbers is their average."
      },
      {
       "w": "$|h - 60| \\le 15$",
       "r": "Allow heights that are at most $75 - 60 = 15$ m from the middle.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$c = 60$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "$|45 - 60| = 15$ and $|75 - 60| = 15$, so both limits are just allowed."
      }
     ],
     "ans": "$|h - 60| \\le 15$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the heights that are **not** allowed as a compound inequality. The drone is never below the ground.",
     "sol": [
      {
       "p": "The forbidden heights are everything outside the band from $45$ to $75$, so there are two pieces."
      },
      {
       "w": "$h < 45$ or $h > 75$",
       "r": "Take the heights below the band or above it.",
       "m": "M1",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "OR keeps both pieces"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "w": "$0 \\le h < 45$ or $h > 75$",
       "r": "Start at $0$, because a height cannot be negative here.",
       "m": "A1"
      },
      {
       "f": "[[nl 0 100 15 | [0,45) U (75,oo)]]",
       "c": ""
      },
      {
       "k": "The limits $45$ and $75$ are allowed, so they are left out here."
      }
     ],
     "ans": "$0 \\le h < 45$ or $h > 75$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The drone is at a height of $72$ m and starts to go down by $1.8$ m each second. For how many seconds, $t$, is its height still allowed?",
     "sol": [
      {
       "p": "The drone is moving down, so only the lower limit can stop it. Write its height after $t$ seconds."
      },
      {
       "w": "$72 - 1.8t \\ge 45$",
       "r": "Keep the height at $45$ m or more.",
       "m": "M1"
      },
      {
       "w": "$-1.8t \\ge -27$",
       "r": "Subtract $72$ from both sides.",
       "m": "A1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $72$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$t \\le 15$",
       "r": "Divide by $-1.8$ and reverse the symbol.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "divide by $c = -1.8$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "k": "In $15$ s it goes down $1.8 \\times 15 = 27$ m, and $72 - 27 = 45$."
      }
     ],
     "ans": "For up to $15$ seconds"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "While it goes down, the drone crosses a field that is $160$ m wide at a speed of $36$ km/h. Is its height still allowed when it reaches the other side?",
     "sol": [
      {
       "p": "Compare the time to cross with the time from part (c). The times must be in the same unit, so change the speed first."
      },
      {
       "w": "$\\dfrac{36 \\text{ km}}{1 \\text{ h}} \\times \\dfrac{1000 \\text{ m}}{1 \\text{ km}} \\times \\dfrac{1 \\text{ h}}{3600 \\text{ s}} = 10$ m/s",
       "r": "Change the speed to meters per second.",
       "m": "M1",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$1000$ m over $1$ km, and $1$ h over $3600$ s"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "w": "$\\dfrac{160}{10} = 16$ s",
       "r": "Divide the distance by the speed to get the time.",
       "m": "A1",
       "rules": [
        [
         "Speed",
         "$\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}$",
         "distance $160$ m, speed $10$ m/s"
        ]
       ],
       "y": "Speed is the distance covered in one unit of time."
      },
      {
       "w": "$16 > 15$, so the height is no longer allowed",
       "r": "Compare with the longest time allowed.",
       "m": "R1"
      },
      {
       "k": "After $16$ s the height is $72 - 1.8(16) = 43.2$ m, which is below $45$ m."
      }
     ],
     "ans": "No, it is too low"
    }
   ],
   "marks": 10,
   "pages": [
    5,
    8,
    9,
    11
   ],
   "calc": true
  }
 ]
};
