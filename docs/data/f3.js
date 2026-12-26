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
       "ok": false,
       "y": "Took \"not included\" to mean that nothing works."
      },
      {
       "t": "$3$ is the only solution",
       "fb": "An inequality has many solutions.",
       "ok": false,
       "y": "Took the circle to be the whole answer."
      },
      {
       "t": "$3$ is a solution",
       "fb": "A closed circle shows that.",
       "ok": false,
       "y": "Read an open circle as a closed one."
      },
      {
       "t": "$3$ is not a solution",
       "fb": "Open circles go with $<$ and $>$.",
       "ok": true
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
     "id": "f3-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which inequality says \"you must be at least $12$ years old\"?",
     "opts": [
      {
       "t": "$a > 12$",
       "fb": "This leaves out $12$.",
       "ok": false,
       "y": "Left out the boundary age."
      },
      {
       "t": "$a \\ge 12$",
       "fb": "\"At least\" includes $12$.",
       "ok": true
      },
      {
       "t": "$a \\le 12$",
       "fb": "This means at most $12$.",
       "ok": false,
       "y": "Read \"at least\" as \"at most\"."
      },
      {
       "t": "$a < 12$",
       "fb": "This means under $12$.",
       "ok": false,
       "y": "Reversed the direction and left out the boundary."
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
       "ok": false,
       "y": "Confused $<$ with $\\le$."
      },
      {
       "t": "Negative numbers cannot be graphed",
       "fb": "Every real number has a place.",
       "ok": false,
       "y": "Thought a number line has no room for numbers below zero."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Test $0$: $0 < -2$ is false.",
       "ok": false,
       "y": "Did not test a number from the shaded side."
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
       "ok": false,
       "y": "Repeated the subtraction instead of undoing it."
      },
      {
       "t": "reverse the sign",
       "fb": "Adding never reverses the sign.",
       "ok": false,
       "y": "Turned the sign although nothing negative multiplies or divides."
      },
      {
       "t": "multiply both sides by $\\dfrac34$",
       "fb": "The $\\tfrac34$ is not multiplying $x$.",
       "ok": false,
       "y": "Treated a subtraction as a multiplication."
      }
     ],
     "sol": [
      {
       "p": "Look at what is done to $x$ and do the opposite to both sides."
      },
      {
       "w": "$x > 2 + \\dfrac34$",
       "r": "Undo the subtraction.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "add $\\tfrac34$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "f": "[[nl 1 6 1 | (2.75,oo)]]",
       "c": "The solutions are to the right of $2\\f34$."
      },
      {
       "k": "A value such as $x = 3$ gives $2.25 > 2$, which is true."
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
       "ok": false,
       "y": "Dropped the comparison itself."
      },
      {
       "t": "It stays the same",
       "fb": "Only multiplying or dividing by a negative reverses it.",
       "ok": true
      },
      {
       "t": "It becomes an equals sign",
       "fb": "The relation is still an inequality.",
       "ok": false,
       "y": "Thought that subtracting changes the kind of statement."
      },
      {
       "t": "It reverses",
       "fb": "Reversal is not caused by adding or subtracting.",
       "ok": false,
       "y": "Saw a negative and reversed, although nothing is multiplied."
      }
     ],
     "sol": [
      {
       "p": "Only multiplying or dividing by a negative turns the sign, so check which operation this is."
      },
      {
       "w": "Adding or subtracting keeps the order",
       "r": "Recall the property.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "$c$ may be negative too"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "k": "Taking $-5$ from both sides of $2 < 3$ gives $7 < 8$, still true."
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
       "ok": false,
       "y": "Added where the $8$ needs to be taken away."
      },
      {
       "t": "Nothing went wrong",
       "fb": "Test $x = 0$: $5 < 8$ is true.",
       "ok": false,
       "y": "Did not test a value of $x$."
      },
      {
       "t": "The sides were swapped without turning the sign: $x > -3$",
       "fb": "$-3 < x$ means $x > -3$.",
       "ok": true
      },
      {
       "t": "The answer should be $x > 13$",
       "fb": "$5 - 8 = -3$.",
       "ok": false,
       "y": "Added $8$ to $5$."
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
         "p": "Add $4.1$ to free $n$, then turn the statement round so that $n$ comes first."
        },
        {
         "w": "$-2.6 + 4.1 \\ge n$",
         "r": "Add $4.1$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "add $4.1$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$n \\le 1.5$",
         "r": "Write the variable first.",
         "m": "A1"
        },
        {
         "f": "[[nl -1 4 0.5 | (-oo,1.5]]]",
         "c": ""
        },
        {
         "k": "At $n = 1.5$ both sides of the first statement are $-2.6$."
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
         "p": "Subtract $\\tfrac23$ from both sides, using a common denominator."
        },
        {
         "w": "$p < \\dfrac14 - \\dfrac23$",
         "r": "Subtract $\\tfrac23$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $\\tfrac23$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$p < -\\dfrac{5}{12}$",
         "r": "Use twelfths.",
         "m": "A1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "$\\dfrac{3}{12} - \\dfrac{8}{12}$"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "k": "A clearly smaller $p$, such as $-1$, gives $-\\tfrac13$, below $\\tfrac14$."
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
         "p": "Money spent, extra spending and bus money together cannot exceed what you have."
        },
        {
         "w": "$285 + s + 60 \\le 500$",
         "r": "All the spending and the bus money fit inside $500$.",
         "m": "M1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"at least\" $60$ must remain"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "w": "$s + 345 \\le 500$",
         "r": "Add the known amounts.",
         "m": "M1"
        },
        {
         "w": "$s \\le 155$",
         "r": "Subtract $345$ from both sides.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $345$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "f": "[[nl 0 200 20 | [0,155]]]",
         "c": "The extra amount cannot be negative."
        },
        {
         "k": "Spending $155$ more leaves exactly $60$ baht."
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
         "p": "Compare the price with the limit from (a)."
        },
        {
         "w": "No, because $160 > 155$",
         "r": "Compare with the limit.",
         "m": "A1",
         "rules": [
          [
           "Solution of an inequality",
           "a value that makes the statement true",
           "$160$ does not satisfy $s \\le 155$"
          ]
         ],
         "y": "Substituting the value shows at once whether the statement holds."
        },
        {
         "k": "After paying $160$ only $55$ baht would be left for the bus."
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
       "ok": false,
       "y": "Looked at the sign of the answer, not of the number used."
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
      },
      {
       "t": "When multiplying or dividing both sides by a negative number",
       "fb": "Negation reverses order.",
       "ok": true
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
     "id": "f3-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To solve $-\\dfrac{x}{4} \\ge 3$,",
     "opts": [
      {
       "t": "add $4$ to both sides",
       "fb": "The $4$ is dividing.",
       "ok": false,
       "y": "Tried to undo a division with an addition."
      },
      {
       "t": "multiply both sides by $-4$ and keep the sign",
       "fb": "Multiplying by a negative reverses it.",
       "ok": false,
       "y": "Forgot that the multiplier is negative."
      },
      {
       "t": "multiply both sides by $-4$ and reverse the sign",
       "fb": "This gives $x \\le -12$.",
       "ok": true
      },
      {
       "t": "multiply both sides by $4$",
       "fb": "Then the left side is still negative.",
       "ok": false,
       "y": "Left the minus sign on $x$."
      }
     ],
     "sol": [
      {
       "p": "$x$ is divided by $-4$. Undo that by multiplying by $-4$, and watch the sign."
      },
      {
       "f": "[[nl -16 -8 1 | (-oo,-12]]]",
       "c": "The solution is x ≤ −12."
      },
      {
       "w": "$x \\le -12$",
       "r": "Multiply by $-4$ and turn the sign.",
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
       "k": "Trying $x = -16$ gives $4 \\ge 3$, which is true."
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
       "ok": false,
       "y": "Lost the sign of the quotient."
      },
      {
       "t": "The sign must reverse because $-20$ is negative",
       "fb": "Only the number you divide by matters.",
       "ok": false,
       "y": "Judged by the number being divided instead of the divisor."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Test $x = 0$: $0 < -20$ is false.",
       "ok": false,
       "y": "Did not test a value of $x$."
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
         "p": "Divide by the coefficient. It is positive, so the symbol stays."
        },
        {
         "w": "$x \\le 42 \\div 6$",
         "r": "Divide both sides by $6$.",
         "m": "M1",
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
         "w": "$x \\le 7$",
         "r": "Keep the sign, since $6 > 0$.",
         "m": "A1"
        },
        {
         "f": "[[nl 2 10 1 | (-oo,7]]]",
         "c": ""
        },
        {
         "k": "Six sevens are $42$, so the end value is included."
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
         "p": "The coefficient is negative, so the symbol turns when you divide."
        },
        {
         "w": "$y > 18 \\div (-3)$",
         "r": "Divide by $-3$ and reverse the sign.",
         "m": "M1",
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
         "w": "$y > -6$",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "f": "[[nl -9 0 1 | (-6,oo)]]",
         "c": ""
        },
        {
         "k": "At $y = 0$ the left side is $0$, which is below $18$."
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
         "p": "Multiply by the reciprocal of $-\\tfrac25$, and turn the symbol because it is negative."
        },
        {
         "w": "$w < 8 \\times \\left(-\\dfrac52\\right)$",
         "r": "Multiply by the reciprocal and reverse the sign.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -\\tfrac52$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$w < -20$",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "f": "[[nl -26 -14 2 | (-oo,-20)]]",
         "c": ""
        },
        {
         "k": "With $w = -25$ the left side is $10$, and $10 > 8$."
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
         "p": "$m$ is divided by a negative decimal, so multiply by it and turn the symbol."
        },
        {
         "w": "$m \\ge (-4)(-1.5)$",
         "r": "Multiply by $-1.5$ and reverse the sign.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = -1.5$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$m \\ge 6$",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "f": "[[nl 2 11 1 | [6,oo)]]",
         "c": ""
        },
        {
         "k": "Choosing $m = 9$ gives $-6$, which is at most $-4$."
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
         "p": "$a$ is negative, so dividing by it turns the symbol."
        },
        {
         "w": "$x < 6$",
         "r": "Divide by $a$ and reverse the sign, since $a < 0$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "$c = a$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "Check with $a = -1$, $x = 0$: $0 > -6$ is true",
         "r": "Test a value.",
         "m": "A1"
        },
        {
         "k": "A value outside, such as $x = 10$, gives $-10 > -6$, which is false."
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
         "p": "The same division, now by a positive number."
        },
        {
         "w": "$x > 6$",
         "r": "Divide by $a$ and keep the sign.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "$c = a$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "The sign of the coefficient decides the direction",
         "r": "Summarize the two cases.",
         "m": "R1"
        },
        {
         "k": "With $a = 2$, the value $x = 7$ gives $14 > 12$."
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
       "ok": false,
       "y": "Read a true statement as a false one."
      },
      {
       "t": "$x > -3$",
       "fb": "The $x$ terms cancel.",
       "ok": false,
       "y": "Turned the final numbers into a limit on $x$."
      },
      {
       "t": "all real numbers",
       "fb": "The statement is true for every $x$.",
       "ok": true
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
     "id": "f3-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To solve $7 - 3x \\ge 19$,",
     "opts": [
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
       "t": "add $3x$ only to the left",
       "fb": "Both sides must change.",
       "ok": false,
       "y": "Changed one side only."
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
     "id": "f3-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student expands $-2(x - 5) < 4$ as $-2x - 10 < 4$. What is wrong?",
     "opts": [
      {
       "t": "$-2 \\times x = 2x$",
       "fb": "The product is $-2x$.",
       "ok": false,
       "y": "Lost the sign on the first product."
      },
      {
       "t": "$-2 \\times (-5) = 10$",
       "fb": "The correct line is $-2x + 10 < 4$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "A negative times a negative is positive.",
       "ok": false,
       "y": "Missed the sign of the second product."
      },
      {
       "t": "The sign must reverse when expanding",
       "fb": "Expanding does not change the inequality.",
       "ok": false,
       "y": "Turned the symbol although no side was multiplied."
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
         "p": "Expand, then gather $x$ on one side and the numbers on the other."
        },
        {
         "w": "$5x - 10 \\ge 8x + 11$",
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
         "w": "$-3x \\ge 21$",
         "r": "Subtract $8x$ and add $10$.",
         "m": "M1"
        },
        {
         "w": "$x \\le -7$",
         "r": "Divide by $-3$ and reverse the sign.",
         "m": "A1",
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
         "f": "[[nl -12 -2 1 | (-oo,-7]]]",
         "c": ""
        },
        {
         "k": "Both sides equal $-45$ at the end value $-7$."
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
         "p": "Expand and collect. Watch what happens to the $x$ terms."
        },
        {
         "w": "$6x + 3 < 6x - 4$, so $3 < -4$",
         "r": "Multiply out and subtract $6x$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3$ multiplies $2x$ and $1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "No solution",
         "r": "The statement is false for every $x$.",
         "m": "A1"
        },
        {
         "k": "The left side is always $7$ more than the right, so it is never smaller."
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
         "p": "Treat $c$ like a known number: $x$ terms on one side, $c$ terms on the other."
        },
        {
         "w": "$3x - x \\le 7c - c$",
         "r": "Collect $x$ on one side and $c$ on the other.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $x$ and $c$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$2x \\le 6c$",
         "r": "Combine like terms on each side.",
         "m": "M1"
        },
        {
         "w": "$x \\le 3c$",
         "r": "Divide by $2$.",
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
         "k": "With $c = 1$ and $x = 3$, both sides of the first statement are $10$."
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
         "p": "No solution needs the $x$ terms to vanish and leave something false."
        },
        {
         "w": "$(k - 4)x > 0$",
         "r": "Collect the $x$ terms.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $4x$ and $2$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$k = 4$, because $0 > 0$ is false",
         "r": "The coefficient must vanish.",
         "m": "R1"
        },
        {
         "k": "With $k = 5$ the value $x = 1$ works, so solutions exist there."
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
       "ok": false,
       "y": "Counted the two sides as two boundaries."
      },
      {
       "t": "not at all",
       "fb": "The line separates the two sides.",
       "ok": false,
       "y": "Thought the line is only a guide."
      },
      {
       "t": "dashed",
       "fb": "Dashed lines are for $<$ and $>$.",
       "ok": false,
       "y": "Used the style of line for a strict symbol."
      },
      {
       "t": "solid",
       "fb": "Points on the line satisfy $\\ge$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The symbol decides the line style: are points on the line solutions?"
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | half 2,-1 >=]]",
       "c": "The line is solid because points on it are solutions."
      },
      {
       "w": "$\\ge$ includes the line",
       "r": "Match the sign with the line style.",
       "rules": [
        [
         "Boundary line",
         "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
         "the symbol is $\\ge$"
        ]
       ],
       "y": "A solid line says that the points on it are solutions too."
      },
      {
       "k": "The point $(0, -1)$ is on the line, and $-1 \\ge -1$ is true."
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
       "ok": false,
       "y": "Chose a side by size instead of by truth."
      },
      {
       "t": "shade both sides",
       "fb": "Only one side works.",
       "ok": false,
       "y": "Forgot that only one side makes the statement true."
      },
      {
       "t": "test $(0, 0)$ in the inequality",
       "fb": "$0 < 6$ is true, so shade the side with the origin.",
       "ok": true
      },
      {
       "t": "always shade below",
       "fb": "The side depends on the inequality.",
       "ok": false,
       "y": "Shaded by habit without testing."
      }
     ],
     "sol": [
      {
       "p": "Pick an easy point off the line and see whether it makes the statement true."
      },
      {
       "f": "[[plot -4 6 -3 5 | grid | half -1.5,3 < | pt 0,0 sw (0, 0)]]",
       "c": "(0, 0) makes 0 < 6 true, so the side with (0, 0) is shaded."
      },
      {
       "w": "$3(0) + 2(0) = 0 < 6$",
       "r": "Test a point not on the line.",
       "rules": [
        [
         "Test point",
         "a point that makes the inequality true lies in the shaded region",
         "the origin $(0, 0)$"
        ]
       ],
       "y": "The boundary splits the plane, and all points on one side give the same result."
      },
      {
       "k": "A point on the other side, $(4, 4)$, gives $20$, which is not below $6$."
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
       "ok": false,
       "y": "Divided only the $y$ term."
      },
      {
       "t": "Dividing by $-1$ reverses the sign: $y < -x + 3$",
       "fb": "The inequality must turn.",
       "ok": true
      },
      {
       "t": "The $3$ should be $-3$",
       "fb": "$-3 \\div (-1) = 3$.",
       "ok": false,
       "y": "Mishandled the sign of the constant."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Test $(0, 0)$: $0 > 3$ is false.",
       "ok": false,
       "y": "Kept the symbol while dividing by $-1$."
      }
     ],
     "sol": [
      {
       "p": "Making $y$ positive means dividing every term by $-1$, which also turns the symbol."
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | half -1,3 <]]",
       "c": "The solutions are below the line y = −x + 3."
      },
      {
       "w": "$y < -x + 3$",
       "r": "Divide by $-1$ and turn the sign.",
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
       "k": "At $(0, 0)$ the first statement and $y < -x + 3$ are both true, but the student's $0 > 3$ is not."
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
         "p": "A point is a solution if its coordinates make the statement true."
        },
        {
         "w": "$0 > 3 - 4 = -1$",
         "r": "Substitute the point.",
         "m": "M1",
         "rules": [
          [
           "Solution of an inequality",
           "a value that makes the statement true",
           "$x = 3$ and $y = 0$"
          ]
         ],
         "y": "Substituting the value shows at once whether the statement holds."
        },
        {
         "w": "Yes",
         "r": "The statement is true.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 8 -5 4 | grid | half 1,-4 > | pt 3,0 n (3, 0)]]",
         "c": "(3, 0) is in the shaded region."
        },
        {
         "k": "On the graph the point lies above the dashed line."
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
         "p": "Substitute, and notice what it means if the two sides come out equal."
        },
        {
         "w": "$1 > 5 - 4 = 1$ is false",
         "r": "Substitute the point.",
         "m": "M1",
         "rules": [
          [
           "Solution of an inequality",
           "a value that makes the statement true",
           "$x = 5$ and $y = 1$"
          ]
         ],
         "y": "Substituting the value shows at once whether the statement holds."
        },
        {
         "w": "No, it lies on the dashed line",
         "r": "A strict sign leaves out the line.",
         "m": "A1",
         "rules": [
          [
           "Boundary line",
           "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
           "the symbol is $>$"
          ]
         ],
         "y": "A dashed line shows where the region ends, without counting its points."
        },
        {
         "f": "[[plot -4 8 -5 4 | grid | half 1,-4 > | pt 5,1 e (5, 1)]]",
         "c": "(5, 1) is on the dashed line, so it is not included."
        },
        {
         "k": "Raising the point just a little, to $(5, 2)$, would make it a solution."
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
         "p": "Find the line from the two points, then read its style and the shaded side."
        },
        {
         "w": "Line: $y = x - 1$",
         "r": "Use the two marked points.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "slope $1$ and intercept $-1$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "Solid line, shaded above",
         "r": "Read the style and the side.",
         "m": "M1",
         "rules": [
          [
           "Boundary line",
           "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
           "a solid line means $\\ge$ or $\\le$"
          ]
         ],
         "y": "A solid line says that the points on it are solutions too."
        },
        {
         "w": "$y \\ge x - 1$",
         "r": "Write the inequality.",
         "m": "A1"
        },
        {
         "k": "The origin is in the shaded region, and $0 \\ge -1$ is true."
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
         "p": "Each group costs its price times its number, and the sum must fit the budget."
        },
        {
         "w": "$80s + 150a \\le 1200$",
         "r": "Total cost is at most the budget.",
         "m": "M1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"at most\" $1200$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "w": "With $s \\ge 0$, $a \\ge 0$",
         "r": "Counts cannot be negative.",
         "m": "A1"
        },
        {
         "k": "Six students and four adults cost $1080$ baht, within the budget."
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
         "p": "Put in the number of adults, solve for students, then round sensibly."
        },
        {
         "w": "$80s + 600 \\le 1200$",
         "r": "Substitute $a = 4$.",
         "m": "M1"
        },
        {
         "w": "$s \\le 7.5$",
         "r": "Subtract $600$ and divide by $80$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $80$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "$7$ students",
         "r": "Round down to a whole number.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 18 0 10 | half -0.5333,8 <= | ha 4 | pt 7,4 n (7, 4) | xl students s | yl adults a]]",
         "c": "Along the dashed line a = 4, the last whole number inside the region is s = 7."
        },
        {
         "k": "Seven students cost $560$, but eight would take the total to $1240$."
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
     "ok": false,
     "y": "Left out $15$ itself."
    },
    {
     "t": "$p > 15$",
     "fb": "This means more than $15$.",
     "ok": false,
     "y": "Chose numbers beyond the limit."
    },
    {
     "t": "$p \\le 15$",
     "fb": "\"At most\" includes $15$ and anything less.",
     "ok": true
    },
    {
     "t": "$p \\ge 15$",
     "fb": "This means at least $15$.",
     "ok": false,
     "y": "Read \"at most\" as \"at least\"."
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
     "ok": false,
     "y": "Lost the minus sign of the difference."
    },
    {
     "t": "$x < 13$",
     "fb": "Subtract $9$. Do not add it.",
     "ok": false,
     "y": "Added $9$ instead of subtracting it."
    },
    {
     "t": "$x > -5$",
     "fb": "Adding or subtracting does not reverse the sign.",
     "ok": false,
     "y": "Turned the symbol for a subtraction."
    }
   ],
   "sol": [
    {
     "p": "Undo the addition of $9$. The symbol stays."
    },
    {
     "w": "$x < 4 - 9$",
     "r": "Subtract $9$ from both sides.",
     "rules": [
      [
       "Adding to both sides",
       "if $a < b$, then $a + c < b + c$, and the same for subtracting",
       "subtract $9$"
      ]
     ],
     "y": "Both sides move the same distance along the number line, so their order stays."
    },
    {
     "w": "$x < -5$",
     "r": "Work out the difference."
    },
    {
     "f": "[[nl -10 1 1 | (-oo,-5)]]",
     "c": ""
    },
    {
     "k": "Picking $x = -10$ gives $-1$, which is less than $4$."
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
     "ok": false,
     "y": "Lost the sign of the quotient."
    },
    {
     "t": "$x > 40$",
     "fb": "Divide by $-5$. Do not add $5$.",
     "ok": false,
     "y": "Added $5$ where a division is needed."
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
     "ok": false,
     "y": "Multiplied by $2$ instead of dividing."
    },
    {
     "t": "$x > 4$",
     "fb": "Subtract $7$ from $1$. Do not add it.",
     "ok": false,
     "y": "Added $7$ instead of subtracting it."
    },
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
     "ok": false,
     "y": "Assumed that small coordinates must work."
    },
    {
     "t": "$(0, 0)$",
     "fb": "$0 > -1$ is true.",
     "ok": true
    },
    {
     "t": "$(2, 3)$",
     "fb": "$3 > 5$ is false.",
     "ok": false,
     "y": "Compared $y$ with $x$ rather than with the right side."
    },
    {
     "t": "$(0, -2)$",
     "fb": "$-2 > -1$ is false.",
     "ok": false,
     "y": "Treated $-2$ as greater than $-1$."
    }
   ],
   "sol": [
    {
     "p": "Substitute each point and keep the one that makes the statement true."
    },
    {
     "f": "[[plot -5 5 -5 5 | grid | half 3,-1 > | pt 0,0 nw (0, 0)]]",
     "c": "The shaded region holds the solutions."
    },
    {
     "w": "$0 > 3(0) - 1$ is true",
     "r": "Put the coordinates into the inequality.",
     "rules": [
      [
       "Solution of an inequality",
       "a value that makes the statement true",
       "$x = 0$ and $y = 0$"
      ]
     ],
     "y": "Substituting the value shows at once whether the statement holds."
    },
    {
     "k": "The origin lies above the line, on the shaded side."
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
       "p": "Subtract $8$ and keep the symbol, then draw the answer."
      },
      {
       "w": "$x \\le 3 - 8$",
       "r": "Subtract $8$ from both sides.",
       "m": "M1",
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
       "w": "$x \\le -5$",
       "r": "Work out the difference.",
       "m": "A1"
      },
      {
       "w": "[[nl -10 2 1 | (-oo,-5]]]",
       "r": "Use a closed circle at −5 and shade to the left.",
       "m": "A1"
      },
      {
       "k": "At $x = -5$ the left side is exactly $3$."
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
       "p": "Draw the boundary line from its intercept and slope, choose its style, then shade one side."
      },
      {
       "w": "Draw the line $y = 2x - 3$ through $(0, -3)$ and $(2, 1)$",
       "r": "Plot the intercept and use the slope.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "slope $2$ and intercept $-3$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "Make the line solid",
       "r": "The sign includes equality.",
       "m": "A1",
       "rules": [
        [
         "Boundary line",
         "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
         "the symbol is $\\le$"
        ]
       ],
       "y": "A solid line says that the points on it are solutions too."
      },
      {
       "w": "[[plot -5 6 -6 5 | grid | half 2,-3 <= | pt 0,-3 w (0, −3) | pt 2,1 e (2, 1)]]",
       "r": "Shade below the line. Check with (0, 0): 0 ≤ −3 is false, so that side is not shaded.",
       "m": "A1"
      },
      {
       "k": "A point below the line, such as $(3, 0)$, gives $0 \\le 3$, which is true."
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
       "p": "Price times number for each kind, added, must stay within the money."
      },
      {
       "w": "$20x + 35y$",
       "r": "Add the cost of each kind.",
       "m": "M1"
      },
      {
       "w": "$20x + 35y \\le 280$",
       "r": "\"At most\" means less than or equal to.",
       "m": "A1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at most\" $280$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "Fourteen juices alone cost the whole $280$ baht."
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
       "p": "Two intercepts fix the boundary line. Both amounts start from zero."
      },
      {
       "w": "Intercepts $(14, 0)$ and $(0, 8)$",
       "r": "Set one variable to zero at a time.",
       "m": "M1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "first $y = 0$, then $x = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "[[plot 0 16 0 10 | grid | under 8-4*x/7 ; 0 14 | seg 0,8 14,0 | pt 14,0 n (14, 0) | pt 0,8 ne (0, 8) | xl juices | yl sandwiches]]",
       "r": "Join them with a solid line and shade below.",
       "m": "A1"
      },
      {
       "k": "The origin, buying nothing, is inside the shaded triangle."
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
       "p": "Substitute the order into the left side and compare with the money."
      },
      {
       "w": "$20(6) + 35(4) = 260$",
       "r": "Put the numbers into the left side.",
       "m": "M1"
      },
      {
       "w": "Yes, because $260 \\le 280$",
       "r": "Compare with the limit.",
       "m": "R1",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "$x = 6$ and $y = 4$"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "k": "The order leaves $20$ baht unspent."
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
     "ok": false,
     "y": "Got both the circle and the direction wrong."
    },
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
     "ok": false,
     "y": "Treated $-3$ as greater than $-2$."
    },
    {
     "t": "$-4$",
     "fb": "$-4 - 6 = -10$, which is less than $-2$.",
     "ok": false,
     "y": "Treated $-10$ as greater than $-2$."
    },
    {
     "t": "$0$",
     "fb": "$0 - 6 = -6$, which is less than $-2$.",
     "ok": false,
     "y": "Treated $-6$ as greater than $-2$."
    }
   ],
   "sol": [
    {
     "p": "Solve once, then compare each option with the answer."
    },
    {
     "w": "$n \\ge 4$",
     "r": "Add $6$ to both sides.",
     "rules": [
      [
       "Adding to both sides",
       "if $a < b$, then $a + c < b + c$, and the same for subtracting",
       "add $6$"
      ]
     ],
     "y": "Both sides move the same distance along the number line, so their order stays."
    },
    {
     "f": "[[nl -2 9 1 | [4,oo)]]",
     "c": ""
    },
    {
     "w": "$5 \\ge 4$",
     "r": "Check each number against $n \\ge 4$."
    },
    {
     "k": "Putting $5$ back gives $-1$, which is at least $-2$."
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
     "ok": false,
     "y": "Thought that every division reverses the symbol."
    },
    {
     "t": "adding $-3$ to both sides",
     "fb": "Adding a negative number keeps the symbol.",
     "ok": false,
     "y": "Thought that adding a negative number reverses the symbol."
    },
    {
     "t": "dividing both sides by $-3$",
     "fb": "Multiplying or dividing by a negative reverses it.",
     "ok": true
    },
    {
     "t": "subtracting $3$ from both sides",
     "fb": "Adding and subtracting keep the symbol.",
     "ok": false,
     "y": "Thought that subtracting can change the order."
    }
   ],
   "sol": [
    {
     "p": "Only one kind of step turns the symbol: multiplying or dividing by a negative."
    },
    {
     "w": "$2 < 6$, but dividing by $-2$ gives $-1 > -3$",
     "r": "Test with numbers.",
     "rules": [
      [
       "Multiplying by a negative number",
       "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
       "$c = -2$ in the test"
      ]
     ],
     "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
    },
    {
     "k": "Adding $-3$ to $2 < 6$ gives $-1 < 3$, with the order unchanged."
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
     "ok": false,
     "y": "Read a true statement as false."
    },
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
     "ok": false,
     "y": "Read a rising line as having a negative slope."
    },
    {
     "t": "$y \\ge x + 2$",
     "fb": "That shading is above the line.",
     "ok": false,
     "y": "Chose the region on the wrong side of the line."
    },
    {
     "t": "$y \\le x + 2$",
     "fb": "The line is solid and the shading is below it.",
     "ok": true
    },
    {
     "t": "$y < x + 2$",
     "fb": "A dashed line would show that.",
     "ok": false,
     "y": "Missed that the line is solid."
    }
   ],
   "sol": [
    {
     "p": "Find the line's equation, then use a test point to choose the symbol."
    },
    {
     "w": "The line is $y = x + 2$",
     "r": "Read the slope and intercept.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "slope $1$ and intercept $2$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "w": "Test $(0, 0)$: $0 \\le 2$ is true",
     "r": "$(0, 0)$ is in the shaded region.",
     "rules": [
      [
       "Test point",
       "a point that makes the inequality true lies in the shaded region",
       "the origin $(0, 0)$"
      ]
     ],
     "y": "The boundary splits the plane, and all points on one side give the same result."
    },
    {
     "k": "A point above the line, $(0, 5)$, gives $5 \\le 2$, which is false."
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
       "p": "Savings so far plus the rest must reach the price."
      },
      {
       "w": "$250 + a \\ge 600$",
       "r": "\"At least\" means greater than or equal to.",
       "m": "M1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at least\" $600$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "$a \\ge 600 - 250$",
       "r": "Subtract $250$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $250$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$a \\ge 350$ baht",
       "r": "Work out the difference.",
       "m": "A1"
      },
      {
       "f": "[[nl 200 600 50 | [350,oo)]]",
       "c": ""
      },
      {
       "k": "Saving exactly $350$ more gives the $600$ baht needed."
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
       "p": "Find the line through the marked points, then use the line style and shaded side."
      },
      {
       "w": "Slope $= \\dfrac{0 - 4}{2 - 0} = -2$, $y$-intercept $4$",
       "r": "Find the line through the two points.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(0, 4)$ and $(2, 0)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "The line is dashed, so use $<$ or $>$",
       "r": "Read the line style.",
       "m": "A1",
       "rules": [
        [
         "Boundary line",
         "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
         "a dashed line means a strict symbol"
        ]
       ],
       "y": "A dashed line shows where the region ends, without counting its points."
      },
      {
       "w": "$y > -2x + 4$",
       "r": "The region above the line is shaded.",
       "m": "A1"
      },
      {
       "k": "The origin is not shaded, and $0 > 4$ is indeed false."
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
       "p": "Money from cookies plus money from brownies must reach the goal."
      },
      {
       "w": "$15x + 25y$",
       "r": "Add the money from each kind.",
       "m": "M1"
      },
      {
       "w": "$15x + 25y \\ge 600$",
       "r": "\"At least\" means greater than or equal to.",
       "m": "A1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at least\" $600$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "Forty cookies and no brownies raise exactly $600$ baht."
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
       "p": "Put in the number of cookies and solve for the brownies."
      },
      {
       "f": "[[plot 0 50 0 30 | half -0.6,24 >= | guide 15,0 15,15 | guide 0,15 15,15 | pt 15,15 ne (15, ?) | xl cookies | yl brownies]]",
       "c": "Go up from $15$ cookies to the edge of the region."
      },
      {
       "w": "$25y \\ge 600 - 15(15) = 375$",
       "r": "Put $x = 15$ into the inequality.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $225$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$y \\ge 15$, so $15$ brownies",
       "r": "Divide both sides by $25$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $25$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "k": "That is $225 + 375$, which makes $600$ baht."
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
       "p": "Work out what these sales raise and compare with the goal."
      },
      {
       "w": "$15(20) + 25(10) = 550$",
       "r": "Put the numbers into the left side.",
       "m": "M1"
      },
      {
       "w": "No, because $550 < 600$",
       "r": "Compare with the goal.",
       "m": "R1",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "$x = 20$ and $y = 10$"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "k": "They are $50$ baht short, the price of two more brownies."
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
