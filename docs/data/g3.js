window.UNITS=window.UNITS||{};
window.UNITS.g3={
 "id": "g3",
 "no": 3,
 "title": "Expressions and Equations",
 "pages": [
  {
   "n": 1,
   "title": "Algebraic expressions",
   "skills": "Algebraic expressions",
   "topic": "Expressions",
   "uses": [],
   "goal": "Name the parts of an expression, combine like terms and evaluate.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g3-p1-m1",
     "type": "mcq",
     "kind": "Parts",
     "stem": "How many terms does $5x - 3y + 8 - x$ have?",
     "opts": [
      {
       "t": "$2$",
       "fb": "Numbers on their own are terms too.",
       "ok": false,
       "y": "Counted only the letters."
      },
      {
       "t": "$3$",
       "fb": "$5x$ and $-x$ are two terms until they are combined.",
       "ok": false,
       "y": "Combined the like terms before counting."
      },
      {
       "t": "$4$",
       "fb": "The terms are $5x$, $-3y$, $8$ and $-x$.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "The signs belong to the terms.",
       "ok": false,
       "y": "Counted an operation sign as a term."
      }
     ],
     "sol": [
      {
       "p": "Terms are the parts joined by addition and subtraction, each with its own sign."
      },
      {
       "w": "$5x + (-3y) + 8 + (-x)$",
       "r": "Rewrite every subtraction as adding a negative.",
       "rules": [
        [
         "Subtracting a number",
         "$a - b = a + (-b)$",
         "$a - b = a + (-b)$"
        ]
       ],
       "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
      },
      {
       "k": "Four plus signs separate exactly these pieces once the first is counted."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p1-m2",
     "type": "mcq",
     "kind": "Simplify",
     "stem": "Which is equal to $7a - 2 - 3a + 9$?",
     "opts": [
      {
       "t": "$10a + 7$",
       "fb": "The $3a$ is subtracted.",
       "ok": false,
       "y": "Added the $a$ terms instead of subtracting."
      },
      {
       "t": "$4a + 7$",
       "fb": "$7a - 3a = 4a$ and $-2 + 9 = 7$.",
       "ok": true
      },
      {
       "t": "$4a - 11$",
       "fb": "The $9$ is added.",
       "ok": false,
       "y": "Treated $+9$ as if it were subtracted."
      },
      {
       "t": "$11a$",
       "fb": "Numbers and $a$ terms cannot be combined.",
       "ok": false,
       "y": "Added every number as one term."
      }
     ],
     "sol": [
      {
       "p": "Sort the terms into those with $a$ and those without."
      },
      {
       "w": "$(7a - 3a) + (-2 + 9) = 4a + 7$",
       "r": "Combine the like terms in each group.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$7a$ and $-3a$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "At $a = 1$ the original is $11$ and so is $4(1) + 7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p1-m3",
     "type": "mcq",
     "kind": "Evaluate",
     "stem": "What is $3x^2 - 2x$ when $x = -2$?",
     "opts": [
      {
       "t": "$-8$",
       "fb": "A square is positive.",
       "ok": false,
       "y": "Kept the square negative."
      },
      {
       "t": "$8$",
       "fb": "Subtracting a negative adds.",
       "ok": false,
       "y": "Subtracted $4$ instead of adding it."
      },
      {
       "t": "$16$",
       "fb": "$3(4) - 2(-2)$.",
       "ok": true
      },
      {
       "t": "$40$",
       "fb": "Only $x$ is squared.",
       "ok": false,
       "y": "Squared $3x$ before using the number."
      }
     ],
     "sol": [
      {
       "p": "Put brackets round the negative value before working out the power."
      },
      {
       "w": "$3(-2)^2 - 2(-2) = 12 + 4 = 16$",
       "r": "Substitute $x = -2$ with brackets.",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "power, then products, then the sum"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "k": "The first term is positive because a square cannot be negative."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read an expression",
     "stem": "In the expression $9m - 4 + m$,",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "name the coefficient of $m$ in the first term and the constant.",
       "sol": [
        {
         "p": "A coefficient multiplies a letter, and a constant stands alone."
        },
        {
         "w": "Coefficient $9$",
         "r": "Read the number beside $m$ in the first term.",
         "m": "A1"
        },
        {
         "w": "Constant $-4$",
         "r": "Take the number with no letter, with its sign.",
         "m": "A1"
        },
        {
         "k": "The constant keeps its value whatever $m$ is."
        }
       ],
       "ans": "Coefficient $9$, constant $-4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Simplify the expression.",
       "sol": [
        {
         "p": "Only the two $m$ terms are alike."
        },
        {
         "w": "$9m + m - 4$",
         "r": "Put the like terms together.",
         "m": "M1"
        },
        {
         "w": "$10m - 4$",
         "r": "Add the coefficients.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$9m$ and $1m$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "At $m = 2$ both forms give $16$."
        }
       ],
       "ans": "$10m - 4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g3-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A rectangle",
     "stem": "A rectangle has length $3w + 1$ and width $w$.\n\n[[geo auto 260 170 | poly 0,0 7,0 7,4 0,4 | side 7,0 0,0 3w + 1 | side 7,4 7,0 w]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write and simplify an expression for its perimeter.",
       "sol": [
        {
         "p": "The perimeter goes round all four sides, two of each kind."
        },
        {
         "f": "[[geo auto 230 150 | poly 0,0 7,0 7,3 0,3 | side 7,0 0,0 3w + 1 | side 7,3 7,0 w | side 0,3 7,3 3w + 1 | side 0,0 0,3 w]]",
         "c": "Label all four sides and go once around."
        },
        {
         "w": "$2(3w + 1) + 2w$",
         "r": "Add two lengths and two widths.",
         "m": "M1",
         "rules": [
          [
           "Perimeter of a rectangle",
           "$P = 2(l + w)$",
           "$l = 3w + 1$"
          ]
         ],
         "y": "Going once round the rectangle passes two lengths and two widths."
        },
        {
         "w": "$8w + 2$",
         "r": "Expand and combine the $w$ terms.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$2(3w + 1)$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "With $w = 1$ the sides are $4$ and $1$, giving $10$."
        }
       ],
       "ans": "$8w + 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the perimeter when $w = 6.5$ cm.",
       "sol": [
        {
         "p": "Substitute into the simplified expression."
        },
        {
         "w": "$8(6.5) + 2$",
         "r": "Put $6.5$ in place of $w$.",
         "m": "M1"
        },
        {
         "w": "$54$ cm",
         "r": "Multiply, then add.",
         "m": "A1"
        },
        {
         "k": "The length is $20.5$ cm, and $2(20.5 + 6.5) = 54$."
        }
       ],
       "ans": "$54$ cm"
      }
     ],
     "marks": 4
    },
    {
     "id": "g3-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Always equal?",
     "stem": "Kai says $4(n + 2) - n$ and $3n + 8$ are equal for every $n$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show whether Kai is right.",
       "sol": [
        {
         "p": "Simplify the first expression and compare it with the second."
        },
        {
         "w": "$4n + 8 - n$",
         "r": "Expand the bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$4(n + 2)$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$3n + 8$",
         "r": "Combine the $n$ terms.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$4n$ and $-n$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "Yes, both are $3n + 8$",
         "r": "State the conclusion.",
         "m": "R1"
        },
        {
         "k": "Trying $n = 0$ and $n = 10$ gives $8$ and $38$ from each."
        }
       ],
       "ans": "Kai is right"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write a different expression with two brackets that simplifies to $3n + 8$.",
       "sol": [
        {
         "p": "Split the $3n$ and the $8$ into two parts and factor each."
        },
        {
         "w": "$(2n + 6) + (n + 2)$",
         "r": "Split both terms.",
         "m": "M1"
        },
        {
         "w": "$2(n + 3) + (n + 2)$",
         "r": "Write the first part with a factor of $2$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "used backwards"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "Expanding gives $2n + 6 + n + 2$, the right total."
        }
       ],
       "ans": "$2(n + 3) + (n + 2)$, among others"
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
   "title": "Adding and subtracting linear expressions",
   "skills": "Adding and subtracting linear expressions",
   "topic": "Expressions",
   "uses": [
    1
   ],
   "goal": "Remove brackets correctly and combine like terms.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g3-p2-m1",
     "type": "mcq",
     "kind": "Add",
     "stem": "What is $(2x - 5) + (6x + 3)$?",
     "opts": [
      {
       "t": "$8x - 2$",
       "fb": "$2x + 6x = 8x$ and $-5 + 3 = -2$.",
       "ok": true
      },
      {
       "t": "$8x - 8$",
       "fb": "The $3$ is positive.",
       "ok": false,
       "y": "Subtracted the second constant."
      },
      {
       "t": "$6x$",
       "fb": "Numbers and letters stay apart.",
       "ok": false,
       "y": "Collapsed all terms into one."
      },
      {
       "t": "$8x + 8$",
       "fb": "The $5$ is negative.",
       "ok": false,
       "y": "Added the sizes of the constants."
      }
     ],
     "sol": [
      {
       "p": "With a plus between brackets, the signs inside stay the same."
      },
      {
       "w": "$2x + 6x - 5 + 3 = 8x - 2$",
       "r": "Group the like terms and add.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$2x$ and $6x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "At $x = 1$: $-3 + 9 = 6$, and $8 - 2 = 6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p2-m2",
     "type": "mcq",
     "kind": "Subtract",
     "stem": "What is $(5y + 4) - (2y - 7)$?",
     "opts": [
      {
       "t": "$3y + 11$",
       "fb": "Subtracting $-7$ adds $7$.",
       "ok": true
      },
      {
       "t": "$3y + 3$",
       "fb": "$4 - (-7)$ is $11$.",
       "ok": false,
       "y": "Subtracted the constants the wrong way."
      },
      {
       "t": "$7y - 3$",
       "fb": "The bracket is being subtracted.",
       "ok": false,
       "y": "Added the expressions."
      },
      {
       "t": "$3y - 3$",
       "fb": "The minus sign reaches both terms.",
       "ok": false,
       "y": "Changed only the first sign in the bracket."
      }
     ],
     "sol": [
      {
       "p": "Subtracting a bracket changes the sign of every term inside it."
      },
      {
       "w": "$5y + 4 - 2y + 7$",
       "r": "Add the opposite of each term in the second bracket.",
       "rules": [
        [
         "Subtracting a number",
         "$a - b = a + (-b)$",
         "each term of $2y - 7$"
        ]
       ],
       "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
      },
      {
       "w": "$3y + 11$",
       "r": "Combine the like terms.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$5y$ and $-2y$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Using $y = 1$: $9 - (-5) = 14 = 3 + 11$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p2-m3",
     "type": "mcq",
     "kind": "Difference",
     "stem": "Which expression added to $3k - 1$ gives $10k + 4$?",
     "opts": [
      {
       "t": "$7k + 3$",
       "fb": "Subtracting $-1$ adds $1$.",
       "ok": false,
       "y": "Subtracted $1$ from $4$."
      },
      {
       "t": "$13k + 3$",
       "fb": "The missing part is a difference.",
       "ok": false,
       "y": "Added the two expressions."
      },
      {
       "t": "$7k + 5$",
       "fb": "$(10k + 4) - (3k - 1)$.",
       "ok": true
      },
      {
       "t": "$7k - 5$",
       "fb": "$4$ is above $-1$.",
       "ok": false,
       "y": "Subtracted in the wrong order for the constants."
      }
     ],
     "sol": [
      {
       "p": "Find the missing part by taking what you have away from what you want."
      },
      {
       "w": "$10k + 4 - 3k + 1 = 7k + 5$",
       "r": "Subtract $3k - 1$ from $10k + 4$.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$10k$ and $-3k$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Adding $7k + 5$ to $3k - 1$ gives the target."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Sum and difference",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Add $(4p + 9)$ and $(-7p + 2)$.",
       "sol": [
        {
         "p": "Group the $p$ terms and the numbers."
        },
        {
         "w": "$4p - 7p + 9 + 2$",
         "r": "Write the terms together by type.",
         "m": "M1"
        },
        {
         "w": "$-3p + 11$",
         "r": "Combine each group.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$4p$ and $-7p$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "When $p$ is $1$ the parts are $13$ and $-5$, a total of $8$."
        }
       ],
       "ans": "$-3p + 11$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Subtract $(x - 8)$ from $(6x - 3)$.",
       "sol": [
        {
         "p": "The expression being taken away is the one after \"subtract\"."
        },
        {
         "w": "$6x - 3 - x + 8$",
         "r": "Change both signs in $x - 8$.",
         "m": "M1",
         "rules": [
          [
           "Subtracting a number",
           "$a - b = a + (-b)$",
           "each term of $x - 8$"
          ]
         ],
         "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
        },
        {
         "w": "$5x + 5$",
         "r": "Combine like terms.",
         "m": "A1"
        },
        {
         "k": "Adding $x - 8$ back to $5x + 5$ gives $6x - 3$."
        }
       ],
       "ans": "$5x + 5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g3-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Fraction coefficients",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\left(\\dfrac12 b + 3\\right) - \\left(\\dfrac14 b - 5\\right)$.",
       "sol": [
        {
         "p": "Remove the second bracket with its signs changed, then work in quarters."
        },
        {
         "w": "$\\dfrac12 b + 3 - \\dfrac14 b + 5$",
         "r": "Subtract each term of the second bracket.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac24 b - \\dfrac14 b + 8$",
         "r": "Write the coefficients in quarters.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "$\\dfrac12 = \\dfrac24$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$\\dfrac14 b + 8$",
         "r": "Combine the terms that are alike.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$\\dfrac24 b$ and $-\\dfrac14 b$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "At $b = 4$: $5 - (-4) = 9$, and $1 + 8 = 9$."
        }
       ],
       "ans": "$\\dfrac14 b + 8$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find its value when $b = -12$.",
       "sol": [
        {
         "p": "Substitute into the short form."
        },
        {
         "w": "$5$",
         "r": "Take a quarter of $-12$ and add $8$.",
         "m": "A1"
        },
        {
         "k": "A quarter of $-12$ is $-3$, and three short of eight is five."
        }
       ],
       "ans": "$5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g3-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two shops",
     "stem": "Shop A charges $\\$12$ plus $\\$3$ for each badge. Shop B charges $\\$4$ plus $\\$5$ for each badge.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an expression for how much more shop A charges than shop B for $n$ badges.",
       "sol": [
        {
         "p": "Write each cost, then subtract B from A."
        },
        {
         "w": "$(3n + 12) - (5n + 4)$",
         "r": "Write the difference of the two costs.",
         "m": "M1"
        },
        {
         "w": "$8 - 2n$",
         "r": "Change the signs of B and combine.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$3n$ and $-5n$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "For no badges, A is $\\$8$ dearer, matching the fixed fees."
        }
       ],
       "ans": "$8 - 2n$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "For which number of badges do they charge the same, and which shop is cheaper for $6$ badges?",
       "sol": [
        {
         "p": "The difference is zero when they match, and its sign shows which is dearer."
        },
        {
         "w": "$8 - 2n = 0$ gives $n = 4$",
         "r": "Set the difference to zero.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "add $2n$, then halve"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "At $n = 6$ the difference is $-4$",
         "r": "Substitute $6$ into the expression.",
         "m": "M1"
        },
        {
         "w": "Shop A is cheaper by $\\$4$",
         "r": "Read the negative sign.",
         "m": "A1"
        },
        {
         "k": "At $6$ badges A costs $30$ and B costs $34$."
        }
       ],
       "ans": "Same at $4$ badges; shop A is cheaper for $6$"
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
   "title": "Factoring linear expressions",
   "skills": "Factoring a linear expression",
   "topic": "Expressions",
   "uses": [
    2
   ],
   "goal": "Take a common factor or coefficient out of an expression.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g3-p3-m1",
     "type": "mcq",
     "kind": "GCF",
     "stem": "Which is the factored form of $12x + 18$ using the greatest common factor?",
     "opts": [
      {
       "t": "$3(4x + 6)$",
       "fb": "$4x$ and $6$ still share a factor.",
       "ok": false,
       "y": "Took out a common factor that was not the greatest."
      },
      {
       "t": "$12(x + 6)$",
       "fb": "$12$ does not divide $18$.",
       "ok": false,
       "y": "Took the coefficient as the factor."
      },
      {
       "t": "$6(2x + 18)$",
       "fb": "Both terms must be divided.",
       "ok": false,
       "y": "Divided only the first term."
      },
      {
       "t": "$6(2x + 3)$",
       "fb": "$6$ is the greatest number that divides both.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find the largest number that divides both $12$ and $18$, then divide each term by it."
      },
      {
       "w": "$12x + 18 = 6(2x + 3)$",
       "r": "Divide each term by $6$.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "of $12$ and $18$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "k": "Multiplying out $6(2x + 3)$ rebuilds both terms."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p3-m2",
     "type": "mcq",
     "kind": "Negative factor",
     "stem": "Factor $-4$ out of $-8y + 20$.",
     "opts": [
      {
       "t": "$-4(2y - 20)$",
       "fb": "$20$ must be divided by $-4$.",
       "ok": false,
       "y": "Divided only the first term."
      },
      {
       "t": "$-4(2y - 5)$",
       "fb": "$-4 \\times 2y = -8y$ and $-4 \\times (-5) = 20$.",
       "ok": true
      },
      {
       "t": "$-4(-2y + 5)$",
       "fb": "That gives $+8y$.",
       "ok": false,
       "y": "Did not change either sign."
      },
      {
       "t": "$-4(2y + 5)$",
       "fb": "That gives $-20$.",
       "ok": false,
       "y": "Kept the sign of the second term."
      }
     ],
     "sol": [
      {
       "p": "Divide every term by $-4$, so both signs change."
      },
      {
       "w": "$-8y \\div (-4) = 2y$ and $20 \\div (-4) = -5$",
       "r": "Divide each term by the factor.",
       "rules": [
        [
         "Signs in a quotient",
         "same signs give a positive quotient, different signs a negative one",
         "for each term"
        ]
       ],
       "y": "Division undoes multiplication, so the signs follow the same pattern."
      },
      {
       "w": "$-4(2y - 5)$",
       "r": "Write the factor outside the bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "used backwards"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "Expanding gives $-8y + 20$ again."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p3-m3",
     "type": "mcq",
     "kind": "Fraction factor",
     "stem": "Which is equal to $\\dfrac13 x - 2$?",
     "opts": [
      {
       "t": "$\\dfrac13 (x - 2)$",
       "fb": "That gives $-\\dfrac23$.",
       "ok": false,
       "y": "Did not divide the constant by the factor."
      },
      {
       "t": "$\\dfrac13 (x - \\dfrac23)$",
       "fb": "Dividing by a third multiplies by $3$.",
       "ok": false,
       "y": "Multiplied $2$ by the factor."
      },
      {
       "t": "$3(x - 6)$",
       "fb": "The factor is a third.",
       "ok": false,
       "y": "Used the reciprocal as the factor."
      },
      {
       "t": "$\\dfrac13 (x - 6)$",
       "fb": "A third of $6$ is $2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "To take out $\\dfrac13$, divide each term by $\\dfrac13$, which triples it."
      },
      {
       "w": "$-2 \\div \\dfrac13 = -6$, giving $\\dfrac13 (x - 6)$",
       "r": "Divide each term by the factor.",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$-2 \\div \\dfrac13$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "k": "A third of $x$ take a third of $6$ is the original."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Factor two expressions",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Factor $15a - 25$ completely.",
       "sol": [
        {
         "p": "The greatest number dividing both is the factor."
        },
        {
         "w": "$5 \\times 3a - 5 \\times 5$",
         "r": "Write each term as $5$ times something.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "of $15$ and $25$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$5(3a - 5)$",
         "r": "Put the $5$ outside.",
         "m": "A1"
        },
        {
         "k": "Distributing the five restores $15a - 25$."
        }
       ],
       "ans": "$5(3a - 5)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Factor $24m + 16n + 8$ completely.",
       "sol": [
        {
         "p": "All three terms must be divisible by the factor."
        },
        {
         "w": "$8 \\times 3m + 8 \\times 2n + 8 \\times 1$",
         "r": "Divide each term by $8$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "of $24$, $16$ and $8$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$8(3m + 2n + 1)$",
         "r": "Keep the $1$ for the last term.",
         "m": "A1"
        },
        {
         "k": "The last term would be lost without the $1$ inside."
        }
       ],
       "ans": "$8(3m + 2n + 1)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g3-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Side lengths",
     "stem": "The perimeter of a square is $20t + 36$ cm.\n\n[[geo auto 170 170 | poly 0,0 4,0 4,4 0,4 | tick 0,0 4,0 1 | tick 4,0 4,4 1 | tick 4,4 0,4 1 | tick 0,4 0,0 1]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the length of one side.",
       "sol": [
        {
         "p": "Four equal sides make the perimeter, so take out a factor of four."
        },
        {
         "w": "$20t + 36 = 4(5t + 9)$",
         "r": "Factor out $4$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "used backwards"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$5t + 9$ cm",
         "r": "The bracket is one side.",
         "m": "A1"
        },
        {
         "k": "Four sides of $5t + 9$ give the perimeter."
        }
       ],
       "ans": "$5t + 9$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the side length when $t = 0.6$.",
       "sol": [
        {
         "p": "Put the value into the side expression."
        },
        {
         "w": "$5(0.6) + 9$",
         "r": "Substitute $t = 0.6$.",
         "m": "M1"
        },
        {
         "w": "$12$ cm",
         "r": "Multiply, then add.",
         "m": "A1"
        },
        {
         "k": "The perimeter is then $48$ cm, which is $20(0.6) + 36$."
        }
       ],
       "ans": "$12$ cm"
      }
     ],
     "marks": 4
    },
    {
     "id": "g3-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Sharing equally",
     "stem": "A class of $6$ groups receives $18b + 42$ counters.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that each group can receive the same number, and give it.",
       "sol": [
        {
         "p": "Equal sharing works if $6$ is a factor of both terms."
        },
        {
         "w": "$18b + 42 = 6(3b + 7)$",
         "r": "Factor out $6$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "of $18$ and $42$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "Each group gets $3b + 7$",
         "r": "Read the bracket.",
         "m": "A1"
        },
        {
         "k": "Six groups of $3b + 7$ use every counter."
        }
       ],
       "ans": "$3b + 7$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The counters are shared among $4$ groups instead. Can it be done with no counters left for every whole number $b$? Explain.",
       "sol": [
        {
         "p": "Test whether $4$ divides both terms, then try a value of $b$."
        },
        {
         "w": "$18$ and $42$ are not multiples of $4$",
         "r": "Check each coefficient.",
         "m": "M1"
        },
        {
         "w": "At $b = 2$ the total is $78$, and $78 \\div 4 = 19.5$",
         "r": "Test a value.",
         "m": "M1"
        },
        {
         "w": "No, it does not work for every $b$",
         "r": "State the conclusion with the example.",
         "m": "R1"
        },
        {
         "k": "For $b = 1$ it happens to work, $60 \\div 4 = 15$, so one lucky value proves nothing."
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
   "title": "One-step equations",
   "skills": "Solving equations using addition, subtraction, multiplication or division",
   "topic": "Equations",
   "uses": [
    1
   ],
   "goal": "Undo one operation to solve an equation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g3-p4-m1",
     "type": "mcq",
     "kind": "Add or subtract",
     "stem": "What is the solution of $x - 3.4 = -1.2$?",
     "opts": [
      {
       "t": "$x = 2.2$",
       "fb": "$-1.2 + 3.4 = 2.2$.",
       "ok": true
      },
      {
       "t": "$x = -4.6$",
       "fb": "Add $3.4$ to undo subtracting.",
       "ok": false,
       "y": "Subtracted again instead of undoing."
      },
      {
       "t": "$x = -2.2$",
       "fb": "The larger size is positive.",
       "ok": false,
       "y": "Lost the sign when adding."
      },
      {
       "t": "$x = 4.6$",
       "fb": "$-1.2$ is negative.",
       "ok": false,
       "y": "Added the sizes of the two numbers."
      }
     ],
     "sol": [
      {
       "p": "$3.4$ has been taken from $x$, so put it back on both sides."
      },
      {
       "w": "$x = -1.2 + 3.4 = 2.2$",
       "r": "Add $3.4$ to both sides.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "add $3.4$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "k": "Substituting, $2.2 - 3.4$ is $-1.2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p4-m2",
     "type": "mcq",
     "kind": "Multiply or divide",
     "stem": "What is the solution of $\\dfrac{y}{-4} = 9$?",
     "opts": [
      {
       "t": "$y = -36$",
       "fb": "Multiply both sides by $-4$.",
       "ok": true
      },
      {
       "t": "$y = -\\dfrac{9}{4}$",
       "fb": "Undo the division by multiplying.",
       "ok": false,
       "y": "Divided again."
      },
      {
       "t": "$y = 36$",
       "fb": "The sign of $-4$ comes too.",
       "ok": false,
       "y": "Multiplied by $4$ instead of $-4$."
      },
      {
       "t": "$y = 13$",
       "fb": "Division is undone by multiplication.",
       "ok": false,
       "y": "Added $4$ to $9$."
      }
     ],
     "sol": [
      {
       "p": "$y$ is divided by $-4$, so multiply both sides by $-4$."
      },
      {
       "w": "$y = 9 \\times (-4) = -36$",
       "r": "Multiply both sides by $-4$.",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "$c = -4$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "k": "A quarter of $-36$ with the sign flipped is $9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p4-m3",
     "type": "mcq",
     "kind": "Reciprocal",
     "stem": "To solve $\\dfrac34 z = 12$, what is the best single step?",
     "opts": [
      {
       "t": "Multiply both sides by $\\dfrac43$",
       "fb": "That turns the coefficient into $1$.",
       "ok": true
      },
      {
       "t": "Subtract $\\dfrac34$ from both sides",
       "fb": "The fraction multiplies $z$.",
       "ok": false,
       "y": "Treated multiplication as addition."
      },
      {
       "t": "Multiply both sides by $\\dfrac34$",
       "fb": "That squares the coefficient.",
       "ok": false,
       "y": "Used the coefficient itself."
      },
      {
       "t": "Divide both sides by $\\dfrac43$",
       "fb": "That is multiplying by $\\dfrac34$ again.",
       "ok": false,
       "y": "Used the reciprocal and the wrong operation."
      }
     ],
     "sol": [
      {
       "p": "The aim is a coefficient of one, and a reciprocal does that."
      },
      {
       "w": "$z = 12 \\times \\dfrac43 = 16$",
       "r": "Multiply both sides by the reciprocal.",
       "rules": [
        [
         "Reciprocal",
         "the reciprocal of $\\dfrac{a}{b}$ is $\\dfrac{b}{a}$, and their product is $1$",
         "of $\\dfrac34$"
        ]
       ],
       "y": "$\\dfrac{a}{b} \\cdot \\dfrac{b}{a} = \\dfrac{ab}{ab}$, and a number over itself is $1$."
      },
      {
       "k": "Three quarters of $16$ is $12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve two equations",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$n + 8.5 = 2$",
       "sol": [
        {
         "p": "Take $8.5$ from both sides."
        },
        {
         "w": "$n = 2 - 8.5$",
         "r": "Subtract $8.5$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $8.5$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$n = -6.5$",
         "r": "Work out the difference.",
         "m": "A1"
        },
        {
         "k": "Adding $8.5$ to $-6.5$ lands on $2$."
        }
       ],
       "ans": "$n = -6.5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$-9w = 72$",
       "sol": [
        {
         "p": "$w$ is multiplied by $-9$, so divide by $-9$."
        },
        {
         "w": "$w = \\dfrac{72}{-9}$",
         "r": "Divide both sides by $-9$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying both sides",
           "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
           "divide by $-9$"
          ]
         ],
         "y": "Equal amounts stay equal when both are scaled in the same way."
        },
        {
         "w": "$w = -8$",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "k": "Nine lots of $-8$, with the sign reversed, give $72$."
        }
       ],
       "ans": "$w = -8$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g3-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A savings goal",
     "stem": "Maya saves $\\dfrac{2}{5}$ of her money, which is $\\$34$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write and solve an equation for her total money $m$.",
       "sol": [
        {
         "p": "Two fifths of the unknown total equals the amount saved."
        },
        {
         "f": "[[geo auto 290 100 | part 0,0 2.2,0 2.2,1.2 0,1.2 | name 1.1,0.6 17 | part 2.2,0 4.4,0 4.4,1.2 2.2,1.2 | name 3.3,0.6 17 | poly 4.4,0 6.6,0 6.6,1.2 4.4,1.2 | poly 6.6,0 8.8,0 8.8,1.2 6.6,1.2 | poly 8.8,0 11,0 11,1.2 8.8,1.2 | dim 0,1.2 4.4,1.2 34 | dim 11,0 0,0 m | seg 2.2,2.49 2.2,2.49 | seg 5.5,-1.29 5.5,-1.29]]",
         "c": "Two of the five equal parts make $34$."
        },
        {
         "w": "$\\dfrac25 m = 34$",
         "r": "Write the sentence as an equation.",
         "m": "M1"
        },
        {
         "w": "$m = 85$",
         "r": "Multiply both sides by $\\dfrac52$.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal",
           "the reciprocal of $\\dfrac{a}{b}$ is $\\dfrac{b}{a}$, and their product is $1$",
           "of $\\dfrac25$"
          ]
         ],
         "y": "$\\dfrac{a}{b} \\cdot \\dfrac{b}{a} = \\dfrac{ab}{ab}$, and a number over itself is $1$."
        },
        {
         "k": "A fifth of $85$ is $17$, so two fifths is $34$."
        }
       ],
       "ans": "$m = 85$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "She spends $\\$19.75$ of the rest. How much of the rest is left?",
       "sol": [
        {
         "p": "Find what was not saved, then take away the spending."
        },
        {
         "w": "$85 - 34 = 51$",
         "r": "Find the money not saved.",
         "m": "M1"
        },
        {
         "w": "$\\$31.25$",
         "r": "Subtract the purchase.",
         "m": "A1"
        },
        {
         "k": "Saved, spent and left total $34 + 19.75 + 31.25 = 85$."
        }
       ],
       "ans": "$\\$31.25$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g3-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Same solution",
     "stem": "The equation $x + 14 = 5$ has the same solution as $kx = 36$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve the first equation.",
       "sol": [
        {
         "p": "Undo adding $14$."
        },
        {
         "w": "$x = 5 - 14$",
         "r": "Subtract $14$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$x = -9$",
         "r": "Work out the difference.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $14$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "k": "Minus nine plus fourteen is five."
        }
       ],
       "ans": "$x = -9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $k$.",
       "sol": [
        {
         "p": "The solution from (a) must work in the second equation."
        },
        {
         "w": "$k(-9) = 36$",
         "r": "Substitute $x = -9$.",
         "m": "M1"
        },
        {
         "w": "$k = -4$",
         "r": "Divide both sides by $-9$.",
         "m": "A1",
         "rules": [
          [
           "Signs in a quotient",
           "same signs give a positive quotient, different signs a negative one",
           "signs differ"
          ]
         ],
         "y": "Division undoes multiplication, so the signs follow the same pattern."
        },
        {
         "k": "With $k = -4$, the product $-4 \\times -9$ is $36$."
        }
       ],
       "ans": "$k = -4$"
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
   "title": "Two-step equations",
   "skills": "Solving two-step equations",
   "topic": "Equations",
   "uses": [
    4
   ],
   "goal": "Undo two operations in the reverse order.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g3-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step to solve $4x - 7 = 25$?",
     "opts": [
      {
       "t": "Add $7$ to both sides",
       "fb": "Undo the subtraction before the multiplication.",
       "ok": true
      },
      {
       "t": "Divide both sides by $7$",
       "fb": "$7$ is not a factor on the left.",
       "ok": false,
       "y": "Divided by the constant."
      },
      {
       "t": "Subtract $7$ from both sides",
       "fb": "That makes $-14$ on the left.",
       "ok": false,
       "y": "Repeated the operation instead of undoing it."
      },
      {
       "t": "Subtract $4$ from both sides",
       "fb": "$4$ multiplies $x$.",
       "ok": false,
       "y": "Treated the coefficient as a term."
      }
     ],
     "sol": [
      {
       "p": "Undo the last operation done to $x$ first."
      },
      {
       "w": "$4x - 7 + 7 = 25 + 7$",
       "r": "Add $7$ to both sides.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "add $7$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "k": "Then $4x = 32$, one step from the answer."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p5-m2",
     "type": "mcq",
     "kind": "Brackets",
     "stem": "What is the solution of $3(x + 5) = -12$?",
     "opts": [
      {
       "t": "$x = 1$",
       "fb": "$-12 \\div 3 = -4$.",
       "ok": false,
       "y": "Lost the negative sign."
      },
      {
       "t": "$x = -9$",
       "fb": "$x + 5 = -4$.",
       "ok": true
      },
      {
       "t": "$x = -17$",
       "fb": "Divide by $3$ before subtracting.",
       "ok": false,
       "y": "Subtracted $5$ from $-12$ first."
      },
      {
       "t": "$x = -\\dfrac{17}{3}$",
       "fb": "The $3$ multiplies the whole bracket.",
       "ok": false,
       "y": "Multiplied only $x$ by $3$."
      }
     ],
     "sol": [
      {
       "p": "The bracket is one quantity multiplied by three, so divide first."
      },
      {
       "w": "$x + 5 = -4$",
       "r": "Divide both sides by $3$.",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "divide by $3$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "w": "$x = -9$",
       "r": "Subtract $5$.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "subtract $5$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "k": "Three times $-4$ is $-12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p5-m3",
     "type": "mcq",
     "kind": "Negative coefficient",
     "stem": "What is the solution of $11 - 2t = 3$?",
     "opts": [
      {
       "t": "$t = 7$",
       "fb": "Divide by the coefficient last.",
       "ok": false,
       "y": "Subtracted $2$ from $9$."
      },
      {
       "t": "$t = -7$",
       "fb": "Subtract $11$ from both sides.",
       "ok": false,
       "y": "Added $11$ to $3$."
      },
      {
       "t": "$t = 4$",
       "fb": "$-2t = -8$.",
       "ok": true
      },
      {
       "t": "$t = -4$",
       "fb": "A negative over a negative is positive.",
       "ok": false,
       "y": "Lost a negative sign in the division."
      }
     ],
     "sol": [
      {
       "p": "Move the $11$ first, keeping the minus sign with $2t$."
      },
      {
       "w": "$-2t = 3 - 11 = -8$",
       "r": "Subtract $11$ from both sides.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "subtract $11$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$t = 4$",
       "r": "Divide both sides by $-2$.",
       "rules": [
        [
         "Signs in a quotient",
         "same signs give a positive quotient, different signs a negative one",
         "both negative"
        ]
       ],
       "y": "Division undoes multiplication, so the signs follow the same pattern."
      },
      {
       "k": "Putting $4$ back: $11 - 8$ is $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$5k + 8 = -17$",
       "sol": [
        {
         "p": "Remove the $8$, then the $5$."
        },
        {
         "w": "$5k = -25$",
         "r": "Subtract $8$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $8$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$k = -5$",
         "r": "Divide both sides by $5$.",
         "m": "A1"
        },
        {
         "k": "Five times $-5$ plus eight is $-17$."
        }
       ],
       "ans": "$k = -5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac{h}{4} - 6 = 1.5$",
       "sol": [
        {
         "p": "Add the $6$, then undo the division by four."
        },
        {
         "w": "$\\dfrac{h}{4} = 7.5$",
         "r": "Add $6$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$h = 30$",
         "r": "Multiply both sides by $4$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying both sides",
           "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
           "$c = 4$"
          ]
         ],
         "y": "Equal amounts stay equal when both are scaled in the same way."
        },
        {
         "k": "A quarter of $30$ is $7.5$, and six less is $1.5$."
        }
       ],
       "ans": "$h = 30$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g3-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Taxi fare",
     "stem": "A taxi charges $\\$4.50$ to start and $\\$1.80$ for each kilometer. A ride costs $\\$18.90$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write and solve an equation for the distance $d$ in kilometers.",
       "sol": [
        {
         "p": "The total is the start fee plus the rate times the distance."
        },
        {
         "f": "[[geo auto 290 90 | poly 0,0 3,0 3,1.2 0,1.2 | name 1.5,0.6 4.50 | part 3,0 10.5,0 10.5,1.2 3,1.2 | name 6.75,0.6 1.80 × d | dim 0,1.2 10.5,1.2 18.90 | seg 5.25,2.431 5.25,2.431]]",
         "c": "The fare is the starting charge and the charge for distance."
        },
        {
         "w": "$4.50 + 1.80d = 18.90$",
         "r": "Write the cost as an equation.",
         "m": "M1"
        },
        {
         "w": "$1.80d = 14.40$",
         "r": "Subtract the start fee.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $4.50$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$d = 8$",
         "r": "Divide by the rate.",
         "m": "A1"
        },
        {
         "k": "Eight kilometers at $1.80$ is $14.40$, plus the fee."
        }
       ],
       "ans": "$8$ km"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How much would $12$ km cost?",
       "sol": [
        {
         "p": "Use the same expression with the new distance."
        },
        {
         "w": "$\\$26.10$",
         "r": "Put $d = 12$ into $4.50 + 1.80d$.",
         "m": "A1"
        },
        {
         "k": "Four more kilometers add $\\$7.20$ to $\\$18.90$."
        }
       ],
       "ans": "$\\$26.10$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g3-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Number puzzle",
     "stem": "I multiply a number by $-3$, add $10$, then divide by $4$. The result is $-5$.",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write an equation and find the number.",
       "sol": [
        {
         "p": "Write the steps as one equation, then undo them from the last to the first."
        },
        {
         "w": "$\\dfrac{-3n + 10}{4} = -5$",
         "r": "Let $n$ be the number and record each step.",
         "m": "M1"
        },
        {
         "w": "$-3n + 10 = -20$",
         "r": "Multiply both sides by $4$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying both sides",
           "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
           "$c = 4$"
          ]
         ],
         "y": "Equal amounts stay equal when both are scaled in the same way."
        },
        {
         "w": "$n = 10$",
         "r": "Subtract $10$, then divide by $-3$.",
         "m": "A1"
        },
        {
         "k": "Following the steps from $10$: $-30$, then $-20$, then $-5$."
        }
       ],
       "ans": "$n = 10$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Without solving again, say what the result would be if the number were $2$ more.",
       "sol": [
        {
         "p": "An increase of two changes the product first, and the effect passes through."
        },
        {
         "w": "$-3 \\times 2 = -6$ extra before dividing",
         "r": "Find the change in the top.",
         "m": "M1"
        },
        {
         "w": "$-6.5$",
         "r": "Add $\\dfrac{-6}{4}$ to $-5$.",
         "m": "A1"
        },
        {
         "k": "With $n = 12$: $(-36 + 10) \\div 4 = -6.5$."
        }
       ],
       "ans": "$-6.5$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Writing equations from situations",
   "skills": "Writing and solving an equation from a sentence or situation",
   "topic": "Equations",
   "uses": [
    5
   ],
   "goal": "Turn words into an equation, solve it and check it against the story.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g3-p6-m1",
     "type": "mcq",
     "kind": "Sentence",
     "stem": "Which equation says \"six less than twice a number is $40$\"?",
     "opts": [
      {
       "t": "$2n - 6 = 40$",
       "fb": "Twice the number comes first, then six is taken away.",
       "ok": true
      },
      {
       "t": "$2(n - 6) = 40$",
       "fb": "Only the number is doubled.",
       "ok": false,
       "y": "Subtracted before doubling."
      },
      {
       "t": "$2n + 6 = 40$",
       "fb": "\"Less than\" means subtract.",
       "ok": false,
       "y": "Added where the words say less."
      },
      {
       "t": "$6 - 2n = 40$",
       "fb": "\"Six less than\" takes six from what follows.",
       "ok": false,
       "y": "Reversed the order of the subtraction."
      }
     ],
     "sol": [
      {
       "p": "Translate in pieces: \"twice a number\" first, then \"six less than\" it."
      },
      {
       "w": "$2n - 6 = 40$",
       "r": "Put the words into symbols."
      },
      {
       "k": "The solution $23$ gives $46 - 6 = 40$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p6-m2",
     "type": "mcq",
     "kind": "Situation",
     "stem": "Sam buys $4$ equal tickets and pays a $\\$3$ booking fee. The total is $\\$47$. Which equation gives the price $p$?",
     "opts": [
      {
       "t": "$4p - 3 = 47$",
       "fb": "A fee is added.",
       "ok": false,
       "y": "Subtracted the fee."
      },
      {
       "t": "$4p + 3 = 47$",
       "fb": "Four tickets and one fee.",
       "ok": true
      },
      {
       "t": "$4(p + 3) = 47$",
       "fb": "The fee is paid once.",
       "ok": false,
       "y": "Charged the fee on every ticket."
      },
      {
       "t": "$3p + 4 = 47$",
       "fb": "Four tickets cost $4p$.",
       "ok": false,
       "y": "Swapped the number of tickets with the fee."
      }
     ],
     "sol": [
      {
       "p": "Ask which cost repeats and which happens only once."
      },
      {
       "f": "[[geo auto 290 90 | part 0,0 2.4,0 2.4,1.2 0,1.2 | name 1.2,0.6 p | poly 2.4,0 4.8,0 4.8,1.2 2.4,1.2 | name 3.6,0.6 p | poly 4.8,0 7.2,0 7.2,1.2 4.8,1.2 | name 6,0.6 p | poly 7.2,0 9.6,0 9.6,1.2 7.2,1.2 | name 8.4,0.6 p | poly 9.6,0 10.8,0 10.8,1.2 9.6,1.2 | name 10.2,0.6 3 | dim 0,1.2 10.8,1.2 47 | seg 5.4,2.466 5.4,2.466]]",
       "c": "Four equal prices and the fee make the total."
      },
      {
       "w": "$4p + 3 = 47$",
       "r": "Add the once-only fee to the four tickets."
      },
      {
       "k": "At $\\$11$ a ticket the total is $44 + 3 = 47$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p6-m3",
     "type": "mcq",
     "kind": "Meaning",
     "stem": "In the equation $25 - 1.5w = 10$, a tank starts with $25$ liters. What can $w$ stand for?",
     "opts": [
      {
       "t": "The starting amount",
       "fb": "That is $25$.",
       "ok": false,
       "y": "Chose a number already given."
      },
      {
       "t": "The rate of filling in liters per minute",
       "fb": "The tank is losing water.",
       "ok": false,
       "y": "Ignored the minus sign."
      },
      {
       "t": "The liters left in the tank",
       "fb": "The liters left are $10$.",
       "ok": false,
       "y": "Took the unknown to be the final amount."
      },
      {
       "t": "The number of minutes, losing $1.5$ liters each minute",
       "fb": "The amount falls at a steady rate.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Read each number in the equation as part of the story and see what is missing."
      },
      {
       "w": "$1.5w$ is the amount lost, so $w$ counts time",
       "r": "Match each term to a quantity."
      },
      {
       "k": "After $10$ minutes $15$ liters are gone and $10$ remain."
      }
     ],
     "marks": 1
    },
    {
     "id": "g3-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Consecutive steps",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Three friends share a bill equally, and each adds a $\\$2$ tip. Each pays $\\$13$. Write and solve an equation for the bill $b$.",
       "sol": [
        {
         "p": "Each person pays a third of the bill plus a tip."
        },
        {
         "f": "[[geo auto 290 90 | part 0,0 5.5,0 5.5,1.2 0,1.2 | name 2.75,0.6 b ÷ 3 | poly 5.5,0 7.1,0 7.1,1.2 5.5,1.2 | name 6.3,0.6 2 | name -1.95,0.6 one friend | dim 0,1.2 7.1,1.2 13 | seg 3.55,2.409 3.55,2.409]]",
         "c": "Each payment is one third of the bill and the tip."
        },
        {
         "w": "$\\dfrac{b}{3} + 2 = 13$",
         "r": "Write one person's payment.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{b}{3} = 11$",
         "r": "Subtract the tip.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $2$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$b = 33$",
         "r": "Multiply by $3$.",
         "m": "A1"
        },
        {
         "k": "A third of $33$ is $11$, and the tip takes it to $13$."
        }
       ],
       "ans": "$\\$33$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How much did the three friends pay together?",
       "sol": [
        {
         "p": "Multiply one payment by three."
        },
        {
         "w": "$\\$39$",
         "r": "Triple $\\$13$.",
         "m": "A1"
        },
        {
         "k": "The bill of $33$ plus three tips of $2$ agrees."
        }
       ],
       "ans": "$\\$39$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g3-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A rectangle's sides",
     "stem": "The length of a rectangle is $5$ cm more than its width. The perimeter is $58$ cm.\n\n[[geo auto 260 170 | poly 0,0 7,0 7,4 0,4 | side 7,0 0,0 w + 5 | side 7,4 7,0 w]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the width.",
       "sol": [
        {
         "p": "Name the width $w$, write the length from it, and use the perimeter."
        },
        {
         "f": "[[geo auto 230 150 | poly 0,0 7,0 7,4 0,4 | side 7,0 0,0 w + 5 | side 7,4 7,0 w | side 0,4 7,4 w + 5 | side 0,0 0,4 w | name 3.5,2 perimeter 58]]",
         "c": "Label all four sides and go once around."
        },
        {
         "w": "$2w + 2(w + 5) = 58$",
         "r": "Let $w$ be the width and add all four sides.",
         "m": "M1",
         "rules": [
          [
           "Perimeter of a rectangle",
           "$P = 2(l + w)$",
           "$l = w + 5$"
          ]
         ],
         "y": "Going once round the rectangle passes two lengths and two widths."
        },
        {
         "w": "$4w + 10 = 58$",
         "r": "Expand and combine.",
         "m": "M1"
        },
        {
         "w": "$w = 12$ cm",
         "r": "Subtract $10$, then divide by $4$.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $10$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "k": "Sides $17$ and $12$ give a perimeter of $58$."
        }
       ],
       "ans": "$12$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the area.",
       "sol": [
        {
         "p": "Use the two side lengths found."
        },
        {
         "f": "[[geo auto 230 170 | poly 0,0 17,0 17,12 0,12 | side 17,0 0,0 17 cm | side 17,12 17,0 12 cm]]",
         "c": "Write the lengths that were found on the rectangle."
        },
        {
         "w": "$12 \\times 17$",
         "r": "Multiply width by length.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$w = 12$, $l = 17$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "$204$ cm²",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "It is $12 \\times 17 = 12 \\times 10 + 12 \\times 7$."
        }
       ],
       "ans": "$204$ cm²"
      }
     ],
     "marks": 5
    },
    {
     "id": "g3-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two phone plans",
     "stem": "Plan A costs $\\$8$ plus $\\$0.20$ for each minute. Plan B costs $\\$14$ and includes $50$ minutes, then $\\$0.50$ for each extra minute.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many minutes does plan A allow for $\\$20$?",
       "sol": [
        {
         "p": "Set plan A's cost equal to the money available."
        },
        {
         "w": "$8 + 0.2m = 20$",
         "r": "Write the cost equation.",
         "m": "M1"
        },
        {
         "w": "$m = 60$",
         "r": "Subtract $8$ and divide by $0.2$.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $8$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "k": "Sixty minutes at $20$ cents cost $12$ dollars, plus $8$."
        }
       ],
       "ans": "$60$ minutes"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Which plan allows more minutes for $\\$20$?",
       "sol": [
        {
         "p": "Do the same for plan B, remembering the included minutes."
        },
        {
         "w": "$14 + 0.5x = 20$",
         "r": "Let $x$ be the minutes above $50$.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "subtract $14$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$x = 12$, so $62$ minutes",
         "r": "Add the included $50$.",
         "m": "A1"
        },
        {
         "w": "Plan B, by $2$ minutes",
         "r": "Compare $62$ with $60$.",
         "m": "R1"
        },
        {
         "k": "At $62$ minutes A would cost $20.40$, over the budget."
        }
       ],
       "ans": "Plan B"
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
   "id": "g3-a-s-m1",
   "type": "mcq",
   "kind": "Coefficient",
   "stem": "In $8 - 5y + y^2$, what is the coefficient of $y$?",
   "opts": [
    {
     "t": "$5$",
     "fb": "The minus sign is part of the term.",
     "ok": false,
     "y": "Left out the sign."
    },
    {
     "t": "$8$",
     "fb": "That is the constant.",
     "ok": false,
     "y": "Chose the number with no letter."
    },
    {
     "t": "$-5$",
     "fb": "The sign belongs to the term $-5y$.",
     "ok": true
    },
    {
     "t": "$1$",
     "fb": "That belongs to $y^2$.",
     "ok": false,
     "y": "Read the coefficient of the square term."
    }
   ],
   "sol": [
    {
     "p": "Find the term that has $y$ to the first power, with the sign in front of it."
    },
    {
     "w": "$8 + (-5y) + y^2$",
     "r": "Write the expression as a sum of terms.",
     "rules": [
      [
       "Subtracting a number",
       "$a - b = a + (-b)$",
       "$8 - 5y = 8 + (-5y)$"
      ]
     ],
     "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
    },
    {
     "k": "At $y = 1$ the $-5y$ term takes five away."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g3-a-s-m2",
   "type": "mcq",
   "kind": "Subtracting",
   "stem": "What is $(3n - 8) - (-4n + 1)$?",
   "opts": [
    {
     "t": "$7n - 7$",
     "fb": "The $1$ is subtracted.",
     "ok": false,
     "y": "Changed only the first sign."
    },
    {
     "t": "$7n - 9$",
     "fb": "$3n + 4n - 8 - 1$.",
     "ok": true
    },
    {
     "t": "$-n - 9$",
     "fb": "Taking away $-4n$ adds $4n$.",
     "ok": false,
     "y": "Kept $-4n$ but changed the $1$."
    },
    {
     "t": "$-n - 7$",
     "fb": "Both signs in the bracket change.",
     "ok": false,
     "y": "Added $-4n$ instead of subtracting it."
    }
   ],
   "sol": [
    {
     "p": "Change every sign in the second bracket, then combine."
    },
    {
     "w": "$3n - 8 + 4n - 1 = 7n - 9$",
     "r": "Add the opposite of each term.",
     "rules": [
      [
       "Like terms",
       "$px^n + qx^n = (p + q)x^n$",
       "$3n$ and $4n$"
      ]
     ],
     "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
    },
    {
     "k": "With $n = 1$, the original is $-5 - (-3) = -2$, as is $7 - 9$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g3-a-s-m3",
   "type": "mcq",
   "kind": "Factor",
   "stem": "Which is $14c - 21d$ factored using the greatest common factor?",
   "opts": [
    {
     "t": "$7(2c - 3d)$",
     "fb": "$7$ divides $14$ and $21$.",
     "ok": true
    },
    {
     "t": "$3(c - 7d)$",
     "fb": "$3$ does not divide $14$.",
     "ok": false,
     "y": "Chose a factor of one coefficient only."
    },
    {
     "t": "$7(2c - 21d)$",
     "fb": "Both terms are divided by $7$.",
     "ok": false,
     "y": "Divided only the first term."
    },
    {
     "t": "$14c(1 - 7d)$",
     "fb": "$c$ is not in the second term.",
     "ok": false,
     "y": "Took out a letter that is not shared."
    }
   ],
   "sol": [
    {
     "p": "Find the greatest number that divides both coefficients; no letter is shared."
    },
    {
     "w": "$14c - 21d = 7(2c - 3d)$",
     "r": "Divide each term by $7$.",
     "rules": [
      [
       "Greatest common factor",
       "the greatest number, with the lowest power of each variable, that divides every term",
       "of $14$ and $21$"
      ]
     ],
     "y": "A higher power would not fit into the term that has the lowest one."
    },
    {
     "k": "Expanding returns the two original terms."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g3-a-s-m4",
   "type": "mcq",
   "kind": "Decimals",
   "stem": "What is the solution of $2.5x = -15$?",
   "opts": [
    {
     "t": "$x = 6$",
     "fb": "Unlike signs give a negative quotient.",
     "ok": false,
     "y": "Dropped the sign."
    },
    {
     "t": "$x = -37.5$",
     "fb": "Undo multiplying by dividing.",
     "ok": false,
     "y": "Multiplied by $2.5$."
    },
    {
     "t": "$x = -6$",
     "fb": "$-15 \\div 2.5 = -6$.",
     "ok": true
    },
    {
     "t": "$x = -17.5$",
     "fb": "$2.5$ multiplies $x$.",
     "ok": false,
     "y": "Subtracted $2.5$."
    }
   ],
   "sol": [
    {
     "p": "$x$ is multiplied by $2.5$, so divide both sides by it."
    },
    {
     "w": "$x = \\dfrac{-15}{2.5} = -6$",
     "r": "Divide both sides by $2.5$.",
     "rules": [
      [
       "Multiplying both sides",
       "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
       "divide by $2.5$"
      ]
     ],
     "y": "Equal amounts stay equal when both are scaled in the same way."
    },
    {
     "k": "Six lots of $2.5$ make $15$, and the sign is negative."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g3-a-s-m5",
   "type": "mcq",
   "kind": "Two steps",
   "stem": "What is the solution of $\\dfrac{m + 9}{2} = -4$?",
   "opts": [
    {
     "t": "$m = 1$",
     "fb": "The product $2 \\times (-4)$ is negative.",
     "ok": false,
     "y": "Lost the sign of $-4$."
    },
    {
     "t": "$m = -26$",
     "fb": "Multiply by $2$, then subtract $9$.",
     "ok": false,
     "y": "Multiplied by $9$ instead."
    },
    {
     "t": "$m = -1$",
     "fb": "Undo the division first.",
     "ok": false,
     "y": "Subtracted $9$ before multiplying by $2$."
    },
    {
     "t": "$m = -17$",
     "fb": "$m + 9 = -8$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The whole of $m + 9$ is halved, so double both sides before anything else."
    },
    {
     "w": "$m + 9 = -8$",
     "r": "Multiply both sides by $2$.",
     "rules": [
      [
       "Multiplying both sides",
       "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
       "$c = 2$"
      ]
     ],
     "y": "Equal amounts stay equal when both are scaled in the same way."
    },
    {
     "w": "$m = -17$",
     "r": "Subtract $9$ from both sides.",
     "rules": [
      [
       "Balancing an equation",
       "if $a = b$, then $a + c = b + c$, and the same for subtracting",
       "subtract $9$"
      ]
     ],
     "y": "A balance stays level when the same weight is added to or taken from both sides."
    },
    {
     "k": "Half of $-8$ is $-4$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "g3-a-s-m6",
   "type": "mcq",
   "kind": "Translate",
   "stem": "Five times a number, increased by $12$, is $-3$. What is the number?",
   "opts": [
    {
     "t": "$-\\dfrac{9}{5}$",
     "fb": "Subtract $12$ before dividing.",
     "ok": false,
     "y": "Moved $12$ the wrong way."
    },
    {
     "t": "$3$",
     "fb": "$5n = -15$.",
     "ok": false,
     "y": "Lost the sign when dividing."
    },
    {
     "t": "$-15$",
     "fb": "Divide by $5$ too.",
     "ok": false,
     "y": "Stopped after subtracting."
    },
    {
     "t": "$-3$",
     "fb": "$5n + 12 = -3$ gives $n = -3$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Write the sentence as an equation, then undo two operations."
    },
    {
     "w": "$5n + 12 = -3$",
     "r": "Translate the words."
    },
    {
     "w": "$n = -3$",
     "r": "Subtract $12$, then divide by $5$.",
     "rules": [
      [
       "Balancing an equation",
       "if $a = b$, then $a + c = b + c$, and the same for subtracting",
       "subtract $12$"
      ]
     ],
     "y": "A balance stays level when the same weight is added to or taken from both sides."
    },
    {
     "k": "Five times minus three is minus fifteen, and adding twelve gives minus three."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "g3-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Area of a flower bed",
   "stem": "An expression for the area of a flower bed, in square meters, is $12x + 7 - 4x - 2x + 3$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Simplify it.",
     "sol": [
      {
       "p": "Group the $x$ terms and the numbers."
      },
      {
       "w": "$(12x - 4x - 2x) + (7 + 3)$",
       "r": "Put like terms together.",
       "m": "M1"
      },
      {
       "w": "$6x + 10$",
       "r": "Combine each group.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "the three $x$ terms"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "At $x = 1$ the original is $16$, which matches $6 + 10$."
      }
     ],
     "ans": "$6x + 10$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area when $x = 1.5$ m.",
     "sol": [
      {
       "p": "Use the short form."
      },
      {
       "w": "$6(1.5) + 10$",
       "r": "Substitute $x = 1.5$.",
       "m": "M1"
      },
      {
       "w": "$19$ m²",
       "r": "Multiply and add.",
       "m": "A1"
      },
      {
       "k": "The first form gives $18 + 7 - 6 - 3 + 3 = 19$ as well."
      }
     ],
     "ans": "$19$ m²"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g3-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Money in two jars",
   "stem": "Jar A holds $4x + 7$ coins and jar B holds $x + 15$ coins.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an expression for the number of coins in both jars.",
     "sol": [
      {
       "p": "Both amounts are added."
      },
      {
       "w": "$(4x + 7) + (x + 15)$",
       "r": "Add the two expressions.",
       "m": "M1"
      },
      {
       "w": "$5x + 22$",
       "r": "Combine like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$4x$ and $1x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "If $x = 2$, the jars hold $15$ and $17$, and $32 = 5(2) + 22$."
      }
     ],
     "ans": "$5x + 22$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write an expression for how many more coins jar A holds than jar B.",
     "sol": [
      {
       "p": "Take jar B away from jar A."
      },
      {
       "w": "$4x + 7 - x - 15$",
       "r": "Subtract every term of jar B.",
       "m": "M1"
      },
      {
       "w": "$3x - 8$",
       "r": "Combine like terms.",
       "m": "A1",
       "rules": [
        [
         "Subtracting a number",
         "$a - b = a + (-b)$",
         "each term of $x + 15$"
        ]
       ],
       "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
      },
      {
       "k": "When $x = 10$, A has $47$ and B has $25$, a gap of $22$."
      }
     ],
     "ans": "$3x - 8$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g3-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Rows of chairs",
   "stem": "There are $36a + 24$ chairs set out in $12$ equal rows.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the number of chairs in each row.",
     "sol": [
      {
       "p": "Equal rows mean that $12$ is a factor of the total."
      },
      {
       "f": "[[area ? ? | 12 | 36a 24]]",
       "c": "Twelve rows make one side of the rectangle. The other side is the number in a row."
      },
      {
       "w": "$36a + 24 = 12(3a + 2)$",
       "r": "Factor out $12$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "of $36$ and $24$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$3a + 2$",
       "r": "Read the bracket.",
       "m": "A1"
      },
      {
       "k": "Twelve rows of $3a + 2$ give back every chair."
      }
     ],
     "ans": "$3a + 2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the number of rows and chairs per row if each row holds $3a + 2 = 20$.",
     "sol": [
      {
       "p": "Solve for $a$ to find the total."
      },
      {
       "w": "$a = 6$",
       "r": "Subtract $2$ from both sides and divide by $3$.",
       "m": "M1"
      },
      {
       "w": "$12$ rows of $20$, $240$ chairs",
       "r": "Find the total.",
       "m": "A1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "subtract $2$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "k": "The expression $36(6) + 24$ is $240$."
      }
     ],
     "ans": "$12$ rows of $20$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g3-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Changing temperature",
   "stem": "The temperature falls $6.5^\\circ$C to reach $-2^\\circ$C.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write and solve an equation for the starting temperature $t$.",
     "sol": [
      {
       "p": "The start minus the fall equals the end."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −4 | seg 1.2,-0.15 1.2,0.15 | name 1.2,-0.65 −3 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 −2 | seg 3.6,-0.15 3.6,0.15 | name 3.6,-0.65 −1 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 0 | seg 6,-0.15 6,0.15 | name 6,-0.65 1 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 2 | seg 8.4,-0.15 8.4,0.15 | name 8.4,-0.65 3 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 4 | seg 10.8,-0.15 10.8,0.15 | name 10.8,-0.65 5 | seg 12,-0.15 12,0.15 | name 12,-0.65 6 | arr 10.2,0.75 2.4,0.75 | name 6.3,1.25 −6.5 | dot 10.2,0 | name 10.2,-1.4 t | dot 2.4,0]]",
       "c": "The fall starts at $t$ and ends at $-2$."
      },
      {
       "w": "$t - 6.5 = -2$",
       "r": "Write the change as an equation.",
       "m": "M1"
      },
      {
       "w": "$t = -2 + 6.5$",
       "r": "Add $6.5$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "add $6.5$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$t = 4.5^\\circ$C",
       "r": "Work out the sum.",
       "m": "A1"
      },
      {
       "k": "Falling $6.5$ from $4.5$ crosses zero and ends two below."
      }
     ],
     "ans": "$4.5^\\circ$C"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What equation would describe a rise of $6.5^\\circ$C from $-2^\\circ$C to $x$?",
     "sol": [
      {
       "p": "A rise adds to the start."
      },
      {
       "w": "$-2 + 6.5 = x$",
       "r": "Add the rise to the start.",
       "m": "A1"
      },
      {
       "k": "It gives $x = 4.5$, the starting value found in (a)."
      }
     ],
     "ans": "$-2 + 6.5 = x$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g3-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Movie club",
   "stem": "A club charges a $\\$25$ joining fee and $\\$3.50$ for each movie. Lee has paid $\\$67$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write and solve an equation for the number of movies $n$.",
     "sol": [
      {
       "p": "Separate the one-off fee from the repeating charge."
      },
      {
       "f": "[[geo auto 290 90 | poly 0,0 4,0 4,1.2 0,1.2 | name 2,0.6 25 | part 4,0 10.5,0 10.5,1.2 4,1.2 | name 7.25,0.6 3.50 × n | dim 0,1.2 10.5,1.2 67 | seg 5.25,2.431 5.25,2.431]]",
       "c": ""
      },
      {
       "w": "$25 + 3.5n = 67$",
       "r": "Write the total as an equation.",
       "m": "M1"
      },
      {
       "w": "$3.5n = 42$",
       "r": "Subtract the joining fee.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "subtract $25$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$n = 12$",
       "r": "Divide by $3.5$.",
       "m": "A1"
      },
      {
       "k": "Twelve movies cost $42$ dollars, plus the fee of $25$."
      }
     ],
     "ans": "$12$ movies"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What would Lee have paid for $20$ movies?",
     "sol": [
      {
       "p": "Substitute into the left side."
      },
      {
       "w": "$\\$95$",
       "r": "Work out $25 + 3.5 \\times 20$.",
       "m": "A1"
      },
      {
       "k": "The extra eight movies add $28$ dollars to $67$."
      }
     ],
     "ans": "$\\$95$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "g3-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Triangle sides",
   "stem": "The sides of a triangle are $x$, $x + 3$ and $2x$ centimeters. The perimeter is $43$ cm.\n\n[[geo auto 260 150 | poly 0,0 8,0 2.2,3.4 | side 8,0 0,0 2x | side 0,0 2.2,3.4 x | side 2.2,3.4 8,0 x + 3]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write and solve an equation for $x$.",
     "sol": [
      {
       "p": "The perimeter is the sum of the three sides."
      },
      {
       "w": "$x + (x + 3) + 2x = 43$",
       "r": "Add the three sides.",
       "m": "M1"
      },
      {
       "w": "$4x + 3 = 43$",
       "r": "Combine like terms.",
       "m": "M1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$x$, $x$ and $2x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$x = 10$",
       "r": "Subtract $3$, then divide by $4$.",
       "m": "A1"
      },
      {
       "k": "Sides of $10$, $13$ and $20$ add to $43$."
      }
     ],
     "ans": "$x = 10$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the longest side and check that the triangle can be made.",
     "sol": [
      {
       "p": "Compare the two shorter sides with the longest."
      },
      {
       "w": "Longest $20$ cm",
       "r": "Evaluate $2x$.",
       "m": "A1"
      },
      {
       "w": "$10 + 13 > 20$, so it can",
       "r": "Compare the two shorter sides with the longest.",
       "m": "R1",
       "rules": [
        [
         "Triangle inequality",
         "three lengths make a triangle only when the two shorter ones add to more than the longest",
         "sides $10$, $13$ and $20$"
        ]
       ],
       "y": "If they add to less, the two shorter sides cannot reach each other across the longest one."
      },
      {
       "k": "The two short sides overshoot the long one by $3$ cm."
      }
     ],
     "ans": "$20$ cm; yes"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "g3-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A garden bed",
   "stem": "A rectangular garden has length $2x + 6$ m and width $x$ m.\n\n[[geo auto 260 170 | poly 0,0 7,0 7,4 0,4 | side 7,0 0,0 2x + 6 | side 7,4 7,0 x]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the perimeter in simplest form.",
     "sol": [
      {
       "p": "Add two lengths and two widths."
      },
      {
       "w": "$2(2x + 6) + 2x$",
       "r": "Write the sum of the sides.",
       "m": "M1"
      },
      {
       "w": "$6x + 12$",
       "r": "Expand and combine.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2(2x + 6)$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "For $x = 1$ the sides are $8$ and $1$, a perimeter of $18$."
      }
     ],
     "ans": "$6x + 12$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Factor the perimeter completely.",
     "sol": [
      {
       "p": "Both terms share a number."
      },
      {
       "w": "$6(x + 2)$",
       "r": "Take out the greatest common factor $6$.",
       "m": "M1"
      },
      {
       "w": "Six sections of $x + 2$ m",
       "r": "Describe what the factors mean.",
       "m": "A1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "of $6$ and $12$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "k": "Expanding $6(x + 2)$ gives the same perimeter."
      }
     ],
     "ans": "$6(x + 2)$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A fence $48$ m long goes round it exactly. Find the width and the area.",
     "sol": [
      {
       "p": "Set the perimeter equal to the fence and solve, then multiply the sides."
      },
      {
       "w": "$6(x + 2) = 48$ gives $x = 6$",
       "r": "Divide by $6$, then subtract $2$.",
       "m": "M1",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "divide by $6$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "w": "Length $18$ m",
       "r": "Evaluate $2x + 6$.",
       "m": "M1"
      },
      {
       "w": "Area $108$ m²",
       "r": "Multiply $18$ by $6$.",
       "m": "A1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = 18$, $w = 6$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "k": "The fence is $2 \\times 18 + 2 \\times 6$, which is $48$."
      }
     ],
     "ans": "$6$ m wide, $108$ m²"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    2,
    3
   ],
   "calc": false
  },
  {
   "id": "g3-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Two bike rentals",
   "stem": "Rental P costs $\\$6$ plus $\\$2.50$ per hour. Rental Q costs $\\$3.50$ per hour with no fee.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the cost of $4$ hours at each.",
     "sol": [
      {
       "p": "Substitute four hours into both costs."
      },
      {
       "w": "P: $6 + 2.5 \\times 4 = 16$",
       "r": "Add the fee and the hourly cost.",
       "m": "M1"
      },
      {
       "w": "Q: $3.5 \\times 4 = 14$",
       "r": "Multiply the hourly rate.",
       "m": "A1",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "multiply before adding"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "k": "P is two dollars dearer for a short ride."
      }
     ],
     "ans": "P $\\$16$, Q $\\$14$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "For how many hours do they cost the same?",
     "sol": [
      {
       "p": "Let $h$ be the number of hours, write each cost, and set them equal."
      },
      {
       "w": "$6 + 2.5h = 3.5h$",
       "r": "Set the two costs equal.",
       "m": "M1"
      },
      {
       "w": "$6 = h$",
       "r": "Subtract $2.5h$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "subtract $2.5h$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$6$ hours",
       "r": "State the time.",
       "m": "A1"
      },
      {
       "k": "Both cost $\\$21$ after six hours."
      }
     ],
     "ans": "$6$ hours"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Which is cheaper for $9$ hours, and by how much?",
     "sol": [
      {
       "p": "Evaluate both at nine hours."
      },
      {
       "w": "$28.50$ for P and $31.50$ for Q",
       "r": "Substitute nine hours into each cost.",
       "m": "M1"
      },
      {
       "w": "P, by $\\$3$",
       "r": "Compare the two amounts.",
       "m": "A1"
      },
      {
       "k": "Beyond six hours, P pulls ahead by a dollar each hour."
      }
     ],
     "ans": "P by $\\$3$"
    }
   ],
   "marks": 7,
   "pages": [
    4,
    5
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "g3-b-s-m1",
   "type": "mcq",
   "kind": "Evaluate",
   "stem": "Which value of $p$ makes $2p^2 - p$ equal to $10$?",
   "opts": [
    {
     "t": "$p = 5$",
     "fb": "That gives $45$.",
     "ok": false,
     "y": "Took the equation as $2p = 10$."
    },
    {
     "t": "$p = -5$",
     "fb": "That gives $55$.",
     "ok": false,
     "y": "Divided $10$ by $2$ and changed the sign."
    },
    {
     "t": "$p = 2$",
     "fb": "That gives $6$.",
     "ok": false,
     "y": "Forgot that subtracting a negative adds."
    },
    {
     "t": "$p = -2$",
     "fb": "$2(4) - (-2) = 10$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Test each value, using brackets around negatives."
    },
    {
     "w": "$2(-2)^2 - (-2) = 8 + 2 = 10$",
     "r": "Substitute $p = -2$.",
     "rules": [
      [
       "Order of operations",
       "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
       "power first, then the products"
      ]
     ],
     "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
    },
    {
     "k": "The positive choice $p = 2$ gives only six."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g3-b-s-m2",
   "type": "mcq",
   "kind": "Missing expression",
   "stem": "$(9q + 2) - \\square = 4q - 6$. What goes in the box?",
   "opts": [
    {
     "t": "$5q - 4$",
     "fb": "Subtract $-6$ by adding $6$.",
     "ok": false,
     "y": "Added $2$ and $-6$."
    },
    {
     "t": "$5q - 8$",
     "fb": "$2 - (-6)$ is $8$.",
     "ok": false,
     "y": "Subtracted in the wrong order."
    },
    {
     "t": "$5q + 8$",
     "fb": "$(9q + 2) - (4q - 6)$.",
     "ok": true
    },
    {
     "t": "$13q - 4$",
     "fb": "The box is the difference.",
     "ok": false,
     "y": "Added the two expressions."
    }
   ],
   "sol": [
    {
     "p": "The box is what you take away to get from the first to the last."
    },
    {
     "w": "$9q + 2 - 4q + 6 = 5q + 8$",
     "r": "Subtract the result from the starting expression.",
     "rules": [
      [
       "Like terms",
       "$px^n + qx^n = (p + q)x^n$",
       "$9q$ and $-4q$"
      ]
     ],
     "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
    },
    {
     "k": "Taking $5q + 8$ from $9q + 2$ leaves $4q - 6$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g3-b-s-m3",
   "type": "mcq",
   "kind": "Negative factor",
   "stem": "Which is equal to $-10w - 35$?",
   "opts": [
    {
     "t": "$5(2w + 7)$",
     "fb": "That is positive.",
     "ok": false,
     "y": "Took out a positive factor and lost the signs."
    },
    {
     "t": "$-5(2w + 7)$",
     "fb": "$-5 \\times 2w = -10w$ and $-5 \\times 7 = -35$.",
     "ok": true
    },
    {
     "t": "$-5(2w - 7)$",
     "fb": "That gives $+35$.",
     "ok": false,
     "y": "Kept the minus sign inside the bracket."
    },
    {
     "t": "$-10(w + 35)$",
     "fb": "$35$ is not divided.",
     "ok": false,
     "y": "Divided only the first term."
    }
   ],
   "sol": [
    {
     "p": "A negative factor changes the sign of each term inside."
    },
    {
     "w": "$-10w - 35 = -5(2w + 7)$",
     "r": "Divide each term by $-5$.",
     "rules": [
      [
       "Signs in a quotient",
       "same signs give a positive quotient, different signs a negative one",
       "both negative"
      ]
     ],
     "y": "Division undoes multiplication, so the signs follow the same pattern."
    },
    {
     "k": "Expanding the answer gives two negative terms."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g3-b-s-m4",
   "type": "mcq",
   "kind": "Fractions",
   "stem": "What is the solution of $u + \\dfrac35 = -\\dfrac{1}{10}$?",
   "opts": [
    {
     "t": "$u = -\\dfrac{7}{10}$",
     "fb": "$-\\dfrac{1}{10} - \\dfrac{6}{10}$.",
     "ok": true
    },
    {
     "t": "$u = -\\dfrac{4}{15}$",
     "fb": "Use a common denominator.",
     "ok": false,
     "y": "Subtracted tops and bottoms."
    },
    {
     "t": "$u = \\dfrac12$",
     "fb": "Subtract $\\dfrac35$, do not add it.",
     "ok": false,
     "y": "Added $\\dfrac35$ to both sides."
    },
    {
     "t": "$u = \\dfrac{7}{10}$",
     "fb": "Both amounts are to the left.",
     "ok": false,
     "y": "Lost the sign."
    }
   ],
   "sol": [
    {
     "p": "Take $\\dfrac35$ away from both sides, working in tenths."
    },
    {
     "w": "$u = -\\dfrac{1}{10} - \\dfrac{6}{10} = -\\dfrac{7}{10}$",
     "r": "Subtract $\\dfrac35$ from both sides.",
     "rules": [
      [
       "Balancing an equation",
       "if $a = b$, then $a + c = b + c$, and the same for subtracting",
       "subtract $\\dfrac35$"
      ]
     ],
     "y": "A balance stays level when the same weight is added to or taken from both sides."
    },
    {
     "k": "Adding three fifths returns minus one tenth."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g3-b-s-m5",
   "type": "mcq",
   "kind": "Which equation",
   "stem": "Which equation has the solution $x = -4$?",
   "opts": [
    {
     "t": "$7 - 3x = 19$",
     "fb": "$7 + 12 = 19$.",
     "ok": true
    },
    {
     "t": "$3x + 7 = 19$",
     "fb": "That needs $x = 4$.",
     "ok": false,
     "y": "Forgot the sign of $-4$."
    },
    {
     "t": "$\\dfrac{x}{2} - 2 = 0$",
     "fb": "That needs $x = 4$.",
     "ok": false,
     "y": "Missed a negative sign."
    },
    {
     "t": "$2(x - 1) = 6$",
     "fb": "That needs $x = 4$.",
     "ok": false,
     "y": "Used $x = 4$ to check."
    }
   ],
   "sol": [
    {
     "p": "Put $-4$ into each equation and see which holds."
    },
    {
     "w": "$7 - 3(-4) = 19$",
     "r": "Substitute $x = -4$.",
     "rules": [
      [
       "Solution of an equation",
       "a value that makes both sides equal",
       ""
      ]
     ],
     "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
    },
    {
     "k": "Subtracting three negative fours adds twelve."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "g3-b-s-m6",
   "type": "mcq",
   "kind": "Sentence",
   "stem": "Twenty is eight less than a quarter of a number. Which equation says this?",
   "opts": [
    {
     "t": "$8 - \\dfrac{n}{4} = 20$",
     "fb": "\"Less than\" takes eight from the quarter.",
     "ok": false,
     "y": "Reversed the subtraction."
    },
    {
     "t": "$\\dfrac{n - 8}{4} = 20$",
     "fb": "Only the number is divided.",
     "ok": false,
     "y": "Subtracted before dividing."
    },
    {
     "t": "$\\dfrac{n}{4} - 8 = 20$",
     "fb": "A quarter of the number, take away eight.",
     "ok": true
    },
    {
     "t": "$4n - 8 = 20$",
     "fb": "A quarter means divide.",
     "ok": false,
     "y": "Multiplied by four."
    }
   ],
   "sol": [
    {
     "p": "Write \"a quarter of a number\", then take eight from it."
    },
    {
     "w": "$\\dfrac{n}{4} - 8 = 20$",
     "r": "Translate the sentence."
    },
    {
     "k": "The number $112$ works: $28 - 8 = 20$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "g3-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Is it equal?",
   "stem": "Ada writes $2(5r - 4) - 3r$ and $7r - 4$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Are they equal for every $r$? Show your work.",
     "sol": [
      {
       "p": "Simplify the first one and compare term by term."
      },
      {
       "w": "$10r - 8 - 3r$",
       "r": "Expand the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2(5r - 4)$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$7r - 8$",
       "r": "Combine the $r$ terms.",
       "m": "A1"
      },
      {
       "w": "No, the constants differ",
       "r": "Compare with $7r - 4$.",
       "m": "R1"
      },
      {
       "k": "At $r = 0$ they give $-8$ and $-4$."
      }
     ],
     "ans": "No"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What number added to $7r - 8$ gives $7r - 4$?",
     "sol": [
      {
       "p": "Only the constants differ."
      },
      {
       "w": "$4$",
       "r": "Find the gap between $-8$ and $-4$.",
       "m": "A1"
      },
      {
       "k": "Adding four moves minus eight to minus four."
      }
     ],
     "ans": "$4$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g3-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A trip",
   "stem": "A car goes $5y - 3$ km on Monday and $8y + 10$ km on Tuesday.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the total distance.",
     "sol": [
      {
       "p": "Add the two expressions."
      },
      {
       "w": "$(5y - 3) + (8y + 10)$",
       "r": "Write the sum.",
       "m": "M1"
      },
      {
       "w": "$13y + 7$",
       "r": "Combine like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$5y$ and $8y$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "With $y = 2$ the days are $7$ and $26$, a total of $33$."
      }
     ],
     "ans": "$13y + 7$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How much farther did it go on Tuesday?",
     "sol": [
      {
       "p": "Tuesday take Monday."
      },
      {
       "w": "$8y + 10 - 5y + 3$",
       "r": "Change the signs of Monday's terms.",
       "m": "M1"
      },
      {
       "w": "$3y + 13$",
       "r": "Combine the terms that are alike.",
       "m": "A1",
       "rules": [
        [
         "Subtracting a number",
         "$a - b = a + (-b)$",
         "each term of $5y - 3$"
        ]
       ],
       "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
      },
      {
       "k": "When $y = 5$, Tuesday is $50$ and Monday $22$, a gap of $28$."
      }
     ],
     "ans": "$3y + 13$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g3-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Two parts",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Factor $\\dfrac14 s + 3$ using $\\dfrac14$.",
     "sol": [
      {
       "p": "Divide each term by a quarter."
      },
      {
       "w": "$\\dfrac14 s + 3 = \\dfrac14 (s + 12)$",
       "r": "Divide $3$ by $\\dfrac14$.",
       "m": "M1",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$3 \\div \\dfrac14$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "w": "$\\dfrac14 (s + 12)$",
       "r": "Write the factored form.",
       "m": "A1"
      },
      {
       "k": "A quarter of twelve is three."
      }
     ],
     "ans": "$\\dfrac14 (s + 12)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A square's area is $\\dfrac14 s + 3$ m² when $s = 24$. Find the side.",
     "sol": [
      {
       "p": "Evaluate, then find the number that squares to it."
      },
      {
       "w": "$\\dfrac14 (36) = 9$",
       "r": "Put $s = 24$ into the factored form.",
       "m": "M1"
      },
      {
       "w": "$3$ m",
       "r": "Take the side that squares to $9$.",
       "m": "A1"
      },
      {
       "k": "A $3$ m square has area $9$ m²."
      }
     ],
     "ans": "$3$ m"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g3-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Water used",
   "stem": "After $\\dfrac{3}{8}$ of a tank is used, $45$ liters are left.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write and solve an equation for the full capacity $c$.",
     "sol": [
      {
       "p": "What is left is $\\dfrac58$ of the tank."
      },
      {
       "f": "[[geo auto 300 100 | poly 0,0 4.2,0 4.2,1.2 0,1.2 | name 2.1,0.6 3/8 used | part 4.2,0 11.2,0 11.2,1.2 4.2,1.2 | name 7.7,0.6 5/8 left: 45 | dim 0,1.2 11.2,1.2 c | seg 5.6,2.469 5.6,2.469]]",
       "c": "If $\\frac38$ is used, $\\frac58$ is left."
      },
      {
       "w": "$\\dfrac58 c = 45$",
       "r": "Write the remaining share as an equation.",
       "m": "M1"
      },
      {
       "w": "$c = 45 \\times \\dfrac85$",
       "r": "Multiply by the reciprocal.",
       "m": "M1",
       "rules": [
        [
         "Reciprocal",
         "the reciprocal of $\\dfrac{a}{b}$ is $\\dfrac{b}{a}$, and their product is $1$",
         "of $\\dfrac58$"
        ]
       ],
       "y": "$\\dfrac{a}{b} \\cdot \\dfrac{b}{a} = \\dfrac{ab}{ab}$, and a number over itself is $1$."
      },
      {
       "w": "$c = 72$ liters",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Five eighths of $72$ is $45$."
      }
     ],
     "ans": "$72$ liters"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How much was used?",
     "sol": [
      {
       "p": "Take what is left from the whole."
      },
      {
       "w": "$27$ liters",
       "r": "Subtract $45$ from $72$.",
       "m": "A1"
      },
      {
       "k": "It is $\\dfrac38$ of $72$."
      }
     ],
     "ans": "$27$ liters"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g3-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A shared dinner",
   "stem": "Four friends split a bill after a $\\$6$ discount. Each pays $\\$14.50$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write and solve an equation for the bill $b$ before the discount.",
     "sol": [
      {
       "p": "The discount comes off first, then the rest is shared."
      },
      {
       "f": "[[geo auto 300 90 | part 0,0 2.3,0 2.3,1.2 0,1.2 | name 1.15,0.6 14.50 | part 2.3,0 4.6,0 4.6,1.2 2.3,1.2 | name 3.45,0.6 14.50 | part 4.6,0 6.9,0 6.9,1.2 4.6,1.2 | name 5.75,0.6 14.50 | part 6.9,0 9.2,0 9.2,1.2 6.9,1.2 | name 8.05,0.6 14.50 | poly 9.2,0 10.4,0 10.4,1.2 9.2,1.2 | name 9.8,0.6 6 | dim 0,1.2 10.4,1.2 b | seg 5.2,2.409 5.2,2.409]]",
       "c": "The four payments and the discount make the whole bill."
      },
      {
       "w": "$\\dfrac{b - 6}{4} = 14.5$",
       "r": "Write the payment of one friend.",
       "m": "M1"
      },
      {
       "w": "$b - 6 = 58$",
       "r": "Multiply both sides by $4$.",
       "m": "M1",
       "rules": [
        [
         "Multiplying both sides",
         "if $a = b$, then $ac = bc$, and the same for dividing by a number that is not $0$",
         "$c = 4$"
        ]
       ],
       "y": "Equal amounts stay equal when both are scaled in the same way."
      },
      {
       "w": "$b = 64$",
       "r": "Add $6$.",
       "m": "A1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "add $6$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "k": "Sixty-four less six is $58$, and a quarter of that is $14.50$."
      }
     ],
     "ans": "$\\$64$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What fraction of the original bill did the discount take?",
     "sol": [
      {
       "p": "Compare the discount with the bill."
      },
      {
       "w": "$\\dfrac{3}{32}$",
       "r": "Write $\\dfrac{6}{64}$ in lowest terms.",
       "m": "A1"
      },
      {
       "k": "Six dollars is just under a tenth of sixty-four."
      }
     ],
     "ans": "$\\dfrac{3}{32}$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "g3-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Books on shelves",
   "stem": "A shelf holds $12$ books fewer than twice the number on a second shelf. Together they hold $60$.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write and solve an equation for the number on the second shelf.",
     "sol": [
      {
       "p": "Name the second shelf $n$ and write the first shelf from it."
      },
      {
       "f": "[[geo auto 290 110 | part 0,0 3.5,0 3.5,1.2 0,1.2 | name 1.75,0.6 n | name -1.31,0.6 second | poly 0,-1.75 3.5,-1.75 3.5,-0.55 0,-0.55 | name 1.75,-1.15 n | poly 3.5,-1.75 5.9,-1.75 5.9,-0.55 3.5,-0.55 | name 4.7,-1.15 n − 12 | name -1.31,-1.15 first]]",
       "c": "Both shelves together hold $60$ books."
      },
      {
       "w": "$n + (2n - 12) = 60$",
       "r": "Let $n$ be the second shelf and add both shelves.",
       "m": "M1"
      },
      {
       "w": "$3n - 12 = 60$",
       "r": "Combine like terms.",
       "m": "M1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$n$ and $2n$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$n = 24$",
       "r": "Add $12$, then divide by $3$.",
       "m": "A1"
      },
      {
       "k": "Shelves of $36$ and $24$ total $60$."
      }
     ],
     "ans": "$24$ books"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many books must move to make the shelves equal?",
     "sol": [
      {
       "p": "Half of the difference moves from the fuller shelf."
      },
      {
       "w": "$36 - 24 = 12$",
       "r": "Find the difference.",
       "m": "M1"
      },
      {
       "w": "$6$ books",
       "r": "Move half of it.",
       "m": "A1"
      },
      {
       "k": "After moving six, both shelves hold thirty."
      }
     ],
     "ans": "$6$ books"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "g3-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A number machine",
   "stem": "A machine takes $x$, doubles it, subtracts $4$ and then adds the original number.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the output in simplest form.",
     "sol": [
      {
       "p": "Track what happens to $x$ step by step."
      },
      {
       "w": "$(2x - 4) + x$",
       "r": "Write each step.",
       "m": "M1"
      },
      {
       "w": "$3x - 4$",
       "r": "Combine like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$2x$ and $x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Put in $5$: $10 - 4 + 5 = 11$, and $15 - 4 = 11$."
      }
     ],
     "ans": "$3x - 4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A second machine outputs $3x + 8$. How much more is it than the first?",
     "sol": [
      {
       "p": "Subtract the first output from the second."
      },
      {
       "w": "$(3x + 8) - (3x - 4)$",
       "r": "Write the difference.",
       "m": "M1",
       "rules": [
        [
         "Subtracting a number",
         "$a - b = a + (-b)$",
         "each term of $3x - 4$"
        ]
       ],
       "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
      },
      {
       "w": "$12$",
       "r": "The $x$ terms cancel.",
       "m": "A1"
      },
      {
       "k": "At any input the gap stays twelve, such as at zero: $8 - (-4)$."
      }
     ],
     "ans": "$12$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The second output can be written as a factor times a bracket when $x$ is replaced by $2y - \\dfrac83$. Show that it equals $6y$.",
     "sol": [
      {
       "p": "Substitute the expression for $x$ and simplify."
      },
      {
       "w": "$3\\left(2y - \\dfrac83\\right) + 8$",
       "r": "Replace $x$ with the expression.",
       "m": "M1"
      },
      {
       "w": "$6y - 8 + 8$",
       "r": "Expand the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$3\\left(2y - \\dfrac83\\right)$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$6y$",
       "r": "The constants cancel.",
       "m": "A1"
      },
      {
       "k": "With $y = 1$ the input is $-\\dfrac23$ and the output is $6$."
      }
     ],
     "ans": "$6y$"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    2,
    3
   ],
   "calc": false
  },
  {
   "id": "g3-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Saving for a bike",
   "stem": "A bike costs $\\$180$. Tom has $\\$36$ and saves $\\$12$ a week.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write and solve an equation for the number of weeks $w$.",
     "sol": [
      {
       "p": "Savings plus weekly amounts reach the price."
      },
      {
       "f": "[[geo auto 290 90 | poly 0,0 2.4,0 2.4,1.2 0,1.2 | name 1.2,0.6 36 | part 2.4,0 11,0 11,1.2 2.4,1.2 | name 6.7,0.6 12 × w | dim 0,1.2 11,1.2 180 | seg 5.5,2.49 5.5,2.49]]",
       "c": ""
      },
      {
       "w": "$36 + 12w = 180$",
       "r": "Write the equation.",
       "m": "M1"
      },
      {
       "w": "$w = 12$",
       "r": "Subtract $36$ and divide by $12$.",
       "m": "A1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "subtract $36$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "k": "Twelve weeks bring $144$, which with $36$ makes $180$."
      }
     ],
     "ans": "$12$ weeks"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The shop takes $\\dfrac{1}{6}$ off the price. How many weeks now?",
     "sol": [
      {
       "p": "Find the new price first, then solve again."
      },
      {
       "w": "$\\dfrac56 \\times 180 = 150$",
       "r": "Find the sale price.",
       "m": "M1",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "$\\dfrac56$ of $180$"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "w": "$12w = 114$",
       "r": "Subtract what Tom has.",
       "m": "M1"
      },
      {
       "w": "$w = 9.5$, so $10$ weeks",
       "r": "Round up to a whole week.",
       "m": "A1"
      },
      {
       "k": "After nine weeks he has $144$, still short of $150$."
      }
     ],
     "ans": "$10$ weeks"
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
