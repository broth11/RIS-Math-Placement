window.UNITS=window.UNITS||{};
window.UNITS.b2={
 "id": "b2",
 "no": 2,
 "title": "Linear Inequalities",
 "pages": [
  {
   "n": 1,
   "title": "Writing and graphing inequalities",
   "skills": "2.01, 2.02, 2.03",
   "topic": "Linear inequalities",
   "uses": [],
   "goal": "Change between words, symbols and a number line.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b2-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "On a number line, an open circle at $3$ means",
     "opts": [
      {
       "t": "$3$ is not a solution",
       "fb": "Open circles go with $<$ and $>$.",
       "ok": true
      },
      {
       "t": "$3$ is the only solution",
       "fb": "An inequality has many solutions.",
       "ok": false,
       "y": "Took the circle to be the whole answer."
      },
      {
       "t": "there are no solutions",
       "fb": "The shading shows the solutions.",
       "ok": false,
       "y": "Took \"not included\" to mean that nothing works."
      },
      {
       "t": "$3$ is a solution",
       "fb": "A closed circle shows that.",
       "ok": false,
       "y": "Read an open circle as a closed one."
      }
     ],
     "sol": [
      {
       "p": "The circle tells whether the end value belongs. Recall what an open one means."
      },
      {
       "f": "[[nl 0 8 1 | (3,oo)]]",
       "c": "The graph of x > 3. The number 3 itself is not included."
      },
      {
       "w": "Open circle: the end value is left out",
       "r": "Recall the graph symbols.",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "an open circle at $3$"
        ]
       ],
       "y": "An open circle marks where the shading ends without counting that value."
      },
      {
       "k": "The graph of $x > 3$ has this circle, and $3 > 3$ is false."
      }
     ],
     "marks": 1
    },
    {
     "id": "b2-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which inequality says \"you must be at least $12$ years old\"?",
     "opts": [
      {
       "t": "$a \\le 12$",
       "fb": "This means at most $12$.",
       "ok": false,
       "y": "Read \"at least\" as \"at most\"."
      },
      {
       "t": "$a \\ge 12$",
       "fb": "\"At least\" includes $12$.",
       "ok": true
      },
      {
       "t": "$a < 12$",
       "fb": "This means under $12$.",
       "ok": false,
       "y": "Reversed the direction and left out the boundary."
      },
      {
       "t": "$a > 12$",
       "fb": "This leaves out $12$.",
       "ok": false,
       "y": "Left out the boundary age."
      }
     ],
     "sol": [
      {
       "p": "Ask two things: is $12$ itself allowed, and are older or younger ages allowed?"
      },
      {
       "f": "[[nl 8 16 1 | [12,oo)]]",
       "c": "The closed circle shows that 12 is included."
      },
      {
       "w": "At least $12$ means $12$ or more",
       "r": "Translate the phrase.",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at least\" $12$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "A $12$ year old and a $15$ year old both pass, and an $11$ year old does not."
      }
     ],
     "marks": 1
    },
    {
     "id": "b2-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student graphs $x < -2$ by shading to the right of $-2$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "Test $0$: $0 < -2$ is false.",
       "ok": false,
       "y": "Did not test a number from the shaded side."
      },
      {
       "t": "The circle should be closed",
       "fb": "$-2$ is not included.",
       "ok": false,
       "y": "Confused $<$ with $\\le$."
      },
      {
       "t": "Numbers less than $-2$ are to the left",
       "fb": "For example $-3 < -2$.",
       "ok": true
      },
      {
       "t": "Negative numbers cannot be graphed",
       "fb": "Every real number has a place.",
       "ok": false,
       "y": "Thought a number line has no room for numbers below zero."
      }
     ],
     "sol": [
      {
       "p": "Take one number from each side of $-2$ and see which makes the statement true."
      },
      {
       "f": "[[nl -6 4 1 | (-oo,-2)]]",
       "c": "The graph of x < −2."
      },
      {
       "w": "$-3 < -2$ is true and $0 < -2$ is false",
       "r": "Test a point on each side.",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "try $-3$ and then $0$"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "k": "Smaller numbers lie to the left on a number line, matching the result."
      }
     ],
     "marks": 1
    },
    {
     "id": "b2-p1-f1",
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
         "p": "Translate one phrase at a time: first what is done to $n$, then the comparison."
        },
        {
         "w": "$n - 4 > 9$",
         "r": "\"Decreased by\" means subtract.",
         "m": "M1"
        },
        {
         "w": "Strict, because \"more than\" excludes $9$",
         "r": "Choose the sign from the words.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"more than\" $9$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "k": "A large $n$ such as $20$ gives $16$, which is more than $9$."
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
         "p": "Put the value in and ask whether the statement is true."
        },
        {
         "f": "[[nl 8 18 1 | (13,oo)]]",
         "c": "The circle at $13$ is open."
        },
        {
         "w": "$13 - 4 = 9$, which is not more than $9$",
         "r": "Put $13$ into the inequality.",
         "m": "A1",
         "rules": [
          [
           "Solution of an inequality",
           "a value that makes the statement true",
           "$n = 13$"
          ]
         ],
         "y": "Substituting the value shows at once whether the statement holds."
        },
        {
         "k": "The next whole number, $14$, gives $10$ and does work."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 3
    },
    {
     "id": "b2-p1-f2",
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
         "p": "Read two things from the picture: the kind of circle and the direction of the shading."
        },
        {
         "w": "Closed circle at $4$ and shading to the left",
         "r": "Read the end and the direction.",
         "m": "M1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           "a closed circle at $4$"
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "w": "$x \\le 4$",
         "r": "Write the inequality.",
         "m": "A1"
        },
        {
         "k": "The number $0$ is shaded and $0 \\le 4$ is true."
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
         "p": "What is already in the lift plus the extra mass must stay within the limit."
        },
        {
         "w": "$185 + m \\le 630$",
         "r": "\"At most\" means less than or equal to.",
         "m": "M1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"at most\" $630$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "w": "Also $m \\ge 0$",
         "r": "A mass cannot be negative.",
         "m": "R1"
        },
        {
         "k": "An extra $445$ kg fills the lift exactly to $630$ kg."
        }
       ],
       "ans": "$185 + m \\le 630$"
      }
     ],
     "marks": 4
    },
    {
     "id": "b2-p1-f4",
     "type": "frq",
     "level": "On-level",
     "title": "Is it a solution?",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is $x = -3$ a solution of $7 - 4x < 19$? Show how you know.",
       "sol": [
        {
         "p": "You do not have to solve the inequality. Put the number in place of $x$, then decide if the statement is true."
        },
        {
         "w": "$7 - 4(-3) = 7 + 12 = 19$",
         "r": "Work out the left side at $x = -3$.",
         "m": "M1",
         "rules": [
          [
           "Solution of an inequality",
           "a value that makes the statement true",
           "$x = -3$ gives $19 < 19$"
          ]
         ],
         "y": "Substituting the value shows at once whether the statement holds."
        },
        {
         "w": "$19 < 19$ is false, so $-3$ is not a solution",
         "r": "Equal is not less than, so the statement fails.",
         "m": "R1"
        },
        {
         "k": "Solve it: $-4x < 12$ gives $x > -3$. The end, $-3$, is left out."
        }
       ],
       "ans": "No, because $19 < 19$ is false"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is $x = 6$ a solution of $2(x + 5) \\ge 3x - 1$? Show how you know.",
       "sol": [
        {
         "p": "The letter is on both sides, so put $6$ into both sides and compare the two numbers."
        },
        {
         "w": "Left: $2(6 + 5) = 22$. $\\;$ Right: $3(6) - 1 = 17$",
         "r": "Work out each side at $x = 6$.",
         "m": "M1",
         "rules": [
          [
           "Solution of an inequality",
           "a value that makes the statement true",
           "$x = 6$ gives $22 \\ge 17$"
          ]
         ],
         "y": "Substituting the value shows at once whether the statement holds."
        },
        {
         "w": "$22 \\ge 17$ is true, so $6$ is a solution",
         "r": "Compare the two sides.",
         "m": "R1"
        },
        {
         "k": "Solve it: $2x + 10 \\ge 3x - 1$ gives $x \\le 11$, and $6$ is in this set."
        }
       ],
       "ans": "Yes, because $22 \\ge 17$ is true"
      }
     ],
     "marks": 4
    },
    {
     "id": "b2-p1-f3",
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
         "p": "Each phrase about the mass gives one inequality."
        },
        {
         "w": "$m > 0$",
         "r": "Turn \"more than $0$\" into a symbol.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"more than\" $0$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "w": "$m \\le 20$",
         "r": "Turn \"no more than $20$\" into a symbol.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"no more than\" $20$ means at most $20$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "f": "[[nl -4 24 4 | (0,20]]]",
         "c": "0 is not included and 20 is included."
        },
        {
         "k": "A parcel of $20$ kg is accepted, and one of $0$ kg is not."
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
         "p": "List the whole numbers from the first that is allowed to the last."
        },
        {
         "w": "Whole numbers from $1$ to $20$",
         "r": "Leave out $0$ and keep $20$.",
         "m": "M1"
        },
        {
         "w": "$20$",
         "r": "Count them.",
         "m": "A1"
        },
        {
         "k": "Counting from $1$ to $20$ gives exactly as many numbers as the last one."
        }
       ],
       "ans": "$20$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "One-step inequalities",
   "skills": "2.04, 2.06",
   "topic": "Linear inequalities",
   "uses": [
    1,
    "b1.1"
   ],
   "goal": "Solve as you would an equation, and reverse the sign when you multiply or divide by a negative number.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b2-p2-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $5 < x + 8$ and writes $x < -3$. What went wrong?",
     "opts": [
      {
       "t": "Nothing went wrong",
       "fb": "Test $x = 0$: $5 < 8$ is true.",
       "ok": false,
       "y": "Did not test a value of $x$."
      },
      {
       "t": "The answer should be $x > 13$",
       "fb": "$5 - 8 = -3$.",
       "ok": false,
       "y": "Added $8$ to $5$."
      },
      {
       "t": "The sides were swapped without turning the sign: $x > -3$",
       "fb": "$-3 < x$ means $x > -3$.",
       "ok": true
      },
      {
       "t": "$8$ should be added",
       "fb": "Subtract $8$ to undo $+8$.",
       "ok": false,
       "y": "Added where the $8$ needs to be taken away."
      }
     ],
     "sol": [
      {
       "p": "Solve with the variable where it is, then read the statement from the side of $x$."
      },
      {
       "f": "[[nl -8 4 1 | (-3,oo)]]",
       "c": "The graph of x > −3."
      },
      {
       "w": "$5 - 8 < x$, so $x > -3$",
       "r": "Read the inequality from the variable's side.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $8$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "k": "The student's answer leaves out $x = 0$, although $5 < 0 + 8$ is true."
      }
     ],
     "marks": 1
    },
    {
     "id": "b2-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "When do you reverse the inequality sign?",
     "opts": [
      {
       "t": "When the answer is negative",
       "fb": "The sign of the answer does not matter.",
       "ok": false,
       "y": "Looked at the sign of the answer, not of the number used."
      },
      {
       "t": "When multiplying or dividing both sides by a negative number",
       "fb": "Negation reverses order.",
       "ok": true
      },
      {
       "t": "When dividing by a positive number",
       "fb": "Order is kept.",
       "ok": false,
       "y": "Reversed for a division that keeps the order."
      },
      {
       "t": "When subtracting a number",
       "fb": "Order is kept.",
       "ok": false,
       "y": "Confused subtracting with multiplying by a negative."
      }
     ],
     "sol": [
      {
       "p": "Test the idea on two numbers whose order you know."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −4 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 −3 | seg 3,-0.15 3,0.15 | name 3,-0.65 −2 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 −1 | seg 6,-0.15 6,0.15 | name 6,-0.65 0 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 1 | seg 9,-0.15 9,0.15 | name 9,-0.65 2 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 3 | seg 12,-0.15 12,0.15 | name 12,-0.65 4 | dot 9,0 | name 9,0.7 2 | dot 10.5,0 | name 10.5,0.7 3 | dot 3,0 | name 3,0.7 −2 | dot 1.5,0 | name 1.5,0.7 −3]]",
       "c": "$3$ is to the right of $2$, but $-3$ is to the left of $-2$. Changing the signs swaps the order."
      },
      {
       "w": "$2 < 3$ but $-2 > -3$",
       "r": "Test with two numbers.",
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
       "k": "On a number line $-2$ lies to the right of $-3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b2-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $5x < -20$ and writes $x > -4$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "Test $x = 0$: $0 < -20$ is false.",
       "ok": false,
       "y": "Did not test a value of $x$."
      },
      {
       "t": "$-20 \\div 5$ is $4$",
       "fb": "It is $-4$.",
       "ok": false,
       "y": "Lost the sign of the quotient."
      },
      {
       "t": "Dividing by positive $5$ does not reverse the sign",
       "fb": "The answer is $x < -4$.",
       "ok": true
      },
      {
       "t": "The sign must reverse because $-20$ is negative",
       "fb": "Only the number you divide by matters.",
       "ok": false,
       "y": "Judged by the number being divided instead of the divisor."
      }
     ],
     "sol": [
      {
       "p": "Only the sign of the number you divide by decides whether the symbol turns."
      },
      {
       "f": "[[nl -8 0 1 | (-oo,-4)]]",
       "c": "The graph of x < −4. For example, 5(−5) = −25 is less than −20."
      },
      {
       "w": "$x < -4$",
       "r": "Divide by $5$ and keep the sign.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $5$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "k": "The student's answer includes $x = 0$, but $0$ is not less than $-20$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b2-p2-f1",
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
         "p": "Undo the addition with a subtraction. The sign does not change."
        },
        {
         "w": "$x \\le 2 - 6$",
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
         "w": "$x \\le -4$",
         "r": "Work out the right side.",
         "m": "A1"
        },
        {
         "f": "[[nl -8 2 1 | (-oo,-4]]]",
         "c": ""
        },
        {
         "k": "At the end value, $-4 + 6$ is exactly $2$."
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
         "p": "Undo the subtraction with an addition."
        },
        {
         "w": "$y > -5 + 9$",
         "r": "Add $9$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "add $9$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$y > 4$",
         "r": "Work out the right side.",
         "m": "A1"
        },
        {
         "f": "[[nl 0 9 1 | (4,oo)]]",
         "c": ""
        },
        {
         "k": "The value $y = 10$ gives $1$, which is greater than $-5$."
        }
       ],
       "ans": "$y > 4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "b2-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Watch the sign",
     "stem": "Solve each inequality and graph the solution.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$-7x \\le 28$",
       "sol": [
        {
         "p": "$x$ is multiplied by a negative number, so the sign will turn when you undo it."
        },
        {
         "w": "$x \\ge \\dfrac{28}{-7}$",
         "r": "Divide both sides by $-7$ and reverse the sign.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -7$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$x \\ge -4$",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "w": "[[nl -8 4 1 | [-4,oo)]]",
         "r": "Draw a closed circle at $-4$ and shade to the right.",
         "m": "A1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           "$\\ge$ includes $-4$"
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "k": "$x = 0$ is in the shaded part, and $-7(0) = 0 \\le 28$ is true."
        }
       ],
       "ans": "$x \\ge -4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\dfrac{x}{-3} < 2$",
       "sol": [
        {
         "p": "$x$ is divided by $-3$, so multiply by $-3$ to undo it."
        },
        {
         "w": "$x > 2 \\times (-3)$",
         "r": "Multiply both sides by $-3$ and reverse the sign.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -3$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$x > -6$",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "w": "[[nl -10 4 2 | (-6,oo)]]",
         "r": "Draw an open circle at $-6$ and shade to the right.",
         "m": "A1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           "$>$ leaves out $-6$"
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "k": "Try $x = -9$, outside the shaded part: $\\dfrac{-9}{-3} = 3$, which is not less than $2$. It should fail, and it does."
        }
       ],
       "ans": "$x > -6$"
      }
     ],
     "marks": 6
    },
    {
     "id": "b2-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the mistake",
     "stem": "A student solves $-6x < 42$ and writes $x < -7$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Explain the mistake, solve correctly and graph the solution.",
       "sol": [
        {
         "p": "Find the step where the order should have turned, redo it and draw the answer."
        },
        {
         "w": "The symbol must reverse when dividing by $-6$",
         "r": "Name the rule that was missed.",
         "m": "R1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -6$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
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
        },
        {
         "k": "The value $x = 0$ gives $0 < 42$, yet the student's answer leaves it out."
        }
       ],
       "ans": "$x > -7$"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "Multi-step inequalities",
   "skills": "2.07",
   "topic": "Linear inequalities",
   "uses": [
    2,
    "b1.2"
   ],
   "goal": "Expand, collect and solve, then graph the solution.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b2-p3-m1",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Solving $2(x + 1) > 2x - 3$ leads to $2 > -3$. The solution is",
     "opts": [
      {
       "t": "all real numbers",
       "fb": "The statement is true for every $x$.",
       "ok": true
      },
      {
       "t": "$x > -3$",
       "fb": "The $x$ terms cancel.",
       "ok": false,
       "y": "Turned the final numbers into a limit on $x$."
      },
      {
       "t": "no solution",
       "fb": "The statement is true, not false.",
       "ok": false,
       "y": "Read a true statement as a false one."
      },
      {
       "t": "$x = 2$",
       "fb": "There is no single value.",
       "ok": false,
       "y": "Expected a single value from an inequality."
      }
     ],
     "sol": [
      {
       "p": "When every $x$ cancels, ask only whether what remains is true."
      },
      {
       "f": "[[nl -4 4 1 | (-oo,oo)]]",
       "c": "Every number on the line is a solution."
      },
      {
       "w": "A true statement means every $x$ works",
       "r": "Read the final statement.",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "$2 > -3$ holds for every $x$"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "k": "At $x = 100$ the two sides are $202$ and $197$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b2-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To solve $7 - 3x \\ge 19$,",
     "opts": [
      {
       "t": "add $3x$ only to the left",
       "fb": "Both sides must change.",
       "ok": false,
       "y": "Changed one side only."
      },
      {
       "t": "divide both sides by $7$",
       "fb": "The $7$ is added, not multiplied.",
       "ok": false,
       "y": "Divided by a number that is being added."
      },
      {
       "t": "subtract $7$ from both sides",
       "fb": "This isolates the $x$ term.",
       "ok": true
      },
      {
       "t": "reverse the sign first",
       "fb": "Reverse only when dividing by $-3$.",
       "ok": false,
       "y": "Turned the symbol before any negative multiplier was used."
      }
     ],
     "sol": [
      {
       "p": "Clear the added number first, then deal with the coefficient of $x$."
      },
      {
       "w": "$-3x \\ge 12$, so $x \\le -4$",
       "r": "Subtract $7$, then divide by $-3$.",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "dividing by $-3$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "f": "[[nl -9 1 1 | (-oo,-4]]]",
       "c": ""
      },
      {
       "k": "At $x = -4$ the left side is exactly $19$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b2-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student expands $-2(x - 5) < 4$ as $-2x - 10 < 4$. What is wrong?",
     "opts": [
      {
       "t": "$-2 \\times (-5) = 10$",
       "fb": "The correct line is $-2x + 10 < 4$.",
       "ok": true
      },
      {
       "t": "The sign must reverse when expanding",
       "fb": "Expanding does not change the inequality.",
       "ok": false,
       "y": "Turned the symbol although no side was multiplied."
      },
      {
       "t": "$-2 \\times x = 2x$",
       "fb": "The product is $-2x$.",
       "ok": false,
       "y": "Lost the sign on the first product."
      },
      {
       "t": "Nothing is wrong",
       "fb": "A negative times a negative is positive.",
       "ok": false,
       "y": "Missed the sign of the second product."
      }
     ],
     "sol": [
      {
       "p": "Expanding multiplies both terms in the bracket by $-2$, signs included."
      },
      {
       "w": "$-2x + 10 < 4$, so $x > 3$",
       "r": "Multiply out with signs, then solve.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-2$ multiplies $x$ and $-5$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "f": "[[nl -2 9 1 | (3,oo)]]",
       "c": ""
      },
      {
       "k": "At $x = 4$ the original left side is $2$, below $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b2-p3-f1",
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
         "p": "Undo the subtraction, then the multiplication."
        },
        {
         "w": "$4x > 20$",
         "r": "Add $7$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "add $7$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$x > 5$",
         "r": "Divide by $4$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $4$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "f": "[[nl 1 10 1 | (5,oo)]]",
         "c": ""
        },
        {
         "k": "The test value $x = 6$ gives $17$, above $13$."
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
         "p": "Remove the $3$ first. The last step multiplies by a negative."
        },
        {
         "w": "$\\dfrac{n}{-2} \\le 5$",
         "r": "Subtract $3$.",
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
         "w": "$n \\ge -10$",
         "r": "Multiply by $-2$ and reverse the sign.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -2$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "f": "[[nl -14 -4 1 | [-10,oo)]]",
         "c": ""
        },
        {
         "k": "Setting $n = 0$ gives $3$, and $3 \\le 8$."
        }
       ],
       "ans": "$n \\ge -10$"
      }
     ],
     "marks": 4
    },
    {
     "id": "b2-p3-f2",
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
     "marks": 4
    },
    {
     "id": "b2-p3-f4",
     "type": "frq",
     "level": "On-level",
     "title": "No solution or every number",
     "stem": "Solve each inequality. If it has no solution, or if every number is a solution, say so.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$3(x - 2) \\ge 3x + 1$",
       "sol": [
        {
         "p": "Expand first. Both sides will have $3x$, so expect the letter to disappear. What is left decides the answer."
        },
        {
         "w": "$3x - 6 \\ge 3x + 1$",
         "r": "Expand the bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3(x - 2) = 3x - 6$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$-6 \\ge 1$",
         "r": "Subtract $3x$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "add $-3x$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "No solution",
         "r": "$-6 \\ge 1$ is false, whatever $x$ is.",
         "m": "A1",
         "rules": [
          [
           "Variable cancels out",
           "a true statement left: every real number is a solution; a false one: no solution",
           "$-6 \\ge 1$ is a false statement"
          ]
         ],
         "y": "With the variable gone, no choice of it can change whether the statement is true."
        },
        {
         "k": "Try $x = 0$: $-6 \\ge 1$ is false. Try $x = 10$: $24 \\ge 31$ is also false."
        }
       ],
       "ans": "No solution"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$5 - 2(x + 4) < 9 - 2x$",
       "sol": [
        {
         "p": "Simplify the left side, then bring the $x$-terms together. They match, so a statement about numbers is left."
        },
        {
         "w": "$5 - 2x - 8 < 9 - 2x$, so $-3 - 2x < 9 - 2x$",
         "r": "Expand the bracket and collect the numbers.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-2(x + 4) = -2x - 8$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$-3 < 9$",
         "r": "Add $2x$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "add $2x$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "Every real number is a solution",
         "r": "$-3 < 9$ is true, whatever $x$ is.",
         "m": "A1",
         "rules": [
          [
           "Variable cancels out",
           "a true statement left: every real number is a solution; a false one: no solution",
           "$-3 < 9$ is a true statement"
          ]
         ],
         "y": "With the variable gone, no choice of it can change whether the statement is true."
        },
        {
         "k": "Try $x = 0$: $-3 < 9$. Try $x = -10$: $17 < 29$. Both are true."
        }
       ],
       "ans": "All real numbers"
      }
     ],
     "marks": 6
    },
    {
     "id": "b2-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Integers that work",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $4(x - 3) - 9x > 13$ and graph the solution.",
       "sol": [
        {
         "p": "Simplify the left side first. The number of $x$ will be negative, so expect to reverse the sign."
        },
        {
         "w": "$4x - 12 - 9x > 13$",
         "r": "Expand the bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$4(x - 3) = 4x - 12$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$-5x > 25$",
         "r": "Collect the $x$-terms and add $12$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$4x - 9x = -5x$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$x < -5$",
         "r": "Divide both sides by $-5$ and reverse the sign.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -5$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "[[nl -12 2 2 | (-oo,-5)]]",
         "r": "Draw an open circle at $-5$ and shade to the left.",
         "m": "A1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           "$<$ leaves out $-5$"
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "k": "Try $x = -6$: $4(-9) + 54 = 18$, and $18 > 13$ is true."
        }
       ],
       "ans": "$x < -5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write the greatest integer that is a solution.",
       "sol": [
        {
         "p": "The solution stops just below $-5$, so look at the integers to the left of it."
        },
        {
         "w": "$-6$",
         "r": "Choose the first integer that is less than $-5$.",
         "m": "A1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           "$-5$ is not included"
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "k": "$-6 < -5$ is true. The next integer up, $-5$, is the end that is left out."
        }
       ],
       "ans": "$-6$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the values of $x$ for which $3x + 7 \\le 1$ and explain whether every solution of part (a) is one of them.",
       "sol": [
        {
         "p": "Solve this inequality too, then compare the two sets on a number line."
        },
        {
         "w": "$3x \\le -6$, so $x \\le -2$",
         "r": "Subtract $7$ from both sides, then divide by $3$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $3$ keeps the sign"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "Yes: a number less than $-5$ is also less than $-2$",
         "r": "Compare the two sets.",
         "m": "R1"
        },
        {
         "k": "$-6$ is a solution of (a), and $3(-6) + 7 = -11 \\le 1$."
        }
       ],
       "ans": "$x \\le -2$; yes, every number below $-5$ is also below $-2$"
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
   "title": "Real-life problems with inequalities",
   "skills": "2.05, 2.08",
   "topic": "Linear inequalities",
   "uses": [
    3,
    "b1.4"
   ],
   "goal": "Write an inequality for a limit, solve it, and round to an answer that makes sense.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b2-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A lift can carry **at most** 900 kg. It holds $n$ boxes of 60 kg and a worker of 80 kg. Which inequality fits?",
     "opts": [
      {
       "t": "$60n + 80 \\le 900$",
       "fb": "The total can equal 900 but can't go above it.",
       "ok": true
      },
      {
       "t": "$60n + 80 \\ge 900$",
       "fb": "This says the load must be 900 kg or more.",
       "ok": false,
       "y": "Read \"at most\" as if it meant \"at least\"."
      },
      {
       "t": "$140n \\le 900$",
       "fb": "There is only one worker, so the 80 is not multiplied by $n$.",
       "ok": false,
       "y": "Gave every box its own worker."
      },
      {
       "t": "$60n + 80 < 900$",
       "fb": "\"At most 900\" allows exactly 900.",
       "ok": false,
       "y": "Shut out a load of exactly $900$ kg, which is still allowed."
      }
     ],
     "sol": [
      {
       "p": "Find the total mass in the lift first, then turn the words \"at most\" into a sign."
      },
      {
       "w": "$60n + 80$",
       "r": "Add the mass of $n$ boxes to the mass of the worker."
      },
      {
       "f": "[[geo auto 330 110 | poly 0,0 7.6,0 7.6,1.2 0,1.2 | name 3.8,0.6 60n | part 7.6,0 9.2,0 9.2,1.2 7.6,1.2 | name 8.4,0.6 80 | dim 0,1.2 10.4,1.2 at most 900 kg | seg 10.4,-0.2 10.4,1.4 | seg 5.2,2.313 5.2,2.313]]",
       "c": "The boxes and the worker together cannot pass the limit."
      },
      {
       "w": "$60n + 80 \\le 900$",
       "r": "Put the limit on the total.",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at most $900$\" means $\\le 900$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "$60n \\le 820$, so $n \\le 13\\frac{2}{3}$",
       "r": "Subtract $80$, then divide by $60$. The lift can take $13$ boxes.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtracting $80$ keeps $\\le$"
        ],
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $c = 60$ keeps $\\le$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays.\nA positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "k": "Thirteen boxes make $780 + 80 = 860$ kg, which is allowed. Fourteen make $920$ kg, which is too heavy."
      }
     ],
     "marks": 1
    },
    {
     "id": "b2-p4-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A van can carry at most $900$ kg. The inequality $75n \\le 900 - 60$ gives $n \\le 11.2$, where $n$ is the number of boxes. How many boxes can it carry?",
     "opts": [
      {
       "t": "Exactly $11.2$",
       "fb": "You cannot load part of a box.",
       "ok": false,
       "y": "Forgot that $n$ counts whole boxes."
      },
      {
       "t": "At least $12$",
       "fb": "$12$ boxes are too heavy: $75 \\times 12 = 900$ before the other $60$ kg.",
       "ok": false,
       "y": "Rounded up although the limit is a maximum."
      },
      {
       "t": "At most $11$",
       "fb": "A twelfth box would break the limit, so round down.",
       "ok": true
      },
      {
       "t": "At most $12$",
       "fb": "Rounding up goes over the limit.",
       "ok": false,
       "y": "Used the usual rounding rule or rounded up."
      }
     ],
     "sol": [
      {
       "p": "$n$ counts boxes, so it is a whole number. The word \"most\" says which way to round."
      },
      {
       "w": "$n \\le 11.2$",
       "r": "Read the solution. Every allowed number is $11.2$ or less.",
       "rules": [
        [
         "Rounding to suit the context",
         "items that must cover an amount round up; items that fit inside it round down",
         "items that fit inside a limit"
        ]
       ],
       "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
      },
      {
       "w": "$n = 11$ is the greatest whole number allowed",
       "r": "Round down."
      },
      {
       "k": "$75 \\times 11 + 60 = 885 \\le 900$, but $75 \\times 12 + 60 = 960 > 900$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b2-p4-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Pim has $800$ baht and spends $45$ baht each day on lunch. She wants to have at least $200$ baht left. Which inequality fits, where $d$ is the number of days?",
     "opts": [
      {
       "t": "$45d \\ge 200$",
       "fb": "This is about the money spent, not the money left.",
       "ok": false,
       "y": "Left out the starting amount."
      },
      {
       "t": "$800 - 45d \\ge 200$",
       "fb": "The money left must be $200$ baht or more.",
       "ok": true
      },
      {
       "t": "$800 + 45d \\ge 200$",
       "fb": "Spending makes the amount smaller.",
       "ok": false,
       "y": "Added the spending."
      },
      {
       "t": "$800 - 45d \\le 200$",
       "fb": "This says that she has $200$ baht or less.",
       "ok": false,
       "y": "Read \"at least\" as less than or equal to."
      }
     ],
     "sol": [
      {
       "p": "Write an expression for the money left, then turn \"at least\" into a symbol."
      },
      {
       "w": "money left $= 800 - 45d$",
       "r": "Take the cost of $d$ lunches from the starting amount."
      },
      {
       "w": "$800 - 45d \\ge 200$",
       "r": "\"At least $200$\" means $200$ or more.",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "at least: $\\ge$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "After $1$ day she has $755$ baht, and the inequality is true. After $15$ days she has $125$ baht, and it is false."
      }
     ],
     "marks": 1
    },
    {
     "id": "b2-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Data left on a phone",
     "stem": "A phone plan has $20$ GB of data for a month. Tan has used $6$ GB. He uses $2$ GB for each film that he streams.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Let $f$ be the number of films. Write an inequality that keeps Tan within the plan.",
       "sol": [
        {
         "p": "The data used so far and the data for the films together may not pass $20$ GB."
        },
        {
         "w": "$6 + 2f$",
         "r": "Write the total data used.",
         "m": "M1"
        },
        {
         "w": "$6 + 2f \\le 20$",
         "r": "The total can equal the limit but not pass it.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "at most: $\\le$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "k": "For $1$ film the total is $8$ GB, which is within the plan."
        }
       ],
       "ans": "$6 + 2f \\le 20$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve the inequality and explain the answer.",
       "sol": [
        {
         "p": "It is a two-step inequality with a positive number of $f$, so the sign will not change."
        },
        {
         "w": "$2f \\le 14$",
         "r": "Subtract $6$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "$c = -6$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$f \\le 7$: he can stream up to $7$ films",
         "r": "Divide both sides by $2$, and say what $f$ counts.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $2$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "k": "$7$ films use $14$ GB, and $6 + 14 = 20$, which is exactly the limit."
        }
       ],
       "ans": "$f \\le 7$; at most $7$ films"
      }
     ],
     "marks": 4
    },
    {
     "id": "b2-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Chairs for a concert",
     "stem": "A school needs at least $430$ chairs for a concert. It has $175$ chairs. A company rents chairs in stacks of $12$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Let $s$ be the number of stacks. Write an inequality for the number of chairs.",
       "sol": [
        {
         "p": "Add the chairs from the stacks to the chairs that the school has."
        },
        {
         "w": "$175 + 12s$",
         "r": "Write the total number of chairs.",
         "m": "M1"
        },
        {
         "w": "$175 + 12s \\ge 430$",
         "r": "\"At least\" means that number or more.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "at least: $\\ge$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "k": "With no stacks the total is $175$, which is not enough, so $s = 0$ should fail. It does."
        }
       ],
       "ans": "$175 + 12s \\ge 430$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve the inequality.",
       "sol": [
        {
         "p": "Undo the addition first, then the multiplication."
        },
        {
         "w": "$12s \\ge 255$",
         "r": "Subtract $175$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "$c = -175$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$s \\ge 21.25$",
         "r": "Divide both sides by $12$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $12$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "k": "$12 \\times 21.25 = 255$, so the boundary is right."
        }
       ],
       "ans": "$s \\ge 21.25$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "What is the smallest number of stacks the school can rent?",
       "sol": [
        {
         "p": "Stacks are whole, and the chairs must be enough."
        },
        {
         "w": "$22$ stacks",
         "r": "Round up to the next whole number.",
         "m": "A1",
         "rules": [
          [
           "Rounding to suit the context",
           "items that must cover an amount round up; items that fit inside it round down",
           "the chairs must cover the need"
          ]
         ],
         "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
        },
        {
         "k": "$21$ stacks give $427$ chairs, which is too few. $22$ stacks give $439$."
        }
       ],
       "ans": "$22$ stacks"
      }
     ],
     "marks": 5
    },
    {
     "id": "b2-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two printers",
     "stem": "A black and white printer costs $4200$ baht and $0.80$ baht for each page. A second printer costs $3000$ baht and $1.40$ baht for each page.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write and solve an inequality for the number of pages, $p$, that make the first printer cheaper in total.",
       "sol": [
        {
         "p": "\"Cheaper\" compares two totals, so write each total and put $<$ between them."
        },
        {
         "w": "$4200 + 0.8p < 3000 + 1.4p$",
         "r": "Write both totals with the first one smaller.",
         "m": "M1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "less than: $<$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "w": "$1200 < 0.6p$",
         "r": "Subtract $0.8p$ and $3000$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           ""
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$p > 2000$",
         "r": "Divide both sides by $0.6$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $0.6$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "k": "At $2000$ pages both cost $5800$ baht. At $3000$ pages they cost $6600$ and $7200$ baht."
        }
       ],
       "ans": "More than $2000$ pages"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A family prints about $45$ pages a month. After how many full months is the first printer cheaper?",
       "sol": [
        {
         "p": "Turn the months into pages, then use the answer to part (a)."
        },
        {
         "w": "$45m > 2000$, so $m > 44.4\\ldots$",
         "r": "Let $m$ be the number of months, and divide both sides by $45$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $45$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "After $45$ months",
         "r": "Round up to a full month.",
         "m": "A1",
         "rules": [
          [
           "Rounding to suit the context",
           "items that must cover an amount round up; items that fit inside it round down",
           "the pages must pass $2000$"
          ]
         ],
         "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
        },
        {
         "k": "$44$ months give $1980$ pages, and $45$ months give $2025$ pages."
        }
       ],
       "ans": "After $45$ months"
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
   "title": "Compound inequalities",
   "skills": "N2.01",
   "topic": "Compound and absolute value inequalities",
   "uses": [
    3
   ],
   "goal": "Solve and graph two inequalities joined by AND or OR.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b2-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which values satisfy $x > -1$ AND $x \\le 4$?",
     "opts": [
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
      },
      {
       "t": "$x > -1$",
       "fb": "$x = 10$ is more than $-1$, but it is not at most $4$.",
       "ok": false,
       "y": "Kept only the first condition and forgot the second."
      },
      {
       "t": "The values in both graphs, $-1 < x \\le 4$",
       "fb": "AND means that both statements must be true.",
       "ok": true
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
     "id": "b2-p5-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the solution of $x < 2$ AND $x > 6$?",
     "opts": [
      {
       "t": "$x < 2$ or $x > 6$",
       "fb": "This would be right for OR.",
       "ok": false,
       "y": "Read the word AND as OR."
      },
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
     "id": "b2-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you begin to solve $-7 < 2x + 1 < 9$?",
     "opts": [
      {
       "t": "Divide the first part by $2$",
       "fb": "Every part must be divided, and the $1$ should go first.",
       "ok": false,
       "y": "Divided before removing the $1$, and only one part."
      },
      {
       "t": "Subtract $1$ from all three parts",
       "fb": "This keeps the order and leaves $2x$ alone in the middle.",
       "ok": true
      },
      {
       "t": "Reverse both symbols",
       "fb": "Reverse them only after multiplying or dividing by a negative number.",
       "ok": false,
       "y": "Turned the symbols, although nothing is multiplied or divided by a negative number."
      },
      {
       "t": "Subtract $1$ from the middle only",
       "fb": "You must do the same to every part.",
       "ok": false,
       "y": "Changed the middle alone, so it no longer matches the two ends."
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
     "id": "b2-p5-f1",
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
     "id": "b2-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Between, or outside",
     "stem": "Solve each compound inequality and graph the solution.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$-9 < 3x + 6 \\le 12$",
       "sol": [
        {
         "p": "$x$ is in the middle part, so do each step to all three parts at once."
        },
        {
         "w": "$-15 < 3x \\le 6$",
         "r": "Subtract $6$ from all three parts.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "$c = -6$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$-5 < x \\le 2$",
         "r": "Divide all three parts by $3$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $3$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "[[nl -8 6 1 | (-5,2]]]",
         "r": "Draw an open circle at $-5$ and a closed circle at $2$, and shade between them.",
         "m": "A1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           ""
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "k": "$x = 0$ is in the shaded part, and $-9 < 6 \\le 12$ is true."
        }
       ],
       "ans": "$-5 < x \\le 2$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "$4x + 1 \\le -11$ or $8 - x < 3$",
       "sol": [
        {
         "p": "OR means that one true statement is enough. Solve the two parts separately and keep both."
        },
        {
         "w": "$4x \\le -12$, so $x \\le -3$",
         "r": "Subtract $1$, then divide by $4$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $4$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "$-x < -5$",
         "r": "In the second part, subtract $8$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "$c = -8$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$x > 5$",
         "r": "Divide by $-1$ and reverse the sign.",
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
         "w": "[[nl -8 10 2 | (-oo,-3] U (5,oo)]]",
         "r": "Draw both parts on one number line.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "OR keeps both parts"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "k": "$x = 6$ gives $8 - 6 = 2 < 3$, which is true. $x = 0$ fails both parts and is not shaded."
        }
       ],
       "ans": "$x \\le -3$ or $x > 5$"
      }
     ],
     "marks": 7
    },
    {
     "id": "b2-p5-f3",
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
   "n": 6,
   "title": "Absolute value inequalities",
   "skills": "N2.02",
   "topic": "Compound and absolute value inequalities",
   "uses": [
    5
   ],
   "goal": "Get the absolute value alone, then write it as AND or OR.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b2-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which compound inequality has the same meaning as $|x| < 6$?",
     "opts": [
      {
       "t": "$-6 < x < 6$",
       "fb": "These numbers are less than $6$ units from $0$.",
       "ok": true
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
       "t": "$x < 6$ or $x > -6$",
       "fb": "OR would include every number.",
       "ok": false,
       "y": "Joined the two sides with OR, so that every number passes."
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
     "id": "b2-p6-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the solution of $|x + 3| > -2$?",
     "opts": [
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
      },
      {
       "t": "$x < -5$ or $x > -1$",
       "fb": "The right side is $-2$, not $2$. Check its sign before you split.",
       "ok": false,
       "y": "Split as though the bound were $+2$, losing the minus sign."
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
     "id": "b2-p6-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "The absolute value is alone in $|4x - 1| \\ge 7$. What is the next step?",
     "opts": [
      {
       "t": "$-7 \\ge 4x - 1 \\ge 7$",
       "fb": "This says that $-7 \\ge 7$, which is false.",
       "ok": false,
       "y": "Used the chain that belongs to \"less than\", which here says $-7 \\ge 7$."
      },
      {
       "t": "$4x - 1 \\ge 7$ or $4x - 1 \\ge -7$",
       "fb": "The second symbol must be reversed.",
       "ok": false,
       "y": "Kept the same symbol in the negative case."
      },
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
     "id": "b2-p6-f1",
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
     "id": "b2-p6-f2",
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
     "id": "b2-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A minus sign on both sides",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Solve $10 - 2|5 - x| \\ge 4$ and graph the solution.",
       "sol": [
        {
         "p": "The absolute value is multiplied by $-2$. Getting it alone will reverse the sign, so do that before you choose AND or OR."
        },
        {
         "w": "$-2|5 - x| \\ge -6$",
         "r": "Subtract $10$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "$c = -10$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$|5 - x| \\le 3$",
         "r": "Divide both sides by $-2$ and reverse the sign.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -2$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$-3 \\le 5 - x \\le 3$",
         "r": "\"At most $3$ from zero\" means between $-3$ and $3$.",
         "m": "M1",
         "rules": [
          [
           "Absolute value inside a bound",
           "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
           "the bound is $3$"
          ]
         ],
         "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
        },
        {
         "w": "$-8 \\le -x \\le -2$, so $2 \\le x \\le 8$",
         "r": "Subtract $5$ from all parts. Then divide by $-1$ and reverse both signs.",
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
         "w": "[[nl 0 10 1 | [2,8]]]",
         "r": "Draw closed circles at $2$ and $8$, and shade between them.",
         "m": "A1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           ""
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "k": "The middle is $5$, where $10 - 0 = 10 \\ge 4$. At $x = 9$ the left side is $10 - 8 = 2$, which is too small."
        },
        {
         "n": "Decide between AND and OR only when the absolute value is alone. The first line has $\\ge$, but the answer is an AND."
        }
       ],
       "ans": "$2 \\le x \\le 8$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A machine fills bottles with $500$ mL of juice. A bottle is rejected if its volume differs from $500$ mL by more than $6$ mL. Write an absolute value inequality for the rejected volumes, $V$, and solve it.",
       "sol": [
        {
         "p": "\"Differs from $500$\" is a distance on the number line, and an absolute value measures distance."
        },
        {
         "w": "$|V - 500| > 6$",
         "r": "Write the distance from $500$, and make it more than $6$.",
         "m": "M1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "from $V$ to $500$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "w": "$V - 500 < -6$ or $V - 500 > 6$",
         "r": "More than $6$ away means on either side.",
         "m": "M1",
         "rules": [
          [
           "Absolute value outside a bound",
           "$|A| > k$ means $A > k$ or $A < -k$, for $k > 0$; the same with $\\ge$",
           "the bound is $6$"
          ]
         ],
         "y": "The numbers more than $k$ units from $0$ lie in two separate pieces, one on each side."
        },
        {
         "w": "$V < 494$ or $V > 506$",
         "r": "Add $500$ to both sides of each part.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "$c = 500$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "k": "$490$ mL differs from $500$ mL by $10$ mL and is rejected. $503$ mL differs by $3$ mL and is kept."
        }
       ],
       "ans": "$|V - 500| > 6$; $\\; V < 494$ or $V > 506$"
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
   "id": "b2-a-s-m1",
   "type": "mcq",
   "kind": "From words",
   "stem": "Which inequality says \"a ride takes at most $15$ people\", where $p$ is the number of people?",
   "opts": [
    {
     "t": "$p > 15$",
     "fb": "This means more than $15$.",
     "ok": false,
     "y": "Chose numbers beyond the limit."
    },
    {
     "t": "$p < 15$",
     "fb": "This leaves out $15$.",
     "ok": false,
     "y": "Left out $15$ itself."
    },
    {
     "t": "$p \\ge 15$",
     "fb": "This means at least $15$.",
     "ok": false,
     "y": "Read \"at most\" as \"at least\"."
    },
    {
     "t": "$p \\le 15$",
     "fb": "\"At most\" includes $15$ and anything less.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "\"At most\" names a ceiling. Decide whether the ceiling itself is allowed."
    },
    {
     "f": "[[nl 9 17 1 | (-oo,15]]]",
     "c": "The closed circle shows that 15 is allowed."
    },
    {
     "w": "At most $15$ means $15$ or fewer",
     "r": "Translate the phrase.",
     "rules": [
      [
       "Words for inequalities",
       "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
       "\"at most\" $15$"
      ]
     ],
     "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
    },
    {
     "k": "A ride with $15$ people is allowed, and one with $16$ is not."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b2-a-s-m2",
   "type": "mcq",
   "kind": "Divide by a negative",
   "stem": "The solution of $-5x > 35$ is",
   "opts": [
    {
     "t": "$x < 7$",
     "fb": "$35 \\div (-5)$ is negative.",
     "ok": false,
     "y": "Lost the sign of the quotient."
    },
    {
     "t": "$x > -7$",
     "fb": "The sign must reverse.",
     "ok": false,
     "y": "Kept the symbol although the divisor is negative."
    },
    {
     "t": "$x < -7$",
     "fb": "Dividing by a negative reverses the sign.",
     "ok": true
    },
    {
     "t": "$x > 40$",
     "fb": "Divide by $-5$. Do not add $5$.",
     "ok": false,
     "y": "Added $5$ where a division is needed."
    }
   ],
   "sol": [
    {
     "p": "The divisor is $-5$, so the symbol must turn."
    },
    {
     "w": "$x < \\dfrac{35}{-5}$",
     "r": "Divide both sides by $-5$ and reverse the sign.",
     "rules": [
      [
       "Multiplying by a negative number",
       "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
       "dividing by $-5$"
      ]
     ],
     "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
    },
    {
     "w": "$x < -7$",
     "r": "Work out the quotient."
    },
    {
     "f": "[[nl -13 0 1 | (-oo,-7)]]",
     "c": ""
    },
    {
     "k": "The value $x = -8$ gives $40$, which is above $35$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b2-a-s-m3",
   "type": "mcq",
   "kind": "Two steps",
   "stem": "The solution of $2x + 7 > 1$ is",
   "opts": [
    {
     "t": "$x > -3$",
     "fb": "Subtract $7$, then divide by $2$.",
     "ok": true
    },
    {
     "t": "$x < -3$",
     "fb": "Dividing by a positive number keeps the sign.",
     "ok": false,
     "y": "Turned the symbol for a positive divisor."
    },
    {
     "t": "$x > -12$",
     "fb": "Divide $-6$ by $2$.",
     "ok": false,
     "y": "Multiplied by $2$ instead of dividing."
    },
    {
     "t": "$x > 4$",
     "fb": "Subtract $7$ from $1$. Do not add it.",
     "ok": false,
     "y": "Added $7$ instead of subtracting it."
    }
   ],
   "sol": [
    {
     "p": "Undo the $+7$ first, then the multiplication by $2$."
    },
    {
     "w": "$2x > -6$",
     "r": "Subtract $7$ from both sides.",
     "rules": [
      [
       "Adding to both sides",
       "if $a < b$, then $a + c < b + c$, and the same for subtracting",
       "subtract $7$"
      ]
     ],
     "y": "Both sides move the same distance along the number line, so their order stays."
    },
    {
     "w": "$x > -3$",
     "r": "Divide both sides by $2$.",
     "rules": [
      [
       "Multiplying by a positive number",
       "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
       "dividing by $2$"
      ]
     ],
     "y": "A positive factor stretches the number line without turning it, so the order stays."
    },
    {
     "f": "[[nl -8 3 1 | (-3,oo)]]",
     "c": ""
    },
    {
     "k": "With $x = 0$ the left side is $7$, greater than $1$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b2-a-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A lift holds at most $8$ people. There are $3$ people in it. Which inequality gives the number of people, $n$, who can still get in?",
   "opts": [
    {
     "t": "$n + 3 < 8$",
     "fb": "$8$ people are allowed.",
     "ok": false,
     "y": "Left out the limit itself."
    },
    {
     "t": "$3n \\le 8$",
     "fb": "The new people are added to the $3$, not multiplied.",
     "ok": false,
     "y": "Multiplied in place of adding."
    },
    {
     "t": "$n + 3 \\le 8$",
     "fb": "The total may equal $8$ but not pass it.",
     "ok": true
    },
    {
     "t": "$n + 3 \\ge 8$",
     "fb": "This says that there must be $8$ or more.",
     "ok": false,
     "y": "Read \"at most\" as \"at least\"."
    }
   ],
   "sol": [
    {
     "p": "Write the total number of people, then use the words \"at most\"."
    },
    {
     "w": "total $= n + 3$",
     "r": "Add the new people to the $3$ already there."
    },
    {
     "w": "$n + 3 \\le 8$",
     "r": "\"At most $8$\" means $8$ or fewer.",
     "rules": [
      [
       "Words for inequalities",
       "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
       "at most: $\\le$"
      ]
     ],
     "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
    },
    {
     "k": "It gives $n \\le 5$, and $5 + 3 = 8$ people is allowed."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b2-a-s-m5",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is the solution of $x > 1$ OR $x < 5$?",
   "opts": [
    {
     "t": "No solution",
     "fb": "$x = 3$ makes both statements true.",
     "ok": false,
     "y": "Saw two conditions and assumed that they clash."
    },
    {
     "t": "$x < 1$ or $x > 5$",
     "fb": "These numbers do work, but so do the ones in between.",
     "ok": false,
     "y": "Kept the two outer parts and lost the middle."
    },
    {
     "t": "$1 < x < 5$",
     "fb": "This would be right for AND.",
     "ok": false,
     "y": "Read OR as AND and kept only the overlap."
    },
    {
     "t": "All real numbers",
     "fb": "Every number is more than $1$, or less than $5$, or both.",
     "ok": true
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
    5
   ],
   "calc": true
  },
  {
   "id": "b2-a-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which inequality matches this graph?\n\n[[nl -6 6 | (-oo,-4] U [4,oo)]]",
   "opts": [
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
    },
    {
     "t": "$|x| > 4$",
     "fb": "The closed circles show that $-4$ and $4$ are included.",
     "ok": false,
     "y": "Used a strict symbol, which would need open circles."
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
    6
   ],
   "calc": true
  },
  {
   "id": "b2-a-s-f1",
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
       "p": "Translate the phrase: a ceiling that may be reached."
      },
      {
       "w": "\"No more than\" means less than or equal to",
       "r": "Choose the sign from the words.",
       "m": "M1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"no more than\" $400$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "$w \\le 400$",
       "r": "Write the inequality.",
       "m": "A1"
      },
      {
       "k": "A load of exactly $400$ kg is safe."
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
       "p": "Mark the end value with the right circle, then shade the values that work."
      },
      {
       "w": "Use a closed circle at $400$",
       "r": "$400$ is allowed.",
       "m": "M1",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "the symbol is $\\le$"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "w": "[[nl 100 600 100 | (-oo,400]]]",
       "r": "Shade to the left of 400.",
       "m": "A1"
      },
      {
       "k": "A lighter load such as $200$ kg sits inside the shading."
      }
     ],
     "ans": "Closed circle at $400$, shaded to the left"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b2-a-s-f2",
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
       "p": "$x$ is divided by $-4$, so multiply by $-4$ and turn the symbol."
      },
      {
       "w": "$x \\le 3 \\cdot (-4)$",
       "r": "Multiply both sides by $-4$ and reverse the sign.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -4$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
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
      },
      {
       "k": "Trying $x = -20$ gives $5$, which is at least $3$."
      }
     ],
     "ans": "$x \\le -12$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b2-a-s-f3",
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
       "p": "Simplify the left side, then collect $x$ on the side that keeps it positive."
      },
      {
       "w": "$3 - 2x \\le 4x - 9$",
       "r": "Expand the bracket and collect the numbers.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-2$ multiplies $x$ and $1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$12 \\le 6x$",
       "r": "Add $2x$ and $9$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "add $2x$ and $9$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$x \\ge 2$",
       "r": "Divide both sides by $6$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $6$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "f": "[[nl -2 8 1 | [2,oo)]]",
       "c": ""
      },
      {
       "k": "At $x = 2$ both sides are $-1$."
      }
     ],
     "ans": "$x \\ge 2$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b2-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Hiring a boat",
   "stem": "A group hires a boat for $1500$ baht and pays $250$ baht for each hour. They can spend no more than $3200$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an inequality for the number of hours, $h$.",
     "sol": [
      {
       "p": "The hire is paid once, and the hourly price depends on $h$."
      },
      {
       "w": "$1500 + 250h$",
       "r": "Write the total cost.",
       "m": "M1"
      },
      {
       "w": "$1500 + 250h \\le 3200$",
       "r": "\"No more than\" allows $3200$ itself.",
       "m": "A1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "at most: $\\le$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "$1$ hour costs $1750$ baht, which is allowed."
      }
     ],
     "ans": "$1500 + 250h \\le 3200$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The boat is hired for whole hours only. What is the longest time they can have?",
     "sol": [
      {
       "p": "Solve the inequality, then choose a whole number that keeps to the limit."
      },
      {
       "w": "$250h \\le 1700$",
       "r": "Subtract $1500$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "$c = -1500$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$h \\le 6.8$",
       "r": "Divide both sides by $250$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $250$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$6$ hours",
       "r": "Round down, because $7$ hours would cost too much.",
       "m": "A1",
       "rules": [
        [
         "Rounding to suit the context",
         "items that must cover an amount round up; items that fit inside it round down",
         "the cost must fit inside the limit"
        ]
       ],
       "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
      },
      {
       "k": "$6$ hours cost $3000$ baht and $7$ hours cost $3250$ baht."
      }
     ],
     "ans": "$6$ hours"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b2-a-s-f5",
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
    5
   ],
   "calc": true
  },
  {
   "id": "b2-a-s-f6",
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
    6
   ],
   "calc": true
  },
  {
   "id": "b2-a-s-f7",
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
       "p": "The fee is paid once and the monthly charge repeats. The total cannot pass the budget."
      },
      {
       "w": "$500 + 300m$",
       "r": "Add the fee to the monthly cost.",
       "m": "M1"
      },
      {
       "w": "$500 + 300m \\le 2600$",
       "r": "\"At most\" means less than or equal to.",
       "m": "A1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at most\" $2600$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "One month would cost $800$ baht, well within the limit."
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
       "p": "Remove the fee, then divide by the monthly cost."
      },
      {
       "w": "$300m \\le 2100$",
       "r": "Subtract $500$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $500$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$m \\le 7$",
       "r": "Divide both sides by $300$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $300$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "k": "Seven months cost exactly $2600$ baht."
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
       "p": "Shade from zero up to the limit, then read the largest value."
      },
      {
       "w": "[[nl 0 10 1 | [0,7]]]",
       "r": "The number of months cannot be negative.",
       "m": "A1"
      },
      {
       "w": "$7$ months",
       "r": "Read the largest value shaded.",
       "m": "A1",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "closed circles at $0$ and $7$"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "k": "An eighth month would raise the cost to $2900$ baht."
      }
     ],
     "ans": "$7$ months"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    3,
    4
   ],
   "calc": true
  },
  {
   "id": "b2-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Eggs for sale",
   "stem": "A farm sells an egg as \"medium\" if its mass, $m$ grams, is at least $53$ and less than $63$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the masses of medium eggs as a compound inequality, and graph them.",
     "sol": [
      {
       "p": "\"At least\" includes its number and \"less than\" does not. The mass is between the two."
      },
      {
       "w": "$53 \\le m < 63$",
       "r": "Join the two conditions around $m$.",
       "m": "A1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "at least: $\\le$ on the left of $m$; less than: $<$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "[[nl 48 68 5 | [53,63)]]",
       "r": "Draw a closed circle at $53$ and an open circle at $63$, and shade between them.",
       "m": "A1",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         ""
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "k": "A $53$ g egg is medium and a $63$ g egg is not, as the two circles show."
      }
     ],
     "ans": "$53 \\le m < 63$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "A box has a mass of $40$ g. It holds $10$ medium eggs of equal mass. Find the possible total masses, $T$ grams.",
     "sol": [
      {
       "p": "The total is built from $m$: multiply by $10$, then add $40$. Do the same to all parts of the inequality."
      },
      {
       "w": "$530 \\le 10m < 630$",
       "r": "Multiply all three parts by $10$.",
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
       "w": "$570 \\le 10m + 40 < 670$",
       "r": "Add $40$ to all three parts.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "$c = 40$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$570 \\le T < 670$",
       "r": "Replace $10m + 40$ with $T$.",
       "m": "A1"
      },
      {
       "k": "Ten $60$ g eggs in a box have a mass of $640$ g, which is inside this range."
      }
     ],
     "ans": "$570 \\le T < 670$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A scale is correct to within $2$ g. It shows $64$ g. Write an absolute value inequality for the true mass, $m$, and say whether the egg can be medium.",
     "sol": [
      {
       "p": "\"Within $2$ g\" is a distance of at most $2$ from the reading."
      },
      {
       "w": "$|m - 64| \\le 2$",
       "r": "Write the distance between the true mass and the reading.",
       "m": "M1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "from $m$ to $64$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "w": "$62 \\le m \\le 66$",
       "r": "Write it as an AND, and add $64$ to all parts.",
       "m": "A1",
       "rules": [
        [
         "Absolute value inside a bound",
         "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
         "the bound is $2$"
        ]
       ],
       "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
      },
      {
       "w": "Yes: a mass from $62$ g to just under $63$ g is medium",
       "r": "Compare with part (a).",
       "m": "R1"
      },
      {
       "k": "$62.5$ g is $1.5$ g from $64$ g, and it is less than $63$ g."
      }
     ],
     "ans": "$|m - 64| \\le 2$; yes, it can be medium"
    }
   ],
   "marks": 8,
   "pages": [
    1,
    5,
    6
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "b2-b-s-m1",
   "type": "mcq",
   "kind": "Read the graph",
   "stem": "Which inequality is shown on the number line?\n\n[[nl -6 6 1 | [-2,oo)]]",
   "opts": [
    {
     "t": "$x \\le -2$",
     "fb": "That shading goes left.",
     "ok": false,
     "y": "Read the shading in the wrong direction."
    },
    {
     "t": "$x > -2$",
     "fb": "An open circle would show that.",
     "ok": false,
     "y": "Read a closed circle as an open one."
    },
    {
     "t": "$x \\ge -2$",
     "fb": "The closed circle includes $-2$ and the shading goes right.",
     "ok": true
    },
    {
     "t": "$x < -2$",
     "fb": "That shading goes left and leaves out $-2$.",
     "ok": false,
     "y": "Got both the circle and the direction wrong."
    }
   ],
   "sol": [
    {
     "p": "Read the circle first, then the direction of the shading."
    },
    {
     "w": "Closed circle at $-2$, shaded to the right",
     "r": "Read the circle and the direction.",
     "rules": [
      [
       "Circles on a number line",
       "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
       "a closed circle means the end value is included"
      ]
     ],
     "y": "A closed circle marks an end value that is itself a solution."
    },
    {
     "k": "The number $0$ is shaded, and $0 \\ge -2$ is true."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b2-b-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "For which inequality must the symbol be reversed when you solve it?",
   "opts": [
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
     "t": "$3x < -12$",
     "fb": "You divide by $3$, which is positive.",
     "ok": false,
     "y": "Reacted to the minus sign on the right. Only the number you divide by matters."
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
    2
   ],
   "calc": true
  },
  {
   "id": "b2-b-s-m3",
   "type": "mcq",
   "kind": "No solution",
   "stem": "Which inequality has no solution?",
   "opts": [
    {
     "t": "$2x + 3 < x + 1$",
     "fb": "The solutions are $x < -2$.",
     "ok": false,
     "y": "Missed that values below $-2$ work."
    },
    {
     "t": "$2(x + 3) < 2x + 1$",
     "fb": "It becomes $6 < 1$, which is false for every $x$.",
     "ok": true
    },
    {
     "t": "$3x < 3$",
     "fb": "The solutions are $x < 1$.",
     "ok": false,
     "y": "Thought a small bound means that nothing works."
    },
    {
     "t": "$2(x + 3) > 2x + 1$",
     "fb": "It becomes $6 > 1$, which is true for every $x$.",
     "ok": false,
     "y": "Read a true statement as false."
    }
   ],
   "sol": [
    {
     "p": "Simplify each one. No solution shows up as a false statement without $x$."
    },
    {
     "w": "$2x + 6 < 2x + 1$",
     "r": "Expand the bracket.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$2$ multiplies $x$ and $3$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "w": "$6 < 1$ is false",
     "r": "Subtract $2x$ from both sides.",
     "rules": [
      [
       "Adding to both sides",
       "if $a < b$, then $a + c < b + c$, and the same for subtracting",
       "subtract $2x$"
      ]
     ],
     "y": "Both sides move the same distance along the number line, so their order stays."
    },
    {
     "k": "The left side is always $5$ bigger than the right."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b2-b-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A school rents buses for $212$ students. Each bus has $40$ seats, so $40b \\ge 212$ and $b \\ge 5.3$. How many buses are needed?",
   "opts": [
    {
     "t": "$7$",
     "fb": "Seven buses work, but fewer are enough.",
     "ok": false,
     "y": "Did not look for the smallest number."
    },
    {
     "t": "$5.3$",
     "fb": "Part of a bus cannot be rented.",
     "ok": false,
     "y": "Left the answer to the inequality as it was."
    },
    {
     "t": "$6$",
     "fb": "Five buses have only $200$ seats, so one more is needed.",
     "ok": true
    },
    {
     "t": "$5$",
     "fb": "Five buses hold $200$ students, which leaves $12$ behind.",
     "ok": false,
     "y": "Rounded $5.3$ to the nearest whole number."
    }
   ],
   "sol": [
    {
     "p": "$b$ counts buses, so it is whole. Every student needs a seat, which tells you how to round."
    },
    {
     "w": "$b \\ge 5.3$",
     "r": "Read the solution. The number of buses must be $5.3$ or more.",
     "rules": [
      [
       "Rounding to suit the context",
       "items that must cover an amount round up; items that fit inside it round down",
       "seats must cover all the students"
      ]
     ],
     "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
    },
    {
     "w": "$b = 6$",
     "r": "Round up to the next whole number."
    },
    {
     "k": "$6 \\times 40 = 240 \\ge 212$, but $5 \\times 40 = 200$ is too few."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b2-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which compound inequality has no solution?",
   "opts": [
    {
     "t": "$x < -2$ AND $x > 3$",
     "fb": "No number is below $-2$ and above $3$ at once.",
     "ok": true
    },
    {
     "t": "$x > -2$ AND $x > 3$",
     "fb": "Try $x = 4$.",
     "ok": false,
     "y": "These graphs point the same way and overlap for $x > 3$."
    },
    {
     "t": "$x < -2$ OR $x > 3$",
     "fb": "OR needs only one statement to be true.",
     "ok": false,
     "y": "This has solutions in two pieces. For example, $x = 5$ works."
    },
    {
     "t": "$x > -2$ AND $x < 3$",
     "fb": "Try $x = 0$.",
     "ok": false,
     "y": "These graphs overlap between $-2$ and $3$."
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
    5
   ],
   "calc": true
  },
  {
   "id": "b2-b-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which graph shows the solution of $|x| < 3$?",
   "opts": [
    {
     "t": "[[nl -6 6 | (-oo,3)]]",
     "fb": "Test $x = -5$ in the inequality.",
     "ok": false,
     "y": "This is $x < 3$. It forgets that numbers far to the left are also far from $0$."
    },
    {
     "t": "[[nl -6 6 | [-3,3]]]",
     "fb": "Test $x = 3$ in the inequality.",
     "ok": false,
     "y": "The closed circles let in $-3$ and $3$, but $|3| < 3$ is false."
    },
    {
     "t": "[[nl -6 6 | (-3,3)]]",
     "fb": "These numbers are less than $3$ units from $0$.",
     "ok": true
    },
    {
     "t": "[[nl -6 6 | (-oo,-3) U (3,oo)]]",
     "fb": "Test $x = 5$ in the inequality.",
     "ok": false,
     "y": "This is $|x| > 3$, the numbers that are more than $3$ units from $0$."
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
    6
   ],
   "calc": true
  },
  {
   "id": "b2-b-s-f1",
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
       "p": "The circle shows whether $-2$ is included, and the shading shows the direction."
      },
      {
       "w": "The circle is closed and the shading goes left",
       "r": "Read the graph.",
       "m": "M1",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "a closed circle at $-2$"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "w": "$t \\le -2$",
       "r": "Write the inequality.",
       "m": "A1"
      },
      {
       "k": "A temperature of $-6$ is shaded, and $-6 \\le -2$."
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
       "p": "Test each temperature in the inequality from (a)."
      },
      {
       "w": "Safe at $-2^\\circ$C",
       "r": "The closed circle includes $-2$.",
       "m": "A1"
      },
      {
       "w": "Not safe at $0^\\circ$C",
       "r": "$0 > -2$, so $0$ is not shaded.",
       "m": "A1",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "$t = -2$, then $t = 0$"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "k": "On the number line $0$ lies to the right of the closed circle."
      }
     ],
     "ans": "Safe at $-2$, not at $0$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b2-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Two graphs, two inequalities",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $x - 5 > -8$ and graph the solution.",
     "sol": [
      {
       "p": "$5$ is subtracted from $x$, so add $5$. Adding never turns the sign."
      },
      {
       "w": "$x > -3$",
       "r": "Add $5$ to both sides.",
       "m": "A1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "$c = 5$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "[[nl -7 5 1 | (-3,oo)]]",
       "r": "Draw an open circle at $-3$ and shade to the right.",
       "m": "A1",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "$>$ leaves out $-3$"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "k": "$x = 0$ is shaded, and $0 - 5 = -5 > -8$ is true."
      }
     ],
     "ans": "$x > -3$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The solution of $kx \\le 24$ is shown on the number line. Find $k$.\n\n[[nl -14 2 2 | [-8,oo)]]",
     "sol": [
      {
       "p": "Read the solution first. The sign points the other way from the one in the question, which tells you the sign of $k$."
      },
      {
       "w": "The graph shows $x \\ge -8$",
       "r": "Read the closed circle and the shading.",
       "m": "A1",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "closed at $-8$"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "w": "$\\dfrac{24}{k} = -8$",
       "r": "The boundary comes from dividing $24$ by $k$.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "the sign turned, so $k < 0$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$k = -3$",
       "r": "Solve for $k$.",
       "m": "A1"
      },
      {
       "k": "$-3x \\le 24$ gives $x \\ge -8$, as in the graph."
      }
     ],
     "ans": "$k = -3$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b2-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Perimeter limits",
   "stem": "The rectangle has a perimeter of more than $50$ cm.\n\n[[geo auto 260 120 | poly 0,0 11,0 11,4 0,4 | side 11,0 0,0 2x + 3 | side 11,4 11,0 x − 2]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that $6x + 2 > 50$.",
     "sol": [
      {
       "p": "Two lengths and two widths make the perimeter. Add them and simplify."
      },
      {
       "w": "$2(2x + 3) + 2(x - 2) > 50$",
       "r": "Double the length and the width, and add.",
       "m": "M1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$l = 2x + 3$, $w = x - 2$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "w": "$4x + 6 + 2x - 4 > 50$, so $6x + 2 > 50$",
       "r": "Expand and collect like terms.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         ""
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "For $x = 10$ the sides are $23$ and $8$, with perimeter $62$, and $6(10) + 2 = 62$."
      }
     ],
     "ans": "$6x + 2 > 50$ (shown)"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve the inequality.",
     "sol": [
      {
       "p": "Undo the $+2$, then the multiplication by $6$."
      },
      {
       "w": "$6x > 48$",
       "r": "Subtract $2$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "$c = -2$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$x > 8$",
       "r": "Divide both sides by $6$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $6$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "k": "At $x = 8$ the sides are $19$ and $6$, with perimeter exactly $50$."
      }
     ],
     "ans": "$x > 8$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b2-b-s-f4",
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
       "p": "Add all four sides, with the longer ones $w + 6$, and keep within the fence."
      },
      {
       "w": "$2w + 2(w + 6)$",
       "r": "The perimeter is twice the width plus twice the length.",
       "m": "M1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$l = w + 6$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "w": "$4w + 12 \\le 48$",
       "r": "\"At most\" means less than or equal to.",
       "m": "A1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at most\" $48$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "A width of $1$ m uses only $16$ m of fence."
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
       "p": "Solve the inequality and take its largest value."
      },
      {
       "w": "$w \\le 9$, so $9$ m",
       "r": "Subtract $12$, then divide by $4$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $4$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "f": "[[nl 0 13 1 | (0,9]]]",
       "c": "The width must also be more than $0$."
      },
      {
       "k": "Width $9$ and length $15$ use all $48$ m."
      }
     ],
     "ans": "$9$ m"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b2-b-s-f5",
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
    5
   ],
   "calc": true
  },
  {
   "id": "b2-b-s-f6",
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
    6
   ],
   "calc": true
  },
  {
   "id": "b2-b-s-f7",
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
       "p": "The average is the total of four scores divided by $4$."
      },
      {
       "w": "$\\dfrac{72 + 85 + 79 + x}{4}$",
       "r": "Add the four scores and divide by $4$.",
       "m": "M1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "the four test scores"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "$\\dfrac{236 + x}{4} \\ge 80$",
       "r": "\"At least\" means greater than or equal to.",
       "m": "A1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at least\" $80$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "The three known scores add to $236$."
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
       "p": "Undo the division first, then the addition."
      },
      {
       "w": "$236 + x \\ge 320$",
       "r": "Multiply both sides by $4$.",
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
       "w": "$x \\ge 84$",
       "r": "Subtract $236$ from both sides.",
       "m": "A1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $236$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "k": "With $84$ the four scores total $320$, an average of $80$."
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
       "p": "Scores stop at $100$, so count the whole numbers from the lowest to the highest."
      },
      {
       "w": "[[nl 70 110 5 | [84,100]]]",
       "r": "The scores run from 84 to 100.",
       "m": "M1"
      },
      {
       "w": "$100 - 84 + 1 = 17$",
       "r": "Count both end values.",
       "m": "A1",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "closed circles include $84$ and $100$"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "k": "There are $16$ steps from $84$ to $100$, and one more number than steps."
      }
     ],
     "ans": "$17$"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    3,
    4
   ],
   "calc": true
  },
  {
   "id": "b2-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Growing mushrooms",
   "stem": "Mushrooms grow well when the temperature, $t$ °C, satisfies $|t - 18| \\le 4$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve the inequality and graph the solution.",
     "sol": [
      {
       "p": "The absolute value is alone and is at most $4$, so $t$ is between two numbers."
      },
      {
       "w": "$-4 \\le t - 18 \\le 4$",
       "r": "Write the absolute value as an AND.",
       "m": "M1",
       "rules": [
        [
         "Absolute value inside a bound",
         "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
         "the bound is $4$"
        ]
       ],
       "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
      },
      {
       "w": "$14 \\le t \\le 22$",
       "r": "Add $18$ to all three parts.",
       "m": "A1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "$c = 18$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "[[nl 10 26 2 | [14,22]]]",
       "r": "Draw closed circles at $14$ and $22$, and shade between them.",
       "m": "A1",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         ""
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "k": "The middle of $14$ and $22$ is $18$, and each end is $4$ away from it."
      }
     ],
     "ans": "$14 \\le t \\le 22$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A heater comes on when the temperature is below $14$ °C, and a fan comes on when it is above $22$ °C. Write one compound inequality for the temperatures at which a machine is running.",
     "sol": [
      {
       "p": "Either machine counts, so this is an OR."
      },
      {
       "w": "$t < 14$ or $t > 22$",
       "r": "Join the two conditions with OR.",
       "m": "M1A1",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "OR: at least one is true"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "w": "The ends $14$ and $22$ are left out",
       "r": "\"Below\" and \"above\" do not include the number itself.",
       "m": ""
      },
      {
       "k": "At $18$ °C neither part is true, and neither machine runs."
      }
     ],
     "ans": "$t < 14$ or $t > 22$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The room is at $30$ °C and the fan cools it by $2.5$ °C each hour. After how many hours, $h$, is the temperature in the range for the first time?",
     "sol": [
      {
       "p": "Write the temperature after $h$ hours, and make it no more than the top of the range."
      },
      {
       "w": "$30 - 2.5h \\le 22$",
       "r": "Write an inequality for the temperature.",
       "m": "M1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "at most: $\\le$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "$-2.5h \\le -8$",
       "r": "Subtract $30$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "$c = -30$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$h \\ge 3.2$",
       "r": "Divide both sides by $-2.5$ and reverse the sign.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -2.5$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "k": "After $3.2$ hours the room has cooled by $2.5 \\times 3.2 = 8$ °C, to $22$ °C."
      }
     ],
     "ans": "After $3.2$ hours"
    }
   ],
   "marks": 8,
   "pages": [
    1,
    5,
    6
   ],
   "calc": true
  }
 ]
};
