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
       "ok": false
      },
      {
       "t": "$2n - 5$",
       "fb": "Start with twice the number, then take $5$ away from it.",
       "ok": true
      },
      {
       "t": "$2(n - 5)$",
       "fb": "This is twice the result of taking $5$ from the number.",
       "ok": false
      },
      {
       "t": "$5 - 2n$",
       "fb": "\"Less than\" reverses the order. The $5$ is taken away from $2n$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Twice a number: $2n$",
       "r": "Translate the part after \"than\" first."
      },
      {
       "w": "Five less than that: $2n - 5$",
       "r": "\"Five less than\" something means take $5$ away from it."
      },
      {
       "w": "$n = 10$: $\\; 2(10) - 5 = 15$",
       "r": "Check with a number. Twice $10$ is $20$, and five less than $20$ is $15$."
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
       "ok": false
      },
      {
       "t": "Add $3$ to both sides",
       "fb": "This gives $\\dfrac{x}{4} + 6 = 13$, which does not remove the $3$.",
       "ok": false
      },
      {
       "t": "Multiply only $\\dfrac{x}{4}$ by $4$",
       "fb": "You must multiply every term on both sides, including the $3$ and the $10$.",
       "ok": false
      },
      {
       "t": "Subtract $3$ from both sides",
       "fb": "Undo the addition first, then undo the division.",
       "ok": true
      }
     ],
     "sol": [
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
       "r": "Multiply both sides by $4$."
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
       "ok": false
      },
      {
       "t": "They should have added $5$ to both sides",
       "fb": "The $5$ is positive, so subtract it.",
       "ok": false
      },
      {
       "t": "They should have divided by $5$",
       "fb": "The coefficient of $x$ is $-2$.",
       "ok": false
      },
      {
       "t": "The minus sign in front of $2x$ was lost",
       "fb": "Subtracting $5$ leaves $-2x = 12$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$5 - 2x - 5 = 17 - 5$",
       "r": "Subtract $5$ from both sides."
      },
      {
       "w": "$-2x = 12$",
       "r": "The term keeps its minus sign."
      },
      {
       "w": "$x = \\dfrac{12}{-2} = -6$",
       "r": "Divide both sides by $-2$."
      },
      {
       "w": "$5 - 2(-6) = 5 + 12 = 17$",
       "r": "Check in the original equation."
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
         "w": "$k = 12 \\times \\dfrac{5}{3} = 20$",
         "r": "Multiply both sides by the reciprocal, $\\tfrac53$.",
         "m": "A1"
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
         "w": "$6m + 13 - 13 = -11 - 13$, so $6m = -24$",
         "r": "Subtract $13$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$m = \\dfrac{-24}{6} = -4$",
         "r": "Divide both sides by $6$.",
         "m": "A1"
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
         "w": "$9 - 21 = 21 - 4r - 21$, so $-12 = -4r$",
         "r": "Subtract $21$ from both sides. The $4r$ keeps its minus sign.",
         "m": "M1"
        },
        {
         "w": "$r = \\dfrac{-12}{-4} = 3$",
         "r": "Divide both sides by $-4$.",
         "m": "A1"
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
         "w": "$\\tfrac12(n + 3) + 7 = 15$",
         "r": "Set the expression equal to $15$.",
         "m": "M1"
        },
        {
         "w": "$\\tfrac12(n + 3) = 8$, so $n + 3 = 16$",
         "r": "Subtract $7$ from both sides, then multiply both sides by $2$.",
         "m": "A1"
        },
        {
         "w": "$n = 13$",
         "r": "Subtract $3$ from both sides.",
         "m": "A1"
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
         "w": "$a(-3) - 8 = 10$",
         "r": "A solution makes the equation true, so put $x = -3$ into it.",
         "m": "M1"
        },
        {
         "w": "$-3a = 18$, so $a = -6$",
         "r": "Add $8$ to both sides, then divide by $-3$.",
         "m": "A1"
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
         "w": "$\\tfrac14 a - 8 = 10$, so $\\tfrac14 a = 18$",
         "r": "Substitute $x = \\tfrac14$, then add $8$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$a = 18 \\times 4 = 72$",
         "r": "Multiply both sides by $4$.",
         "m": "A1"
        },
        {
         "w": "$a = 0$ gives $0x = 18$, which is never true",
         "r": "If $a = 0$ the $x$ disappears and the statement left is $-8 = 10$, so no value of $x$ works.",
         "m": "R1"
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
       "ok": false
      },
      {
       "t": "Write $7 - 3x - 6 = 1$",
       "fb": "$-3 \\times (-2)$ is $+6$, not $-6$.",
       "ok": false
      },
      {
       "t": "Write $4(x - 2) = 1$",
       "fb": "The $3$ is attached to the bracket by multiplication, so $7 - 3$ cannot be done first.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$7 - 3x + 6 = 1$",
       "r": "Multiply each term in the bracket by $-3$."
      },
      {
       "w": "$13 - 3x = 1$",
       "r": "Combine $7 + 6$."
      },
      {
       "w": "$-3x = -12$, so $x = 4$",
       "r": "Subtract $13$ from both sides, then divide by $-3$."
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
       "ok": false
      },
      {
       "t": "There is no solution",
       "fb": "That happens when the statement left is false, such as $6 = 2$.",
       "ok": false
      },
      {
       "t": "Every real number is a solution",
       "fb": "The statement is true whatever $x$ is.",
       "ok": true
      },
      {
       "t": "The solution is $x = 0$",
       "fb": "$0$ works, but so does every other number.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$6 = 6$ is always true",
       "r": "The variable has disappeared, so the truth of the statement does not depend on $x$."
      },
      {
       "w": "All real numbers",
       "r": "Both sides of the original equation are equal for every $x$."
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
       "ok": false
      },
      {
       "t": "$4x + 1 = 9$",
       "fb": "This gives $x = 2$.",
       "ok": false
      },
      {
       "t": "$4x + 1 = 4x + 9$",
       "fb": "Subtracting $4x$ leaves $1 = 9$, which is false.",
       "ok": true
      },
      {
       "t": "$2(2x + 1) = 4x + 2$",
       "fb": "Both sides are the same, so every number is a solution.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$4x + 1 - 4x = 4x + 9 - 4x$",
       "r": "Subtract $4x$ from both sides."
      },
      {
       "w": "$1 = 9$ is false",
       "r": "No value of $x$ can make this true, so there is no solution."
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
         "h": "Method 1: Expand"
        },
        {
         "w": "$5y + 10 = 35$",
         "r": "Multiply both terms in the bracket by $5$.",
         "m": "M1"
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
         "m": "M1"
        },
        {
         "w": "$y = 5$",
         "r": "Subtract $2$ from both sides.",
         "m": "A1"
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
         "w": "$4x - 4 = 16$",
         "r": "Subtract $5x$ from both sides, so that $x$ is on one side only.",
         "m": "M1"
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
         "w": "$6x - 15 = 4x + 4 + 1$",
         "r": "Expand both brackets.",
         "m": "M1"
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
         "w": "$6x + 8 - x = 5x - 5$",
         "r": "Expand both brackets.",
         "m": "M1"
        },
        {
         "w": "$5x + 8 = 5x - 5$, so $8 = -5$",
         "r": "Combine $6x - x$, then subtract $5x$ from both sides.",
         "m": "A1"
        },
        {
         "w": "No solution",
         "r": "$8 = -5$ is false for every $x$.",
         "m": "R1"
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
         "w": "$8 - 6 + 8x = 8x + 2$",
         "r": "Expand. Remember that $-2 \\times (-4x) = +8x$.",
         "m": "M1"
        },
        {
         "w": "$2 + 8x = 8x + 2$, so $2 = 2$",
         "r": "Combine $8 - 6$, then subtract $8x$ from both sides.",
         "m": "A1"
        },
        {
         "w": "All real numbers",
         "r": "$2 = 2$ is true for every $x$.",
         "m": "R1"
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
         "w": "$3x + 3a = bx + 12$",
         "r": "Expand the bracket.",
         "m": "M1"
        },
        {
         "w": "$b = 3$",
         "r": "Both sides must be the same expression, so the $x$-terms must match.",
         "m": "A1"
        },
        {
         "w": "$3a = 12$, so $a = 4$",
         "r": "The constant terms must match too.",
         "m": "A1"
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
         "w": "$b = 3$",
         "r": "The $x$-terms must cancel, which leaves $3a = 12$.",
         "m": "M1"
        },
        {
         "w": "$a \\ne 4$",
         "r": "This makes $3a = 12$ false, so there is no solution.",
         "m": "A1"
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
         "w": "$3x - 3 = 8x + 12$",
         "r": "Substitute both values and expand.",
         "m": "M1"
        },
        {
         "w": "$-15 = 5x$, so $x = -3$",
         "r": "Subtract $3x$ and $12$ from both sides, then divide by $5$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$13$",
       "fb": "Do not add the denominators. Look for a common multiple.",
       "ok": false
      },
      {
       "t": "$4$",
       "fb": "Neither $6$ nor $3$ divides into $4$.",
       "ok": false
      },
      {
       "t": "$12$",
       "fb": "It is the smallest number that $6$, $4$ and $3$ all divide into.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Multiples of $6$: $6$, $12$, $18, \\ldots$",
       "r": "List multiples of the largest denominator."
      },
      {
       "w": "$12 \\div 6 = 2$, $\\; 12 \\div 4 = 3$, $\\; 12 \\div 3 = 4$",
       "r": "$12$ is the first one that all three denominators divide into."
      },
      {
       "w": "$2x + 9 = 20$",
       "r": "Multiplying every term by $12$ leaves no fractions."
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
       "ok": false
      },
      {
       "t": "$15 \\times \\dfrac{x}{5}$ should be $5x$",
       "fb": "$15 \\div 5 = 3$, so $3x$ is right.",
       "ok": false
      },
      {
       "t": "The $2$ was not multiplied by $15$",
       "fb": "Every term must be multiplied, so it becomes $30$.",
       "ok": true
      },
      {
       "t": "They should have multiplied by $8$",
       "fb": "$15$ is the correct LCD of $5$ and $3$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$15\\left(\\dfrac{x}{5}\\right) + 15(2) = 15\\left(\\dfrac{x}{3}\\right)$",
       "r": "Multiply **every** term by the LCD."
      },
      {
       "w": "$3x + 30 = 5x$",
       "r": "Whole numbers are multiplied too."
      },
      {
       "w": "$30 = 2x$, so $x = 15$",
       "r": "Subtract $3x$ from both sides, then divide by $2$."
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
       "ok": false
      },
      {
       "t": "$4(x + 1) - 2(x - 3) = 5$",
       "fb": "This multiplies the left side by $8$, so the right side would have to be $40$.",
       "ok": false
      },
      {
       "t": "$2(x + 1) - (x - 3) = 5$",
       "fb": "The right side must be multiplied by $4$ as well.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$4\\left(\\dfrac{x + 1}{2}\\right) - 4\\left(\\dfrac{x - 3}{4}\\right) = 4(5)$",
       "r": "The LCD of $2$ and $4$ is $4$."
      },
      {
       "w": "$2(x + 1) - (x - 3) = 20$",
       "r": "Cancel. Keep each numerator in a bracket."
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
         "w": "$6\\left(\\dfrac{x}{2}\\right) + 6\\left(\\dfrac{x}{3}\\right) = 6(10)$",
         "r": "Multiply every term by the LCD, $6$.",
         "m": "M1"
        },
        {
         "w": "$3x + 2x = 60$, so $5x = 60$ and $x = 12$",
         "r": "Combine like terms, then divide by $5$.",
         "m": "A1"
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
         "w": "$8\\left(\\dfrac{3}{4}x\\right) - 8\\left(\\dfrac{1}{2}\\right) = 8\\left(\\dfrac{5}{8}x\\right)$",
         "r": "Multiply every term by the LCD of $4$, $2$ and $8$, which is $8$.",
         "m": "M1"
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
         "h": "Method 1: Multiply by the LCD"
        },
        {
         "w": "$12\\left(\\dfrac{2x - 1}{3}\\right) = 12\\left(\\dfrac{x + 7}{4}\\right)$",
         "r": "The LCD of $3$ and $4$ is $12$.",
         "m": "M1"
        },
        {
         "w": "$4(2x - 1) = 3(x + 7)$, so $8x - 4 = 3x + 21$",
         "r": "Cancel, then expand both brackets.",
         "m": "A1"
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
         "r": "One fraction equals one fraction, so multiply each numerator by the other denominator.",
         "m": "M1"
        },
        {
         "w": "$8x - 4 = 3x + 21$",
         "r": "Expand both brackets.",
         "m": "A1"
        },
        {
         "w": "$5x = 25$, so $x = 5$",
         "r": "Collect the $x$-terms on the left and the numbers on the right.",
         "m": "A1"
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
         "w": "$10\\left(\\dfrac{x + 5}{2}\\right) - 10\\left(\\dfrac{x - 1}{5}\\right) = 10(4)$",
         "r": "Multiply every term by the LCD, $10$.",
         "m": "M1"
        },
        {
         "w": "$5(x + 5) - 2(x - 1) = 40$",
         "r": "Cancel. Keep both numerators in brackets.",
         "m": "A1"
        },
        {
         "w": "$5x + 25 - 2x + 2 = 40$",
         "r": "Expand. $-2 \\times (-1) = +2$.",
         "m": "M1"
        },
        {
         "w": "$3x = 13$, so $x = \\dfrac{13}{3}$",
         "r": "Combine to $3x + 27 = 40$, subtract $27$, then divide by $3$.",
         "m": "A1"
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
         "w": "$\\tfrac23 C$ liters at the start and $\\tfrac14 C$ liters at the end",
         "r": "Write both amounts in terms of the capacity.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{2}{3}C - 45 = \\dfrac{1}{4}C$",
         "r": "The start amount, less $45$, equals the end amount.",
         "m": "A1"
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
         "w": "$12\\left(\\dfrac{2}{3}C\\right) - 12(45) = 12\\left(\\dfrac{1}{4}C\\right)$",
         "r": "Multiply every term by the LCD, $12$.",
         "m": "M1"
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
         "h": "Method 1: Subtract"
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
         "r": "Three quarters of the tank is empty.",
         "m": "M1"
        },
        {
         "w": "$\\tfrac34(108) = 81$ liters",
         "r": "Find that fraction of the capacity.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$w = \\dfrac{P - 2l}{2}$",
       "fb": "Subtract $2l$, then divide everything by $2$.",
       "ok": true
      },
      {
       "t": "$w = \\dfrac{P}{2} - 2l$",
       "fb": "The $2l$ must be divided by $2$ as well.",
       "ok": false
      },
      {
       "t": "$w = \\dfrac{P + 2l}{2}$",
       "fb": "The $2l$ is added on the right, so subtract it.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$P - 2l = 2w$",
       "r": "Subtract $2l$ from both sides."
      },
      {
       "w": "$\\dfrac{P - 2l}{2} = w$",
       "r": "Divide the whole left side by $2$."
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
       "ok": false
      },
      {
       "t": "Multiply both sides by $2$",
       "fb": "This clears the fraction and gives $2A = bh$.",
       "ok": true
      },
      {
       "t": "Subtract $b$ from both sides",
       "fb": "$b$ multiplies $h$, so divide by it later.",
       "ok": false
      },
      {
       "t": "Divide both sides by $2$",
       "fb": "This gives $\\tfrac14 bh$ on the right, which is worse.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2A = bh$",
       "r": "Multiply both sides by $2$ to clear the fraction."
      },
      {
       "w": "$\\dfrac{2A}{b} = h$",
       "r": "Divide both sides by $b$."
      },
      {
       "w": "$h = \\dfrac{2A}{b}$",
       "r": "Write the new subject on the left."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "Try $m = 2$, $b = 4$, $y = 10$: then $x = 3$, but this formula gives $1$.",
       "ok": false
      },
      {
       "t": "They should have subtracted $m$",
       "fb": "$m$ multiplies $x$, so dividing is right.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$y - b = mx$",
       "r": "Subtract $b$ from both sides."
      },
      {
       "w": "$x = \\dfrac{y - b}{m}$",
       "r": "Divide the **whole** left side by $m$."
      },
      {
       "w": "$\\dfrac{10 - 4}{2} = 3$ and $2(3) + 4 = 10$",
       "r": "Test with $m = 2$, $b = 4$ and $y = 10$."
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
         "w": "$r = \\dfrac{d}{t}$",
         "r": "Divide both sides by $t$, because $t$ multiplies $r$.",
         "m": "A1"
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
         "w": "$y = 9 - 4x$",
         "r": "Subtract $4x$ from both sides.",
         "m": "A1"
        },
        {
         "w": "$4x = 9 - y$, so $x = \\dfrac{9 - y}{4}$",
         "r": "Go back to the original equation. Subtract $y$, then divide by $4$.",
         "m": "A1"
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
         "w": "$v - u = at$",
         "r": "Subtract $u$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$a = \\dfrac{v - u}{t}$",
         "r": "Divide both sides by $t$.",
         "m": "A1"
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
         "w": "$9C = 5(F - 32)$",
         "r": "Multiply both sides by $9$.",
         "m": "M1"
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
         "w": "$F = \\dfrac{9}{5}(35) + 32$",
         "r": "Substitute $C = 35$ into the new formula.",
         "m": "M1"
        },
        {
         "w": "$F = 63 + 32 = 95$, so $95^\\circ$F",
         "r": "Multiply before you add.",
         "m": "A1"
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
         "w": "$x = \\dfrac{9}{5}x + 32$",
         "r": "Put the same letter in for both $F$ and $C$.",
         "m": "M1"
        },
        {
         "w": "$-\\dfrac{4}{5}x = 32$, so $x = -40$",
         "r": "Subtract $\\tfrac95 x$ from both sides, then multiply by $-\\tfrac54$.",
         "m": "A1"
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
         "w": "$S - 2x^2 = 4xh$",
         "r": "Subtract $2x^2$ from both sides, because it does not contain $h$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{S - 2x^2}{4x} = h$",
         "r": "Divide both sides by $4x$.",
         "m": "M1"
        },
        {
         "w": "$h = \\dfrac{S - 2x^2}{4x}$",
         "r": "Write $h$ on the left.",
         "m": "A1"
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
         "w": "$T = p(1 + r)$",
         "r": "$p$ is in both terms, so take it out as a common factor.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{T}{1 + r} = p$",
         "r": "Divide both sides by the whole bracket.",
         "m": "M1"
        },
        {
         "w": "$p = \\dfrac{T}{1 + r}$",
         "r": "Write $p$ on the left.",
         "m": "A1"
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
         "w": "$p = \\dfrac{856}{1 + 0.07} = \\dfrac{856}{1.07}$",
         "r": "Write $7\\%$ as $0.07$ and substitute.",
         "m": "M1"
        },
        {
         "w": "$p = 800$ baht",
         "r": "Divide $856$ by $1.07$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "The hours always cancel",
       "fb": "Units cancel only if hours are in the other fraction, and that is not the reason.",
       "ok": false
      },
      {
       "t": "It changes the size, but only a little",
       "fb": "$60$ minutes and $1$ hour are exactly the same time.",
       "ok": false
      },
      {
       "t": "The top and bottom are equal, so the fraction equals $1$",
       "fb": "Multiplying by $1$ changes the units but not the amount.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$60 \\text{ min} = 1 \\text{ h}$",
       "r": "The top and the bottom are the same length of time."
      },
      {
       "w": "$\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$",
       "r": "A quantity divided by an equal quantity is $1$."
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
       "ok": false
      },
      {
       "t": "$5 \\text{ km} \\times \\dfrac{1.61 \\text{ mi}}{1 \\text{ km}}$",
       "fb": "This says that $1$ km is $1.61$ miles, which is backward.",
       "ok": false
      },
      {
       "t": "$5 \\text{ km} + 1.61 \\text{ mi}$",
       "fb": "Conversions multiply. They do not add.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Put km on the bottom",
       "r": "The unit you want to remove must be on the bottom so that it cancels."
      },
      {
       "w": "$5 \\times \\dfrac{1}{1.61} = 3.11$ $(3.1055\\ldots)$ miles",
       "r": "Divide by $1.61$. A mile is longer than a kilometer, so the number should get smaller."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "This gives $x = 0.25$ baht for $7$ notebooks, which makes no sense.",
       "ok": false
      },
      {
       "t": "The notebooks and baht are in different positions on the two sides",
       "fb": "Both fractions must be in the same order.",
       "ok": true
      },
      {
       "t": "$3$ and $84$ have a common factor",
       "fb": "Simplifying is allowed, but it is not the problem.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{3 \\text{ notebooks}}{84 \\text{ baht}} = \\dfrac{7 \\text{ notebooks}}{x \\text{ baht}}$",
       "r": "Keep notebooks on top and baht on the bottom on both sides."
      },
      {
       "w": "$3x = 84 \\times 7 = 588$",
       "r": "Cross multiply."
      },
      {
       "w": "$x = 196$ baht",
       "r": "Divide both sides by $3$."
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
         "h": "Method 1: Cross multiply"
        },
        {
         "w": "$6x = 15 \\times 8 = 120$",
         "r": "Multiply each numerator by the other denominator.",
         "m": "M1"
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
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{120}{6} = 20$",
         "r": "Work out the product, then divide.",
         "m": "A1"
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
         "w": "$5(x - 4) = 3(x + 2)$",
         "r": "Cross multiply. Put brackets around each denominator.",
         "m": "M1"
        },
        {
         "w": "$5x - 20 = 3x + 6$",
         "r": "Expand both brackets.",
         "m": "A1"
        },
        {
         "w": "$2x = 26$, so $x = 13$",
         "r": "Subtract $3x$ and add $20$, then divide by $2$.",
         "m": "A1"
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
         "w": "$12 \\text{ oz} \\times \\dfrac{28.35 \\text{ g}}{1 \\text{ oz}}$",
         "r": "Put ounces on the bottom so that they cancel.",
         "m": "M1"
        },
        {
         "w": "$= 340.2$ g",
         "r": "Multiply $12 \\times 28.35$.",
         "m": "A1"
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
         "w": "$18 \\text{ ft} \\times \\dfrac{12 \\text{ in}}{1 \\text{ ft}} \\times \\dfrac{2.54 \\text{ cm}}{1 \\text{ in}} \\times \\dfrac{1 \\text{ m}}{100 \\text{ cm}}$",
         "r": "Make a chain: feet to inches, inches to centimeters, centimeters to meters.",
         "m": "M2"
        },
        {
         "w": "$= \\dfrac{18 \\times 12 \\times 2.54}{100} = 5.49$ $(5.4864)$ m",
         "r": "All the units cancel except meters.",
         "m": "A1"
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
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Change this speed to meters per second.",
       "sol": [
        {
         "w": "$\\dfrac{72 \\text{ km}}{1 \\text{ h}} \\times \\dfrac{1000 \\text{ m}}{1 \\text{ km}} \\times \\dfrac{1 \\text{ h}}{3600 \\text{ s}}$",
         "r": "Change the length and the time. Hours must be on top in the last fraction so that they cancel.",
         "m": "M2"
        },
        {
         "w": "$= \\dfrac{72 \\times 1000}{3600} = 20$ m/s",
         "r": "Multiply across the top, then divide by $3600$.",
         "m": "A1"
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
         "w": "$t = \\dfrac{d}{v} = \\dfrac{850}{20}$",
         "r": "Time is distance divided by speed. Both must use meters and seconds.",
         "m": "M1"
        },
        {
         "w": "$t = 42.5$ s",
         "r": "Divide $850$ by $20$.",
         "m": "A1"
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
         "w": "$\\dfrac{2 \\text{ cm}}{5 \\text{ km}} = \\dfrac{6.4 \\text{ cm}}{x \\text{ km}}$",
         "r": "Set up a proportion with the units in the same order.",
         "m": "M1"
        },
        {
         "w": "$2x = 32$, so $x = 16$ km",
         "r": "Cross multiply, then divide by $2$.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{16 \\text{ km}}{72 \\text{ km/h}} \\times 60 = 13.3$ $(13.333\\ldots)$ minutes",
         "r": "Divide by the speed to get hours, then multiply by $60$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$n + (n + 1) + (n + 3) = 111$",
       "fb": "$n + 1$ is even when $n$ is odd.",
       "ok": false
      },
      {
       "t": "$3n = 111$",
       "fb": "The three numbers are not equal.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$n$, $n + 2$ and $n + 4$",
       "r": "The next odd number is always $2$ more."
      },
      {
       "w": "$n + (n + 2) + (n + 4) = 111$",
       "r": "Add them and set the total equal to $111$."
      },
      {
       "w": "$3n + 6 = 111$, so $n = 35$",
       "r": "The numbers are $35$, $37$ and $39$."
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
       "ok": false
      },
      {
       "t": "$x + (12 - x) = 50$",
       "fb": "This says Ben has $12 - x$, which is negative when $x$ is large.",
       "ok": false
      },
      {
       "t": "$x + (x - 12) = 50$",
       "fb": "Ann has $x$ and Ben has $x - 12$.",
       "ok": true
      },
      {
       "t": "$x - 12 = 50$",
       "fb": "This gives only Ben's stickers.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Ann: $x$. Ben: $x - 12$",
       "r": "\"Fewer than Ann\" means start with Ann's number and subtract."
      },
      {
       "w": "$x + (x - 12) = 50$",
       "r": "\"Together\" means add."
      },
      {
       "w": "$2x = 62$, so $x = 31$",
       "r": "Ann has $31$ and Ben has $19$. Check: $31 + 19 = 50$."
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
       "ok": false
      },
      {
       "t": "$4.3$ buses",
       "fb": "The number of buses must be whole.",
       "ok": false
      },
      {
       "t": "$5$ buses",
       "fb": "$4$ buses are not enough, so one more is needed.",
       "ok": true
      },
      {
       "t": "$4$ buses",
       "fb": "Some students would have no seat.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$4 < 4.3$",
       "r": "Four buses do not have enough seats."
      },
      {
       "w": "$5$ buses",
       "r": "Round **up**, because every student needs a seat."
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
         "w": "$2w + 2(w + 5) = 46$",
         "r": "Let $w$ be the width. The length is $w + 5$, and $P = 2w + 2l$.",
         "m": "M1"
        },
        {
         "w": "$4w + 10 = 46$, so $w = 9$",
         "r": "Expand and combine, then subtract $10$ and divide by $4$.",
         "m": "A1"
        },
        {
         "w": "Width $9$ m and length $14$ m",
         "r": "Add $5$ to get the length. Check: $2(9) + 2(14) = 46$.",
         "m": "A1"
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
         "w": "Plan A: $250 + 1.5m$",
         "r": "Add the fixed cost to the cost of $m$ minutes.",
         "m": "A1"
        },
        {
         "w": "Plan B: $400 + 0.9m$",
         "r": "Do the same with the other two numbers.",
         "m": "A1"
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
         "m": "M1"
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
         "m": "M1"
        },
        {
         "w": "$m = 250$",
         "r": "The $x$-coordinate is the number of minutes.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 500 0 1100 | fn 1.5x+250 | fd 0.9x+400 | pt 250,625 nw (250, 625) | xl minutes m | yl cost (baht)]]",
         "c": "Plan A is the solid line and Plan B is the dashed line."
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
         "w": "$A = 250 + 1.5(400) = 850$ and $B = 400 + 0.9(400) = 760$, so Plan B",
         "r": "Work out both costs and compare them.",
         "m": "A1"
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
         "w": "Nina: $2p - 600$",
         "r": "Nina starts with $2p$ and spends $600$.",
         "m": "A1"
        },
        {
         "w": "Ploy: $p + 500$",
         "r": "Ploy adds $500$ to $p$.",
         "m": "A1"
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
         "w": "$2p - 600 = (p + 500) + 300$",
         "r": "Nina's amount is $300$ more than Ploy's.",
         "m": "M1"
        },
        {
         "w": "$p = 1400$",
         "r": "Combine $500 + 300 = 800$, subtract $p$ and add $600$.",
         "m": "A1"
        },
        {
         "w": "Ploy $1400$ baht and Nina $2800$ baht",
         "r": "Double Ploy's amount. Check: $2200$ and $1900$ differ by $300$.",
         "m": "A1"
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
         "w": "$q + \\left(\\dfrac{q}{2} + 100\\right) = 4300$",
         "r": "Let Ploy have $q$ baht. Nina has $\\tfrac{q}{2} + 100$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{3q}{2} = 4200$, so $q = 2800$",
         "r": "Subtract $100$, then multiply by $\\tfrac23$.",
         "m": "A1"
        },
        {
         "w": "Ploy $2800$ baht and Nina $1500$ baht",
         "r": "$\\tfrac{2800}{2} + 100 = 1500$, and $2800 + 1500 = 4300$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$x \\le 7$",
       "fb": "The greatest value allowed is $7$, and $7$ itself is included.",
       "ok": true
      },
      {
       "t": "$x < 7$",
       "fb": "\"At most $7$\" includes $7$.",
       "ok": false
      },
      {
       "t": "$x \\ge 7$",
       "fb": "This means at least $7$.",
       "ok": false
      }
     ],
     "sol": [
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
       "r": "Less than or equal to."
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
       "ok": false
      },
      {
       "t": "$[-4, 2)$",
       "fb": "The closed circle at $-4$ includes it. The open circle at $2$ does not.",
       "ok": true
      },
      {
       "t": "$[-4, 2]$",
       "fb": "The open circle means that $2$ is not included.",
       "ok": false
      },
      {
       "t": "$(2, -4]$",
       "fb": "The smaller number is always written first.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Closed circle at $-4$: use $[$",
       "r": "A square bracket means the end is included."
      },
      {
       "w": "Open circle at $2$: use $)$",
       "r": "A parenthesis means the end is not included."
      },
      {
       "w": "$[-4, 2)$, or $-4 \\le x < 2$",
       "r": "Write the smaller end first."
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
       "ok": false
      },
      {
       "t": "The $3$ should have a parenthesis",
       "fb": "$x = 3$ is allowed, so $[$ is right.",
       "ok": false
      },
      {
       "t": "It should be $(-\\infty, 3]$",
       "fb": "This is $x \\le 3$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl 0 8 1 | [3,oo)]]",
       "c": "The graph goes on forever, so there is no last number to include."
      },
      {
       "w": "$x \\ge 3$ starts at $3$ and includes it: $[3$",
       "r": "A closed end uses a square bracket."
      },
      {
       "w": "$[3, \\infty)$",
       "r": "The values go on without end, so $\\infty$ always has a parenthesis."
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
         "w": "$n < -2$",
         "r": "\"Less than\" does not include $-2$.",
         "m": "A1"
        },
        {
         "w": "$n \\ge 10$",
         "r": "\"No less than $10$\" means $10$ or more.",
         "m": "A1"
        },
        {
         "f": "[[nl -6 1 1 | (-oo,-2)]]",
         "c": ""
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
         "w": "[[nl -5 5 | (-oo,1]]]",
         "r": "Draw a closed circle at $1$, because $1$ is included. Shade to the left.",
         "m": "A1"
        },
        {
         "w": "$(-\\infty, 1]$",
         "r": "There is no lower end, so start at $-\\infty$.",
         "m": "A1"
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
         "w": "$x > -3$",
         "r": "The circle at $-3$ is open, and the shading goes right.",
         "m": "A1"
        },
        {
         "w": "$(-3, \\infty)$",
         "r": "Use a parenthesis at both ends.",
         "m": "A1"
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
         "w": "$m \\le 630$",
         "r": "\"At most\" includes $630$.",
         "m": "M1"
        },
        {
         "w": "$0 \\le m \\le 630$",
         "r": "A mass cannot be negative.",
         "m": "A1"
        },
        {
         "f": "[[nl 0 700 100 | [0,630]]]",
         "c": ""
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
         "w": "$T$ is at least $-5$",
         "r": "The symbol $\\le$ includes $-5$.",
         "m": "A1"
        },
        {
         "w": "$T$ is less than $4$",
         "r": "The symbol $<$ does not include $4$.",
         "m": "A1"
        },
        {
         "f": "[[nl -7 6 1 | [-5,4)]]",
         "c": ""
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
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "List the integers in $(-3, 2]$.",
       "sol": [
        {
         "w": "$-3 < x \\le 2$",
         "r": "Change the interval to an inequality.",
         "m": "M1"
        },
        {
         "w": "$-2, -1, 0, 1, 2$",
         "r": "$-3$ is not included, but $2$ is.",
         "m": "A1"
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
         "w": "[[nl -7 6 | A: [-6,1) | B: (-2,5]]]",
         "r": "Draw both intervals and look for where they overlap.",
         "m": "M1"
        },
        {
         "w": "$-2 < x < 1$",
         "r": "The overlap starts at $-2$ and ends at $1$. Neither end is in both intervals.",
         "m": "A1"
        },
        {
         "w": "$(-2, 1)$",
         "r": "Both ends are open.",
         "m": "A1"
        },
        {
         "f": "[[nl -7 6 1 | [-6,1) | (-2,5] | (-2,1)]]",
         "c": "The top two rows are the given intervals. The bottom row is where they overlap."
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
         "w": "$a > -1$ and $a + 4 < 7$",
         "r": "Both ends must be inside, and $-1$ and $7$ are not allowed.",
         "m": "M1"
        },
        {
         "w": "$-1 < a < 3$",
         "r": "Subtract $4$ from both sides of the second inequality.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "When you multiply or divide both sides by a negative number",
       "fb": "For example, $2 < 5$ but $-2 > -5$.",
       "ok": true
      },
      {
       "t": "Whenever there is a negative number in the inequality",
       "fb": "$2x < -6$ gives $x < -3$ with no change.",
       "ok": false
      },
      {
       "t": "When the variable is on the right side",
       "fb": "The position of the variable does not matter.",
       "ok": false
      }
     ],
     "sol": [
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
       "r": "The order is now reversed, so the symbol must be too."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "Try $x = 0$: $0 > -20$ is true, but $0 < -5$ is false.",
       "ok": false
      },
      {
       "t": "The answer should be $x > 5$",
       "fb": "$-20 \\div 4 = -5$.",
       "ok": false
      },
      {
       "t": "The symbol should not be reversed",
       "fb": "They divided by $4$, which is positive. The sign of $-20$ does not matter.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[nl -8 2 1 | (-5,oo)]]",
       "c": "The solution is x > −5. For example, 4(0) = 0 is greater than −20."
      },
      {
       "w": "$x > \\dfrac{-20}{4}$",
       "r": "Divide both sides by $4$. It is positive, so keep the symbol."
      },
      {
       "w": "$x > -5$",
       "r": "Check with $x = 0$: $4(0) = 0 > -20$ is true."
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
       "ok": false
      },
      {
       "t": "All real numbers",
       "fb": "The statement left is true for every $x$.",
       "ok": true
      },
      {
       "t": "No solution",
       "fb": "This happens when the statement left is false.",
       "ok": false
      },
      {
       "t": "$x > 6$",
       "fb": "The $6$ is not a value of $x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl -5 5 1 | (-oo,oo)]]",
       "c": "Every number on the line is a solution."
      },
      {
       "w": "$3x + 6 > 3x + 1$",
       "r": "Expand the bracket."
      },
      {
       "w": "$6 > 1$",
       "r": "Subtract $3x$ from both sides."
      },
      {
       "w": "All real numbers, or $(-\\infty, \\infty)$",
       "r": "$6 > 1$ is always true, so every $x$ works."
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
         "w": "$5x < 15$",
         "r": "Subtract $3$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$x < 3$",
         "r": "Divide both sides by $5$. It is positive, so keep the symbol.",
         "m": "A1"
        },
        {
         "w": "[[nl -5 5 | (-oo,3)]]",
         "r": "Use an open circle at $3$, because $3$ is not included.",
         "m": "A1"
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
         "w": "$-3x \\le 6$",
         "r": "Subtract $10$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$x \\ge -2$",
         "r": "Divide both sides by $-3$ and **reverse** the symbol.",
         "m": "A1"
        },
        {
         "w": "[[nl -5 5 | [-2,oo)]]",
         "r": "Use a closed circle at $-2$.",
         "m": "A1"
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
         "w": "$3x - 12 + 5 \\ge 5x + 5$",
         "r": "Expand both brackets.",
         "m": "M1"
        },
        {
         "w": "$3x - 7 \\ge 5x + 5$, so $-2x \\ge 12$",
         "r": "Combine like terms, then subtract $5x$ and add $7$.",
         "m": "M1"
        },
        {
         "w": "$x \\le -6$",
         "r": "Divide by $-2$ and reverse the symbol.",
         "m": "A1"
        },
        {
         "w": "$(-\\infty, -6]$",
         "r": "Write the interval with the smaller end first.",
         "m": "A1"
        },
        {
         "f": "[[nl -10 -2 1 | (-oo,-6]]]",
         "c": ""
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
         "w": "$5x - 10 < 2x + 20$",
         "r": "Multiply every term by the LCD, $10$. It is positive, so keep the symbol.",
         "m": "M1"
        },
        {
         "w": "$3x < 30$",
         "r": "Subtract $2x$ and add $10$.",
         "m": "M1"
        },
        {
         "w": "$x < 10$",
         "r": "Divide both sides by $3$.",
         "m": "A1"
        },
        {
         "f": "[[nl 4 13 1 | (-oo,10)]]",
         "c": ""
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
         "w": "Mean $= \\dfrac{78 + 85 + 80 + s}{4}$",
         "r": "Add the four scores and divide by $4$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{243 + s}{4} \\ge 83$",
         "r": "\"At least\" means $\\ge$.",
         "m": "A1"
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
         "w": "$243 + s \\ge 332$, so $s \\ge 89$",
         "r": "Multiply both sides by $4$, then subtract $243$.",
         "m": "M1"
        },
        {
         "w": "$89 \\le s \\le 100$",
         "r": "The test is out of $100$, so $s$ cannot be more.",
         "m": "A1"
        },
        {
         "f": "[[nl 80 102 2 | [89,100]]]",
         "c": "The top score is 100."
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
         "w": "$\\dfrac{243 + s}{4} \\ge 86$, so $s \\ge 344 - 243 = 101$",
         "r": "Solve the inequality with $86$ in place of $83$.",
         "m": "M1"
        },
        {
         "w": "$101 > 100$, so this is not possible",
         "r": "The highest score is $100$.",
         "m": "R1"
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
       "ok": false
      },
      {
       "t": "All real numbers",
       "fb": "This would be the answer for OR.",
       "ok": false
      },
      {
       "t": "No values",
       "fb": "$x = 0$ makes both statements true.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl -5 7 | A: (-1,oo) | B: (-oo,4]]]",
       "c": "Graph each inequality."
      },
      {
       "w": "$-1 < x \\le 4$",
       "r": "Keep the part where both graphs are shaded."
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
       "ok": false
      },
      {
       "t": "No solution",
       "fb": "No number is less than $2$ and more than $6$ at the same time.",
       "ok": true
      },
      {
       "t": "$x < 2$ or $x > 6$",
       "fb": "This would be right for OR.",
       "ok": false
      },
      {
       "t": "$2 < x < 6$",
       "fb": "These numbers are more than $2$ and less than $6$, which is the opposite.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl -1 9 | A: (-oo,2) | B: (6,oo)]]",
       "c": "Graph both inequalities."
      },
      {
       "w": "No solution",
       "r": "AND needs an overlap, and the two graphs do not meet."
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
       "ok": false
      },
      {
       "t": "Divide the first part by $2$",
       "fb": "Every part must be divided, and the $1$ should go first.",
       "ok": false
      },
      {
       "t": "Subtract $1$ from the middle only",
       "fb": "You must do the same to every part.",
       "ok": false
      },
      {
       "t": "Subtract $1$ from all three parts",
       "fb": "This keeps the order and leaves $2x$ alone in the middle.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$-7 - 1 < 2x + 1 - 1 < 9 - 1$",
       "r": "Do the same thing to all three parts."
      },
      {
       "w": "$-8 < 2x < 8$",
       "r": "Work out each part."
      },
      {
       "w": "$-4 < x < 4$",
       "r": "Divide all three parts by $2$."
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
         "w": "$4 \\le 4x < 16$",
         "r": "Add $3$ to all three parts.",
         "m": "M1"
        },
        {
         "w": "$1 \\le x < 4$",
         "r": "Divide all three parts by $4$.",
         "m": "A1"
        },
        {
         "w": "[[nl -3 7 | [1,4)]]",
         "r": "Closed circle at $1$, open circle at $4$, shaded between.",
         "m": "A1"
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
         "w": "$x < -3$",
         "r": "Subtract $5$ from both sides of the first inequality.",
         "m": "A1"
        },
        {
         "w": "$x > 3$",
         "r": "Divide both sides of the second inequality by $2$.",
         "m": "A1"
        },
        {
         "w": "[[nl -6 6 | (-oo,-3) U (3,oo)]]",
         "r": "OR keeps both parts.",
         "m": "A1"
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
         "w": "$-8 \\le -2x \\le 8$",
         "r": "Subtract $3$ from all three parts.",
         "m": "M1"
        },
        {
         "w": "$4 \\ge x \\ge -4$",
         "r": "Divide all three parts by $-2$ and reverse **both** symbols.",
         "m": "A1"
        },
        {
         "w": "$-4 \\le x \\le 4$, so $[-4, 4]$",
         "r": "Write it again with the smaller number first.",
         "m": "A1"
        },
        {
         "f": "[[nl -6 6 1 | [-4,4]]]",
         "c": ""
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
         "w": "$-3x > 12$, so $x < -4$",
         "r": "Subtract $7$, then divide by $-3$ and reverse the symbol.",
         "m": "M1A1"
        },
        {
         "w": "$-3x \\le -6$, so $x \\ge 2$",
         "r": "Do the same with the second inequality.",
         "m": "A1"
        },
        {
         "w": "[[nl -7 5 | (-oo,-4) U [2,oo)]]",
         "r": "Open circle at $-4$, closed circle at $2$.",
         "m": "A1"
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
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $2x + 1 > 9$ and $5 - x > 3$.",
       "sol": [
        {
         "w": "$2x > 8$, so $x > 4$",
         "r": "Subtract $1$, then divide by $2$.",
         "m": "A1"
        },
        {
         "w": "$-x > -2$, so $x < 2$",
         "r": "Subtract $5$, then multiply by $-1$ and reverse the symbol.",
         "m": "A1"
        },
        {
         "w": "No solution",
         "r": "No number is more than $4$ and less than $2$.",
         "m": "R1"
        },
        {
         "f": "[[nl -1 7 1 | (4,oo) | (-oo,2)]]",
         "c": "The two graphs do not overlap."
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
         "w": "$x + 4 < 3x$ and $3x \\le 2x + 7$",
         "r": "The variable is in every part, so split it into two inequalities joined by AND.",
         "m": "M1"
        },
        {
         "w": "$4 < 2x$, so $x > 2$, and $x \\le 7$",
         "r": "Subtract $x$ from the first, and $2x$ from the second.",
         "m": "A1"
        },
        {
         "w": "$2 < x \\le 7$",
         "r": "Keep the values that satisfy both.",
         "m": "A1"
        },
        {
         "f": "[[nl 0 9 1 | (2,oo) | (-oo,7] | (2,7]]]",
         "c": "The bottom row is the overlap."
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
         "w": "$k < 5$ gives numbers between $k$ and $5$",
         "r": "There is an overlap only when $k$ is less than $5$.",
         "m": "M1"
        },
        {
         "w": "$k \\ge 5$",
         "r": "If $k = 5$ there is still no number that is both more than $5$ and less than $5$.",
         "m": "A1"
        },
        {
         "f": "[[nl 2 9 1 | (6,oo) | (-oo,5)]]",
         "c": "An example with k = 6: no overlap."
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
       "ok": false
      },
      {
       "t": "$x$ is $5$ units away from $-2$",
       "fb": "That would be $|x + 2| = 5$.",
       "ok": false
      },
      {
       "t": "$x$ is $5$ more than $2$ only",
       "fb": "$x$ can also be $5$ less than $2$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl -5 9 1 | {-3} U {7}]]",
       "c": "Both −3 and 7 are 5 units from 2."
      },
      {
       "w": "$|x - 2|$ is the distance from $x$ to $2$",
       "r": "The distance between two numbers is the absolute value of their difference."
      },
      {
       "w": "$2 + 5 = 7$ and $2 - 5 = -3$",
       "r": "Move $5$ units each way from $2$."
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
       "ok": false
      },
      {
       "t": "Write $3x + 1 - 4 = 14$ or $3x + 1 - 4 = -14$",
       "fb": "You cannot split until the absolute value is alone.",
       "ok": false
      },
      {
       "t": "Write $3|x| + 3 - 4 = 14$",
       "fb": "Absolute value bars are not brackets that you can expand like this.",
       "ok": false
      },
      {
       "t": "Add $4$ to both sides",
       "fb": "Get the absolute value alone before you split.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$3|x + 1| = 18$",
       "r": "Add $4$ to both sides."
      },
      {
       "w": "$|x + 1| = 6$",
       "r": "Divide both sides by $3$."
      },
      {
       "w": "$x + 1 = 6$ or $x + 1 = -6$",
       "r": "Now split into two equations."
      },
      {
       "w": "$x = 5$ or $x = -7$",
       "r": "Subtract $1$ in each."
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
       "ok": false
      },
      {
       "t": "None",
       "fb": "It gives $|2x + 7| = -5$, and an absolute value is never negative.",
       "ok": true
      },
      {
       "t": "Two",
       "fb": "This happens only when the absolute value equals a positive number.",
       "ok": false
      },
      {
       "t": "One",
       "fb": "This happens only when the absolute value equals $0$.",
       "ok": false
      }
     ],
     "sol": [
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
       "r": "A distance is never negative, so it cannot equal $-5$."
      },
      {
       "w": "No solution",
       "r": "Stop here. Do not split the equation."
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
         "w": "$x + 6 = 11$ or $x + 6 = -11$",
         "r": "The expression inside can be $11$ or $-11$.",
         "m": "M1"
        },
        {
         "w": "$x = 5$ or $x = -17$",
         "r": "Subtract $6$ in each equation.",
         "m": "A1"
        },
        {
         "f": "[[nl -20 8 2 | {-17} U {5}]]",
         "c": "Both numbers are 11 units from −6."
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
         "w": "$2x - 3 = 9$ or $2x - 3 = -9$",
         "r": "Write both equations.",
         "m": "M1"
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
         "m": "M1"
        },
        {
         "w": "$x = 3$ or $x = -4$",
         "r": "Subtract $1$, then divide by $2$.",
         "m": "A1"
        },
        {
         "f": "[[nl -6 5 1 | {-4} U {3}]]",
         "c": ""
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
         "w": "$3|x - 5| = -6$, so $|x - 5| = -2$",
         "r": "Subtract $12$, then divide by $3$.",
         "m": "M1"
        },
        {
         "w": "No solution",
         "r": "An absolute value is never negative.",
         "m": "R1"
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
         "w": "$-2|x - 3| = -8$, so $|x - 3| = 4$",
         "r": "Subtract $10$, then divide by $-2$.",
         "m": "M1"
        },
        {
         "w": "$x - 3 = 4$ or $x - 3 = -4$",
         "r": "Split into two equations.",
         "m": "M1"
        },
        {
         "w": "$x = 7$ or $x = -1$",
         "r": "Add $3$ in each.",
         "m": "A1"
        },
        {
         "f": "[[nl -3 9 1 | {-1} U {7}]]",
         "c": "Both numbers are 4 units from 3."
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
         "w": "The distance from $L$ to $40$ is $|L - 40|$",
         "r": "Use the difference between the length and the target.",
         "m": "M1"
        },
        {
         "w": "$|L - 40| = 0.3$",
         "r": "Set the distance equal to $0.3$.",
         "m": "A1"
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
         "w": "$L - 40 = 0.3$ or $L - 40 = -0.3$",
         "r": "Split into two equations.",
         "m": "M1"
        },
        {
         "w": "$L = 40.3$ or $L = 39.7$",
         "r": "Add $40$ in each.",
         "m": "A1"
        },
        {
         "f": "[[nl 39.5 40.5 0.1 | {39.7} U {40.3}]]",
         "c": "Both lengths are 0.3 mm from 40 mm."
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
         "w": "$2x - 5 = x + 2$ or $2x - 5 = -(x + 2)$",
         "r": "The right side is an expression, so make the whole of it negative in the second equation.",
         "m": "M1"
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
       "ok": false
      },
      {
       "t": "$x < -6$ or $x > 6$",
       "fb": "This is $|x| > 6$.",
       "ok": false
      },
      {
       "t": "$x < 6$",
       "fb": "This includes $-10$, but $|-10| = 10$.",
       "ok": false
      },
      {
       "t": "$-6 < x < 6$",
       "fb": "These numbers are less than $6$ units from $0$.",
       "ok": true
      }
     ],
     "sol": [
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
       "r": "\"Less than\" gives one interval in the middle, which is an AND."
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
       "t": "$x < -1$ or $x > -5$",
       "fb": "The statement is already true before any splitting.",
       "ok": false
      },
      {
       "t": "No solution",
       "fb": "This is true for $|x + 3| < -2$.",
       "ok": false
      },
      {
       "t": "$x > -5$",
       "fb": "You do not need to split. Check the sign of the right side first.",
       "ok": false
      },
      {
       "t": "All real numbers",
       "fb": "An absolute value is always at least $0$, so it is always more than $-2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -9 4 -4 6 | fn abs(x+3) | dash 0,-2]]",
       "c": "The graph of y = |x + 3| is always above y = −2."
      },
      {
       "w": "$|x + 3| \\ge 0$",
       "r": "A distance is never negative."
      },
      {
       "w": "$0 > -2$, so $|x + 3| > -2$ for every $x$",
       "r": "Every absolute value is more than $-2$."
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
       "ok": false
      },
      {
       "t": "$4x - 1 \\ge 7$ or $4x - 1 \\le -7$",
       "fb": "\"Greater than\" gives two separate parts.",
       "ok": true
      },
      {
       "t": "$4x - 1 \\ge 7$ or $4x - 1 \\ge -7$",
       "fb": "The second symbol must be reversed.",
       "ok": false
      },
      {
       "t": "$-7 \\ge 4x - 1 \\ge 7$",
       "fb": "This says that $-7 \\ge 7$, which is false.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl -4 4 0.5 | (-oo,-1.5] U [2,oo)]]",
       "c": "The solution has two parts, x ≤ −1.5 or x ≥ 2."
      },
      {
       "w": "$4x - 1 \\ge 7$ or $4x - 1 \\le -7$",
       "r": "The expression is at least $7$ units from $0$, on either side."
      },
      {
       "w": "$x \\ge 2$ or $x \\le -\\tfrac32$",
       "r": "Add $1$, then divide by $4$ in each."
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
         "w": "$-4 \\le x - 1 \\le 4$",
         "r": "\"Less than or equal to\" gives an AND.",
         "m": "M1"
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
         "w": "$2x > 6$ or $2x < -6$",
         "r": "\"Greater than\" gives an OR.",
         "m": "M1"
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
         "w": "$2|3x - 6| < 18$, so $|3x - 6| < 9$",
         "r": "Subtract $5$, then divide by $2$.",
         "m": "M1"
        },
        {
         "w": "$-9 < 3x - 6 < 9$",
         "r": "Write the AND inequality.",
         "m": "M1"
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
         "w": "$-3|x + 2| \\le -15$",
         "r": "Subtract $1$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$|x + 2| \\ge 5$",
         "r": "Divide by $-3$ and reverse the symbol.",
         "m": "A1"
        },
        {
         "w": "$x + 2 \\ge 5$ or $x + 2 \\le -5$",
         "r": "\"Greater than\" gives an OR. Use the new symbol, not the first one.",
         "m": "M1"
        },
        {
         "w": "$x \\ge 3$ or $x \\le -7$",
         "r": "Subtract $2$ in each.",
         "m": "A1"
        },
        {
         "f": "[[nl -9 5 1 | (-oo,-7] U [3,oo)]]",
         "c": ""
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
         "w": "Middle: $\\dfrac{-1 + 7}{2} = 3$",
         "r": "The center is halfway between the ends.",
         "m": "M1"
        },
        {
         "w": "Distance: $7 - 3 = 4$",
         "r": "Find how far each end is from the center.",
         "m": "A1"
        },
        {
         "w": "$|x - 3| < 4$",
         "r": "The shading is less than $4$ units from $3$. The open circles give $<$.",
         "m": "A1"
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
         "w": "Middle: $\\dfrac{-8 + 2}{2} = -3$",
         "r": "Find the center of the gap.",
         "m": "M1"
        },
        {
         "w": "Distance: $2 - (-3) = 5$",
         "r": "Find how far each end is from the center.",
         "m": "A1"
        },
        {
         "w": "$|x + 3| \\ge 5$",
         "r": "The shading is $5$ units or more from $-3$, and $x - (-3) = x + 3$.",
         "m": "A1"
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
         "w": "$|m - 1000| \\le 15$",
         "r": "\"Within $15$ g\" means the distance from $1000$ is at most $15$.",
         "m": "M1"
        },
        {
         "w": "$985 \\le m \\le 1015$",
         "r": "Subtract $15$ from $1000$ and add $15$ to $1000$.",
         "m": "A1"
        },
        {
         "f": "[[nl 970 1030 5 | [985,1015]]]",
         "c": ""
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
   "id": "r1-s-m1",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which phrase matches $3(n + 4)$?",
   "opts": [
    {
     "t": "Three times the sum of a number and $4$",
     "fb": "The bracket is worked out first, then multiplied by $3$.",
     "ok": true
    },
    {
     "t": "The sum of three times a number and $4$",
     "fb": "This is also $3n + 4$.",
     "ok": false
    },
    {
     "t": "Four more than three times a number",
     "fb": "This is $3n + 4$.",
     "ok": false
    },
    {
     "t": "Three more than four times a number",
     "fb": "This is $4n + 3$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$n + 4$ is \"the sum of a number and $4$\"",
     "r": "Read the bracket first."
    },
    {
     "w": "$3(n + 4)$ is \"three times the sum of a number and $4$\"",
     "r": "The $3$ multiplies the whole sum."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r1-s-m2",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Solving an equation gives $0 = 7$ after correct steps. What is true about the equation?",
   "opts": [
    {
     "t": "Its solution is $0$",
     "fb": "The $0$ is not a value of the variable.",
     "ok": false
    },
    {
     "t": "It has no solution",
     "fb": "$0 = 7$ is false for every value of the variable.",
     "ok": true
    },
    {
     "t": "Every number is a solution",
     "fb": "This needs a true statement, such as $7 = 7$.",
     "ok": false
    },
    {
     "t": "Its solution is $7$",
     "fb": "The variable has disappeared.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$0 = 7$ is false",
     "r": "The variable has gone, so no value can change this."
    },
    {
     "w": "No solution",
     "r": "The original equation can never be true."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r1-s-m3",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is the LCD of the fractions in $\\dfrac{x}{8} - \\dfrac{5}{6} = \\dfrac{x}{12}$?",
   "opts": [
    {
     "t": "$24$",
     "fb": "$8$, $6$ and $12$ all divide into $24$, and no smaller number works.",
     "ok": true
    },
    {
     "t": "$576$",
     "fb": "Multiplying the denominators gives a much larger number than needed.",
     "ok": false
    },
    {
     "t": "$12$",
     "fb": "$8$ does not divide into $12$.",
     "ok": false
    },
    {
     "t": "$48$",
     "fb": "This is a common multiple, but not the least one.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Multiples of $12$: $12$, $24$",
     "r": "Check each multiple of the largest denominator."
    },
    {
     "w": "$24 \\div 8 = 3$, $\\; 24 \\div 6 = 4$, $\\; 24 \\div 12 = 2$",
     "r": "$24$ is the first one that all three divide into."
    },
    {
     "w": "$3x - 20 = 2x$, so $x = 20$",
     "r": "Multiply every term by $24$, then solve."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r1-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student solves $A = \\dfrac{h(a + b)}{2}$ for $b$ and writes $b = \\dfrac{2A}{h} + a$. What is the mistake?",
   "opts": [
    {
     "t": "The $a$ should be subtracted",
     "fb": "$\\dfrac{2A}{h} = a + b$, so subtract $a$ from both sides.",
     "ok": true
    },
    {
     "t": "Nothing is wrong",
     "fb": "Try $h = 2$, $a = 1$, $b = 3$: then $A = 4$, but this formula gives $5$.",
     "ok": false
    },
    {
     "t": "The $h$ should be subtracted",
     "fb": "$h$ multiplies the bracket, so divide by it.",
     "ok": false
    },
    {
     "t": "The $2$ should be on the bottom",
     "fb": "Multiplying both sides by $2$ puts it on top.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$2A = h(a + b)$",
     "r": "Multiply both sides by $2$."
    },
    {
     "w": "$\\dfrac{2A}{h} = a + b$",
     "r": "Divide both sides by $h$."
    },
    {
     "w": "$b = \\dfrac{2A}{h} - a$",
     "r": "Subtract $a$ from both sides."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r1-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which inequality has the same solution as $-2x \\ge 14$?",
   "opts": [
    {
     "t": "$x \\ge -7$",
     "fb": "The symbol must be reversed.",
     "ok": false
    },
    {
     "t": "$x \\le -7$",
     "fb": "Dividing by $-2$ reverses the symbol.",
     "ok": true
    },
    {
     "t": "$x \\le 7$",
     "fb": "$14 \\div (-2) = -7$.",
     "ok": false
    },
    {
     "t": "$x \\ge 7$",
     "fb": "The sign and the symbol are both wrong.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[nl -12 -2 1 | (-oo,-7]]]",
     "c": "The graph of x ≤ −7."
    },
    {
     "w": "$x \\le \\dfrac{14}{-2}$",
     "r": "Divide both sides by $-2$ and reverse the symbol."
    },
    {
     "w": "$x \\le -7$",
     "r": "Check with $x = -10$: $-2(-10) = 20 \\ge 14$ is true."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r1-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is the solution of $x > 1$ OR $x < 5$?",
   "opts": [
    {
     "t": "All real numbers",
     "fb": "Every number is more than $1$, or less than $5$, or both.",
     "ok": true
    },
    {
     "t": "$x < 1$ or $x > 5$",
     "fb": "These numbers do work, but so do the ones in between.",
     "ok": false
    },
    {
     "t": "$1 < x < 5$",
     "fb": "This would be right for AND.",
     "ok": false
    },
    {
     "t": "No solution",
     "fb": "$x = 3$ makes both statements true.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[nl -3 9 | A: (1,oo) | B: (-oo,5)]]",
     "c": "Graph each inequality."
    },
    {
     "w": "All real numbers",
     "r": "OR keeps everything that is shaded in at least one row. Together the rows cover the whole line."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r1-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which equation has exactly one solution?",
   "opts": [
    {
     "t": "$|x - 8| = -3$",
     "fb": "This has no solution.",
     "ok": false
    },
    {
     "t": "$|x - 8| = 0$",
     "fb": "Only $x = 8$ is $0$ units away from $8$.",
     "ok": true
    },
    {
     "t": "$|x| = 8$",
     "fb": "This has two solutions, $8$ and $-8$.",
     "ok": false
    },
    {
     "t": "$|x - 8| = 3$",
     "fb": "This has two solutions, $11$ and $5$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[nl 4 12 1 | {8}]]",
     "c": "Only 8 is 0 units from 8."
    },
    {
     "w": "$x - 8 = 0$",
     "r": "$0$ is the only number whose absolute value is $0$."
    },
    {
     "w": "$x = 8$",
     "r": "There is only one equation to solve, so there is one solution."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "r1-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which inequality matches this graph?\n\n[[nl -6 6 | (-oo,-4] U [4,oo)]]",
   "opts": [
    {
     "t": "$|x| > 4$",
     "fb": "The closed circles show that $-4$ and $4$ are included.",
     "ok": false
    },
    {
     "t": "$|x| \\le 4$",
     "fb": "This would shade between $-4$ and $4$.",
     "ok": false
    },
    {
     "t": "$|x| \\ge 4$",
     "fb": "The shaded numbers are $4$ or more units from $0$.",
     "ok": true
    },
    {
     "t": "$x \\ge 4$",
     "fb": "This leaves out the left side of the graph.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "The shading is outside $-4$ and $4$",
     "r": "So the distance from $0$ is $4$ or more."
    },
    {
     "w": "$|x| \\ge 4$",
     "r": "Closed circles include the ends."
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
   "id": "r1-s-f1",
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
       "w": "$\\dfrac{n}{3} = 6$",
       "r": "Add $8$ to both sides.",
       "m": "M1"
      },
      {
       "w": "$n = 18$",
       "r": "Multiply both sides by $3$.",
       "m": "A1"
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
       "w": "$-7t = 28$",
       "r": "Subtract $4$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$t = -4$",
       "r": "Divide both sides by $-7$.",
       "m": "A1"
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
   "id": "r1-s-f2",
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
       "w": "$8x - 12 - 3x = 2x + 12$",
       "r": "Expand both brackets.",
       "m": "M1"
      },
      {
       "w": "$5x - 12 = 2x + 12$, so $3x = 24$",
       "r": "Combine like terms. Then subtract $2x$ and add $12$.",
       "m": "M1"
      },
      {
       "w": "$x = 8$",
       "r": "Divide both sides by $3$.",
       "m": "A1"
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
       "w": "$6x - 12 = 6x - 12$",
       "r": "Expand both brackets.",
       "m": "M1"
      },
      {
       "w": "All real numbers",
       "r": "The two sides are the same expression, so they are equal for every $x$.",
       "m": "R1"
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
   "id": "r1-s-f3",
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
       "w": "$6\\left(\\dfrac{x - 2}{3}\\right) + 6\\left(\\dfrac{x}{6}\\right) = 6\\left(\\dfrac{7}{2}\\right)$",
       "r": "Multiply every term by the LCD, $6$.",
       "m": "M1"
      },
      {
       "w": "$2(x - 2) + x = 21$",
       "r": "Cancel. Keep the numerator in a bracket.",
       "m": "A1"
      },
      {
       "w": "$3x - 4 = 21$, so $3x = 25$",
       "r": "Expand and combine, then add $4$.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac{25}{3}$",
       "r": "Divide both sides by $3$.",
       "m": "A1"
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
   "id": "r1-s-f4",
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
       "w": "$3V = Bh$",
       "r": "Multiply both sides by $3$.",
       "m": "M1"
      },
      {
       "w": "$B = \\dfrac{3V}{h}$",
       "r": "Divide both sides by $h$.",
       "m": "A1"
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
       "w": "$B = \\dfrac{3(120)}{9} = \\dfrac{360}{9}$",
       "r": "Substitute $V = 120$ and $h = 9$.",
       "m": "M1"
      },
      {
       "w": "$B = 40$ cm$^2$",
       "r": "Divide $360$ by $9$. An area has square units.",
       "m": "A1"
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
   "id": "r1-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Water from a tap",
   "stem": "A tap fills a $1.5$ liter bottle in $20$ seconds.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How long does it take to fill a $60$ liter tank?",
     "sol": [
      {
       "w": "$\\dfrac{1.5 \\text{ L}}{20 \\text{ s}} = \\dfrac{60 \\text{ L}}{x \\text{ s}}$",
       "r": "Write a proportion with liters on top on both sides.",
       "m": "M1"
      },
      {
       "w": "$1.5x = 1200$, so $x = 800$ s",
       "r": "Cross multiply, then divide by $1.5$.",
       "m": "A1"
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
       "w": "$\\dfrac{1.5 \\text{ L}}{20 \\text{ s}} \\times \\dfrac{3600 \\text{ s}}{1 \\text{ h}}$",
       "r": "Seconds must be on top in the second fraction so that they cancel.",
       "m": "M1"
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
   "id": "r1-s-f6",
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
       "w": "Student tickets: $180 - a$",
       "r": "The two numbers add to $180$.",
       "m": "M1"
      },
      {
       "w": "$120a + 70(180 - a) = 15\\,600$",
       "r": "Multiply each number of tickets by its price.",
       "m": "A1"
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
       "w": "$120a + 12\\,600 - 70a = 15\\,600$",
       "r": "Expand the bracket.",
       "m": "M1"
      },
      {
       "w": "$50a = 3000$, so $a = 60$",
       "r": "Combine like terms, subtract $12\\,600$, then divide by $50$.",
       "m": "A1"
      },
      {
       "w": "$60$ adult and $120$ student tickets",
       "r": "Subtract from $180$.",
       "m": "A1"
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
   "id": "r1-s-f7",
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
       "w": "$40 \\le v \\le 80$",
       "r": "Both limits are allowed.",
       "m": "A1"
      },
      {
       "w": "$[40, 80]$",
       "r": "Use square brackets, because both ends are included.",
       "m": "A1"
      },
      {
       "f": "[[nl 20 100 10 | [40,80]]]",
       "c": ""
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
       "w": "$v < 40$ or $v > 80$",
       "r": "The other speeds are below $40$ or above $80$.",
       "m": "M1"
      },
      {
       "w": "$0 \\le v < 40$ or $v > 80$",
       "r": "Speeds cannot be negative.",
       "m": "A1"
      },
      {
       "f": "[[nl 0 120 10 | [0,40) U (80,oo)]]",
       "c": ""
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
   "id": "r1-s-f8",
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
       "w": "$10 - 2x < 3x - 15$",
       "r": "Expand the bracket.",
       "m": "M1"
      },
      {
       "w": "$-5x < -25$",
       "r": "Subtract $3x$ and $10$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$x > 5$",
       "r": "Divide by $-5$ and reverse the symbol.",
       "m": "A1"
      },
      {
       "w": "[[nl 0 10 | (5,oo)]]",
       "r": "Open circle at $5$, shaded to the right.",
       "m": "A1"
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
   "id": "r1-s-f9",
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
       "w": "$-3 < x + 4 \\le 6$",
       "r": "Multiply all three parts by $3$.",
       "m": "M1"
      },
      {
       "w": "$-7 < x \\le 2$",
       "r": "Subtract $4$ from all three parts.",
       "m": "A1"
      },
      {
       "w": "[[nl -9 5 | (-7,2]]]",
       "r": "Open circle at $-7$, closed circle at $2$.",
       "m": "A1"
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
   "id": "r1-s-f10",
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
       "w": "$4|3x + 2| = 44$, so $|3x + 2| = 11$",
       "r": "Add $10$, then divide by $4$.",
       "m": "M1"
      },
      {
       "w": "$3x + 2 = 11$ or $3x + 2 = -11$",
       "r": "Split into two equations.",
       "m": "M1"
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
   "id": "r1-s-f11",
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
       "w": "$-3 \\le 5 - x \\le 3$",
       "r": "\"Less than or equal to\" gives an AND.",
       "m": "M1"
      },
      {
       "w": "$-8 \\le -x \\le -2$",
       "r": "Subtract $5$ from all three parts.",
       "m": "M1"
      },
      {
       "w": "$2 \\le x \\le 8$",
       "r": "Multiply by $-1$, reverse both symbols, and write the smaller number first.",
       "m": "A1"
      },
      {
       "f": "[[nl 0 10 1 | [2,8]]]",
       "c": "The numbers at most 3 units from 5."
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
       "w": "$|5 - x| < -3$",
       "r": "Subtract $4$ from both sides.",
       "m": "M1"
      },
      {
       "w": "An absolute value is never negative, so it cannot be less than $-3$",
       "r": "Distances are $0$ or more.",
       "m": "R1"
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
   "id": "r1-s-f12",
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
       "w": "$3w - 4$",
       "r": "Take $4$ from three times the width.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 230 110 | poly 0,0 10,0 10,4.2 0,4.2 | side 10,0 0,0 3w − 4 | side 10,4.2 10,0 w]]",
       "c": ""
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
       "w": "$P = 2w + 2(3w - 4)$",
       "r": "Use $P = 2w + 2l$.",
       "m": "M1"
      },
      {
       "w": "$P = 2w + 6w - 8 = 8w - 8$",
       "r": "Expand and combine like terms.",
       "m": "A1"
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
       "w": "$P + 8 = 8w$",
       "r": "Add $8$ to both sides.",
       "m": "M1"
      },
      {
       "w": "$w = \\dfrac{P + 8}{8}$",
       "r": "Divide the whole side by $8$.",
       "m": "A1"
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
       "w": "$w = \\dfrac{64 + 8}{8} = 9$ m",
       "r": "Use part (c) with $P = 64$.",
       "m": "M1"
      },
      {
       "w": "Length: $3(9) - 4 = 23$ m",
       "r": "Substitute into part (a).",
       "m": "A1"
      },
      {
       "w": "Area: $9 \\times 23 = 207$ m$^2$",
       "r": "Multiply the width and the length.",
       "m": "A1"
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
   "id": "r1-s-f13",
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
       "w": "The distance from $T$ to $3$ is $|T - 3|$",
       "r": "\"Within\" is about distance from the target.",
       "m": "M1"
      },
      {
       "w": "$|T - 3| \\le 2.5$",
       "r": "The distance is at most $2.5$.",
       "m": "A1"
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
       "w": "$-2.5 \\le T - 3 \\le 2.5$",
       "r": "Change it to an AND inequality.",
       "m": "M1"
      },
      {
       "w": "$0.5 \\le T \\le 5.5$",
       "r": "Add $3$ to all three parts.",
       "m": "A1"
      },
      {
       "f": "[[nl -1 7 0.5 | [0.5,5.5]]]",
       "c": "The temperatures at most 2.5 units from 3."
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
       "w": "$2 + 1.4h \\le 5.5$",
       "r": "The temperature after $h$ hours must be at most $5.5$.",
       "m": "M1"
      },
      {
       "w": "$1.4h \\le 3.5$",
       "r": "Subtract $2$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$0 \\le h \\le 2.5$",
       "r": "Divide by $1.4$. Time cannot be negative.",
       "m": "A1"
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
       "w": "$\\dfrac{110 \\text{ km}}{48 \\text{ km/h}} = 2.29$ $(2.2916\\ldots)$ h",
       "r": "Time is distance divided by speed.",
       "m": "M1"
      },
      {
       "w": "$2.29 < 2.5$",
       "r": "Compare with part (c).",
       "m": "A1"
      },
      {
       "w": "Yes, the food is still safe",
       "r": "The truck arrives before the temperature passes $5.5^\\circ$C.",
       "m": "R1"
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
 ]
};
