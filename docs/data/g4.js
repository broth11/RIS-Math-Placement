window.UNITS=window.UNITS||{};
window.UNITS.g4={
 "id": "g4",
 "no": 4,
 "title": "Inequalities",
 "pages": [
  {
   "n": 1,
   "title": "Writing and graphing inequalities",
   "skills": "Writing and graphing inequalities",
   "topic": "Inequalities",
   "uses": [],
   "goal": "Turn words into an inequality and show its solutions on a number line.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g4-p1-m1",
     "type": "mcq",
     "kind": "Words",
     "stem": "Which inequality says \"a number $n$ is no more than $7$\"?",
     "opts": [
      {
       "t": "$n \\le 7$",
       "fb": "Seven is allowed, and so is anything below it.",
       "ok": true
      },
      {
       "t": "$n \\ge 7$",
       "fb": "\"No more than\" sets a ceiling.",
       "ok": false,
       "y": "Read \"more than\" and ignored \"no\"."
      },
      {
       "t": "$n < 7$",
       "fb": "$7$ itself is not more than $7$.",
       "ok": false,
       "y": "Left out the boundary value."
      },
      {
       "t": "$n > 7$",
       "fb": "That is the values that are more than $7$.",
       "ok": false,
       "y": "Reversed the meaning."
      }
     ],
     "sol": [
      {
       "p": "Decide whether $7$ is allowed, then which side of $7$ is allowed."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 2 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 3 | seg 3,-0.15 3,0.15 | name 3,-0.65 4 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 5 | seg 6,-0.15 6,0.15 | name 6,-0.65 6 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 7 | seg 9,-0.15 9,0.15 | name 9,-0.65 8 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 9 | seg 12,-0.15 12,0.15 | name 12,-0.65 10 | arr 7.5,0.75 0,0.75 | name 3.75,1.25 n | dot 7.5,0]]",
       "c": "No more than $7$ means $7$ or anything to its left."
      },
      {
       "w": "$n \\le 7$",
       "r": "Choose the symbol for \"at most\".",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"no more than\" means at most"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "The value $7$ passes and $8$ fails."
      }
     ],
     "marks": 1
    },
    {
     "id": "g4-p1-m2",
     "type": "mcq",
     "kind": "Graph",
     "stem": "Which inequality does the graph show?\n\n[[nl -6 6 1 | (-2,oo)]]",
     "opts": [
      {
       "t": "$x \\le -2$",
       "fb": "Right of $-2$ is greater.",
       "ok": false,
       "y": "Read both the circle and the direction wrongly."
      },
      {
       "t": "$x > -2$",
       "fb": "An open circle, shaded to the right.",
       "ok": true
      },
      {
       "t": "$x \\ge -2$",
       "fb": "An open circle leaves the endpoint out.",
       "ok": false,
       "y": "Read the circle as filled."
      },
      {
       "t": "$x < -2$",
       "fb": "The shading goes right.",
       "ok": false,
       "y": "Read the shading in the wrong direction."
      }
     ],
     "sol": [
      {
       "p": "Look at two features: whether the circle is open, and which way the shading goes."
      },
      {
       "w": "$x > -2$",
       "r": "Combine an open circle with shading to the right.",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "an open circle leaves the endpoint out"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "Zero is in the shaded part, and $0 > -2$ is true."
      }
     ],
     "marks": 1
    },
    {
     "id": "g4-p1-m3",
     "type": "mcq",
     "kind": "Test a value",
     "stem": "Which value is a solution of $2x + 3 < 11$?",
     "opts": [
      {
       "t": "$x = 5$",
       "fb": "That gives $13$.",
       "ok": false,
       "y": "Chose a value beyond the boundary."
      },
      {
       "t": "$x = 4$",
       "fb": "That gives exactly $11$.",
       "ok": false,
       "y": "Counted the boundary as a solution."
      },
      {
       "t": "$x = 7$",
       "fb": "That gives $17$.",
       "ok": false,
       "y": "Solved $x + 3 < 11$."
      },
      {
       "t": "$x = 3$",
       "fb": "$2(3) + 3 = 9$, which is less than $11$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Substitute each value and see which makes the statement true."
      },
      {
       "w": "$2(3) + 3 = 9 < 11$",
       "r": "Test $x = 3$.",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         ""
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "f": "[[nl 0 7 1 | (-oo,4)]]",
       "c": "All the solutions are less than $4$, so $3$ works."
      },
      {
       "k": "The boundary is $x = 4$, and $3$ is below it."
      }
     ],
     "marks": 1
    },
    {
     "id": "g4-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Translate and graph",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an inequality for \"a number $t$ is at least $-3$\".",
       "sol": [
        {
         "p": "\"At least\" means that the value or anything above it is allowed."
        },
        {
         "w": "$t \\ge -3$",
         "r": "Pick the symbol that includes the boundary.",
         "m": "M1"
        },
        {
         "w": "$-3$ is included",
         "r": "State whether the endpoint counts.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "at least"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "k": "The values $-3$, $0$ and $50$ all satisfy it, while $-4$ does not."
        }
       ],
       "ans": "$t \\ge -3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Graph the solutions.",
       "sol": [
        {
         "p": "Mark the endpoint with a filled circle and shade the allowed side."
        },
        {
         "w": "Filled circle at $-3$",
         "r": "Include the boundary.",
         "m": "M1"
        },
        {
         "w": "[[nl -8 4 1 | [-3,oo)]]",
         "r": "Shade to the right for greater values.",
         "m": "A1"
        },
        {
         "k": "A test point on the shaded side, such as $0$, satisfies the inequality."
        }
       ],
       "ans": "Filled circle at $-3$, shaded right"
      }
     ],
     "marks": 4
    },
    {
     "id": "g4-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Parcel rules",
     "stem": "A post office accepts a parcel only if it is at most $100$ cm long and weighs less than $20$ kg.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an inequality for each rule, using $L$ for length and $w$ for weight.",
       "sol": [
        {
         "p": "Each rule has its own letter and its own symbol."
        },
        {
         "w": "$L \\le 100$",
         "r": "Write the length condition with \"at most\".",
         "m": "A1"
        },
        {
         "w": "$w < 20$",
         "r": "Write the weight condition with \"less than\".",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "at most, and less than"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "k": "A parcel exactly $100$ cm long passes but one of exactly $20$ kg does not."
        }
       ],
       "ans": "$L \\le 100$ and $w < 20$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A parcel is $85$ cm long and weighs $20$ kg. Is it accepted? Explain.",
       "sol": [
        {
         "p": "Test both measurements against both rules."
        },
        {
         "w": "$85 \\le 100$ is true",
         "r": "Test the length first.",
         "m": "M1"
        },
        {
         "w": "No, since $20 < 20$ is false",
         "r": "Test the weight and conclude.",
         "m": "R1"
        },
        {
         "k": "Only one of the two conditions holds, and both are needed."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 4
    },
    {
     "id": "g4-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two conditions",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "In a greenhouse a fan switches on when the temperature rises above $27^\\circ$C, and a heater switches on when it has fallen to $12^\\circ$C or below. Write both inequalities, and say whether $15^\\circ$C starts either one.",
       "sol": [
        {
         "p": "Let $T$ be the temperature. \"Above\" excludes the value and \"or below\" includes it, so write each and test $15$."
        },
        {
         "w": "$T > 27$ for the fan",
         "r": "Write the fan condition.",
         "m": "M1"
        },
        {
         "w": "$T \\le 12$ for the heater",
         "r": "Write the heater condition.",
         "m": "A1"
        },
        {
         "w": "$15$ meets neither, so nothing starts",
         "r": "Test $15$ in both.",
         "m": "R1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "above excludes, or below includes"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "k": "$15$ lies between the two boundaries."
        }
       ],
       "ans": "$T > 27$, $T \\le 12$; neither"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Graph the temperatures that start the fan or the heater.",
       "sol": [
        {
         "p": "Two separate rays: one to the left and one to the right."
        },
        {
         "w": "[[nl 6 33 3 | (-oo,12] U (27,oo)]]",
         "r": "Draw both solution sets on one line.",
         "m": "M1"
        },
        {
         "w": "Filled at $12$, open at $27$",
         "r": "Choose the correct circles.",
         "m": "A1"
        },
        {
         "k": "The gap between the circles holds the temperatures where neither machine runs."
        }
       ],
       "ans": "Rays from $12$ to the left and from $27$ to the right"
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
   "title": "Inequalities with addition or subtraction",
   "skills": "Solving inequalities using addition or subtraction",
   "topic": "Inequalities",
   "uses": [
    1
   ],
   "goal": "Keep the direction of the sign while adding or subtracting.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g4-p2-m1",
     "type": "mcq",
     "kind": "Solve",
     "stem": "What is the solution of $x + 9 > 4$?",
     "opts": [
      {
       "t": "$x > 13$",
       "fb": "Subtract $9$, do not add.",
       "ok": false,
       "y": "Added $9$ to both sides."
      },
      {
       "t": "$x > -5$",
       "fb": "$4 - 9 = -5$.",
       "ok": true
      },
      {
       "t": "$x > 5$",
       "fb": "$4 - 9$ is negative.",
       "ok": false,
       "y": "Subtracted in the wrong order."
      },
      {
       "t": "$x < -5$",
       "fb": "Subtracting does not turn the sign.",
       "ok": false,
       "y": "Flipped the sign although nothing was negative."
      }
     ],
     "sol": [
      {
       "p": "$9$ has been added to $x$, so take $9$ from both sides."
      },
      {
       "w": "$x > 4 - 9 = -5$",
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
       "f": "[[nl -8 2 1 | (-5,oo)]]",
       "c": "The circle is open because $-5$ is not a solution."
      },
      {
       "k": "A value such as $0$ gives $9 > 4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g4-p2-m2",
     "type": "mcq",
     "kind": "Negative",
     "stem": "What is the solution of $m - 7 \\le -12$?",
     "opts": [
      {
       "t": "$m \\le -5$",
       "fb": "$-12 + 7 = -5$.",
       "ok": true
      },
      {
       "t": "$m \\le 5$",
       "fb": "$-12 + 7$ is negative.",
       "ok": false,
       "y": "Lost the sign of the sum."
      },
      {
       "t": "$m \\le -19$",
       "fb": "Add $7$ to undo the subtraction.",
       "ok": false,
       "y": "Subtracted $7$ again."
      },
      {
       "t": "$m \\ge -5$",
       "fb": "Adding keeps the direction.",
       "ok": false,
       "y": "Turned the sign when a negative number appeared."
      }
     ],
     "sol": [
      {
       "p": "Undo the subtraction by adding $7$ to both sides."
      },
      {
       "w": "$m \\le -12 + 7 = -5$",
       "r": "Add $7$ to both sides.",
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
       "f": "[[nl -10 0 1 | (-oo,-5]]]",
       "c": "The circle is filled because $-5$ is a solution."
      },
      {
       "k": "The boundary $m = -5$ makes $-12 \\le -12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g4-p2-m3",
     "type": "mcq",
     "kind": "Reversed",
     "stem": "Which is the same as $-3 < y - 2$?",
     "opts": [
      {
       "t": "$y < -1$",
       "fb": "The open side of the sign faces $y$.",
       "ok": false,
       "y": "Read the sign as though $y$ were on the left."
      },
      {
       "t": "$y < -5$",
       "fb": "Both the operation and the direction are wrong.",
       "ok": false,
       "y": "Subtracted and turned the sign."
      },
      {
       "t": "$y > -1$",
       "fb": "$-3 + 2 < y$ reads as $y > -1$.",
       "ok": true
      },
      {
       "t": "$y > -5$",
       "fb": "Add $2$ to both sides.",
       "ok": false,
       "y": "Subtracted $2$ instead."
      }
     ],
     "sol": [
      {
       "p": "Add $2$ first, then read the statement from the side of $y$."
      },
      {
       "w": "$-1 < y$",
       "r": "Add $2$ to both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "add $2$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$y > -1$",
       "r": "Rewrite with $y$ first."
      },
      {
       "f": "[[nl -5 5 1 | (-1,oo)]]",
       "c": ""
      },
      {
       "k": "At $y = 0$, $-3 < -2$ is true."
      }
     ],
     "marks": 1
    },
    {
     "id": "g4-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve and graph",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $p + 5.5 \\ge 2$.",
       "sol": [
        {
         "p": "Take $5.5$ from both sides."
        },
        {
         "w": "$p \\ge 2 - 5.5$",
         "r": "Subtract $5.5$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $5.5$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$p \\ge -3.5$",
         "r": "Work out the difference.",
         "m": "A1"
        },
        {
         "k": "At the boundary, $-3.5 + 5.5$ equals $2$ exactly."
        }
       ],
       "ans": "$p \\ge -3.5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Graph the solutions.",
       "sol": [
        {
         "p": "A filled circle, because the boundary works."
        },
        {
         "w": "Filled circle at $-3.5$",
         "r": "Include the endpoint.",
         "m": "M1"
        },
        {
         "w": "[[nl -6 2 1 | [-3.5,oo)]]",
         "r": "Shade to the right.",
         "m": "A1"
        },
        {
         "k": "A point to the right such as $0$ gives $5.5 \\ge 2$."
        }
       ],
       "ans": "Shaded right from $-3.5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g4-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Shelf load",
     "stem": "A shelf can hold at most $60$ kg. Books with a mass of $23.5$ kg are already on it.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write and solve an inequality for the extra mass $m$.",
       "sol": [
        {
         "p": "The mass already there plus the extra must not pass the limit."
        },
        {
         "w": "$23.5 + m \\le 60$",
         "r": "Write the total against the limit.",
         "m": "M1"
        },
        {
         "w": "$m \\le 36.5$ kg",
         "r": "Subtract $23.5$ from both sides.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $23.5$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "k": "Exactly $36.5$ kg more brings the shelf to its limit."
        }
       ],
       "ans": "$m \\le 36.5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Two boxes of $18$ kg and $19.5$ kg arrive. Can both go on the shelf?",
       "sol": [
        {
         "p": "Compare the two boxes together with the space left."
        },
        {
         "w": "$18 + 19.5 = 37.5$",
         "r": "Add the box masses.",
         "m": "M1"
        },
        {
         "w": "No, since $37.5 > 36.5$",
         "r": "Compare with the limit.",
         "m": "R1"
        },
        {
         "k": "The shelf would carry $61$ kg, which is $1$ kg too much."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 4
    },
    {
     "id": "g4-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A missing number",
     "stem": "The solution of $x + b < 4$ is $x < 11$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $b$.",
       "sol": [
        {
         "p": "Solve the inequality in terms of $b$ and match the boundary."
        },
        {
         "w": "$x < 4 - b$",
         "r": "Subtract $b$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $b$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$b = -7$",
         "r": "Set $4 - b = 11$.",
         "m": "A1"
        },
        {
         "k": "With $b = -7$, the inequality $x - 7 < 4$ gives $x < 11$."
        }
       ],
       "ans": "$b = -7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "List the three largest integer solutions of $x + b < 4$.",
       "sol": [
        {
         "p": "Use the solution and remember that $11$ itself is not allowed."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 4 | seg 1.2,-0.15 1.2,0.15 | name 1.2,-0.65 5 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 6 | seg 3.6,-0.15 3.6,0.15 | name 3.6,-0.65 7 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 8 | seg 6,-0.15 6,0.15 | name 6,-0.65 9 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 10 | seg 8.4,-0.15 8.4,0.15 | name 8.4,-0.65 11 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 12 | seg 10.8,-0.15 10.8,0.15 | name 10.8,-0.65 13 | seg 12,-0.15 12,0.15 | name 12,-0.65 14 | dot 0,0 | dot 1.2,0 | dot 2.4,0 | dot 3.6,0 | dot 4.8,0 | dot 6,0 | dot 7.2,0]]",
         "c": "The integers less than $11$ start at $10$ and go left."
        },
        {
         "w": "$x < 11$, so start at $10$",
         "r": "Find the largest allowed integer.",
         "m": "M1"
        },
        {
         "w": "$10, 9, 8$",
         "r": "Count down.",
         "m": "A1"
        },
        {
         "k": "Testing $10$: $10 - 7 = 3 < 4$, while $11$ gives $4$, not less than $4$."
        }
       ],
       "ans": "$10, 9, 8$"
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
   "goal": "Turn the sign round when you multiply or divide by a negative number.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g4-p3-m1",
     "type": "mcq",
     "kind": "Negative divisor",
     "stem": "What is the solution of $-4x < 20$?",
     "opts": [
      {
       "t": "$x < 5$",
       "fb": "Keep the negative from $-4$.",
       "ok": false,
       "y": "Divided by $4$ and did not turn the sign."
      },
      {
       "t": "$x > 24$",
       "fb": "$-4$ multiplies $x$.",
       "ok": false,
       "y": "Added $4$ to $20$."
      },
      {
       "t": "$x < -5$",
       "fb": "The sign must turn round.",
       "ok": false,
       "y": "Divided by $-4$ without reversing."
      },
      {
       "t": "$x > -5$",
       "fb": "Dividing by a negative turns the sign.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The coefficient is negative, so divide and reverse."
      },
      {
       "w": "$x > \\dfrac{20}{-4} = -5$",
       "r": "Divide both sides by $-4$ and turn the sign round.",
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
       "f": "[[nl -8 2 1 | (-5,oo)]]",
       "c": "The sign turned round, so the solutions are on the right."
      },
      {
       "k": "A test value: $x = 0$ gives $0 < 20$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g4-p3-m2",
     "type": "mcq",
     "kind": "Positive divisor",
     "stem": "What is the solution of $\\dfrac{k}{3} \\ge -6$?",
     "opts": [
      {
       "t": "$k \\ge -18$",
       "fb": "Multiplying by $3$ keeps the direction.",
       "ok": true
      },
      {
       "t": "$k \\le -18$",
       "fb": "$3$ is positive.",
       "ok": false,
       "y": "Reversed the sign because a negative number is in the inequality."
      },
      {
       "t": "$k \\ge 18$",
       "fb": "$3 \\times (-6)$ is negative.",
       "ok": false,
       "y": "Lost the sign."
      },
      {
       "t": "$k \\ge -2$",
       "fb": "Undo division by multiplying.",
       "ok": false,
       "y": "Divided $-6$ by $3$."
      }
     ],
     "sol": [
      {
       "p": "$k$ is divided by $3$, so multiply both sides by $3$."
      },
      {
       "w": "$k \\ge -6 \\times 3 = -18$",
       "r": "Multiply both sides by $3$.",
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
       "f": "[[nl -22 -12 1 | [-18,oo)]]",
       "c": ""
      },
      {
       "k": "Zero is a solution, since $0 \\ge -6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g4-p3-m3",
     "type": "mcq",
     "kind": "Test",
     "stem": "Which value is a solution of $-\\dfrac{n}{3} > 5$?",
     "opts": [
      {
       "t": "$n = -15$",
       "fb": "That gives exactly $5$.",
       "ok": false,
       "y": "Treated the boundary as a solution."
      },
      {
       "t": "$n = -12$",
       "fb": "That gives $4$.",
       "ok": false,
       "y": "Forgot to reverse the direction."
      },
      {
       "t": "$n = -18$",
       "fb": "$-(-18) \\div 3 = 6$, which exceeds $5$.",
       "ok": true
      },
      {
       "t": "$n = 18$",
       "fb": "That gives $-6$.",
       "ok": false,
       "y": "Ignored the negative sign in front."
      }
     ],
     "sol": [
      {
       "p": "Solve first, then pick the value that fits."
      },
      {
       "w": "$n < -15$",
       "r": "Multiply both sides by $-3$ and turn the sign round.",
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
       "f": "[[nl -20 -10 1 | (-oo,-15)]]",
       "c": ""
      },
      {
       "k": "$-18$ is to the left of $-15$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g4-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve two inequalities",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$6y > -42$",
       "sol": [
        {
         "p": "Divide by a positive number, keeping the direction."
        },
        {
         "w": "$y > \\dfrac{-42}{6}$",
         "r": "Divide both sides by $6$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "divide by $6$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "$y > -7$",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "f": "[[nl -10 0 1 | (-7,oo)]]",
         "c": ""
        },
        {
         "k": "A larger value such as $0$ gives $0 > -42$."
        }
       ],
       "ans": "$y > -7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac{a}{-5} \\le 3$",
       "sol": [
        {
         "p": "Multiplying by $-5$ reverses the sign."
        },
        {
         "w": "$a \\ge 3 \\times (-5)$",
         "r": "Multiply both sides by $-5$ and turn the sign.",
         "m": "M1",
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
         "w": "$a \\ge -15$",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "f": "[[nl -20 -10 1 | [-15,oo)]]",
         "c": ""
        },
        {
         "k": "The test value $a = 0$ makes $0 \\le 3$ true."
        }
       ],
       "ans": "$a \\ge -15$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g4-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Saving for tickets",
     "stem": "A student earns $\\$7.50$ for each hour of tutoring and wants at least $\\$90$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write and solve an inequality for the hours $h$, and graph it.",
       "sol": [
        {
         "p": "The money is the rate times the hours, and it must reach the goal."
        },
        {
         "w": "$7.5h \\ge 90$",
         "r": "Write the earnings against the goal.",
         "m": "M1"
        },
        {
         "w": "$h \\ge 12$",
         "r": "Divide both sides by $7.5$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "divide by $7.5$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "[[nl 0 20 2 | [12,oo)]]",
         "r": "Draw a filled circle at $12$ and shade right.",
         "m": "A1"
        },
        {
         "k": "Twelve hours give exactly $\\$90$."
        }
       ],
       "ans": "$h \\ge 12$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Is $11.5$ hours enough?",
       "sol": [
        {
         "p": "Test the value in the inequality."
        },
        {
         "w": "No, since $11.5 < 12$",
         "r": "Compare with the boundary.",
         "m": "A1"
        },
        {
         "k": "It earns $\\$86.25$, short of $\\$90$."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 4
    },
    {
     "id": "g4-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A sign mistake",
     "stem": "Lee solves $-3x \\ge 12$ and writes $x \\ge -4$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find Lee's mistake and give the correct solution.",
       "sol": [
        {
         "p": "Test a number from Lee's answer in the original inequality."
        },
        {
         "w": "$x = 0$ gives $0 \\ge 12$, which is false",
         "r": "Test a value that Lee allows.",
         "m": "M1"
        },
        {
         "f": "[[nl -8 2 1 | (-oo,-4]]]",
         "c": "The solutions are on the left of $-4$. Zero is not one of them."
        },
        {
         "w": "$x \\le -4$",
         "r": "Divide by $-3$ and reverse the sign.",
         "m": "A1",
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
         "k": "A value such as $-10$ gives $30 \\ge 12$."
        }
       ],
       "ans": "$x \\le -4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Lee's friend says \"when the answer is negative, turn the sign\". Is that correct? Explain using $5x < -20$.",
       "sol": [
        {
         "p": "The sign depends on the number you divide by, not on the answer."
        },
        {
         "w": "$x < -4$",
         "r": "Divide $5x < -20$ by $5$.",
         "m": "M1"
        },
        {
         "w": "The divisor $5$ is positive, so the sign stays",
         "r": "Explain why.",
         "m": "R1"
        },
        {
         "w": "The friend is wrong",
         "r": "State the conclusion.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "$c = 5$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "k": "At $x = -5$, $5x = -25 < -20$, while $x = 0$ fails."
        }
       ],
       "ans": "The friend is wrong"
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
   "title": "Two-step and multi-step inequalities",
   "skills": "Solving two-step and multi-step inequalities",
   "topic": "Inequalities",
   "uses": [
    3
   ],
   "goal": "Solve like an equation, turning the sign only for a negative multiplier.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g4-p4-m1",
     "type": "mcq",
     "kind": "Two steps",
     "stem": "What is the solution of $3x - 4 > 11$?",
     "opts": [
      {
       "t": "$x > 45$",
       "fb": "Divide by $3$, do not multiply.",
       "ok": false,
       "y": "Multiplied by $3$."
      },
      {
       "t": "$x < 5$",
       "fb": "No negative multiplier is used.",
       "ok": false,
       "y": "Turned the sign without reason."
      },
      {
       "t": "$x > 5$",
       "fb": "$3x > 15$.",
       "ok": true
      },
      {
       "t": "$x > \\dfrac73$",
       "fb": "Add $4$ before dividing.",
       "ok": false,
       "y": "Subtracted $4$ instead of adding it."
      }
     ],
     "sol": [
      {
       "p": "Add the $4$ first, then divide."
      },
      {
       "w": "$3x > 15$",
       "r": "Add $4$ to both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "add $4$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$x > 5$",
       "r": "Divide both sides by $3$.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "divide by $3$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "f": "[[nl 0 10 1 | (5,oo)]]",
       "c": ""
      },
      {
       "k": "Trying six in the original gives fourteen, which is indeed more than eleven."
      }
     ],
     "marks": 1
    },
    {
     "id": "g4-p4-m2",
     "type": "mcq",
     "kind": "Brackets",
     "stem": "What is the solution of $-2(x + 1) \\le 6$?",
     "opts": [
      {
       "t": "$x \\le -4$",
       "fb": "Dividing by $-2$ turns the sign.",
       "ok": false,
       "y": "Kept the direction."
      },
      {
       "t": "$x \\ge -2$",
       "fb": "Divide first, then take away $1$.",
       "ok": false,
       "y": "Added $1$ instead of subtracting."
      },
      {
       "t": "$x \\ge -4$",
       "fb": "$x + 1 \\ge -3$.",
       "ok": true
      },
      {
       "t": "$x \\le 2$",
       "fb": "The negative multiplier reverses the sign.",
       "ok": false,
       "y": "Lost the negative sign and kept the direction."
      }
     ],
     "sol": [
      {
       "p": "Divide by the factor in front, reversing the sign, then subtract."
      },
      {
       "w": "$x + 1 \\ge -3$",
       "r": "Divide both sides by $-2$ and turn the sign.",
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
       "w": "$x \\ge -4$",
       "r": "Subtract $1$ from both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $1$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "f": "[[nl -8 2 1 | [-4,oo)]]",
       "c": ""
      },
      {
       "k": "Zero lies above $-4$, and it makes the left side $-2$, within the limit of $6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g4-p4-m3",
     "type": "mcq",
     "kind": "Both sides",
     "stem": "What is the solution of $5x + 2 < 3x + 10$?",
     "opts": [
      {
       "t": "$x > 4$",
       "fb": "Dividing by $2$ keeps the direction.",
       "ok": false,
       "y": "Turned the sign."
      },
      {
       "t": "$x < 6$",
       "fb": "Subtract $2$ from $10$.",
       "ok": false,
       "y": "Added $2$ to $10$."
      },
      {
       "t": "$x < 4$",
       "fb": "$2x < 8$.",
       "ok": true
      },
      {
       "t": "$x < 1$",
       "fb": "Subtract $3x$ from both sides.",
       "ok": false,
       "y": "Added the two $x$ terms."
      }
     ],
     "sol": [
      {
       "p": "Collect the $x$ terms on one side and numbers on the other."
      },
      {
       "w": "$2x < 8$",
       "r": "Subtract $3x$ and $2$ from both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $3x$ and $2$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$x < 4$",
       "r": "Divide both sides by $2$.",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "divide by $2$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "f": "[[nl -2 8 1 | (-oo,4)]]",
       "c": ""
      },
      {
       "k": "With nothing for $x$ the sides are $2$ and $10$, so the statement is true there."
      }
     ],
     "marks": 1
    },
    {
     "id": "g4-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve and graph",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $\\dfrac{w}{4} + 7 < 9$ and graph the solutions.",
       "sol": [
        {
         "p": "Take away the $7$, then multiply by $4$."
        },
        {
         "w": "$\\dfrac{w}{4} < 2$",
         "r": "Subtract $7$ from both sides.",
         "m": "M1",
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
         "w": "$w < 8$",
         "r": "Multiply both sides by $4$.",
         "m": "A1",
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
         "w": "[[nl -2 12 2 | (-oo,8)]]",
         "r": "Draw an open circle at $8$ and shade left.",
         "m": "A1"
        },
        {
         "k": "A small value such as $0$ gives $7 < 9$."
        }
       ],
       "ans": "$w < 8$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What is the largest integer solution?",
       "sol": [
        {
         "p": "The boundary itself is excluded."
        },
        {
         "w": "$7$",
         "r": "Take the integer just below $8$.",
         "m": "A1"
        },
        {
         "k": "Seven works, $8.75 < 9$, while eight gives exactly $9$."
        }
       ],
       "ans": "$7$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g4-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Reading challenge",
     "stem": "To finish a challenge you must read at least $900$ pages. You have read $248$ pages and you read $45$ pages each day.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write and solve an inequality for the number of days $n$ still needed.",
       "sol": [
        {
         "p": "The pages read so far plus the pages from later days must reach the target."
        },
        {
         "w": "$248 + 45n \\ge 900$",
         "r": "Write the total against the target.",
         "m": "M1"
        },
        {
         "w": "$45n \\ge 652$",
         "r": "Subtract $248$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "subtract $248$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$n \\ge 14.49$ (to $2$ d.p.)",
         "r": "Divide by $45$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "divide by $45$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "k": "Fourteen days add $630$ pages, $22$ short, so a fifteenth day is needed."
        }
       ],
       "ans": "$n \\ge 14.49$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What is the smallest whole number of days? Explain.",
       "sol": [
        {
         "p": "Think about what $n$ counts."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 12 | seg 2,-0.15 2,0.15 | name 2,-0.65 13 | seg 4,-0.15 4,0.15 | name 4,-0.65 14 | seg 6,-0.15 6,0.15 | name 6,-0.65 15 | seg 8,-0.15 8,0.15 | name 8,-0.65 16 | seg 10,-0.15 10,0.15 | name 10,-0.65 17 | seg 12,-0.15 12,0.15 | name 12,-0.65 18 | dot 4.98,0 | name 4.98,0.7 14.49 | dot 6,0 | dot 8,0 | dot 10,0 | dot 12,0]]",
         "c": "The first whole number that is large enough is $15$."
        },
        {
         "w": "$15$ days, because $14$ days are not enough",
         "r": "Round up to a whole day.",
         "m": "A1"
        },
        {
         "k": "After $15$ days the total is $923$ pages."
        }
       ],
       "ans": "$15$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g4-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Perimeter limit",
     "stem": "A rectangle has length $x + 6$ cm and width $x$ cm. Its perimeter is less than $40$ cm and more than $20$ cm.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write and solve two inequalities for $x$.",
       "sol": [
        {
         "p": "The perimeter is twice the sum of the sides, and it has both a lower and an upper limit."
        },
        {
         "f": "[[geo auto 300 160 | poly 0,0 9,0 9,4 0,4 | name 4.5,1.8 perimeter P | side 9,0 0,0 x + 6 | side 9,4 9,0 x | side 0,4 9,4 x + 6 | side 0,0 0,4 x]]",
         "c": "Label all four sides before adding."
        },
        {
         "w": "$P = 4x + 12$",
         "r": "Let $P$ be the perimeter. Add two lengths and two widths.",
         "m": "M1",
         "rules": [
          [
           "Perimeter of a rectangle",
           "$P = 2(l + w)$",
           "$l = x + 6$, $w = x$"
          ]
         ],
         "y": "Going once round the rectangle passes two lengths and two widths."
        },
        {
         "w": "$4x + 12 < 40$ gives $x < 7$",
         "r": "Solve the upper limit.",
         "m": "A1"
        },
        {
         "w": "$4x + 12 > 20$ gives $x > 2$",
         "r": "Solve the lower limit.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "divide by $4$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "k": "At $x = 5$ the perimeter is $32$, inside the range."
        }
       ],
       "ans": "$2 < x < 7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the possible whole numbers for $x$ and the largest possible area.",
       "sol": [
        {
         "p": "The area grows with $x$, so take the largest whole value."
        },
        {
         "w": "$x = 3, 4, 5, 6$",
         "r": "List the whole numbers between $2$ and $7$.",
         "m": "M1"
        },
        {
         "w": "Area $6 \\times 12 = 72$ cm²",
         "r": "Use $x = 6$ for the largest area.",
         "m": "A1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$w = 6$, $l = 12$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "k": "The smaller choice $x = 5$ gives only $55$."
        }
       ],
       "ans": "$72$ cm²"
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
   "id": "g4-a-s-m1",
   "type": "mcq",
   "kind": "Words",
   "stem": "Which inequality says \"a number $q$ plus $8$ is greater than $-1$\"?",
   "opts": [
    {
     "t": "$q + 8 \\ge -1$",
     "fb": "Equality is not mentioned.",
     "ok": false,
     "y": "Included the boundary."
    },
    {
     "t": "$q + 8 < -1$",
     "fb": "Greater than points the other way.",
     "ok": false,
     "y": "Reversed the sign."
    },
    {
     "t": "$q + 8 > -1$",
     "fb": "\"Greater than\" uses $>$ and excludes $-1$.",
     "ok": true
    },
    {
     "t": "$8q > -1$",
     "fb": "\"Plus\" means add.",
     "ok": false,
     "y": "Multiplied instead."
    }
   ],
   "sol": [
    {
     "p": "Translate the operation first, then the comparison."
    },
    {
     "w": "$q + 8 > -1$",
     "r": "Write the sum and then the symbol.",
     "rules": [
      [
       "Words for inequalities",
       "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
       "greater than"
      ]
     ],
     "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
    },
    {
     "k": "At $q = 0$ the statement $8 > -1$ holds."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g4-a-s-m2",
   "type": "mcq",
   "kind": "Solve",
   "stem": "What is the solution of $n - 3.2 < 1.5$?",
   "opts": [
    {
     "t": "$n < 1.7$",
     "fb": "Line up the places when adding.",
     "ok": false,
     "y": "Took $1.5 + 0.2$."
    },
    {
     "t": "$n > 4.7$",
     "fb": "Adding keeps the direction.",
     "ok": false,
     "y": "Turned the sign."
    },
    {
     "t": "$n < 4.7$",
     "fb": "$1.5 + 3.2 = 4.7$.",
     "ok": true
    },
    {
     "t": "$n < -1.7$",
     "fb": "Add $3.2$ to both sides.",
     "ok": false,
     "y": "Subtracted $3.2$."
    }
   ],
   "sol": [
    {
     "p": "Add $3.2$ to undo the subtraction."
    },
    {
     "w": "$n < 1.5 + 3.2 = 4.7$",
     "r": "Add $3.2$ to both sides.",
     "rules": [
      [
       "Adding to both sides",
       "if $a < b$, then $a + c < b + c$, and the same for subtracting",
       "add $3.2$"
      ]
     ],
     "y": "Both sides move the same distance along the number line, so their order stays."
    },
    {
     "f": "[[nl 0 8 1 | (-oo,4.7)]]",
     "c": ""
    },
    {
     "k": "Zero is below $4.7$ and $-3.2 < 1.5$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g4-a-s-m3",
   "type": "mcq",
   "kind": "Negative",
   "stem": "What is the solution of $\\dfrac{m}{-6} > 2$?",
   "opts": [
    {
     "t": "$m > 12$",
     "fb": "Both changes are wrong.",
     "ok": false,
     "y": "Ignored the negative multiplier completely."
    },
    {
     "t": "$m > -12$",
     "fb": "The sign must turn.",
     "ok": false,
     "y": "Kept the direction."
    },
    {
     "t": "$m < -12$",
     "fb": "Multiplying by $-6$ reverses the sign.",
     "ok": true
    },
    {
     "t": "$m < 12$",
     "fb": "The negative sign stays with the product.",
     "ok": false,
     "y": "Lost the sign."
    }
   ],
   "sol": [
    {
     "p": "Undo a division by $-6$ with multiplication, watching the sign."
    },
    {
     "w": "$m < 2 \\times (-6) = -12$",
     "r": "Multiply both sides by $-6$ and turn the sign.",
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
     "f": "[[nl -16 -6 1 | (-oo,-12)]]",
     "c": "The sign turned round, so the solutions are on the left."
    },
    {
     "k": "Dividing $-18$ by $-6$ gives $3$, which beats $2$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g4-a-s-m4",
   "type": "mcq",
   "kind": "Two step",
   "stem": "Which number is a solution of $7 - 2x \\ge 15$?",
   "opts": [
    {
     "t": "$x = -3$",
     "fb": "That gives $13$.",
     "ok": false,
     "y": "Turned the sign the wrong way."
    },
    {
     "t": "$x = 4$",
     "fb": "That gives $-1$.",
     "ok": false,
     "y": "Lost the negative sign of the coefficient."
    },
    {
     "t": "$x = 0$",
     "fb": "That gives $7$.",
     "ok": false,
     "y": "Guessed without testing."
    },
    {
     "t": "$x = -5$",
     "fb": "$7 + 10 = 17$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Solve the inequality, then look for a value inside the solution."
    },
    {
     "w": "$x \\le -4$",
     "r": "Subtract $7$, divide by $-2$ and turn the sign.",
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
     "f": "[[nl -10 0 1 | (-oo,-4]]]",
     "c": ""
    },
    {
     "k": "Testing $-5$: $7 - 2(-5) = 17 \\ge 15$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g4-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Graph to inequality",
   "stem": "The graph shows the solutions of an inequality.\n\n[[nl -4 10 1 | (-oo,6]]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the inequality using $x$.",
     "sol": [
      {
       "p": "Read the endpoint, the circle and the direction."
      },
      {
       "w": "Endpoint $6$, filled circle",
       "r": "Read the graph.",
       "m": "M1"
      },
      {
       "w": "$x \\le 6$",
       "r": "Choose the symbol that includes the endpoint.",
       "m": "A1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "a filled circle includes the value"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "The number $6$ is shaded and $7$ is not."
      }
     ],
     "ans": "$x \\le 6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write a word sentence that matches it, and say whether $6$ is a solution.",
     "sol": [
      {
       "p": "\"At most\" matches a ray to the left with a filled circle."
      },
      {
       "w": "A number is at most $6$",
       "r": "Put the symbol into words.",
       "m": "M1"
      },
      {
       "w": "Yes, $6$ is a solution",
       "r": "Test the endpoint.",
       "m": "A1"
      },
      {
       "k": "Six is at most six."
      }
     ],
     "ans": "At most $6$; yes"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g4-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Filling a barrel",
   "stem": "A rain barrel holds at most $55.5$ liters. It already has $21.75$ liters in it.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write and solve an inequality for the liters $g$ that can be added.",
     "sol": [
      {
       "p": "The water already there plus the added water must not pass the limit."
      },
      {
       "f": "[[geo auto 290 90 | poly 0,0 4.2,0 4.2,1.2 0,1.2 | name 2.1,0.6 21.75 | part 4.2,0 10.6,0 10.6,1.2 4.2,1.2 | name 7.4,0.6 g | dim 0,1.2 10.6,1.2 at most 55.5 | seg 5.3,2.443 5.3,2.443]]",
       "c": "The water already there and the water added must fit in the barrel."
      },
      {
       "w": "$21.75 + g \\le 55.5$",
       "r": "Write the total against the capacity.",
       "m": "M1"
      },
      {
       "w": "$g \\le 55.5 - 21.75$",
       "r": "Subtract $21.75$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $21.75$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$g \\le 33.75$",
       "r": "Work out the difference.",
       "m": "A1"
      },
      {
       "k": "Adding $33.75$ liters fills the barrel exactly."
      }
     ],
     "ans": "$g \\le 33.75$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Can $35$ liters be added?",
     "sol": [
      {
       "p": "Compare with the limit."
      },
      {
       "w": "No, $35 > 33.75$",
       "r": "Test the amount.",
       "m": "A1"
      },
      {
       "k": "The total would reach $56.75$ liters."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g4-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Photos for a display",
   "stem": "A display has room for at most $32$ photos, and $46$ photos have been entered.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write and solve an inequality for the number $c$ of photos that must be left out.",
     "sol": [
      {
       "p": "The number still shown after leaving some out must not be over the limit."
      },
      {
       "w": "$46 - c \\le 32$",
       "r": "Write the photos still shown.",
       "m": "M1"
      },
      {
       "w": "$c \\ge 14$",
       "r": "Subtract $46$ and divide by $-1$, turning the sign.",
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
       "k": "With $14$ left out, $32$ remain."
      }
     ],
     "ans": "$c \\ge 14$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The photos left out go into an album that already has $5$ photos. How many are in the album when as few as possible are left out?",
     "sol": [
      {
       "p": "Use the smallest solution from part (a)."
      },
      {
       "w": "$14 + 5$",
       "r": "Add the new photos to those already there.",
       "m": "M1"
      },
      {
       "w": "$19$ photos",
       "r": "Work out the sum.",
       "m": "A1"
      },
      {
       "k": "If only $13$ were left out, $33$ would not fit the display."
      }
     ],
     "ans": "$19$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g4-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A phone bill",
   "stem": "A plan costs $\\$9$ a month plus $\\$0.15$ for each text. Sam wants to spend no more than $\\$18$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write and solve an inequality for the number of texts $t$.",
     "sol": [
      {
       "p": "The fixed fee plus the cost of texts must stay within the budget."
      },
      {
       "w": "$9 + 0.15t \\le 18$",
       "r": "Write the total against the budget.",
       "m": "M1"
      },
      {
       "w": "$0.15t \\le 9$",
       "r": "Subtract $9$ from both sides.",
       "m": "M1",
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
       "w": "$t \\le 60$",
       "r": "Divide by $0.15$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "divide by $0.15$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "k": "Sixty texts cost $9$ dollars, giving $18$ in all."
      }
     ],
     "ans": "$t \\le 60$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Give the largest number of texts.",
     "sol": [
      {
       "p": "The boundary is allowed."
      },
      {
       "w": "$60$",
       "r": "Read the boundary from the solution.",
       "m": "A1"
      },
      {
       "k": "One more text would push the bill past the budget."
      }
     ],
     "ans": "$60$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g4-a-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "A school trip",
   "stem": "A bus holds no more than $48$ people. $7$ are teachers, and the rest are students.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write and solve an inequality for the number of students $s$.",
     "sol": [
      {
       "p": "Teachers plus students must fit in the bus."
      },
      {
       "w": "$s + 7 \\le 48$",
       "r": "Write the total against the limit.",
       "m": "M1"
      },
      {
       "w": "$s \\le 41$",
       "r": "Subtract $7$ from both sides.",
       "m": "A1",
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
       "k": "A full bus has $41$ students and $7$ teachers."
      }
     ],
     "ans": "$s \\le 41$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Graph the whole number solutions that are greater than $36$.",
     "sol": [
      {
       "p": "Only whole students count, so mark single points inside both limits."
      },
      {
       "w": "$37, 38, 39, 40, 41$",
       "r": "List the values between the two limits.",
       "m": "M1"
      },
      {
       "w": "[[nl 34 44 1 | [37,37] U [38,38] U [39,39] U [40,40] U [41,41]]]",
       "r": "Show each one as a dot.",
       "m": "A1"
      },
      {
       "k": "Five values fit between $36$ and $41$."
      }
     ],
     "ans": "$37$ to $41$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Each student pays $\\$12$ and each teacher pays nothing. The bus costs $\\$455$. What is the smallest number of students that covers the cost?",
     "sol": [
      {
       "p": "The money raised must reach the cost, so write a \"greater than or equal\" inequality."
      },
      {
       "w": "$12s \\ge 455$",
       "r": "Write the income against the cost.",
       "m": "M1"
      },
      {
       "w": "$s \\ge 37.9\\ldots$",
       "r": "Divide both sides by $12$.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "divide by $12$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$38$ students",
       "r": "Round up to a whole person.",
       "m": "A1"
      },
      {
       "k": "Thirty-seven students raise $444$, which is short."
      }
     ],
     "ans": "$38$"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    2
   ],
   "calc": false
  },
  {
   "id": "g4-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Melting ice",
   "stem": "A block of ice has $900$ g and loses $40$ g each hour.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "After how many hours is less than $300$ g left?",
     "sol": [
      {
       "p": "Let $h$ be the number of hours. The mass left is the start less the amount melted."
      },
      {
       "w": "$900 - 40h < 300$",
       "r": "Write the mass against the limit.",
       "m": "M1"
      },
      {
       "w": "$-40h < -600$",
       "r": "Subtract $900$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $900$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$h > 15$",
       "r": "Divide by $-40$ and turn the sign.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "$c = -40$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "k": "At exactly $15$ hours, $300$ g remain, which is not less."
      }
     ],
     "ans": "After $15$ hours"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Graph the solutions for $h$ up to $24$.",
     "sol": [
      {
       "p": "The boundary is open, and the block has a last moment when it is gone."
      },
      {
       "w": "Open circle at $15$",
       "r": "Exclude the boundary.",
       "m": "M1"
      },
      {
       "w": "[[nl 10 24 2 | (15,22.5]]]",
       "r": "Stop where the ice is gone.",
       "m": "A1"
      },
      {
       "k": "The ice vanishes when $40h = 900$, that is $22.5$ hours."
      }
     ],
     "ans": "$15 < h \\le 22.5$"
    }
   ],
   "marks": 5,
   "pages": [
    3,
    4
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "g4-b-s-m1",
   "type": "mcq",
   "kind": "Which sentence",
   "stem": "Which sentence matches $x \\ge -4$?",
   "opts": [
    {
     "t": "A number is at least $-4$.",
     "fb": "$-4$ and everything above it.",
     "ok": true
    },
    {
     "t": "A number is more than $-4$.",
     "fb": "That leaves out $-4$.",
     "ok": false,
     "y": "Forgot the bar under the sign."
    },
    {
     "t": "A number is less than $-4$.",
     "fb": "That is $x < -4$.",
     "ok": false,
     "y": "Reversed the meaning."
    },
    {
     "t": "A number is at most $-4$.",
     "fb": "That is $x \\le -4$.",
     "ok": false,
     "y": "Confused \"at least\" with \"at most\"."
    }
   ],
   "sol": [
    {
     "p": "The bar under the sign says the endpoint counts."
    },
    {
     "f": "[[nl -8 2 1 | [-4,oo)]]",
     "c": "The solutions start at $-4$ and go right."
    },
    {
     "w": "\"At least $-4$\"",
     "r": "Read $\\ge$ as \"greater than or equal to\".",
     "rules": [
      [
       "Words for inequalities",
       "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
       "at least"
      ]
     ],
     "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
    },
    {
     "k": "Both $-4$ and $0$ satisfy the sentence."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g4-b-s-m2",
   "type": "mcq",
   "kind": "Missing number",
   "stem": "The inequality $y - c > 2$ has the solution $y > -1$. What is $c$?",
   "opts": [
    {
     "t": "$3$",
     "fb": "That gives $y > 5$.",
     "ok": false,
     "y": "Added $3$ instead."
    },
    {
     "t": "$1$",
     "fb": "That gives $y > 3$.",
     "ok": false,
     "y": "Matched the boundary alone."
    },
    {
     "t": "$-3$",
     "fb": "$y + 3 > 2$ gives $y > -1$.",
     "ok": true
    },
    {
     "t": "$-1$",
     "fb": "That gives $y > 1$.",
     "ok": false,
     "y": "Used the boundary as $c$."
    }
   ],
   "sol": [
    {
     "p": "Solve with $c$ in place and compare the boundaries."
    },
    {
     "w": "$y > 2 + c$, so $2 + c = -1$",
     "r": "Add $c$ to both sides and match.",
     "rules": [
      [
       "Adding to both sides",
       "if $a < b$, then $a + c < b + c$, and the same for subtracting",
       "add $c$"
      ]
     ],
     "y": "Both sides move the same distance along the number line, so their order stays."
    },
    {
     "k": "With $c = -3$ the inequality is $y + 3 > 2$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g4-b-s-m3",
   "type": "mcq",
   "kind": "Flip",
   "stem": "When solving an inequality, when does the sign turn round?",
   "opts": [
    {
     "t": "When the answer is negative",
     "fb": "The answer does not decide.",
     "ok": false,
     "y": "Looked at the answer instead of the multiplier."
    },
    {
     "t": "When both sides are multiplied or divided by a negative number",
     "fb": "That flips the number line.",
     "ok": true
    },
    {
     "t": "When a negative number is added",
     "fb": "Adding shifts both sides together.",
     "ok": false,
     "y": "Treated addition like multiplication."
    },
    {
     "t": "When there is a subtraction",
     "fb": "Subtracting keeps the order.",
     "ok": false,
     "y": "Treated subtraction as division."
    }
   ],
   "sol": [
    {
     "p": "Think about which operation reverses the order of numbers."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | seg 1,-0.15 1,0.15 | seg 2,-0.15 2,0.15 | seg 3,-0.15 3,0.15 | seg 4,-0.15 4,0.15 | seg 5,-0.15 5,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 0 | seg 7,-0.15 7,0.15 | seg 8,-0.15 8,0.15 | seg 9,-0.15 9,0.15 | seg 10,-0.15 10,0.15 | seg 11,-0.15 11,0.15 | seg 12,-0.15 12,0.15 | dot 8,0 | name 8,0.7 2 | dot 11,0 | name 11,0.7 5 | dot 4,0 | name 4,0.7 −2 | dot 1,0 | name 1,0.7 −5]]",
     "c": "$2 < 5$, but after multiplying by $-1$ the order is turned round: $-2 > -5$."
    },
    {
     "w": "Multiplying or dividing by a negative",
     "r": "Recall the rule.",
     "rules": [
      [
       "Multiplying by a negative number",
       "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
       "$c < 0$"
      ]
     ],
     "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
    },
    {
     "k": "$2 < 3$, yet $-2 > -3$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g4-b-s-m4",
   "type": "mcq",
   "kind": "Brackets",
   "stem": "What is the solution of $4(x - 3) < 8$?",
   "opts": [
    {
     "t": "$x < 5$",
     "fb": "$x - 3 < 2$.",
     "ok": true
    },
    {
     "t": "$x < \\dfrac{11}{4}$",
     "fb": "Every term inside the bracket is multiplied by $4$.",
     "ok": false,
     "y": "Wrote $4x - 3$ for the left side."
    },
    {
     "t": "$x > 5$",
     "fb": "No negative multiplier.",
     "ok": false,
     "y": "Turned the sign."
    },
    {
     "t": "$x < 1$",
     "fb": "Add $3$ back.",
     "ok": false,
     "y": "Subtracted $3$ instead of adding."
    }
   ],
   "sol": [
    {
     "p": "Divide by $4$, then add $3$."
    },
    {
     "w": "$x - 3 < 2$",
     "r": "Divide both sides by $4$.",
     "rules": [
      [
       "Multiplying by a positive number",
       "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
       "divide by $4$"
      ]
     ],
     "y": "A positive factor stretches the number line without turning it, so the order stays."
    },
    {
     "w": "$x < 5$",
     "r": "Add $3$ to both sides."
    },
    {
     "f": "[[nl 0 10 1 | (-oo,5)]]",
     "c": ""
    },
    {
     "k": "Zero is in the solution set and turns the left side into $-12$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g4-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Speed limit",
   "stem": "A road sign says the speed must be more than $40$ km/h and at most $90$ km/h.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the two inequalities for speed $v$.",
     "sol": [
      {
       "p": "The lower limit is excluded and the upper limit is included."
      },
      {
       "w": "$v > 40$",
       "r": "Write the lower limit.",
       "m": "M1"
      },
      {
       "w": "$v \\le 90$",
       "r": "Write the upper limit.",
       "m": "A1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "more than, at most"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "A speed of $90$ is allowed and $40$ is not."
      }
     ],
     "ans": "$v > 40$, $v \\le 90$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Graph the allowed speeds.",
     "sol": [
      {
       "p": "One segment between the two limits."
      },
      {
       "w": "[[nl 30 100 10 | (40,90]]]",
       "r": "Draw from $40$ to $90$.",
       "m": "M1"
      },
      {
       "w": "Open at $40$, filled at $90$",
       "r": "Choose each circle.",
       "m": "A1"
      },
      {
       "k": "A speed of $65$ lies inside the shaded part."
      }
     ],
     "ans": "$40 < v \\le 90$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g4-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Temperature",
   "stem": "A tank is $18.5^\\circ$C. It must stay below $25^\\circ$C.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write and solve an inequality for the rise $r$.",
     "sol": [
      {
       "p": "The current temperature plus the rise stays below the limit."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 15 | seg 1,-0.15 1,0.15 | name 1,-0.65 16 | seg 2,-0.15 2,0.15 | name 2,-0.65 17 | seg 3,-0.15 3,0.15 | name 3,-0.65 18 | seg 4,-0.15 4,0.15 | name 4,-0.65 19 | seg 5,-0.15 5,0.15 | name 5,-0.65 20 | seg 6,-0.15 6,0.15 | name 6,-0.65 21 | seg 7,-0.15 7,0.15 | name 7,-0.65 22 | seg 8,-0.15 8,0.15 | name 8,-0.65 23 | seg 9,-0.15 9,0.15 | name 9,-0.65 24 | seg 10,-0.15 10,0.15 | name 10,-0.65 25 | seg 11,-0.15 11,0.15 | name 11,-0.65 26 | seg 12,-0.15 12,0.15 | name 12,-0.65 27 | arr 3.5,0.75 10,0.75 | name 6.75,1.25 r | dot 3.5,0 | dot 10,0]]",
       "c": "The rise must stop before $25$."
      },
      {
       "w": "$18.5 + r < 25$",
       "r": "Write the sum against the limit.",
       "m": "M1"
      },
      {
       "w": "$r < 25 - 18.5$",
       "r": "Subtract $18.5$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $18.5$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$r < 6.5$",
       "r": "Work out the difference.",
       "m": "A1"
      },
      {
       "k": "A rise of $6$ gives $24.5$, still safe."
      }
     ],
     "ans": "$r < 6.5$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Is a rise of $6.5$ degrees allowed?",
     "sol": [
      {
       "p": "Compare with the strict limit."
      },
      {
       "w": "No, the temperature would equal $25$",
       "r": "Test the boundary.",
       "m": "A1"
      },
      {
       "k": "The word \"below\" leaves out the limit itself."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g4-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Boxes of pencils",
   "stem": "Pencils come in boxes of $8$. A class needs at least $130$ pencils.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write and solve an inequality for the number of boxes $b$.",
     "sol": [
      {
       "p": "Boxes times eight must reach the number needed."
      },
      {
       "w": "$8b \\ge 130$",
       "r": "Write the supply against the need.",
       "m": "M1"
      },
      {
       "w": "$b \\ge 16.25$",
       "r": "Divide both sides by $8$.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "divide by $8$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 13 | seg 2,-0.15 2,0.15 | name 2,-0.65 14 | seg 4,-0.15 4,0.15 | name 4,-0.65 15 | seg 6,-0.15 6,0.15 | name 6,-0.65 16 | seg 8,-0.15 8,0.15 | name 8,-0.65 17 | seg 10,-0.15 10,0.15 | name 10,-0.65 18 | seg 12,-0.15 12,0.15 | name 12,-0.65 19 | dot 6.5,0 | name 6.5,0.7 16.25 | dot 8,0 | dot 10,0 | dot 12,0]]",
       "c": "The first whole number that is large enough is $17$."
      },
      {
       "w": "$17$ boxes",
       "r": "Round up to a whole box.",
       "m": "A1"
      },
      {
       "k": "Sixteen boxes give $128$, two short."
      }
     ],
     "ans": "$17$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How many pencils are left over?",
     "sol": [
      {
       "p": "Compare the supply with the need."
      },
      {
       "w": "$6$",
       "r": "Take $130$ from $136$.",
       "m": "A1"
      },
      {
       "k": "Seventeen boxes give $136$."
      }
     ],
     "ans": "$6$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g4-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Test scores",
   "stem": "Jo scores $78$, $85$ and $90$ on three tests and wants a mean of at least $86$ after four.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write and solve an inequality for the fourth score $s$.",
     "sol": [
      {
       "p": "A mean of at least $86$ over four tests means a total of at least four times $86$."
      },
      {
       "w": "$\\dfrac{253 + s}{4} \\ge 86$",
       "r": "Write the mean of four scores.",
       "m": "M1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "three scores totaling $253$ and $s$"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "$253 + s \\ge 344$",
       "r": "Multiply both sides by $4$.",
       "m": "M1"
      },
      {
       "w": "$s \\ge 91$",
       "r": "Subtract $253$.",
       "m": "A1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $253$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "k": "A fourth score of $91$ gives a total of $344$."
      }
     ],
     "ans": "$s \\ge 91$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Is it possible if the test is out of $90$?",
     "sol": [
      {
       "p": "Compare the needed score with the highest possible."
      },
      {
       "w": "No, since $91 > 90$",
       "r": "Compare the two numbers.",
       "m": "A1"
      },
      {
       "k": "A perfect score of $90$ gives a mean of $85.75$."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g4-b-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "A delivery van",
   "stem": "A small van can carry up to $500$ kg. It already holds a $45$ kg trolley, and boxes are to be added.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write and solve an inequality for the mass of boxes $m$.",
     "sol": [
      {
       "p": "The trolley and the boxes together must not exceed the limit."
      },
      {
       "w": "$45 + m \\le 500$",
       "r": "Write the total against the limit.",
       "m": "M1"
      },
      {
       "w": "$m \\le 500 - 45$",
       "r": "Subtract $45$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $45$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$m \\le 455$ kg",
       "r": "Work out the difference.",
       "m": "A1"
      },
      {
       "k": "A load of $455$ kg of boxes makes $500$ kg in all."
      }
     ],
     "ans": "$m \\le 455$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Each box is $26$ kg. How many boxes can go?",
     "sol": [
      {
       "p": "Divide the allowed mass by the mass of one box and round down."
      },
      {
       "w": "$455 \\div 26 = 17.5$",
       "r": "Divide the allowed mass by one box.",
       "m": "M1"
      },
      {
       "w": "$17$ boxes",
       "r": "Round down to whole boxes.",
       "m": "A1"
      },
      {
       "k": "Eighteen boxes weigh $468$ kg, over the allowed mass."
      }
     ],
     "ans": "$17$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The van already holds $10$ boxes. How many more can be added?",
     "sol": [
      {
       "p": "Take the boxes already aboard from the maximum."
      },
      {
       "w": "$17 - 10$",
       "r": "Subtract the loaded boxes from the maximum.",
       "m": "M1"
      },
      {
       "w": "$7$ boxes",
       "r": "Work out the difference.",
       "m": "A1"
      },
      {
       "k": "Ten plus seven gives the seventeen boxes found in (b)."
      }
     ],
     "ans": "$7$"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    2
   ],
   "calc": false
  },
  {
   "id": "g4-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Rent or buy",
   "stem": "A skate rental costs $\\$6$ each visit. Buying skates costs $\\$84$ and then $\\$2$ each visit.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "For how many visits is buying cheaper than renting?",
     "sol": [
      {
       "p": "Write each cost for $v$ visits and ask when buying is less."
      },
      {
       "f": "[[plot -1 32 -10 170 | step 5 20 | fn 6*x ; 0 27 | fn 84+2*x ; 0 31 | pt 21,126 se (21, 126) | tag 27,162 w rent | tag 7,98 n buy | xl visits | yl cost (dollars)]]",
       "c": "Buying is cheaper where its line is below the line for renting."
      },
      {
       "w": "$84 + 2v < 6v$",
       "r": "Set the buying cost below the renting cost.",
       "m": "M1"
      },
      {
       "w": "$84 < 4v$",
       "r": "Subtract $2v$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "subtract $2v$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$v > 21$",
       "r": "Divide by $4$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "divide by $4$"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "k": "At $21$ visits both cost $\\$126$."
      }
     ],
     "ans": "More than $21$ visits"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Lin will visit $15$ times. Which is cheaper, and by how much?",
     "sol": [
      {
       "p": "Work out both costs."
      },
      {
       "w": "Rent $\\$90$, buy $\\$114$",
       "r": "Substitute $v = 15$.",
       "m": "M1"
      },
      {
       "w": "Renting, by $\\$24$",
       "r": "Compare the two totals.",
       "m": "A1"
      },
      {
       "k": "Fifteen is below the break-even point of $21$, so renting should win."
      }
     ],
     "ans": "Renting by $\\$24$"
    }
   ],
   "marks": 5,
   "pages": [
    3,
    4
   ],
   "calc": false
  }
 ]
};
