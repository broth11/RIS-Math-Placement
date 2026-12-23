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
      },
      {
       "t": "Multiply both sides by $-12$",
       "fb": "This does not get $x$ alone.",
       "ok": false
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
     "id": "e1-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $x - 9 = -2$ and writes $x = -11$. What went wrong?",
     "opts": [
      {
       "t": "They should have multiplied by $9$",
       "fb": "$9$ is subtracted, not divided.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$-11 - 9 = -20$, not $-2$.",
       "ok": false
      },
      {
       "t": "The sign of $-2$ should change to $+2$",
       "fb": "A number keeps its sign unless an operation changes it.",
       "ok": false
      },
      {
       "t": "They subtracted $9$ instead of adding it",
       "fb": "To undo $-9$, add $9$ to both sides.",
       "ok": true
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
       "ok": false
      },
      {
       "t": "$x + 5 = 10$",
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
     "id": "e1-p1-m4",
     "type": "mcq",
     "kind": "Decimals",
     "stem": "What is the solution of $0.4x = 1.2$?",
     "opts": [
      {
       "t": "$x = 0.3$",
       "fb": "Check the place value: $0.4 \\times 0.3 = 0.12$.",
       "ok": false
      },
      {
       "t": "$x = 3$",
       "fb": "$0.4 \\times 3 = 1.2$.",
       "ok": true
      },
      {
       "t": "$x = 0.48$",
       "fb": "Divide by $0.4$, do not multiply.",
       "ok": false
      },
      {
       "t": "$x = 0.8$",
       "fb": "Subtracting does not undo multiplying.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x = \\dfrac{1.2}{0.4} = 3$",
       "r": "Divide both sides by $0.4$."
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
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "I think of a number, divide it by $3$, then subtract $7$. The result is $-2$. Write an equation and find the number.",
       "sol": [
        {
         "w": "$\\dfrac{n}{3} - 7 = -2$",
         "r": "Write each step of the puzzle in order.",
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
         "w": "$6k - 4 = 20$",
         "r": "Substitute $x = 6$ into the equation.",
         "m": "M1"
        },
        {
         "w": "$k = 4$",
         "r": "Add $4$ to both sides, then divide by $6$.",
         "m": "A1"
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
       "ok": false
      },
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
     "id": "e1-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $-2(x - 5) = -2x - 10$. What is wrong?",
     "opts": [
      {
       "t": "The bracket should be removed with no change",
       "fb": "Each term must be multiplied by $-2$.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "Try $x = 0$: the left side is $10$, the right side is $-10$.",
       "ok": false
      },
      {
       "t": "The first term should be $+2x$",
       "fb": "$-2 \\times x = -2x$ is correct.",
       "ok": false
      },
      {
       "t": "The second term should be $+10$",
       "fb": "$-2 \\times (-5) = +10$.",
       "ok": true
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
     "id": "e1-p2-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation is the same as $5x - 2x + 7 = 22$?",
     "opts": [
      {
       "t": "$10x = 22$",
       "fb": "$x$ terms and numbers cannot be combined.",
       "ok": false
      },
      {
       "t": "$7x + 7 = 22$",
       "fb": "The $2x$ is subtracted, not added.",
       "ok": false
      },
      {
       "t": "$3x + 7 = 22$",
       "fb": "$5x - 2x = 3x$.",
       "ok": true
      },
      {
       "t": "$3x = 29$",
       "fb": "$7$ must be subtracted from both sides, not added.",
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
     "id": "e1-p2-m4",
     "type": "mcq",
     "kind": "Fractions",
     "stem": "What is the solution of $\\dfrac{1}{2}(x - 8) = \\dfrac{1}{4}x$?",
     "opts": [
      {
       "t": "$x = 32$",
       "fb": "Multiply every term by $4$: $2x - 16 = x$.",
       "ok": false
      },
      {
       "t": "$x = 8$",
       "fb": "The left side is then $0$.",
       "ok": false
      },
      {
       "t": "$x = \\dfrac{32}{3}$",
       "fb": "Subtract the $x$ terms, do not add them.",
       "ok": false
      },
      {
       "t": "$x = 16$",
       "fb": "$\\tfrac12(8) = 4$ and $\\tfrac14(16) = 4$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$2(x - 8) = x$",
       "r": "Multiply both sides by $4$."
      },
      {
       "w": "$x = 16$",
       "r": "Multiply out and collect $x$."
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
         "w": "$2w + 2(w + 5) = 46$",
         "r": "Write the perimeter with $w$ for the width.",
         "m": "M1"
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
         "w": "Side $= \\dfrac{46}{4} = 11.5$ cm",
         "r": "Divide the perimeter by $4$.",
         "m": "M1"
        },
        {
         "w": "Area $= 11.5^2 = 132.25$ cm²",
         "r": "Square the side.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "Subtract $5x$ from both sides",
       "fb": "This puts the variable on one side only.",
       "ok": true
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
     "id": "e1-p3-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Solving $4x + 1 = 4x - 3$ gives $1 = -3$. What does this mean?",
     "opts": [
      {
       "t": "Every number is a solution",
       "fb": "That happens when the statement is true, such as $1 = 1$.",
       "ok": false
      },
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
       "ok": false
      },
      {
       "t": "$2(x + 5) = 2x + 5$",
       "fb": "This has no solution.",
       "ok": false
      },
      {
       "t": "$2x + 5 = x + 5$",
       "fb": "This has only $x = 0$.",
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
     "id": "e1-p3-f2",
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
     "id": "e1-p3-m4",
     "type": "mcq",
     "kind": "Fractions on both sides",
     "stem": "What is the solution of $\\dfrac{5}{3}w - 6 = \\dfrac{2}{3}w$?",
     "opts": [
      {
       "t": "$w = \\dfrac{18}{7}$",
       "fb": "The $w$ terms are subtracted, not added.",
       "ok": false
      },
      {
       "t": "$w = 2$",
       "fb": "Subtract the fractions: $\\tfrac53 - \\tfrac23 = 1$.",
       "ok": false
      },
      {
       "t": "$w = -6$",
       "fb": "Add $6$ to both sides.",
       "ok": false
      },
      {
       "t": "$w = 6$",
       "fb": "$\\tfrac53 w - \\tfrac23 w = w$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$w - 6 = 0$",
       "r": "Subtract $\\dfrac23 w$ from both sides."
      },
      {
       "w": "$w = 6$",
       "r": "Add $6$."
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
         "w": "$5x - 10 + 4 = 5x - 6$",
         "r": "Multiply out the bracket.",
         "m": "M1"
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
         "w": "Keep $5x$ and change the $-6$ to another number, for example $5x - 1$",
         "r": "The $x$ terms must match and the numbers must differ.",
         "m": "M1"
        },
        {
         "w": "$-6 = -1$ is false, so there is no solution",
         "r": "Subtract $5x$ from both sides to check.",
         "m": "R1"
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
       "ok": false
      },
      {
       "t": "Divide both sides by $y$",
       "fb": "$y$ is not attached to $x$.",
       "ok": false
      },
      {
       "t": "Subtract $b$ from both sides",
       "fb": "Undo the addition before the multiplication.",
       "ok": true
      },
      {
       "t": "Subtract $m$ from both sides",
       "fb": "$m$ multiplies $x$, it is not added.",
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
       "ok": false
      },
      {
       "t": "Nothing is missing",
       "fb": "$l$ still has a coefficient of $2$ before this step.",
       "ok": false
      },
      {
       "t": "Add $2w$ instead of subtracting",
       "fb": "$2w$ is added to $2l$, so subtract it.",
       "ok": false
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
     "id": "e1-p4-m3",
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
       "t": "$t = \\dfrac{d}{r}$",
       "fb": "Divide both sides by $r$.",
       "ok": true
      },
      {
       "t": "$t = dr$",
       "fb": "This multiplies instead of dividing.",
       "ok": false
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
         "w": "$F - 32 = \\dfrac95 C$",
         "r": "Subtract $32$ from both sides.",
         "m": "M1"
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
         "w": "$C = \\dfrac59(68 - 32)$",
         "r": "Substitute $F = 68$.",
         "m": "M1"
        },
        {
         "w": "$C = 20$",
         "r": "$\\tfrac59 \\times 36 = 20$.",
         "m": "A1"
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
   "id": "e1-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which equation has no solution?",
   "opts": [
    {
     "t": "$7x = 2x$",
     "fb": "This has the solution $x = 0$.",
     "ok": false
    },
    {
     "t": "$7x + 2 = 7x + 2$",
     "fb": "Every value of $x$ works.",
     "ok": false
    },
    {
     "t": "$7x + 2 = 7x - 9$",
     "fb": "The $x$ terms match but the numbers differ.",
     "ok": true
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
   "id": "e1-s-f1",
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
   "id": "e1-s-f2",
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
   "id": "e1-s-f3",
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
   "id": "e1-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "To solve $\\dfrac{x}{6} + 4 = 9$, first",
   "opts": [
    {
     "t": "multiply $4$ by $6$ and ignore $9$",
     "fb": "The right side would be lost.",
     "ok": false
    },
    {
     "t": "divide by $4$",
     "fb": "The $4$ is added, not multiplied.",
     "ok": false
    },
    {
     "t": "subtract $4$ from both sides",
     "fb": "Undo the addition before the division.",
     "ok": true
    },
    {
     "t": "subtract $9$ from the $x$ side only",
     "fb": "Both sides must change.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\dfrac{x}{6} = 5$, so $x = 30$",
     "r": "Subtract, then multiply."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e1-s-m3",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student writes $-3(x - 5) = -3x - 15$. What is right?",
   "opts": [
    {
     "t": "$-3x + 15$",
     "fb": "$-3 \\times (-5) = +15$.",
     "ok": true
    },
    {
     "t": "$-3x - 5$",
     "fb": "The $-3$ multiplies both terms.",
     "ok": false
    },
    {
     "t": "$3x - 15$",
     "fb": "The sign of $3x$ is negative.",
     "ok": false
    },
    {
     "t": "$-3x - 15$",
     "fb": "A negative times a negative is positive.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$-3 \\cdot x + (-3)(-5)$",
     "r": "Multiply each term."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  }
 ]
};
