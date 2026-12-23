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
       "ok": false
      },
      {
       "t": "Divide both sides by $4$",
       "fb": "This gives $\\dfrac{x}{16}$, which moves further from $x$.",
       "ok": false
      },
      {
       "t": "Add $4$ to both sides",
       "fb": "Addition does not undo a division.",
       "ok": false
      },
      {
       "t": "Multiply both sides by $4$",
       "fb": "$x$ is divided by $4$, so multiplying by $4$ undoes it.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{x}{4} \\cdot 4 = -12 \\cdot 4$",
       "r": "Multiply both sides by $4$."
      },
      {
       "w": "$x = -48$",
       "r": "Write the value of $x$."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$-11 - 9 = -20$, not $-2$.",
       "ok": false
      },
      {
       "t": "They should have multiplied by $9$",
       "fb": "$9$ is subtracted, not divided.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x - 9 + 9 = -2 + 9$",
       "r": "Add $9$ to both sides."
      },
      {
       "w": "$x = 7$",
       "r": "Check: $7 - 9 = -2$."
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
       "ok": false
      },
      {
       "t": "$-3x = 15$",
       "fb": "$-3(-5) = 15$.",
       "ok": true
      },
      {
       "t": "$x - 5 = 0$",
       "fb": "This gives $x = 5$.",
       "ok": false
      },
      {
       "t": "$\\dfrac{x}{5} = 1$",
       "fb": "This gives $x = 5$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$-3(-5) = 15$",
       "r": "Substitute $x = -5$. A solution makes the equation true."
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
         "w": "$y = -4 - 7 = -11$",
         "r": "Subtract $7$ from both sides.",
         "m": "A1"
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
         "w": "$k = \\dfrac{42}{-6} = -7$",
         "r": "Divide both sides by $-6$.",
         "m": "A1"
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
         "w": "$m = 8 \\times 3 = 24$",
         "r": "Multiply both sides by $3$.",
         "m": "A1"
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
         "w": "$4n = 36$",
         "r": "Add $9$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$n = 9$",
         "r": "Divide both sides by $4$.",
         "m": "A1"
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
         "w": "$\\dfrac{p}{5} = -4$",
         "r": "Subtract $6$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$p = -20$",
         "r": "Multiply both sides by $5$.",
         "m": "A1"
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
         "w": "$40 + 8d = 136$",
         "r": "Write an equation with $d$ for the distance in kilometers.",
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
       "ok": false
      },
      {
       "t": "$2x(x + 4) = 20$",
       "fb": "The $-x$ cannot join the $3$ outside the bracket.",
       "ok": false
      },
      {
       "t": "$3x + 4 - x = 20$",
       "fb": "The $3$ must multiply the $4$ as well.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3x + 12 - x = 20$",
       "r": "Multiply each term in the bracket by $3$."
      },
      {
       "w": "$2x + 12 = 20$, so $x = 4$",
       "r": "Collect the $x$ terms, then undo the addition and the multiplication."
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
       "ok": false
      },
      {
       "t": "The second term should be $+10$",
       "fb": "$-2 \\times (-5) = +10$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "Try $x = 0$: the left side is $10$, the right side is $-10$.",
       "ok": false
      },
      {
       "t": "The bracket should be removed with no change",
       "fb": "Each term must be multiplied by $-2$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$-2(x - 5) = -2x + 10$",
       "r": "Multiply both terms by $-2$."
      },
      {
       "w": "$x = 0$: $-2(-5) = 10$",
       "r": "Check with a number."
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
       "ok": false
      },
      {
       "t": "$3x = 29$",
       "fb": "$7$ must be subtracted from both sides, not added.",
       "ok": false
      },
      {
       "t": "$10x = 22$",
       "fb": "$x$ terms and numbers cannot be combined.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$5x - 2x = 3x$",
       "r": "Collect the like terms."
      },
      {
       "w": "$3x + 7 = 22$",
       "r": "Keep the $+7$ and the $22$."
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
         "h": "Method 1: Expand"
        },
        {
         "w": "$2x + 12 = 30$",
         "r": "Multiply each term by $2$.",
         "m": "M1"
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
         "w": "$10a - 4 = 46$",
         "r": "Collect the $a$ terms.",
         "m": "M1"
        },
        {
         "w": "$10a = 50$, so $a = 5$",
         "r": "Add $4$ to both sides, then divide by $10$.",
         "m": "A1"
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
         "w": "$8y - 4 - 3y = 31$",
         "r": "Multiply each term in the bracket by $4$.",
         "m": "M1"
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
         "w": "$x + 2x + (x + 20) = 180$",
         "r": "The angles of a triangle add to $180^\\circ$.",
         "m": "M1"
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
       "ok": false
      },
      {
       "t": "Subtract $8$ from both sides",
       "fb": "$8$ is a coefficient, not a separate term.",
       "ok": false
      },
      {
       "t": "Divide both sides by $8x$",
       "fb": "Dividing by the variable loses information and does not isolate $x$.",
       "ok": false
      },
      {
       "t": "Subtract $5x$ from both sides",
       "fb": "This puts the variable on one side only.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$3x - 3 = 12$",
       "r": "Subtract $5x$ from both sides."
      },
      {
       "w": "$x = 5$",
       "r": "Add $3$, then divide by $3$."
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
       "ok": false
      },
      {
       "t": "The solution is $x = -3$",
       "fb": "There is no $x$ left to give a value.",
       "ok": false
      },
      {
       "t": "Every number is a solution",
       "fb": "That happens when the statement is true, such as $1 = 1$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$4x + 1 - 4x = 4x - 3 - 4x$",
       "r": "Subtract $4x$ from both sides."
      },
      {
       "w": "$1 = -3$ is false",
       "r": "No value of $x$ can make it true."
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
       "ok": false
      },
      {
       "t": "$2(x + 5) = 2x + 10$",
       "fb": "Both sides are the same expression.",
       "ok": true
      },
      {
       "t": "$2x + 5 = x + 5$",
       "fb": "This has only $x = 0$.",
       "ok": false
      },
      {
       "t": "$x + 2 = 2x$",
       "fb": "This has only $x = 2$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2(x + 5) = 2x + 10$",
       "r": "Multiply out the left side."
      },
      {
       "w": "All real numbers are solutions",
       "r": "Both sides match for every $x$."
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
         "w": "$4x = 28$",
         "r": "Subtract $2x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$x = 7$",
         "r": "Divide both sides by $4$.",
         "m": "A1"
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
         "w": "$5w - 5 = 25$",
         "r": "Subtract $4w$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$5w = 30$, so $w = 6$",
         "r": "Add $5$ to both sides, then divide by $5$.",
         "m": "A1"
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
         "w": "$6t + 3 = 4t - 7$",
         "r": "Multiply out both brackets, then combine $-8 + 1$.",
         "m": "M1"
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
         "w": "$300 + 120v = 600 + 70v$",
         "r": "Write both costs with $v$ for the number of visits, and set them equal.",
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
         "f": "[[plot 0 9 0 1500 | fn 300+120*x | fd 600+70*x | pt 6,1020 se (6, 1020) | xl visits | yl cost (baht)]]",
         "c": "Gym A is the solid line and Gym B is the dashed line."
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
       "ok": false
      },
      {
       "t": "Multiply both sides by $b$",
       "fb": "$b$ is added, not divided.",
       "ok": false
      },
      {
       "t": "Subtract $b$ from both sides",
       "fb": "Undo the addition before the multiplication.",
       "ok": true
      },
      {
       "t": "Divide both sides by $y$",
       "fb": "$y$ is not attached to $x$.",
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
       "r": "Divide both sides by $m$."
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
       "ok": false
      },
      {
       "t": "Divide only $P$ by $2$",
       "fb": "Both terms must be divided by $2$.",
       "ok": false
      },
      {
       "t": "Add $2w$ instead of subtracting",
       "fb": "$2w$ is added to $2l$, so subtract it.",
       "ok": false
      },
      {
       "t": "Divide the whole right side by $2$",
       "fb": "$2l = P - 2w$, so $l = \\dfrac{P - 2w}{2}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$P - 2w = 2l$",
       "r": "Subtract $2w$ from both sides."
      },
      {
       "w": "$l = \\dfrac{P - 2w}{2}$",
       "r": "Divide every term by $2$."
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
       "ok": false
      },
      {
       "t": "$t = dr$",
       "fb": "This multiplies instead of dividing.",
       "ok": false
      },
      {
       "t": "$t = \\dfrac{d}{r}$",
       "fb": "Divide both sides by $r$.",
       "ok": true
      },
      {
       "t": "$t = d - r$",
       "fb": "$r$ multiplies $t$, so divide.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{d}{r} = t$",
       "r": "Divide both sides by $r$."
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
         "w": "$w = \\dfrac{A}{l}$",
         "r": "Divide both sides by $l$.",
         "m": "A1"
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
         "w": "$y = 10 - 3x$",
         "r": "Subtract $3x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$y = 10 - 3(-2) = 16$",
         "r": "Substitute $x = -2$.",
         "m": "A1"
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
         "w": "$2A = h(a + b)$",
         "r": "Multiply both sides by $2$.",
         "m": "M1"
        },
        {
         "w": "$h = \\dfrac{2A}{a + b}$",
         "r": "Divide both sides by $a + b$.",
         "m": "A1"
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
         "f": "[[geo auto 240 150 | poly 0,0 10,0 8.8,6 0.8,6 | dash 0.8,6 0.8,0 | rt 0.8,0 10,0 0.8,6 | side 0.8,6 8.8,6 8 cm | side 10,0 0,0 10 cm | side 0.8,6 0.8,0 h | name 6.2,3 54 cm²]]",
         "c": ""
        },
        {
         "w": "$h = \\dfrac{2(54)}{8 + 10}$",
         "r": "Substitute $A = 54$, $a = 8$ and $b = 10$ into the formula.",
         "m": "M1"
        },
        {
         "w": "$h = \\dfrac{108}{18} = 6$ cm",
         "r": "Carry out the division.",
         "m": "A1"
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
   "id": "f1-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which equation has no solution?",
   "opts": [
    {
     "t": "$7x + 2 = 7x - 9$",
     "fb": "The $x$ terms match but the numbers differ.",
     "ok": true
    },
    {
     "t": "$7x + 2 = 7x + 2$",
     "fb": "Every value of $x$ works.",
     "ok": false
    },
    {
     "t": "$7x = 2x$",
     "fb": "This has the solution $x = 0$.",
     "ok": false
    },
    {
     "t": "$7x + 2 = 2x + 7$",
     "fb": "This has the solution $x = 1$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$2 = -9$ is false",
     "r": "Subtract $7x$ from both sides."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f1-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Brackets on both sides",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $5(x - 3) - 2 = 2x + 13$.",
     "sol": [
      {
       "w": "$5x - 15 - 2 = 2x + 13$",
       "r": "Multiply out the bracket.",
       "m": "M1"
      },
      {
       "w": "$5x - 17 = 2x + 13$",
       "r": "Collect the numbers on the left.",
       "m": "M1"
      },
      {
       "w": "$3x = 30$",
       "r": "Subtract $2x$ and add $17$.",
       "m": "M1"
      },
      {
       "w": "$x = 10$",
       "r": "Divide both sides by $3$.",
       "m": "A1"
      }
     ],
     "ans": "$x = 10$"
    }
   ],
   "marks": 4,
   "pages": [
    2,
    3
   ],
   "calc": false
  },
  {
   "id": "f1-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Two plans",
   "stem": "A bike shop rents a bike for $60$ baht plus $25$ baht an hour. A second shop charges $40$ baht an hour and no fixed fee.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "For $h$ hours, write an equation that makes the two costs equal.",
     "sol": [
      {
       "w": "$60 + 25h = 40h$",
       "r": "Write each cost and set them equal.",
       "m": "M1"
      },
      {
       "w": "$h$ is the number of hours",
       "r": "State what the letter means.",
       "m": "A1"
      }
     ],
     "ans": "$60 + 25h = 40h$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "After how many hours are the costs equal, and which shop is cheaper for $6$ hours?",
     "sol": [
      {
       "w": "$60 = 15h$, so $h = 4$",
       "r": "Subtract $25h$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$210 < 240$, so the first shop",
       "r": "Put $h = 6$ into both costs.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 8 0 320 | fn 60+25*x | fd 40*x | pt 4,160 se (4, 160) | xl hours | yl cost (baht)]]",
       "c": "The first shop is the solid line. After 4 hours it is lower."
      }
     ],
     "ans": "$4$ hours; the first shop"
    }
   ],
   "marks": 4,
   "pages": [
    1,
    3
   ],
   "calc": false
  },
  {
   "id": "f1-s-f3",
   "type": "frq",
   "level": "Advanced",
   "title": "Rearrange a formula",
   "stem": "The area of a shape is given by $A = \\dfrac{1}{2}(p + q)h$.\n\n[[geo auto 240 150 | poly 0,0 8,0 6.2,5 1.2,5 | dash 1.2,5 1.2,0 | rt 1.2,0 8,0 1.2,5 | side 1.2,5 6.2,5 p | side 8,0 0,0 q | side 1.2,5 1.2,0 h]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve the formula for $q$.",
     "sol": [
      {
       "w": "$2A = (p + q)h$",
       "r": "Multiply both sides by $2$.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{2A}{h} = p + q$",
       "r": "Divide both sides by $h$.",
       "m": "M1"
      },
      {
       "w": "$q = \\dfrac{2A}{h} - p$",
       "r": "Subtract $p$ from both sides.",
       "m": "A1"
      }
     ],
     "ans": "$q = \\dfrac{2A}{h} - p$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $q$ when $A = 45$, $h = 6$ and $p = 7$.",
     "sol": [
      {
       "w": "$q = \\dfrac{90}{6} - 7$",
       "r": "Put the values into the formula.",
       "m": "M1"
      },
      {
       "w": "$q = 8$",
       "r": "Work out the value.",
       "m": "A1"
      }
     ],
     "ans": "$8$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f1-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "How many solutions does $|2x - 6| = 0$ have?",
   "opts": [
    {
     "t": "infinitely many",
     "fb": "Only one value of $x$ works.",
     "ok": false
    },
    {
     "t": "two",
     "fb": "Two cases give the same value here.",
     "ok": false
    },
    {
     "t": "one",
     "fb": "Only $x = 3$ makes the inside zero.",
     "ok": true
    },
    {
     "t": "none",
     "fb": "Zero is a possible absolute value.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -1 7 -1 7 | grid | fn abs(2x-6) | pt 3,0 ne (3, 0)]]",
     "c": "The graph touches the x-axis once."
    },
    {
     "w": "$2x - 6 = 0$, so $x = 3$",
     "r": "An absolute value is $0$ only when the inside is $0$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f1-s-f4",
   "type": "frq",
   "level": "Advanced",
   "title": "Absolute value equation",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $3|2x + 1| - 4 = 17$.",
     "sol": [
      {
       "w": "$|2x + 1| = 7$",
       "r": "Add $4$, then divide by $3$.",
       "m": "M1"
      },
      {
       "w": "$2x + 1 = 7$ or $2x + 1 = -7$",
       "r": "Write both cases.",
       "m": "M1"
      },
      {
       "w": "$x = 3$",
       "r": "Solve the first case.",
       "m": "A1"
      },
      {
       "w": "$x = -4$",
       "r": "Solve the second case.",
       "m": "A1"
      },
      {
       "f": "[[nl -6 6 1 | {-4} U {3}]]",
       "c": ""
      }
     ],
     "ans": "$x = 3, -4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For which $k$ does $|x - 2| = k$ have no solution?",
     "sol": [
      {
       "w": "An absolute value is never negative",
       "r": "State the property used.",
       "m": "M1"
      },
      {
       "w": "$k < 0$",
       "r": "Write the condition.",
       "m": "A1"
      }
     ],
     "ans": "$k < 0$"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f1-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Fractions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $\\dfrac{3x - 4}{5} = 4$.",
     "sol": [
      {
       "w": "$3x - 4 = 20$",
       "r": "Multiply both sides by $5$.",
       "m": "M1"
      },
      {
       "w": "$3x = 24$",
       "r": "Add $4$ to both sides.",
       "m": "M1"
      },
      {
       "w": "$x = 8$",
       "r": "Divide both sides by $3$.",
       "m": "A1"
      }
     ],
     "ans": "$x = 8$"
    }
   ],
   "marks": 3,
   "pages": [
    1,
    2
   ],
   "calc": false
  }
 ]
};
