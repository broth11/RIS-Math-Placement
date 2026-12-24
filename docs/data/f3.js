window.UNITS=window.UNITS||{};
window.UNITS.f3={
 "id": "f3",
 "no": 3,
 "title": "Solving Linear Inequalities",
 "pages": [
  {
   "n": 1,
   "title": "Writing and graphing inequalities",
   "skills": "Writing and graphing inequalities",
   "topic": "Inequalities",
   "uses": [],
   "goal": "Turn words into inequalities and show the solutions on a number line.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f3-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "On a number line, an open circle at $3$ means",
     "opts": [
      {
       "t": "there are no solutions",
       "fb": "The shading shows the solutions.",
       "ok": false
      },
      {
       "t": "$3$ is the only solution",
       "fb": "An inequality has many solutions.",
       "ok": false
      },
      {
       "t": "$3$ is a solution",
       "fb": "A closed circle shows that.",
       "ok": false
      },
      {
       "t": "$3$ is not a solution",
       "fb": "Open circles go with $<$ and $>$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[nl 0 8 1 | (3,oo)]]",
       "c": "The graph of x > 3. The number 3 itself is not included."
      },
      {
       "w": "Open circle: the end value is left out",
       "r": "Recall the graph symbols."
      }
     ],
     "marks": 1
    },
    {
     "id": "f3-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which inequality says \"you must be at least $12$ years old\"?",
     "opts": [
      {
       "t": "$a > 12$",
       "fb": "This leaves out $12$.",
       "ok": false
      },
      {
       "t": "$a \\ge 12$",
       "fb": "\"At least\" includes $12$.",
       "ok": true
      },
      {
       "t": "$a \\le 12$",
       "fb": "This means at most $12$.",
       "ok": false
      },
      {
       "t": "$a < 12$",
       "fb": "This means under $12$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl 8 16 1 | [12,oo)]]",
       "c": "The closed circle shows that 12 is included."
      },
      {
       "w": "At least $12$ means $12$ or more",
       "r": "Translate the phrase."
      }
     ],
     "marks": 1
    },
    {
     "id": "f3-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student graphs $x < -2$ by shading to the right of $-2$. What is wrong?",
     "opts": [
      {
       "t": "Numbers less than $-2$ are to the left",
       "fb": "For example $-3 < -2$.",
       "ok": true
      },
      {
       "t": "The circle should be closed",
       "fb": "$-2$ is not included.",
       "ok": false
      },
      {
       "t": "Negative numbers cannot be graphed",
       "fb": "Every real number has a place.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "Test $0$: $0 < -2$ is false.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl -6 4 1 | (-oo,-2)]]",
       "c": "The graph of x < −2."
      },
      {
       "w": "$-3 < -2$ is true and $0 < -2$ is false",
       "r": "Test a point on each side."
      }
     ],
     "marks": 1
    },
    {
     "id": "f3-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "From words",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an inequality for \"a number $n$ decreased by $4$ is more than $9$\".",
       "sol": [
        {
         "w": "$n - 4 > 9$",
         "r": "\"Decreased by\" means subtract.",
         "m": "M1"
        },
        {
         "w": "Strict, because \"more than\" excludes $9$",
         "r": "Choose the sign from the words.",
         "m": "A1"
        }
       ],
       "ans": "$n - 4 > 9$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Is $13$ a solution?",
       "sol": [
        {
         "w": "$13 - 4 = 9$, which is not more than $9$",
         "r": "Put $13$ into the inequality.",
         "m": "A1"
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 3
    },
    {
     "id": "f3-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Read a graph",
     "stem": "[[nl -6 6 | (-oo,4]]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the inequality shown, using $x$.",
       "sol": [
        {
         "w": "Closed circle at $4$ and shading to the left",
         "r": "Read the end and the direction.",
         "m": "M1"
        },
        {
         "w": "$x \\le 4$",
         "r": "Write the inequality.",
         "m": "A1"
        }
       ],
       "ans": "$x \\le 4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A lift carries at most $630$ kg. It already holds $185$ kg. Write an inequality for the extra mass $m$.",
       "sol": [
        {
         "w": "$185 + m \\le 630$",
         "r": "\"At most\" means less than or equal to.",
         "m": "M1"
        },
        {
         "w": "Also $m \\ge 0$",
         "r": "A mass cannot be negative.",
         "m": "R1"
        }
       ],
       "ans": "$185 + m \\le 630$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f3-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two conditions",
     "stem": "A parcel is accepted if its mass $m$ kg is more than $0$ and no more than $20$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write this as two inequalities.",
       "sol": [
        {
         "w": "$m > 0$",
         "r": "Turn \"more than $0$\" into a symbol.",
         "m": "A1"
        },
        {
         "w": "$m \\le 20$",
         "r": "Turn \"no more than $20$\" into a symbol.",
         "m": "A1"
        },
        {
         "f": "[[nl -4 24 4 | (0,20]]]",
         "c": "0 is not included and 20 is included."
        }
       ],
       "ans": "$m > 0$ and $m \\le 20$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many whole-number masses are accepted?",
       "sol": [
        {
         "w": "Whole numbers from $1$ to $20$",
         "r": "Leave out $0$ and keep $20$.",
         "m": "M1"
        },
        {
         "w": "$20$",
         "r": "Count them.",
         "m": "A1"
        }
       ],
       "ans": "$20$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 2,
   "title": "Inequalities with addition or subtraction",
   "skills": "Solving inequalities using addition or subtraction",
   "topic": "Inequalities",
   "uses": [
    1,
    "f1.1"
   ],
   "goal": "Add or subtract the same number on both sides; the sign stays the same.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f3-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To solve $x - \\dfrac{3}{4} > 2$,",
     "opts": [
      {
       "t": "add $\\dfrac34$ to both sides",
       "fb": "This undoes the subtraction.",
       "ok": true
      },
      {
       "t": "subtract $\\dfrac34$ from both sides",
       "fb": "That makes $x - \\tfrac32$.",
       "ok": false
      },
      {
       "t": "reverse the sign",
       "fb": "Adding never reverses the sign.",
       "ok": false
      },
      {
       "t": "multiply both sides by $\\dfrac34$",
       "fb": "The $\\tfrac34$ is not multiplying $x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x > 2 + \\dfrac34$",
       "r": "Undo the subtraction."
      }
     ],
     "marks": 1
    },
    {
     "id": "f3-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What happens to the inequality sign when you subtract a negative number from both sides?",
     "opts": [
      {
       "t": "It disappears",
       "fb": "The inequality must be kept.",
       "ok": false
      },
      {
       "t": "It stays the same",
       "fb": "Only multiplying or dividing by a negative reverses it.",
       "ok": true
      },
      {
       "t": "It becomes an equals sign",
       "fb": "The relation is still an inequality.",
       "ok": false
      },
      {
       "t": "It reverses",
       "fb": "Reversal is not caused by adding or subtracting.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Adding or subtracting keeps the order",
       "r": "Recall the property."
      }
     ],
     "marks": 1
    },
    {
     "id": "f3-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $5 < x + 8$ and writes $x < -3$. What went wrong?",
     "opts": [
      {
       "t": "$8$ should be added",
       "fb": "Subtract $8$ to undo $+8$.",
       "ok": false
      },
      {
       "t": "Nothing went wrong",
       "fb": "Test $x = 0$: $5 < 8$ is true.",
       "ok": false
      },
      {
       "t": "The sides were swapped without turning the sign: $x > -3$",
       "fb": "$-3 < x$ means $x > -3$.",
       "ok": true
      },
      {
       "t": "The answer should be $x > 13$",
       "fb": "$5 - 8 = -3$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl -8 4 1 | (-3,oo)]]",
       "c": "The graph of x > −3."
      },
      {
       "w": "$5 - 8 < x$, so $x > -3$",
       "r": "Read the inequality from the variable's side."
      }
     ],
     "marks": 1
    },
    {
     "id": "f3-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One step",
     "stem": "Solve and graph each inequality.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$x + 6 \\le 2$",
       "sol": [
        {
         "w": "$x \\le 2 - 6$",
         "r": "Subtract $6$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$x \\le -4$",
         "r": "Work out the right side.",
         "m": "A1"
        },
        {
         "f": "[[nl -8 2 1 | (-oo,-4]]]",
         "c": ""
        }
       ],
       "ans": "$x \\le -4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$y - 9 > -5$",
       "sol": [
        {
         "w": "$y > -5 + 9$",
         "r": "Add $9$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$y > 4$",
         "r": "Work out the right side.",
         "m": "A1"
        },
        {
         "f": "[[nl 0 9 1 | (4,oo)]]",
         "c": ""
        }
       ],
       "ans": "$y > 4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f3-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Fractions and decimals",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $-2.6 \\ge n - 4.1$.",
       "sol": [
        {
         "w": "$-2.6 + 4.1 \\ge n$",
         "r": "Add $4.1$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$n \\le 1.5$",
         "r": "Write the variable first.",
         "m": "A1"
        },
        {
         "f": "[[nl -1 4 0.5 | (-oo,1.5]]]",
         "c": ""
        }
       ],
       "ans": "$n \\le 1.5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $p + \\dfrac{2}{3} < \\dfrac{1}{4}$.",
       "sol": [
        {
         "w": "$p < \\dfrac14 - \\dfrac23$",
         "r": "Subtract $\\tfrac23$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$p < -\\dfrac{5}{12}$",
         "r": "Use twelfths.",
         "m": "A1"
        }
       ],
       "ans": "$p < -\\dfrac{5}{12}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f3-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A budget",
     "stem": "You have $500$ baht. You have spent $285$ baht and want to keep at least $60$ baht for the bus.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write and solve an inequality for the extra amount $s$ you can spend.",
       "sol": [
        {
         "w": "$285 + s + 60 \\le 500$",
         "r": "All the spending and the bus money fit inside $500$.",
         "m": "M1"
        },
        {
         "w": "$s + 345 \\le 500$",
         "r": "Add the known amounts.",
         "m": "M1"
        },
        {
         "w": "$s \\le 155$",
         "r": "Subtract $345$ from both sides.",
         "m": "A1"
        },
        {
         "f": "[[nl 0 200 20 | [0,155]]]",
         "c": "The extra amount cannot be negative."
        }
       ],
       "ans": "$s \\le 155$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Can you buy something for $160$ baht?",
       "sol": [
        {
         "w": "No, because $160 > 155$",
         "r": "Compare with the limit.",
         "m": "A1"
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Inequalities with multiplication or division",
   "skills": "Solving inequalities using multiplication or division",
   "topic": "Inequalities",
   "uses": [
    2
   ],
   "goal": "Multiply or divide both sides, reversing the sign when the number is negative.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f3-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "When do you reverse the inequality sign?",
     "opts": [
      {
       "t": "When the answer is negative",
       "fb": "The sign of the answer does not matter.",
       "ok": false
      },
      {
       "t": "When dividing by a positive number",
       "fb": "Order is kept.",
       "ok": false
      },
      {
       "t": "When subtracting a number",
       "fb": "Order is kept.",
       "ok": false
      },
      {
       "t": "When multiplying or dividing both sides by a negative number",
       "fb": "Negation reverses order.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$2 < 3$ but $-2 > -3$",
       "r": "Test with two numbers."
      }
     ],
     "marks": 1
    },
    {
     "id": "f3-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To solve $-\\dfrac{x}{4} \\ge 3$,",
     "opts": [
      {
       "t": "add $4$ to both sides",
       "fb": "The $4$ is dividing.",
       "ok": false
      },
      {
       "t": "multiply both sides by $-4$ and keep the sign",
       "fb": "Multiplying by a negative reverses it.",
       "ok": false
      },
      {
       "t": "multiply both sides by $-4$ and reverse the sign",
       "fb": "This gives $x \\le -12$.",
       "ok": true
      },
      {
       "t": "multiply both sides by $4$",
       "fb": "Then the left side is still negative.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl -16 -8 1 | (-oo,-12]]]",
       "c": "The solution is x ≤ −12."
      },
      {
       "w": "$x \\le -12$",
       "r": "Multiply by $-4$ and turn the sign."
      }
     ],
     "marks": 1
    },
    {
     "id": "f3-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $5x < -20$ and writes $x > -4$. What is wrong?",
     "opts": [
      {
       "t": "Dividing by positive $5$ does not reverse the sign",
       "fb": "The answer is $x < -4$.",
       "ok": true
      },
      {
       "t": "$-20 \\div 5$ is $4$",
       "fb": "It is $-4$.",
       "ok": false
      },
      {
       "t": "The sign must reverse because $-20$ is negative",
       "fb": "Only the number you divide by matters.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "Test $x = 0$: $0 < -20$ is false.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl -8 0 1 | (-oo,-4)]]",
       "c": "The graph of x < −4. For example, 5(−5) = −25 is less than −20."
      },
      {
       "w": "$x < -4$",
       "r": "Divide by $5$ and keep the sign."
      }
     ],
     "marks": 1
    },
    {
     "id": "f3-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One step",
     "stem": "Solve each inequality.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$6x \\le 42$",
       "sol": [
        {
         "w": "$x \\le 42 \\div 6$",
         "r": "Divide both sides by $6$.",
         "m": "M1"
        },
        {
         "w": "$x \\le 7$",
         "r": "Keep the sign, since $6 > 0$.",
         "m": "A1"
        },
        {
         "f": "[[nl 2 10 1 | (-oo,7]]]",
         "c": ""
        }
       ],
       "ans": "$x \\le 7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$-3y < 18$",
       "sol": [
        {
         "w": "$y > 18 \\div (-3)$",
         "r": "Divide by $-3$ and reverse the sign.",
         "m": "M1"
        },
        {
         "w": "$y > -6$",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "f": "[[nl -9 0 1 | (-6,oo)]]",
         "c": ""
        }
       ],
       "ans": "$y > -6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f3-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Fraction coefficients",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $-\\dfrac{2}{5}w > 8$.",
       "sol": [
        {
         "w": "$w < 8 \\times \\left(-\\dfrac52\\right)$",
         "r": "Multiply by the reciprocal and reverse the sign.",
         "m": "M1"
        },
        {
         "w": "$w < -20$",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "f": "[[nl -26 -14 2 | (-oo,-20)]]",
         "c": ""
        }
       ],
       "ans": "$w < -20$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $\\dfrac{m}{-1.5} \\le -4$.",
       "sol": [
        {
         "w": "$m \\ge (-4)(-1.5)$",
         "r": "Multiply by $-1.5$ and reverse the sign.",
         "m": "M1"
        },
        {
         "w": "$m \\ge 6$",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "f": "[[nl 2 11 1 | [6,oo)]]",
         "c": ""
        }
       ],
       "ans": "$m \\ge 6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f3-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A letter as coefficient",
     "stem": "Let $a < 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $ax > 6a$ for $x$.",
       "sol": [
        {
         "w": "$x < 6$",
         "r": "Divide by $a$ and reverse the sign, since $a < 0$.",
         "m": "M1"
        },
        {
         "w": "Check with $a = -1$, $x = 0$: $0 > -6$ is true",
         "r": "Test a value.",
         "m": "A1"
        }
       ],
       "ans": "$x < 6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What would the answer be if $a > 0$?",
       "sol": [
        {
         "w": "$x > 6$",
         "r": "Divide by $a$ and keep the sign.",
         "m": "M1"
        },
        {
         "w": "The sign of the coefficient decides the direction",
         "r": "State the rule.",
         "m": "R1"
        }
       ],
       "ans": "$x > 6$"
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
   "title": "Multi-step inequalities",
   "skills": "Solving multi-step inequalities",
   "topic": "Inequalities",
   "uses": [
    3,
    "f1.2"
   ],
   "goal": "Solve like an equation, watching for a negative multiplier and for special cases.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f3-p4-m1",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Solving $2(x + 1) > 2x - 3$ leads to $2 > -3$. The solution is",
     "opts": [
      {
       "t": "no solution",
       "fb": "The statement is true, not false.",
       "ok": false
      },
      {
       "t": "$x > -3$",
       "fb": "The $x$ terms cancel.",
       "ok": false
      },
      {
       "t": "all real numbers",
       "fb": "The statement is true for every $x$.",
       "ok": true
      },
      {
       "t": "$x = 2$",
       "fb": "There is no single value.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[nl -4 4 1 | (-oo,oo)]]",
       "c": "Every number on the line is a solution."
      },
      {
       "w": "A true statement means every $x$ works",
       "r": "Read the final statement."
      }
     ],
     "marks": 1
    },
    {
     "id": "f3-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To solve $7 - 3x \\ge 19$,",
     "opts": [
      {
       "t": "divide both sides by $7$",
       "fb": "The $7$ is added, not multiplied.",
       "ok": false
      },
      {
       "t": "subtract $7$ from both sides",
       "fb": "This isolates the $x$ term.",
       "ok": true
      },
      {
       "t": "add $3x$ only to the left",
       "fb": "Both sides must change.",
       "ok": false
      },
      {
       "t": "reverse the sign first",
       "fb": "Reverse only when dividing by $-3$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$-3x \\ge 12$, so $x \\le -4$",
       "r": "Subtract $7$, then divide by $-3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f3-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student expands $-2(x - 5) < 4$ as $-2x - 10 < 4$. What is wrong?",
     "opts": [
      {
       "t": "$-2 \\times x = 2x$",
       "fb": "The product is $-2x$.",
       "ok": false
      },
      {
       "t": "$-2 \\times (-5) = 10$",
       "fb": "The correct line is $-2x + 10 < 4$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "A negative times a negative is positive.",
       "ok": false
      },
      {
       "t": "The sign must reverse when expanding",
       "fb": "Expanding does not change the inequality.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$-2x + 10 < 4$, so $x > 3$",
       "r": "Multiply out with signs, then solve."
      }
     ],
     "marks": 1
    },
    {
     "id": "f3-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two steps",
     "stem": "Solve each inequality.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$4x - 7 > 13$",
       "sol": [
        {
         "w": "$4x > 20$",
         "r": "Add $7$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$x > 5$",
         "r": "Divide by $4$.",
         "m": "A1"
        },
        {
         "f": "[[nl 1 10 1 | (5,oo)]]",
         "c": ""
        }
       ],
       "ans": "$x > 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac{n}{-2} + 3 \\le 8$",
       "sol": [
        {
         "w": "$\\dfrac{n}{-2} \\le 5$",
         "r": "Subtract $3$.",
         "m": "M1"
        },
        {
         "w": "$n \\ge -10$",
         "r": "Multiply by $-2$ and reverse the sign.",
         "m": "A1"
        },
        {
         "f": "[[nl -14 -4 1 | [-10,oo)]]",
         "c": ""
        }
       ],
       "ans": "$n \\ge -10$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f3-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Variables on both sides",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $5(x - 2) \\ge 8x + 11$.",
       "sol": [
        {
         "w": "$5x - 10 \\ge 8x + 11$",
         "r": "Multiply out the bracket.",
         "m": "M1"
        },
        {
         "w": "$-3x \\ge 21$",
         "r": "Subtract $8x$ and add $10$.",
         "m": "M1"
        },
        {
         "w": "$x \\le -7$",
         "r": "Divide by $-3$ and reverse the sign.",
         "m": "A1"
        },
        {
         "f": "[[nl -12 -2 1 | (-oo,-7]]]",
         "c": ""
        }
       ],
       "ans": "$x \\le -7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $3(2x + 1) < 6x - 4$.",
       "sol": [
        {
         "w": "$6x + 3 < 6x - 4$, so $3 < -4$",
         "r": "Multiply out and subtract $6x$.",
         "m": "M1"
        },
        {
         "w": "No solution",
         "r": "The statement is false for every $x$.",
         "m": "A1"
        }
       ],
       "ans": "No solution"
      }
     ],
     "marks": 5
    },
    {
     "id": "f3-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Letters",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $3x + c \\le x + 7c$ for $x$ in terms of $c$.",
       "sol": [
        {
         "w": "$3x - x \\le 7c - c$",
         "r": "Collect $x$ on one side and $c$ on the other.",
         "m": "M1"
        },
        {
         "w": "$2x \\le 6c$",
         "r": "Combine like terms on each side.",
         "m": "M1"
        },
        {
         "w": "$x \\le 3c$",
         "r": "Divide by $2$.",
         "m": "A1"
        }
       ],
       "ans": "$x \\le 3c$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which value of $k$ does $kx + 2 > 4x + 2$ have no solution?",
       "sol": [
        {
         "w": "$(k - 4)x > 0$",
         "r": "Collect the $x$ terms.",
         "m": "M1"
        },
        {
         "w": "$k = 4$, because $0 > 0$ is false",
         "r": "The coefficient must vanish.",
         "m": "R1"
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
   "n": 5,
   "title": "Linear inequalities in two variables",
   "skills": "Graphing linear inequalities in two variables",
   "topic": "Inequalities",
   "uses": [
    4,
    "f2.3"
   ],
   "goal": "Draw the boundary line, decide solid or dashed, and shade the side that works.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f3-p5-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The boundary of $y \\ge 2x - 1$ is drawn",
     "opts": [
      {
       "t": "as two lines",
       "fb": "There is one boundary.",
       "ok": false
      },
      {
       "t": "not at all",
       "fb": "The line separates the two sides.",
       "ok": false
      },
      {
       "t": "dashed",
       "fb": "Dashed lines are for $<$ and $>$.",
       "ok": false
      },
      {
       "t": "solid",
       "fb": "Points on the line satisfy $\\ge$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | half 2,-1 >=]]",
       "c": "The line is solid because points on it are solutions."
      },
      {
       "w": "$\\ge$ includes the line",
       "r": "Match the sign with the line style."
      }
     ],
     "marks": 1
    },
    {
     "id": "f3-p5-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To decide which side of $3x + 2y < 6$ to shade,",
     "opts": [
      {
       "t": "shade the side with the larger numbers",
       "fb": "Test a point instead.",
       "ok": false
      },
      {
       "t": "shade both sides",
       "fb": "Only one side works.",
       "ok": false
      },
      {
       "t": "test $(0, 0)$ in the inequality",
       "fb": "$0 < 6$ is true, so shade the side with the origin.",
       "ok": true
      },
      {
       "t": "always shade below",
       "fb": "The side depends on the inequality.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 6 -3 5 | grid | half -1.5,3 < | pt 0,0 sw (0, 0)]]",
       "c": "(0, 0) makes 0 < 6 true, so the side with (0, 0) is shaded."
      },
      {
       "w": "$3(0) + 2(0) = 0 < 6$",
       "r": "Test a point not on the line."
      }
     ],
     "marks": 1
    },
    {
     "id": "f3-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student rewrites $-y > x - 3$ as $y > -x + 3$. What is wrong?",
     "opts": [
      {
       "t": "$x$ keeps its sign",
       "fb": "Every term is divided by $-1$.",
       "ok": false
      },
      {
       "t": "Dividing by $-1$ reverses the sign: $y < -x + 3$",
       "fb": "The inequality must turn.",
       "ok": true
      },
      {
       "t": "The $3$ should be $-3$",
       "fb": "$-3 \\div (-1) = 3$.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "Test $(0, 0)$: $0 > 3$ is false.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | half -1,3 <]]",
       "c": "The solutions are below the line y = −x + 3."
      },
      {
       "w": "$y < -x + 3$",
       "r": "Divide by $-1$ and turn the sign."
      }
     ],
     "marks": 1
    },
    {
     "id": "f3-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Is it a solution",
     "stem": "The inequality is $y > x - 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is $(3, 0)$ a solution?",
       "sol": [
        {
         "w": "$0 > 3 - 4 = -1$",
         "r": "Substitute the point.",
         "m": "M1"
        },
        {
         "w": "Yes",
         "r": "The statement is true.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 8 -5 4 | grid | half 1,-4 > | pt 3,0 n (3, 0)]]",
         "c": "(3, 0) is in the shaded region."
        }
       ],
       "ans": "Yes"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is $(5, 1)$ a solution?",
       "sol": [
        {
         "w": "$1 > 5 - 4 = 1$ is false",
         "r": "Substitute the point.",
         "m": "M1"
        },
        {
         "w": "No, it lies on the dashed line",
         "r": "A strict sign leaves out the line.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 8 -5 4 | grid | half 1,-4 > | pt 5,1 e (5, 1)]]",
         "c": "(5, 1) is on the dashed line, so it is not included."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 4
    },
    {
     "id": "f3-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Read the graph",
     "stem": "[[plot -6 6 -4.5 4.5 | grid | half 1,-1 >= | @ 0,-1 2,1]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the inequality shown.",
       "sol": [
        {
         "w": "Line: $y = x - 1$",
         "r": "Use the two marked points.",
         "m": "M1"
        },
        {
         "w": "Solid line, shaded above",
         "r": "Read the style and the side.",
         "m": "M1"
        },
        {
         "w": "$y \\ge x - 1$",
         "r": "Write the inequality.",
         "m": "A1"
        }
       ],
       "ans": "$y \\ge x - 1$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f3-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A constraint",
     "stem": "Tickets cost $80$ baht for students and $150$ baht for adults. A group can spend at most $1200$ baht.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an inequality for $s$ students and $a$ adults.",
       "sol": [
        {
         "w": "$80s + 150a \\le 1200$",
         "r": "Total cost is at most the budget.",
         "m": "M1"
        },
        {
         "w": "With $s \\ge 0$, $a \\ge 0$",
         "r": "Counts cannot be negative.",
         "m": "A1"
        }
       ],
       "ans": "$80s + 150a \\le 1200$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "If $4$ adults go, what is the largest number of students?",
       "sol": [
        {
         "w": "$80s + 600 \\le 1200$",
         "r": "Substitute $a = 4$.",
         "m": "M1"
        },
        {
         "w": "$s \\le 7.5$",
         "r": "Subtract $600$ and divide by $80$.",
         "m": "M1"
        },
        {
         "w": "$7$ students",
         "r": "Round down to a whole number.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 18 0 10 | half -0.5333,8 <= | ha 4 | pt 7,4 n (7, 4) | xl students s | yl adults a]]",
         "c": "Along the dashed line a = 4, the last whole number inside the region is s = 7."
        }
       ],
       "ans": "$7$"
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
   "id": "f3-a-s-m1",
   "type": "mcq",
   "kind": "From words",
   "stem": "Which inequality says \"a ride takes at most $15$ people\", where $p$ is the number of people?",
   "opts": [
    {
     "t": "$p < 15$",
     "fb": "This leaves out $15$.",
     "ok": false
    },
    {
     "t": "$p > 15$",
     "fb": "This means more than $15$.",
     "ok": false
    },
    {
     "t": "$p \\le 15$",
     "fb": "\"At most\" includes $15$ and anything less.",
     "ok": true
    },
    {
     "t": "$p \\ge 15$",
     "fb": "This means at least $15$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[nl 9 17 1 | (-oo,15]]]",
     "c": "The closed circle shows that 15 is allowed."
    },
    {
     "w": "At most $15$ means $15$ or fewer",
     "r": "Translate the phrase."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f3-a-s-m2",
   "type": "mcq",
   "kind": "Solve by subtracting",
   "stem": "The solution of $x + 9 < 4$ is",
   "opts": [
    {
     "t": "$x < -5$",
     "fb": "Subtract $9$ from both sides.",
     "ok": true
    },
    {
     "t": "$x < 5$",
     "fb": "$4 - 9$ is negative.",
     "ok": false
    },
    {
     "t": "$x < 13$",
     "fb": "Subtract $9$. Do not add it.",
     "ok": false
    },
    {
     "t": "$x > -5$",
     "fb": "Adding or subtracting does not reverse the sign.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x < 4 - 9$",
     "r": "Subtract $9$ from both sides."
    },
    {
     "w": "$x < -5$",
     "r": "Work out the difference."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f3-a-s-m3",
   "type": "mcq",
   "kind": "Divide by a negative",
   "stem": "The solution of $-5x > 35$ is",
   "opts": [
    {
     "t": "$x < 7$",
     "fb": "$35 \\div (-5)$ is negative.",
     "ok": false
    },
    {
     "t": "$x > 40$",
     "fb": "Divide by $-5$. Do not add $5$.",
     "ok": false
    },
    {
     "t": "$x > -7$",
     "fb": "The sign must reverse.",
     "ok": false
    },
    {
     "t": "$x < -7$",
     "fb": "Dividing by a negative reverses the sign.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$x < \\dfrac{35}{-5}$",
     "r": "Divide both sides by $-5$ and reverse the sign."
    },
    {
     "w": "$x < -7$",
     "r": "Work out the quotient."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f3-a-s-m4",
   "type": "mcq",
   "kind": "Two steps",
   "stem": "The solution of $2x + 7 > 1$ is",
   "opts": [
    {
     "t": "$x > -12$",
     "fb": "Divide $-6$ by $2$.",
     "ok": false
    },
    {
     "t": "$x > 4$",
     "fb": "Subtract $7$ from $1$. Do not add it.",
     "ok": false
    },
    {
     "t": "$x > -3$",
     "fb": "Subtract $7$, then divide by $2$.",
     "ok": true
    },
    {
     "t": "$x < -3$",
     "fb": "Dividing by a positive number keeps the sign.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$2x > -6$",
     "r": "Subtract $7$ from both sides."
    },
    {
     "w": "$x > -3$",
     "r": "Divide both sides by $2$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f3-a-s-m5",
   "type": "mcq",
   "kind": "Test a point",
   "stem": "Which point is a solution of $y > 3x - 1$?",
   "opts": [
    {
     "t": "$(1, 1)$",
     "fb": "$1 > 2$ is false.",
     "ok": false
    },
    {
     "t": "$(0, 0)$",
     "fb": "$0 > -1$ is true.",
     "ok": true
    },
    {
     "t": "$(2, 3)$",
     "fb": "$3 > 5$ is false.",
     "ok": false
    },
    {
     "t": "$(0, -2)$",
     "fb": "$-2 > -1$ is false.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -5 5 -5 5 | grid | half 3,-1 > | pt 0,0 nw (0, 0)]]",
     "c": "The shaded region holds the solutions."
    },
    {
     "w": "$0 > 3(0) - 1$ is true",
     "r": "Put the coordinates into the inequality."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f3-a-s-f1",
   "type": "frq",
   "level": "Basic",
   "title": "A weight limit",
   "stem": "A lift can carry no more than $400$ kg.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an inequality for the weight $w$ in kilograms that the lift can carry.",
     "sol": [
      {
       "w": "\"No more than\" means less than or equal to",
       "r": "Choose the sign from the words.",
       "m": "M1"
      },
      {
       "w": "$w \\le 400$",
       "r": "Write the inequality.",
       "m": "A1"
      }
     ],
     "ans": "$w \\le 400$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Graph the inequality on a number line.",
     "sol": [
      {
       "w": "Use a closed circle at $400$",
       "r": "$400$ is allowed.",
       "m": "M1"
      },
      {
       "w": "[[nl 100 600 100 | (-oo,400]]]",
       "r": "Shade to the left of 400.",
       "m": "A1"
      }
     ],
     "ans": "Closed circle at $400$, shaded to the left"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f3-a-s-f2",
   "type": "frq",
   "level": "Basic",
   "title": "Solve and graph",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $x + 8 \\le 3$ and graph the solution.",
     "sol": [
      {
       "w": "$x \\le 3 - 8$",
       "r": "Subtract $8$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$x \\le -5$",
       "r": "Work out the difference.",
       "m": "A1"
      },
      {
       "w": "[[nl -10 2 1 | (-oo,-5]]]",
       "r": "Use a closed circle at −5 and shade to the left.",
       "m": "A1"
      }
     ],
     "ans": "$x \\le -5$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f3-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A negative divisor",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $-\\dfrac{x}{4} \\ge 3$ and graph the solution.",
     "sol": [
      {
       "w": "$x \\le 3 \\cdot (-4)$",
       "r": "Multiply both sides by $-4$ and reverse the sign.",
       "m": "M1"
      },
      {
       "w": "$x \\le -12$",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "w": "[[nl -18 -6 2 | (-oo,-12]]]",
       "r": "Use a closed circle at −12 and shade to the left.",
       "m": "A1"
      }
     ],
     "ans": "$x \\le -12$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f3-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Variables on both sides",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $5 - 2(x + 1) \\le 4x - 9$.",
     "sol": [
      {
       "w": "$3 - 2x \\le 4x - 9$",
       "r": "Expand the bracket and collect the numbers.",
       "m": "M1"
      },
      {
       "w": "$12 \\le 6x$",
       "r": "Add $2x$ and $9$ to both sides.",
       "m": "M1"
      },
      {
       "w": "$x \\ge 2$",
       "r": "Divide both sides by $6$.",
       "m": "A1"
      }
     ],
     "ans": "$x \\ge 2$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f3-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Graph the region",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Graph $y \\le 2x - 3$.",
     "sol": [
      {
       "w": "Draw the line $y = 2x - 3$ through $(0, -3)$ and $(2, 1)$",
       "r": "Plot the intercept and use the slope.",
       "m": "M1"
      },
      {
       "w": "Make the line solid",
       "r": "The sign includes equality.",
       "m": "A1"
      },
      {
       "w": "[[plot -5 6 -6 5 | grid | half 2,-3 <= | pt 0,-3 w (0, −3) | pt 2,1 e (2, 1)]]",
       "r": "Shade below the line. Check with (0, 0): 0 ≤ −3 is false, so that side is not shaded.",
       "m": "A1"
      }
     ],
     "ans": "Solid line, shaded below"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f3-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A gym budget",
   "stem": "A gym charges a joining fee of $500$ baht and then $300$ baht a month. Kai can spend at most $2600$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an inequality for the number of months $m$.",
     "sol": [
      {
       "w": "$500 + 300m$",
       "r": "Add the fee to the monthly cost.",
       "m": "M1"
      },
      {
       "w": "$500 + 300m \\le 2600$",
       "r": "\"At most\" means less than or equal to.",
       "m": "A1"
      }
     ],
     "ans": "$500 + 300m \\le 2600$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve the inequality.",
     "sol": [
      {
       "w": "$300m \\le 2100$",
       "r": "Subtract $500$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$m \\le 7$",
       "r": "Divide both sides by $300$.",
       "m": "A1"
      }
     ],
     "ans": "$m \\le 7$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Graph the solution on a number line and say what the greatest number of months is.",
     "sol": [
      {
       "w": "[[nl 0 10 1 | [0,7]]]",
       "r": "The number of months cannot be negative.",
       "m": "A1"
      },
      {
       "w": "$7$ months",
       "r": "Read the largest value shaded.",
       "m": "A1"
      }
     ],
     "ans": "$7$ months"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2,
    4
   ],
   "calc": false
  },
  {
   "id": "f3-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Snacks",
   "stem": "Juice costs $20$ baht and a sandwich costs $35$ baht. Ana spends at most $280$ baht on $x$ juices and $y$ sandwiches.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an inequality.",
     "sol": [
      {
       "w": "$20x + 35y$",
       "r": "Add the cost of each kind.",
       "m": "M1"
      },
      {
       "w": "$20x + 35y \\le 280$",
       "r": "\"At most\" means less than or equal to.",
       "m": "A1"
      }
     ],
     "ans": "$20x + 35y \\le 280$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Graph the solutions for $x \\ge 0$ and $y \\ge 0$.",
     "sol": [
      {
       "w": "Intercepts $(14, 0)$ and $(0, 8)$",
       "r": "Set one variable to zero at a time.",
       "m": "M1"
      },
      {
       "w": "[[plot 0 16 0 10 | grid | under 8-4*x/7 ; 0 14 | seg 0,8 14,0 | pt 14,0 n (14, 0) | pt 0,8 ne (0, 8) | xl juices | yl sandwiches]]",
       "r": "Join them with a solid line and shade below.",
       "m": "A1"
      }
     ],
     "ans": "Shaded triangle under the line"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Can Ana buy $6$ juices and $4$ sandwiches? Show why.",
     "sol": [
      {
       "w": "$20(6) + 35(4) = 260$",
       "r": "Put the numbers into the left side.",
       "m": "M1"
      },
      {
       "w": "Yes, because $260 \\le 280$",
       "r": "Compare with the limit.",
       "m": "R1"
      }
     ],
     "ans": "Yes"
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
   "id": "f3-b-s-m1",
   "type": "mcq",
   "kind": "Read the graph",
   "stem": "Which inequality is shown on the number line?\n\n[[nl -6 6 1 | [-2,oo)]]",
   "opts": [
    {
     "t": "$x < -2$",
     "fb": "That shading goes left and leaves out $-2$.",
     "ok": false
    },
    {
     "t": "$x \\le -2$",
     "fb": "That shading goes left.",
     "ok": false
    },
    {
     "t": "$x > -2$",
     "fb": "An open circle would show that.",
     "ok": false
    },
    {
     "t": "$x \\ge -2$",
     "fb": "The closed circle includes $-2$ and the shading goes right.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "Closed circle at $-2$, shaded to the right",
     "r": "Read the circle and the direction."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f3-b-s-m2",
   "type": "mcq",
   "kind": "Which is a solution",
   "stem": "Which number is a solution of $n - 6 \\ge -2$?",
   "opts": [
    {
     "t": "$5$",
     "fb": "$5 - 6 = -1$ and $-1 \\ge -2$.",
     "ok": true
    },
    {
     "t": "$3$",
     "fb": "$3 - 6 = -3$, which is less than $-2$.",
     "ok": false
    },
    {
     "t": "$-4$",
     "fb": "$-4 - 6 = -10$, which is less than $-2$.",
     "ok": false
    },
    {
     "t": "$0$",
     "fb": "$0 - 6 = -6$, which is less than $-2$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$n \\ge 4$",
     "r": "Add $6$ to both sides."
    },
    {
     "w": "$5 \\ge 4$",
     "r": "Check each number against $n \\ge 4$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f3-b-s-m3",
   "type": "mcq",
   "kind": "When to reverse",
   "stem": "In which step must you reverse the inequality symbol?",
   "opts": [
    {
     "t": "dividing both sides by $3$",
     "fb": "A positive divisor keeps the symbol.",
     "ok": false
    },
    {
     "t": "adding $-3$ to both sides",
     "fb": "Adding a negative number keeps the symbol.",
     "ok": false
    },
    {
     "t": "dividing both sides by $-3$",
     "fb": "Multiplying or dividing by a negative reverses it.",
     "ok": true
    },
    {
     "t": "subtracting $3$ from both sides",
     "fb": "Adding and subtracting keep the symbol.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$2 < 6$, but dividing by $-2$ gives $-1 > -3$",
     "r": "Test with numbers."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f3-b-s-m4",
   "type": "mcq",
   "kind": "No solution",
   "stem": "Which inequality has no solution?",
   "opts": [
    {
     "t": "$2(x + 3) > 2x + 1$",
     "fb": "It becomes $6 > 1$, which is true for every $x$.",
     "ok": false
    },
    {
     "t": "$2x + 3 < x + 1$",
     "fb": "The solutions are $x < -2$.",
     "ok": false
    },
    {
     "t": "$2(x + 3) < 2x + 1$",
     "fb": "It becomes $6 < 1$, which is false for every $x$.",
     "ok": true
    },
    {
     "t": "$3x < 3$",
     "fb": "The solutions are $x < 1$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$2x + 6 < 2x + 1$",
     "r": "Expand the bracket."
    },
    {
     "w": "$6 < 1$ is false",
     "r": "Subtract $2x$ from both sides."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f3-b-s-m5",
   "type": "mcq",
   "kind": "Name the region",
   "stem": "Which inequality is shown?\n\n[[plot -5 5 -4 6 | grid | half 1,2 <= | pt 0,2 nw (0, 2) | pt -2,0 nw (−2, 0)]]",
   "opts": [
    {
     "t": "$y \\le -x + 2$",
     "fb": "The line rises, so the slope is positive.",
     "ok": false
    },
    {
     "t": "$y \\ge x + 2$",
     "fb": "That shading is above the line.",
     "ok": false
    },
    {
     "t": "$y \\le x + 2$",
     "fb": "The line is solid and the shading is below it.",
     "ok": true
    },
    {
     "t": "$y < x + 2$",
     "fb": "A dashed line would show that.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "The line is $y = x + 2$",
     "r": "Read the slope and intercept."
    },
    {
     "w": "Test $(0, 0)$: $0 \\le 2$ is true",
     "r": "$(0, 0)$ is in the shaded region."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f3-b-s-f1",
   "type": "frq",
   "level": "Basic",
   "title": "Read the temperature",
   "stem": "The number line shows the temperatures $t$, in $^\\circ$C, at which a freezer works safely.\n\n[[nl -8 4 1 | (-oo,-2]]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the inequality shown.",
     "sol": [
      {
       "w": "The circle is closed and the shading goes left",
       "r": "Read the graph.",
       "m": "M1"
      },
      {
       "w": "$t \\le -2$",
       "r": "Write the inequality.",
       "m": "A1"
      }
     ],
     "ans": "$t \\le -2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is the freezer safe at $-2^\\circ$C and at $0^\\circ$C? Explain.",
     "sol": [
      {
       "w": "Safe at $-2^\\circ$C",
       "r": "The closed circle includes $-2$.",
       "m": "A1"
      },
      {
       "w": "Not safe at $0^\\circ$C",
       "r": "$0 > -2$, so $0$ is not shaded.",
       "m": "A1"
      }
     ],
     "ans": "Safe at $-2$, not at $0$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f3-b-s-f2",
   "type": "frq",
   "level": "Basic",
   "title": "Saving for a game",
   "stem": "Ploy has $250$ baht and needs at least $600$ baht for a game.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write and solve an inequality for the amount $a$ she must still save.",
     "sol": [
      {
       "w": "$250 + a \\ge 600$",
       "r": "\"At least\" means greater than or equal to.",
       "m": "M1"
      },
      {
       "w": "$a \\ge 600 - 250$",
       "r": "Subtract $250$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$a \\ge 350$ baht",
       "r": "Work out the difference.",
       "m": "A1"
      }
     ],
     "ans": "$a \\ge 350$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f3-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Find the mistake",
   "stem": "A student solves $-6x < 42$ and writes $x < -7$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Explain the mistake, solve correctly and graph the solution.",
     "sol": [
      {
       "w": "The symbol must reverse when dividing by $-6$",
       "r": "Name the rule that was missed.",
       "m": "R1"
      },
      {
       "w": "$x > -7$",
       "r": "Divide by $-6$ and reverse the symbol.",
       "m": "A1"
      },
      {
       "w": "[[nl -12 0 1 | (-7,oo)]]",
       "r": "Use an open circle at −7 and shade to the right.",
       "m": "A1"
      }
     ],
     "ans": "$x > -7$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f3-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A fenced pen",
   "stem": "A rectangular pen is $6$ m longer than it is wide. You have at most $48$ m of fence.\n\n[[geo auto 300 170 | poly 0,0 9,0 9,3 0,3 | side 9,0 0,0 w + 6 | side 9,3 9,0 w]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an inequality for the width $w$.",
     "sol": [
      {
       "w": "$2w + 2(w + 6)$",
       "r": "The perimeter is twice the width plus twice the length.",
       "m": "M1"
      },
      {
       "w": "$4w + 12 \\le 48$",
       "r": "\"At most\" means less than or equal to.",
       "m": "A1"
      }
     ],
     "ans": "$4w + 12 \\le 48$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the greatest possible width.",
     "sol": [
      {
       "w": "$w \\le 9$, so $9$ m",
       "r": "Subtract $12$, then divide by $4$.",
       "m": "A1"
      }
     ],
     "ans": "$9$ m"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f3-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Read the region",
   "stem": "The graph shows the solutions of an inequality.\n\n[[plot -4 7 -4 7 | grid | half -2,4 > | pt 0,4 ne (0, 4) | pt 2,0 ne (2, 0)]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write the inequality.",
     "sol": [
      {
       "w": "$m = \\dfrac{0 - 4}{2 - 0} = -2$ and $b = 4$",
       "r": "Find the line through the two points.",
       "m": "M1"
      },
      {
       "w": "The line is dashed, so use $<$ or $>$",
       "r": "Read the line style.",
       "m": "A1"
      },
      {
       "w": "$y > -2x + 4$",
       "r": "The region above the line is shaded.",
       "m": "A1"
      }
     ],
     "ans": "$y > -2x + 4$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f3-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Test scores",
   "stem": "Mai has scores of $72$, $85$ and $79$. She wants an average of at least $80$ over four tests.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an inequality for the fourth score $x$.",
     "sol": [
      {
       "w": "$\\dfrac{72 + 85 + 79 + x}{4}$",
       "r": "Add the four scores and divide by $4$.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{236 + x}{4} \\ge 80$",
       "r": "\"At least\" means greater than or equal to.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac{236 + x}{4} \\ge 80$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve the inequality.",
     "sol": [
      {
       "w": "$236 + x \\ge 320$",
       "r": "Multiply both sides by $4$.",
       "m": "M1"
      },
      {
       "w": "$x \\ge 84$",
       "r": "Subtract $236$ from both sides.",
       "m": "A1"
      }
     ],
     "ans": "$x \\ge 84$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Scores are whole numbers up to $100$. How many different fourth scores give her the average she wants?",
     "sol": [
      {
       "w": "[[nl 70 110 5 | [84,100]]]",
       "r": "The scores run from 84 to 100.",
       "m": "M1"
      },
      {
       "w": "$100 - 84 + 1 = 17$",
       "r": "Count both end values.",
       "m": "A1"
      }
     ],
     "ans": "$17$"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2,
    4
   ],
   "calc": false
  },
  {
   "id": "f3-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A bake sale",
   "stem": "A club sells $x$ cookies at $15$ baht and $y$ brownies at $25$ baht. It wants to raise at least $600$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an inequality.",
     "sol": [
      {
       "w": "$15x + 25y$",
       "r": "Add the money from each kind.",
       "m": "M1"
      },
      {
       "w": "$15x + 25y \\ge 600$",
       "r": "\"At least\" means greater than or equal to.",
       "m": "A1"
      }
     ],
     "ans": "$15x + 25y \\ge 600$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The graph shows the solutions. The club sells $15$ cookies. What is the smallest number of brownies it must sell?\n\n[[plot 0 50 0 30 | grid | half -0.6,24 >= | pt 40,0 n (40, 0) | pt 0,24 ne (0, 24) | xl cookies | yl brownies]]",
     "sol": [
      {
       "w": "$25y \\ge 600 - 15(15) = 375$",
       "r": "Put $x = 15$ into the inequality.",
       "m": "M1"
      },
      {
       "w": "$y \\ge 15$, so $15$ brownies",
       "r": "Divide both sides by $25$.",
       "m": "A1"
      }
     ],
     "ans": "$15$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Is selling $20$ cookies and $10$ brownies enough? Show why.",
     "sol": [
      {
       "w": "$15(20) + 25(10) = 550$",
       "r": "Put the numbers into the left side.",
       "m": "M1"
      },
      {
       "w": "No, because $550 < 600$",
       "r": "Compare with the goal.",
       "m": "R1"
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    5
   ],
   "calc": false
  }
 ]
};
