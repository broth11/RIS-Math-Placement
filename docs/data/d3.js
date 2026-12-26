window.UNITS=window.UNITS||{};
window.UNITS.d3={
 "id": "d3",
 "no": 3,
 "title": "Algebraic Expressions and Properties",
 "pages": [
  {
   "n": 1,
   "title": "Terms and values",
   "skills": "Terms, coefficients, constants and evaluating",
   "topic": "Algebraic expressions",
   "uses": [],
   "goal": "Read the parts of an expression and put numbers into it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d3-p1-m1",
     "type": "mcq",
     "kind": "Coefficient",
     "stem": "In the expression $4x + 7y - 3$, what is the coefficient of $y$?",
     "opts": [
      {
       "t": "$3$",
       "fb": "A number on its own is the constant.",
       "ok": false,
       "y": "Chose the constant."
      },
      {
       "t": "$4$",
       "fb": "That number multiplies $x$.",
       "ok": false,
       "y": "Picked the other coefficient."
      },
      {
       "t": "$7$",
       "fb": "It is the number multiplying $y$.",
       "ok": true
      },
      {
       "t": "$y$",
       "fb": "A coefficient is a number.",
       "ok": false,
       "y": "Named the variable."
      }
     ],
     "sol": [
      {
       "p": "Find the number written next to $y$."
      },
      {
       "w": "$7y$ means seven times $y$",
       "r": "Read the term containing $y$.",
       "rules": [
        [
         "Parts of an expression",
         "terms are joined by $+$ and $-$; a coefficient multiplies a variable; a constant has no variable",
         "$4x$, $7y$ and $3$ are the terms"
        ]
       ],
       "y": "Naming the parts shows which values can change and which stay fixed."
      },
      {
       "k": "Setting $y = 1$ makes that term worth seven."
      }
     ],
     "marks": 1
    },
    {
     "id": "d3-p1-m2",
     "type": "mcq",
     "kind": "Counting terms",
     "stem": "How many terms does $2a + 9 - b + c$ have?",
     "opts": [
      {
       "t": "$2$",
       "fb": "Every part between signs counts.",
       "ok": false,
       "y": "Counted only the plus signs."
      },
      {
       "t": "$3$",
       "fb": "The number $9$ is a term too.",
       "ok": false,
       "y": "Left out the constant."
      },
      {
       "t": "$4$",
       "fb": "$2a$, $9$, $b$ and $c$.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "$2a$ is one term.",
       "ok": false,
       "y": "Split a product."
      }
     ],
     "sol": [
      {
       "p": "Separate the expression at each plus or minus."
      },
      {
       "w": "$2a$, $9$, $b$, $c$",
       "r": "List the parts.",
       "rules": [
        [
         "Parts of an expression",
         "terms are joined by $+$ and $-$; a coefficient multiplies a variable; a constant has no variable",
         "cut at $+$ and $-$"
        ]
       ],
       "y": "Naming the parts shows which values can change and which stay fixed."
      },
      {
       "k": "Three signs separate four pieces."
      }
     ],
     "marks": 1
    },
    {
     "id": "d3-p1-m3",
     "type": "mcq",
     "kind": "Evaluate",
     "stem": "What is $3n + 8$ when $n = 6$?",
     "opts": [
      {
       "t": "$44$",
       "fb": "$36 + 8$ treats $3n$ as thirty six.",
       "ok": false,
       "y": "Joined the digits."
      },
      {
       "t": "$17$",
       "fb": "$3n$ means three times $n$.",
       "ok": false,
       "y": "Added the $3$ instead."
      },
      {
       "t": "$26$",
       "fb": "$3 \\times 6 + 8$.",
       "ok": true
      },
      {
       "t": "$42$",
       "fb": "Multiply only the term with $n$.",
       "ok": false,
       "y": "Added before multiplying."
      }
     ],
     "sol": [
      {
       "p": "Replace $n$ with $6$, then multiply before adding."
      },
      {
       "w": "$3 \\times 6 + 8 = 26$",
       "r": "Substitute and work it out.",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$n = 6$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "k": "Three sixes are eighteen and eight more is twenty six."
      }
     ],
     "marks": 1
    },
    {
     "id": "d3-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Substituting",
     "stem": "Let $a = 5$ and $b = 2$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $4a - 3b$.",
       "sol": [
        {
         "p": "Replace each letter with its value."
        },
        {
         "w": "$4 \\times 5 - 3 \\times 2$",
         "r": "Substitute both values.",
         "m": "M1"
        },
        {
         "w": "$14$",
         "r": "Multiply first, then subtract.",
         "m": "A1",
         "rules": [
          [
           "Evaluating an expression",
           "replace each variable with its value, then follow the order of operations",
           "$a = 5$, $b = 2$"
          ]
         ],
         "y": "The expression is a set of instructions, and the values say what to apply them to."
        },
        {
         "k": "Twenty take away six is fourteen."
        }
       ],
       "ans": "$14$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $a^2 + b$.",
       "sol": [
        {
         "p": "Square before adding."
        },
        {
         "w": "$5^2 + 2 = 25 + 2$",
         "r": "Substitute and square.",
         "m": "M1"
        },
        {
         "w": "$27$",
         "r": "Add.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an exponent",
           "$a^n$ is $n$ copies of $a$ multiplied together",
           "$5^2$"
          ]
         ],
         "y": "The small number counts how many times the base is a factor."
        },
        {
         "k": "Five fives make twenty five, then two more."
        }
       ],
       "ans": "$27$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d3-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A phone plan",
     "stem": "A phone plan costs $12 + 0.25t$ dollars each month, where $t$ is the number of texts.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the cost for $40$ texts?",
       "sol": [
        {
         "p": "Substitute the number of texts."
        },
        {
         "w": "$12 + 0.25 \\times 40$",
         "r": "Put forty in place of $t$.",
         "m": "M1"
        },
        {
         "w": "$22$ dollars",
         "r": "Multiply, then add.",
         "m": "A1",
         "rules": [
          [
           "Evaluating an expression",
           "replace each variable with its value, then follow the order of operations",
           "$t = 40$"
          ]
         ],
         "y": "The expression is a set of instructions, and the values say what to apply them to."
        },
        {
         "k": "A quarter of forty is ten, on top of twelve."
        }
       ],
       "ans": "$22$ dollars"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Name the coefficient and the constant, and say what each means.",
       "sol": [
        {
         "p": "Find the number with $t$ and the number alone."
        },
        {
         "w": "Coefficient $0.25$: the cost of each text",
         "r": "It multiplies the number of texts.",
         "m": "R1"
        },
        {
         "w": "Constant $12$: the fixed monthly charge",
         "r": "It is paid even with no texts.",
         "m": "R1",
         "rules": [
          [
           "Parts of an expression",
           "terms are joined by $+$ and $-$; a coefficient multiplies a variable; a constant has no variable",
           "$0.25t$ and $12$"
          ]
         ],
         "y": "Naming the parts shows which values can change and which stay fixed."
        },
        {
         "k": "With no texts the cost is exactly the constant."
        }
       ],
       "ans": "$0.25$ per text; $12$ fixed"
      }
     ],
     "marks": 4
    },
    {
     "id": "d3-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A table of values",
     "stem": "Complete the table, then answer the question.\n\n| $x$ ¦ $2$ ¦ $3$ ¦ $4$ |\n| $2x^2 - 3$ ¦ ? ¦ ? ¦ ? |",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Fill in the three missing values.",
       "sol": [
        {
         "p": "Square $x$ first, double, then subtract three."
        },
        {
         "w": "$x = 2$ gives $5$",
         "r": "Two times four, less three.",
         "m": "A1"
        },
        {
         "w": "$x = 3$ gives $15$",
         "r": "Two times nine, less three.",
         "m": "A1"
        },
        {
         "w": "$x = 4$ gives $29$",
         "r": "Two times sixteen, less three.",
         "m": "A1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           "power, then product, then subtraction"
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "k": "The gaps of ten and fourteen grow by four, as a squared pattern should."
        }
       ],
       "ans": "$5, 15, 29$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "When $x = 5$, which is larger, $2x^2 - 3$ or $9x + 1$?",
       "sol": [
        {
         "p": "Work out both at five."
        },
        {
         "w": "$2 \\times 25 - 3 = 47$ and $9 \\times 5 + 1 = 46$",
         "r": "Evaluate each.",
         "m": "M1"
        },
        {
         "w": "$2x^2 - 3$, by $1$",
         "r": "Compare the values.",
         "m": "A1",
         "rules": [
          [
           "Evaluating an expression",
           "replace each variable with its value, then follow the order of operations",
           "$x = 5$"
          ]
         ],
         "y": "The expression is a set of instructions, and the values say what to apply them to."
        },
        {
         "k": "The two results differ by one."
        }
       ],
       "ans": "$2x^2 - 3$"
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
   "title": "Writing expressions",
   "skills": "Writing expressions from words",
   "topic": "Algebraic expressions",
   "uses": [
    1
   ],
   "goal": "Turn each phrase into one expression.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d3-p2-m1",
     "type": "mcq",
     "kind": "Less than",
     "stem": "Which expression means $7$ less than a number $m$?",
     "opts": [
      {
       "t": "$7m$",
       "fb": "That is a product.",
       "ok": false,
       "y": "Multiplied."
      },
      {
       "t": "$m - 7$",
       "fb": "Start with $m$ and take away $7$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{m}{7}$",
       "fb": "That is a quotient.",
       "ok": false,
       "y": "Divided."
      },
      {
       "t": "$7 - m$",
       "fb": "Less than reverses the order.",
       "ok": false,
       "y": "Wrote the words left to right."
      }
     ],
     "sol": [
      {
       "p": "Begin with the number and remove seven."
      },
      {
       "w": "$m - 7$",
       "r": "Start from $m$.",
       "rules": [
        [
         "Writing an expression",
         "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
         "less than"
        ]
       ],
       "y": "Each word names one operation on the quantities it joins."
      },
      {
       "k": "If $m$ is $10$, seven less is $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d3-p2-m2",
     "type": "mcq",
     "kind": "Quotient",
     "stem": "Which expression is the quotient of $30$ and $k$?",
     "opts": [
      {
       "t": "$30 - k$",
       "fb": "That is a difference.",
       "ok": false,
       "y": "Subtracted."
      },
      {
       "t": "$\\dfrac{k}{30}$",
       "fb": "The first number named is divided.",
       "ok": false,
       "y": "Reversed the order."
      },
      {
       "t": "$\\dfrac{30}{k}$",
       "fb": "Thirty is divided by $k$.",
       "ok": true
      },
      {
       "t": "$30k$",
       "fb": "That is a product.",
       "ok": false,
       "y": "Multiplied."
      }
     ],
     "sol": [
      {
       "p": "Quotient means divide, in the order given."
      },
      {
       "w": "$30 \\div k$",
       "r": "First number on top.",
       "rules": [
        [
         "Writing an expression",
         "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
         "quotient"
        ]
       ],
       "y": "Each word names one operation on the quantities it joins."
      },
      {
       "k": "With $k = 5$ the value is six."
      }
     ],
     "marks": 1
    },
    {
     "id": "d3-p2-m3",
     "type": "mcq",
     "kind": "Twice a sum",
     "stem": "Which expression means twice the sum of $p$ and $5$?",
     "opts": [
      {
       "t": "$2(p + 5)$",
       "fb": "The whole sum is doubled.",
       "ok": true
      },
      {
       "t": "$2p + 5$",
       "fb": "Only $p$ is doubled.",
       "ok": false,
       "y": "Missed the brackets."
      },
      {
       "t": "$2 + p + 5$",
       "fb": "Twice means multiply.",
       "ok": false,
       "y": "Added the two."
      },
      {
       "t": "$p + 10$",
       "fb": "Both terms must be doubled.",
       "ok": false,
       "y": "Doubled only the number."
      }
     ],
     "sol": [
      {
       "p": "Find the sum first, then double all of it."
      },
      {
       "w": "$2(p + 5)$",
       "r": "Brackets keep the sum together.",
       "rules": [
        [
         "Writing an expression",
         "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
         "product of $2$ and a sum"
        ]
       ],
       "y": "Each word names one operation on the quantities it joins."
      },
      {
       "k": "At $p = 1$, twice six is twelve."
      }
     ],
     "marks": 1
    },
    {
     "id": "d3-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "From words to symbols",
     "stem": "Write an expression for each phrase.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$5$ more than triple $y$",
       "sol": [
        {
         "p": "Triple first, then add five."
        },
        {
         "w": "$3y + 5$",
         "r": "Three lots of $y$, then five more.",
         "m": "A1",
         "rules": [
          [
           "Writing an expression",
           "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
           "more than"
          ]
         ],
         "y": "Each word names one operation on the quantities it joins."
        },
        {
         "k": "At $y = 2$ it gives eleven."
        }
       ],
       "ans": "$3y + 5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Half of $w$, decreased by $4$",
       "sol": [
        {
         "p": "Halve $w$, then subtract."
        },
        {
         "w": "$\\dfrac{w}{2} - 4$",
         "r": "Take half, then take four away.",
         "m": "A1",
         "rules": [
          [
           "Writing an expression",
           "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
           "decreased by"
          ]
         ],
         "y": "Each word names one operation on the quantities it joins."
        },
        {
         "k": "A value of $w = 10$ gives one."
        }
       ],
       "ans": "$\\dfrac{w}{2} - 4$"
      }
     ],
     "marks": 2
    },
    {
     "id": "d3-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Tickets online",
     "stem": "Tickets cost $9$ dollars each, plus one booking fee of $4$ dollars.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an expression for the cost of $n$ tickets.",
       "sol": [
        {
         "p": "Multiply the price by the number, then add the fee once."
        },
        {
         "w": "$9n + 4$",
         "r": "Nine for each ticket and the fee once.",
         "m": "A1"
        },
        {
         "w": "The $4$ is added only once",
         "r": "The fee does not depend on $n$.",
         "m": "R1",
         "rules": [
          [
           "Writing an expression",
           "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
           "a price per item plus a fee"
          ]
         ],
         "y": "Each word names one operation on the quantities it joins."
        },
        {
         "k": "Zero tickets would leave just the four dollar fee."
        }
       ],
       "ans": "$9n + 4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What do $6$ tickets cost?",
       "sol": [
        {
         "p": "Put six in place of $n$."
        },
        {
         "w": "$9 \\times 6 + 4$",
         "r": "Put the value in place of the letter.",
         "m": "M1"
        },
        {
         "w": "$58$ dollars",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Evaluating an expression",
           "replace each variable with its value, then follow the order of operations",
           "$n = 6$"
          ]
         ],
         "y": "The expression is a set of instructions, and the values say what to apply them to."
        },
        {
         "k": "Six tickets are fifty four dollars before the fee."
        }
       ],
       "ans": "$58$ dollars"
      }
     ],
     "marks": 4
    },
    {
     "id": "d3-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Stickers",
     "stem": "Lena has $s$ stickers. Omar has $8$ fewer than three times as many as Lena.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an expression for the number Omar has.",
       "sol": [
        {
         "p": "Triple Lena's number, then take away eight."
        },
        {
         "w": "$3s$",
         "r": "Three times Lena's number.",
         "m": "M1"
        },
        {
         "w": "$3s - 8$",
         "r": "Then take away eight.",
         "m": "A1",
         "rules": [
          [
           "Writing an expression",
           "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
           "fewer than"
          ]
         ],
         "y": "Each word names one operation on the quantities it joins."
        },
        {
         "k": "If Lena has ten, Omar has twenty two."
        }
       ],
       "ans": "$3s - 8$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write and use an expression for the total when Lena has $15$.",
       "sol": [
        {
         "p": "Add the two amounts, combine like terms, then substitute."
        },
        {
         "f": "[[geo auto 280 110 | part 0,0 2.4,0 2.4,1.2 0,1.2 | name 1.2,0.6 s | name -0.99,0.6 Lena | poly 0,-1.75 2.4,-1.75 2.4,-0.55 0,-0.55 | name 1.2,-1.15 s | poly 2.4,-1.75 4.8,-1.75 4.8,-0.55 2.4,-0.55 | name 3.6,-1.15 s | poly 4.8,-1.75 6.3,-1.75 6.3,-0.55 4.8,-0.55 | name 5.55,-1.15 s − 8 | name -0.99,-1.15 Omar | plain 6.3,-1.75 7.2,-1.75 7.2,-0.55 6.3,-0.55 | name 6.75,-1.15 8]]",
         "c": "Omar has three lots of $s$ with $8$ taken off. The total is all the shaded parts."
        },
        {
         "w": "$s + 3s - 8$",
         "r": "Add Lena and Omar.",
         "m": "M1"
        },
        {
         "w": "$4s - 8$",
         "r": "Combine the $s$ terms.",
         "m": "A1"
        },
        {
         "w": "$52$ stickers",
         "r": "Put fifteen in place of $s$.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$s + 3s = 4s$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "Lena has fifteen and Omar thirty seven, which makes fifty two."
        }
       ],
       "ans": "$52$"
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
   "title": "Properties of operations",
   "skills": "Commutative, associative and identity properties",
   "topic": "Algebraic expressions",
   "uses": [
    2
   ],
   "goal": "Some changes in order or grouping never change a result.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d3-p3-m1",
     "type": "mcq",
     "kind": "Order",
     "stem": "Which property does $9 + 14 = 14 + 9$ show?",
     "opts": [
      {
       "t": "Associative property of addition",
       "fb": "The grouping does not change here.",
       "ok": false,
       "y": "Mixed up order and grouping."
      },
      {
       "t": "Identity property of addition",
       "fb": "No zero is involved.",
       "ok": false,
       "y": "Chose identity."
      },
      {
       "t": "Commutative property of addition",
       "fb": "The order of the terms changed.",
       "ok": true
      },
      {
       "t": "Distributive property",
       "fb": "There are no brackets.",
       "ok": false,
       "y": "Chose distributive."
      }
     ],
     "sol": [
      {
       "p": "See whether the order or the grouping changed."
      },
      {
       "w": "The order of $9$ and $14$ swapped",
       "r": "Compare the two sides.",
       "rules": [
        [
         "Commutative property",
         "$a + b = b + a$ and $ab = ba$",
         "$a + b = b + a$"
        ]
       ],
       "y": "Changing the order of adding or multiplying leaves the total the same."
      },
      {
       "k": "Both sides come to twenty three."
      }
     ],
     "marks": 1
    },
    {
     "id": "d3-p3-m2",
     "type": "mcq",
     "kind": "Grouping",
     "stem": "Which property does $(2 \\cdot 7) \\cdot 5 = 2 \\cdot (7 \\cdot 5)$ show?",
     "opts": [
      {
       "t": "Distributive property",
       "fb": "No sum is multiplied.",
       "ok": false,
       "y": "Chose distributive."
      },
      {
       "t": "Identity property of multiplication",
       "fb": "No one is involved.",
       "ok": false,
       "y": "Chose identity."
      },
      {
       "t": "Associative property of multiplication",
       "fb": "Only the brackets moved.",
       "ok": true
      },
      {
       "t": "Commutative property of multiplication",
       "fb": "The order stayed the same.",
       "ok": false,
       "y": "Mixed up the two."
      }
     ],
     "sol": [
      {
       "p": "Look at which numbers are grouped."
      },
      {
       "w": "The brackets moved while the order stayed",
       "r": "Compare the grouping.",
       "rules": [
        [
         "Associative property",
         "$(a + b) + c = a + (b + c)$ and $(ab)c = a(bc)$",
         "$(ab)c = a(bc)$"
        ]
       ],
       "y": "Regrouping changes which pair is worked first but not the result."
      },
      {
       "k": "Both sides give seventy."
      }
     ],
     "marks": 1
    },
    {
     "id": "d3-p3-m3",
     "type": "mcq",
     "kind": "Identity",
     "stem": "Which equation shows an identity property?",
     "opts": [
      {
       "t": "$(m + 1) + 2 = m + (1 + 2)$",
       "fb": "That changes the grouping.",
       "ok": false,
       "y": "Picked associative."
      },
      {
       "t": "$m + 1 = 1 + m$",
       "fb": "That changes the order.",
       "ok": false,
       "y": "Picked commutative."
      },
      {
       "t": "$m + 0 = m$",
       "fb": "Adding zero leaves $m$ unchanged.",
       "ok": true
      },
      {
       "t": "$m \\times 0 = 0$",
       "fb": "That changes $m$ to zero.",
       "ok": false,
       "y": "Confused zero rules."
      }
     ],
     "sol": [
      {
       "p": "Find the one that returns the same value."
      },
      {
       "w": "$m + 0 = m$",
       "r": "Zero changes nothing.",
       "rules": [
        [
         "Identity property",
         "$a + 0 = a$ and $a \\times 1 = a$",
         "$a + 0 = a$"
        ]
       ],
       "y": "Adding nothing or taking one group changes nothing."
      },
      {
       "k": "Putting $m = 6$ gives six on both sides."
      }
     ],
     "marks": 1
    },
    {
     "id": "d3-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Name the property",
     "stem": "Name the property shown.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$6 \\times 1 = 6$",
       "sol": [
        {
         "p": "Notice the multiplication by one."
        },
        {
         "w": "Identity property of multiplication",
         "r": "One group of six is six.",
         "m": "R1",
         "rules": [
          [
           "Identity property",
           "$a + 0 = a$ and $a \\times 1 = a$",
           "$a \\times 1 = a$"
          ]
         ],
         "y": "Adding nothing or taking one group changes nothing."
        },
        {
         "k": "Any number times one stays itself."
        }
       ],
       "ans": "Identity property of multiplication"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$(4 + x) + 9 = 4 + (x + 9)$",
       "sol": [
        {
         "p": "Look at the brackets."
        },
        {
         "w": "Associative property of addition",
         "r": "Only the grouping moved.",
         "m": "R1",
         "rules": [
          [
           "Associative property",
           "$(a + b) + c = a + (b + c)$ and $(ab)c = a(bc)$",
           "$(a + b) + c = a + (b + c)$"
          ]
         ],
         "y": "Regrouping changes which pair is worked first but not the result."
        },
        {
         "k": "With $x = 2$ both sides are fifteen."
        }
       ],
       "ans": "Associative property of addition"
      }
     ],
     "marks": 2
    },
    {
     "id": "d3-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Mental math",
     "stem": "Use properties to make each calculation easier.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$25 \\times 17 \\times 4$",
       "sol": [
        {
         "p": "Pair the numbers that make a hundred."
        },
        {
         "w": "$(25 \\times 4) \\times 17$",
         "r": "Change the order and grouping.",
         "m": "M1"
        },
        {
         "w": "$1700$",
         "r": "Multiply by a hundred.",
         "m": "A1",
         "rules": [
          [
           "Commutative property",
           "$a + b = b + a$ and $ab = ba$",
           "swap $17$ and $4$"
          ]
         ],
         "y": "Changing the order of adding or multiplying leaves the total the same."
        },
        {
         "k": "A hundred lots of seventeen is seventeen hundred."
        }
       ],
       "ans": "$1700$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$38 + 57 + 62$",
       "sol": [
        {
         "p": "Join the pair that makes a hundred."
        },
        {
         "w": "$(38 + 62) + 57$",
         "r": "Reorder the terms.",
         "m": "M1"
        },
        {
         "w": "$157$",
         "r": "Add to a hundred.",
         "m": "A1",
         "rules": [
          [
           "Associative property",
           "$(a + b) + c = a + (b + c)$ and $(ab)c = a(bc)$",
           "group $38$ with $62$"
          ]
         ],
         "y": "Regrouping changes which pair is worked first but not the result."
        },
        {
         "k": "Adding left to right gives ninety five and then the same total."
        }
       ],
       "ans": "$157$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d3-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Simplify with reasons",
     "stem": "Work with the expression $4 \\cdot (x \\cdot 25)$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify it, using the commutative and associative properties.",
       "sol": [
        {
         "p": "Move the numbers next to each other."
        },
        {
         "w": "$4 \\cdot (25 \\cdot x)$",
         "r": "Swap inside the brackets (commutative).",
         "m": "M1"
        },
        {
         "w": "$(4 \\cdot 25) \\cdot x$",
         "r": "Move the brackets (associative).",
         "m": "M1"
        },
        {
         "w": "$100x$",
         "r": "Multiply the numbers.",
         "m": "A1",
         "rules": [
          [
           "Associative property",
           "$(a + b) + c = a + (b + c)$ and $(ab)c = a(bc)$",
           "$4 \\cdot (25x) = (4 \\cdot 25)x$"
          ]
         ],
         "y": "Regrouping changes which pair is worked first but not the result."
        },
        {
         "k": "At $x = 2$ both forms give two hundred."
        }
       ],
       "ans": "$100x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is division commutative? Give an example.",
       "sol": [
        {
         "p": "Try swapping the two numbers in a division."
        },
        {
         "w": "$12 \\div 4 = 3$ but $4 \\div 12 = \\dfrac13$",
         "r": "Compare both orders.",
         "m": "M1"
        },
        {
         "w": "No",
         "r": "The results differ.",
         "m": "R1",
         "rules": [
          [
           "Commutative property",
           "$a + b = b + a$ and $ab = ba$",
           "it holds for adding and multiplying only"
          ]
         ],
         "y": "Changing the order of adding or multiplying leaves the total the same."
        },
        {
         "k": "A third is not three."
        }
       ],
       "ans": "No"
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
   "title": "Distributing and combining",
   "skills": "Distributive property and like terms",
   "topic": "Algebraic expressions",
   "uses": [
    3
   ],
   "goal": "Multiply into brackets and collect matching terms.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d3-p4-m1",
     "type": "mcq",
     "kind": "Expand",
     "stem": "Which is equal to $6(x + 5)$?",
     "opts": [
      {
       "t": "$6x + 5$",
       "fb": "Every term inside is multiplied.",
       "ok": false,
       "y": "Missed the second term."
      },
      {
       "t": "$11x$",
       "fb": "There is no $x$ on the five.",
       "ok": false,
       "y": "Added the numbers."
      },
      {
       "t": "$6x + 30$",
       "fb": "Both terms are multiplied by six.",
       "ok": true
      },
      {
       "t": "$x + 30$",
       "fb": "The $x$ is multiplied too.",
       "ok": false,
       "y": "Missed the first term."
      }
     ],
     "sol": [
      {
       "p": "Multiply six by each term."
      },
      {
       "f": "[[area x 5 | 6 | 6x 30]]",
       "c": "Six rows, each $x + 5$ long. The two areas make the whole rectangle."
      },
      {
       "w": "$6 \\cdot x + 6 \\cdot 5 = 6x + 30$",
       "r": "Spread the six across.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$6(x + 5)$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $x = 1$ both forms give thirty six."
      }
     ],
     "marks": 1
    },
    {
     "id": "d3-p4-m2",
     "type": "mcq",
     "kind": "Like terms",
     "stem": "Simplify $8y + 3 - 2y + 4$.",
     "opts": [
      {
       "t": "$6y - 1$",
       "fb": "The plus four stays positive.",
       "ok": false,
       "y": "Used the wrong sign."
      },
      {
       "t": "$13y$",
       "fb": "A number cannot join a $y$ term.",
       "ok": false,
       "y": "Added everything."
      },
      {
       "t": "$10y + 7$",
       "fb": "The second $y$ term is taken away.",
       "ok": false,
       "y": "Ignored the minus."
      },
      {
       "t": "$6y + 7$",
       "fb": "Combine the $y$ terms and the numbers.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Collect the matching terms."
      },
      {
       "w": "$8y - 2y = 6y$ and $3 + 4 = 7$",
       "r": "Combine each group.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$8y - 2y$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "With $y = 1$, both versions equal thirteen."
      }
     ],
     "marks": 1
    },
    {
     "id": "d3-p4-m3",
     "type": "mcq",
     "kind": "Expand then combine",
     "stem": "Simplify $4(2a - 3) + a$.",
     "opts": [
      {
       "t": "$9a - 12$",
       "fb": "$8a - 12 + a$.",
       "ok": true
      },
      {
       "t": "$8a - 12$",
       "fb": "The extra $a$ must be added.",
       "ok": false,
       "y": "Dropped a term."
      },
      {
       "t": "$12a$",
       "fb": "A number and an $a$ term stay apart.",
       "ok": false,
       "y": "Combined unlike terms."
      },
      {
       "t": "$9a - 3$",
       "fb": "The four multiplies the three too.",
       "ok": false,
       "y": "Missed the second product."
      }
     ],
     "sol": [
      {
       "p": "Distribute first, then collect the $a$ terms."
      },
      {
       "w": "$8a - 12 + a = 9a - 12$",
       "r": "Multiply, then combine.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$4(2a - 3)$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $a = 2$ each form gives six."
      }
     ],
     "marks": 1
    },
    {
     "id": "d3-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Expand and combine",
     "stem": "Simplify each expression.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$9(m - 2)$",
       "sol": [
        {
         "p": "Multiply each term by nine."
        },
        {
         "w": "$9 \\cdot m - 9 \\cdot 2$",
         "r": "Spread the nine.",
         "m": "M1"
        },
        {
         "w": "$9m - 18$",
         "r": "Work out the product.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$9(m - 2)$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "At $m = 3$ both equal nine."
        }
       ],
       "ans": "$9m - 18$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$5k + 7k - 4k$",
       "sol": [
        {
         "p": "Add and subtract the coefficients."
        },
        {
         "w": "$(5 + 7 - 4)k$",
         "r": "Combine the numbers in front.",
         "m": "M1"
        },
        {
         "w": "$8k$",
         "r": "Work out the coefficient.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$5k + 7k - 4k$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "Five plus seven is twelve, less four is eight."
        }
       ],
       "ans": "$8k$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d3-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "An area model",
     "stem": "The rectangle is split into two parts.\n\n[[area n 7 | 4 |  ]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the total area without brackets.",
       "sol": [
        {
         "p": "Let $n$ be the first part of the top side, so the area is four times $n + 7$."
        },
        {
         "w": "$4(n + 7)$",
         "r": "Height times width.",
         "m": "M1"
        },
        {
         "w": "$4n + 28$",
         "r": "Multiply into the brackets.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$4(n + 7)$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "The two parts are four by $n$ and four by seven."
        }
       ],
       "ans": "$4n + 28$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the area when $n = 3$.",
       "sol": [
        {
         "p": "Substitute into the expression."
        },
        {
         "w": "$40$",
         "r": "$4 \\times 3 + 28 = 40$.",
         "m": "A1",
         "rules": [
          [
           "Evaluating an expression",
           "replace each variable with its value, then follow the order of operations",
           "$n = 3$"
          ]
         ],
         "y": "The expression is a set of instructions, and the values say what to apply them to."
        },
        {
         "k": "Four times ten is forty as well."
        }
       ],
       "ans": "$40$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d3-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A rectangle",
     "stem": "A rectangle is $5$ cm wide and $(2x + 3)$ cm long.\n\n[[geo auto | poly 0,0 9,0 9,4 0,4 | side 0,0 9,0 (2x + 3) cm | side 9,0 9,4 5 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write its perimeter in simplest form.",
       "sol": [
        {
         "p": "Add two lengths and two widths, then combine."
        },
        {
         "w": "$2(2x + 3) + 2 \\cdot 5$",
         "r": "Twice each side.",
         "m": "M1"
        },
        {
         "w": "$4x + 16$ cm",
         "r": "Expand and collect.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$6 + 10 = 16$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "At $x = 1$ the sides are five and five, so the perimeter is twenty."
        }
       ],
       "ans": "$4x + 16$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write its area without brackets.",
       "sol": [
        {
         "p": "Multiply width by length."
        },
        {
         "f": "[[area 2x 3 | 5 | 10x 15]]",
         "c": "Split the length into $2x$ and $3$. The two areas add to the total."
        },
        {
         "w": "$5(2x + 3)$",
         "r": "Area of a rectangle.",
         "m": "M1"
        },
        {
         "w": "$10x + 15$ cm²",
         "r": "Multiply into the brackets.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$5(2x + 3)$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "At $x = 1$ a five by five square has area twenty five."
        }
       ],
       "ans": "$10x + 15$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Factoring",
   "skills": "Factoring with the greatest common factor",
   "topic": "Algebraic expressions",
   "uses": [
    4
   ],
   "goal": "Pull out the largest number that divides every term.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d3-p5-m1",
     "type": "mcq",
     "kind": "Greatest factor",
     "stem": "Which is $12x + 18$ factored using the greatest common factor?",
     "opts": [
      {
       "t": "$3(4x + 6)$",
       "fb": "Six divides both as well.",
       "ok": false,
       "y": "Took only a three."
      },
      {
       "t": "$2(6x + 9)$",
       "fb": "A larger number also divides both.",
       "ok": false,
       "y": "Stopped too early."
      },
      {
       "t": "$6(2x + 3)$",
       "fb": "Six is the largest number dividing both.",
       "ok": true
      },
      {
       "t": "$6(2x + 18)$",
       "fb": "Divide the second term too.",
       "ok": false,
       "y": "Forgot to divide."
      }
     ],
     "sol": [
      {
       "p": "Find the greatest common factor of $12$ and $18$."
      },
      {
       "w": "$12x + 18 = 6 \\cdot 2x + 6 \\cdot 3 = 6(2x + 3)$",
       "r": "Write each term with six.",
       "rules": [
        [
         "Common factors",
         "the greatest common factor is the largest number that divides every one of the numbers",
         "$12$ and $18$ share $6$"
        ]
       ],
       "y": "Taking every prime the numbers share builds the largest shared divisor."
      },
      {
       "k": "Expanding six times the bracket restores the original."
      }
     ],
     "marks": 1
    },
    {
     "id": "d3-p5-m2",
     "type": "mcq",
     "kind": "Numbers",
     "stem": "Which is equal to $35 - 14$?",
     "opts": [
      {
       "t": "$7(5 - 2)$",
       "fb": "$7 \\times 3 = 21$.",
       "ok": true
      },
      {
       "t": "$2(35 - 7)$",
       "fb": "Two does not divide $35$.",
       "ok": false,
       "y": "Chose a factor of one number."
      },
      {
       "t": "$7(5 - 14)$",
       "fb": "Divide both numbers by seven.",
       "ok": false,
       "y": "Divided one number."
      },
      {
       "t": "$5(7 - 14)$",
       "fb": "Five does not divide $14$.",
       "ok": false,
       "y": "Chose a factor of one number."
      }
     ],
     "sol": [
      {
       "p": "Both numbers are multiples of seven."
      },
      {
       "w": "$35 = 7 \\cdot 5$ and $14 = 7 \\cdot 2$",
       "r": "Factor each.",
       "rules": [
        [
         "Common factors",
         "the greatest common factor is the largest number that divides every one of the numbers",
         "$35$ and $14$"
        ]
       ],
       "y": "Taking every prime the numbers share builds the largest shared divisor."
      },
      {
       "k": "Twenty one is seven threes."
      }
     ],
     "marks": 1
    },
    {
     "id": "d3-p5-m3",
     "type": "mcq",
     "kind": "Two variables",
     "stem": "Which is equal to $8a + 20b$?",
     "opts": [
      {
       "t": "$28ab$",
       "fb": "Unlike terms cannot join.",
       "ok": false,
       "y": "Added unlike terms."
      },
      {
       "t": "$4(2a + 5b)$",
       "fb": "Four divides $8$ and $20$.",
       "ok": true
      },
      {
       "t": "$8(a + 12b)$",
       "fb": "Eight does not divide $20$.",
       "ok": false,
       "y": "Used a factor of one term."
      },
      {
       "t": "$4(2a + 20b)$",
       "fb": "Divide both terms.",
       "ok": false,
       "y": "Divided only one term."
      }
     ],
     "sol": [
      {
       "p": "Factor the number parts."
      },
      {
       "w": "$4 \\cdot 2a + 4 \\cdot 5b$",
       "r": "Write each with four.",
       "rules": [
        [
         "Common factors",
         "the greatest common factor is the largest number that divides every one of the numbers",
         "$8$ and $20$"
        ]
       ],
       "y": "Taking every prime the numbers share builds the largest shared divisor."
      },
      {
       "k": "With $a = 1$ and $b = 1$ both give twenty eight."
      }
     ],
     "marks": 1
    },
    {
     "id": "d3-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Factor out",
     "stem": "Factor using the greatest common factor.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$15y + 25$",
       "sol": [
        {
         "p": "Five divides both numbers."
        },
        {
         "w": "$5 \\cdot 3y + 5 \\cdot 5$",
         "r": "Write each term as a multiple of five.",
         "m": "M1"
        },
        {
         "w": "$5(3y + 5)$",
         "r": "Take the five outside.",
         "m": "A1",
         "rules": [
          [
           "Common factors",
           "the greatest common factor is the largest number that divides every one of the numbers",
           "$15$ and $25$"
          ]
         ],
         "y": "Taking every prime the numbers share builds the largest shared divisor."
        },
        {
         "k": "At $y = 2$ both forms give fifty five."
        }
       ],
       "ans": "$5(3y + 5)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$16 + 40$",
       "sol": [
        {
         "p": "Eight divides both."
        },
        {
         "w": "$8 \\cdot 2 + 8 \\cdot 5$",
         "r": "Write each with eight.",
         "m": "M1"
        },
        {
         "w": "$8(2 + 5)$",
         "r": "Take the eight outside.",
         "m": "A1",
         "rules": [
          [
           "Common factors",
           "the greatest common factor is the largest number that divides every one of the numbers",
           "$16$ and $40$"
          ]
         ],
         "y": "Taking every prime the numbers share builds the largest shared divisor."
        },
        {
         "k": "Eight sevens equal fifty six, the original sum."
        }
       ],
       "ans": "$8(2 + 5)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d3-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A missing side",
     "stem": "A rectangle has area $21x + 35$ and width $7$.\n\n[[geo auto | poly 0,0 9,0 9,5 0,5 | side 0,0 9,0 ? | side 9,0 9,5 7]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an expression for its length.",
       "sol": [
        {
         "p": "Factor out the width."
        },
        {
         "f": "[[area ? ? | 7 | 21x 35]]",
         "c": "Split the rectangle so that each part has width $7$. Each length is its area divided by $7$."
        },
        {
         "w": "$21x + 35 = 7(3x + 5)$",
         "r": "Seven divides both terms.",
         "m": "M1"
        },
        {
         "w": "$3x + 5$",
         "r": "The other factor is the length.",
         "m": "A1",
         "rules": [
          [
           "Common factors",
           "the greatest common factor is the largest number that divides every one of the numbers",
           "$21$ and $35$"
          ]
         ],
         "y": "Taking every prime the numbers share builds the largest shared divisor."
        },
        {
         "k": "Seven times that length rebuilds the area."
        }
       ],
       "ans": "$3x + 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the length and area when $x = 4$.",
       "sol": [
        {
         "p": "Substitute four into both."
        },
        {
         "w": "Length $3 \\times 4 + 5 = 17$",
         "r": "Find the length.",
         "m": "M1"
        },
        {
         "w": "Area $7 \\times 17 = 119$",
         "r": "Multiply by the width.",
         "m": "A1",
         "rules": [
          [
           "Evaluating an expression",
           "replace each variable with its value, then follow the order of operations",
           "$x = 4$"
          ]
         ],
         "y": "The expression is a set of instructions, and the values say what to apply them to."
        },
        {
         "k": "Putting four into the area expression gives the same."
        }
       ],
       "ans": "length $17$, area $119$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d3-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Three terms",
     "stem": "Work with $36p + 24q + 12$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Factor it completely.",
       "sol": [
        {
         "p": "Find the greatest number dividing all three."
        },
        {
         "w": "$12 \\cdot 3p + 12 \\cdot 2q + 12 \\cdot 1$",
         "r": "Twelve divides every term.",
         "m": "M1"
        },
        {
         "w": "$12(3p + 2q + 1)$",
         "r": "Take the twelve outside.",
         "m": "A1",
         "rules": [
          [
           "Common factors",
           "the greatest common factor is the largest number that divides every one of the numbers",
           "$36$, $24$ and $12$"
          ]
         ],
         "y": "Taking every prime the numbers share builds the largest shared divisor."
        },
        {
         "k": "Expanding returns all three original terms."
        }
       ],
       "ans": "$12(3p + 2q + 1)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Check your answer using $p = 1$ and $q = 2$.",
       "sol": [
        {
         "p": "Evaluate both forms."
        },
        {
         "w": "$36 + 48 + 12 = 96$",
         "r": "The original form.",
         "m": "M1"
        },
        {
         "w": "$12 \\times 8 = 96$",
         "r": "The factored form matches.",
         "m": "A1",
         "rules": [
          [
           "Evaluating an expression",
           "replace each variable with its value, then follow the order of operations",
           "$p = 1$, $q = 2$"
          ]
         ],
         "y": "The expression is a set of instructions, and the values say what to apply them to."
        },
        {
         "k": "Eight twelves equal ninety six."
        }
       ],
       "ans": "Both equal $96$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "d3-a-s-m1",
   "type": "mcq",
   "kind": "Value",
   "stem": "What is $5t - 9$ when $t = 7$?",
   "opts": [
    {
     "t": "$3$",
     "fb": "$5t$ means five times $t$.",
     "ok": false,
     "y": "Added five and seven."
    },
    {
     "t": "$26$",
     "fb": "$35 - 9$.",
     "ok": true
    },
    {
     "t": "$44$",
     "fb": "The sign is minus.",
     "ok": false,
     "y": "Added the nine."
    },
    {
     "t": "$48$",
     "fb": "Multiply before taking nine.",
     "ok": false,
     "y": "Joined the digits."
    }
   ],
   "sol": [
    {
     "p": "Put seven in place of $t$."
    },
    {
     "w": "$5 \\times 7 - 9 = 26$",
     "r": "Multiply, then subtract.",
     "rules": [
      [
       "Evaluating an expression",
       "replace each variable with its value, then follow the order of operations",
       "$t = 7$"
      ]
     ],
     "y": "The expression is a set of instructions, and the values say what to apply them to."
    },
    {
     "k": "Thirty five take away nine leaves twenty six."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d3-a-s-m2",
   "type": "mcq",
   "kind": "Phrase",
   "stem": "Which expression means $12$ divided by the sum of $n$ and $3$?",
   "opts": [
    {
     "t": "$\\dfrac{n + 3}{12}$",
     "fb": "Twelve is the number being divided.",
     "ok": false,
     "y": "Reversed the order."
    },
    {
     "t": "$\\dfrac{12}{n + 3}$",
     "fb": "The whole sum is the divisor.",
     "ok": true
    },
    {
     "t": "$12n + 3$",
     "fb": "This is a quotient.",
     "ok": false,
     "y": "Multiplied."
    },
    {
     "t": "$\\dfrac{12}{n} + 3$",
     "fb": "The sum must be worked first.",
     "ok": false,
     "y": "Divided before adding."
    }
   ],
   "sol": [
    {
     "p": "Put the sum under the fraction bar."
    },
    {
     "w": "$\\dfrac{12}{n + 3}$",
     "r": "The bar groups the sum.",
     "rules": [
      [
       "Writing an expression",
       "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
       "divided by a sum"
      ]
     ],
     "y": "Each word names one operation on the quantities it joins."
    },
    {
     "k": "At $n = 1$ it is three."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d3-a-s-m3",
   "type": "mcq",
   "kind": "Which property",
   "stem": "Which property does $7 \\times (2 + 3) = (2 + 3) \\times 7$ show?",
   "opts": [
    {
     "t": "Distributive property",
     "fb": "No multiplying into brackets happened.",
     "ok": false,
     "y": "Saw brackets and guessed."
    },
    {
     "t": "Commutative property of multiplication",
     "fb": "The two factors swapped.",
     "ok": true
    },
    {
     "t": "Associative property of multiplication",
     "fb": "There are only two factors.",
     "ok": false,
     "y": "Chose grouping."
    },
    {
     "t": "Identity property of multiplication",
     "fb": "No one is involved.",
     "ok": false,
     "y": "Chose identity."
    }
   ],
   "sol": [
    {
     "p": "Compare the two sides."
    },
    {
     "w": "The factors changed places",
     "r": "Read the order.",
     "rules": [
      [
       "Commutative property",
       "$a + b = b + a$ and $ab = ba$",
       "$ab = ba$"
      ]
     ],
     "y": "Changing the order of adding or multiplying leaves the total the same."
    },
    {
     "k": "Both sides give thirty five."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d3-a-s-m4",
   "type": "mcq",
   "kind": "Simplify",
   "stem": "Simplify $3(2b + 4) - b$.",
   "opts": [
    {
     "t": "$5b + 12$",
     "fb": "$6b + 12 - b$.",
     "ok": true
    },
    {
     "t": "$6b + 11$",
     "fb": "The minus goes with $b$.",
     "ok": false,
     "y": "Took the one from the number."
    },
    {
     "t": "$7b + 12$",
     "fb": "The last term is subtracted.",
     "ok": false,
     "y": "Added it."
    },
    {
     "t": "$5b + 4$",
     "fb": "The three multiplies the four.",
     "ok": false,
     "y": "Missed a product."
    }
   ],
   "sol": [
    {
     "p": "Distribute, then collect."
    },
    {
     "w": "$6b + 12 - b = 5b + 12$",
     "r": "Multiply and combine.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$3(2b + 4)$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "k": "With $b = 1$ both give seventeen."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d3-a-s-m5",
   "type": "mcq",
   "kind": "Factor",
   "stem": "Factor $24x - 30$.",
   "opts": [
    {
     "t": "$2(12x - 15)$",
     "fb": "Three also divides what is left.",
     "ok": false,
     "y": "Took only two."
    },
    {
     "t": "$3(8x - 10)$",
     "fb": "A larger factor exists.",
     "ok": false,
     "y": "Stopped early."
    },
    {
     "t": "$6(4x - 30)$",
     "fb": "Divide the second term.",
     "ok": false,
     "y": "Divided only the first."
    },
    {
     "t": "$6(4x - 5)$",
     "fb": "Six is the greatest common factor.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the greatest common factor of $24$ and $30$."
    },
    {
     "w": "$6 \\cdot 4x - 6 \\cdot 5$",
     "r": "Write each with six.",
     "rules": [
      [
       "Common factors",
       "the greatest common factor is the largest number that divides every one of the numbers",
       "$24$ and $30$"
      ]
     ],
     "y": "Taking every prime the numbers share builds the largest shared divisor."
    },
    {
     "k": "At $x = 2$ both equal eighteen."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d3-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Boat rental",
   "stem": "Renting a boat costs $15 + 8h$ dollars, where $h$ is the number of hours.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What does $3$ hours cost?",
     "sol": [
      {
       "p": "Substitute three for $h$."
      },
      {
       "w": "$15 + 8 \\times 3$",
       "r": "Put in the hours.",
       "m": "M1"
      },
      {
       "w": "$39$ dollars",
       "r": "Multiply, then add.",
       "m": "A1",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$h = 3$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "k": "Three hours add twenty four dollars to the start."
      }
     ],
     "ans": "$39$ dollars"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What does the $8$ stand for?",
     "sol": [
      {
       "p": "Look at what it multiplies."
      },
      {
       "w": "The cost for each hour",
       "r": "It is multiplied by the hours.",
       "m": "R1",
       "rules": [
        [
         "Parts of an expression",
         "terms are joined by $+$ and $-$; a coefficient multiplies a variable; a constant has no variable",
         "the coefficient of $h$"
        ]
       ],
       "y": "Naming the parts shows which values can change and which stay fixed."
      },
      {
       "k": "Each extra hour raises the total by eight."
      }
     ],
     "ans": "Price per hour"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d3-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A gym",
   "stem": "A gym charges a $20$ dollar joining fee and $12$ dollars each month.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an expression for the cost of $m$ months.",
     "sol": [
      {
       "p": "Charge the fee once and the month price each month."
      },
      {
       "w": "$20 + 12m$",
       "r": "Fee plus months.",
       "m": "A1"
      },
      {
       "w": "The $12$ multiplies $m$",
       "r": "Only the monthly price repeats.",
       "m": "R1",
       "rules": [
        [
         "Writing an expression",
         "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
         "fee plus a rate"
        ]
       ],
       "y": "Each word names one operation on the quantities it joins."
      },
      {
       "k": "No months leaves only the joining fee."
      }
     ],
     "ans": "$20 + 12m$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What is the cost for $9$ months?",
     "sol": [
      {
       "p": "Put nine in place of $m$."
      },
      {
       "w": "$20 + 12 \\times 9$",
       "r": "Put the value in place of the letter.",
       "m": "M1"
      },
      {
       "w": "$128$ dollars",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$m = 9$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "k": "Nine months cost a hundred and eight before the fee."
      }
     ],
     "ans": "$128$ dollars"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d3-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Mental product",
   "stem": "Calculate $50 \\times 37 \\times 2$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the value using an easier order.",
     "sol": [
      {
       "p": "Multiply the fifty and two first."
      },
      {
       "w": "$(50 \\times 2) \\times 37$",
       "r": "Reorder and regroup.",
       "m": "M1"
      },
      {
       "w": "$3700$",
       "r": "Multiply by a hundred.",
       "m": "A1",
       "rules": [
        [
         "Commutative property",
         "$a + b = b + a$ and $ab = ba$",
         "swap $37$ and $2$"
        ]
       ],
       "y": "Changing the order of adding or multiplying leaves the total the same."
      },
      {
       "k": "Thirty seven hundreds are three thousand seven hundred."
      }
     ],
     "ans": "$3700$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Name a property you used.",
     "sol": [
      {
       "p": "Say what changed."
      },
      {
       "w": "Commutative or associative property",
       "r": "The order or grouping changed.",
       "m": "R1",
       "rules": [
        [
         "Associative property",
         "$(a + b) + c = a + (b + c)$ and $(ab)c = a(bc)$",
         "grouping the fifty and two"
        ]
       ],
       "y": "Regrouping changes which pair is worked first but not the result."
      },
      {
       "k": "Multiplying in the original order gives the same product."
      }
     ],
     "ans": "Commutative (or associative) property"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d3-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Simplify and test",
   "stem": "Consider $7c + 2(c + 5) - 3$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Simplify it.",
     "sol": [
      {
       "p": "Expand the bracket, then collect like terms."
      },
      {
       "w": "$7c + 2c + 10 - 3$",
       "r": "Multiply by two.",
       "m": "M1"
      },
      {
       "w": "$9c + 7$",
       "r": "Collect the $c$ terms and the numbers.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2(c + 5)$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $c = 1$ the original and the answer both give sixteen."
      }
     ],
     "ans": "$9c + 7$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find its value when $c = 4$.",
     "sol": [
      {
       "p": "Use the simpler form."
      },
      {
       "w": "$43$",
       "r": "$9 \\times 4 + 7 = 43$.",
       "m": "A1",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$c = 4$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "k": "The long form, $28 + 18 - 3$, agrees."
      }
     ],
     "ans": "$43$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d3-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Factor",
   "stem": "Factor the expression completely.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$18n + 45$",
     "sol": [
      {
       "p": "Nine divides both numbers."
      },
      {
       "w": "$9 \\cdot 2n + 9 \\cdot 5$",
       "r": "Write each with nine.",
       "m": "M1"
      },
      {
       "w": "$9(2n + 5)$",
       "r": "Take the nine outside.",
       "m": "A1",
       "rules": [
        [
         "Common factors",
         "the greatest common factor is the largest number that divides every one of the numbers",
         "$18$ and $45$"
        ]
       ],
       "y": "Taking every prime the numbers share builds the largest shared divisor."
      },
      {
       "k": "At $n = 1$ each side is sixty three."
      }
     ],
     "ans": "$9(2n + 5)$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Why is $3(6n + 15)$ not complete?",
     "sol": [
      {
       "p": "Look for a common factor inside."
      },
      {
       "w": "$6n$ and $15$ still share $3$",
       "r": "A factor remains inside.",
       "m": "R1",
       "rules": [
        [
         "Common factors",
         "the greatest common factor is the largest number that divides every one of the numbers",
         "all common factors come out"
        ]
       ],
       "y": "Taking every prime the numbers share builds the largest shared divisor."
      },
      {
       "k": "Taking another three out gives nine again."
      }
     ],
     "ans": "A $3$ is still inside"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d3-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Muffins",
   "stem": "A baker makes $b$ trays of $12$ muffins and eats $3$ of them.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an expression for the muffins left.",
     "sol": [
      {
       "p": "Count all muffins, then take away three."
      },
      {
       "w": "$12b - 3$",
       "r": "Twelve per tray, less three.",
       "m": "A1"
      },
      {
       "w": "Three are removed once",
       "r": "The baker eats three in all.",
       "m": "R1",
       "rules": [
        [
         "Writing an expression",
         "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
         "product less a number"
        ]
       ],
       "y": "Each word names one operation on the quantities it joins."
      },
      {
       "k": "One tray would leave nine."
      }
     ],
     "ans": "$12b - 3$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How many are left from $5$ trays, and how many more if one more tray is made?",
     "sol": [
      {
       "p": "Substitute five and six."
      },
      {
       "w": "$12 \\times 5 - 3 = 57$",
       "r": "Five trays.",
       "m": "M1"
      },
      {
       "w": "$12 \\times 6 - 3 = 69$",
       "r": "Six trays.",
       "m": "M1"
      },
      {
       "w": "$12$ more",
       "r": "Subtract the two totals.",
       "m": "A1",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$b = 5$ and $b = 6$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "k": "Each extra tray adds exactly its twelve muffins."
      }
     ],
     "ans": "$57$, and $12$ more"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    2
   ],
   "calc": false
  },
  {
   "id": "d3-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Marbles",
   "stem": "Sam has $4$ bags. Each holds $x$ red marbles and $6$ blue marbles.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the total number with brackets and without.",
     "sol": [
      {
       "p": "Multiply the contents of one bag by four."
      },
      {
       "f": "[[geo auto 320 90 | poly 0,0 2.7,0 2.7,1.2 0,1.2 | name 1.35,0.6 x + 6 | poly 3,0 5.7,0 5.7,1.2 3,1.2 | name 4.35,0.6 x + 6 | poly 6,0 8.7,0 8.7,1.2 6,1.2 | name 7.35,0.6 x + 6 | poly 9,0 11.7,0 11.7,1.2 9,1.2 | name 10.35,0.6 x + 6]]",
       "c": "Four equal bags, each with $x + 6$ marbles."
      },
      {
       "w": "$4(x + 6)$",
       "r": "Four equal bags.",
       "m": "A1"
      },
      {
       "w": "$4x + 24$",
       "r": "Multiply into the brackets.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$4(x + 6)$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $x = 1$ each bag holds seven, so both give twenty eight."
      }
     ],
     "ans": "$4(x + 6) = 4x + 24$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "If there are $9$ red marbles per bag, how many marbles are there?",
     "sol": [
      {
       "p": "Substitute nine."
      },
      {
       "w": "$4 \\times (9 + 6)$",
       "r": "Count one bag and multiply.",
       "m": "M1"
      },
      {
       "w": "$60$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$x = 9$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "k": "Thirty six red and twenty four blue make sixty."
      }
     ],
     "ans": "$60$"
    }
   ],
   "marks": 4,
   "pages": [
    4,
    5
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "d3-b-s-m1",
   "type": "mcq",
   "kind": "Constant",
   "stem": "Which is the constant in $9 + 5r - s$?",
   "opts": [
    {
     "t": "$r$",
     "fb": "A letter can change.",
     "ok": false,
     "y": "Chose a variable."
    },
    {
     "t": "$9$",
     "fb": "It has no variable.",
     "ok": true
    },
    {
     "t": "$5$",
     "fb": "It multiplies $r$.",
     "ok": false,
     "y": "Chose a coefficient."
    },
    {
     "t": "$1$",
     "fb": "The coefficient of $s$ is not a constant.",
     "ok": false,
     "y": "Chose the hidden one."
    }
   ],
   "sol": [
    {
     "p": "Find the term with no letter."
    },
    {
     "w": "The term $9$ stands alone",
     "r": "Look for no variable.",
     "rules": [
      [
       "Parts of an expression",
       "terms are joined by $+$ and $-$; a coefficient multiplies a variable; a constant has no variable",
       "$9$, $5r$ and $s$"
      ]
     ],
     "y": "Naming the parts shows which values can change and which stay fixed."
    },
    {
     "k": "Changing $r$ or $s$ never changes it."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d3-b-s-m2",
   "type": "mcq",
   "kind": "Phrase for symbols",
   "stem": "Which phrase matches $4x - 1$?",
   "opts": [
    {
     "t": "The sum of $4x$ and $1$",
     "fb": "That adds.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "Four times one less than $x$",
     "fb": "That would be $4(x - 1)$.",
     "ok": false,
     "y": "Put the minus inside."
    },
    {
     "t": "One less than the product of $4$ and $x$",
     "fb": "Multiply, then take away one.",
     "ok": true
    },
    {
     "t": "One minus the product of $4$ and $x$",
     "fb": "That reverses the order.",
     "ok": false,
     "y": "Reversed it."
    }
   ],
   "sol": [
    {
     "p": "Work out what is done to $x$ first."
    },
    {
     "w": "Multiply by $4$, then subtract $1$",
     "r": "Follow the order.",
     "rules": [
      [
       "Writing an expression",
       "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
       "less than a product"
      ]
     ],
     "y": "Each word names one operation on the quantities it joins."
    },
    {
     "k": "When $x = 3$ the expression and phrase give eleven."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d3-b-s-m3",
   "type": "mcq",
   "kind": "Grouping",
   "stem": "Which equation shows the associative property?",
   "opts": [
    {
     "t": "$5 + 0 = 5$",
     "fb": "Zero was added.",
     "ok": false,
     "y": "Chose identity."
    },
    {
     "t": "$5 + a = a + 5$",
     "fb": "The order changed.",
     "ok": false,
     "y": "Chose commutative."
    },
    {
     "t": "$5(a + b) = 5a + 5b$",
     "fb": "A sum was multiplied.",
     "ok": false,
     "y": "Chose distributive."
    },
    {
     "t": "$(5 + a) + b = 5 + (a + b)$",
     "fb": "Only the grouping changed.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the one where only brackets move."
    },
    {
     "w": "Brackets move and the terms keep their order",
     "r": "Compare.",
     "rules": [
      [
       "Associative property",
       "$(a + b) + c = a + (b + c)$ and $(ab)c = a(bc)$",
       "$(a + b) + c = a + (b + c)$"
      ]
     ],
     "y": "Regrouping changes which pair is worked first but not the result."
    },
    {
     "k": "With $a = 2$ and $b = 3$ both sides are ten."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d3-b-s-m4",
   "type": "mcq",
   "kind": "Collect",
   "stem": "Simplify $10d - 4d + d$.",
   "opts": [
    {
     "t": "$7d^3$",
     "fb": "Adding terms keeps the power.",
     "ok": false,
     "y": "Multiplied the letters."
    },
    {
     "t": "$7d$",
     "fb": "$10 - 4 + 1 = 7$.",
     "ok": true
    },
    {
     "t": "$6d$",
     "fb": "The lone $d$ is one $d$.",
     "ok": false,
     "y": "Treated it as zero."
    },
    {
     "t": "$5d$",
     "fb": "The last term is added.",
     "ok": false,
     "y": "Subtracted it."
    }
   ],
   "sol": [
    {
     "p": "Add the coefficients, remembering that $d$ is $1d$."
    },
    {
     "w": "$(10 - 4 + 1)d = 7d$",
     "r": "Add the coefficients of $d$.",
     "rules": [
      [
       "Like terms",
       "$px^n + qx^n = (p + q)x^n$",
       "$10d - 4d + d$"
      ]
     ],
     "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
    },
    {
     "k": "At $d = 2$ the terms are twenty, minus eight, plus two."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d3-b-s-m5",
   "type": "mcq",
   "kind": "Expand",
   "stem": "Which is equal to $6(3g + 2)$?",
   "opts": [
    {
     "t": "$18g + 2$",
     "fb": "Multiply the two as well.",
     "ok": false,
     "y": "Missed a product."
    },
    {
     "t": "$9g + 8$",
     "fb": "The six multiplies.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$18g + 12$",
     "fb": "Six times each term.",
     "ok": true
    },
    {
     "t": "$30g$",
     "fb": "Unlike terms stay apart.",
     "ok": false,
     "y": "Combined them."
    }
   ],
   "sol": [
    {
     "p": "Multiply each term by six."
    },
    {
     "f": "[[area 3g 2 | 6 | 18g 12]]",
     "c": "The number outside multiplies both parts."
    },
    {
     "w": "$18g + 12$",
     "r": "Spread the six.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$6(3g + 2)$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "k": "At $g = 1$ both equal thirty."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d3-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Two values",
   "stem": "Let $x = 6$ and $y = 3$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $x^2 + 4y$.",
     "sol": [
      {
       "p": "Square first, then multiply and add."
      },
      {
       "w": "$36 + 12$",
       "r": "Put the value in place of the letter.",
       "m": "M1"
      },
      {
       "w": "$48$",
       "r": "Add.",
       "m": "A1",
       "rules": [
        [
         "Meaning of an exponent",
         "$a^n$ is $n$ copies of $a$ multiplied together",
         "$6^2$"
        ]
       ],
       "y": "The small number counts how many times the base is a factor."
      },
      {
       "k": "Thirty six and twelve make forty eight."
      }
     ],
     "ans": "$48$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find $\\dfrac{x - y}{3}$.",
     "sol": [
      {
       "p": "Work the top first."
      },
      {
       "w": "$1$",
       "r": "$(6 - 3) \\div 3 = 1$.",
       "m": "A1",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "the fraction bar groups"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "k": "Three divided by three is one."
      }
     ],
     "ans": "$1$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d3-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Read and use",
   "stem": "An expression is $2(n - 5)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write it in words.",
     "sol": [
      {
       "p": "Describe the bracket first."
      },
      {
       "w": "The difference of $n$ and $5$",
       "r": "The bracket is worked first.",
       "m": "M1"
      },
      {
       "w": "Twice that difference",
       "r": "The two outside doubles it.",
       "m": "A1",
       "rules": [
        [
         "Writing an expression",
         "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
         "a product of a difference"
        ]
       ],
       "y": "Each word names one operation on the quantities it joins."
      },
      {
       "k": "Doubling what is left after removing five matches the symbols."
      }
     ],
     "ans": "Twice the difference of $n$ and $5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its value when $n = 11$.",
     "sol": [
      {
       "p": "Substitute eleven."
      },
      {
       "w": "$2 \\times (11 - 5)$",
       "r": "Put in the value.",
       "m": "M1"
      },
      {
       "w": "$12$",
       "r": "Work the bracket first.",
       "m": "A1",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$n = 11$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "k": "Six doubled is twelve."
      }
     ],
     "ans": "$12$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d3-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Two special rules",
   "stem": "Complete and name the property.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$8 \\times 1 = \\square$ and $0 + h = \\square$",
     "sol": [
      {
       "p": "Multiplying by one and adding zero change nothing."
      },
      {
       "w": "$8$",
       "r": "Multiplying by one.",
       "m": "A1"
      },
      {
       "w": "$h$",
       "r": "Adding zero.",
       "m": "A1",
       "rules": [
        [
         "Identity property",
         "$a + 0 = a$ and $a \\times 1 = a$",
         "$a \\times 1 = a$"
        ]
       ],
       "y": "Adding nothing or taking one group changes nothing."
      },
      {
       "k": "Both answers are the number we started with."
      }
     ],
     "ans": "$8$ and $h$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What is this property called?",
     "sol": [
      {
       "p": "Name the idea of leaving a value unchanged."
      },
      {
       "w": "Identity property",
       "r": "The value stays the same.",
       "m": "R1",
       "rules": [
        [
         "Identity property",
         "$a + 0 = a$ and $a \\times 1 = a$",
         "for both operations"
        ]
       ],
       "y": "Adding nothing or taking one group changes nothing."
      },
      {
       "k": "One is for adding and one for multiplying."
      }
     ],
     "ans": "Identity property"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d3-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A long rectangle",
   "stem": "A rectangle is $3$ m wide and $(x + 4)$ m long.\n\n[[area x 4 | 3 |  ]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write its area without brackets.",
     "sol": [
      {
       "p": "Multiply the width by the length."
      },
      {
       "w": "$3(x + 4)$",
       "r": "Width times length.",
       "m": "M1"
      },
      {
       "w": "$3x + 12$ m²",
       "r": "Multiply into the brackets.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$3(x + 4)$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "The two parts are three by $x$ and three by four."
      }
     ],
     "ans": "$3x + 12$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the area when $x = 5$.",
     "sol": [
      {
       "p": "Substitute five."
      },
      {
       "w": "$27$ m²",
       "r": "$3 \\times 5 + 12 = 27$.",
       "m": "A1",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$x = 5$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "k": "A three by nine rectangle has that area."
      }
     ],
     "ans": "$27$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d3-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Pens and pencils",
   "stem": "A teacher has $42$ pens and $56$ pencils.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $42 + 56$ as the greatest common factor times a sum.",
     "sol": [
      {
       "p": "Find the largest number dividing both."
      },
      {
       "w": "$14 \\cdot 3 + 14 \\cdot 4$",
       "r": "Fourteen divides both.",
       "m": "M1"
      },
      {
       "w": "$14(3 + 4)$",
       "r": "Take the fourteen outside.",
       "m": "A1",
       "rules": [
        [
         "Common factors",
         "the greatest common factor is the largest number that divides every one of the numbers",
         "$42$ and $56$"
        ]
       ],
       "y": "Taking every prime the numbers share builds the largest shared divisor."
      },
      {
       "k": "Fourteen sevens equal the ninety eight items."
      }
     ],
     "ans": "$14(3 + 4)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What does this mean for making identical sets?",
     "sol": [
      {
       "p": "Read each number in the factored form."
      },
      {
       "w": "$14$ sets",
       "r": "The factor counts the sets.",
       "m": "A1"
      },
      {
       "w": "Each has $3$ pens and $4$ pencils",
       "r": "The terms describe one set.",
       "m": "A1"
      },
      {
       "k": "Fourteen sets use forty two pens and fifty six pencils."
      }
     ],
     "ans": "$14$ sets of $3$ pens and $4$ pencils"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d3-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Cinema",
   "stem": "Adult tickets cost $11$ dollars and child tickets cost $7$ dollars.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an expression for $a$ adults and $c$ children.",
     "sol": [
      {
       "p": "Price each group and add."
      },
      {
       "w": "$11a$ for adults and $7c$ for children",
       "r": "One term for each kind of ticket.",
       "m": "M1"
      },
      {
       "w": "$11a + 7c$",
       "r": "Add the two groups.",
       "m": "A1",
       "rules": [
        [
         "Writing an expression",
         "sum $+$, difference $-$, product $\\times$, quotient $\\div$; \\\"less than\\\" reverses the order",
         "two products added"
        ]
       ],
       "y": "Each word names one operation on the quantities it joins."
      },
      {
       "k": "No children leaves only the adult cost."
      }
     ],
     "ans": "$11a + 7c$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the cost for $2$ adults and $3$ children.",
     "sol": [
      {
       "p": "Substitute both values."
      },
      {
       "w": "$11 \\times 2 + 7 \\times 3$",
       "r": "Put the numbers in.",
       "m": "M1"
      },
      {
       "w": "$43$ dollars",
       "r": "Multiply, then add.",
       "m": "A1",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$a = 2$, $c = 3$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "k": "Twenty two and twenty one add to forty three."
      }
     ],
     "ans": "$43$ dollars"
    }
   ],
   "marks": 4,
   "pages": [
    1,
    2
   ],
   "calc": false
  },
  {
   "id": "d3-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A triangle",
   "stem": "A triangle has sides $4k$, $6k + 3$ and $9$.\n\n[[geo auto | poly 0,0 10,0 4,6 | side 0,0 10,0 6k + 3 | side 4,6 0,0 4k | side 10,0 4,6 9]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write its perimeter in simplest form, then factor it.",
     "sol": [
      {
       "p": "Add the sides, collect terms and factor."
      },
      {
       "w": "$4k + 6k + 3 + 9$",
       "r": "Add all the sides.",
       "m": "M1"
      },
      {
       "w": "$10k + 12$",
       "r": "Collect like terms.",
       "m": "A1"
      },
      {
       "w": "$2(5k + 6)$",
       "r": "Two divides both terms.",
       "m": "A1",
       "rules": [
        [
         "Common factors",
         "the greatest common factor is the largest number that divides every one of the numbers",
         "$10$ and $12$"
        ]
       ],
       "y": "Taking every prime the numbers share builds the largest shared divisor."
      },
      {
       "k": "At $k = 1$ the sides give twenty two."
      }
     ],
     "ans": "$10k + 12 = 2(5k + 6)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the perimeter when $k = 2$.",
     "sol": [
      {
       "p": "Substitute two."
      },
      {
       "w": "$10 \\times 2 + 12$",
       "r": "Put in the value.",
       "m": "M1"
      },
      {
       "w": "$32$",
       "r": "Add.",
       "m": "A1",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$k = 2$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "k": "The sides are eight, fifteen and nine."
      }
     ],
     "ans": "$32$"
    }
   ],
   "marks": 5,
   "pages": [
    4,
    5
   ],
   "calc": false
  }
 ]
};
