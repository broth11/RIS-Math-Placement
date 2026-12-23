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
   "id": "f3-s-m1",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which symbol means \"at least\"?",
   "opts": [
    {
     "t": "$\\le$",
     "fb": "That means at most.",
     "ok": false
    },
    {
     "t": "$>$",
     "fb": "That leaves out the limit itself.",
     "ok": false
    },
    {
     "t": "$\\ge$",
     "fb": "The value may equal the limit or be greater.",
     "ok": true
    },
    {
     "t": "$<$",
     "fb": "That means less than.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "At least $=$ this much or more",
     "r": "Read the words."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f3-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "To solve $-4x \\le 20$, a student writes $x \\le -5$. What is right?",
   "opts": [
    {
     "t": "$x \\ge -5$",
     "fb": "Dividing by a negative flips the symbol.",
     "ok": true
    },
    {
     "t": "$x \\le -5$",
     "fb": "Check $x = -10$: $40 \\le 20$ is false.",
     "ok": false
    },
    {
     "t": "$x \\le 5$",
     "fb": "The sign of $20 \\div (-4)$ is negative.",
     "ok": false
    },
    {
     "t": "$x \\ge 5$",
     "fb": "$20 \\div (-4) = -5$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[nl -9 1 1 | [-5,oo)]]",
     "c": "The graph of x ≥ −5."
    },
    {
     "w": "Divide by $-4$ and reverse the symbol",
     "r": "Apply the negative divisor rule."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f3-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Add and graph",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $x - 7 > -10$ and graph the solution.",
     "sol": [
      {
       "w": "$x > -3$",
       "r": "Add $7$ to both sides.",
       "m": "M1"
      },
      {
       "w": "[[nl -8 4 | (-3,oo)]]",
       "r": "Use an open circle at $-3$.",
       "m": "M1"
      },
      {
       "w": "Shade to the right",
       "r": "Numbers greater than $-3$ are to the right.",
       "m": "A1"
      }
     ],
     "ans": "$x > -3$"
    }
   ],
   "marks": 3,
   "pages": [
    1,
    2
   ],
   "calc": false
  },
  {
   "id": "f3-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Both sides",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $3(x - 2) \\ge 5x + 4$.",
     "sol": [
      {
       "w": "$3x - 6 \\ge 5x + 4$",
       "r": "Multiply out the bracket.",
       "m": "M1"
      },
      {
       "w": "$-2x \\ge 10$",
       "r": "Subtract $5x$ and add $6$.",
       "m": "M1"
      },
      {
       "w": "$x \\le -5$",
       "r": "Divide by $-2$ and reverse the symbol.",
       "m": "A1"
      },
      {
       "f": "[[nl -10 0 1 | (-oo,-5]]]",
       "c": ""
      }
     ],
     "ans": "$x \\le -5$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f3-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Test a point",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Is $(2, -1)$ a solution of $y < -2x + 4$? Explain using the graph.",
     "sol": [
      {
       "w": "$-2(2) + 4 = 0$",
       "r": "Find the boundary height at $x = 2$.",
       "m": "M1"
      },
      {
       "w": "$-1 < 0$, so yes",
       "r": "Compare the point with the line.",
       "m": "A1"
      },
      {
       "w": "It lies below the dashed boundary",
       "r": "Describe where the point is.",
       "m": "R1"
      },
      {
       "f": "[[plot -4 6 -4 6 | grid | half -2,4 < | pt 2,-1 w (2, −1)]]",
       "c": "(2, −1) is below the dashed line, in the shaded region."
      }
     ],
     "ans": "Yes"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f3-s-f4",
   "type": "frq",
   "level": "Advanced",
   "title": "A budget",
   "stem": "You have $500$ baht. A ticket costs $80$ baht and there is a single booking fee of $35$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an inequality for the number of tickets $n$.",
     "sol": [
      {
       "w": "$80n + 35$ is the total cost",
       "r": "Write the total cost.",
       "m": "M1"
      },
      {
       "w": "$80n + 35 \\le 500$",
       "r": "The cost cannot exceed the money.",
       "m": "A1"
      }
     ],
     "ans": "$80n + 35 \\le 500$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What is the greatest number of tickets?",
     "sol": [
      {
       "w": "$n \\le 5.8125$",
       "r": "Subtract $35$ and divide by $80$.",
       "m": "M1"
      },
      {
       "w": "$5$ tickets",
       "r": "Tickets are whole numbers.",
       "m": "A1"
      },
      {
       "f": "[[nl 0 8 1 | {0} U {1} U {2} U {3} U {4} U {5}]]",
       "c": "Only whole numbers of tickets make sense."
      }
     ],
     "ans": "$5$"
    }
   ],
   "marks": 4,
   "pages": [
    3,
    4
   ],
   "calc": false
  }
 ]
};
