window.UNITS=window.UNITS||{};
window.UNITS.a3={
 "id": "a3",
 "no": 3,
 "title": "Counting Techniques and Probability Distributions",
 "pages": [
  {
   "n": 1,
   "title": "Factorials",
   "skills": "3.01",
   "topic": "Counting",
   "uses": [],
   "goal": "Evaluate factorials and simplify expressions that contain them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does $6!$ mean?",
     "opts": [
      {
       "t": "$6^6$",
       "fb": "The factors go down by $1$ each time.",
       "ok": false,
       "y": "Kept the factor the same instead of counting down."
      },
      {
       "t": "$6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1$",
       "fb": "Multiply all the whole numbers from $6$ down to $1$.",
       "ok": true
      },
      {
       "t": "$6 \\times 1$",
       "fb": "Every whole number between $6$ and $1$ is included.",
       "ok": false,
       "y": "Multiplied only the two end numbers."
      },
      {
       "t": "$6 + 5 + 4 + 3 + 2 + 1$",
       "fb": "A factorial is a product, not a sum.",
       "ok": false,
       "y": "Turned the factorial into a sum."
      }
     ],
     "sol": [
      {
       "p": "A factorial is a product that counts down to $1$, so write it out."
      },
      {
       "f": "[[geo auto 260 70 | part 0,0 1.4,0 1.4,1.2 0,1.2 | name 0.7,0.6 6 | part 1.7,0 3.1,0 3.1,1.2 1.7,1.2 | name 2.4,0.6 5 | part 3.4,0 4.8,0 4.8,1.2 3.4,1.2 | name 4.1,0.6 4 | part 5.1,0 6.5,0 6.5,1.2 5.1,1.2 | name 5.8,0.6 3 | part 6.8,0 8.2,0 8.2,1.2 6.8,1.2 | name 7.5,0.6 2 | part 8.5,0 9.9,0 9.9,1.2 8.5,1.2 | name 9.2,0.6 1 | tag 4.95,1.2 n n = 6 places]]",
       "c": "Let $n$ be the number of places. Six places in a line: $6$ choices for the first place, then $5$, and so on."
      },
      {
       "w": "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
       "r": "Start from the definition.",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         ""
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
      },
      {
       "w": "$6! = 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 720$",
       "r": "Use $6$ for the starting number."
      },
      {
       "k": "Since $5!$ is $120$, six times that is $720$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $\\dfrac{10!}{5!}$?",
     "opts": [
      {
       "t": "$120$",
       "fb": "This is $5!$. The factors from $10$ down to $6$ are left.",
       "ok": false,
       "y": "Treated the leftover product as another factorial."
      },
      {
       "t": "$252$",
       "fb": "This also divides by another $5!$.",
       "ok": false,
       "y": "Cancelled the smaller factorial twice."
      },
      {
       "t": "$30\\,240$",
       "fb": "$10 \\cdot 9 \\cdot 8 \\cdot 7 \\cdot 6$ is left after $5!$ cancels.",
       "ok": true
      },
      {
       "t": "$2$",
       "fb": "Factorials do not divide like the numbers inside them.",
       "ok": false,
       "y": "Divided the numbers inside and ignored the factorial signs."
      }
     ],
     "sol": [
      {
       "p": "Write the big factorial only as far down as the small one, then cancel."
      },
      {
       "w": "$10! = 10 \\cdot 9 \\cdot 8 \\cdot 7 \\cdot 6 \\cdot 5!$",
       "r": "Stop at $5!$.",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         ""
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
      },
      {
       "w": "$\\dfrac{10 \\cdot 9 \\cdot 8 \\cdot 7 \\cdot 6 \\cdot 5!}{5!} = 10 \\cdot 9 \\cdot 8 \\cdot 7 \\cdot 6$",
       "r": "Cancel the shared factorial.",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "the factor is $5!$"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "w": "$= 30\\,240$",
       "r": "Multiply what is left."
      },
      {
       "k": "Five factors should remain, one for each number from $6$ up to $10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p1-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why is $0! = 1$ a sensible definition?",
     "opts": [
      {
       "t": "Any number with an exclamation mark is at least $1$",
       "fb": "This describes the result. It does not explain it.",
       "ok": false,
       "y": "Repeated the fact without giving a reason for it."
      },
      {
       "t": "It keeps the rule $n! = n \\cdot (n-1)!$ true when $n = 1$",
       "fb": "$1! = 1 \\cdot 0!$ must equal $1$.",
       "ok": true
      },
      {
       "t": "$0! = 0 \\times 1$",
       "fb": "That product is $0$.",
       "ok": false,
       "y": "Built a product that would give zero."
      },
      {
       "t": "It is a rounding rule",
       "fb": "Factorials are exact.",
       "ok": false,
       "y": "Treated an exact definition as an approximation."
      }
     ],
     "sol": [
      {
       "p": "A definition is sensible when it keeps an existing pattern working."
      },
      {
       "w": "$n! = n \\cdot (n - 1)!$",
       "r": "Use the step from one factorial to the next.",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         ""
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
      },
      {
       "w": "$1! = 1 \\cdot 0!$",
       "r": "Put in $n = 1$.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$n = 1$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$1 = 1 \\cdot 0!$, so $0! = 1$",
       "r": "Since $1!$ is $1$."
      },
      {
       "k": "Running the pattern down, $3! \\div 3 = 2$, then $2 \\div 2 = 1$, then $1 \\div 1 = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p1-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you start to simplify $\\dfrac{(n + 2)!}{n!}$?",
     "opts": [
      {
       "t": "Write $(n + 2)! = n! + 2!$",
       "fb": "Test $n = 1$: $3! = 6$, but $1! + 2! = 3$.",
       "ok": false,
       "y": "Split the factorial of a sum into two factorials."
      },
      {
       "t": "Write $(n + 2)! = (n + 2)\\,n!$",
       "fb": "The factor $n + 1$ is missing.",
       "ok": false,
       "y": "Skipped one of the factors on the way down."
      },
      {
       "t": "Cancel $n$ to get $2!$",
       "fb": "The $n$ in $(n+2)!$ is not a factor of the whole factorial.",
       "ok": false,
       "y": "Cancelled a number that is inside a factorial, not a factor."
      },
      {
       "t": "Write $(n + 2)! = (n + 2)(n + 1)\\,n!$",
       "fb": "Then $n!$ cancels.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Unfold the larger factorial until the smaller one appears."
      },
      {
       "w": "$(n + 2)! = (n + 2)(n + 1)\\,n!$",
       "r": "Write two factors, then stop.",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         ""
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
      },
      {
       "w": "$\\dfrac{(n + 2)(n + 1)\\,n!}{n!} = (n + 2)(n + 1)$",
       "r": "Cancel.",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "the factor is $n!$"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "k": "With $n = 1$, $3! \\div 1! = 6$, and $3 \\times 2 = 6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Evaluate by hand",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\dfrac{9!}{7!}$",
       "sol": [
        {
         "p": "Unfold the top until the bottom factorial appears."
        },
        {
         "w": "$\\dfrac{9!}{7!} = \\dfrac{9 \\cdot 8 \\cdot 7!}{7!}$",
         "r": "Write $9!$ down to $7!$.",
         "m": "M1",
         "rules": [
          [
           "Factorial",
           "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
           ""
          ]
         ],
         "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
        },
        {
         "w": "$= 9 \\cdot 8 = 72$",
         "r": "Cancel and multiply.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "the factor is $7!$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "k": "The full values are $362\\,880$ and $5040$, and $5040 \\times 72$ rebuilds the first."
        }
       ],
       "ans": "$72$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac{8!}{5! \\, 3!}$",
       "sol": [
        {
         "p": "Cancel the larger factorial on the bottom first, which leaves small numbers."
        },
        {
         "w": "$\\dfrac{8!}{5!\\,3!} = \\dfrac{8 \\cdot 7 \\cdot 6 \\cdot 5!}{5! \\cdot 3 \\cdot 2 \\cdot 1}$",
         "r": "Write $8!$ down to $5!$.",
         "m": "M1",
         "rules": [
          [
           "Factorial",
           "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
           ""
          ]
         ],
         "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
        },
        {
         "w": "$= \\dfrac{336}{6} = 56$",
         "r": "Cancel and divide.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "the factor is $5!$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "k": "The value equals $\\dbinom{8}{3}$, a whole number of groups, as it must."
        }
       ],
       "ans": "$56$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Simplify",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Simplify $\\dfrac{(n + 1)!}{(n - 1)!}$.",
       "sol": [
        {
         "p": "Write the top down to the factorial on the bottom."
        },
        {
         "w": "$\\dfrac{(n + 1)!}{(n - 1)!} = \\dfrac{(n + 1) \\cdot n \\cdot (n - 1)!}{(n - 1)!}$",
         "r": "Each factor is one less than the last.",
         "m": "M1",
         "rules": [
          [
           "Factorial",
           "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
           ""
          ]
         ],
         "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
        },
        {
         "w": "$= n(n + 1)$",
         "r": "Cancel.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "the factor is $(n - 1)!$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "k": "Trying $n = 3$ gives $24 \\div 2 = 12$, the same as $3 \\times 4$."
        }
       ],
       "ans": "$n(n + 1)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write $8! + 9!$ as a multiple of $8!$, then write $\\dfrac{8! + 9!}{7!}$ as a whole number.",
       "sol": [
        {
         "p": "Make both factorials multiples of the smaller one, so they can be added."
        },
        {
         "w": "$9! = 9 \\cdot 8!$",
         "r": "Peel off one factor.",
         "m": "M1",
         "rules": [
          [
           "Factorial",
           "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
           ""
          ]
         ],
         "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
        },
        {
         "w": "$8! + 9! = 1 \\cdot 8! + 9 \\cdot 8! = 10 \\cdot 8!$",
         "r": "Collect the two multiples.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$8!$ is the shared factor"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$\\dfrac{10 \\cdot 8!}{7!} = \\dfrac{10 \\cdot 8 \\cdot 7!}{7!} = 80$",
         "r": "Unfold once more and cancel.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "the factor is $7!$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "k": "Separately, $8! \\div 7! = 8$ and $9! \\div 7! = 72$, which add to $80$."
        }
       ],
       "ans": "$10 \\cdot 8!$ and $80$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a3-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Solve for n",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $\\dfrac{n!}{(n - 2)!} = 72$.",
       "sol": [
        {
         "p": "Cancel the factorials first, so that an ordinary quadratic is left."
        },
        {
         "w": "$\\dfrac{n(n - 1)(n - 2)!}{(n - 2)!} = n(n - 1) = 72$",
         "r": "Unfold down to $(n - 2)!$.",
         "m": "M1",
         "rules": [
          [
           "Factorial",
           "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
           ""
          ],
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "the factor is $(n - 2)!$"
          ]
         ],
         "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$.\n$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "$n^2 - n - 72 = 0$",
         "r": "Make one side zero.",
         "m": "A1"
        },
        {
         "w": "$(n - 9)(n + 8) = 0$, so $n = 9$ or $n = -8$",
         "r": "Factor the quadratic.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -9$, $q = 8$"
          ],
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "one bracket must vanish"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end.\nTwo numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$n = 9$",
         "r": "A factorial needs a whole number that is not negative.",
         "m": "A1"
        },
        {
         "n": "Check: $9 \\times 8 = 72$."
        },
        {
         "k": "Two neighboring whole numbers with product $72$ are $8$ and $9$, so the larger is $9$."
        }
       ],
       "ans": "$n = 9$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $(n + 1)! = 20 \\cdot (n - 1)!$.",
       "sol": [
        {
         "p": "Divide by the smaller factorial, which leaves a product of two numbers."
        },
        {
         "w": "$\\dfrac{(n + 1)!}{(n - 1)!} = (n + 1)n = 20$",
         "r": "Divide both sides by $(n - 1)!$.",
         "m": "M1",
         "rules": [
          [
           "Factorial",
           "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
           ""
          ]
         ],
         "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
        },
        {
         "w": "$n^2 + n - 20 = 0$, so $(n + 5)(n - 4) = 0$",
         "r": "Rearrange and factor.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 5$, $q = -4$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$n = 4$",
         "r": "Drop $-5$, which has no factorial here.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "either bracket may be zero"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "Putting it back, $5! = 120$ and $20 \\cdot 3! = 120$."
        }
       ],
       "ans": "$n = 4$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 2,
   "title": "Arrangements and permutations",
   "skills": "3.02",
   "topic": "Counting",
   "uses": [
    1
   ],
   "goal": "Count the ways to put objects in order, including with conditions and with repeated objects.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "When do you count with permutations and not combinations?",
     "opts": [
      {
       "t": "When the order matters",
       "fb": "First, second and third place are different results.",
       "ok": true
      },
      {
       "t": "When repeats are allowed",
       "fb": "Then you use powers, such as $10^4$ for a PIN.",
       "ok": false,
       "y": "Mixed up repetition with ordering."
      },
      {
       "t": "When you choose more than half of the objects",
       "fb": "The number chosen does not decide it.",
       "ok": false,
       "y": "Let the size of the group decide the method."
      },
      {
       "t": "When the objects are all different",
       "fb": "Combinations also use different objects.",
       "ok": false,
       "y": "Used a fact that is true for combinations as well."
      }
     ],
     "sol": [
      {
       "p": "Ask whether swapping two chosen objects makes a new result."
      },
      {
       "w": "Permutation: order matters. Combination: order does not",
       "r": "Compare the two ideas."
      },
      {
       "w": "Gold to Ann and silver to Bo differs from the swap",
       "r": "A new result after a swap means order counts.",
       "rules": [
        [
         "Permutations",
         "${}^{n}P_{r} = \\dfrac{n!}{(n - r)!}$",
         ""
        ]
       ],
       "y": "There are $n$ choices for the first place, one fewer for each next place, and the division cuts the product off after $r$ places."
      },
      {
       "k": "A lottery draw ignores order, and it is counted with combinations."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p2-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Seven books are placed in a row. Two of them, volumes A and B, must stand next to each other. What is a good first step?",
     "opts": [
      {
       "t": "Treat A and B as one block",
       "fb": "Then there are $6$ objects to arrange, and the block has $2$ orders.",
       "ok": true
      },
      {
       "t": "Subtract $2$ from $7!$",
       "fb": "Conditions rarely remove a small fixed number of arrangements.",
       "ok": false,
       "y": "Removed a small fixed number that does not measure the condition."
      },
      {
       "t": "Divide $7!$ by $2$",
       "fb": "This is for two identical books.",
       "ok": false,
       "y": "Halved, as if the two volumes looked identical."
      },
      {
       "t": "Arrange only the other five books",
       "fb": "The pair needs a position as well.",
       "ok": false,
       "y": "Left the two special books without a place."
      }
     ],
     "sol": [
      {
       "p": "Books that must touch can be moved around as a single object."
      },
      {
       "f": "[[geo auto 330 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 AB | plain 1.25,0 2.25,0 2.25,1 1.25,1 | plain 2.5,0 3.5,0 3.5,1 2.5,1 | plain 3.75,0 4.75,0 4.75,1 3.75,1 | plain 5,0 6,0 6,1 5,1 | plain 6.25,0 7.25,0 7.25,1 6.25,1 | tag 0.5,0 s 1 | tag 1.75,0 s 2 | tag 3,0 s 3 | tag 4.25,0 s 4 | tag 5.5,0 s 5 | tag 6.75,0 s 6]]",
       "c": "The block and the other 5 books make 6 objects to arrange. The block itself can be AB or BA."
      },
      {
       "w": "One AB block and five single books",
       "r": "Glue the pair together, leaving $6$ objects."
      },
      {
       "w": "$6! = 720$",
       "r": "Arrange the objects.",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         ""
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
      },
      {
       "w": "$6! \\times 2! = 1440$",
       "r": "Allow AB and BA inside the block.",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$6!$ orders, then $2!$ inside"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "A share of $\\tfrac{1440}{5040} = \\tfrac27$ fits: two books are neighbors in $2$ of every $7$ arrangements."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "How many different arrangements are there of the letters in LEVEL?",
     "opts": [
      {
       "t": "$3$",
       "fb": "Letters repeat, but all five positions are used.",
       "ok": false,
       "y": "Counted the kinds of letter instead of the positions."
      },
      {
       "t": "$120$",
       "fb": "Swapping the two Ls does not make a new arrangement.",
       "ok": false,
       "y": "Ignored that the repeated letters look the same."
      },
      {
       "t": "$60$",
       "fb": "Divide by $2!$ for the Ls and again for the Es.",
       "ok": false,
       "y": "Divided for only one of the two repeated letters."
      },
      {
       "t": "$30$",
       "fb": "$\\dfrac{5!}{2!\\,2!}$, because the two Ls and the two Es are identical.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Count as if every letter were different, then remove the duplicates."
      },
      {
       "w": "$5! = 120$",
       "r": "Pretend the five letters differ.",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         ""
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
      },
      {
       "w": "$\\dfrac{5!}{2!\\,2!} = \\dfrac{120}{4} = 30$",
       "r": "Divide once for the Ls and once for the Es.",
       "rules": [
        [
         "Arrangements with repeats",
         "$\\dfrac{n!}{p!\\,q!\\cdots}$",
         "$n = 5$, $p = 2$, $q = 2$"
        ]
       ],
       "y": "Swapping identical items changes nothing, so divide by the number of ways to swap each set of them."
      },
      {
       "k": "Placing V first ($5$ ways), then choosing $2$ of the other $4$ places for the Ls ($6$ ways) gives $30$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "There are $720$ ways to arrange some people in a line, and $240$ of these have Ann and Bo next to each other. In how many are they **not** next to each other?",
     "opts": [
      {
       "t": "$240$",
       "fb": "The two cases do not have to be equal.",
       "ok": false,
       "y": "Assumed the two cases must be equally large."
      },
      {
       "t": "$960$",
       "fb": "Subtract from the total instead of adding.",
       "ok": false,
       "y": "Added the part to the total."
      },
      {
       "t": "$480$",
       "fb": "Together and not together cover every case exactly once.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "This is $720 \\div 240$, which is not a count of arrangements.",
       "ok": false,
       "y": "Divided two counts, which gives no count."
      }
     ],
     "sol": [
      {
       "p": "Together and apart split all the arrangements between them."
      },
      {
       "f": "[[geo auto 320 60 | poly 0,0 4,0 4,1.2 0,1.2 | name 2,0.6 together 240 | part 4,0 12,0 12,1.2 4,1.2 | name 8,0.6 apart ?]]",
       "c": "The whole bar is all $720$ ways."
      },
      {
       "w": "All $=$ together $+$ apart",
       "r": "Each arrangement is exactly one of the two."
      },
      {
       "w": "$720 - 240 = 480$",
       "r": "Take away the unwanted ones.",
       "rules": [
        [
         "Counting the opposite",
         "wanted $=$ all $-$ unwanted",
         "all is $720$, unwanted is $240$"
        ]
       ],
       "y": "Every result is either wanted or not wanted, never both."
      },
      {
       "k": "Adding back, $480 + 240$ returns $720$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Prizes and codes",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "In how many ways can gold, silver and bronze medals go to $12$ runners?",
       "sol": [
        {
         "p": "Gold, silver and bronze are different prizes, so order counts."
        },
        {
         "h": "Method 1: Multiply the choices"
        },
        {
         "f": "[[geo auto 180 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 12 | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 11 | poly 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 10 | tag 0.5,0 s gold | tag 1.75,0 s silver | tag 3,0 s bronze]]",
         "c": "One box for each medal, with the number of runners still left."
        },
        {
         "w": "$12 \\times 11 \\times 10$",
         "r": "Fill one medal at a time.",
         "m": "M1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           "$12$, then $11$, then $10$ choices"
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "w": "$= 1320$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "h": "Method 2: Permutation formula"
        },
        {
         "w": "$\\dfrac{12!}{(12 - 3)!} = \\dfrac{12!}{9!}$",
         "r": "Order $3$ of the $12$ runners.",
         "m": "M1",
         "rules": [
          [
           "Permutations",
           "${}^{n}P_{r} = \\dfrac{n!}{(n - r)!}$",
           "$n = 12$, $r = 3$"
          ]
         ],
         "y": "There are $n$ choices for the first place, one fewer for each next place, and the division cuts the product off after $r$ places."
        },
        {
         "w": "$= 1320$",
         "r": "On the calculator, use nPr.",
         "m": "A1"
        },
        {
         "k": "Ignoring order there are $220$ sets of three, and each can take the medals in $6$ ways."
        }
       ],
       "ans": "$1320$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many $4$-letter codes can be made from the $26$ letters, if letters can repeat?",
       "sol": [
        {
         "p": "Repeats are allowed, so every place has the full choice of letters."
        },
        {
         "f": "[[geo auto 230 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 26 | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 26 | poly 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 26 | poly 3.75,0 4.75,0 4.75,1 3.75,1 | name 4.25,0.5 26 | tag 0.5,0 s 1st | tag 1.75,0 s 2nd | tag 3,0 s 3rd | tag 4.25,0 s 4th]]",
         "c": "The number of choices for each letter."
        },
        {
         "w": "$26 \\times 26 \\times 26 \\times 26 = 26^4$",
         "r": "Count place by place.",
         "m": "M1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           "$26$ choices, four times"
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "w": "$= 456\\,976$",
         "r": "Work out the power.",
         "m": "A1"
        },
        {
         "k": "Squaring the two letter count, $676^2$, also gives $456\\,976$."
        }
       ],
       "ans": "$456\\,976$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Photos",
     "stem": "Three teachers and five students stand in a row for a photo.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "How many arrangements are possible?",
       "sol": [
        {
         "p": "Everyone is different and no condition applies."
        },
        {
         "w": "$8! = 40\\,320$",
         "r": "Arrange all eight people.",
         "m": "A1",
         "rules": [
          [
           "Factorial",
           "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
           ""
          ]
         ],
         "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
        },
        {
         "k": "The first place takes $8$ people, leaving $7! = 5040$ for the rest, and $8 \\times 5040 = 40\\,320$."
        }
       ],
       "ans": "$40\\,320$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In how many do the three teachers stand together?",
       "sol": [
        {
         "p": "People who stay together act as one object, with its own inside order."
        },
        {
         "f": "[[geo auto 330 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 TTT | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 S | poly 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 S | poly 3.75,0 4.75,0 4.75,1 3.75,1 | name 4.25,0.5 S | poly 5,0 6,0 6,1 5,1 | name 5.5,0.5 S | poly 6.25,0 7.25,0 7.25,1 6.25,1 | name 6.75,0.5 S]]",
         "c": "The three teachers are one block, so there are 6 objects to arrange."
        },
        {
         "w": "$6! \\times 3!$",
         "r": "One block and five students, then the teachers inside.",
         "m": "M1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           "$6!$ outside, $3!$ inside"
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "w": "$= 720 \\times 6 = 4320$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "The block can start in $6$ positions, giving $6 \\times 3! \\times 5! = 4320$."
        }
       ],
       "ans": "$4320$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "In how many are no two teachers next to each other?",
       "sol": [
        {
         "p": "Seat the people with no condition first, then slot the others into gaps."
        },
        {
         "w": "$5! = 120$",
         "r": "Order the students.",
         "m": "M1",
         "rules": [
          [
           "Factorial",
           "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
           ""
          ]
         ],
         "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
        },
        {
         "f": "[[geo auto 370 60 | plain 0,0 1,0 1,1 0,1 | name 0.5,0.5 – | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 S | plain 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 – | poly 3.75,0 4.75,0 4.75,1 3.75,1 | name 4.25,0.5 S | plain 5,0 6,0 6,1 5,1 | name 5.5,0.5 – | poly 6.25,0 7.25,0 7.25,1 6.25,1 | name 6.75,0.5 S | plain 7.5,0 8.5,0 8.5,1 7.5,1 | name 8,0.5 – | poly 8.75,0 9.75,0 9.75,1 8.75,1 | name 9.25,0.5 S | plain 10,0 11,0 11,1 10,1 | name 10.5,0.5 – | poly 11.25,0 12.25,0 12.25,1 11.25,1 | name 11.75,0.5 S | plain 12.5,0 13.5,0 13.5,1 12.5,1 | name 13,0.5 –]]",
         "c": "The 5 students (S) leave 6 gaps (–). Each teacher goes in a different gap."
        },
        {
         "w": "$\\_\\,S\\,\\_\\,S\\,\\_\\,S\\,\\_\\,S\\,\\_\\,S\\,\\_$ gives $6 \\times 5 \\times 4 = 120$",
         "r": "Give each teacher a different gap.",
         "m": "M1",
         "rules": [
          [
           "Permutations",
           "${}^{n}P_{r} = \\dfrac{n!}{(n - r)!}$",
           "$n = 6$ gaps, $r = 3$ teachers"
          ]
         ],
         "y": "There are $n$ choices for the first place, one fewer for each next place, and the division cuts the product off after $r$ places."
        },
        {
         "w": "$120 \\times 120 = 14\\,400$",
         "r": "Combine the two stages.",
         "m": "A1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           "students, then teachers"
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "n": "\"All teachers together\" is not the complement of this. Two teachers could be together and the third one apart."
        },
        {
         "k": "It is $\\tfrac{14\\,400}{40\\,320} = \\tfrac{5}{14}$ of all the arrangements, a believable share."
        }
       ],
       "ans": "$14\\,400$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a3-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Letters with conditions",
     "stem": "The letters of BANANAS are arranged in a row.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many different arrangements are there?",
       "sol": [
        {
         "p": "Some letters repeat. Count as if all the letters were different, then divide out the copies that look the same."
        },
        {
         "w": "$\\dfrac{7!}{3!\\,2!}$",
         "r": "Count the letters: $7$ in total, with three As and two Ns.",
         "m": "M1",
         "rules": [
          [
           "Arrangements with repeats",
           "$\\dfrac{n!}{p!\\,q!\\cdots}$",
           "$n = 7$, $p = 3$, $q = 2$"
          ]
         ],
         "y": "Swapping two As does not change the word. The three As can swap in $3!$ ways and the two Ns in $2!$ ways, so each word was counted $3! \\times 2!$ times."
        },
        {
         "w": "$= \\dfrac{5040}{6 \\times 2} = 420$",
         "r": "Work out each factorial, then divide.",
         "m": "A1",
         "rules": [
          [
           "Factorial",
           "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
           ""
          ]
         ],
         "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
        },
        {
         "k": "Test the rule on a word you can list. AAB gives $\\dfrac{3!}{2!} = 3$: AAB, ABA, BAA."
        }
       ],
       "ans": "$420$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In how many are the three As together?",
       "sol": [
        {
         "p": "\"Together\" means they move as one. Join the three As into a single block."
        },
        {
         "f": "[[geo auto 280 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 AAA | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 B | poly 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 N | poly 3.75,0 4.75,0 4.75,1 3.75,1 | name 4.25,0.5 N | poly 5,0 6,0 6,1 5,1 | name 5.5,0.5 S]]",
         "c": "The three As are one block, so there are 5 objects to arrange."
        },
        {
         "w": "$\\dfrac{5!}{2!}$",
         "r": "Arrange $5$ objects: AAA, B, N, N, S. Only the two Ns repeat.",
         "m": "M1",
         "rules": [
          [
           "Arrangements with repeats",
           "$\\dfrac{n!}{p!\\,q!\\cdots}$",
           "$n = 5$, $p = 2$"
          ]
         ],
         "y": "Swapping identical items changes nothing, so divide by the number of ways to swap each set of them."
        },
        {
         "w": "$= \\dfrac{120}{2} = 60$",
         "r": "Work out each factorial, then divide.",
         "m": "A1"
        },
        {
         "k": "Count another way. The block can start in $5$ places, and B, N, N, S fill the rest in $\\dfrac{4!}{2!} = 12$ ways: $5 \\times 12 = 60$."
        },
        {
         "n": "The As are identical, so the block has one order. If they were different people, you would also multiply by $3!$."
        }
       ],
       "ans": "$60$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "In how many does the arrangement start **and** end with a consonant?",
       "sol": [
        {
         "p": "Deal with the restricted letters first. The As cannot go at the ends, so place them, then fit the consonants around them."
        },
        {
         "f": "[[geo auto 330 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 C | plain 1.25,0 2.25,0 2.25,1 1.25,1 | plain 2.5,0 3.5,0 3.5,1 2.5,1 | plain 3.75,0 4.75,0 4.75,1 3.75,1 | plain 5,0 6,0 6,1 5,1 | plain 6.25,0 7.25,0 7.25,1 6.25,1 | poly 7.5,0 8.5,0 8.5,1 7.5,1 | name 8,0.5 C]]",
         "c": "The two ends are consonants (C)."
        },
        {
         "w": "$\\dbinom{5}{3} = \\dfrac{5!}{3!\\,2!} = 10$",
         "r": "Choose $3$ of the $5$ middle places for the As.",
         "m": "M1",
         "rules": [
          [
           "Combinations",
           "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 5$, $r = 3$"
          ]
         ],
         "y": "The As are identical, so only the set of places matters, not the order. That makes it a choice, not an arrangement."
        },
        {
         "w": "$\\dfrac{4!}{2!} = 12$",
         "r": "Arrange B, N, N, S in the other $4$ places.",
         "m": "M1",
         "rules": [
          [
           "Arrangements with repeats",
           "$\\dfrac{n!}{p!\\,q!\\cdots}$",
           "$n = 4$, $p = 2$"
          ]
         ],
         "y": "Swapping identical items changes nothing, so divide by the number of ways to swap each set of them."
        },
        {
         "w": "$10 \\times 12 = 120$",
         "r": "Do both stages, so multiply.",
         "m": "A1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           ""
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "k": "Use probability. Both ends are consonants with probability $\\tfrac47 \\times \\tfrac36 = \\tfrac27$, and $\\tfrac27 \\times 420 = 120$."
        }
       ],
       "ans": "$120$"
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
   "title": "Combinations",
   "skills": "3.02",
   "topic": "Counting",
   "uses": [
    1,
    2
   ],
   "goal": "Count selections where the order does not matter, including selections with conditions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why is $\\dbinom{n}{r}$ smaller than ${}^nP_r$ when $r \\ge 2$?",
     "opts": [
      {
       "t": "Combinations leave out some objects",
       "fb": "Both use every object as a choice.",
       "ok": false,
       "y": "Both counts draw from the same objects."
      },
      {
       "t": "Combinations allow repeats",
       "fb": "Neither of them allows repeats here.",
       "ok": false,
       "y": "Neither count allows an object to be used twice."
      },
      {
       "t": "Permutations count each selection twice",
       "fb": "They count it $r!$ times, which is $2$ only when $r = 2$.",
       "ok": false,
       "y": "That factor is $r!$, which equals $2$ only for pairs."
      },
      {
       "t": "Each selection of $r$ objects can be ordered in $r!$ ways",
       "fb": "So $\\dbinom{n}{r} = \\dfrac{{}^nP_r}{r!}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare how often each count meets the same group of objects."
      },
      {
       "w": "${}^{n}P_{r} = \\dfrac{n!}{(n - r)!}$ and $\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
       "r": "The second divides by $r!$ as well.",
       "rules": [
        [
         "Combinations",
         "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
         ""
        ],
        [
         "Permutations",
         "${}^{n}P_{r} = \\dfrac{n!}{(n - r)!}$",
         ""
        ]
       ],
       "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$.\nThere are $n$ choices for the first place, one fewer for each next place, and the division cuts the product off after $r$ places."
      },
      {
       "w": "$\\dbinom{5}{3} = \\dfrac{60}{3!} = 10$",
       "r": "The $60$ ordered picks of $3$ from $5$ form $10$ groups."
      },
      {
       "k": "Each group, such as A, B, C, can be listed in $6$ orders."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A club has $6$ juniors and $5$ seniors. A team needs $2$ juniors **and** $2$ seniors. Which calculation is correct?",
     "opts": [
      {
       "t": "${}^6P_2 \\times {}^5P_2$",
       "fb": "The order inside the team does not matter.",
       "ok": false,
       "y": "Counted the same team once for every order."
      },
      {
       "t": "$\\dbinom{6}{2} \\times \\dbinom{5}{2}$",
       "fb": "Each choice of juniors goes with each choice of seniors, so multiply.",
       "ok": true
      },
      {
       "t": "$\\dbinom{6}{2} + \\dbinom{5}{2}$",
       "fb": "Add only for separate cases. Here both choices are made.",
       "ok": false,
       "y": "Added two choices that both have to be made."
      },
      {
       "t": "$\\dbinom{11}{4}$",
       "fb": "This allows any mix of juniors and seniors.",
       "ok": false,
       "y": "Allowed teams with any mix of the two years."
      }
     ],
     "sol": [
      {
       "p": "Choose each part of the team separately, then join the choices."
      },
      {
       "w": "$\\dbinom{6}{2} = 15$ and $\\dbinom{5}{2} = 10$",
       "r": "Juniors, then seniors.",
       "rules": [
        [
         "Combinations",
         "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$2$ from $6$, and $2$ from $5$"
        ]
       ],
       "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
      },
      {
       "f": "[[geo auto 300 110 | poly 0,0 4.5,0 4.5,1.6 0,1.6 | poly 5.6,0 10.1,0 10.1,1.6 5.6,1.6 | name 2.25,0.8 2 of 6 juniors | name 7.85,0.8 2 of 5 seniors | name 5.05,0.8 ×]]",
       "c": "Every pair of juniors can go with every pair of seniors."
      },
      {
       "w": "$15 \\times 10 = 150$",
       "r": "Both choices are made, so multiply.",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$15$ junior pairs, $10$ senior pairs"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "All teams of four from $11$ number $330$, and $150$ is a sensible part of them."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p3-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A committee of $4$ is chosen from $7$ women and $6$ men. You want **at least one** man. What is the quickest method?",
     "opts": [
      {
       "t": "Multiply $\\dbinom{7}{3}$ by $\\dbinom{6}{1}$",
       "fb": "This counts exactly one man.",
       "ok": false,
       "y": "Counted only committees with exactly one man."
      },
      {
       "t": "Choose one man, then any $3$ of the other $12$",
       "fb": "This counts a committee with two or more men several times.",
       "ok": false,
       "y": "Counted a committee again for each extra man in it."
      },
      {
       "t": "Add the cases with $1$, $2$ and $3$ men",
       "fb": "The case with $4$ men is missing. All four cases together would also work.",
       "ok": false,
       "y": "Left out one of the four cases."
      },
      {
       "t": "Count all committees and subtract those with no men",
       "fb": "There is only one case to subtract.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "\"At least one\" is easiest through its opposite, \"none\"."
      },
      {
       "f": "[[geo auto 320 60 | poly 0,0 2.4,0 2.4,1.2 0,1.2 | name 1.2,0.6 0 men | part 2.4,0 12,0 12,1.2 2.4,1.2 | name 7.2,0.6 1, 2, 3 or 4 men]]",
       "c": "Take away the one part that is not wanted."
      },
      {
       "w": "At least one man $=$ all $-$ no men",
       "r": "Only one case has to be removed.",
       "rules": [
        [
         "Counting the opposite",
         "wanted $=$ all $-$ unwanted",
         ""
        ]
       ],
       "y": "Every result is either wanted or not wanted, never both."
      },
      {
       "w": "$\\dbinom{13}{4} = 715$ and $\\dbinom{7}{4} = 35$",
       "r": "All committees, then all women ones.",
       "rules": [
        [
         "Combinations",
         "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$4$ from $13$, and $4$ from $7$"
        ]
       ],
       "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
      },
      {
       "w": "$715 - 35 = 680$",
       "r": "Subtract."
      },
      {
       "k": "Adding the four cases with $1$ to $4$ men, $210 + 315 + 140 + 15$, also gives $680$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "You know that $\\dbinom{20}{6} = 38\\,760$. What is $\\dbinom{20}{14}$?",
     "opts": [
      {
       "t": "$16\\,611$",
       "fb": "This cannot be found by scaling either.",
       "ok": false,
       "y": "Scaled the value in the other direction."
      },
      {
       "t": "$38\\,760 \\times 14!$",
       "fb": "The order does not matter in either one.",
       "ok": false,
       "y": "Brought order back in, which neither count uses."
      },
      {
       "t": "$38\\,760$",
       "fb": "Choosing $14$ to include is the same as choosing $6$ to leave out.",
       "ok": true
      },
      {
       "t": "$90\\,440$",
       "fb": "This cannot be found by scaling. It is $\\tfrac{14}{6}$ of the first value.",
       "ok": false,
       "y": "Scaled the value by the ratio of the chosen numbers."
      }
     ],
     "sol": [
      {
       "p": "Taking $14$ is the same decision as leaving $6$ behind."
      },
      {
       "w": "$\\dbinom{n}{r} = \\dbinom{n}{n - r}$",
       "r": "Use the mirror property.",
       "rules": [
        [
         "Choosing what to leave",
         "$\\dbinom{n}{r} = \\dbinom{n}{n - r}$",
         ""
        ]
       ],
       "y": "Each choice of objects to take settles which objects stay behind, so the two counts match."
      },
      {
       "w": "$\\dbinom{20}{14} = \\dbinom{20}{6} = 38\\,760$",
       "r": "Here $20 - 14 = 6$."
      },
      {
       "k": "Both factorial formulas have $14!$ and $6!$ underneath."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Choose a group",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "In how many ways can $5$ books be chosen from $11$?",
       "sol": [
        {
         "p": "A set of books has no order, so count with combinations."
        },
        {
         "w": "$\\dbinom{11}{5} = \\dfrac{11!}{5!\\,6!}$",
         "r": "Choose $5$ of the $11$.",
         "m": "M1",
         "rules": [
          [
           "Combinations",
           "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 11$, $r = 5$"
          ]
         ],
         "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
        },
        {
         "w": "$= 462$",
         "r": "Cancel, or use nCr.",
         "m": "A1"
        },
        {
         "k": "Choosing the $6$ books to leave gives the same $462$."
        }
       ],
       "ans": "$462$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Ten people meet, and each pair shakes hands once. How many handshakes are there?",
       "sol": [
        {
         "p": "A handshake is a pair of people, and the pair has no order."
        },
        {
         "h": "Method 1: Combination"
        },
        {
         "w": "$\\dbinom{10}{2} = \\dfrac{10 \\times 9}{2 \\times 1}$",
         "r": "Choose $2$ people.",
         "m": "M1",
         "rules": [
          [
           "Combinations",
           "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 10$, $r = 2$"
          ]
         ],
         "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
        },
        {
         "w": "$= 45$",
         "r": "Divide $90$ by $2$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Count each person"
        },
        {
         "w": "$\\dfrac{10 \\times 9}{2}$",
         "r": "Nine shakes each, then halve the double count.",
         "m": "M1"
        },
        {
         "w": "$= 45$",
         "r": "Halve the $90$.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 200 200 | seg -0.927,-2.853 0.927,-2.853 | seg -0.927,-2.853 2.427,-1.763 | seg -0.927,-2.853 3,0 | seg -0.927,-2.853 2.427,1.763 | seg -0.927,-2.853 0.927,2.853 | seg -0.927,-2.853 -0.927,2.853 | seg -0.927,-2.853 -2.427,1.763 | seg -0.927,-2.853 -3,0 | seg -0.927,-2.853 -2.427,-1.763 | seg 0.927,-2.853 2.427,-1.763 | seg 0.927,-2.853 3,0 | seg 0.927,-2.853 2.427,1.763 | seg 0.927,-2.853 0.927,2.853 | seg 0.927,-2.853 -0.927,2.853 | seg 0.927,-2.853 -2.427,1.763 | seg 0.927,-2.853 -3,0 | seg 0.927,-2.853 -2.427,-1.763 | seg 2.427,-1.763 3,0 | seg 2.427,-1.763 2.427,1.763 | seg 2.427,-1.763 0.927,2.853 | seg 2.427,-1.763 -0.927,2.853 | seg 2.427,-1.763 -2.427,1.763 | seg 2.427,-1.763 -3,0 | seg 2.427,-1.763 -2.427,-1.763 | seg 3,0 2.427,1.763 | seg 3,0 0.927,2.853 | seg 3,0 -0.927,2.853 | seg 3,0 -2.427,1.763 | seg 3,0 -3,0 | seg 3,0 -2.427,-1.763 | seg 2.427,1.763 0.927,2.853 | seg 2.427,1.763 -0.927,2.853 | seg 2.427,1.763 -2.427,1.763 | seg 2.427,1.763 -3,0 | seg 2.427,1.763 -2.427,-1.763 | seg 0.927,2.853 -0.927,2.853 | seg 0.927,2.853 -2.427,1.763 | seg 0.927,2.853 -3,0 | seg 0.927,2.853 -2.427,-1.763 | seg -0.927,2.853 -2.427,1.763 | seg -0.927,2.853 -3,0 | seg -0.927,2.853 -2.427,-1.763 | seg -2.427,1.763 -3,0 | seg -2.427,1.763 -2.427,-1.763 | seg -3,0 -2.427,-1.763 | dot -0.927,-2.853 | dot 0.927,-2.853 | dot 2.427,-1.763 | dot 3,0 | dot 2.427,1.763 | dot 0.927,2.853 | dot -0.927,2.853 | dot -2.427,1.763 | dot -3,0 | dot -2.427,-1.763]]",
         "c": "Each point is a person and each line is a handshake. There are 45 lines."
        },
        {
         "k": "The first person makes $9$ new shakes, the next $8$, and so on: $9 + 8 + \\cdots + 1 = 45$."
        }
       ],
       "ans": "$45$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A mixed team",
     "stem": "A team of $5$ is chosen from $8$ swimmers and $4$ divers.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many teams have exactly $3$ swimmers?",
       "sol": [
        {
         "p": "Three swimmers force two divers, so make two separate choices."
        },
        {
         "w": "$\\dbinom{8}{3} \\times \\dbinom{4}{2}$",
         "r": "Swimmers, then divers.",
         "m": "M1",
         "rules": [
          [
           "Combinations",
           "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$3$ from $8$, and $2$ from $4$"
          ],
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           "both choices are needed"
          ]
         ],
         "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$.\nEach of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "w": "$= 56 \\times 6 = 336$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "This is under the $792$ teams possible with no condition."
        }
       ],
       "ans": "$336$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "How many teams have at least one diver?",
       "sol": [
        {
         "p": "The only teams without a diver are all swimmers, so remove those."
        },
        {
         "h": "Method 1: Use the complement"
        },
        {
         "w": "$\\dbinom{12}{5} = 792$",
         "r": "All possible teams.",
         "m": "M1",
         "rules": [
          [
           "Combinations",
           "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 12$, $r = 5$"
          ]
         ],
         "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
        },
        {
         "w": "$\\dbinom{8}{5} = 56$",
         "r": "Teams of swimmers only.",
         "m": "M1"
        },
        {
         "w": "$792 - 56 = 736$",
         "r": "Remove them.",
         "m": "A1",
         "rules": [
          [
           "Counting the opposite",
           "wanted $=$ all $-$ unwanted",
           "unwanted teams have no diver"
          ]
         ],
         "y": "Every result is either wanted or not wanted, never both."
        },
        {
         "h": "Method 2: Add the cases"
        },
        {
         "w": "$\\dbinom{4}{1}\\dbinom{8}{4} + \\dbinom{4}{2}\\dbinom{8}{3} + \\dbinom{4}{3}\\dbinom{8}{2} + \\dbinom{4}{4}\\dbinom{8}{1}$",
         "r": "Take $1$ to $4$ divers.",
         "m": "M1",
         "rules": [
          [
           "Addition principle",
           "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
           "the four cases never overlap"
          ]
         ],
         "y": "Separate cases share nothing, so no result is counted twice."
        },
        {
         "w": "$= 280 + 336 + 112 + 8$",
         "r": "Work out each case.",
         "m": "M1"
        },
        {
         "w": "$= 736$",
         "r": "Add.",
         "m": "A1"
        },
        {
         "k": "The two methods agree on the count."
        }
       ],
       "ans": "$736$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "A team is chosen at random. Find the probability that it has at least one diver.",
       "sol": [
        {
         "p": "Divide the teams that qualify by all the teams."
        },
        {
         "w": "$\\dfrac{736}{792} = \\dfrac{92}{99} = 0.929$ $(0.929292\\ldots)$",
         "r": "Each team is equally likely.",
         "m": "A1",
         "rules": [
          [
           "Probability",
           "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
           "favorable $736$, total $792$"
          ]
         ],
         "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
        },
        {
         "k": "The chance of no diver is $\\tfrac{56}{792} = \\tfrac{7}{99}$, and the two add to $1$."
        }
       ],
       "ans": "$\\dfrac{92}{99} = 0.929$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a3-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Equations and conditions",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $\\dbinom{n}{2} = 3n + 9$.",
       "sol": [
        {
         "p": "Turn the combination into ordinary factors, which gives a quadratic."
        },
        {
         "w": "$\\dbinom{n}{2} = \\dfrac{n(n - 1)}{2}$",
         "r": "Cancel $(n - 2)!$ in the formula.",
         "m": "M1",
         "rules": [
          [
           "Combinations",
           "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$r = 2$"
          ]
         ],
         "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
        },
        {
         "w": "$n(n - 1) = 6n + 18$, so $n^2 - 7n - 18 = 0$",
         "r": "Equate, double and rearrange.",
         "m": "A1"
        },
        {
         "w": "$(n - 9)(n + 2) = 0$",
         "r": "Factor the quadratic.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -9$, $q = 2$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$n = 9$",
         "r": "A group of $2$ needs at least $2$ objects.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "one bracket is zero"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "n": "Check: $\\tfrac{9 \\times 8}{2} = 36$ and $3(9) + 9 = 36$."
        },
        {
         "k": "At $n = 8$ the sides are $28$ and $33$, and at $n = 10$ they are $45$ and $39$, so they cross at $9$."
        }
       ],
       "ans": "$n = 9$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Four cards are chosen from cards numbered $1$ to $9$. How many selections have an **even** sum?",
       "sol": [
        {
         "p": "A sum is even when the odd cards come in an even number, so split into cases."
        },
        {
         "w": "$0$, $2$ or $4$ odd cards",
         "r": "The cards hold $5$ odd and $4$ even numbers.",
         "m": "M1"
        },
        {
         "w": "$0$ odd: $\\dbinom{4}{4} = 1$, $\\;4$ odd: $\\dbinom{5}{4} = 5$",
         "r": "Count the end cases.",
         "m": "A1",
         "rules": [
          [
           "Combinations",
           "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "four cards from one kind"
          ]
         ],
         "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
        },
        {
         "w": "$2$ odd and $2$ even: $\\dbinom{5}{2}\\dbinom{4}{2} = 10 \\times 6 = 60$",
         "r": "Count the mixed case.",
         "m": "A1",
         "rules": [
          [
           "Multiplication principle",
           "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
           "odd pair, then even pair"
          ]
         ],
         "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
        },
        {
         "w": "$1 + 60 + 5 = 66$",
         "r": "Add the separate cases.",
         "m": "A1",
         "rules": [
          [
           "Addition principle",
           "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
           "the three cases cannot overlap"
          ]
         ],
         "y": "Separate cases share nothing, so no result is counted twice."
        },
        {
         "k": "The odd sum cases are $5 \\cdot 4 + 10 \\cdot 4 = 60$, and $66 + 60 = 126 = \\dbinom94$."
        }
       ],
       "ans": "$66$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Tree diagrams and Venn diagrams",
   "skills": "3.03",
   "topic": "Probability",
   "uses": [],
   "goal": "Use a diagram to find the probability of \"and\", \"or\" and \"not\".",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How do you find a probability from a tree diagram?",
     "opts": [
      {
       "t": "Multiply every number on the tree",
       "fb": "One result uses only one path.",
       "ok": false,
       "y": "Multiplied probabilities from separate paths together."
      },
      {
       "t": "Add every number on the tree",
       "fb": "The branches from one point already add to $1$.",
       "ok": false,
       "y": "Added branches that already describe all the outcomes."
      },
      {
       "t": "Add along the branches, and multiply the results of different paths",
       "fb": "This is the reverse.",
       "ok": false,
       "y": "Swapped the two operations."
      },
      {
       "t": "Multiply along the branches, and add the results of different paths",
       "fb": "\"And\" is along a path. \"Or\" joins separate paths.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Think of one path as \"this and then that\", and two paths as \"this or that\"."
      },
      {
       "f": "[[tree R 0.4 > R 0.4, R' 0.6 | R' 0.6 > R 0.4, R' 0.6]]",
       "c": "An example. The path for red twice has probability 0.4 × 0.4."
      },
      {
       "w": "$P(A \\text{ then } B) = P(A) \\times P(B \\mid A)$",
       "r": "Call the first result $A$ and the second $B$. $P$ stands for probability.",
       "rules": [
        [
         "Tree diagram paths",
         "multiply along a path, then add the paths that count",
         ""
        ]
       ],
       "y": "Along one path every step happens. Two different paths can never happen together."
      },
      {
       "w": "Then add the paths that give the event",
       "r": "Separate paths cannot both happen."
      },
      {
       "k": "On the example tree, the four path products add to $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$P(A) = 0.6$, $P(B) = 0.5$ and $P(A \\cap B) = 0.2$. What is $P(A \\cup B)$?",
     "opts": [
      {
       "t": "$0.9$",
       "fb": "$0.6 + 0.5 - 0.2$. The overlap was counted twice.",
       "ok": true
      },
      {
       "t": "$1.1$",
       "fb": "A probability cannot be greater than $1$. Subtract the overlap.",
       "ok": false,
       "y": "Added without removing the shared part, which passes $1$."
      },
      {
       "t": "$0.7$",
       "fb": "Subtract the overlap once, not twice.",
       "ok": false,
       "y": "Took the shared part away twice."
      },
      {
       "t": "$0.3$",
       "fb": "This is $0.6 \\times 0.5$.",
       "ok": false,
       "y": "Multiplied, which belongs to \"and\"."
      }
     ],
     "sol": [
      {
       "p": "In \"A or B\" the overlap must be counted once only."
      },
      {
       "f": "[[venn A B | 0.4 | 0.2 | 0.3 | 0.1]]",
       "c": "The union is everything inside the two circles."
      },
      {
       "w": "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
       "r": "Use the addition rule.",
       "rules": [
        [
         "Addition rule",
         "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
         ""
        ]
       ],
       "y": "Adding $P(A)$ and $P(B)$ counts the overlap twice, so take it away once."
      },
      {
       "w": "$= 0.6 + 0.5 - 0.2 = 0.9$",
       "r": "Put in the values."
      },
      {
       "k": "The three regions inside the circles are $0.4 + 0.2 + 0.3 = 0.9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "In a group of $40$ students, $22$ take art, $17$ take music and $8$ take both. You draw a Venn diagram. Which number do you write first?",
     "opts": [
      {
       "t": "$40$, outside the circles",
       "fb": "Only the students who take neither go outside.",
       "ok": false,
       "y": "Put the whole group outside the circles."
      },
      {
       "t": "$39$, in the overlap",
       "fb": "This is $22 + 17$, which counts some students twice.",
       "ok": false,
       "y": "Added two circles to make an overlap."
      },
      {
       "t": "$22$, in the art circle",
       "fb": "Those $22$ include the $8$ who take both.",
       "ok": false,
       "y": "Placed a whole circle total as though none of it were shared."
      },
      {
       "t": "$8$, in the overlap",
       "fb": "Then $22 - 8$ and $17 - 8$ fill the rest of each circle.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Fill a Venn diagram from the middle outwards."
      },
      {
       "f": "[[venn A M | 14 | 8 | 9 | 9]]",
       "c": "Start with the 8 in the overlap, then find the other parts."
      },
      {
       "w": "Overlap: $8$",
       "r": "These belong to both circles."
      },
      {
       "w": "Art only: $22 - 8 = 14$, music only: $17 - 8 = 9$",
       "r": "Remove the shared students from each circle."
      },
      {
       "w": "Neither: $40 - (14 + 8 + 9) = 9$",
       "r": "Whoever is left sits outside.",
       "rules": [
        [
         "Counting the opposite",
         "wanted $=$ all $-$ unwanted",
         "all $40$, minus those inside a circle"
        ]
       ],
       "y": "Every result is either wanted or not wanted, never both."
      },
      {
       "k": "The four regions, $14 + 8 + 9 + 9$, rebuild the group of $40$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$A$ and $B$ are mutually exclusive. What does the Venn diagram look like?",
     "opts": [
      {
       "t": "The overlap has probability $0$",
       "fb": "The two events cannot happen together.",
       "ok": true
      },
      {
       "t": "There is nothing outside the circles",
       "fb": "This would mean that $A \\cup B$ is certain.",
       "ok": false,
       "y": "Made one of the two events certain to happen."
      },
      {
       "t": "One circle is inside the other",
       "fb": "Then one event always comes with the other.",
       "ok": false,
       "y": "Drew the opposite case, where the events always share outcomes."
      },
      {
       "t": "The circles are the same size",
       "fb": "This is about how likely each one is.",
       "ok": false,
       "y": "Read a statement about size into a statement about overlap."
      }
     ],
     "sol": [
      {
       "p": "Mutually exclusive events share no outcome at all."
      },
      {
       "f": "[[venn A B | P(A) | 0 | P(B) | ]]",
       "c": ""
      },
      {
       "w": "$P(A \\cap B) = 0$",
       "r": "Nothing lies in both.",
       "rules": [
        [
         "Mutually exclusive events",
         "$P(A \\cap B) = 0$",
         ""
        ]
       ],
       "y": "The two events cannot happen in the same trial, so there is nothing in the overlap."
      },
      {
       "w": "$P(A \\cup B) = P(A) + P(B)$",
       "r": "The addition rule loses its last term.",
       "rules": [
        [
         "Addition rule",
         "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
         "the overlap term is $0$"
        ]
       ],
       "y": "Adding $P(A)$ and $P(B)$ counts the overlap twice, so take it away once."
      },
      {
       "k": "Rolling a $1$ and rolling a $2$ on one die fit this: the chance of either is $\\tfrac16 + \\tfrac16$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A Venn diagram",
     "stem": "The diagram shows how many of $50$ people like tea ($T$) and coffee ($C$).\n\n[[venn T C | 16 | 11 | 15 | 8]]\n\nOne person is chosen at random. Find each probability.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$P(T \\cap C)$",
       "sol": [
        {
         "p": "The intersection is the lens shared by the two circles."
        },
        {
         "w": "$P(T \\cap C) = \\dfrac{11}{50}$",
         "r": "Read the overlap and divide by everyone.",
         "m": "A1",
         "rules": [
          [
           "Probability",
           "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
           "favorable $11$, total $50$"
          ]
         ],
         "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
        },
        {
         "k": "Of the $27$ tea drinkers, $11$ also drink coffee, and $\\tfrac{27}{50} \\cdot \\tfrac{11}{27}$ agrees."
        }
       ],
       "ans": "$\\dfrac{11}{50}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$P(T \\cup C)$",
       "sol": [
        {
         "p": "\"Or\" covers every part of both circles, each counted once."
        },
        {
         "h": "Method 1: Add the regions"
        },
        {
         "w": "$16 + 11 + 15 = 42$",
         "r": "Count the three inner regions.",
         "m": "M1",
         "rules": [
          [
           "Addition principle",
           "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
           "the regions do not overlap"
          ]
         ],
         "y": "Separate cases share nothing, so no result is counted twice."
        },
        {
         "w": "$P(T \\cup C) = \\dfrac{42}{50} = \\dfrac{21}{25}$",
         "r": "Divide by everyone.",
         "m": "A1",
         "rules": [
          [
           "Probability",
           "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
           "favorable $42$, total $50$"
          ]
         ],
         "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
        },
        {
         "h": "Method 2: Addition rule"
        },
        {
         "w": "$P(T \\cup C) = \\dfrac{27}{50} + \\dfrac{26}{50} - \\dfrac{11}{50}$",
         "r": "Each full circle, minus the overlap.",
         "m": "M1",
         "rules": [
          [
           "Addition rule",
           "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
           ""
          ]
         ],
         "y": "Adding $P(A)$ and $P(B)$ counts the overlap twice, so take it away once."
        },
        {
         "w": "$= \\dfrac{42}{50} = \\dfrac{21}{25}$",
         "r": "Combine the three fractions.",
         "m": "A1"
        },
        {
         "k": "Only $8$ people lie outside both circles, and $50 - 8 = 42$."
        }
       ],
       "ans": "$\\dfrac{21}{25}$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$P(T')$",
       "sol": [
        {
         "p": "\"Not tea\" means everyone outside the tea circle."
        },
        {
         "w": "$P(T') = \\dfrac{15 + 8}{50} = \\dfrac{23}{50}$",
         "r": "Take coffee only and neither.",
         "m": "A1",
         "rules": [
          [
           "Probability",
           "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
           "favorable $23$, total $50$"
          ]
         ],
         "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
        },
        {
         "k": "It also equals $1 - \\tfrac{27}{50}$, the complement of liking tea."
        }
       ],
       "ans": "$\\dfrac{23}{50}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two draws",
     "stem": "A drawer has $5$ black socks and $4$ gray socks. Two socks are taken at random, one after the other, without replacement.\n\n[[tree B 5/9 > B 4/8, G 4/8 | G 4/9 > B 5/8, G 3/8]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that both socks are black.",
       "sol": [
        {
         "p": "Without replacement, the second draw is made from a smaller drawer."
        },
        {
         "h": "Method 1: Tree diagram"
        },
        {
         "w": "$\\dfrac59 \\times \\dfrac48$",
         "r": "Follow the black branch twice along the tree.",
         "m": "M1",
         "rules": [
          [
           "Tree diagram paths",
           "multiply along a path, then add the paths that count",
           "both branches are black"
          ]
         ],
         "y": "Along one path every step happens. Two different paths can never happen together."
        },
        {
         "w": "$= \\dfrac{20}{72} = \\dfrac{5}{18}$",
         "r": "Simplify by $4$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Combinations"
        },
        {
         "w": "$\\dfrac{\\binom{5}{2}}{\\binom{9}{2}} = \\dfrac{10}{36}$",
         "r": "Black pairs out of all pairs.",
         "m": "M1",
         "rules": [
          [
           "Combinations",
           "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$2$ from $5$, and $2$ from $9$"
          ]
         ],
         "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
        },
        {
         "w": "$= \\dfrac{5}{18}$",
         "r": "Divide top and bottom by $2$.",
         "m": "A1"
        },
        {
         "k": "Ordered counting gives $5 \\times 4 = 20$ black pairs out of $9 \\times 8 = 72$."
        }
       ],
       "ans": "$\\dfrac{5}{18}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability that the socks are the same color.",
       "sol": [
        {
         "p": "Matching socks happen in two ways, so find both paths."
        },
        {
         "f": "[[tree B 5/9 > B✓ 4/8, G 4/8 | G 4/9 > B 5/8, G✓ 3/8]]",
         "c": "The ticked paths have two socks of one color."
        },
        {
         "w": "$\\dfrac49 \\times \\dfrac38 = \\dfrac{3}{18}$",
         "r": "Follow the gray branch twice.",
         "m": "M1",
         "rules": [
          [
           "Tree diagram paths",
           "multiply along a path, then add the paths that count",
           "both branches are gray"
          ]
         ],
         "y": "Along one path every step happens. Two different paths can never happen together."
        },
        {
         "w": "$\\dfrac{5}{18} + \\dfrac{3}{18}$",
         "r": "Add the black path to it.",
         "m": "M1",
         "rules": [
          [
           "Addition principle",
           "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
           "the two colors cannot both happen"
          ]
         ],
         "y": "Separate cases share nothing, so no result is counted twice."
        },
        {
         "w": "$= \\dfrac{8}{18} = \\dfrac49$",
         "r": "Simplify the sum.",
         "m": "A1"
        },
        {
         "k": "By pairs, $10 + 6 = 16$ matching pairs out of $36$ is the same share."
        }
       ],
       "ans": "$\\dfrac49$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Find the probability that the colors are different.",
       "sol": [
        {
         "p": "\"Different\" is everything that is not \"same\"."
        },
        {
         "w": "$1 - \\dfrac49 = \\dfrac59$",
         "r": "Subtract from $1$.",
         "m": "A1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "$A$ is \"same color\""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "k": "The mixed pairs number $5 \\times 4 = 20$ out of $36$."
        }
       ],
       "ans": "$\\dfrac59$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a3-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An unknown overlap",
     "stem": "In a school, $70\\%$ of students take a language, $45\\%$ play a sport, and $12\\%$ do neither.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the percentage who do both.",
       "sol": [
        {
         "p": "Those who do something are everyone except the \"neither\" group. Then solve for the overlap."
        },
        {
         "f": "[[venn L S | 70% − ? | ? | 45% − ? | 12%]]",
         "c": "Fill in what is known. The overlap is in both circles, so it is counted twice in $70\\% + 45\\%$."
        },
        {
         "w": "$P(L \\cup S) = 1 - 0.12 = 0.88$",
         "r": "Let $L$ be language and $S$ be sport.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "\"neither\" has probability $0.12$"
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$0.88 = 0.70 + 0.45 - P(L \\cap S)$",
         "r": "Fill in the addition rule.",
         "m": "M1",
         "rules": [
          [
           "Addition rule",
           "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
           ""
          ]
         ],
         "y": "Adding $P(A)$ and $P(B)$ counts the overlap twice, so take it away once."
        },
        {
         "w": "$P(L \\cap S) = 0.27$, so $27\\%$",
         "r": "Solve for the overlap.",
         "m": "A1"
        },
        {
         "f": "[[venn L S | 43% | 27% | 18% | 12%]]",
         "c": ""
        },
        {
         "k": "The four regions, $43 + 27 + 18 + 12$, total $100$ percent."
        }
       ],
       "ans": "$27\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that a student does exactly one of the two.",
       "sol": [
        {
         "p": "Exactly one means each circle without the shared part."
        },
        {
         "f": "[[venn L S | 43% | 27% | 18% | 12%]]",
         "c": "Exactly one means the two outer parts, without the overlap."
        },
        {
         "w": "$(0.70 - 0.27) + (0.45 - 0.27)$",
         "r": "Language only, plus sport only.",
         "m": "M1",
         "rules": [
          [
           "Addition principle",
           "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
           "the two regions are separate"
          ]
         ],
         "y": "Separate cases share nothing, so no result is counted twice."
        },
        {
         "w": "$= 0.43 + 0.18 = 0.61$",
         "r": "Add.",
         "m": "A1"
        },
        {
         "k": "Taking the overlap $0.27$ from the union $0.88$ also leaves $0.61$."
        }
       ],
       "ans": "$0.61$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Three students are chosen at random from this large school. Find the probability that at least one does neither activity.",
       "sol": [
        {
         "p": "Reach \"at least one\" through \"none\", and treat the three students as independent."
        },
        {
         "w": "$P(\\text{at least one}) = 1 - P(\\text{none})$",
         "r": "Turn the question around.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "$A$ is \"nobody does neither\""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$0.88^3 = 0.681$ $(0.681472)$",
         "r": "All three do at least one activity.",
         "m": "M1",
         "rules": [
          [
           "Independent events",
           "$P(A \\cap B) = P(A) \\times P(B)$",
           "the school is large"
          ]
         ],
         "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
        },
        {
         "w": "$1 - 0.681472 = 0.319$ $(0.318528)$",
         "r": "Subtract before rounding.",
         "m": "A1"
        },
        {
         "k": "The value is a little under $3 \\times 0.12 = 0.36$, which counts overlaps more than once."
        }
       ],
       "ans": "$0.319$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 5,
   "title": "Conditional probability",
   "skills": "3.04",
   "topic": "Probability",
   "uses": [
    4
   ],
   "goal": "Find a probability when you already know that something has happened.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p5-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does $P(A \\mid B)$ mean?",
     "opts": [
      {
       "t": "The probability of $A$ divided by the probability of $B$",
       "fb": "The line is not a division sign.",
       "ok": false,
       "y": "Read the bar as a division sign."
      },
      {
       "t": "The probability of $B$, given that $A$ has happened",
       "fb": "The condition comes after the line.",
       "ok": false,
       "y": "Swapped the event and the condition."
      },
      {
       "t": "The probability of $A$ and $B$ together",
       "fb": "That is $P(A \\cap B)$.",
       "ok": false,
       "y": "Gave the chance of both, with no condition."
      },
      {
       "t": "The probability of $A$, given that $B$ has happened",
       "fb": "$B$ becomes the new total.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The bar is read as \"given\", and what follows it becomes the new total."
      },
      {
       "f": "[[geo auto 260 170 | plain -4,-2.6 4.4,-2.6 4.4,2.6 -4,2.6 | circ -1.1,0 1.8 | circ 1.1,0 1.8 | name -1.9,0 A | name 1.95,0 B | name 0,0 both]]",
       "c": "Only the circle of $B$ counts as the whole. The part of it inside $A$ is wanted."
      },
      {
       "w": "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$",
       "r": "Measure the overlap against $B$.",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         ""
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "w": "$B$ is the new whole",
       "r": "Outcomes outside it are ruled out."
      },
      {
       "k": "If $A$ contains all of $B$, the fraction equals $1$, as it should."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p5-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "The table shows $100$ students. One **girl** is chosen at random.\n\n|   ¦ Walks ¦ Takes the bus\n| Boys ¦ $18$ ¦ $30$\n| Girls ¦ $24$ ¦ $28$\n\nWhich denominator do you use for the probability that she walks?",
     "opts": [
      {
       "t": "$100$",
       "fb": "The boys cannot be chosen.",
       "ok": false,
       "y": "Included the boys, who cannot be chosen."
      },
      {
       "t": "$52$",
       "fb": "Only the girls can be chosen, and $24 + 28 = 52$.",
       "ok": true
      },
      {
       "t": "$24$",
       "fb": "This is the numerator.",
       "ok": false,
       "y": "Used the numerator as the total."
      },
      {
       "t": "$42$",
       "fb": "This is the number who walk. The condition is \"girl\".",
       "ok": false,
       "y": "Conditioned on walking instead of on being a girl."
      }
     ],
     "sol": [
      {
       "p": "The words after \"given\" tell you which row is the whole group."
      },
      {
       "w": "$24 + 28 = 52$ girls",
       "r": "Only this row can be chosen."
      },
      {
       "w": "$P(\\text{walks} \\mid \\text{girl}) = \\dfrac{24}{52} = \\dfrac{6}{13}$",
       "r": "Walkers among the girls.",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         "$24$ walking girls out of $52$ girls"
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "k": "A little under half is right, since $24$ is just below $28$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$P(A \\cap B) = 0.12$, $P(A) = 0.3$ and $P(B) = 0.4$. A student says $P(A \\mid B) = \\dfrac{0.12}{0.3}$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "This gives $P(B \\mid A) = 0.4$.",
       "ok": false,
       "y": "Accepted the probability with the condition reversed."
      },
      {
       "t": "They should multiply $0.12$ by $0.3$",
       "fb": "A conditional probability is a quotient.",
       "ok": false,
       "y": "Multiplied where a quotient is needed."
      },
      {
       "t": "They divided by $P(A)$ instead of $P(B)$",
       "fb": "The condition is $B$, so the answer is $\\dfrac{0.12}{0.4} = 0.3$.",
       "ok": true
      },
      {
       "t": "The numerator should be $P(A)$",
       "fb": "The numerator is the overlap.",
       "ok": false,
       "y": "Put a single event where the overlap belongs."
      }
     ],
     "sol": [
      {
       "p": "Check which event stands after the bar."
      },
      {
       "w": "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$",
       "r": "The condition goes underneath.",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         ""
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "w": "$= \\dfrac{0.12}{0.4} = 0.3$",
       "r": "Divide by the probability of $B$."
      },
      {
       "k": "Multiplying back, $0.3 \\times 0.4 = 0.12$ recovers the overlap."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A test finds that $P(\\text{rain} \\mid \\text{clouds}) = 0.5$ and $P(\\text{clouds} \\mid \\text{rain}) = 0.95$. What does this show?",
     "opts": [
      {
       "t": "Rain and clouds are independent",
       "fb": "Independence would give $P(\\text{rain} \\mid \\text{clouds}) = P(\\text{rain})$.",
       "ok": false,
       "y": "Claimed independence, although rain changes with cloud."
      },
      {
       "t": "Reversing the condition changes the probability",
       "fb": "The two denominators are different.",
       "ok": true
      },
      {
       "t": "One of the values must be wrong",
       "fb": "Both can be correct.",
       "ok": false,
       "y": "Assumed that two different numbers cannot both be right."
      },
      {
       "t": "It rains on $95\\%$ of days",
       "fb": "The $0.95$ is only for days with rain.",
       "ok": false,
       "y": "Took a conditional value for an overall rate."
      }
     ],
     "sol": [
      {
       "p": "Write both as fractions and compare their bottoms."
      },
      {
       "w": "$P(R \\mid C) = \\dfrac{P(R \\cap C)}{P(C)} = 0.5$ and $P(C \\mid R) = \\dfrac{P(R \\cap C)}{P(R)} = 0.95$",
       "r": "Let $R$ be rain and $C$ be clouds. The tops match.",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         ""
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "w": "$P(C) \\ne P(R)$",
       "r": "Different bottoms give different values."
      },
      {
       "k": "Cloud is much more common than rain, so most rain has cloud but much cloud has no rain."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "From a table",
     "stem": "The table shows $80$ customers at a cafe.\n\n|   ¦ Hot drink ¦ Cold drink\n| Morning ¦ $27$ ¦ $9$\n| Afternoon ¦ $14$ ¦ $30$\n\nOne customer is chosen at random. Find the probability that the customer:",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "had a cold drink",
       "sol": [
        {
         "p": "No condition is given, so the whole table is the total."
        },
        {
         "w": "$P(\\text{cold}) = \\dfrac{9 + 30}{80} = \\dfrac{39}{80}$",
         "r": "Add the cold column.",
         "m": "A1",
         "rules": [
          [
           "Probability",
           "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
           "favorable $39$, total $80$"
          ]
         ],
         "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
        },
        {
         "k": "Hot drinks take the other $41$ of the $80$ customers."
        }
       ],
       "ans": "$\\dfrac{39}{80}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "had a cold drink, given that they came in the afternoon",
       "sol": [
        {
         "p": "\"Given afternoon\" shrinks the group to one row."
        },
        {
         "w": "$14 + 30 = 44$",
         "r": "Total the afternoon row.",
         "m": "M1"
        },
        {
         "w": "$P(\\text{cold} \\mid \\text{afternoon}) = \\dfrac{30}{44} = \\dfrac{15}{22}$",
         "r": "Cold drinks within that row.",
         "m": "A1",
         "rules": [
          [
           "Conditional probability",
           "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
           "$30$ of the $44$"
          ]
         ],
         "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
        },
        {
         "k": "The hot share of the row is $\\tfrac{14}{44}$, and the two shares make $1$."
        }
       ],
       "ans": "$\\dfrac{15}{22}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "came in the morning, given that they had a hot drink",
       "sol": [
        {
         "p": "Now the condition picks a column, not a row."
        },
        {
         "w": "$27 + 14 = 41$",
         "r": "Total the hot drink column.",
         "m": "M1"
        },
        {
         "w": "$P(\\text{morning} \\mid \\text{hot}) = \\dfrac{27}{41}$",
         "r": "Morning entries within that column.",
         "m": "A1",
         "rules": [
          [
           "Conditional probability",
           "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
           "$27$ of the $41$"
          ]
         ],
         "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
        },
        {
         "k": "About two thirds, which fits $27$ being nearly twice $14$."
        }
       ],
       "ans": "$\\dfrac{27}{41}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a3-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Use the formula",
     "stem": "$P(A) = 0.55$, $P(B) = 0.4$ and $P(A \\cup B) = 0.73$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $P(A \\cap B)$.",
       "sol": [
        {
         "p": "Use the addition rule backwards to find the overlap."
        },
        {
         "w": "$0.73 = 0.55 + 0.4 - P(A \\cap B)$",
         "r": "Substitute the three values.",
         "m": "M1",
         "rules": [
          [
           "Addition rule",
           "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
           ""
          ]
         ],
         "y": "Adding $P(A)$ and $P(B)$ counts the overlap twice, so take it away once."
        },
        {
         "w": "$P(A \\cap B) = 0.95 - 0.73 = 0.22$",
         "r": "Solve for the overlap.",
         "m": "A1"
        },
        {
         "f": "[[venn A B | 0.33 | 0.22 | 0.18 | 0.27]]",
         "c": ""
        },
        {
         "k": "Filling the diagram, $0.33 + 0.22 + 0.18$ gives back $0.73$."
        }
       ],
       "ans": "$0.22$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $P(A \\mid B)$.",
       "sol": [
        {
         "p": "Divide the overlap by the probability of the condition."
        },
        {
         "w": "$P(A \\mid B) = \\dfrac{0.22}{0.4}$",
         "r": "Use the overlap just found.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability",
           "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
           ""
          ]
         ],
         "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
        },
        {
         "w": "$= 0.55$",
         "r": "Divide the two decimals.",
         "m": "A1"
        },
        {
         "k": "Multiplying, $0.55$ of $0.4$ is $0.22$."
        }
       ],
       "ans": "$0.55$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find $P(A \\mid B')$.",
       "sol": [
        {
         "p": "The new condition is \"not $B$\", so both parts of the fraction change."
        },
        {
         "w": "$P(A \\cap B') = 0.55 - 0.22 = 0.33$",
         "r": "Take the part of $A$ outside $B$.",
         "m": "M1"
        },
        {
         "w": "$P(B') = 1 - 0.4 = 0.6$",
         "r": "Complement the condition.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "the event is $B$"
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$P(A \\mid B') = \\dfrac{0.33}{0.6} = 0.55$",
         "r": "Divide the part by the whole.",
         "m": "A1",
         "rules": [
          [
           "Conditional probability",
           "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
           ""
          ]
         ],
         "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
        },
        {
         "n": "$P(A \\mid B) = P(A \\mid B') = P(A) = 0.55$, so $A$ and $B$ are independent."
        },
        {
         "k": "Weighting both cases, $0.4 \\times 0.55 + 0.6 \\times 0.55$ returns $P(A)$."
        }
       ],
       "ans": "$0.55$"
      }
     ],
     "marks": 7
    },
    {
     "id": "a3-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two draws with a condition",
     "stem": "A pack holds $7$ working batteries and $3$ dead ones. Two are taken at random without replacement.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that at least one is dead.",
       "sol": [
        {
         "p": "\"At least one dead\" is the opposite of \"both work\"."
        },
        {
         "f": "[[tree W 7/10 > W 6/9, D 3/9 | D 3/10 > W 7/9, D 2/9]]",
         "c": "W is a working battery and D is a dead one."
        },
        {
         "w": "$1 - \\dfrac{7}{10} \\times \\dfrac{6}{9}$",
         "r": "Remove the path with two working batteries.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "$A$ is \"both work\""
          ],
          [
           "Tree diagram paths",
           "multiply along a path, then add the paths that count",
           "working, then working"
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$.\nAlong one path every step happens. Two different paths can never happen together."
        },
        {
         "w": "$= 1 - \\dfrac{42}{90} = \\dfrac{8}{15}$",
         "r": "Subtract and simplify.",
         "m": "A1"
        },
        {
         "k": "The three paths with a dead battery, $\\tfrac{21}{90} + \\tfrac{21}{90} + \\tfrac{6}{90}$, give $\\tfrac{48}{90}$."
        }
       ],
       "ans": "$\\dfrac{8}{15}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability that both are dead, given that at least one is dead.",
       "sol": [
        {
         "p": "Restrict to the cases with a dead battery, then see how many of them have two."
        },
        {
         "w": "$P(\\text{both dead}) = \\dfrac{3}{10} \\times \\dfrac{2}{9} = \\dfrac{1}{15}$",
         "r": "Follow dead, then dead.",
         "m": "A1",
         "rules": [
          [
           "Tree diagram paths",
           "multiply along a path, then add the paths that count",
           "both branches are dead"
          ]
         ],
         "y": "Along one path every step happens. Two different paths can never happen together."
        },
        {
         "w": "$\\dfrac{P(\\text{both dead})}{P(\\text{at least one dead})}$",
         "r": "Every \"both\" case already has at least one.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability",
           "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
           "the overlap is \"both dead\""
          ]
         ],
         "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
        },
        {
         "w": "$= \\dfrac{1}{15} \\div \\dfrac{8}{15} = \\dfrac18$",
         "r": "Divide the fractions.",
         "m": "A1"
        },
        {
         "k": "Among pairs, $3$ have two dead and $24$ have at least one, again one eighth."
        }
       ],
       "ans": "$\\dfrac18$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the probability that the first is dead, given that the second is dead.",
       "sol": [
        {
         "p": "Find every way the second can be dead, then see how much of that began with a dead one."
        },
        {
         "w": "$\\dfrac{3}{10} \\times \\dfrac29 + \\dfrac{7}{10} \\times \\dfrac39 = \\dfrac{27}{90}$",
         "r": "This is the chance the second is dead: dead twice, or working then dead.",
         "m": "M1",
         "rules": [
          [
           "Tree diagram paths",
           "multiply along a path, then add the paths that count",
           "two paths end in a dead battery"
          ]
         ],
         "y": "Along one path every step happens. Two different paths can never happen together."
        },
        {
         "w": "$\\dfrac{6}{90} \\div \\dfrac{27}{90}$",
         "r": "Divide the chance that both are dead by the chance the second is.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability",
           "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
           ""
          ]
         ],
         "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
        },
        {
         "w": "$= \\dfrac{6}{27} = \\dfrac29$",
         "r": "Simplify the fraction.",
         "m": "A1"
        },
        {
         "k": "By symmetry it matches the chance the second is dead given a dead first, which is $\\tfrac29$."
        }
       ],
       "ans": "$\\dfrac29$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 6,
   "title": "Independent and dependent events",
   "skills": "3.05",
   "topic": "Probability",
   "uses": [
    4,
    5
   ],
   "goal": "Test whether events are independent, and use independence correctly.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p6-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$A$ and $B$ are independent. Which statement must be true?",
     "opts": [
      {
       "t": "$P(A) = P(B)$",
       "fb": "The two events can have different probabilities.",
       "ok": false,
       "y": "Asked for equal chances, which independence does not need."
      },
      {
       "t": "$P(A \\cup B) = P(A) + P(B)$",
       "fb": "This is true only for mutually exclusive events.",
       "ok": false,
       "y": "Gave the rule for events with no overlap."
      },
      {
       "t": "$P(A \\cap B) = 0$",
       "fb": "This means mutually exclusive.",
       "ok": false,
       "y": "Described events that cannot happen together."
      },
      {
       "t": "$P(A \\cap B) = P(A) \\cdot P(B)$",
       "fb": "This is the test for independence.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Independent events obey the product rule."
      },
      {
       "w": "$P(A \\cap B) = P(A) \\cdot P(B)$",
       "r": "This defines independence.",
       "rules": [
        [
         "Independent events",
         "$P(A \\cap B) = P(A) \\times P(B)$",
         ""
        ]
       ],
       "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
      },
      {
       "w": "$P(A \\mid B) = \\dfrac{P(A) \\cdot P(B)}{P(B)} = P(A)$",
       "r": "Knowing $B$ leaves $A$ unchanged.",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         ""
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "k": "Two coin tosses fit: the chance of two heads is $\\tfrac12 \\cdot \\tfrac12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says, \"Mutually exclusive events are independent, because they have nothing to do with each other.\" Both events have positive probabilities. Why is this wrong?",
     "opts": [
      {
       "t": "If one happens, the other cannot, so knowing one changes the other",
       "fb": "$P(A \\mid B) = 0$, which is not $P(A)$.",
       "ok": true
      },
      {
       "t": "Mutually exclusive events always happen together",
       "fb": "They never happen together.",
       "ok": false,
       "y": "Claimed the opposite of what mutually exclusive means."
      },
      {
       "t": "Independent events must have equal probabilities",
       "fb": "They do not need to.",
       "ok": false,
       "y": "Added a condition that independence does not have."
      },
      {
       "t": "It is correct",
       "fb": "Compare $P(A \\cap B) = 0$ with $P(A)P(B) > 0$.",
       "ok": false,
       "y": "Accepted the claim without testing the product."
      }
     ],
     "sol": [
      {
       "p": "Compare the overlap with the product that independence requires."
      },
      {
       "f": "[[geo auto 260 140 | plain -4.6,-2.2 4.6,-2.2 4.6,2.2 -4.6,2.2 | circ -2.1,0 1.6 | circ 2.1,0 1.6 | name -2.1,0 A | name 2.1,0 B]]",
       "c": "The circles do not overlap. If $A$ happens, $B$ cannot."
      },
      {
       "w": "$P(A \\cap B) = 0$",
       "r": "They never occur together.",
       "rules": [
        [
         "Mutually exclusive events",
         "$P(A \\cap B) = 0$",
         ""
        ]
       ],
       "y": "The two events cannot happen in the same trial, so there is nothing in the overlap."
      },
      {
       "w": "$P(A) \\cdot P(B) > 0$",
       "r": "Both factors are positive."
      },
      {
       "w": "$P(A \\cap B) \\ne P(A) \\cdot P(B)$",
       "r": "So the product rule fails.",
       "rules": [
        [
         "Independent events",
         "$P(A \\cap B) = P(A) \\times P(B)$",
         "it does not hold here"
        ]
       ],
       "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
      },
      {
       "k": "If one card is red it is certainly not black, so the colors depend strongly on each other."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p6-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which pair of events is dependent?",
     "opts": [
      {
       "t": "Tossing heads on a coin and rolling an even number on a die",
       "fb": "The coin does not affect the die.",
       "ok": false,
       "y": "The coin and the die cannot influence each other."
      },
      {
       "t": "Drawing a red card, putting it back, then drawing another red card",
       "fb": "The pack is the same each time.",
       "ok": false,
       "y": "Replacing the card restores the same pack."
      },
      {
       "t": "Drawing a red card, then drawing a second red card without putting the first back",
       "fb": "The first draw changes the pack.",
       "ok": true
      },
      {
       "t": "Rolling a $6$, then rolling another $6$",
       "fb": "The die does not remember the first roll.",
       "ok": false,
       "y": "A die keeps no memory of earlier rolls."
      }
     ],
     "sol": [
      {
       "p": "Events are dependent when the first one changes the chances for the second."
      },
      {
       "f": "[[tree R 26/52 > R 25/51, B 26/51 | B 26/52 > R 26/51, B 25/51]]",
       "c": "Cards kept out: the second set of branches depends on the first card."
      },
      {
       "w": "$\\tfrac{26}{52}$ if the first card goes back",
       "r": "Nothing has changed."
      },
      {
       "w": "$\\tfrac{25}{51}$ if a red card stays out",
       "r": "The chance has moved, so the draws depend.",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         "$25$ red cards among $51$"
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "k": "The two fractions, $0.5$ and about $0.49$, are close but not equal."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$P(A) = 0.4$, $P(B) = 0.25$ and $P(A \\cap B) = 0.1$. What can you conclude?",
     "opts": [
      {
       "t": "$A$ and $B$ are mutually exclusive",
       "fb": "The overlap is not $0$.",
       "ok": false,
       "y": "Missed that the events share outcomes."
      },
      {
       "t": "$A$ and $B$ are independent",
       "fb": "$0.4 \\times 0.25 = 0.1$, which matches.",
       "ok": true
      },
      {
       "t": "$P(A \\mid B) = 0.25$",
       "fb": "$P(A \\mid B) = \\tfrac{0.1}{0.25} = 0.4$.",
       "ok": false,
       "y": "Divided by the wrong event."
      },
      {
       "t": "$A$ and $B$ are dependent",
       "fb": "The product rule holds, so they are independent.",
       "ok": false,
       "y": "Read a passing test as a failing one."
      }
     ],
     "sol": [
      {
       "p": "Test the product of the two probabilities against the overlap."
      },
      {
       "f": "[[venn A B | 0.3 | 0.1 | 0.15 | 0.45]]",
       "c": "The overlap equals 0.4 × 0.25, so the events are independent."
      },
      {
       "w": "$P(A) \\cdot P(B) = 0.4 \\times 0.25 = 0.1$",
       "r": "Multiply."
      },
      {
       "w": "$P(A \\cap B) = 0.1$",
       "r": "The two agree, so the events are independent.",
       "rules": [
        [
         "Independent events",
         "$P(A \\cap B) = P(A) \\times P(B)$",
         ""
        ]
       ],
       "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
      },
      {
       "k": "Within $B$, the share of $A$ is $0.1 \\div 0.25 = 0.4$, the same as overall."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use independence",
     "stem": "A spinner lands on green with probability $0.3$. A fair die is rolled at the same time.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability of green and a number greater than $4$.",
       "sol": [
        {
         "p": "The spinner cannot affect the die, so multiply."
        },
        {
         "w": "$P(G \\cap F) = 0.3 \\times \\dfrac26$",
         "r": "Let $G$ be green and $F$ be a roll above $4$.",
         "m": "M1",
         "rules": [
          [
           "Independent events",
           "$P(A \\cap B) = P(A) \\times P(B)$",
           ""
          ]
         ],
         "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
        },
        {
         "w": "$= 0.1$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "In $60$ tries, green comes about $18$ times and a third of those, $6$, show $5$ or $6$."
        }
       ],
       "ans": "$0.1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability of green or a number greater than $4$.",
       "sol": [
        {
         "p": "Add the two chances and remove the case counted twice."
        },
        {
         "f": "[[venn G >4 | 0.2 | 0.1 | 0.23 | 0.47]]",
         "c": "The overlap is counted once in the union."
        },
        {
         "w": "$P(G \\cup F) = 0.3 + \\dfrac13 - 0.1$",
         "r": "Use the overlap from before.",
         "m": "M1",
         "rules": [
          [
           "Addition rule",
           "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
           ""
          ]
         ],
         "y": "Adding $P(A)$ and $P(B)$ counts the overlap twice, so take it away once."
        },
        {
         "w": "$= \\dfrac{8}{15} = 0.533$ $(0.533333\\ldots)$",
         "r": "Combine the three terms.",
         "m": "A1"
        },
        {
         "k": "The chance of neither is $0.7 \\times \\tfrac23 = \\tfrac{7}{15}$, which completes $1$."
        }
       ],
       "ans": "$\\dfrac{8}{15} = 0.533$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Test for independence",
     "stem": "A survey asks $200$ people about glasses and reading.\n\n|   ¦ Reads daily ¦ Does not read daily\n| Wears glasses ¦ $42$ ¦ $38$\n| No glasses ¦ $48$ ¦ $72$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $P(\\text{reads daily})$ and $P(\\text{reads daily} \\mid \\text{glasses})$.",
       "sol": [
        {
         "p": "Let $R$ be \"reads daily\" and $G$ be \"wears glasses\". The first probability is about everyone. The second is only about the people with glasses, so its denominator is smaller."
        },
        {
         "w": "$P(R) = \\dfrac{42 + 48}{200} = \\dfrac{90}{200} = 0.45$",
         "r": "Divide all the daily readers by all the people.",
         "m": "A1",
         "rules": [
          [
           "Probability",
           "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
           "$n(R) = 42 + 48$, total $200$"
          ]
         ],
         "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
        },
        {
         "w": "$P(R \\mid G) = \\dfrac{42}{42 + 38} = \\dfrac{42}{80} = 0.525$",
         "r": "Use only the row for people with glasses.",
         "m": "A1",
         "rules": [
          [
           "Conditional probability",
           "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
           "$n(R \\cap G) = 42$, $n(G) = 42 + 38$"
          ]
         ],
         "y": "\"Given glasses\" means you already know the person wears glasses. Nobody else can be the person, so they leave the total."
        },
        {
         "k": "People without glasses read daily at a rate of $\\dfrac{48}{120} = 0.4$. The rate for everyone, $0.45$, must lie between $0.4$ and $0.525$, and it does."
        }
       ],
       "ans": "$0.45$ and $0.525$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Are the two events independent in this group? Explain.",
       "sol": [
        {
         "p": "Independent means that knowing about glasses tells you nothing about reading. So compare the two probabilities from part (a)."
        },
        {
         "w": "$P(R \\mid G) = 0.525$ and $P(R) = 0.45$",
         "r": "Compare the probability with the condition and the probability without it.",
         "m": "M1",
         "rules": [
          [
           "Test for independence",
           "$P(A \\mid B) = P(A)$",
           "$A$ is $R$, $B$ is $G$"
          ]
         ],
         "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
        },
        {
         "w": "$0.525 \\ne 0.45$, so the events are not independent.",
         "r": "State the conclusion and the reason.",
         "m": "R1"
        },
        {
         "k": "Use the other test, $P(A \\cap B) = P(A) \\cdot P(B)$. Here $\\tfrac{42}{200} = 0.21$ but $0.45 \\times 0.4 = 0.18$, so they are not equal."
        }
       ],
       "ans": "No"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "How many of the $80$ people with glasses would read daily if the events were independent?",
       "sol": [
        {
         "p": "If the events were independent, people with glasses would read daily at the same rate as everyone."
        },
        {
         "w": "$80 \\times 0.45$",
         "r": "Multiply the number of people with glasses by the rate for everyone.",
         "m": "M1",
         "rules": [
          [
           "Expected number",
           "$n \\times P(A)$",
           "$n = 80$, $P(R) = 0.45$"
          ]
         ],
         "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
        },
        {
         "w": "$= 36$",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "$\\dfrac{36}{80} = 0.45$, which matches $P(R)$. The survey found $42$, which is more than $36$, so the events are not independent."
        }
       ],
       "ans": "$36$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a3-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find an unknown",
     "stem": "$A$ and $B$ are independent, $P(A) = p$, $P(B) = p + 0.1$ and $P(A \\cup B) = 0.64$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $p^2 - 1.9p + 0.54 = 0$.",
       "sol": [
        {
         "p": "Write the overlap using independence, then place it in the addition rule."
        },
        {
         "w": "$P(A \\cap B) = p(p + 0.1)$",
         "r": "Multiply the two chances.",
         "m": "M1",
         "rules": [
          [
           "Independent events",
           "$P(A \\cap B) = P(A) \\times P(B)$",
           "$P(A) = p$, $P(B) = p + 0.1$"
          ]
         ],
         "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
        },
        {
         "w": "$0.64 = p + (p + 0.1) - p(p + 0.1)$",
         "r": "Fill in the union.",
         "m": "M1",
         "rules": [
          [
           "Addition rule",
           "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
           ""
          ]
         ],
         "y": "Adding $P(A)$ and $P(B)$ counts the overlap twice, so take it away once."
        },
        {
         "w": "$0.64 = 1.9p + 0.1 - p^2$",
         "r": "Expand and collect.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$p(p + 0.1) = p^2 + 0.1p$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$p^2 - 1.9p + 0.54 = 0$",
         "r": "Bring everything to one side.",
         "m": "AG"
        },
        {
         "k": "Putting $p = 0.35$, near the root, into the union formula gives about $0.64$."
        }
       ],
       "ans": "$p^2 - 1.9p + 0.54 = 0$, as required"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $p$.",
       "sol": [
        {
         "p": "Solve the quadratic and keep only a value that can be a probability."
        },
        {
         "w": "$p = \\dfrac{1.9 \\pm \\sqrt{(-1.9)^2 - 4(1)(0.54)}}{2} = \\dfrac{1.9 \\pm \\sqrt{1.45}}{2}$",
         "r": "You may also graph it and find the root.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 1$, $b = -1.9$, $c = 0.54$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$p = 0.348$ $(0.347920\\ldots)$",
         "r": "The other root, about $1.55$, is above $1$.",
         "m": "A1"
        },
        {
         "k": "The two roots must add to $1.9$, and $0.348 + 1.552$ does."
        }
       ],
       "ans": "$p = 0.348$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that exactly one of $A$ and $B$ happens.",
       "sol": [
        {
         "p": "Exactly one is the union without the overlap."
        },
        {
         "w": "$0.64 - p(p + 0.1)$",
         "r": "Remove the shared part.",
         "m": "M1",
         "rules": [
          [
           "Independent events",
           "$P(A \\cap B) = P(A) \\times P(B)$",
           "the overlap is the product"
          ]
         ],
         "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
        },
        {
         "w": "$= 0.64 - 0.155840\\ldots = 0.484$ $(0.484159\\ldots)$",
         "r": "Use the unrounded $p$.",
         "m": "A1"
        },
        {
         "f": "[[venn A B | 0.192 | 0.156 | 0.292 | 0.360]]",
         "c": "The probability of exactly one event is 0.192 + 0.292."
        },
        {
         "k": "The two single regions, $0.192$ and $0.292$, add to the same value."
        }
       ],
       "ans": "$0.484$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 7,
   "title": "Bayes' formula",
   "skills": "3.06",
   "topic": "Probability",
   "uses": [
    5
   ],
   "goal": "Reverse a conditional probability: find the chance of a cause when you know the result.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "When do you need Bayes' formula?",
     "opts": [
      {
       "t": "You want the number of ways to choose a group",
       "fb": "Use combinations.",
       "ok": false,
       "y": "Counting groups involves no probability that is already known."
      },
      {
       "t": "You want the probability of two independent events",
       "fb": "Multiply their probabilities.",
       "ok": false,
       "y": "No condition has to be turned around when events do not affect each other."
      },
      {
       "t": "You want $P(A \\cup B)$",
       "fb": "Use the addition rule.",
       "ok": false,
       "y": "\"Or\" joins two events, but it conditions on neither."
      },
      {
       "t": "You know $P(\\text{result} \\mid \\text{cause})$ and want $P(\\text{cause} \\mid \\text{result})$",
       "fb": "Bayes' formula reverses the condition.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Bayes' formula turns a conditional probability around, so look for the two directions."
      },
      {
       "w": "$P(C \\mid R) = \\dfrac{P(C \\cap R)}{P(R)}$",
       "r": "Let $C$ be the cause and $R$ the result.",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         ""
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "w": "$P(C \\cap R) = P(C) \\times P(R \\mid C)$",
       "r": "Build the overlap from the direction you know.",
       "rules": [
        [
         "Tree diagram paths",
         "multiply along a path, then add the paths that count",
         ""
        ]
       ],
       "y": "Along one path every step happens. Two different paths can never happen together."
      },
      {
       "w": "$P(C \\mid R) = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
       "r": "Put the path over all the ways to get the result.",
       "rules": [
        [
         "Bayes' formula",
         "$P(C \\mid R) = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
         ""
        ]
       ],
       "y": "$P(C \\cap R)$ can be built from either end, so divide by the chance of what you already know."
      },
      {
       "k": "The known probability has the cause after the bar, and the wanted one has the result there."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p7-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Machine X makes $60\\%$ of the parts and machine Y makes $40\\%$. Of these, $2\\%$ from X and $5\\%$ from Y are faulty. A part is faulty, and you want the probability that it came from Y. What do you find first?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$0.4 + 0.05$",
       "fb": "Multiply along a branch instead of adding.",
       "ok": false,
       "y": "Added a share of the parts to a fault rate."
      },
      {
       "t": "$P(\\text{faulty}) = 0.6(0.02) + 0.4(0.05)$",
       "fb": "This is the denominator: every path that ends in \"faulty\".",
       "ok": true
      },
      {
       "t": "$\\dfrac{0.05}{0.07}$",
       "fb": "This ignores how many parts each machine makes.",
       "ok": false,
       "y": "Compared the two fault rates as if both machines made equal numbers."
      },
      {
       "t": "$0.05 - 0.02$",
       "fb": "The difference is not a probability of anything here.",
       "ok": false,
       "y": "Subtracted two conditional values that have different totals behind them."
      }
     ],
     "sol": [
      {
       "p": "The question conditions on \"faulty\", so first find how likely a faulty part is."
      },
      {
       "f": "[[tree X 0.6 > F 0.02, F' 0.98 | Y 0.4 > F 0.05, F' 0.95]]",
       "c": "F means faulty. Two paths end in F."
      },
      {
       "w": "$0.6(0.02) + 0.4(0.05) = 0.032$",
       "r": "Add the two paths that end in F, for faulty.",
       "rules": [
        [
         "Tree diagram paths",
         "multiply along a path, then add the paths that count",
         ""
        ]
       ],
       "y": "Along one path every step happens. Two different paths can never happen together."
      },
      {
       "w": "$\\dfrac{0.4(0.05)}{0.032} = 0.625$",
       "r": "Divide the path through Y by that total.",
       "rules": [
        [
         "Bayes' formula",
         "$P(C \\mid R) = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
         ""
        ]
       ],
       "y": "$P(C \\cap R)$ can be built from either end, so divide by the chance of what you already know."
      },
      {
       "k": "In $1000$ parts, X gives $12$ faulty and Y gives $20$, so Y is behind $20$ of $32$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A test for a rare condition is positive for $99\\%$ of people who have it. Sam's test is positive. Sam says, \"There is a $99\\%$ chance that I have it.\" What is the mistake?",
     "opts": [
      {
       "t": "There is no mistake",
       "fb": "The answer also depends on how common the condition is.",
       "ok": false,
       "y": "Accepted the reversed probability without checking how rare the condition is."
      },
      {
       "t": "Sam confused $P(\\text{positive} \\mid \\text{has it})$ with $P(\\text{has it} \\mid \\text{positive})$",
       "fb": "If the condition is rare, most positive results can come from people without it.",
       "ok": true
      },
      {
       "t": "The test must be wrong",
       "fb": "The test can be accurate and Sam can still be mistaken.",
       "ok": false,
       "y": "Blamed the test, although the error is in how the figure is read."
      },
      {
       "t": "The chance is $1\\%$",
       "fb": "$1\\%$ is the chance of a negative result for a person who has it.",
       "ok": false,
       "y": "Used the leftover of the given figure, which answers a different question."
      }
     ],
     "sol": [
      {
       "p": "Read what the $99\\%$ is a percentage of, then ask what Sam needs."
      },
      {
       "f": "[[tree C 0.001 > + 0.99, − 0.01 | C' 0.999 > + 0.02, − 0.98]]",
       "c": "An example for a rare condition C. Most of the positive results come from the lower branch, the people without it."
      },
      {
       "w": "$P(\\text{positive} \\mid \\text{has it}) = 0.99$",
       "r": "This is what the test maker states."
      },
      {
       "w": "$\\dfrac{0.001 \\times 0.99}{0.001 \\times 0.99 + 0.999 \\times 0.02} = 0.047$ $(0.047210\\ldots)$",
       "r": "For Sam's direction, divide the true positives by all positives.",
       "rules": [
        [
         "Bayes' formula",
         "$P(C \\mid R) = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
         ""
        ]
       ],
       "y": "$P(C \\cap R)$ can be built from either end, so divide by the chance of what you already know."
      },
      {
       "w": "$0.047$ is far below $0.99$",
       "r": "The two directions can differ greatly."
      },
      {
       "k": "In $100\\,000$ people, $99$ true positives stand against $1998$ false ones."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a Bayes calculation, the probability of a cause was $0.10$ before a test and $0.45$ after a positive result. What does this mean?",
     "opts": [
      {
       "t": "The result has no effect",
       "fb": "The probability went from $0.10$ to $0.45$.",
       "ok": false,
       "y": "Overlooked the change from before the test to after it."
      },
      {
       "t": "The test is right $45\\%$ of the time",
       "fb": "$0.45$ is about this result, not about the test in general.",
       "ok": false,
       "y": "Took a probability about one case as the accuracy of the test."
      },
      {
       "t": "The cause is now certain",
       "fb": "That would be a probability of $1$.",
       "ok": false,
       "y": "Read a rise in probability as proof."
      },
      {
       "t": "The result makes the cause more likely, but it is still less likely than not",
       "fb": "$0.45$ is below $0.5$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare the new value with the old one, and then with one half."
      },
      {
       "w": "Before: $0.10$, after: $0.45$",
       "r": "The extra information raised the probability.",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         "the condition is a positive test"
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "w": "$0.45 < 0.5$",
       "r": "The other causes together still have $0.55$.",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the event is the cause"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "k": "A share of $45\\%$ means about $9$ of every $20$ positive results come from this cause."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two bakeries",
     "stem": "A cafe buys $70\\%$ of its bread from bakery A and $30\\%$ from bakery B. Of the loaves, $4\\%$ from A and $10\\%$ from B arrive late.\n\n[[tree A 0.7 > L 0.04, L' 0.96 | B 0.3 > L 0.10, L' 0.90]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that a loaf is late.",
       "sol": [
        {
         "p": "A loaf can be late from either bakery, so add both ways."
        },
        {
         "w": "$0.7(0.04) + 0.3(0.10)$",
         "r": "Follow each branch that ends in L, for late.",
         "m": "M1",
         "rules": [
          [
           "Tree diagram paths",
           "multiply along a path, then add the paths that count",
           ""
          ]
         ],
         "y": "Along one path every step happens. Two different paths can never happen together."
        },
        {
         "w": "$= 0.028 + 0.030 = 0.058$",
         "r": "Add the two products.",
         "m": "A1",
         "rules": [
          [
           "Addition principle",
           "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
           "a loaf comes from one bakery only"
          ]
         ],
         "y": "Separate cases share nothing, so no result is counted twice."
        },
        {
         "k": "The answer must lie between the two late rates, $0.04$ and $0.10$, nearer to that of A."
        }
       ],
       "ans": "$0.058$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A loaf is late. Find the probability that it came from bakery B.",
       "sol": [
        {
         "p": "\"Late\" is now known, so compare the path through B with all the late paths."
        },
        {
         "f": "[[geo auto 330 60 | poly 0,0 6.8,0 6.8,1.2 0,1.2 | name 3.4,0.6 P(A and L) = 0.028 | part 6.8,0 14,0 14,1.2 6.8,1.2 | name 10.4,0.6 P(B and L) = 0.030]]",
         "c": "Let $L$ mean that the loaf is late, and let $P$ stand for probability. The whole bar is all the late bread, $0.058$."
        },
        {
         "w": "$P(B \\mid L) = \\dfrac{P(B)\\,P(L \\mid B)}{P(L)} = \\dfrac{0.030}{0.058}$",
         "r": "Let $B$ be bakery B and $L$ a late loaf.",
         "m": "M1",
         "rules": [
          [
           "Bayes' formula",
           "$P(C \\mid R) = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
           ""
          ]
         ],
         "y": "$P(C \\cap R)$ can be built from either end, so divide by the chance of what you already know."
        },
        {
         "w": "$= 0.517$ $(0.517241\\ldots)$",
         "r": "Divide the two decimals.",
         "m": "A1"
        },
        {
         "k": "Of $1000$ loaves, $30$ late ones come from B and $28$ from A, so B is just over half."
        }
       ],
       "ans": "$0.517$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A screening test",
     "stem": "$2\\%$ of a population has a condition. A test is positive for $95\\%$ of people with it and for $8\\%$ of people without it.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the probability that a random person tests positive.",
       "sol": [
        {
         "p": "A positive result can come from someone with or without the condition."
        },
        {
         "f": "[[tree C 0.02 > + 0.95, − 0.05 | C' 0.98 > + 0.08, − 0.92]]",
         "c": "C is the condition and + is a positive test."
        },
        {
         "w": "$0.02 \\times 0.95 = 0.019$",
         "r": "Follow \"has it, then positive\".",
         "m": "M1",
         "rules": [
          [
           "Tree diagram paths",
           "multiply along a path, then add the paths that count",
           ""
          ]
         ],
         "y": "Along one path every step happens. Two different paths can never happen together."
        },
        {
         "w": "$0.98 \\times 0.08 = 0.0784$",
         "r": "Follow \"does not have it, then positive\".",
         "m": "M1"
        },
        {
         "w": "$0.019 + 0.0784 = 0.0974$",
         "r": "Add the two ways of testing positive.",
         "m": "A1",
         "rules": [
          [
           "Addition principle",
           "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
           "a person cannot be in both groups"
          ]
         ],
         "y": "Separate cases share nothing, so no result is counted twice."
        },
        {
         "k": "The total sits between the two positive rates, $0.08$ and $0.95$, close to $0.08$."
        }
       ],
       "ans": "$0.0974$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A person tests positive. Find the probability that they have the condition.",
       "sol": [
        {
         "p": "Of all the positive results, find the share that are genuine."
        },
        {
         "h": "Method 1: Bayes' formula"
        },
        {
         "w": "$\\dfrac{0.019}{0.0974}$",
         "r": "Put the true positive path over every positive path.",
         "m": "M1",
         "rules": [
          [
           "Bayes' formula",
           "$P(C \\mid R) = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
           ""
          ]
         ],
         "y": "$P(C \\cap R)$ can be built from either end, so divide by the chance of what you already know."
        },
        {
         "w": "$= 0.195$ $(0.195071\\ldots)$",
         "r": "Divide the two decimals.",
         "m": "A1"
        },
        {
         "h": "Method 2: Imagine 10 000 people"
        },
        {
         "w": "$200$ have it and $190$ test positive. $9800$ do not, and $784$ test positive",
         "r": "Work out whole numbers of people.",
         "m": "M1",
         "rules": [
          [
           "Expected number",
           "$n \\times P(A)$",
           "each count is people times a probability"
          ]
         ],
         "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
        },
        {
         "w": "$\\dfrac{190}{190 + 784} = \\dfrac{190}{974} = 0.195$",
         "r": "Divide the true positives by all positives.",
         "m": "A1",
         "rules": [
          [
           "Conditional probability",
           "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
           ""
          ]
         ],
         "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
        },
        {
         "k": "About $1$ in $5$ positives is genuine, a large rise from $2$ in $100$."
        }
       ],
       "ans": "$0.195$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Explain why this value is so low, although the test is quite accurate.",
       "sol": [
        {
         "p": "Compare how many positives each group produces."
        },
        {
         "w": "Only $2\\%$ have the condition, so $98\\%$ can give a false positive",
         "r": "Compare the sizes of the two groups.",
         "m": "R1"
        },
        {
         "w": "$0.0784 > 0.019$",
         "r": "False positives outnumber true ones, so most positives are wrong.",
         "m": "R1",
         "rules": [
          [
           "Tree diagram paths",
           "multiply along a path, then add the paths that count",
           "these are the two paths to a positive"
          ]
         ],
         "y": "Along one path every step happens. Two different paths can never happen together."
        },
        {
         "k": "If half of the people had the condition, the same test would give $0.475$ against $0.04$."
        }
       ],
       "ans": "Most positive results come from the many people without the condition"
      }
     ],
     "marks": 7
    },
    {
     "id": "a3-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Three routes and an unknown",
     "stem": "A driver takes route A, B or C with probabilities $0.5$, $0.3$ and $0.2$. The probabilities of being late are $0.1$ for A, $0.2$ for B and $x$ for C. When the driver is late, the probability that they took route C is $\\dfrac{4}{15}$.\n\n[[tree A 0.5 > L 0.1, L' 0.9 | B 0.3 > L 0.2, L' 0.8 | C 0.2 > L x, L' 1−x]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $P(\\text{late})$ in terms of $x$.",
       "sol": [
        {
         "p": "There are three separate ways to be late, one for each route."
        },
        {
         "w": "$0.5(0.1) + 0.3(0.2) + 0.2x$",
         "r": "Follow the three branches that end in L, for late.",
         "m": "M1",
         "rules": [
          [
           "Tree diagram paths",
           "multiply along a path, then add the paths that count",
           ""
          ]
         ],
         "y": "Along one path every step happens. Two different paths can never happen together."
        },
        {
         "w": "$= 0.11 + 0.2x$",
         "r": "Multiply, then combine the constants.",
         "m": "A1"
        },
        {
         "k": "With $x = 0$ only routes A and B can make the driver late, which leaves $0.11$."
        }
       ],
       "ans": "$0.11 + 0.2x$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $x$.",
       "sol": [
        {
         "p": "The given $\\tfrac{4}{15}$ is route C's share of all late days."
        },
        {
         "f": "[[geo auto 320 60 | poly 0,0 4,0 4,1.2 0,1.2 | name 2,0.6 A: 0.05 | poly 4,0 8,0 8,1.2 4,1.2 | name 6,0.6 B: 0.06 | part 8,0 12,0 12,1.2 8,1.2 | name 10,0.6 C: 0.2x]]",
         "c": "This bar is all the late days. The darker part is route C."
        },
        {
         "w": "$\\dfrac{0.2x}{0.11 + 0.2x} = \\dfrac{4}{15}$",
         "r": "Put the route C path over the total.",
         "m": "M1",
         "rules": [
          [
           "Bayes' formula",
           "$P(C \\mid R) = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
           ""
          ]
         ],
         "y": "$P(C \\cap R)$ can be built from either end, so divide by the chance of what you already know."
        },
        {
         "w": "$15(0.2x) = 4(0.11 + 0.2x)$, so $3x = 0.44 + 0.8x$",
         "r": "Cross multiply and expand.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$4$ multiplies both terms"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$2.2x = 0.44$, so $x = 0.2$",
         "r": "Collect the $x$ terms and divide by $2.2$.",
         "m": "A1"
        },
        {
         "k": "With $x = 0.2$ the share is $0.04 \\div 0.15 = \\tfrac{4}{15}$."
        }
       ],
       "ans": "$x = 0.2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The driver is **not** late. Find the probability that they took route A.",
       "sol": [
        {
         "p": "\"Not late\" is now known, so use the branches that end in not late."
        },
        {
         "w": "$1 - (0.11 + 0.2 \\times 0.2) = 0.85$",
         "r": "Take the chance of being late from $1$.",
         "m": "",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "the event is \"late\""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$\\dfrac{0.5(1 - 0.1)}{0.85} = \\dfrac{0.45}{0.85}$",
         "r": "Put the route A path over the total.",
         "m": "M1",
         "rules": [
          [
           "Bayes' formula",
           "$P(C \\mid R) = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
           ""
          ]
         ],
         "y": "$P(C \\cap R)$ can be built from either end, so divide by the chance of what you already know."
        },
        {
         "w": "$= 0.529$ $(0.529411\\ldots)$",
         "r": "Divide the two decimals.",
         "m": "A1"
        },
        {
         "k": "The three \"not late\" paths, $0.45 + 0.24 + 0.16$, do add to $0.85$."
        }
       ],
       "ans": "$0.529$"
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
   "title": "Discrete and continuous data",
   "skills": "3.07",
   "topic": "Probability distributions",
   "uses": [],
   "goal": "Decide whether a variable is discrete or continuous, and what that means for its probabilities.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p8-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which variable is continuous?",
     "opts": [
      {
       "t": "A shoe size, such as $7$, $7\\tfrac12$ or $8$",
       "fb": "Fractions are allowed, but there are gaps between the possible values.",
       "ok": false,
       "y": "Half sizes are still a fixed list with jumps between them."
      },
      {
       "t": "The score on a die",
       "fb": "Only six values are possible.",
       "ok": false,
       "y": "A die shows one of six separate faces."
      },
      {
       "t": "The number of students in a race",
       "fb": "You count students, so only whole numbers are possible.",
       "ok": false,
       "y": "A head count moves in whole steps."
      },
      {
       "t": "The time a student takes to finish a race",
       "fb": "Time is measured, and it can take any value in an interval.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Ask how each value is obtained: by counting or by measuring."
      },
      {
       "w": "Counted values jump, measured values flow",
       "r": "Separate the two kinds."
      },
      {
       "w": "A time can be $12.3$ s, $12.31$ s or $12.314$ s",
       "r": "There is no gap between possible times."
      },
      {
       "k": "Between any two race times another time can fit, which is not true of head counts."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$X$ is continuous. What is $P(X = 5)$?",
     "opts": [
      {
       "t": "$0.5$",
       "fb": "This would be the area on one side of the median.",
       "ok": false,
       "y": "Gave the area of half the curve instead of one value."
      },
      {
       "t": "It depends on the mean",
       "fb": "The area above a single point is $0$ for any mean.",
       "ok": false,
       "y": "Linked the value to the mean, although a single point has no area anywhere."
      },
      {
       "t": "It is the height of the curve at $5$",
       "fb": "The height is not a probability.",
       "ok": false,
       "y": "Read the height of the curve as if it were a probability."
      },
      {
       "t": "$0$",
       "fb": "Probability is an area under a curve, and a single value has no width.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "For a continuous variable, every probability is an area."
      },
      {
       "f": "[[normal 5 1.5 | 3 7]]",
       "c": "A probability is an area. One single value has no width, so its area is 0."
      },
      {
       "w": "$P(5 \\le X \\le 5)$ is an area of width $0$",
       "r": "A single value has no width.",
       "rules": [
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         "$a = b = 5$"
        ]
       ],
       "y": "The whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "w": "$P(X = 5) = 0$",
       "r": "No width means no area."
      },
      {
       "k": "So $P(X < 5)$ and $P(X \\le 5)$ are equal for a continuous variable."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$X$ is the number of goals in a match. A student writes $P(X > 2) = P(X \\ge 2)$. What is wrong?",
     "opts": [
      {
       "t": "Goals are continuous",
       "fb": "Goals are counted.",
       "ok": false,
       "y": "Changed the type of the variable instead of testing the two events."
      },
      {
       "t": "$P(X \\ge 2)$ includes $X = 2$, which has its own probability",
       "fb": "For whole numbers, $X > 2$ means $X \\ge 3$.",
       "ok": true
      },
      {
       "t": "$P(X > 2)$ is always $0$",
       "fb": "A match can have three or more goals.",
       "ok": false,
       "y": "Cut off all the scores above two, which are clearly possible."
      },
      {
       "t": "Nothing is wrong",
       "fb": "This is true for continuous variables only.",
       "ok": false,
       "y": "Carried a fact about measured quantities over to a count."
      }
     ],
     "sol": [
      {
       "p": "Goals are counted, so list which values each event contains."
      },
      {
       "f": "[[nl -1 7 1 | {3} U {4} U {5} U {6}]]",
       "c": "$X > 2$ starts at $3$. $X \\ge 2$ would also include the point $2$."
      },
      {
       "w": "$X > 2$ covers $3, 4, 5, \\ldots$ and $X \\ge 2$ covers $2, 3, 4, \\ldots$",
       "r": "Write the two lists."
      },
      {
       "w": "$P(X \\ge 2) = P(X = 2) + P(X > 2)$",
       "r": "The second list has one more value.",
       "rules": [
        [
         "Addition principle",
         "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
         "the value $2$ is separate from the values above it"
        ]
       ],
       "y": "Separate cases share nothing, so no result is counted twice."
      },
      {
       "k": "The two agree only if exactly two goals can never happen."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A height is recorded as \"$172$ cm, to the nearest cm\". What does this tell you about the variable?",
     "opts": [
      {
       "t": "Height is neither one",
       "fb": "It is measured, so it is continuous.",
       "ok": false,
       "y": "Ruled out both kinds, although every numerical measurement is one of them."
      },
      {
       "t": "Height is continuous, and rounding made the recorded value look discrete",
       "fb": "The real height is anywhere from $171.5$ to $172.5$ cm.",
       "ok": true
      },
      {
       "t": "The height is exactly $172$ cm",
       "fb": "Rounded values stand for an interval.",
       "ok": false,
       "y": "Took a rounded record as the true value."
      },
      {
       "t": "Height is discrete, because $172$ is a whole number",
       "fb": "Look at the quantity, not at how it was rounded.",
       "ok": false,
       "y": "Judged the type from how the number was written down."
      }
     ],
     "sol": [
      {
       "p": "Separate the quantity itself from the way it was recorded."
      },
      {
       "f": "[[nl 171 173 0.5 | [171.5,172.5)]]",
       "c": "Every height in this interval rounds to $172$."
      },
      {
       "w": "$171.5 \\le h < 172.5$",
       "r": "Here $h$ is the true height in cm."
      },
      {
       "w": "$h$ can be any value in this interval",
       "r": "So height is continuous, and only the record is rounded."
      },
      {
       "k": "A sharper ruler could report $172.3$ cm or $171.84$ cm for people recorded as $172$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Sort the variables",
     "stem": "State whether each variable is discrete or continuous. Give a reason.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "The number of emails received in a day.",
       "sol": [
        {
         "p": "Decide whether the values are counted or measured."
        },
        {
         "w": "Discrete",
         "r": "Emails are counted.",
         "m": "A1"
        },
        {
         "w": "The values are $0, 1, 2, \\ldots$",
         "r": "There are gaps, since $2.5$ emails cannot arrive.",
         "m": "R1"
        },
        {
         "k": "You can list the possible values one by one, which only a discrete variable allows."
        }
       ],
       "ans": "Discrete"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The volume of water in a bottle.",
       "sol": [
        {
         "p": "Think about what values the measuring could give."
        },
        {
         "w": "Continuous",
         "r": "Volume is measured.",
         "m": "A1"
        },
        {
         "w": "Values such as $0.5$, $0.51$ or $0.512$ liters are all possible",
         "r": "Any value in an interval can occur.",
         "m": "R1"
        },
        {
         "k": "No list could name every volume between $0.5$ and $0.6$ liters."
        }
       ],
       "ans": "Continuous"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A probability table",
     "stem": "A discrete variable $X$ has this distribution.\n\n| $x$ ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$\n| $P(X = x)$ ¦ $0.1$ ¦ $0.35$ ¦ $k$ ¦ $0.25$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $k$.",
       "sol": [
        {
         "p": "One of the four values must happen, which fixes the missing probability."
        },
        {
         "w": "$0.1 + 0.35 + k + 0.25 = 1$",
         "r": "Set the total of the table to $1$.",
         "m": "M1",
         "rules": [
          [
           "Probabilities add to one",
           "$\\sum P(X = x) = 1$",
           ""
          ]
         ],
         "y": "Exactly one of the listed values happens every time."
        },
        {
         "w": "$k = 1 - 0.7 = 0.3$",
         "r": "Take the three known values from $1$.",
         "m": "A1"
        },
        {
         "k": "All four entries are now between $0$ and $1$, and they total $1$."
        }
       ],
       "ans": "$k = 0.3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $P(X \\ge 1)$ and $P(X > 1)$.",
       "sol": [
        {
         "p": "The two inequalities differ only in whether $1$ is counted."
        },
        {
         "f": "[[bars 0.1 0.35 0.3 0.25 | 0 1 2 3 | xl x | yl P(X = x) | vals | hl 2,3,4]]",
         "c": "The darker bars show X ≥ 1."
        },
        {
         "w": "$P(X \\ge 1) = 0.35 + 0.3 + 0.25 = 0.9$",
         "r": "Include the value $1$.",
         "m": "A1",
         "rules": [
          [
           "Addition principle",
           "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
           "each value is a separate case"
          ]
         ],
         "y": "Separate cases share nothing, so no result is counted twice."
        },
        {
         "w": "$P(X > 1) = 0.3 + 0.25 = 0.55$",
         "r": "Leave the value $1$ out.",
         "m": "A1"
        },
        {
         "k": "The difference, $0.9 - 0.55 = 0.35$, is exactly $P(X = 1)$."
        }
       ],
       "ans": "$0.9$ and $0.55$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the expected value of $X$.",
       "sol": [
        {
         "p": "The expected value is an average in which likelier values weigh more."
        },
        {
         "w": "$E(X) = 0(0.1) + 1(0.35) + 2(0.3) + 3(0.25)$",
         "r": "Multiply each value by its probability.",
         "m": "M1",
         "rules": [
          [
           "Expected value",
           "$E(X) = \\sum x\\,P(X = x)$",
           ""
          ]
         ],
         "y": "Each value is weighted by the share of the time it happens in the long run."
        },
        {
         "w": "$= 0.35 + 0.6 + 0.75 = 1.7$",
         "r": "Add the products.",
         "m": "A1"
        },
        {
         "k": "The value lies inside $0$ to $3$, slightly above the middle, where most of the weight is."
        }
       ],
       "ans": "$1.7$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a3-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A fair game",
     "stem": "A game costs $4$ dollars to play. You roll a fair die. A $6$ pays $12$ dollars, a $4$ or a $5$ pays $w$ dollars, and any other number pays nothing.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the expected **profit** in terms of $w$.",
       "sol": [
        {
         "p": "Find the average payment, then take off the price of playing."
        },
        {
         "w": "$\\tfrac16(12) + \\tfrac26(w) + \\tfrac36(0)$",
         "r": "Multiply each payment by its chance.",
         "m": "M1",
         "rules": [
          [
           "Expected value",
           "$E(X) = \\sum x\\,P(X = x)$",
           ""
          ]
         ],
         "y": "Each value is weighted by the share of the time it happens in the long run."
        },
        {
         "w": "$= 2 + \\tfrac{w}{3}$",
         "r": "Simplify the two fractions.",
         "m": "A1"
        },
        {
         "w": "$2 + \\tfrac{w}{3} - 4 = \\tfrac{w}{3} - 2$",
         "r": "Subtract the $4$ dollar cost, which is paid every time.",
         "m": "A1"
        },
        {
         "k": "With $w = 0$ the player loses $2$ dollars on average: $4$ paid and $\\tfrac16$ of $12$ back."
        }
       ],
       "ans": "$\\tfrac{w}{3} - 2$ dollars"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $w$ so that the game is fair.",
       "sol": [
        {
         "p": "A fair game neither gains nor loses on average."
        },
        {
         "w": "$\\tfrac{w}{3} - 2 = 0$",
         "r": "Set the expected profit to $0$.",
         "m": "M1",
         "rules": [
          [
           "Expected value",
           "$E(X) = \\sum x\\,P(X = x)$",
           "a fair game averages zero profit"
          ]
         ],
         "y": "Each value is weighted by the share of the time it happens in the long run."
        },
        {
         "w": "$\\tfrac{w}{3} = 2$, so $w = 6$ dollars",
         "r": "Add $2$, then multiply by $3$.",
         "m": "A1"
        },
        {
         "k": "Over six average rolls, $12 + 6 + 6 = 24$ dollars come back for $24$ paid."
        }
       ],
       "ans": "$6$ dollars"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Is the profit discrete or continuous when $w = 6$? List its possible values.",
       "sol": [
        {
         "p": "Profit is the payment minus the cost, so work it out for each outcome."
        },
        {
         "w": "$12 - 4 = 8$, $\\; 6 - 4 = 2$ and $0 - 4 = -4$ dollars",
         "r": "Take the cost from each payment.",
         "m": "A1"
        },
        {
         "w": "Discrete",
         "r": "Only three separate amounts can happen.",
         "m": "A1"
        },
        {
         "f": "[[bars 0.5 0.3333 0.1667 | −4 2 8 | xl profit (dollars) | yl probability]]",
         "c": "The profit can take only three values."
        },
        {
         "k": "Weighted by their chances, $\\tfrac16(8) + \\tfrac26(2) + \\tfrac36(-4) = 0$, as a fair game needs."
        }
       ],
       "ans": "Discrete: $8$, $2$, $-4$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 9,
   "title": "The binomial distribution: exact probabilities",
   "skills": "3.08",
   "topic": "Probability distributions",
   "uses": [
    3,
    6,
    8
   ],
   "goal": "Recognize a binomial situation, and find the probability of an exact number of successes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p9-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which situation can be modeled by a binomial distribution?",
     "opts": [
      {
       "t": "The number of red cards in $5$ cards drawn without replacement",
       "fb": "The probability changes after each draw.",
       "ok": false,
       "y": "Taking cards out changes what is left for the next draw."
      },
      {
       "t": "The height of $15$ students",
       "fb": "Height is measured. It is not a count of successes.",
       "ok": false,
       "y": "A measurement is recorded, not a yes or no result."
      },
      {
       "t": "The number of heads in $15$ tosses of a biased coin",
       "fb": "The number of trials is fixed, each has two results, $p$ is constant, and the tosses are independent.",
       "ok": true
      },
      {
       "t": "The number of tosses until the first head",
       "fb": "The number of trials is not fixed.",
       "ok": false,
       "y": "There is no set number of attempts to count successes in."
      }
     ],
     "sol": [
      {
       "p": "Test each situation against the four binomial conditions."
      },
      {
       "w": "There are $15$ tosses",
       "r": "The number of trials is fixed."
      },
      {
       "w": "Each gives heads or tails, with the same chance every time",
       "r": "Two results and a constant $p$."
      },
      {
       "w": "The tosses do not affect each other, so $X \\sim B(15, p)$",
       "r": "Independent trials complete the test.",
       "rules": [
        [
         "Independent events",
         "$P(A \\cap B) = P(A) \\times P(B)$",
         "one toss does not change the next"
        ],
        [
         "Binomial probability",
         "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
         "$n = 15$"
        ]
       ],
       "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$.\n$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
      },
      {
       "k": "With replacement, the card example would pass as well, since its chance would then stay fixed."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p9-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In $P(X = 3) = \\dbinom{8}{3}(0.4)^3(0.6)^5$, what does $\\dbinom{8}{3}$ count?",
     "opts": [
      {
       "t": "The number of orders in which $3$ successes can happen in $8$ trials",
       "fb": "Each order has the same probability, $(0.4)^3(0.6)^5$.",
       "ok": true
      },
      {
       "t": "The number of failures",
       "fb": "There are $5$ failures.",
       "ok": false,
       "y": "Counted the failures, which the exponent $5$ shows."
      },
      {
       "t": "The number of trials",
       "fb": "There are $8$ trials.",
       "ok": false,
       "y": "Read the top number alone rather than the whole coefficient."
      },
      {
       "t": "The probability of $3$ successes",
       "fb": "This is the whole product.",
       "ok": false,
       "y": "Gave the meaning of the whole expression to one factor of it."
      }
     ],
     "sol": [
      {
       "p": "Take the formula apart and see what each factor does."
      },
      {
       "w": "$(0.4)^3(0.6)^5$ is the chance of **one** order",
       "r": "For example, three successes and then five failures.",
       "rules": [
        [
         "Independent events",
         "$P(A \\cap B) = P(A) \\times P(B)$",
         "multiply trial by trial"
        ]
       ],
       "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
      },
      {
       "w": "$\\dbinom{8}{3} = 56$",
       "r": "Count the ways to pick which $3$ trials succeed.",
       "rules": [
        [
         "Combinations",
         "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$3$ places from $8$"
        ],
        [
         "Binomial probability",
         "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
         ""
        ]
       ],
       "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$.\n$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
      },
      {
       "k": "With $1$ success in $8$ trials there would be $8$ orders, and $\\dbinom81 = 8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p9-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$X \\sim B(6, 0.2)$. A student writes $P(X = 2) = (0.2)^2(0.8)^4$. What did they forget?",
     "opts": [
      {
       "t": "To use $(0.8)^6$",
       "fb": "Only the $4$ failures use $0.8$.",
       "ok": false,
       "y": "Raised the failure chance to the number of all trials."
      },
      {
       "t": "To multiply by $\\dbinom62 = 15$",
       "fb": "Their value is for one particular order only.",
       "ok": true
      },
      {
       "t": "To divide by $6$",
       "fb": "There is no division in the formula.",
       "ok": false,
       "y": "Introduced a division that the model never uses."
      },
      {
       "t": "To add $P(X = 0)$ and $P(X = 1)$",
       "fb": "That would give $P(X \\le 2)$.",
       "ok": false,
       "y": "Answered \"at most two\" instead of the value of one term."
      }
     ],
     "sol": [
      {
       "p": "Compare the student's product with the full binomial formula."
      },
      {
       "f": "[[bars 0.2621 0.3932 0.2458 0.0819 0.0154 0.0015 0.0001 | 0 1 2 3 4 5 6 | xl number of successes | yl probability | hl 3]]",
       "c": "The distribution B(6, 0.2). The height of the darker bar is P(X = 2) = 0.246."
      },
      {
       "w": "$P(X = 2) = \\dbinom62(0.2)^2(0.8)^4$",
       "r": "Include the number of orders.",
       "rules": [
        [
         "Binomial probability",
         "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
         "$n = 6$, $r = 2$, $p = 0.2$"
        ]
       ],
       "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
      },
      {
       "w": "$= 15(0.04)(0.4096) = 0.246$ $(0.24576)$",
       "r": "Multiply the three factors."
      },
      {
       "k": "The student's value, about $0.016$, is $15$ times too small."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p9-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "A seed grows with probability $0.85$. You plant $10$ seeds and want the probability that at least one does **not** grow. What is the quickest start?",
     "opts": [
      {
       "t": "Find $10 \\times 0.15$",
       "fb": "This is the expected number that do not grow.",
       "ok": false,
       "y": "Found an average number of failures, which is not a probability."
      },
      {
       "t": "Find $1 - P(\\text{all } 10 \\text{ grow})$",
       "fb": "\"At least one does not grow\" is the complement of \"all grow\".",
       "ok": true
      },
      {
       "t": "Find $(0.15)^1(0.85)^9$",
       "fb": "This is one order with exactly one failure.",
       "ok": false,
       "y": "Fixed which seed fails and allowed only one failure."
      },
      {
       "t": "Find $1 - (0.15)^{10}$",
       "fb": "This is the probability that at least one **does** grow.",
       "ok": false,
       "y": "Answered whether at least one seed grows, which is a different question."
      }
     ],
     "sol": [
      {
       "p": "\"At least one\" covers many cases, but its opposite is just one."
      },
      {
       "f": "[[bars 0.0012 0.0085 0.0401 0.1298 0.2759 0.3474 0.1969 | 4 5 6 7 8 9 10 | xl number of seeds that grow | yl probability | hl 1,2,3,4,5,6]]",
       "c": "All the darker bars are wanted, so take away the last one."
      },
      {
       "w": "$1 - P(\\text{all grow})$",
       "r": "\"Not even one fails\" means all ten grow.",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the event is \"all grow\""
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$= 1 - (0.85)^{10}$",
       "r": "Multiply the growth chance ten times.",
       "rules": [
        [
         "Independent events",
         "$P(A \\cap B) = P(A) \\times P(B)$",
         "each seed grows on its own"
        ]
       ],
       "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
      },
      {
       "w": "$= 0.803$ $(0.803125\\ldots)$",
       "r": "Subtract from $1$."
      },
      {
       "k": "A large value makes sense, since ten tries give many chances for a $0.15$ event."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Exact values",
     "stem": "A machine fills cartons correctly with probability $0.9$. A sample has $12$ cartons, and $X$ is the number filled correctly.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "State the distribution of $X$.",
       "sol": [
        {
         "p": "Name the number of trials and the chance of success."
        },
        {
         "w": "$X \\sim B(12, 0.9)$",
         "r": "Write $B$ for a binomial model with $12$ cartons, each correct with chance $0.9$.",
         "m": "A1"
        },
        {
         "k": "Both conditions of the model that need numbers, $n$ and $p$, are stated."
        }
       ],
       "ans": "$X \\sim B(12, 0.9)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $P(X = 10)$.",
       "sol": [
        {
         "p": "Exactly $10$ correct means $10$ successes and $2$ failures, in any order."
        },
        {
         "h": "Method 1: Formula"
        },
        {
         "w": "$\\dbinom{12}{10}(0.9)^{10}(0.1)^2$",
         "r": "Put the values into the formula.",
         "m": "M1",
         "rules": [
          [
           "Binomial probability",
           "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
           "$n = 12$, $r = 10$, $p = 0.9$"
          ]
         ],
         "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
        },
        {
         "w": "$= 0.230$ $(0.230127\\ldots)$",
         "r": "Evaluate on the calculator.",
         "m": "A1"
        },
        {
         "h": "Method 2: Calculator distribution"
        },
        {
         "w": "Bpd with $x = 10$, $n = 12$, $p = 0.9$",
         "r": "Use Statistics, DIST, BINOMIAL, Bpd for one exact value.",
         "m": "M1"
        },
        {
         "w": "$0.230$",
         "r": "Read the probability from the screen.",
         "m": "A1"
        },
        {
         "f": "[[bars 0.0000 0.0005 0.0038 0.0213 0.0852 0.2301 0.3766 0.2824 | 5 6 7 8 9 10 11 12 | xl cartons filled correctly | yl probability | hl 6]]",
         "c": "The darker bar shows P(X = 10)."
        },
        {
         "k": "The expected number is $10.8$, so a result of $10$ should be fairly likely."
        }
       ],
       "ans": "$0.230$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that all $12$ are filled correctly.",
       "sol": [
        {
         "p": "All correct means no failures, so there is only one order."
        },
        {
         "w": "$\\dbinom{12}{12}(0.9)^{12}(0.1)^0 = (0.9)^{12}$",
         "r": "Both the coefficient and $(0.1)^0$ equal $1$.",
         "m": "M1",
         "rules": [
          [
           "Binomial probability",
           "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
           "$n = 12$, $r = 12$"
          ]
         ],
         "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
        },
        {
         "w": "$= 0.282$ $(0.282429\\ldots)$",
         "r": "Evaluate the power.",
         "m": "A1"
        },
        {
         "k": "Each extra carton multiplies by $0.9$, so the value falls well below $0.9$."
        }
       ],
       "ans": "$0.282$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a3-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A biased spinner",
     "stem": "A spinner shows blue with probability $\\tfrac14$. It is spun $7$ times.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability of exactly $3$ blues.",
       "sol": [
        {
         "p": "Count blue as a success in $7$ independent spins."
        },
        {
         "h": "Method 1: Formula"
        },
        {
         "w": "$\\dbinom73\\left(\\tfrac14\\right)^3\\left(\\tfrac34\\right)^4$",
         "r": "Use three blues and four other results.",
         "m": "M1",
         "rules": [
          [
           "Binomial probability",
           "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
           "$n = 7$, $r = 3$, $p = \\tfrac14$"
          ]
         ],
         "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
        },
        {
         "w": "$= 0.173$ $(0.173034\\ldots)$",
         "r": "Evaluate on the calculator.",
         "m": "A1"
        },
        {
         "h": "Method 2: Calculator distribution"
        },
        {
         "w": "Bpd with $x = 3$, $n = 7$, $p = 0.25$",
         "r": "An exact number of successes calls for Bpd.",
         "m": "M1"
        },
        {
         "w": "$0.173$",
         "r": "Read the probability from the screen.",
         "m": "A1"
        },
        {
         "f": "[[bars 0.1335 0.3115 0.3115 0.1730 0.0577 0.0115 0.0013 0.0001 | 0 1 2 3 4 5 6 7 | xl number of blues | yl probability | hl 4]]",
         "c": "The darker bar shows P(X = 3)."
        },
        {
         "k": "With $1.75$ blues expected, three is above average but not rare."
        }
       ],
       "ans": "$0.173$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability of at least one blue.",
       "sol": [
        {
         "p": "The only way to miss \"at least one blue\" is to get none."
        },
        {
         "f": "[[bars 0.1335 0.3115 0.3115 0.1730 0.0577 0.0115 0.0013 0.0001 | 0 1 2 3 4 5 6 7 | xl number of blues | yl probability | hl 2,3,4,5,6,7,8]]",
         "c": "The darker bars show at least one blue."
        },
        {
         "w": "$1 - \\left(\\tfrac34\\right)^7$",
         "r": "Take the chance of no blue from $1$.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "the event is \"no blue\""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$= 0.867$ $(0.866516\\ldots)$",
         "r": "Work out the value on the calculator.",
         "m": "A1"
        },
        {
         "k": "The bars for one to seven blues add up to this same value."
        }
       ],
       "ans": "$0.867$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the probability that the third blue comes on the $7$th spin.",
       "sol": [
        {
         "p": "The last spin must be blue, and the earlier two blues can fall anywhere before it."
        },
        {
         "w": "Two blues in spins $1$ to $6$, then blue on spin $7$",
         "r": "Split the event at the last spin.",
         "m": "M1"
        },
        {
         "w": "$\\dbinom62\\left(\\tfrac14\\right)^2\\left(\\tfrac34\\right)^4 = 0.296630\\ldots$",
         "r": "Find the chance of the first six spins.",
         "m": "M1",
         "rules": [
          [
           "Binomial probability",
           "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
           "$n = 6$, $r = 2$"
          ]
         ],
         "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
        },
        {
         "w": "$0.296630\\ldots \\times \\tfrac14 = 0.0742$ $(0.0741577\\ldots)$",
         "r": "Join on the last spin.",
         "m": "A1",
         "rules": [
          [
           "Independent events",
           "$P(A \\cap B) = P(A) \\times P(B)$",
           "spin $7$ ignores the first six"
          ]
         ],
         "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
        },
        {
         "k": "It is smaller than the answer to \"exactly three blues\", $0.173$, as a stricter event must be."
        }
       ],
       "ans": "$0.0742$"
      }
     ],
     "marks": 7
    },
    {
     "id": "a3-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Unknown p",
     "stem": "$X \\sim B(5, p)$ with $0 < p < 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $P(X = 2)$ and $P(X = 3)$ in terms of $p$.",
       "sol": [
        {
         "p": "Write both terms from the same formula."
        },
        {
         "w": "$P(X = 2) = \\dbinom52 p^2(1 - p)^3 = 10p^2(1 - p)^3$",
         "r": "Take two successes and three failures.",
         "m": "A1",
         "rules": [
          [
           "Binomial probability",
           "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
           "$n = 5$, $r = 2$"
          ]
         ],
         "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
        },
        {
         "w": "$P(X = 3) = \\dbinom53 p^3(1 - p)^2 = 10p^3(1 - p)^2$",
         "r": "Swap the two exponents for three successes.",
         "m": "A1",
         "rules": [
          [
           "Binomial probability",
           "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
           "$n = 5$, $r = 3$"
          ]
         ],
         "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
        },
        {
         "k": "With $p = \\tfrac12$ both become $\\tfrac{10}{32}$, as symmetry requires."
        }
       ],
       "ans": "$10p^2(1 - p)^3$ and $10p^3(1 - p)^2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $p$ if $P(X = 3) = 2P(X = 2)$.",
       "sol": [
        {
         "p": "Set up the equation, then cancel the common factors before solving."
        },
        {
         "w": "$10p^3(1 - p)^2 = 2 \\times 10p^2(1 - p)^3$",
         "r": "Substitute the two expressions.",
         "m": "M1"
        },
        {
         "w": "$p = 2(1 - p)$",
         "r": "Divide by $10p^2(1 - p)^2$, which is not $0$ for $0 < p < 1$.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "the factor is $10p^2(1 - p)^2$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "$3p = 2$, so $p = \\tfrac23$",
         "r": "Expand and collect.",
         "m": "A1"
        },
        {
         "k": "At $p = \\tfrac23$ the two terms are $\\tfrac{80}{243}$ and $\\tfrac{40}{243}$."
        }
       ],
       "ans": "$p = \\tfrac23$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the values of $p$ for which $P(X = 2) = 0.3$, to 3 significant figures.",
       "sol": [
        {
         "p": "This equation has degree five, so solve it with a graph."
        },
        {
         "w": "$10p^2(1 - p)^3 = 0.3$",
         "r": "Graph $y = 10x^2(1 - x)^3$ and $y = 0.3$ from $0$ to $1$.",
         "m": "M1",
         "rules": [
          [
           "Binomial probability",
           "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
           "$n = 5$, $r = 2$"
          ]
         ],
         "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
        },
        {
         "w": "$p = 0.289$ $(0.288758\\ldots)$",
         "r": "Use G-Solv, then INTSECT, for the first crossing.",
         "m": "A1"
        },
        {
         "w": "$p = 0.519$ $(0.518660\\ldots)$",
         "r": "Move right to the second crossing.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 1 0 0.4 | fn 10x^2(1-x)^3 | ha 0.3 | pt 0.289,0.3 nw 0.289 | pt 0.519,0.3 ne 0.519 | xl p | yl P(X = 2)]]",
         "c": ""
        },
        {
         "k": "The curve peaks at about $0.35$ near $p = 0.4$, one root on each side of the peak."
        }
       ],
       "ans": "$p = 0.289$ or $p = 0.519$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 10,
   "title": "The binomial distribution: cumulative and applied",
   "skills": "3.08",
   "topic": "Probability distributions",
   "uses": [
    9
   ],
   "goal": "Find \"at least\" and \"at most\" probabilities, use the expected value, and solve for $n$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p10-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "$X \\sim B(20, 0.3)$ and your calculator finds $P(X \\le k)$. How do you find $P(X \\ge 8)$?",
     "opts": [
      {
       "t": "$1 - P(X \\le 8)$",
       "fb": "This removes $X = 8$, which should be included.",
       "ok": false,
       "y": "Took away one value too many, so eight itself is lost."
      },
      {
       "t": "$1 - P(X = 7)$",
       "fb": "This removes only one value.",
       "ok": false,
       "y": "Removed a single bar and kept all the values below it."
      },
      {
       "t": "$1 - P(X \\le 7)$",
       "fb": "The complement of \"$8$ or more\" is \"$7$ or less\".",
       "ok": true
      },
      {
       "t": "$P(X \\le 8)$",
       "fb": "This is \"$8$ or less\".",
       "ok": false,
       "y": "Found the lower end of the distribution instead of the upper."
      }
     ],
     "sol": [
      {
       "p": "Turn \"at least\" into one minus \"at most\", listing the values."
      },
      {
       "f": "[[bars 0.0008 0.0068 0.0278 0.0716 0.1304 0.1789 0.1916 0.1643 0.1144 0.0654 0.0308 0.0120 0.0039 0.0010 0.0002 | 0 _ 2 _ 4 _ 6 _ 8 _ 10 _ 12 _ 14 | xl number of successes | yl probability | hl 9,10,11,12,13,14,15]]",
       "c": "The darker bars show X ≥ 8. The lighter bars, up to 7, are P(X ≤ 7)."
      },
      {
       "w": "Wanted: $8$ to $20$, unwanted: $0$ to $7$",
       "r": "Split the whole range."
      },
      {
       "w": "$P(X \\ge 8) = 1 - P(X \\le 7)$",
       "r": "Subtract the unwanted part.",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the event is \"$7$ or fewer\""
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$= 1 - 0.772271\\ldots = 0.228$",
       "r": "Find the cumulative value with Bcd."
      },
      {
       "k": "The mean is $6$, so a result of $8$ or more should be fairly small, as $0.228$ is."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p10-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$X \\sim B(50, 0.08)$. What does $E(X) = 4$ mean?",
     "opts": [
      {
       "t": "At least $4$ successes are certain",
       "fb": "Fewer are possible, including $0$.",
       "ok": false,
       "y": "Treated the average as a floor under every result."
      },
      {
       "t": "Over many samples of $50$, the average number of successes is close to $4$",
       "fb": "The expected value is a long-run mean.",
       "ok": true
      },
      {
       "t": "$P(X = 4) = 0.08$",
       "fb": "$0.08$ is the probability of success in one trial.",
       "ok": false,
       "y": "Confused the chance for one trial with the chance of one total."
      },
      {
       "t": "Every sample of $50$ has exactly $4$ successes",
       "fb": "The number changes from sample to sample.",
       "ok": false,
       "y": "Turned a long-run average into a promise about each sample."
      }
     ],
     "sol": [
      {
       "p": "An expected value describes many repeats, not one."
      },
      {
       "f": "[[bars 0.0155 0.0672 0.1433 0.1993 0.2037 0.1629 0.1063 0.0581 0.0271 0.0110 0.0039 0.0012 | 0 1 2 3 4 5 6 7 8 9 10 11 | xl x | yl probability | hl 5]]",
       "c": "The distribution is centered near $4$, but other values also happen."
      },
      {
       "w": "$E(X) = np = 50(0.08) = 4$",
       "r": "Here $E$ stands for expected value and $p$ is the success chance.",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$n = 50$, $P = 0.08$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "w": "Over many samples of $50$, the mean number is near $4$",
       "r": "One sample may give more or fewer."
      },
      {
       "k": "Samples with $2$, $5$ and $5$ successes already average $4$ without all being $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p10-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is equal to $P(3 \\le X \\le 6)$ for a binomial variable $X$?",
     "opts": [
      {
       "t": "$P(X \\le 6) - P(X \\le 3)$",
       "fb": "This removes $X = 3$.",
       "ok": false,
       "y": "Subtracted three along with everything below it."
      },
      {
       "t": "$P(X \\le 6) - P(X \\le 2)$",
       "fb": "This leaves $3, 4, 5$ and $6$.",
       "ok": true
      },
      {
       "t": "$P(X \\le 6) - P(X \\ge 3)$",
       "fb": "The two parts overlap, so this is not a count of $3$ to $6$.",
       "ok": false,
       "y": "Removed an upper group that overlaps the lower one."
      },
      {
       "t": "$P(X \\le 5) - P(X \\le 2)$",
       "fb": "This leaves out $X = 6$.",
       "ok": false,
       "y": "Stopped at five and so lost the top value."
      }
     ],
     "sol": [
      {
       "p": "Start with everything up to the top value, then remove what lies below the bottom value."
      },
      {
       "f": "[[bars 0.0025 0.0207 0.0763 0.1665 0.2384 0.2340 0.1596 0.0746 0.0229 0.0042 0.0003 | 0 1 2 3 4 5 6 7 8 9 10 | xl number of successes | yl probability | hl 4,5,6,7]]",
       "c": "An example. Taking P(X ≤ 2) away from P(X ≤ 6) leaves the bars from 3 to 6."
      },
      {
       "w": "$P(X \\le 6)$ covers $0$ to $6$",
       "r": "Start with the upper end."
      },
      {
       "w": "$P(X \\le 2)$ covers $0$ to $2$",
       "r": "These lie below $3$."
      },
      {
       "w": "$P(3 \\le X \\le 6) = P(X \\le 6) - P(X \\le 2)$",
       "r": "Subtract, which keeps $3, 4, 5, 6$.",
       "rules": [
        [
         "Addition principle",
         "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
         "the two groups together make $0$ to $6$"
        ]
       ],
       "y": "Separate cases share nothing, so no result is counted twice."
      },
      {
       "k": "Counting the values left gives four, matching $6 - 3 + 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p10-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A company says $5\\%$ of its bulbs are faulty. In a sample of $40$, there are $9$ faulty bulbs. The model $B(40, 0.05)$ gives $P(X \\ge 9) = 0.0001$. What is a reasonable conclusion?",
     "opts": [
      {
       "t": "The real rate is probably higher than $5\\%$",
       "fb": "The result would be very unusual if the rate were $5\\%$.",
       "ok": true
      },
      {
       "t": "The model shows that $9$ faulty bulbs is normal",
       "fb": "The expected number is $2$.",
       "ok": false,
       "y": "Ignored that the sample holds far more faults than expected."
      },
      {
       "t": "The real rate is $0.01\\%$",
       "fb": "This is the chance of the result, not the fault rate.",
       "ok": false,
       "y": "Read the probability of a sample result as a fault rate."
      },
      {
       "t": "The company is certainly lying",
       "fb": "A very unlikely result is not impossible.",
       "ok": false,
       "y": "Treated a tiny probability as an impossibility."
      }
     ],
     "sol": [
      {
       "p": "Compare what was seen with what the claim predicts."
      },
      {
       "f": "[[bars 0.1285 0.2706 0.2777 0.1851 0.0901 0.0342 0.0105 0.0027 0.0006 0.0001 0.0000 0.0000 0.0000 | 0 1 2 3 4 5 6 7 8 9 10 11 12 | xl faulty bulbs in 40 | yl probability | hl 10,11,12,13]]",
       "c": "If the rate were 5%, a result of 9 would be far out in the tail."
      },
      {
       "w": "$E(X) = np = 40(0.05) = 2$",
       "r": "Let $E$ be the expected number, and $p$ the claimed fault rate.",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$n = 40$, $P = 0.05$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "w": "$P(X \\ge 9) = 0.000130$",
       "r": "Under the claim, this happens about once in $8000$ samples."
      },
      {
       "w": "The rate is probably above $5\\%$",
       "r": "The evidence is strong, but it is not proof."
      },
      {
       "k": "A rate near $9$ in $40$, about $22\\%$, would make this sample quite ordinary."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "At most and at least",
     "stem": "$X \\sim B(16, 0.35)$. Find each probability.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$P(X \\le 4)$",
       "sol": [
        {
         "p": "\"At most $4$\" is a running total from $0$, which the calculator gives directly."
        },
        {
         "f": "[[bars 0.0010 0.0087 0.0353 0.0888 0.1553 0.2008 0.1982 0.1524 0.0923 0.0442 0.0167 0.0049 0.0011 | 0 1 2 3 4 5 6 7 8 9 10 11 12 | xl number of successes | yl probability | hl 1,2,3,4,5]]",
         "c": ""
        },
        {
         "w": "$P(X \\le 4) = 0.289$ $(0.289206\\ldots)$",
         "r": "Use Bcd with lower $0$, upper $4$, $n = 16$, $p = 0.35$.",
         "m": "A1",
         "rules": [
          [
           "Addition principle",
           "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
           "the values $0$ to $4$ are separate cases"
          ]
         ],
         "y": "Separate cases share nothing, so no result is counted twice."
        },
        {
         "k": "The mean is $5.6$, so a total up to $4$ should be under one half."
        }
       ],
       "ans": "$0.289$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$P(X > 7)$",
       "sol": [
        {
         "p": "\"More than $7$\" begins at $8$, so remove $0$ to $7$."
        },
        {
         "f": "[[bars 0.0010 0.0087 0.0353 0.0888 0.1553 0.2008 0.1982 0.1524 0.0923 0.0442 0.0167 0.0049 0.0011 | 0 1 2 3 4 5 6 7 8 9 10 11 12 | xl number of successes | yl probability | hl 9,10,11,12,13]]",
         "c": ""
        },
        {
         "w": "$P(X > 7) = 1 - P(X \\le 7)$",
         "r": "Turn the tail into a complement.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "the event is \"$7$ or fewer\""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$= 1 - 0.840594\\ldots = 0.159$ $(0.159405\\ldots)$",
         "r": "Find the cumulative value with Bcd.",
         "m": "A1"
        },
        {
         "k": "Entering lower $8$ and upper $16$ straight into Bcd gives the same tail."
        }
       ],
       "ans": "$0.159$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$E(X)$",
       "sol": [
        {
         "p": "For a binomial variable the mean comes straight from $n$ and $p$."
        },
        {
         "w": "$E(X) = np = 16(0.35) = 5.6$",
         "r": "Multiply the two numbers.",
         "m": "A1",
         "rules": [
          [
           "Expected number",
           "$n \\times P(A)$",
           "$n = 16$, $P = 0.35$"
          ]
         ],
         "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
        },
        {
         "k": "About a third of $16$ is between $5$ and $6$."
        }
       ],
       "ans": "$5.6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A night bus",
     "stem": "A bus has $30$ seats, and the company sells $33$ tickets. Each passenger comes with probability $0.88$, independently.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the expected number of passengers who come.",
       "sol": [
        {
         "p": "Each ticket holder is a trial, and coming is a success."
        },
        {
         "w": "$X \\sim B(33, 0.88)$, $\\; E(X) = 33(0.88)$",
         "r": "Let $X$ count who comes. $B$ is for binomial, $E$ is for expected.",
         "m": "M1",
         "rules": [
          [
           "Expected number",
           "$n \\times P(A)$",
           "$n = 33$, $P = 0.88$"
          ]
         ],
         "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
        },
        {
         "w": "$= 29.0$ $(29.04)$",
         "r": "An average need not be a whole number.",
         "m": "A1"
        },
        {
         "k": "Taking away the $12\\%$ who stay home, about $4$ people, leaves about $29$."
        }
       ],
       "ans": "$29.0$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability that there are not enough seats.",
       "sol": [
        {
         "p": "The seats run out only when $31$ or more people come."
        },
        {
         "f": "[[bars 0.0002 0.0009 0.0030 0.0093 0.0244 0.0551 0.1048 0.1647 0.2083 0.2037 0.1445 0.0662 0.0147 | 21 22 23 24 25 26 27 28 29 30 31 32 33 | xl passengers who come | yl probability | hl 11,12,13]]",
         "c": "There are not enough seats when 31, 32 or 33 passengers come."
        },
        {
         "w": "$P(X > 30) = P(X \\ge 31)$",
         "r": "Turn the words into values.",
         "m": "M1"
        },
        {
         "w": "$= 1 - P(X \\le 30) = 1 - 0.774505\\ldots$",
         "r": "Use Bcd for the complement.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "the event is \"everyone gets a seat\""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$= 0.225$ $(0.225494\\ldots)$",
         "r": "Subtract from $1$.",
         "m": "A1"
        },
        {
         "k": "Lower $31$ and upper $33$ in Bcd add up the same three bars."
        }
       ],
       "ans": "$0.225$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The bus runs $5$ nights a week. Find the probability that there are enough seats on every night of a week.",
       "sol": [
        {
         "p": "One good night has a known chance, and all five nights must be good."
        },
        {
         "w": "$(0.774505\\ldots)^5$",
         "r": "Multiply the chance for one night five times.",
         "m": "M1",
         "rules": [
          [
           "Independent events",
           "$P(A \\cap B) = P(A) \\times P(B)$",
           "the nights do not affect each other"
          ]
         ],
         "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
        },
        {
         "w": "$= 0.279$ $(0.278691\\ldots)$",
         "r": "Keep the unrounded value in the calculator.",
         "m": "A1"
        },
        {
         "k": "Five nights are far less certain than one, so the drop from $0.775$ is expected."
        }
       ],
       "ans": "$0.279$"
      }
     ],
     "marks": 7
    },
    {
     "id": "a3-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "How many trials?",
     "stem": "A player scores a free throw with probability $0.7$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "In a set of $10$ throws, find the probability that the player scores at least $8$.",
       "sol": [
        {
         "p": "\"At least $8$\" is what is left after removing $0$ to $7$."
        },
        {
         "f": "[[bars 0.0001 0.0014 0.0090 0.0368 0.1029 0.2001 0.2668 0.2335 0.1211 0.0282 | 1 2 3 4 5 6 7 8 9 10 | xl scores in 10 throws | yl probability | hl 8,9,10]]",
         "c": ""
        },
        {
         "w": "$X \\sim B(10, 0.7)$, $\\; P(X \\ge 8) = 1 - P(X \\le 7)$",
         "r": "Let $X$ count the scores. $B$ stands for binomial.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "the event is \"$7$ or fewer\""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$= 1 - 0.617217\\ldots = 0.383$ $(0.382782\\ldots)$",
         "r": "Use Bcd.",
         "m": "A1"
        },
        {
         "k": "The bars for $8$, $9$ and $10$ add to about $0.23 + 0.12 + 0.03$."
        }
       ],
       "ans": "$0.383$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The player throws $6$ sets of $10$. Find the probability of at least $8$ scores in exactly $2$ of the sets.",
       "sol": [
        {
         "p": "A whole set is now one trial, with the answer to part (a) as its chance of success."
        },
        {
         "w": "$Y \\sim B(6, 0.382782\\ldots)$",
         "r": "Let $Y$ count the sets with at least $8$ scores.",
         "m": "M1"
        },
        {
         "w": "$P(Y = 2) = \\dbinom62(0.382782\\ldots)^2(0.617217\\ldots)^4$",
         "r": "Ask for exactly two such sets.",
         "m": "M1",
         "rules": [
          [
           "Binomial probability",
           "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
           "$n = 6$, $r = 2$"
          ]
         ],
         "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
        },
        {
         "w": "$= 0.319$ $(0.318968\\ldots)$",
         "r": "Keep the unrounded values.",
         "m": "A1"
        },
        {
         "k": "About $6 \\times 0.38 = 2.3$ good sets are expected, so two is a likely count."
        }
       ],
       "ans": "$0.319$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the least number of throws needed so that the probability of at least one **miss** is more than $0.99$.",
       "sol": [
        {
         "p": "\"At least one miss\" is the opposite of scoring every time, which gives an inequality in $n$."
        },
        {
         "w": "$1 - 0.7^n > 0.99$, so $0.7^n < 0.01$",
         "r": "Take \"no misses\" from $1$, then rearrange.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "the event is \"no misses\""
          ],
          [
           "Independent events",
           "$P(A \\cap B) = P(A) \\times P(B)$",
           "$n$ scores in a row"
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$.\nWhen $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
        },
        {
         "h": "Method 1: Test values"
        },
        {
         "w": "$0.7^{12} = 0.0138$ and $0.7^{13} = 0.00969$",
         "r": "Use a table around the boundary.",
         "m": "A1"
        },
        {
         "w": "$n = 13$",
         "r": "Thirteen is the first whole number that works.",
         "m": "A1"
        },
        {
         "h": "Method 2: Logarithms"
        },
        {
         "w": "$n \\log 0.7 < \\log 0.01$, so $n > \\dfrac{\\log 0.01}{\\log 0.7} = 12.9$ $(12.9113\\ldots)$",
         "r": "Dividing by the negative $\\log 0.7$ reverses the inequality.",
         "m": "A1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           "the power $n$ comes to the front"
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$n = 13$",
         "r": "Round up to the next whole number.",
         "m": "A1"
        },
        {
         "k": "Twelve throws still leave a miss chance of $0.986$, which is not enough."
        }
       ],
       "ans": "$13$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 11,
   "title": "The normal distribution",
   "skills": "3.09",
   "topic": "Probability distributions",
   "uses": [
    8
   ],
   "goal": "Find probabilities as areas under a normal curve.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p11-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$X$ is normally distributed with mean $50$. What is $P(X > 50)$?",
     "opts": [
      {
       "t": "It depends on the standard deviation",
       "fb": "The mean splits the area in half for any standard deviation.",
       "ok": false,
       "y": "Spread matters for other boundaries, but not for one at the center."
      },
      {
       "t": "$0$",
       "fb": "This is $P(X = 50)$.",
       "ok": false,
       "y": "Gave the chance of exactly one value."
      },
      {
       "t": "$1$",
       "fb": "This is the total area under the curve.",
       "ok": false,
       "y": "Counted the whole curve instead of the part to the right."
      },
      {
       "t": "$0.5$",
       "fb": "The curve is symmetric about the mean.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The boundary is the mean itself, so use symmetry."
      },
      {
       "f": "[[normal 50 10 | 50 oo | in 0.5]]",
       "c": "The curve is symmetric about the mean."
      },
      {
       "w": "The two halves about $50$ have equal area",
       "r": "The curve is a mirror image there.",
       "rules": [
        [
         "Normal curve symmetry",
         "$P(X < \\mu - d) = P(X > \\mu + d)$",
         "$d = 0$"
        ]
       ],
       "y": "The curve is a mirror image on the two sides of the mean $\\mu$."
      },
      {
       "w": "$P(X > 50) = \\tfrac12 = 0.5$",
       "r": "The two halves share a total of $1$.",
       "rules": [
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         ""
        ]
       ],
       "y": "The whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "k": "A wider or narrower curve still has half of its area on each side of the center."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p11-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Two normal curves have the same mean. Curve A is taller and narrower than curve B. What does this tell you?",
     "opts": [
      {
       "t": "A has a smaller standard deviation",
       "fb": "Its values are closer to the mean.",
       "ok": true
      },
      {
       "t": "A has a larger standard deviation",
       "fb": "A larger spread makes the curve wider and lower.",
       "ok": false,
       "y": "Reversed the link between spread and shape."
      },
      {
       "t": "A has more data",
       "fb": "The area under each curve is $1$.",
       "ok": false,
       "y": "Read area as the amount of data, although every such curve encloses the same area."
      },
      {
       "t": "A has a larger mean",
       "fb": "The means are the same, so the curves have the same center.",
       "ok": false,
       "y": "Read a difference in height as a shift of the center."
      }
     ],
     "sol": [
      {
       "p": "Both curves enclose area $1$, so height and width must trade off."
      },
      {
       "f": "[[plot -5 5 0 1 | fn 0.8/7.389^(x^2) | fd 0.4/1.6487^(x^2) | noyt | tag 0.5,0.6 e A | tag 1.7,0.12 ne B]]",
       "c": "Both curves have the same area, so the narrower one must be taller."
      },
      {
       "w": "Each area equals $1$",
       "r": "Both are probability curves.",
       "rules": [
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         ""
        ]
       ],
       "y": "The whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "w": "A taller curve must be narrower",
       "r": "Its values crowd nearer the mean."
      },
      {
       "w": "So A has the smaller standard deviation",
       "r": "Standard deviation measures that spread."
      },
      {
       "k": "If every value were almost equal to the mean, the curve would be a tall thin spike."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p11-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$X \\sim N(20, 9)$, written as $N(\\mu, \\sigma^2)$. Which standard deviation do you enter in the calculator?",
     "opts": [
      {
       "t": "$81$",
       "fb": "Take the square root instead of squaring.",
       "ok": false,
       "y": "Squared the variance."
      },
      {
       "t": "$3$",
       "fb": "The second number is the variance, and $\\sqrt9 = 3$.",
       "ok": true
      },
      {
       "t": "$9$",
       "fb": "This is the variance $\\sigma^2$.",
       "ok": false,
       "y": "Typed in the variance where the spread is asked for."
      },
      {
       "t": "$4.5$",
       "fb": "Take the square root instead of halving.",
       "ok": false,
       "y": "Halved the variance instead of taking its root."
      }
     ],
     "sol": [
      {
       "p": "Check what the second number in the notation stands for."
      },
      {
       "w": "$\\sigma^2 = 9$",
       "r": "The notation $N(20, 9)$ gives the variance second.",
       "rules": [
        [
         "Variance",
         "$\\sigma^2$ is the variance and $\\sigma = \\sqrt{\\sigma^2}$",
         ""
        ]
       ],
       "y": "The variance averages squared distances, so its root brings back the original units."
      },
      {
       "w": "$\\sigma = \\sqrt9 = 3$",
       "r": "The calculator asks for the standard deviation."
      },
      {
       "f": "[[normal 20 3 | 17 23 | in 68% | lab 17 23]]",
       "c": "One standard deviation is $3$ on each side of the mean."
      },
      {
       "k": "With $\\sigma = 3$, most values lie between about $11$ and $29$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p11-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For a normal distribution, about $68\\%$ of the values are within $1$ standard deviation of the mean. The mean is $170$ cm and the standard deviation is $8$ cm. About what percentage are taller than $178$ cm?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$16\\%$",
       "fb": "$32\\%$ are outside, and half of these are on the right.",
       "ok": true
      },
      {
       "t": "$68\\%$",
       "fb": "This is the part between $162$ and $178$.",
       "ok": false,
       "y": "Gave the middle band, which is not above the boundary."
      },
      {
       "t": "$34\\%$",
       "fb": "This is the part between $170$ and $178$.",
       "ok": false,
       "y": "Gave the area from the mean up to the boundary."
      },
      {
       "t": "$32\\%$",
       "fb": "This includes the values below $162$ cm.",
       "ok": false,
       "y": "Gave both tails together."
      }
     ],
     "sol": [
      {
       "p": "Locate $178$ in standard deviations, then share out the area outside the middle band."
      },
      {
       "f": "[[normal 170 8 | 178 oo | in 16%]]",
       "c": ""
      },
      {
       "w": "$178 = 170 + 8$",
       "r": "The boundary is one standard deviation above the mean.",
       "rules": [
        [
         "One standard deviation",
         "about $68\\%$ of normal values lie within $\\sigma$ of $\\mu$",
         "$\\sigma = 8$"
        ]
       ],
       "y": "Every normal curve is a stretched and shifted copy of the same shape, so the share is always the same."
      },
      {
       "w": "$100\\% - 68\\% = 32\\%$",
       "r": "Find what lies outside the middle band.",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the event is being within the band"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$\\dfrac{32\\%}{2} = 16\\%$",
       "r": "Take the upper half of it.",
       "rules": [
        [
         "Normal curve symmetry",
         "$P(X < \\mu - d) = P(X > \\mu + d)$",
         ""
        ]
       ],
       "y": "The curve is a mirror image on the two sides of the mean $\\mu$."
      },
      {
       "k": "The areas on the right, $34\\%$ and $16\\%$, add to the half above the mean."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Areas",
     "stem": "The masses of apples are normally distributed with mean $150$ g and standard deviation $12$ g.\n\n[[normal 150 12 | 160 oo]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that an apple has a mass greater than $160$ g.",
       "sol": [
        {
         "p": "The wanted probability is the shaded tail above $160$."
        },
        {
         "w": "$X \\sim N(150, 12^2)$, $\\; P(X > 160)$",
         "r": "Let $X$ be the mass in grams. $N$ stands for normal.",
         "m": "M1",
         "rules": [
          [
           "Area under a density curve",
           "$P(a < X < b)$ is the area between $a$ and $b$",
           ""
          ]
         ],
         "y": "The whole area is $1$, so each slice of area is a share of all the results."
        },
        {
         "w": "$= 0.202$ $(0.202328\\ldots)$",
         "r": "Use Ncd from $160$ to $10^{99}$ with $\\sigma = 12$, $\\mu = 150$.",
         "m": "A1"
        },
        {
         "k": "The boundary is under one standard deviation up, so the tail should exceed $0.16$."
        }
       ],
       "ans": "$0.202$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $P(140 < X < 155)$.",
       "sol": [
        {
         "p": "Shade the band from $140$ to $155$, which straddles the mean."
        },
        {
         "f": "[[normal 150 12 | 140 155]]",
         "c": ""
        },
        {
         "w": "$P(140 < X < 155)$",
         "r": "Write the two limits of the area.",
         "m": "M1",
         "rules": [
          [
           "Area under a density curve",
           "$P(a < X < b)$ is the area between $a$ and $b$",
           "$a = 140$, $b = 155$"
          ]
         ],
         "y": "The whole area is $1$, so each slice of area is a share of all the results."
        },
        {
         "w": "$= 0.459$ $(0.459210\\ldots)$",
         "r": "Use Ncd with those limits, $\\sigma = 12$, $\\mu = 150$.",
         "m": "A1"
        },
        {
         "k": "The band is $15$ g wide near the center, so a little under half is believable."
        }
       ],
       "ans": "$0.459$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Bottles",
     "stem": "A machine fills bottles with $X$ ml of juice, where $X$ is normal with mean $505$ and standard deviation $4$. A bottle is rejected if it has less than $498$ ml.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that a bottle is rejected.",
       "sol": [
        {
         "p": "A bottle fails on the low side only, so find the area below $498$."
        },
        {
         "f": "[[normal 505 4 | -oo 498 | xl volume (ml)]]",
         "c": ""
        },
        {
         "w": "$X \\sim N(505, 4^2)$, $\\; P(X < 498)$",
         "r": "Let $X$ be the volume in ml. $N$ stands for normal.",
         "m": "M1"
        },
        {
         "w": "$= 0.0401$ $(0.0400591\\ldots)$",
         "r": "Use Ncd from $-10^{99}$ to $498$ with $\\sigma = 4$, $\\mu = 505$.",
         "m": "A1",
         "rules": [
          [
           "Area under a density curve",
           "$P(a < X < b)$ is the area between $a$ and $b$",
           ""
          ]
         ],
         "y": "The whole area is $1$, so each slice of area is a share of all the results."
        },
        {
         "k": "The limit is $1.75$ standard deviations low, so only a few percent fall below it."
        }
       ],
       "ans": "$0.0401$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In a batch of $2000$ bottles, about how many are rejected?",
       "sol": [
        {
         "p": "Scale the chance for one bottle up to the whole batch."
        },
        {
         "w": "$2000 \\times 0.0400591\\ldots$",
         "r": "Multiply the number of bottles by the chance.",
         "m": "M1",
         "rules": [
          [
           "Expected number",
           "$n \\times P(A)$",
           "$n = 2000$"
          ]
         ],
         "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
        },
        {
         "w": "$= 80.1$, so about $80$ bottles",
         "r": "Round to whole bottles.",
         "m": "A1"
        },
        {
         "k": "Four percent of $2000$ is $80$."
        }
       ],
       "ans": "About $80$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the probability that a bottle has more than $510$ ml, given that it was not rejected.",
       "sol": [
        {
         "p": "Only bottles that passed are considered, so they form the new whole."
        },
        {
         "f": "[[normal 505 4 | 510 oo | xl volume (ml)]]",
         "c": ""
        },
        {
         "w": "$\\dfrac{P(X > 510)}{P(X \\ge 498)}$",
         "r": "Every bottle above $510$ also passed, so the overlap is that event.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability",
           "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
           ""
          ]
         ],
         "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
        },
        {
         "w": "$= \\dfrac{0.105649\\ldots}{1 - 0.0400591\\ldots}$",
         "r": "Use Ncd on top and part (a) underneath.",
         "m": "A1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "the event is rejection"
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$= 0.110$ $(0.110058\\ldots)$",
         "r": "Divide the unrounded values.",
         "m": "A1"
        },
        {
         "k": "Removing the rejects raises the share a little, from $0.106$ to $0.110$."
        }
       ],
       "ans": "$0.110$"
      }
     ],
     "marks": 7
    },
    {
     "id": "a3-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Normal, then binomial",
     "stem": "The time a student takes to travel to school is normal with mean $32$ minutes and standard deviation $5$ minutes. The student is late if it takes more than $40$ minutes.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability of being late on one day.",
       "sol": [
        {
         "p": "\"Late\" is the area to the right of $40$ minutes."
        },
        {
         "f": "[[normal 32 5 | 40 oo | xl time (minutes)]]",
         "c": ""
        },
        {
         "w": "$X \\sim N(32, 5^2)$, $\\; P(X > 40)$",
         "r": "Let $X$ be the travel time. $N$ stands for normal.",
         "m": "M1"
        },
        {
         "w": "$= 0.0548$ $(0.0547992\\ldots)$",
         "r": "Use Ncd from $40$ to $10^{99}$ with $\\sigma = 5$, $\\mu = 32$.",
         "m": "A1",
         "rules": [
          [
           "Area under a density curve",
           "$P(a < X < b)$ is the area between $a$ and $b$",
           ""
          ]
         ],
         "y": "The whole area is $1$, so each slice of area is a share of all the results."
        },
        {
         "k": "Forty minutes is $1.6$ standard deviations above the mean, so lateness is uncommon."
        }
       ],
       "ans": "$0.0548$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability of being late on at least $2$ of $20$ school days. Assume the days are independent.",
       "sol": [
        {
         "p": "Each school day is now a trial, and being late is a success."
        },
        {
         "w": "$Y \\sim B(20, 0.0547992\\ldots)$",
         "r": "Let $Y$ count the late days. $B$ stands for binomial.",
         "m": "M1",
         "rules": [
          [
           "Binomial probability",
           "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
           "$n = 20$"
          ]
         ],
         "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
        },
        {
         "w": "$P(Y \\ge 2) = 1 - P(Y \\le 1) = 1 - 0.699583\\ldots$",
         "r": "Remove the cases of no or one late day.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "the event is \"at most one late day\""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$= 0.300$ $(0.300416\\ldots)$",
         "r": "Subtract from $1$.",
         "m": "A1"
        },
        {
         "k": "About $20 \\times 0.055 = 1.1$ late days are expected, so two or more is fairly common."
        }
       ],
       "ans": "$0.300$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Give one reason why the days may not be independent in real life.",
       "sol": [
        {
         "p": "Independence fails when one cause reaches several days."
        },
        {
         "w": "Road work or bad weather can last for days",
         "r": "Name something that affects more than one day.",
         "m": "R1"
        },
        {
         "w": "Then one late day makes the next late day more likely",
         "r": "Independence needs the chance to stay the same.",
         "m": "R1",
         "rules": [
          [
           "Independent events",
           "$P(A \\cap B) = P(A) \\times P(B)$",
           "the condition that may fail"
          ]
         ],
         "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
        },
        {
         "k": "A good reason links the days, not just one unlucky morning."
        }
       ],
       "ans": "For example, road work can cause delays on several days in a row"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 12,
   "title": "The inverse normal distribution",
   "skills": "3.09",
   "topic": "Probability distributions",
   "uses": [
    11
   ],
   "goal": "Find a value, a mean or a standard deviation from a given probability.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a3-p12-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "$X$ is normal, and you want the value $k$ with $P(X > k) = 0.1$. Your calculator uses the area on the **left**. Which area do you enter?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$0.1$",
       "fb": "This gives the value with $0.1$ below it.",
       "ok": false,
       "y": "Entered the tail that lies above the wanted value."
      },
      {
       "t": "$0.9$",
       "fb": "If $0.1$ is on the right, then $0.9$ is on the left.",
       "ok": true
      },
      {
       "t": "$0.05$",
       "fb": "This is for a tail of $0.05$ on each side.",
       "ok": false,
       "y": "Split the tail in two, although it is all on one side."
      },
      {
       "t": "$0.4$",
       "fb": "This is the area between the mean and $k$.",
       "ok": false,
       "y": "Used only the piece between the center and the boundary."
      }
     ],
     "sol": [
      {
       "p": "Turn the right tail into the left area that the calculator expects."
      },
      {
       "f": "[[normal 0 1 | -oo 1.2816 | lab k | mean μ | in 0.9]]",
       "c": "The area on the left of k is 1 − 0.1 = 0.9."
      },
      {
       "w": "$P(X < k) = 1 - 0.1 = 0.9$",
       "r": "Take the right tail from the whole area.",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the event is $X > k$"
        ],
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         ""
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$.\nThe whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "w": "Enter $0.9$ in InvN",
       "r": "The calculator measures from the far left up to $k$."
      },
      {
       "k": "Since only a tenth lies above $k$, the value must be above the mean."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p12-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "When do you use the inverse normal command instead of the normal cumulative command?",
     "opts": [
      {
       "t": "When you know the value and want the probability",
       "fb": "This is the cumulative command.",
       "ok": false,
       "y": "Swapped which quantity is given and which is wanted."
      },
      {
       "t": "When the mean is $0$",
       "fb": "Both commands work for any mean.",
       "ok": false,
       "y": "Chose by the value of the mean, which has no bearing on the command."
      },
      {
       "t": "When you know the probability and want the value",
       "fb": "It goes from an area to a boundary.",
       "ok": true
      },
      {
       "t": "When the probability is less than $0.5$",
       "fb": "Both commands work for any probability.",
       "ok": false,
       "y": "Chose by the size of the probability, which has no bearing on the command."
      }
     ],
     "sol": [
      {
       "p": "Look at what is given and what is missing."
      },
      {
       "f": "[[normal 0 1 | -oo 0.6 | lab ? | mean μ | in area]]",
       "c": "Here the area is known and the value on the axis is not."
      },
      {
       "w": "Ncd takes values and returns an area",
       "r": "Use it when the boundaries are known."
      },
      {
       "w": "InvN takes an area and returns a value",
       "r": "Use it when the probability is known.",
       "rules": [
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         ""
        ]
       ],
       "y": "The whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "k": "A question that ends with \"find the value of $k$\" after giving a percentage calls for InvN."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p12-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "You want the middle $80\\%$ of a normal distribution. A student enters a left area of $0.8$ for the upper boundary. What should they enter?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$0.9$",
       "fb": "The $20\\%$ outside is split equally, with $10\\%$ in each tail.",
       "ok": true
      },
      {
       "t": "$0.6$",
       "fb": "The right tail should be $0.1$.",
       "ok": false,
       "y": "Took both tails away from the middle share."
      },
      {
       "t": "$0.8$",
       "fb": "This puts all $20\\%$ in the right tail.",
       "ok": false,
       "y": "Entered the middle share as though it all lay to the left."
      },
      {
       "t": "$0.4$",
       "fb": "This is the area from the mean to the upper boundary.",
       "ok": false,
       "y": "Entered only the half of the middle that lies above the mean."
      }
     ],
     "sol": [
      {
       "p": "Draw the middle band, share the rest between the two tails, then measure from the left."
      },
      {
       "f": "[[normal 0 1 | -1.2816 1.2816 | lab a b | mean μ | in 80%]]",
       "c": "10% is left in each tail, so the area on the left of b is 0.1 + 0.8 = 0.9."
      },
      {
       "w": "$100\\% - 80\\% = 20\\%$, so each tail has $10\\%$",
       "r": "The band is centered on the mean.",
       "rules": [
        [
         "Normal curve symmetry",
         "$P(X < \\mu - d) = P(X > \\mu + d)$",
         ""
        ]
       ],
       "y": "The curve is a mirror image on the two sides of the mean $\\mu$."
      },
      {
       "w": "$0.1 + 0.8 = 0.9$",
       "r": "Count the lower tail and the band.",
       "rules": [
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         ""
        ]
       ],
       "y": "The whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "k": "The other way round, $1$ minus the upper tail of $0.1$ is also $0.9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p12-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A value in a normal distribution has the $z$-score $-1.5$. What does this mean?",
     "opts": [
      {
       "t": "Its probability is $-1.5$",
       "fb": "A probability is never negative.",
       "ok": false,
       "y": "Took a position on the axis to be a probability."
      },
      {
       "t": "It is $1.5$ standard deviations below the mean",
       "fb": "$z = \\dfrac{x - \\mu}{\\sigma}$ is negative below the mean.",
       "ok": true
      },
      {
       "t": "It is $1.5$ standard deviations above the mean",
       "fb": "That would be a positive $z$-score.",
       "ok": false,
       "y": "Lost the minus sign, which gives the side of the mean."
      },
      {
       "t": "It is $1.5$ units below the mean",
       "fb": "A $z$-score counts standard deviations, not units.",
       "ok": false,
       "y": "Read the score in the units of the data."
      }
     ],
     "sol": [
      {
       "p": "A $z$-score gives a distance in standard deviations, and its sign gives the side."
      },
      {
       "f": "[[normal 0 1 | -oo -1.5 | lab μ−1.5σ | mean μ]]",
       "c": "The value is 1.5 standard deviations to the left of the mean."
      },
      {
       "w": "$\\dfrac{x - \\mu}{\\sigma} = -1.5$",
       "r": "Put the value into the score formula.",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         ""
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "$x = \\mu - 1.5\\sigma$",
       "r": "So the value is $1.5$ standard deviations below the mean."
      },
      {
       "k": "With $\\mu = 100$ and $\\sigma = 10$, the value would be $85$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a3-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find a boundary",
     "stem": "Test scores are normal with mean $64$ and standard deviation $9$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$75\\%$ of students score less than $a$. Find $a$.",
       "sol": [
        {
         "p": "The given $75\\%$ is already an area on the left, so InvN can use it directly."
        },
        {
         "f": "[[normal 64 9 | -oo 70.1 | in 75% | lab a]]",
         "c": ""
        },
        {
         "w": "$P(X < a) = 0.75$, where $X \\sim N(64, 9^2)$",
         "r": "Let $X$ be a test score. $N$ stands for normal.",
         "m": "M1",
         "rules": [
          [
           "Area under a density curve",
           "$P(a < X < b)$ is the area between $a$ and $b$",
           ""
          ]
         ],
         "y": "The whole area is $1$, so each slice of area is a share of all the results."
        },
        {
         "w": "$a = 70.1$ $(70.0704\\ldots)$",
         "r": "Use InvN, tail Left, area $0.75$, $\\sigma = 9$, $\\mu = 64$.",
         "m": "A1"
        },
        {
         "k": "More than half lie below $a$, so it must be above the mean of $64$."
        }
       ],
       "ans": "$a = 70.1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The top $5\\%$ of students receive a prize. Find the lowest score that receives a prize.",
       "sol": [
        {
         "p": "The top $5\\%$ is a right tail, so find the area below the cut."
        },
        {
         "f": "[[normal 64 9 | 78.8 oo | in 5% | lab k]]",
         "c": ""
        },
        {
         "w": "$P(X < k) = 1 - 0.05 = 0.95$",
         "r": "Let $k$ be the lowest prize score.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "the event is winning a prize"
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$k = 78.8$ $(78.8036\\ldots)$",
         "r": "Use InvN, tail Left, area $0.95$.",
         "m": "A1"
        },
        {
         "k": "The cut is about $1.6$ standard deviations up, well above the score in part (a)."
        }
       ],
       "ans": "$78.8$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a3-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "The middle of the data",
     "stem": "The lengths of fish in a lake are normal with mean $28$ cm and standard deviation $3.5$ cm.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the interval, symmetric about the mean, that contains $90\\%$ of the lengths.",
       "sol": [
        {
         "p": "A symmetric middle of $90\\%$ leaves equal tails."
        },
        {
         "f": "[[normal 28 3.5 | 22.2 33.8 | in 90% | lab lower upper | xl length (cm)]]",
         "c": ""
        },
        {
         "w": "$\\dfrac{1 - 0.90}{2} = 0.05$",
         "r": "Find the area of each tail.",
         "m": "M1",
         "rules": [
          [
           "Normal curve symmetry",
           "$P(X < \\mu - d) = P(X > \\mu + d)$",
           ""
          ]
         ],
         "y": "The curve is a mirror image on the two sides of the mean $\\mu$."
        },
        {
         "w": "Lower end: $22.2$ $(22.2430\\ldots)$ cm",
         "r": "Use InvN with left area $0.05$, $\\sigma = 3.5$, $\\mu = 28$.",
         "m": "A1"
        },
        {
         "w": "Upper end: $33.8$ $(33.7569\\ldots)$ cm",
         "r": "Use InvN with left area $0.95$.",
         "m": "A1"
        },
        {
         "k": "Both ends are $5.757$ cm from the mean."
        }
       ],
       "ans": "From $22.2$ cm to $33.8$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the interquartile range.",
       "sol": [
        {
         "p": "The quartiles cut off a quarter at each end."
        },
        {
         "f": "[[normal 28 3.5 | 25.6 30.4 | in 50% | lab Q₁ Q₃ | xl length (cm)]]",
         "c": ""
        },
        {
         "w": "$25.6392\\ldots$ and $30.3607\\ldots$",
         "r": "Use InvN with left areas $0.25$ and $0.75$.",
         "m": "M1",
         "rules": [
          [
           "Area under a density curve",
           "$P(a < X < b)$ is the area between $a$ and $b$",
           ""
          ]
         ],
         "y": "The whole area is $1$, so each slice of area is a share of all the results."
        },
        {
         "w": "$30.3607\\ldots - 25.6392\\ldots = 4.72$ $(4.72142\\ldots)$ cm",
         "r": "Take the lower quartile from the upper one.",
         "m": "A1",
         "rules": [
          [
           "Interquartile range",
           "$\\text{IQR} = Q_3 - Q_1$",
           ""
          ]
         ],
         "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
        },
        {
         "k": "For any normal curve the result is about $1.35\\sigma$, here $1.35 \\times 3.5$."
        }
       ],
       "ans": "$4.72$ cm"
      }
     ],
     "marks": 5
    },
    {
     "id": "a3-p12-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Unknown mean and standard deviation",
     "stem": "",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$X$ is normal with standard deviation $6$, and $P(X < 40) = 0.3$. Find the mean.",
       "sol": [
        {
         "p": "Turn the probability into a $z$-score, which links the value, the mean and the spread."
        },
        {
         "f": "[[normal 43.1 6 | -oo 40 | mean μ | in 0.3]]",
         "c": ""
        },
        {
         "w": "$z = -0.524400\\ldots$",
         "r": "Use InvN with area $0.3$, $\\mu = 0$, $\\sigma = 1$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{40 - \\mu}{6} = -0.524400\\ldots$",
         "r": "Put the value and the spread into the score formula.",
         "m": "M1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           "$x = 40$, $\\sigma = 6$"
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "w": "$\\mu = 40 + 6(0.524400\\ldots) = 43.1$ $(43.1464\\ldots)$",
         "r": "Multiply by $6$, then solve for $\\mu$.",
         "m": "A1"
        },
        {
         "k": "Less than half lies below $40$, so the mean has to be above $40$."
        }
       ],
       "ans": "$\\mu = 43.1$"
      },
      {
       "label": "b",
       "marks": 5,
       "text": "$Y$ is normal, with $P(Y < 12) = 0.1$ and $P(Y < 20) = 0.8$. Find its mean and standard deviation.",
       "sol": [
        {
         "p": "Two unknowns need two equations, one from each probability."
        },
        {
         "f": "[[normal 16.8 3.77 | 12 20 | mean μ | in 0.7]]",
         "c": "0.1 is below 12 and 0.2 is above 20, so 0.7 is between them."
        },
        {
         "w": "$z_1 = -1.28155\\ldots$ and $z_2 = 0.841621\\ldots$",
         "r": "Find the scores for left areas $0.1$ and $0.8$.",
         "m": "M1"
        },
        {
         "w": "$12 = \\mu - 1.28155\\ldots\\,\\sigma$",
         "r": "Write the first value in terms of its score.",
         "m": "A1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           "$x = 12$"
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "w": "$20 = \\mu + 0.841621\\ldots\\,\\sigma$",
         "r": "Write the second value the same way.",
         "m": "A1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           "$x = 20$"
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "w": "$8 = 2.12317\\ldots\\,\\sigma$, so $\\sigma = 3.77$ $(3.76794\\ldots)$",
         "r": "Subtract the first equation to remove $\\mu$.",
         "m": "A1"
        },
        {
         "w": "$\\mu = 12 + 1.28155\\ldots(3.76794\\ldots) = 16.8$ $(16.8288\\ldots)$",
         "r": "Put $\\sigma$ back into the first equation.",
         "m": "A1"
        },
        {
         "k": "The mean sits nearer to $20$ than to $12$, as the smaller tail above $20$ allows less room."
        }
       ],
       "ans": "$\\mu = 16.8$, $\\sigma = 3.77$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": true
  }
 ],
 "set": [
  {
   "id": "a3-a-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A spinner lands on red with probability $0.4$. It is spun twice. What is the probability of **exactly one** red?",
   "opts": [
    {
     "t": "$0.16$",
     "fb": "This is two reds.",
     "ok": false,
     "y": "Found the chance that both spins land on red."
    },
    {
     "t": "$0.48$",
     "fb": "There are two paths, red then not red, and not red then red: $2(0.4)(0.6)$.",
     "ok": true
    },
    {
     "t": "$0.24$",
     "fb": "This is only one of the two orders.",
     "ok": false,
     "y": "Stopped after one order, although the red can come on either spin."
    },
    {
     "t": "$0.8$",
     "fb": "Multiply along a path instead of adding $0.4 + 0.4$.",
     "ok": false,
     "y": "Added the chance of red for the two spins."
    }
   ],
   "sol": [
    {
     "p": "One red can arrive on the first spin or on the second, so count both orders."
    },
    {
     "f": "[[tree R 0.4 > R 0.4, R' 0.6 | R' 0.6 > R 0.4, R' 0.6]]",
     "c": "Two paths give exactly one red."
    },
    {
     "w": "$0.4 \\times 0.6 = 0.24$",
     "r": "Follow \"red, then not red\".",
     "rules": [
      [
       "Independent events",
       "$P(A \\cap B) = P(A) \\times P(B)$",
       "the spins do not affect each other"
      ]
     ],
     "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
    },
    {
     "w": "$0.6 \\times 0.4 = 0.24$",
     "r": "Follow \"not red, then red\"."
    },
    {
     "w": "$0.24 + 0.24 = 0.48$",
     "r": "Add the two orders.",
     "rules": [
      [
       "Tree diagram paths",
       "multiply along a path, then add the paths that count",
       ""
      ]
     ],
     "y": "Along one path every step happens. Two different paths can never happen together."
    },
    {
     "k": "With no red at $0.36$ and two reds at $0.16$, what remains is $0.48$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "In a class, every student who studies French also studies history. What is $P(\\text{history} \\mid \\text{French})$?",
   "opts": [
    {
     "t": "$0$",
     "fb": "This would mean that nobody studies both.",
     "ok": false,
     "y": "That describes two subjects that never share a student."
    },
    {
     "t": "$P(\\text{history})$",
     "fb": "This would mean that the events are independent.",
     "ok": false,
     "y": "Ignored that knowing about French settles the history question."
    },
    {
     "t": "$1$",
     "fb": "Everyone in the French group studies history.",
     "ok": true
    },
    {
     "t": "It cannot be found without numbers",
     "fb": "The statement gives it directly.",
     "ok": false,
     "y": "Missed that the sentence itself fixes the overlap."
    }
   ],
   "sol": [
    {
     "p": "Restrict attention to the French students and ask how many of them study history."
    },
    {
     "f": "[[geo auto 220 170 | circ 0,0 3 | circ 0.6,-0.3 1.4 | name -1.6,1.4 H | name 0.6,-0.3 F]]",
     "c": "The circle $F$ is completely inside the circle $H$."
    },
    {
     "w": "$P(H \\mid F) = \\dfrac{P(H \\cap F)}{P(F)}$",
     "r": "Let $F$ be French and $H$ be history.",
     "rules": [
      [
       "Conditional probability",
       "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
       ""
      ]
     ],
     "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
    },
    {
     "w": "$P(H \\cap F) = P(F)$",
     "r": "Every French student is also in the history group."
    },
    {
     "w": "$P(H \\mid F) = \\dfrac{P(F)}{P(F)} = 1$",
     "r": "Cancel the matching parts.",
     "rules": [
      [
       "Cancelling a common factor",
       "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
       "the factor is $P(F)$"
      ]
     ],
     "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
    },
    {
     "k": "Picture $10$ French students: all $10$ take history, so the share is $10$ out of $10$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$P(A) = 0.5$, $P(B) = 0.6$ and $P(A \\cup B) = 0.8$. Which is true?",
   "opts": [
    {
     "t": "$A$ and $B$ are independent",
     "fb": "$P(A \\cap B) = 0.3 = 0.5 \\times 0.6$.",
     "ok": true
    },
    {
     "t": "$A$ and $B$ are dependent",
     "fb": "The product rule holds.",
     "ok": false,
     "y": "The product test comes out equal, which rules out dependence."
    },
    {
     "t": "$P(A \\mid B) = 0.6$",
     "fb": "$P(A \\mid B) = \\tfrac{0.3}{0.6} = 0.5$.",
     "ok": false,
     "y": "Divided by the wrong event when testing the condition."
    },
    {
     "t": "$A$ and $B$ are mutually exclusive",
     "fb": "The overlap is $0.3$, not $0$.",
     "ok": false,
     "y": "The overlap is not empty, so both events can happen together."
    }
   ],
   "sol": [
    {
     "p": "Find the overlap first, then compare it with the product."
    },
    {
     "f": "[[venn A B | 0.2 | 0.3 | 0.3 | 0.2]]",
     "c": "The overlap is 0.3, and 0.5 × 0.6 = 0.3."
    },
    {
     "w": "$0.5 + 0.6 - 0.8 = 0.3$",
     "r": "Rearrange the rule to get the overlap.",
     "rules": [
      [
       "Addition rule",
       "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
       ""
      ]
     ],
     "y": "Adding $P(A)$ and $P(B)$ counts the overlap twice, so take it away once."
    },
    {
     "w": "$0.5 \\times 0.6 = 0.3$",
     "r": "Multiply the two chances."
    },
    {
     "w": "The two values match, so $A$ and $B$ are independent",
     "r": "Apply the test.",
     "rules": [
      [
       "Independent events",
       "$P(A \\cap B) = P(A) \\times P(B)$",
       ""
      ]
     ],
     "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
    },
    {
     "k": "The four regions, $0.2$, $0.3$, $0.3$ and $0.2$, total $1$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "Eight people sit in a row of $8$ chairs. Two of them, Mia and Leo, must sit at the two ends. How do you count the arrangements?",
   "opts": [
    {
     "t": "$7! \\times 2!$",
     "fb": "This is for sitting next to each other.",
     "ok": false,
     "y": "Treated the two as neighbors, which is a different condition."
    },
    {
     "t": "$8! - 2!$",
     "fb": "The condition is not a small number of cases to subtract.",
     "ok": false,
     "y": "Removed a tiny number that counts nothing in the row."
    },
    {
     "t": "$2! \\times 6!$",
     "fb": "Two orders for the ends, then the other six people in the middle.",
     "ok": true
    },
    {
     "t": "$6!$",
     "fb": "Mia and Leo can swap ends.",
     "ok": false,
     "y": "Seated the other six but forgot that the two ends can be swapped."
    }
   ],
   "sol": [
    {
     "p": "Seat the two restricted people first, since they have the fewest choices."
    },
    {
     "f": "[[geo auto 330 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 2 | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 6 | poly 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 5 | poly 3.75,0 4.75,0 4.75,1 3.75,1 | name 4.25,0.5 4 | poly 5,0 6,0 6,1 5,1 | name 5.5,0.5 3 | poly 6.25,0 7.25,0 7.25,1 6.25,1 | name 6.75,0.5 2 | poly 7.5,0 8.5,0 8.5,1 7.5,1 | name 8,0.5 1 | poly 8.75,0 9.75,0 9.75,1 8.75,1 | name 9.25,0.5 1 | tag 0.5,0 s end | tag 9.25,0 s end]]",
     "c": "The number of choices for each chair."
    },
    {
     "w": "$2! = 2$",
     "r": "Put Mia and Leo on the two ends.",
     "rules": [
      [
       "Factorial",
       "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
       ""
      ]
     ],
     "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
    },
    {
     "w": "$6! = 720$",
     "r": "Fill the middle with the other six.",
     "rules": [
      [
       "Factorial",
       "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
       ""
      ]
     ],
     "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
    },
    {
     "w": "$2 \\times 720 = 1440$",
     "r": "Join the two stages.",
     "rules": [
      [
       "Multiplication principle",
       "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
       "ends first, then the middle"
      ]
     ],
     "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
    },
    {
     "k": "Of all $28$ pairs of chairs, only one pair is the two ends, and $40\\,320 \\div 28 = 1440$."
    }
   ],
   "marks": 1,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A pizza shop has $9$ toppings. How many different pizzas have exactly $3$ different toppings?",
   "opts": [
    {
     "t": "$9^3 = 729$",
     "fb": "This allows repeats and counts different orders.",
     "ok": false,
     "y": "Let one topping be picked more than once."
    },
    {
     "t": "$27$",
     "fb": "This is $9 \\times 3$. The number of choices goes down each time.",
     "ok": false,
     "y": "Multiplied the number of toppings by the number chosen."
    },
    {
     "t": "$\\dbinom93 = 84$",
     "fb": "The order of the toppings does not matter.",
     "ok": true
    },
    {
     "t": "${}^9P_3 = 504$",
     "fb": "This counts each pizza $6$ times.",
     "ok": false,
     "y": "Counted a different order of the same toppings as a new pizza."
    }
   ],
   "sol": [
    {
     "p": "Toppings on a pizza have no order."
    },
    {
     "w": "$\\dbinom93 = \\dfrac{9!}{3!\\,6!}$",
     "r": "Choose $3$ toppings from $9$.",
     "rules": [
      [
       "Combinations",
       "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
       "$n = 9$, $r = 3$"
      ]
     ],
     "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
    },
    {
     "w": "$= \\dfrac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = 84$",
     "r": "Cancel $6!$ and divide.",
     "rules": [
      [
       "Cancelling a common factor",
       "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
       "the factor is $6!$"
      ]
     ],
     "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
    },
    {
     "k": "Ordered picks number $504$, and each set of three appears $6$ times."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-m6",
   "type": "mcq",
   "kind": "First step",
   "stem": "A tree diagram shows the causes $A$, $B$ and $C$, then the result $R$. How do you find $P(B \\mid R)$?",
   "opts": [
    {
     "t": "Multiply all the branches that end in $R$",
     "fb": "Paths to the same result are added.",
     "ok": false,
     "y": "Combined separate routes as if they all happened together."
    },
    {
     "t": "Divide the $B$-then-$R$ path by the sum of all paths that end in $R$",
     "fb": "This is Bayes' formula.",
     "ok": true
    },
    {
     "t": "Read it from the branch from $B$ to $R$",
     "fb": "That branch is $P(R \\mid B)$.",
     "ok": false,
     "y": "Read the arrow forwards, from the cause to the result."
    },
    {
     "t": "Divide $P(B)$ by $P(R)$",
     "fb": "The numerator must be $P(B \\cap R)$.",
     "ok": false,
     "y": "Put the whole cause on top, including cases without the result."
    }
   ],
   "sol": [
    {
     "p": "The result is known, so compare the route through $B$ with every route to $R$."
    },
    {
     "f": "[[tree A p > R a, R' 1−a | B q > R b, R' 1−b | C r > R c, R' 1−c]]",
     "c": "Three paths end in R. The path you want goes through B."
    },
    {
     "w": "$P(A)P(R \\mid A) + P(B)P(R \\mid B) + P(C)P(R \\mid C)$",
     "r": "Add every path that ends in $R$. The sum is $P(R)$.",
     "rules": [
      [
       "Tree diagram paths",
       "multiply along a path, then add the paths that count",
       ""
      ]
     ],
     "y": "Along one path every step happens. Two different paths can never happen together."
    },
    {
     "w": "$P(B \\mid R) = \\dfrac{P(B)\\,P(R \\mid B)}{P(R)}$",
     "r": "Put the path through $B$ over that total.",
     "rules": [
      [
       "Bayes' formula",
       "$P(C \\mid R) = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
       ""
      ]
     ],
     "y": "$P(C \\cap R)$ can be built from either end, so divide by the chance of what you already know."
    },
    {
     "k": "Doing the same for $A$ and $C$ gives three shares that add to $1$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-m7",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which statement about a discrete probability distribution is always true?",
   "opts": [
    {
     "t": "The probabilities add to $1$",
     "fb": "One of the listed values must happen.",
     "ok": true
    },
    {
     "t": "The expected value is one of the possible values",
     "fb": "The mean score on a die is $3.5$.",
     "ok": false,
     "y": "An average need not be a value that can actually occur."
    },
    {
     "t": "All the values have the same probability",
     "fb": "This is true only for a uniform distribution.",
     "ok": false,
     "y": "Unequal chances are perfectly allowed."
    },
    {
     "t": "The values are whole numbers",
     "fb": "Shoe sizes can include halves.",
     "ok": false,
     "y": "A discrete list may contain fractions, as long as it has gaps."
    }
   ],
   "sol": [
    {
     "p": "Look for the property that every distribution shares."
    },
    {
     "w": "$\\sum P(X = x) = 1$",
     "r": "One of the listed values has to occur.",
     "rules": [
      [
       "Probabilities add to one",
       "$\\sum P(X = x) = 1$",
       ""
      ]
     ],
     "y": "Exactly one of the listed values happens every time."
    },
    {
     "w": "$0.2 + 0.5 + k = 1$ gives $k = 0.3$",
     "r": "An example of using it, where $k$ is the unknown chance."
    },
    {
     "k": "A distribution whose entries total $0.9$ would leave some outcome unlisted."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a3-a-s-m8",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$X \\sim B(12, 0.25)$. Which is $P(\\text{more than } 3)$?",
   "opts": [
    {
     "t": "$P(X \\le 3)$",
     "fb": "This is \"at most $3$\".",
     "ok": false,
     "y": "Found the part to be thrown away instead of the part wanted."
    },
    {
     "t": "$1 - P(X \\le 2)$",
     "fb": "This is \"$3$ or more\".",
     "ok": false,
     "y": "Kept the value three, which is not more than three."
    },
    {
     "t": "$1 - P(X \\le 4)$",
     "fb": "This leaves out $X = 4$.",
     "ok": false,
     "y": "Removed four as well, although four is more than three."
    },
    {
     "t": "$1 - P(X \\le 3)$",
     "fb": "\"More than $3$\" is $4, 5, \\ldots, 12$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "List the wanted values, then remove the others from $1$."
    },
    {
     "f": "[[bars 0.0317 0.1267 0.2323 0.2581 0.1936 0.1032 0.0401 0.0115 0.0024 0.0004 | 0 1 2 3 4 5 6 7 8 9 | xl number of successes | yl probability | hl 5,6,7,8,9,10]]",
     "c": "The darker bars show X > 3. The lighter bars are P(X ≤ 3)."
    },
    {
     "w": "More than $3$ means $4, 5, \\ldots, 12$",
     "r": "Write the values out."
    },
    {
     "w": "$P(X > 3) = 1 - P(X \\le 3)$",
     "r": "The other values are $0$ to $3$.",
     "rules": [
      [
       "Complement rule",
       "$P(\\text{not } A) = 1 - P(A)$",
       "the event is \"at most $3$\""
      ]
     ],
     "y": "$A$ either happens or it does not, so the two chances add to $1$."
    },
    {
     "w": "$= 1 - 0.648778\\ldots = 0.351$",
     "r": "Use Bcd for the cumulative value."
    },
    {
     "k": "The mean is $3$, so landing above it should happen less than half the time."
    }
   ],
   "marks": 1,
   "pages": [
    9,
    10
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$X$ is normal with mean $80$, and $P(X < 74) = 0.2$. What is $P(80 < X < 86)$?",
   "opts": [
    {
     "t": "$0.6$",
     "fb": "This is the area between $74$ and $86$.",
     "ok": false,
     "y": "Gave the whole band on both sides of the mean."
    },
    {
     "t": "$0.3$",
     "fb": "$74$ and $86$ are the same distance from the mean, so $0.2$ is above $86$, and $0.5 - 0.2 = 0.3$.",
     "ok": true
    },
    {
     "t": "$0.8$",
     "fb": "This is the area below $86$.",
     "ok": false,
     "y": "Gave everything below the upper value."
    },
    {
     "t": "$0.2$",
     "fb": "This is the area above $86$.",
     "ok": false,
     "y": "Gave the upper tail, not the band next to the center."
    }
   ],
   "sol": [
    {
     "p": "Notice that $74$ and $86$ sit at equal distances from $80$."
    },
    {
     "f": "[[normal 80 7.129 | 80 86 | in 0.3]]",
     "c": "86 is as far above the mean as 74 is below it."
    },
    {
     "w": "$80 - 74 = 6$ and $86 - 80 = 6$",
     "r": "Compare the distances from the mean."
    },
    {
     "w": "$P(X > 86) = P(X < 74) = 0.2$",
     "r": "The two tails match.",
     "rules": [
      [
       "Normal curve symmetry",
       "$P(X < \\mu - d) = P(X > \\mu + d)$",
       "$d = 6$"
      ]
     ],
     "y": "The curve is a mirror image on the two sides of the mean $\\mu$."
    },
    {
     "w": "$P(80 < X < 86) = 0.5 - 0.2 = 0.3$",
     "r": "Take the tail from the upper half.",
     "rules": [
      [
       "Area under a density curve",
       "$P(a < X < b)$ is the area between $a$ and $b$",
       ""
      ]
     ],
     "y": "The whole area is $1$, so each slice of area is a share of all the results."
    },
    {
     "k": "The band from $74$ to $86$ is then $0.6$, and $0.6 + 0.2 + 0.2 = 1$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-m10",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Ana's score has the $z$-score $1.2$ in math and $0.8$ in science. What can you conclude?",
   "opts": [
    {
     "t": "Compared with each group, Ana did better in math",
     "fb": "A higher $z$-score is further above the mean, in standard deviations.",
     "ok": true
    },
    {
     "t": "Ana was below average in science",
     "fb": "A positive $z$-score is above the mean.",
     "ok": false,
     "y": "Read a positive score as a result under the average."
    },
    {
     "t": "Ana's math mark is higher than the science mark",
     "fb": "The two tests can have different means and spreads.",
     "ok": false,
     "y": "Compared raw marks, which the scores do not give."
    },
    {
     "t": "Ana got $120\\%$ in math",
     "fb": "A $z$-score is not a percentage.",
     "ok": false,
     "y": "Read the score as a percentage mark."
    }
   ],
   "sol": [
    {
     "p": "Each score measures a result against its own group."
    },
    {
     "f": "[[normal 0 1 | 0.7 1.6 | lab sci. math | mean mean]]",
     "c": "Ana's math score is further above its mean, measured in standard deviations."
    },
    {
     "w": "$z = \\dfrac{x - \\mu}{\\sigma}$",
     "r": "The score counts standard deviations above the mean.",
     "rules": [
      [
       "Standard score",
       "$z = \\dfrac{x - \\mu}{\\sigma}$",
       ""
      ]
     ],
     "y": "It counts how many standard deviations $x$ lies from the mean."
    },
    {
     "w": "$1.2 > 0.8$",
     "r": "The math result is further above its mean."
    },
    {
     "k": "A class with mean $90$ could still give Ana a higher science mark than math mark."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Simplify and solve",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Simplify $\\dfrac{n! + (n - 1)!}{(n - 1)!}$.",
     "sol": [
      {
       "p": "Write the bigger factorial in terms of the smaller, then factor it out."
      },
      {
       "w": "$\\dfrac{n(n - 1)! + (n - 1)!}{(n - 1)!} = \\dfrac{(n - 1)!\\,(n + 1)}{(n - 1)!}$",
       "r": "Take out the common factor.",
       "m": "M1",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         ""
        ],
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$(n - 1)!$ is the shared factor"
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$.\n$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$= n + 1$",
       "r": "Cancel.",
       "m": "A1",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "the factor is $(n - 1)!$"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "k": "At $n = 3$ the fraction is $(6 + 2) \\div 2 = 4$."
      }
     ],
     "ans": "$n + 1$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $\\dfrac{(n + 2)!}{n!} = 90$.",
     "sol": [
      {
       "p": "Cancel down to two neighboring factors, then solve the quadratic."
      },
      {
       "w": "$\\dfrac{(n + 2)(n + 1)\\,n!}{n!} = (n + 2)(n + 1) = 90$",
       "r": "Unfold as far as $n!$ and cancel.",
       "m": "M1",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         ""
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
      },
      {
       "w": "$n^2 + 3n - 88 = 0$",
       "r": "Expand and subtract $90$.",
       "m": "A1"
      },
      {
       "w": "$(n - 8)(n + 11) = 0$, so $n = 8$",
       "r": "Drop $-11$, since a factorial needs $n \\ge 0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "one bracket equals zero"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Then $10! \\div 8! = 10 \\times 9 = 90$."
      }
     ],
     "ans": "$n = 8$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "a3-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Even numbers",
   "stem": "The digits $1, 2, 3, 4, 5, 6, 7$ are used to make $4$-digit numbers. No digit is repeated.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many of the numbers are even?",
     "sol": [
      {
       "p": "Evenness is decided by the last digit, so fill that place first."
      },
      {
       "f": "[[geo auto 230 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 4 | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 5 | poly 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 6 | poly 3.75,0 4.75,0 4.75,1 3.75,1 | name 4.25,0.5 3 | tag 0.5,0 s 1st | tag 1.75,0 s 2nd | tag 3,0 s 3rd | tag 4.25,0 s last]]",
       "c": "Choose the last digit first: 2, 4 or 6."
      },
      {
       "w": "Last digit: $3$ choices ($2$, $4$ or $6$)",
       "r": "Only an even digit can end the number.",
       "m": "M1"
      },
      {
       "w": "$3 \\times 6 \\times 5 \\times 4 = 360$",
       "r": "Fill the other three places from what is left.",
       "m": "A1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "last place, then the other three"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "All $4$-digit numbers total $840$, and $\\tfrac37$ of them end in an even digit."
      }
     ],
     "ans": "$360$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How many of the even numbers are greater than $5000$?",
     "sol": [
      {
       "p": "The first digit affects how many even digits remain for the end, so use two cases."
      },
      {
       "w": "First digit $5$ or $7$: $\\; 2 \\times 3 \\times 5 \\times 4 = 120$",
       "r": "All three even digits stay free.",
       "m": "M1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "first, last, then the middle"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "First digit $6$: $\\; 1 \\times 2 \\times 5 \\times 4 = 40$",
       "r": "Only $2$ or $4$ can end it now.",
       "m": "M1"
      },
      {
       "w": "$120 + 40 = 160$",
       "r": "Add the separate cases.",
       "m": "A1",
       "rules": [
        [
         "Addition principle",
         "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
         "the first digit is in one case only"
        ]
       ],
       "y": "Separate cases share nothing, so no result is counted twice."
      },
      {
       "k": "This is a little under half of the $360$ even numbers, as three high digits out of seven suggests."
      }
     ],
     "ans": "$160$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Playlists",
   "stem": "A playlist of $6$ songs is chosen from $9$ pop songs and $7$ rock songs. The order does not matter.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many playlists have the same number of each type?",
     "sol": [
      {
       "p": "Equal numbers means three of each type."
      },
      {
       "w": "$\\dbinom93 \\times \\dbinom73$",
       "r": "Pick three pop songs and three rock songs.",
       "m": "M1",
       "rules": [
        [
         "Combinations",
         "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$3$ from $9$, and $3$ from $7$"
        ]
       ],
       "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
      },
      {
       "w": "$= 84 \\times 35 = 2940$",
       "r": "Multiply the two counts.",
       "m": "A1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "both picks are made"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "All playlists number $\\dbinom{16}{6} = 8008$, so this is a believable share."
      }
     ],
     "ans": "$2940$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How many have more pop songs than rock songs?",
     "sol": [
      {
       "p": "With six songs, \"more pop\" means four, five or six pop songs."
      },
      {
       "w": "$\\dbinom94\\dbinom72 = 126 \\times 21 = 2646$",
       "r": "Count the case with four pop songs.",
       "m": "M1",
       "rules": [
        [
         "Combinations",
         "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "four pop and two rock"
        ]
       ],
       "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
      },
      {
       "w": "$\\dbinom95\\dbinom71 = 882$ and $\\dbinom96 = 84$",
       "r": "Count five and six pop songs.",
       "m": "A1"
      },
      {
       "w": "$2646 + 882 + 84 = 3612$",
       "r": "Add the three cases.",
       "m": "A1",
       "rules": [
        [
         "Addition principle",
         "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
         "a playlist has one pop total"
        ]
       ],
       "y": "Separate cases share nothing, so no result is counted twice."
      },
      {
       "k": "Equal and pop-heavy playlists give $6552$, leaving $1456$ rock-heavy ones out of $8008$."
      }
     ],
     "ans": "$3612$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Three circles into two",
   "stem": "In a group of $90$ people, $48$ have a cat, $39$ have a dog and $17$ have neither.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many have both?",
     "sol": [
      {
       "p": "Find how many own at least one pet, then see how much the two totals overshoot."
      },
      {
       "f": "[[venn C D | 48 − ? | ? | 39 − ? | 17]]",
       "c": "Fill in what is known. The overlap is counted twice in $48 + 39$."
      },
      {
       "w": "$90 - 17 = 73$",
       "r": "Remove the people with no pet.",
       "m": "M1",
       "rules": [
        [
         "Counting the opposite",
         "wanted $=$ all $-$ unwanted",
         "all $90$, unwanted $17$"
        ]
       ],
       "y": "Every result is either wanted or not wanted, never both."
      },
      {
       "w": "$48 + 39 - 73 = 14$",
       "r": "The excess over $73$ was counted twice.",
       "m": "A1"
      },
      {
       "f": "[[venn C D | 34 | 14 | 25 | 17]]",
       "c": ""
      },
      {
       "k": "The four regions, $34 + 14 + 25 + 17$, give $90$."
      }
     ],
     "ans": "$14$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Two people are chosen at random. Find the probability that both have exactly one of the two pets.",
     "sol": [
      {
       "p": "\"Exactly one\" is the two outer parts of the circles. The second pick is from one person fewer."
      },
      {
       "w": "$73 - 14 = 59$",
       "r": "Count those with exactly one pet.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{59}{90} \\times \\dfrac{58}{89}$",
       "r": "After one such person, $58$ remain among $89$.",
       "m": "M1",
       "rules": [
        [
         "Tree diagram paths",
         "multiply along a path, then add the paths that count",
         "without replacement"
        ]
       ],
       "y": "Along one path every step happens. Two different paths can never happen together."
      },
      {
       "w": "$= 0.427$ $(0.427215\\ldots)$",
       "r": "Multiply the fractions.",
       "m": "A1"
      },
      {
       "k": "It is close to $\\left(\\tfrac{59}{90}\\right)^2 = 0.43$, as expected for a large group."
      }
     ],
     "ans": "$0.427$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Given that",
   "stem": "$P(A) = 0.6$, $P(B \\mid A) = 0.35$ and $P(B \\mid A') = 0.5$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $P(B)$.",
     "sol": [
      {
       "p": "$B$ can happen with $A$ or without it, so add both routes."
      },
      {
       "f": "[[tree A 0.6 > B 0.35, B' 0.65 | A' 0.4 > B 0.5, B' 0.5]]",
       "c": ""
      },
      {
       "w": "$0.6(0.35) + 0.4(0.5)$",
       "r": "Follow both branches that end in $B$.",
       "m": "M1",
       "rules": [
        [
         "Tree diagram paths",
         "multiply along a path, then add the paths that count",
         ""
        ]
       ],
       "y": "Along one path every step happens. Two different paths can never happen together."
      },
      {
       "w": "$= 0.21 + 0.20 = 0.41$",
       "r": "Add the products.",
       "m": "A1"
      },
      {
       "k": "The result lies between the two conditional values, $0.35$ and $0.5$."
      }
     ],
     "ans": "$0.41$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $P(A \\cup B)$.",
     "sol": [
      {
       "p": "The union needs the overlap, which is the first path of the tree."
      },
      {
       "w": "$0.6 + 0.41 - 0.21$",
       "r": "The overlap is $0.6 \\times 0.35 = 0.21$.",
       "m": "M1",
       "rules": [
        [
         "Addition rule",
         "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
         ""
        ]
       ],
       "y": "Adding $P(A)$ and $P(B)$ counts the overlap twice, so take it away once."
      },
      {
       "w": "$= 0.8$",
       "r": "Add and subtract.",
       "m": "A1"
      },
      {
       "k": "The only outcomes left out are neither: $0.4 \\times 0.5 = 0.2$."
      }
     ],
     "ans": "$0.8$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Two alarms",
   "stem": "Two smoke alarms work independently. The first detects smoke with probability $0.9$ and the second with probability $0.85$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that at least one alarm detects smoke.",
     "sol": [
      {
       "p": "Failing to detect smoke needs both alarms to fail."
      },
      {
       "f": "[[tree 1 0.9 > 2 0.85, 2' 0.15 | 1' 0.1 > 2 0.85, 2' 0.15]]",
       "c": "1 and 2 mean that the first or second alarm detects smoke."
      },
      {
       "w": "$1 - (1 - 0.9)(1 - 0.85)$",
       "r": "Take the double failure from $1$.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the event is \"both fail\""
        ],
        [
         "Independent events",
         "$P(A \\cap B) = P(A) \\times P(B)$",
         "the alarms work separately"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$.\nWhen $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
      },
      {
       "w": "$= 1 - 0.1 \\times 0.15 = 0.985$",
       "r": "Multiply, then subtract.",
       "m": "A1"
      },
      {
       "k": "Two alarms should do better than the best single one, and $0.985 > 0.9$."
      }
     ],
     "ans": "$0.985$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "At least one alarm detected smoke. Find the probability that only the second one did.",
     "sol": [
      {
       "p": "Among all the times smoke was detected, find the share where only the second alarm did it."
      },
      {
       "w": "$0.1 \\times 0.85 = 0.085$",
       "r": "The first fails and the second works.",
       "m": "A1",
       "rules": [
        [
         "Independent events",
         "$P(A \\cap B) = P(A) \\times P(B)$",
         "multiply the two outcomes"
        ]
       ],
       "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
      },
      {
       "w": "$\\dfrac{0.085}{0.985}$",
       "r": "That case lies inside \"at least one\".",
       "m": "M1",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         ""
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "w": "$= 0.0863$ $(0.0862944\\ldots)$",
       "r": "Divide the two decimals.",
       "m": "A1"
      },
      {
       "k": "It is small, because the first alarm rarely misses."
      }
     ],
     "ans": "$0.0863$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Email filter",
   "stem": "Of all emails to an office, $35\\%$ are spam. The word \"prize\" is in $24\\%$ of spam and in $1\\%$ of other emails.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that an email contains \"prize\".",
     "sol": [
      {
       "p": "The word can arrive in spam or in other mail."
      },
      {
       "f": "[[tree S 0.35 > P 0.24, P' 0.76 | S' 0.65 > P 0.01, P' 0.99]]",
       "c": "S is spam and P means that the email contains “prize”."
      },
      {
       "w": "$0.35(0.24) + 0.65(0.01)$",
       "r": "Add both routes to the word. Let $W$ mean the word appears.",
       "m": "M1",
       "rules": [
        [
         "Tree diagram paths",
         "multiply along a path, then add the paths that count",
         ""
        ]
       ],
       "y": "Along one path every step happens. Two different paths can never happen together."
      },
      {
       "w": "$= 0.084 + 0.0065 = 0.0905$",
       "r": "Add the products.",
       "m": "A1"
      },
      {
       "k": "About $9$ emails in $100$ carry the word."
      }
     ],
     "ans": "$0.0905$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "An email contains \"prize\". Find the probability that it is spam.",
     "sol": [
      {
       "p": "The word has been seen, so work out what share of such emails is spam."
      },
      {
       "w": "$\\dfrac{0.084}{0.0905}$",
       "r": "Put the spam route over both routes.",
       "m": "M1",
       "rules": [
        [
         "Bayes' formula",
         "$P(C \\mid R) = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
         ""
        ]
       ],
       "y": "$P(C \\cap R)$ can be built from either end, so divide by the chance of what you already know."
      },
      {
       "w": "$= 0.928$ $(0.928176\\ldots)$",
       "r": "Divide the two decimals.",
       "m": "A1"
      },
      {
       "k": "In $10\\,000$ emails, $840$ spam and $65$ other messages contain the word."
      }
     ],
     "ans": "$0.928$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Find two unknowns",
   "stem": "$X$ takes the values $1, 2, 3, 4$ with probabilities $0.2$, $a$, $b$ and $0.1$. Its expected value is $2.3$.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find $a$ and $b$.",
     "sol": [
      {
       "p": "Two unknowns need two equations: the total and the expected value."
      },
      {
       "w": "$0.2 + a + b + 0.1 = 1$, so $a + b = 0.7$",
       "r": "Use the total of the chances.",
       "m": "M1",
       "rules": [
        [
         "Probabilities add to one",
         "$\\sum P(X = x) = 1$",
         ""
        ]
       ],
       "y": "Exactly one of the listed values happens every time."
      },
      {
       "w": "$0.2 + 2a + 3b + 0.4 = 2.3$, so $2a + 3b = 1.7$",
       "r": "Weight each value by its chance.",
       "m": "M1",
       "rules": [
        [
         "Expected value",
         "$E(X) = \\sum x\\,P(X = x)$",
         ""
        ]
       ],
       "y": "Each value is weighted by the share of the time it happens in the long run."
      },
      {
       "w": "$1.7 - 2 \\times 0.7 = 0.3$, so $b = 0.3$",
       "r": "Subtract twice the first equation.",
       "m": "A1"
      },
      {
       "w": "$a = 0.7 - 0.3 = 0.4$",
       "r": "Put $b$ back.",
       "m": "A1"
      },
      {
       "f": "[[bars 0.2 0.4 0.3 0.1 | 1 2 3 4 | xl x | yl P(X = x) | vals]]",
       "c": ""
      },
      {
       "k": "Then $0.2 + 0.8 + 0.9 + 0.4$ is $2.3$."
      }
     ],
     "ans": "$a = 0.4$, $b = 0.3$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Is $X$ discrete or continuous?",
     "sol": [
      {
       "p": "Look at which values the variable can take."
      },
      {
       "w": "Discrete",
       "r": "Only the four values $1, 2, 3, 4$ can happen.",
       "m": "A1"
      },
      {
       "k": "Nothing between $2$ and $3$ is possible."
      }
     ],
     "ans": "Discrete"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a3-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Exactly",
   "stem": "A goalkeeper saves a penalty with probability $0.22$. There are $9$ penalties, and they are independent.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability of exactly $2$ saves.",
     "sol": [
      {
       "p": "Count saves as successes in $9$ independent penalties."
      },
      {
       "h": "Method 1: Formula"
      },
      {
       "w": "$\\dbinom92(0.22)^2(0.78)^7$",
       "r": "Use two saves and seven goals.",
       "m": "M1",
       "rules": [
        [
         "Binomial probability",
         "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
         "$n = 9$, $r = 2$, $p = 0.22$"
        ]
       ],
       "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
      },
      {
       "w": "$= 0.306$ $(0.306062\\ldots)$",
       "r": "Evaluate on the calculator.",
       "m": "A1"
      },
      {
       "h": "Method 2: Calculator distribution"
      },
      {
       "w": "Bpd with $x = 2$, $n = 9$, $p = 0.22$",
       "r": "Choose Bpd for one exact number.",
       "m": "M1"
      },
      {
       "w": "$0.306$",
       "r": "Read the probability from the screen.",
       "m": "A1"
      },
      {
       "f": "[[bars 0.1069 0.2713 0.3061 0.2014 0.0852 0.0240 0.0045 0.0005 0.0000 | 0 1 2 3 4 5 6 7 8 | xl number of saves | yl probability | hl 3]]",
       "c": ""
      },
      {
       "k": "About $2$ saves are expected from $9$ penalties, so this is the likeliest kind of result."
      }
     ],
     "ans": "$0.306$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that the **only** saves are the first and the last penalty.",
     "sol": [
      {
       "p": "The positions are named, so there is only one order to count."
      },
      {
       "w": "$0.22 \\times (0.78)^7 \\times 0.22$",
       "r": "Save, seven misses by the keeper, then save.",
       "m": "M1",
       "rules": [
        [
         "Independent events",
         "$P(A \\cap B) = P(A) \\times P(B)$",
         "multiply penalty by penalty"
        ]
       ],
       "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
      },
      {
       "w": "$= 0.00850$ $(0.00850173\\ldots)$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "Multiplying by the $36$ possible pairs of positions returns $0.306$."
      }
     ],
     "ans": "$0.00850$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "A quality check",
   "stem": "$6\\%$ of the tiles from a factory are chipped. A box has $25$ tiles. A box is returned if it has more than $3$ chipped tiles.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the expected number of chipped tiles in a box.",
     "sol": [
      {
       "p": "The mean number of chipped tiles is trials times chance."
      },
      {
       "w": "$X \\sim B(25, 0.06)$, $\\; E(X) = 25(0.06)$",
       "r": "Let $X$ be the chipped tiles. $B$ is for binomial, $E$ for expected.",
       "m": "M1",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$n = 25$, $P = 0.06$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "w": "$= 1.5$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "Six percent of $25$ tiles is one and a half."
      }
     ],
     "ans": "$1.5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a box is returned.",
     "sol": [
      {
       "p": "A box goes back with $4$ or more chipped tiles."
      },
      {
       "f": "[[bars 0.2129 0.3398 0.2602 0.1273 0.0447 0.0120 0.0026 0.0004 0.0001 | 0 1 2 3 4 5 6 7 8 | xl chipped tiles in a box | yl probability | hl 5,6,7,8,9]]",
       "c": "The darker bars show more than 3 chipped tiles."
      },
      {
       "w": "$1 - P(X \\le 3) = 1 - 0.940243\\ldots$",
       "r": "Remove $0$ to $3$ using Bcd.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the event is keeping the box"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$= 0.0598$ $(0.0597567\\ldots)$",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "With only $1.5$ expected, four or more should be rare."
      }
     ],
     "ans": "$0.0598$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Reaction times",
   "stem": "Reaction times are normal with mean $0.28$ s and standard deviation $0.04$ s.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that a time is between $0.25$ s and $0.35$ s.",
     "sol": [
      {
       "p": "Shade the times between the two limits."
      },
      {
       "f": "[[normal 0.28 0.04 | 0.25 0.35 | xl time (s)]]",
       "c": ""
      },
      {
       "w": "$X \\sim N(0.28, 0.04^2)$, $\\; P(0.25 < X < 0.35)$",
       "r": "Let $X$ be the time in seconds. $N$ stands for normal.",
       "m": "M1"
      },
      {
       "w": "$= 0.733$ $(0.733313\\ldots)$",
       "r": "Use Ncd from $0.25$ to $0.35$ with $\\sigma = 0.04$, $\\mu = 0.28$.",
       "m": "A1",
       "rules": [
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         ""
        ]
       ],
       "y": "The whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "k": "The limits are under one deviation below and nearly two above, so most times fit."
      }
     ],
     "ans": "$0.733$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Of $300$ people, about how many have a time under $0.22$ s?",
     "sol": [
      {
       "p": "Find the chance for one person, then scale up."
      },
      {
       "f": "[[normal 0.28 0.04 | -oo 0.22 | xl time (s)]]",
       "c": ""
      },
      {
       "w": "$P(X < 0.22) = 0.0668$ $(0.0668072\\ldots)$",
       "r": "Use Ncd from $-10^{99}$ to $0.22$.",
       "m": "M1",
       "rules": [
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         ""
        ]
       ],
       "y": "The whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "w": "$300 \\times 0.0668072\\ldots = 20.0$, so about $20$ people",
       "r": "Multiply by the number of people.",
       "m": "A1",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$n = 300$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "k": "The time $0.22$ is $1.5$ standard deviations low, a thin tail."
      }
     ],
     "ans": "About $20$"
    }
   ],
   "marks": 4,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Set the limit",
   "stem": "The life of a phone battery is normal with standard deviation $1.6$ hours. $97\\%$ of batteries last at least $15$ hours.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the mean battery life.",
     "sol": [
      {
       "p": "Convert the percentage to a $z$-score, then work back to the mean."
      },
      {
       "f": "[[normal 18 1.6 | 15 oo | mean μ | in 97% | xl battery life (hours)]]",
       "c": ""
      },
      {
       "w": "$P(X < 15) = 0.03$, so $z = -1.88079\\ldots$",
       "r": "Let $X$ be the life. Use InvN with $\\mu = 0$, $\\sigma = 1$.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "$97\\%$ lie above $15$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$\\dfrac{15 - \\mu}{1.6} = -1.88079\\ldots$",
       "r": "Put the value into the score formula.",
       "m": "M1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 15$, $\\sigma = 1.6$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "$\\mu = 15 + 1.6(1.88079\\ldots) = 18.0$ $(18.0092\\ldots)$ hours",
       "r": "Solve for $\\mu$.",
       "m": "A1"
      },
      {
       "k": "Nearly all batteries beat $15$ hours, so the mean must be well above it."
      }
     ],
     "ans": "$18.0$ hours"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the life that only $10\\%$ of batteries reach.",
     "sol": [
      {
       "p": "Only a tenth last longer, so nine tenths lie below the value."
      },
      {
       "f": "[[normal 18 1.6 | 20.1 oo | in 10% | lab k | xl battery life (hours)]]",
       "c": ""
      },
      {
       "w": "$P(X < k) = 0.90$",
       "r": "Let $k$ be the life that is wanted.",
       "m": "M1"
      },
      {
       "w": "$k = 20.1$ $(20.0597\\ldots)$ hours",
       "r": "Use InvN with area $0.9$, $\\sigma = 1.6$ and the unrounded mean.",
       "m": "A1",
       "rules": [
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         ""
        ]
       ],
       "y": "The whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "k": "It is $1.28$ standard deviations above $18.0$, matching the usual value for a top tenth."
      }
     ],
     "ans": "$20.1$ hours"
    }
   ],
   "marks": 5,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-f13",
   "type": "frq",
   "level": "Multistage",
   "title": "A school survey",
   "stem": "In a survey of $150$ students, $66$ study in the library ($L$), $90$ study with music ($M$), and $30$ do neither.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the number in each part of a Venn diagram.",
     "sol": [
      {
       "p": "Work out the overlap first, then the rest of each circle."
      },
      {
       "w": "$150 - 30 = 120$",
       "r": "Count those who do at least one.",
       "m": "M1",
       "rules": [
        [
         "Counting the opposite",
         "wanted $=$ all $-$ unwanted",
         "all $150$, unwanted $30$"
        ]
       ],
       "y": "Every result is either wanted or not wanted, never both."
      },
      {
       "w": "$66 + 90 - 120 = 36$",
       "r": "The excess is the overlap.",
       "m": "A1"
      },
      {
       "w": "$66 - 36 = 30$ and $90 - 36 = 54$",
       "r": "Remove the overlap from each total.",
       "m": "A1"
      },
      {
       "f": "[[venn L M | 30 | 36 | 54 | 30]]",
       "c": ""
      },
      {
       "k": "The four regions add to $150$."
      }
     ],
     "ans": "$L$ only $30$, both $36$, $M$ only $54$, neither $30$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $P(M \\mid L)$.",
     "sol": [
      {
       "p": "\"Given $L$\" means only library students are counted."
      },
      {
       "w": "$P(M \\mid L) = \\dfrac{36}{66}$",
       "r": "Put the overlap over the library total.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         ""
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "w": "$= \\dfrac{6}{11} = 0.545$ $(0.545454\\ldots)$",
       "r": "Reduce the fraction.",
       "m": "A1"
      },
      {
       "k": "A little over half of the $66$ is $36$."
      }
     ],
     "ans": "$\\dfrac{6}{11}$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Are $L$ and $M$ independent? Explain.",
     "sol": [
      {
       "p": "Independence means that being in the library does not change the chance of music."
      },
      {
       "w": "$P(M) = \\dfrac{90}{150} = 0.6$",
       "r": "Find the overall chance of music.",
       "m": "M1",
       "rules": [
        [
         "Probability",
         "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
         "favorable $90$, total $150$"
        ]
       ],
       "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
      },
      {
       "w": "$0.545 \\ne 0.6$, so they are not independent",
       "r": "Set it against part (b).",
       "m": "R1",
       "rules": [
        [
         "Independent events",
         "$P(A \\cap B) = P(A) \\times P(B)$",
         "the test fails"
        ]
       ],
       "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
      },
      {
       "k": "The product $0.44 \\times 0.6 = 0.264$ also differs from $\\tfrac{36}{150} = 0.24$."
      }
     ],
     "ans": "No"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Two of the $150$ students are chosen at random. Find the probability that one studies in the library and the other does not.",
     "sol": [
      {
       "p": "One of each can happen in two orders, and nobody is picked twice."
      },
      {
       "w": "$\\dfrac{66}{150} \\times \\dfrac{84}{149}$",
       "r": "First a library student, then one of the $84$ others.",
       "m": "M1",
       "rules": [
        [
         "Tree diagram paths",
         "multiply along a path, then add the paths that count",
         "without replacement"
        ]
       ],
       "y": "Along one path every step happens. Two different paths can never happen together."
      },
      {
       "w": "$2 \\times \\dfrac{66}{150} \\times \\dfrac{84}{149}$",
       "r": "The reverse order has the same value.",
       "m": "M1",
       "rules": [
        [
         "Addition principle",
         "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
         "the two orders are separate"
        ]
       ],
       "y": "Separate cases share nothing, so no result is counted twice."
      },
      {
       "w": "$= 0.496$ $(0.496107\\ldots)$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "With groups of $44\\%$ and $56\\%$, a mixed pair should be close to half."
      }
     ],
     "ans": "$0.496$"
    }
   ],
   "marks": 10,
   "pages": [
    4,
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-f14",
   "type": "frq",
   "level": "Multistage",
   "title": "A chess club",
   "stem": "A club has $7$ girls and $5$ boys.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "In how many ways can a president, a secretary and a treasurer be chosen? They must be different people.",
     "sol": [
      {
       "p": "The three jobs are different, so the order of picking matters."
      },
      {
       "w": "$12 \\times 11 \\times 10$",
       "r": "Fill one job at a time from the $12$ members.",
       "m": "M1",
       "rules": [
        [
         "Permutations",
         "${}^{n}P_{r} = \\dfrac{n!}{(n - r)!}$",
         "$n = 12$, $r = 3$"
        ]
       ],
       "y": "There are $n$ choices for the first place, one fewer for each next place, and the division cuts the product off after $r$ places."
      },
      {
       "w": "$= 1320$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "Each group of three people can share the jobs in $6$ ways, and $220 \\times 6 = 1320$."
      }
     ],
     "ans": "$1320$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "In how many ways can a team of $4$ be chosen with two girls and two boys?",
     "sol": [
      {
       "p": "A team has no order, so choose the girls and the boys separately."
      },
      {
       "w": "$\\dbinom72 \\times \\dbinom52$",
       "r": "Take two of the $7$ girls and two of the $5$ boys.",
       "m": "M1",
       "rules": [
        [
         "Combinations",
         "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$2$ from $7$, and $2$ from $5$"
        ]
       ],
       "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
      },
      {
       "w": "$= 21 \\times 10 = 210$",
       "r": "Multiply.",
       "m": "A1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "both choices are needed"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "Every team of four from $12$ numbers $495$, and $210$ is under half."
      }
     ],
     "ans": "$210$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "One of the girls is Kim. How many teams of $4$ include Kim and at least one boy?",
     "sol": [
      {
       "p": "Kim takes one place, leaving three to fill from eleven people."
      },
      {
       "h": "Method 1: Use the complement"
      },
      {
       "w": "$\\dbinom{11}{3} = 165$",
       "r": "Count every team with Kim.",
       "m": "M1",
       "rules": [
        [
         "Combinations",
         "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$3$ from $11$"
        ]
       ],
       "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
      },
      {
       "w": "$\\dbinom63 = 20$",
       "r": "Count those where the other three are all girls.",
       "m": "M1"
      },
      {
       "w": "$165 - 20 = 145$",
       "r": "Remove them.",
       "m": "A1",
       "rules": [
        [
         "Counting the opposite",
         "wanted $=$ all $-$ unwanted",
         "unwanted teams have no boy"
        ]
       ],
       "y": "Every result is either wanted or not wanted, never both."
      },
      {
       "h": "Method 2: Add the cases"
      },
      {
       "w": "$\\dbinom51\\dbinom62 + \\dbinom52\\dbinom61 + \\dbinom53\\dbinom60$",
       "r": "Fill the three places with one, two or three boys.",
       "m": "M1"
      },
      {
       "w": "$= 75 + 60 + 10$",
       "r": "Work out each case.",
       "m": "M1"
      },
      {
       "w": "$= 145$",
       "r": "Add them.",
       "m": "A1",
       "rules": [
        [
         "Addition principle",
         "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
         "the boy totals differ"
        ]
       ],
       "y": "Separate cases share nothing, so no result is counted twice."
      },
      {
       "k": "Both routes agree, and $145$ is under $165$."
      }
     ],
     "ans": "$145$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "The team of two girls and two boys sits in a row. In how many ways can they sit so that girls and boys alternate, for one chosen team?",
     "sol": [
      {
       "p": "Fix which kind sits first, then order each pair."
      },
      {
       "f": "[[geo auto 230 90 | poly 0,0 1,0 1,1 0,1 | name 0.5,0.5 G | poly 1.25,0 2.25,0 2.25,1 1.25,1 | name 1.75,0.5 B | poly 2.5,0 3.5,0 3.5,1 2.5,1 | name 3,0.5 G | poly 3.75,0 4.75,0 4.75,1 3.75,1 | name 4.25,0.5 B]]",
       "c": "One of the two patterns. The other starts with a boy."
      },
      {
       "w": "G B G B or B G B G: $\\; 2$ patterns",
       "r": "A girl or a boy leads.",
       "m": "M1"
      },
      {
       "w": "$2! \\times 2! = 4$",
       "r": "Order the two girls and the two boys in their seats.",
       "m": "M1",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         ""
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
      },
      {
       "w": "$2 \\times 4 = 8$",
       "r": "Combine patterns and orders.",
       "m": "A1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "pattern, girls, boys"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "Of the $24$ ways to seat four people, one third alternate."
      }
     ],
     "ans": "$8$"
    }
   ],
   "marks": 10,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "Two suppliers",
   "stem": "A shop buys $65\\%$ of its light bulbs from supplier A and $35\\%$ from supplier B. Of the bulbs, $3\\%$ from A and $8\\%$ from B are faulty.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that a random bulb is faulty.",
     "sol": [
      {
       "p": "A faulty bulb comes from one supplier or the other."
      },
      {
       "f": "[[tree A 0.65 > F 0.03, F' 0.97 | B 0.35 > F 0.08, F' 0.92]]",
       "c": "F means faulty."
      },
      {
       "w": "$0.65(0.03) + 0.35(0.08)$",
       "r": "Add the two routes that end in F, for faulty.",
       "m": "M1",
       "rules": [
        [
         "Tree diagram paths",
         "multiply along a path, then add the paths that count",
         ""
        ]
       ],
       "y": "Along one path every step happens. Two different paths can never happen together."
      },
      {
       "w": "$= 0.0195 + 0.028 = 0.0475$",
       "r": "Add the products.",
       "m": "A1"
      },
      {
       "k": "The overall rate falls between $3\\%$ and $8\\%$, nearer to that of the larger supplier."
      }
     ],
     "ans": "$0.0475$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A bulb is faulty. Find the probability that it came from B.",
     "sol": [
      {
       "p": "Among faulty bulbs only, find the share that B supplied."
      },
      {
       "w": "$\\dfrac{0.028}{0.0475}$",
       "r": "Put B's route over the faulty total.",
       "m": "M1",
       "rules": [
        [
         "Bayes' formula",
         "$P(C \\mid R) = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
         ""
        ]
       ],
       "y": "$P(C \\cap R)$ can be built from either end, so divide by the chance of what you already know."
      },
      {
       "w": "$= 0.589$ $(0.589473\\ldots)$",
       "r": "Divide the two decimals.",
       "m": "A1"
      },
      {
       "k": "B sells only $35\\%$ of bulbs but supplies most faults, because its rate is higher."
      }
     ],
     "ans": "$0.589$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A customer buys $20$ random bulbs. Find the probability that exactly one is faulty.",
     "sol": [
      {
       "p": "The answer to part (a) is now the chance of success for each bulb."
      },
      {
       "w": "$\\dbinom{20}{1}(0.0475)(0.9525)^{19}$",
       "r": "One faulty bulb and nineteen good ones. Bpd also works.",
       "m": "M1",
       "rules": [
        [
         "Binomial probability",
         "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
         "$n = 20$, $r = 1$, $p = 0.0475$"
        ]
       ],
       "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
      },
      {
       "w": "$= 0.377$ $(0.376841\\ldots)$",
       "r": "Evaluate on the calculator.",
       "m": "A1"
      },
      {
       "k": "Since $20 \\times 0.0475 = 0.95$, about one fault is expected, so exactly one is likely."
      }
     ],
     "ans": "$0.377$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Find the greatest number of bulbs a customer can buy so that the probability of **no** faulty bulbs is still at least $0.5$.",
     "sol": [
      {
       "p": "Every bulb must be good, and each extra bulb lowers that chance."
      },
      {
       "w": "$0.9525^n \\ge 0.5$",
       "r": "All $n$ bulbs work, each with chance $1 - 0.0475$.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "a bulb is faulty or not"
        ],
        [
         "Independent events",
         "$P(A \\cap B) = P(A) \\times P(B)$",
         "$n$ good bulbs together"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$.\nWhen $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
      },
      {
       "h": "Method 1: Test values"
      },
      {
       "w": "$0.9525^{14} = 0.506$ and $0.9525^{15} = 0.482$",
       "r": "Tabulate around the boundary.",
       "m": "A1"
      },
      {
       "w": "$n = 14$",
       "r": "Fourteen is the last number that still works.",
       "m": "A1"
      },
      {
       "h": "Method 2: Logarithms"
      },
      {
       "w": "$n \\le \\dfrac{\\log 0.5}{\\log 0.9525} = 14.2$ $(14.2431\\ldots)$",
       "r": "Dividing by a negative logarithm turns the inequality around.",
       "m": "A1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "the power $n$ comes to the front"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$n = 14$",
       "r": "Round down to a whole number.",
       "m": "A1"
      },
      {
       "k": "Buying $15$ already pushes the chance below one half."
      }
     ],
     "ans": "$14$"
    }
   ],
   "marks": 9,
   "pages": [
    7,
    9,
    10
   ],
   "calc": true
  },
  {
   "id": "a3-a-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "Sorting oranges",
   "stem": "The diameter of an orange is normal with mean $7.4$ cm and standard deviation $0.5$ cm. Oranges with a diameter under $6.6$ cm are \"small\".",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Is the diameter discrete or continuous?",
     "sol": [
      {
       "p": "Ask whether a diameter is counted or measured."
      },
      {
       "w": "Continuous",
       "r": "A diameter is measured, so any value in a range can occur.",
       "m": "A1"
      },
      {
       "k": "Between $7.41$ cm and $7.42$ cm there are still other sizes."
      }
     ],
     "ans": "Continuous"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that an orange is small.",
     "sol": [
      {
       "p": "\"Small\" is the left tail below $6.6$ cm."
      },
      {
       "f": "[[normal 7.4 0.5 | -oo 6.6 | xl diameter (cm)]]",
       "c": ""
      },
      {
       "w": "$X \\sim N(7.4, 0.5^2)$, $\\; P(X < 6.6)$",
       "r": "Let $X$ be the diameter. $N$ stands for normal.",
       "m": "M1"
      },
      {
       "w": "$= 0.0548$ $(0.0547992\\ldots)$",
       "r": "Use Ncd from $-10^{99}$ to $6.6$ with $\\sigma = 0.5$, $\\mu = 7.4$.",
       "m": "A1",
       "rules": [
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         ""
        ]
       ],
       "y": "The whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "k": "The cut is $1.6$ standard deviations low, which leaves only a few percent."
      }
     ],
     "ans": "$0.0548$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The largest $15\\%$ of oranges are \"extra large\". Find the least diameter of an extra large orange.",
     "sol": [
      {
       "p": "The largest $15\\%$ lie to the right, so $85\\%$ lie to the left."
      },
      {
       "f": "[[normal 7.4 0.5 | 7.92 oo | in 15% | lab d | xl diameter (cm)]]",
       "c": ""
      },
      {
       "w": "$P(X < d) = 0.85$",
       "r": "Let $d$ be the cut-off diameter.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the event is being extra large"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$d = 7.92$ $(7.91821\\ldots)$ cm",
       "r": "Use InvN with area $0.85$, $\\sigma = 0.5$, $\\mu = 7.4$.",
       "m": "A1"
      },
      {
       "k": "The cut sits about one standard deviation above the mean."
      }
     ],
     "ans": "$7.92$ cm"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "A bag has $12$ random oranges. Find the probability that at least $3$ are extra large.",
     "sol": [
      {
       "p": "Each orange is a trial with a $0.15$ chance of being extra large."
      },
      {
       "w": "$Y \\sim B(12, 0.15)$",
       "r": "Let $Y$ count the extra large oranges. $B$ stands for binomial.",
       "m": "M1",
       "rules": [
        [
         "Binomial probability",
         "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
         "$n = 12$, $p = 0.15$"
        ]
       ],
       "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
      },
      {
       "w": "$1 - P(Y \\le 2) = 1 - 0.735818\\ldots$",
       "r": "Remove $0$, $1$ and $2$ using Bcd.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the event is \"at most $2$\""
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$= 0.264$ $(0.264181\\ldots)$",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "With $1.8$ expected, three or more happens now and then, not usually."
      }
     ],
     "ans": "$0.264$"
    }
   ],
   "marks": 8,
   "pages": [
    8,
    10,
    11,
    12
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "a3-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$P(A) = 0.7$, $P(A \\cap B) = 0.3$ and $P(A \\cup B) = 0.9$. What is $P(B)$?",
   "opts": [
    {
     "t": "$0.1$",
     "fb": "Which region is outside both circles?",
     "ok": false,
     "y": "This is the probability of neither event."
    },
    {
     "t": "$0.6$",
     "fb": "Is $0.9 - 0.3$ the probability of one event?",
     "ok": false,
     "y": "This is the probability of exactly one of the two events."
    },
    {
     "t": "$0.5$",
     "fb": "$0.9 = 0.7 + P(B) - 0.3$.",
     "ok": true
    },
    {
     "t": "$0.2$",
     "fb": "Which part of the diagram is $0.9 - 0.7$?",
     "ok": false,
     "y": "Found only the part of $B$ outside $A$. The overlap also belongs to $B$."
    }
   ],
   "sol": [
    {
     "p": "The union counts the overlap once. Use the addition rule backward, or fill a Venn diagram from the middle."
    },
    {
     "w": "$0.9 = 0.7 + P(B) - 0.3$",
     "r": "Put the three known values into the rule.",
     "rules": [
      [
       "Addition rule",
       "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
       "$P(A) = 0.7$, $P(A \\cap B) = 0.3$"
      ]
     ],
     "y": "Adding $P(A)$ and $P(B)$ counts the overlap twice, so take it away once."
    },
    {
     "w": "$P(B) = 0.5$",
     "r": "Solve for the unknown."
    },
    {
     "f": "[[venn A B | 0.4 | 0.3 | 0.2 | 0.1]]",
     "c": ""
    },
    {
     "k": "In the diagram $B$ is $0.3 + 0.2 = 0.5$, and all four parts add to $1$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "The diagram shows how many of $50$ students play chess ($C$) and tennis ($T$). What is $P(C \\mid T)$?\n\n[[venn C T | 18 | 12 | 8 | 12]]",
   "opts": [
    {
     "t": "$\\dfrac{12}{20}$",
     "fb": "$20$ students play tennis, and $12$ of them play chess.",
     "ok": true
    },
    {
     "t": "$\\dfrac{12}{50}$",
     "fb": "Can the student be one who does not play tennis?",
     "ok": false,
     "y": "This is $P(C \\cap T)$, out of all the students."
    },
    {
     "t": "$\\dfrac{30}{50}$",
     "fb": "Did you use the condition?",
     "ok": false,
     "y": "This is $P(C)$, before anything is known."
    },
    {
     "t": "$\\dfrac{12}{30}$",
     "fb": "Which group do you already know the student belongs to?",
     "ok": false,
     "y": "This is $P(T \\mid C)$. The condition was reversed."
    }
   ],
   "sol": [
    {
     "p": "The bar means \"given\". Shrink the group to the students who play tennis, then count chess players inside it."
    },
    {
     "w": "$12 + 8 = 20$ students play tennis",
     "r": "Add the two parts of circle $T$."
    },
    {
     "w": "$P(C \\mid T) = \\dfrac{12}{20}$",
     "r": "Put the overlap over the tennis group.",
     "rules": [
      [
       "Conditional probability",
       "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
       "$P(C \\cap T) = \\tfrac{12}{50}$, $P(T) = \\tfrac{20}{50}$"
      ]
     ],
     "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
    },
    {
     "k": "With the formula, $\\tfrac{12}{50} \\div \\tfrac{20}{50} = 0.24 \\div 0.4 = 0.6$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$A$ and $B$ are independent, $P(A) = 0.3$ and $P(B) = 0.8$. What is $P(A \\mid B)$?",
   "opts": [
    {
     "t": "$0.375$",
     "fb": "Divide the probability of both events, not $P(A)$, by $P(B)$.",
     "ok": false,
     "y": "Divided $0.3$ by $0.8$."
    },
    {
     "t": "$0.3$",
     "fb": "Knowing that $B$ happened does not change the probability of $A$.",
     "ok": true
    },
    {
     "t": "$0.8$",
     "fb": "Which event is the question about?",
     "ok": false,
     "y": "Gave the probability of the condition."
    },
    {
     "t": "$0.24$",
     "fb": "Is this the probability of both events?",
     "ok": false,
     "y": "This is $P(A \\cap B) = 0.3 \\times 0.8$."
    }
   ],
   "sol": [
    {
     "p": "Think about the meaning of \"independent\" before you calculate anything."
    },
    {
     "w": "$P(A \\mid B) = P(A) = 0.3$",
     "r": "For independent events the condition changes nothing.",
     "rules": [
      [
       "Test for independence",
       "$P(A \\mid B) = P(A)$",
       "$P(A) = 0.3$, $P(B) = 0.8$"
      ]
     ],
     "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
    },
    {
     "k": "The long way gives the same: $\\dfrac{0.3 \\times 0.8}{0.8} = 0.3$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which question has the answer $\\dfrac{8!}{5!}$?",
   "opts": [
    {
     "t": "How many $3$-digit codes use the digits $1$ to $8$, if digits can repeat?",
     "fb": "How many choices are there for the second digit?",
     "ok": false,
     "y": "Repeats are allowed, so each place has $8$ choices: $8^3$."
    },
    {
     "t": "How many teams of $3$ can be chosen from $8$ people?",
     "fb": "Does the order matter in a team?",
     "ok": false,
     "y": "The order does not matter, so this needs another division by $3!$."
    },
    {
     "t": "How many ways can $8$ runners take first, second and third place?",
     "fb": "$8 \\times 7 \\times 6 = \\dfrac{8!}{5!}$.",
     "ok": true
    },
    {
     "t": "How many ways can $8$ people stand in a row?",
     "fb": "How many places are filled?",
     "ok": false,
     "y": "This fills all $8$ places, so the answer is $8!$."
    }
   ],
   "sol": [
    {
     "p": "Write the fraction as a product. Then look for a story with $8$, then $7$, then $6$ choices."
    },
    {
     "w": "$\\dfrac{8!}{5!} = 8 \\times 7 \\times 6$",
     "r": "Cancel the factors $5 \\times 4 \\times 3 \\times 2 \\times 1$.",
     "rules": [
      [
       "Factorial",
       "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
       "$8! = 8 \\times 7 \\times 6 \\times 5!$"
      ]
     ],
     "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
    },
    {
     "w": "Three places in order, with no repeats",
     "r": "Match the shrinking number of choices with first, second and third.",
     "rules": [
      [
       "Permutations",
       "${}^{n}P_{r} = \\dfrac{n!}{(n - r)!}$",
       "$n = 8$, $r = 3$"
      ]
     ],
     "y": "There are $n$ choices for the first place, one fewer for each next place, and the division cuts the product off after $r$ places."
    },
    {
     "f": "[[geo auto 150 70 | part 0,0 1.4,0 1.4,1.2 0,1.2 | name 0.7,0.6 8 | part 1.7,0 3.1,0 3.1,1.2 1.7,1.2 | name 2.4,0.6 7 | part 3.4,0 4.8,0 4.8,1.2 3.4,1.2 | name 4.1,0.6 6]]",
     "c": "Three places in order, with one choice fewer each time."
    },
    {
     "k": "It is $336$. The other questions give $56$, $40\\,320$ and $512$."
    }
   ],
   "marks": 1,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A cafe has $6$ fillings. A sandwich can have no filling, one filling or two different fillings. How many different sandwiches are possible?",
   "opts": [
    {
     "t": "$22$",
     "fb": "$1 + 6 + 15$.",
     "ok": true
    },
    {
     "t": "$21$",
     "fb": "How many sandwiches have no filling?",
     "ok": false,
     "y": "Left out the plain sandwich. There is one way to choose nothing."
    },
    {
     "t": "$37$",
     "fb": "Is cheese and egg different from egg and cheese?",
     "ok": false,
     "y": "Used $6 \\times 5 = 30$ for two fillings. That counts each pair twice."
    },
    {
     "t": "$15$",
     "fb": "Which sizes did you count?",
     "ok": false,
     "y": "Counted only the sandwiches with two fillings."
    }
   ],
   "sol": [
    {
     "p": "The number of fillings can be $0$, $1$ or $2$. Count each case, then add."
    },
    {
     "w": "$\\dbinom60 = 1$, $\\dbinom61 = 6$, $\\dbinom62 = 15$",
     "r": "The order of the fillings does not matter.",
     "rules": [
      [
       "Combinations",
       "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
       "$n = 6$ with $r = 0, 1, 2$"
      ]
     ],
     "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
    },
    {
     "w": "$1 + 6 + 15 = 22$",
     "r": "A sandwich belongs to only one case, so add.",
     "rules": [
      [
       "Addition principle",
       "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
       "three cases"
      ]
     ],
     "y": "Separate cases share nothing, so no result is counted twice."
    },
    {
     "k": "By listing the pairs: $5 + 4 + 3 + 2 + 1 = 15$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Out of $1000$ emails, $200$ are spam. The word \"win\" is in $90$ of the spam emails and in $10$ of the others. An email contains \"win\". What is the probability that it is spam?",
   "opts": [
    {
     "t": "$0.09$",
     "fb": "Can the email be one without \"win\"?",
     "ok": false,
     "y": "This is $90$ out of all $1000$ emails."
    },
    {
     "t": "$0.9$",
     "fb": "$100$ emails contain \"win\", and $90$ of them are spam.",
     "ok": true
    },
    {
     "t": "$0.45$",
     "fb": "Which group does the email belong to for certain?",
     "ok": false,
     "y": "This is $90$ out of $200$, the probability of \"win\" given spam."
    },
    {
     "t": "$0.2$",
     "fb": "Did you use the new information?",
     "ok": false,
     "y": "This is the probability of spam before the word was seen."
    }
   ],
   "sol": [
    {
     "p": "The word \"win\" is the thing you know. So the bottom of the fraction counts only the emails with that word."
    },
    {
     "f": "[[geo auto 320 60 | part 0,0 8.6,0 8.6,1.2 0,1.2 | name 4.3,0.6 spam: 90 | poly 8.6,0 12,0 12,1.2 8.6,1.2 | name 10.3,0.6 not spam: 10]]",
     "c": "This bar is every email that contains \"win\"."
    },
    {
     "w": "$90 + 10 = 100$ emails contain \"win\"",
     "r": "Add both sources of the word."
    },
    {
     "w": "$\\dfrac{90}{100} = 0.9$",
     "r": "Put the spam ones over all of them.",
     "rules": [
      [
       "Bayes' formula",
       "$P(C \\mid R) = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
       "cause: spam, result: \"win\""
      ]
     ],
     "y": "$P(C \\cap R)$ can be built from either end, so divide by the chance of what you already know."
    },
    {
     "k": "With probabilities: $\\dfrac{0.2 \\times 0.45}{0.2 \\times 0.45 + 0.8 \\times 0.0125} = \\dfrac{0.09}{0.1}$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which list could be the probabilities of a discrete variable?",
   "opts": [
    {
     "t": "$0.2, \\; 0.2, \\; 0.2, \\; 0.2$",
     "fb": "Add the four numbers.",
     "ok": false,
     "y": "Equal values are allowed, but the sum is only $0.8$."
    },
    {
     "t": "$0.1, \\; 0.4, \\; 0.3, \\; 0.2$",
     "fb": "Each value is from $0$ to $1$, and they add to $1$.",
     "ok": true
    },
    {
     "t": "$0.6, \\; -0.1, \\; 0.5$",
     "fb": "Can a probability be negative?",
     "ok": false,
     "y": "Checked only the sum. It is $1$, but one value is below $0$."
    },
    {
     "t": "$0.5, \\; 0.3, \\; 0.3$",
     "fb": "Add the three numbers.",
     "ok": false,
     "y": "The sum is $1.1$, which is more than $1$."
    }
   ],
   "sol": [
    {
     "p": "There are two tests: every number must be a possible probability, and the total must be right."
    },
    {
     "w": "$0.1 + 0.4 + 0.3 + 0.2 = 1$",
     "r": "Add the first list. None of its numbers is negative.",
     "rules": [
      [
       "Probabilities add to one",
       "$\\sum P(X = x) = 1$",
       "four values"
      ]
     ],
     "y": "Exactly one of the listed values happens every time."
    },
    {
     "k": "The other lists fail one test each: the sum $1.1$, a negative value, and the sum $0.8$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a3-b-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$X \\sim B(10, 0.5)$. Which probability is equal to $P(X \\le 3)$?",
   "opts": [
    {
     "t": "$P(X = 7)$",
     "fb": "How many values does $P(X \\le 3)$ cover?",
     "ok": false,
     "y": "Matched only the one value $X = 3$."
    },
    {
     "t": "$P(X > 7)$",
     "fb": "Does this include $X = 7$?",
     "ok": false,
     "y": "Left out $X = 7$, which matches $X = 3$."
    },
    {
     "t": "$P(X \\ge 7)$",
     "fb": "At most $3$ successes is as likely as at most $3$ failures.",
     "ok": true
    },
    {
     "t": "$P(X \\ge 3)$",
     "fb": "Does this include $X = 5$, the most likely value?",
     "ok": false,
     "y": "Reversed the sign only. This probability is much larger."
    }
   ],
   "sol": [
    {
     "p": "With $p = 0.5$, success and failure are equally likely. So the distribution is the same from both ends."
    },
    {
     "f": "[[bars 0.0010 0.0098 0.0439 0.1172 0.2051 0.2461 0.2051 0.1172 0.0439 0.0098 0.0010 | 0 1 2 3 4 5 6 7 8 9 10 | xl number of successes | yl probability | hl 1,2,3,4]]",
     "c": "The distribution is symmetric, so the left end matches the right end."
    },
    {
     "w": "$3$ or fewer successes match $3$ or fewer failures",
     "r": "Swap the words success and failure.",
     "rules": [
      [
       "Binomial probability",
       "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
       "$n = 10$, $p = 0.5$, and $1 - p = 0.5$"
      ]
     ],
     "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
    },
    {
     "w": "$3$ or fewer failures means $7$ or more successes",
     "r": "There are $10$ trials in total."
    },
    {
     "k": "A calculator gives $P(X \\le 3) = 0.172$ and $P(X \\ge 7) = 1 - P(X \\le 6) = 0.172$."
    }
   ],
   "marks": 1,
   "pages": [
    9,
    10
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$X$ is normal with mean $60$ and standard deviation $5$. Which probability is the greatest?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$P(55 < X < 65)$",
     "fb": "Which part of the curve does $X < 65$ also contain?",
     "ok": false,
     "y": "This is about $0.68$. The left tail is missing."
    },
    {
     "t": "$P(60 < X < 80)$",
     "fb": "Does this include any area to the left of the mean?",
     "ok": false,
     "y": "The interval is wide, but it holds only half of the curve at most."
    },
    {
     "t": "$P(X > 60)$",
     "fb": "What fraction of the curve is to the right of the mean?",
     "ok": false,
     "y": "This is exactly $0.5$."
    },
    {
     "t": "$P(X < 65)$",
     "fb": "This is half of the curve and more, about $0.84$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A probability is an area under the curve. Compare the areas with the mean as the middle line."
    },
    {
     "f": "[[normal 60 5 | -oo 65 | in 84%]]",
     "c": ""
    },
    {
     "w": "$P(X < 65) \\approx 0.5 + 0.34 = 0.84$",
     "r": "Add the left half and the part from $60$ to $65$.",
     "rules": [
      [
       "One standard deviation",
       "about $68\\%$ of normal values lie within $\\sigma$ of $\\mu$",
       "$60 \\pm 5$, about $68\\%$"
      ],
      [
       "Normal curve symmetry",
       "$P(X < \\mu - d) = P(X > \\mu + d)$",
       "half of $68\\%$ is $34\\%$"
      ]
     ],
     "y": "Every normal curve is a stretched and shifted copy of the same shape, so the share is always the same.\nThe curve is a mirror image on the two sides of the mean $\\mu$."
    },
    {
     "k": "The others are about $0.68$, $0.5$ and just under $0.5$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-m10",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$X$ is normal and $P(X < k) = 0.35$. What do you know about $k$?",
   "opts": [
    {
     "t": "$k$ is $35\\%$ of the mean",
     "fb": "What does $0.35$ measure?",
     "ok": false,
     "y": "Read the area as a fraction of the mean."
    },
    {
     "t": "$k$ is less than the mean",
     "fb": "Less than half of the area is to the left of $k$.",
     "ok": true
    },
    {
     "t": "$k$ is greater than the mean",
     "fb": "How much area is to the left of the mean?",
     "ok": false,
     "y": "A value above the mean has more than $0.5$ of the area on its left."
    },
    {
     "t": "The $z$-score of $k$ is $0.35$",
     "fb": "Is $0.35$ an area or a distance?",
     "ok": false,
     "y": "Mixed up the area and the $z$-score. The $z$-score here is about $-0.39$."
    }
   ],
   "sol": [
    {
     "p": "Compare the given area with the area to the left of the mean. A small sketch settles it."
    },
    {
     "w": "$P(X < \\text{mean}) = 0.5$",
     "r": "The mean cuts the curve in half.",
     "rules": [
      [
       "Normal curve symmetry",
       "$P(X < \\mu - d) = P(X > \\mu + d)$",
       "half of the area on each side"
      ]
     ],
     "y": "The curve is a mirror image on the two sides of the mean $\\mu$."
    },
    {
     "w": "$0.35 < 0.5$, so $k$ is to the left of the mean",
     "r": "A smaller left area means a smaller value."
    },
    {
     "f": "[[normal 0 1 | -oo -0.385 | in 35% | lab k]]",
     "c": "The shaded area is less than half, so $k$ is left of the mean."
    },
    {
     "k": "The inverse normal with area $0.35$, mean $0$ and standard deviation $1$ gives $-0.385$, below the mean."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Factorials with letters",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Simplify $\\dfrac{(2n)!}{(2n - 2)!}$.",
     "sol": [
      {
       "p": "Write out the larger factorial until the smaller one appears. The numbers go down by $1$, not by $2$."
      },
      {
       "w": "$\\dfrac{2n(2n - 1)(2n - 2)!}{(2n - 2)!}$",
       "r": "Take out the first two factors of $(2n)!$.",
       "m": "M1",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         "$(2n)! = 2n(2n - 1)(2n - 2)!$"
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
      },
      {
       "w": "$= 2n(2n - 1)$",
       "r": "Cancel $(2n - 2)!$.",
       "m": "A1"
      },
      {
       "k": "Try a small number, $n = 2$. Then $4!$ over $2!$ is $12$, the same as $4 \\times 3$."
      }
     ],
     "ans": "$2n(2n - 1)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $\\dfrac{n!}{(n - 1)!} + \\dfrac{(n + 1)!}{n!} = 25$.",
     "sol": [
      {
       "p": "Each fraction has neighbors on the top and the bottom, so each one is a single number."
      },
      {
       "w": "$\\dfrac{n!}{(n - 1)!} = n$ and $\\dfrac{(n + 1)!}{n!} = n + 1$",
       "r": "Cancel in each fraction.",
       "m": "M1A1",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         "$n! = n(n - 1)!$"
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
      },
      {
       "w": "$2n + 1 = 25$, so $n = 12$",
       "r": "Add the two results and solve.",
       "m": "A1"
      },
      {
       "k": "For $n = 12$ the two fractions are $12$ and $13$, and together they make $25$."
      }
     ],
     "ans": "$n = 12$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "a3-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Locker codes",
   "stem": "A locker code has three different letters from A, B, C, D, E, F, G, H, followed by two digits from $0$ to $9$. The digits can repeat.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many codes are possible?",
     "sol": [
      {
       "p": "Fill the five places from left to right. The letters run out, but the digits do not."
      },
      {
       "f": "[[geo auto 260 70 | part 0,0 1.4,0 1.4,1.2 0,1.2 | name 0.7,0.6 8 | part 1.7,0 3.1,0 3.1,1.2 1.7,1.2 | name 2.4,0.6 7 | part 3.4,0 4.8,0 4.8,1.2 3.4,1.2 | name 4.1,0.6 6 | part 5.1,0 6.5,0 6.5,1.2 5.1,1.2 | name 5.8,0.6 10 | part 6.8,0 8.2,0 8.2,1.2 6.8,1.2 | name 7.5,0.6 10]]",
       "c": "Three letters without repeats, then two digits."
      },
      {
       "w": "$8 \\times 7 \\times 6 \\times 10 \\times 10$",
       "r": "Write the number of choices for each place.",
       "m": "M1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$8$, $7$, $6$, $10$ and $10$ choices"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "$= 33\\,600$",
       "r": "Multiply. $336 \\times 100$",
       "m": "A1"
      },
      {
       "k": "The letters alone give ${}^8P_3 = 336$, and the digits run from $00$ to $99$, which is $100$ pairs."
      }
     ],
     "ans": "$33\\,600$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How many of the codes start with a vowel (A or E) and have two different digits?",
     "sol": [
      {
       "p": "Start with the place that has the strictest rule. Then see what is left for the others."
      },
      {
       "f": "[[geo auto 260 70 | part 0,0 1.4,0 1.4,1.2 0,1.2 | name 0.7,0.6 2 | part 1.7,0 3.1,0 3.1,1.2 1.7,1.2 | name 2.4,0.6 7 | part 3.4,0 4.8,0 4.8,1.2 3.4,1.2 | name 4.1,0.6 6 | part 5.1,0 6.5,0 6.5,1.2 5.1,1.2 | name 5.8,0.6 10 | part 6.8,0 8.2,0 8.2,1.2 6.8,1.2 | name 7.5,0.6 9]]",
       "c": "Fill the most restricted place first."
      },
      {
       "w": "$2$ choices for the first letter",
       "r": "Only A and E are allowed.",
       "m": "M1"
      },
      {
       "w": "$7 \\times 6$ for the other letters, $10 \\times 9$ for the digits",
       "r": "No letter is used twice, and the second digit is different from the first.",
       "m": "M1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "five places in all"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "$2 \\times 7 \\times 6 \\times 10 \\times 9 = 7560$",
       "r": "Multiply the choices for the five places.",
       "m": "A1"
      },
      {
       "k": "A quarter of the codes start with a vowel, and $\\tfrac{9}{10}$ of the digit pairs differ: $33\\,600 \\times \\tfrac14 \\times \\tfrac{9}{10} = 7560$."
      }
     ],
     "ans": "$7560$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Choose the questions",
   "stem": "A test has $10$ questions: $6$ in Part A and $4$ in Part B. A student must answer $7$ of them.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "In how many ways can the student choose $7$ questions?",
     "sol": [
      {
       "p": "The parts do not matter here, and neither does the order. It is one selection from $10$."
      },
      {
       "w": "$\\dbinom{10}{7}$",
       "r": "Choose $7$ from $10$ without order.",
       "m": "M1",
       "rules": [
        [
         "Combinations",
         "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$n = 10$, $r = 7$"
        ]
       ],
       "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
      },
      {
       "w": "$= 120$",
       "r": "Use nCr on the calculator.",
       "m": "A1"
      },
      {
       "k": "Choosing $7$ to answer is the same as choosing $3$ to leave out: $\\tbinom{10}{3} = \\tfrac{10 \\times 9 \\times 8}{6} = 120$."
      }
     ],
     "ans": "$120$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "In how many ways can the student choose $7$ questions with at least $5$ from Part A?",
     "sol": [
      {
       "p": "\"At least $5$\" means $5$ or $6$ here, because Part A has only $6$ questions. Count each case."
      },
      {
       "w": "$\\dbinom65\\dbinom42 = 6 \\times 6 = 36$",
       "r": "Take $5$ from Part A and $2$ from Part B.",
       "m": "M1",
       "rules": [
        [
         "Combinations",
         "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$5$ from $6$ and $2$ from $4$"
        ]
       ],
       "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
      },
      {
       "w": "$\\dbinom66\\dbinom41 = 1 \\times 4 = 4$",
       "r": "Take $6$ from Part A and $1$ from Part B.",
       "m": "A1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "one choice for each part"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "$36 + 4 = 40$",
       "r": "Add the two cases.",
       "m": "A1",
       "rules": [
        [
         "Addition principle",
         "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
         "the cases cannot happen together"
        ]
       ],
       "y": "Separate cases share nothing, so no result is counted twice."
      },
      {
       "k": "The remaining cases are $4$ from A with $3$ from B, $15 \\times 4 = 60$, and $3$ with $4$, $20 \\times 1 = 20$. In all $40 + 60 + 20 = 120$."
      }
     ],
     "ans": "$40$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Three pens",
   "stem": "A box has $12$ pens, and $4$ of them do not work. Three pens are taken at random, one after the other, without replacement.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that all three pens work.",
     "sol": [
      {
       "p": "Follow one path of a tree. Each time a working pen is taken, both numbers go down by $1$."
      },
      {
       "f": "[[geo auto 230 90 | poly 0.0,0 1.0,0 1.0,1 0.0,1 | name 0.5,0.35 8/12 | poly 1.3,0 2.3,0 2.3,1 1.3,1 | name 1.8,0.35 7/11 | poly 2.6,0 3.6,0 3.6,1 2.6,1 | name 3.1,0.35 6/10]]",
       "c": "One box for each pen. After each working pen is taken, there is one fewer working pen and one fewer pen."
      },
      {
       "w": "$\\dfrac{8}{12} \\times \\dfrac{7}{11} \\times \\dfrac{6}{10}$",
       "r": "Multiply along the path: works, works, works.",
       "m": "M1",
       "rules": [
        [
         "Tree diagram paths",
         "multiply along a path, then add the paths that count",
         "three stages"
        ]
       ],
       "y": "Along one path every step happens. Two different paths can never happen together."
      },
      {
       "w": "$= \\dfrac{14}{55} = 0.255$",
       "r": "Cancel the common factors.",
       "m": "A1"
      },
      {
       "k": "With combinations: $\\tbinom83 \\div \\tbinom{12}{3} = \\tfrac{56}{220} = \\tfrac{14}{55}$."
      }
     ],
     "ans": "$\\dfrac{14}{55} \\; (0.255)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the probability that exactly one pen does not work.",
     "sol": [
      {
       "p": "The bad pen can be first, second or third. The three paths have the same factors in a different order."
      },
      {
       "f": "[[geo auto 190 170 | part 0.0,2.6 1.0,2.6 1.0,3.6 0.0,3.6 | name 0.5,2.95 N | poly 1.3,2.6 2.3,2.6 2.3,3.6 1.3,3.6 | name 1.8,2.95 W | poly 2.6,2.6 3.6,2.6 3.6,3.6 2.6,3.6 | name 3.1,2.95 W | poly 0.0,1.3 1.0,1.3 1.0,2.3 0.0,2.3 | name 0.5,1.65 W | part 1.3,1.3 2.3,1.3 2.3,2.3 1.3,2.3 | name 1.8,1.65 N | poly 2.6,1.3 3.6,1.3 3.6,2.3 2.6,2.3 | name 3.1,1.65 W | poly 0.0,0 1.0,0 1.0,1 0.0,1 | name 0.5,0.35 W | poly 1.3,0 2.3,0 2.3,1 1.3,1 | name 1.8,0.35 W | part 2.6,0 3.6,0 3.6,1 2.6,1 | name 3.1,0.35 N]]",
       "c": "W works and N does not. The pen that does not work can come first, second or third, which gives three orders."
      },
      {
       "w": "$\\dfrac{4}{12} \\times \\dfrac{8}{11} \\times \\dfrac{7}{10} = \\dfrac{28}{165}$",
       "r": "Find one path: the first pen does not work.",
       "m": "M1",
       "rules": [
        [
         "Tree diagram paths",
         "multiply along a path, then add the paths that count",
         "$4$ bad pens, then $8$ and $7$ working ones"
        ]
       ],
       "y": "Along one path every step happens. Two different paths can never happen together."
      },
      {
       "w": "$3 \\times \\dfrac{28}{165}$",
       "r": "Multiply by the three positions of the bad pen.",
       "m": "M1",
       "rules": [
        [
         "Addition rule",
         "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
         "three paths that cannot happen together"
        ]
       ],
       "y": "Adding $P(A)$ and $P(B)$ counts the overlap twice, so take it away once."
      },
      {
       "w": "$= \\dfrac{28}{55} = 0.509$",
       "r": "Cancel the common factor $3$.",
       "m": "A1"
      },
      {
       "k": "By counting: $\\tbinom41 \\tbinom82 = 4 \\times 28 = 112$ of the $220$ selections, and $\\tfrac{112}{220} = \\tfrac{28}{55}$."
      }
     ],
     "ans": "$\\dfrac{28}{55} \\; (0.509)$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Two conditions, one overlap",
   "stem": "$P(A \\cap B) = 0.18$, $P(A \\mid B) = 0.3$ and $P(B \\mid A) = 0.4$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $P(A)$ and $P(B)$.",
     "sol": [
      {
       "p": "Each conditional probability has the same top, $0.18$. The bottom is the event after the bar."
      },
      {
       "f": "[[venn A B | ? | 0.18 | ? | ?]]",
       "c": "$P(A \\mid B)$ compares the overlap with the whole of circle $B$. $P(B \\mid A)$ compares it with circle $A$."
      },
      {
       "w": "$0.3 = \\dfrac{0.18}{P(B)}$, so $P(B) = 0.6$",
       "r": "Use $P(A \\mid B)$.",
       "m": "A1",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         "condition $B$"
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "w": "$0.4 = \\dfrac{0.18}{P(A)}$, so $P(A) = 0.45$",
       "r": "Use $P(B \\mid A)$.",
       "m": "A1",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         "condition $A$"
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "k": "Both ways back to the overlap: $0.6 \\times 0.3 = 0.18$ and $0.45 \\times 0.4 = 0.18$."
      }
     ],
     "ans": "$P(A) = 0.45$, $P(B) = 0.6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that neither $A$ nor $B$ happens.",
     "sol": [
      {
       "p": "Find the probability of at least one of them. The rest is the outside of the Venn diagram."
      },
      {
       "f": "[[venn A B | 0.27 | 0.18 | 0.42 | ?]]",
       "c": "Neither is the part outside both circles."
      },
      {
       "w": "$P(A \\cup B) = 0.45 + 0.6 - 0.18 = 0.87$",
       "r": "Add the two and take away the overlap.",
       "m": "M1",
       "rules": [
        [
         "Addition rule",
         "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
         "$P(A) = 0.45$, $P(B) = 0.6$"
        ]
       ],
       "y": "Adding $P(A)$ and $P(B)$ counts the overlap twice, so take it away once."
      },
      {
       "w": "$1 - 0.87 = 0.13$",
       "r": "Subtract from $1$.",
       "m": "A1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "$P(A \\cup B) = 0.87$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "k": "The four parts are $0.27$, $0.18$, $0.42$ and $0.13$, with the sum $1$."
      }
     ],
     "ans": "$0.13$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Two students, one problem",
   "stem": "Amy and Ben try to solve a problem independently. Amy solves it with probability $0.6$. The probability that neither solves it is $0.1$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that Ben solves it.",
     "sol": [
      {
       "p": "\"Neither\" is a product, because the two are independent. One of its factors is known."
      },
      {
       "f": "[[tree Amy 0.6 > Ben ?, not ? | not 0.4 > Ben ?, not ?]]",
       "c": "Neither solves it along the bottom path, so that path multiplies to $0.1$."
      },
      {
       "w": "$0.4 \\times P(\\text{Ben fails}) = 0.1$",
       "r": "Amy fails with probability $1 - 0.6 = 0.4$.",
       "m": "M1",
       "rules": [
        [
         "Independent events",
         "$P(A \\cap B) = P(A) \\times P(B)$",
         "Amy fails and Ben fails"
        ]
       ],
       "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
      },
      {
       "w": "$P(\\text{Ben fails}) = 0.25$, so Ben solves it with probability $0.75$",
       "r": "Divide by $0.4$, then subtract from $1$.",
       "m": "A1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "$1 - 0.25$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "k": "If Ben fails with probability $0.25$, both fail with probability $0.4 \\times 0.25$, which is the given $0.1$."
      }
     ],
     "ans": "$0.75$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Exactly one of them solves it. Find the probability that it was Ben.",
     "sol": [
      {
       "p": "This is a conditional probability. Find the chance of \"exactly one\" first, then Ben's part of it."
      },
      {
       "f": "[[tree Amy 0.6 > Ben 0.75, not 0.25 | not 0.4 > Ben 0.75, not 0.25]]",
       "c": "Exactly one happens on the two middle paths."
      },
      {
       "w": "$0.6 \\times 0.25 + 0.4 \\times 0.75 = 0.15 + 0.3 = 0.45$",
       "r": "Add \"only Amy\" and \"only Ben\".",
       "m": "M1A1",
       "rules": [
        [
         "Tree diagram paths",
         "multiply along a path, then add the paths that count",
         "two paths with one success"
        ]
       ],
       "y": "Along one path every step happens. Two different paths can never happen together."
      },
      {
       "w": "$\\dfrac{0.3}{0.45} = \\dfrac23 = 0.667$",
       "r": "Put \"only Ben\" over \"exactly one\".",
       "m": "A1",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         "$P(\\text{exactly one}) = 0.45$"
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "k": "\"Only Ben\" ($0.3$) is twice as likely as \"only Amy\" ($0.15$), so two parts out of three is right."
      }
     ],
     "ans": "$\\dfrac23 \\; (0.667)$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Work back to a rate",
   "stem": "Machine X makes $40\\%$ of the screws in a factory, and machine Y makes the rest. $6\\%$ of the screws from X are bent. In the whole factory, $4.5\\%$ of the screws are bent.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What percentage of the screws from Y are bent?",
     "sol": [
      {
       "p": "The total of $4.5\\%$ comes from two paths. One is known, so the other can be found."
      },
      {
       "w": "$0.4 \\times 0.06 + 0.6 \\times y = 0.045$",
       "r": "Let $y$ be the probability that a screw from Y is bent.",
       "m": "M1",
       "rules": [
        [
         "Tree diagram paths",
         "multiply along a path, then add the paths that count",
         "X then bent, Y then bent"
        ]
       ],
       "y": "Along one path every step happens. Two different paths can never happen together."
      },
      {
       "f": "[[tree X 0.4 > bent 0.06, not 0.94 | Y 0.6 > bent y, not 1−y]]",
       "c": ""
      },
      {
       "w": "$0.6y = 0.021$, so $y = 0.035$, which is $3.5\\%$",
       "r": "Subtract $0.024$, then divide by $0.6$.",
       "m": "A1"
      },
      {
       "k": "Out of $1000$ screws, X gives $24$ bent ones and Y gives $0.035 \\times 600 = 21$. In all $45$, which is $4.5\\%$."
      }
     ],
     "ans": "$3.5\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A screw is bent. Find the probability that it came from X.",
     "sol": [
      {
       "p": "The result is known and the cause is asked. Put the path through X over all the bent screws."
      },
      {
       "w": "$\\dfrac{0.4 \\times 0.06}{0.045}$",
       "r": "The bottom is given as $4.5\\%$.",
       "m": "M1",
       "rules": [
        [
         "Bayes' formula",
         "$P(C \\mid R) = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
         "cause X, result bent"
        ]
       ],
       "y": "$P(C \\cap R)$ can be built from either end, so divide by the chance of what you already know."
      },
      {
       "w": "$= \\dfrac{0.024}{0.045} = 0.533$",
       "r": "Divide the two probabilities.",
       "m": "A1"
      },
      {
       "k": "X makes fewer screws than Y but more of the bent ones, $24$ against $21$ in every $1000$, so a little over a half is right."
      }
     ],
     "ans": "$\\dfrac{8}{15} \\; (0.533)$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Probabilities from a rule",
   "stem": "$X$ takes the values $1, 2, 3, 4$, and $P(X = x) = kx$, where $k$ is a constant.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find $k$ and the expected value of $X$.",
     "sol": [
      {
       "p": "Write the four probabilities in terms of $k$. Their total is known, and that gives $k$."
      },
      {
       "w": "$k + 2k + 3k + 4k = 1$",
       "r": "Put $x = 1, 2, 3, 4$ into the rule and add.",
       "m": "M1",
       "rules": [
        [
         "Probabilities add to one",
         "$\\sum P(X = x) = 1$",
         "$10k = 1$"
        ]
       ],
       "y": "Exactly one of the listed values happens every time."
      },
      {
       "w": "$k = 0.1$",
       "r": "Divide by $10$.",
       "m": "A1"
      },
      {
       "w": "$1(0.1) + 2(0.2) + 3(0.3) + 4(0.4)$",
       "r": "Multiply each value by its probability.",
       "m": "M1",
       "rules": [
        [
         "Expected value",
         "$E(X) = \\sum x\\,P(X = x)$",
         "probabilities $0.1, 0.2, 0.3, 0.4$"
        ]
       ],
       "y": "Each value is weighted by the share of the time it happens in the long run."
      },
      {
       "w": "$= 3$",
       "r": "Add $0.1 + 0.4 + 0.9 + 1.6$.",
       "m": "A1"
      },
      {
       "f": "[[bars 0.1 0.2 0.3 0.4 | 1 2 3 4 | vals | xl x | yl P(X = x)]]",
       "c": ""
      },
      {
       "k": "The larger values are more likely, so the mean should be above the middle, $2.5$."
      }
     ],
     "ans": "$k = 0.1$, $E(X) = 3$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Explain why $X$ is discrete.",
     "sol": [
      {
       "p": "Look at which values $X$ can take."
      },
      {
       "w": "$X$ takes only the separate values $1, 2, 3, 4$",
       "r": "It cannot take a value between them.",
       "m": "R1",
       "rules": [
        [
         "Discrete or continuous",
         "separate values only: discrete; every value in an interval: continuous",
         "separate values"
        ]
       ],
       "y": "Ask whether a value halfway between two inputs would make sense."
      }
     ],
     "ans": "It takes only separate values"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a3-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Guessing",
   "stem": "A quiz has $8$ questions, each with $5$ choices and one correct answer. A student guesses every answer.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability of exactly $2$ correct answers.",
     "sol": [
      {
       "p": "The number of trials is fixed and each guess has the same chance. That is a binomial situation."
      },
      {
       "f": "[[bars 0.1678 0.3355 0.2936 0.1468 0.0459 0.0092 0.0011 0.0001 | 0 1 2 3 4 5 6 7 | xl number of correct answers | yl probability | hl 3]]",
       "c": "The darker bar is the probability that is wanted."
      },
      {
       "w": "$\\dbinom82(0.2)^2(0.8)^6$",
       "r": "Two successes and six failures, in any order.",
       "m": "M1",
       "rules": [
        [
         "Binomial probability",
         "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
         "$n = 8$, $p = 0.2$, $k = 2$"
        ]
       ],
       "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
      },
      {
       "w": "$= 0.294$",
       "r": "Use the binomial PD command, or multiply.",
       "m": "A1"
      },
      {
       "k": "The expected number is $8 \\times 0.2 = 1.6$, so $2$ should be one of the more likely results."
      }
     ],
     "ans": "$0.294$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that the **first** correct answer is on question $3$.",
     "sol": [
      {
       "p": "The order is fixed here: wrong, wrong, correct. So there is only one path, and nothing to choose."
      },
      {
       "f": "[[geo auto 310 60 | poly 0,0 4,0 4,1.2 0,1.2 | name 2,0.6 wrong 0.8 | poly 4,0 8,0 8,1.2 4,1.2 | name 6,0.6 wrong 0.8 | part 8,0 12,0 12,1.2 8,1.2 | name 10,0.6 right 0.2]]",
       "c": "Only one order works."
      },
      {
       "w": "$0.8 \\times 0.8 \\times 0.2$",
       "r": "Multiply along the path. What happens later does not matter.",
       "m": "M1",
       "rules": [
        [
         "Independent events",
         "$P(A \\cap B) = P(A) \\times P(B)$",
         "wrong $0.8$, correct $0.2$"
        ]
       ],
       "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
      },
      {
       "w": "$= 0.128$",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "Question $1$ would give $0.2$ and question $2$ would give $0.16$. Each is $0.8$ times the one before."
      }
     ],
     "ans": "$0.128$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "An archer",
   "stem": "An archer hits the target with probability $0.85$. The shots are independent.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many shots are needed so that the expected number of hits is $34$?",
     "sol": [
      {
       "p": "The mean of a binomial variable is a product. Two of the three numbers are known."
      },
      {
       "w": "$n \\times 0.85 = 34$",
       "r": "Let $n$ be the number of shots.",
       "m": "M1",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$p = 0.85$, mean $34$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "w": "$n = 40$",
       "r": "Divide $34$ by $0.85$.",
       "m": "A1"
      },
      {
       "k": "Out of $40$ shots, $15\\%$ miss, which is $6$, and $40 - 6 = 34$."
      }
     ],
     "ans": "$40$ shots"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The archer takes $20$ shots. Find the probability of at least $18$ hits.",
     "sol": [
      {
       "p": "\"At least $18$\" is $18$, $19$ or $20$. The calculator adds from the bottom, so use the opposite."
      },
      {
       "f": "[[bars 0.0011 0.0046 0.0160 0.0454 0.1028 0.1821 0.2428 0.2293 0.1368 0.0388 | 11 12 13 14 15 16 17 18 19 20 | xl number of hits | yl probability | hl 8,9,10]]",
       "c": "The darker bars show at least $18$ hits."
      },
      {
       "w": "$P(X \\ge 18) = 1 - P(X \\le 17)$",
       "r": "Let $X$ be the number of hits, $X \\sim B(20, 0.85)$.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the opposite of at least $18$ is at most $17$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$= 1 - 0.595 = 0.405$",
       "r": "Use the binomial CD command with $n = 20$ and $p = 0.85$.",
       "m": "A1",
       "rules": [
        [
         "Binomial probability",
         "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
         "$n = 20$, $p = 0.85$"
        ]
       ],
       "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
      },
      {
       "k": "Adding the three cases: $0.229 + 0.137 + 0.0388 = 0.405$."
      }
     ],
     "ans": "$0.405$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Bags of rice",
   "stem": "The mass of a bag of rice is normal with mean $5.02$ kg and standard deviation $0.03$ kg.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that a bag has a mass of less than $5$ kg.",
     "sol": [
      {
       "p": "Sketch the curve and shade the part you want. The value $5$ is a little below the mean."
      },
      {
       "w": "[[normal 5.02 0.03 | -oo 5 | xl mass (kg)]]",
       "r": "Shade the area to the left of $5$.",
       "m": "M1",
       "rules": [
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         "mean $5.02$, standard deviation $0.03$"
        ]
       ],
       "y": "The whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "w": "$P(X < 5) = 0.252$",
       "r": "Use the normal CD command, with $X$ for the mass.",
       "m": "A1"
      },
      {
       "k": "The $z$-score is $\\tfrac{5 - 5.02}{0.03} = -0.67$. The area is below $0.5$ and above $0.16$, so $0.252$ fits."
      }
     ],
     "ans": "$0.252$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A shop accepts bags between $4.98$ kg and $5.08$ kg. About how many of $400$ bags does it accept?",
     "sol": [
      {
       "p": "Find the area between the two limits. Then treat it as the fraction of the bags."
      },
      {
       "w": "$P(4.98 < X < 5.08) = 0.886$",
       "r": "Use the normal CD command with both limits.",
       "m": "M1",
       "rules": [
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         "from $4.98$ to $5.08$"
        ]
       ],
       "y": "The whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "w": "$400 \\times 0.8860\\ldots \\approx 354$ bags",
       "r": "Multiply the unrounded area by the number of bags.",
       "m": "A1",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$n = 400$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "k": "About $9\\%$ are too light and $2\\%$ are too heavy. That is $45$ or $46$ bags, which leaves about $354$."
      }
     ],
     "ans": "About $354$ bags"
    }
   ],
   "marks": 4,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Find the spread",
   "stem": "The scores on a test are normal with mean $54$. $8\\%$ of the scores are greater than $75$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the standard deviation.",
     "sol": [
      {
       "p": "The spread is unknown, so the calculator needs a standard score. Get it from the area on the left."
      },
      {
       "w": "$P(X < 75) = 0.92$",
       "r": "Take $8\\%$ from $100\\%$ to find the left area, with $X$ for the score.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "$1 - 0.08$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$z = 1.405\\ldots$",
       "r": "Use the inverse normal command with mean $0$ and standard deviation $1$.",
       "m": "A1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$z = \\dfrac{75 - 54}{\\sigma}$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "$\\sigma = \\dfrac{75 - 54}{1.405\\ldots} = 14.9$",
       "r": "Solve for the standard deviation $\\sigma$.",
       "m": "A1"
      },
      {
       "k": "The value $75$ is $21$ above the mean, and $1.4$ steps of $15$ make $21$."
      }
     ],
     "ans": "$14.9$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Students in the lowest $20\\%$ get extra lessons. Find the score below which a student gets them.",
     "sol": [
      {
       "p": "Now the area is on the left already. Use the unrounded standard deviation from the first part."
      },
      {
       "f": "[[normal 54 14.95 | -oo 41.42 | in 20% | lab k | xl score]]",
       "c": ""
      },
      {
       "w": "$P(X < k) = 0.2$",
       "r": "Let $k$ be the score.",
       "m": "M1",
       "rules": [
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         "left area $0.2$"
        ]
       ],
       "y": "The whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "w": "$k = 41.4$",
       "r": "Use the inverse normal command with $\\mu = 54$ and $\\sigma = 14.94\\ldots$.",
       "m": "A1"
      },
      {
       "k": "$k$ is $0.84$ standard deviations below the mean: $54 - 0.84 \\times 14.95 = 41.4$."
      }
     ],
     "ans": "$41.4$"
    }
   ],
   "marks": 5,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-f13",
   "type": "frq",
   "level": "Multistage",
   "title": "Online or in the store",
   "stem": "A company asks $120$ customers how they shop. $70$ customers are under $30$, and $60$ customers shop online. Of the customers aged $30$ or more, $18$ shop online.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find how many customers are in each of the four groups: under $30$ and online, under $30$ and in the store, $30$ or more and online, $30$ or more and in the store.",
     "sol": [
      {
       "p": "Put the numbers in a two-way table. Every row and column must add up, so the gaps can be filled one at a time."
      },
      {
       "w": "Under $30$ and online: $60 - 18 = 42$",
       "r": "Use the online total.",
       "m": "M1",
       "rules": [
        [
         "Two-way table totals",
         "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
         "online total $60$"
        ]
       ],
       "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
      },
      {
       "w": "Under $30$ and in the store: $70 - 42 = 28$",
       "r": "Use the total for customers under $30$.",
       "m": "A1"
      },
      {
       "w": "$30$ or more: $120 - 70 = 50$, so $50 - 18 = 32$ shop in the store",
       "r": "Use the total of all customers, then the row total.",
       "m": "A1"
      },
      {
       "k": "The four groups add to $42 + 28 + 18 + 32 = 120$."
      }
     ],
     "ans": "$42$, $28$, $18$, $32$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A customer is chosen at random from those under $30$. Find the probability that they shop online.",
     "sol": [
      {
       "p": "The group is already smaller: only the customers under $30$ count."
      },
      {
       "w": "$\\dfrac{42}{70}$",
       "r": "Of the $60$ online customers, $60 - 18 = 42$ are under $30$. Put them over $70$.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         "given: under $30$"
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "w": "$= 0.6$",
       "r": "Cancel the common factor $14$.",
       "m": "A1"
      },
      {
       "k": "The rest of the group, $28$ out of $70$, is $0.4$, and $0.6 + 0.4 = 1$."
      }
     ],
     "ans": "$0.6$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Are \"under $30$\" and \"shops online\" independent? Explain.",
     "sol": [
      {
       "p": "Compare the chance of shopping online in the whole group with the chance among those under $30$."
      },
      {
       "w": "$P(\\text{online}) = \\dfrac{60}{120} = 0.5$ and $P(\\text{online} \\mid \\text{under } 30) = \\dfrac{42}{70} = 0.6$",
       "r": "Find both probabilities.",
       "m": "M1",
       "rules": [
        [
         "Test for independence",
         "$P(A \\mid B) = P(A)$",
         "$0.6$ against $0.5$"
        ]
       ],
       "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
      },
      {
       "w": "They are different, so the events are not independent",
       "r": "Being under $30$ makes shopping online more likely.",
       "m": "R1"
      },
      {
       "k": "With products: $\\tfrac{70}{120} \\times \\tfrac{60}{120} = 0.292$, but $P(\\text{both}) = \\tfrac{42}{120} = 0.35$."
      }
     ],
     "ans": "No"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Two different customers under $30$ are chosen at random. Find the probability that one shops online and the other shops in the store.",
     "sol": [
      {
       "p": "There are $42$ online and $28$ in the store. The two can be chosen in either order, so there are two paths."
      },
      {
       "f": "[[tree web 42/70 > web 41/69, shop 28/69 | shop 28/70 > web 42/69, shop 27/69]]",
       "c": "Web means online, and shop means in the store. Two paths give one of each."
      },
      {
       "w": "$\\dfrac{42}{70} \\times \\dfrac{28}{69}$",
       "r": "Follow one path: online, then store. The second bottom is smaller by $1$.",
       "m": "M1",
       "rules": [
        [
         "Tree diagram paths",
         "multiply along a path, then add the paths that count",
         "without replacement"
        ]
       ],
       "y": "Along one path every step happens. Two different paths can never happen together."
      },
      {
       "w": "$2 \\times \\dfrac{42}{70} \\times \\dfrac{28}{69}$",
       "r": "Double it for the other order.",
       "m": "M1"
      },
      {
       "w": "$= 0.487$",
       "r": "Work out $\\tfrac{2352}{4830}$.",
       "m": "A1"
      },
      {
       "k": "With combinations: $\\dfrac{42 \\times 28}{\\binom{70}{2}} = \\dfrac{1176}{2415} = 0.487$."
      }
     ],
     "ans": "$0.487$"
    }
   ],
   "marks": 10,
   "pages": [
    4,
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-f14",
   "type": "frq",
   "level": "Multistage",
   "title": "A bookshelf",
   "stem": "A student has $5$ different novels and $4$ different poetry books.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "In how many ways can all $9$ books stand on a shelf with the novels on the left and the poetry on the right?",
     "sol": [
      {
       "p": "There are two separate jobs: order the novels, then order the poetry books."
      },
      {
       "f": "[[geo auto 320 60 | poly 0,0 1,0 1,1.3 0,1.3 | poly 1.1,0 2.1,0 2.1,1.3 1.1,1.3 | poly 2.2,0 3.2,0 3.2,1.3 2.2,1.3 | poly 3.3,0 4.3,0 4.3,1.3 3.3,1.3 | poly 4.4,0 5.4,0 5.4,1.3 4.4,1.3 | part 5.8,0 6.8,0 6.8,1.3 5.8,1.3 | part 6.9,0 7.9,0 7.9,1.3 6.9,1.3 | part 8,0 9,0 9,1.3 8,1.3 | part 9.1,0 10.1,0 10.1,1.3 9.1,1.3 | name 0.5,0.65 N | name 1.6,0.65 N | name 2.7,0.65 N | name 3.8,0.65 N | name 4.9,0.65 N | name 6.3,0.65 P | name 7.4,0.65 P | name 8.5,0.65 P | name 9.6,0.65 P]]",
       "c": "Novels (N) are arranged on the left and poetry (P) on the right."
      },
      {
       "w": "$5! \\times 4!$",
       "r": "Order each group on its own side, then multiply.",
       "m": "M1",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         "$5! = 120$ and $4! = 24$"
        ],
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "two jobs"
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$.\nEach of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "$= 2880$",
       "r": "Multiply the two results.",
       "m": "A1"
      },
      {
       "k": "It is far less than $9! = 362\\,880$, because the two sides are fixed."
      }
     ],
     "ans": "$2880$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The student packs two novels and one poetry book for a trip. How many choices are there?",
     "sol": [
      {
       "p": "Packed books have no order. Choose from each kind, then multiply."
      },
      {
       "w": "$\\dbinom52 \\times \\dbinom41$",
       "r": "Choose two from five, and one from four.",
       "m": "M1",
       "rules": [
        [
         "Combinations",
         "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$n = 5$, $r = 2$ and $n = 4$, $r = 1$"
        ]
       ],
       "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
      },
      {
       "w": "$= 10 \\times 4 = 40$",
       "r": "Each pair of novels goes with each poetry book.",
       "m": "A1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$10$ choices, then $4$ choices"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "The pairs of novels number $4 + 3 + 2 + 1 = 10$."
      }
     ],
     "ans": "$40$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "How many ways are there to pack $3$ of the $9$ books with at least one poetry book?",
     "sol": [
      {
       "p": "\"At least one\" covers three cases. Counting the opposite needs only one."
      },
      {
       "w": "$\\dbinom93 = 84$",
       "r": "Count all the choices of $3$ books.",
       "m": "M1",
       "rules": [
        [
         "Combinations",
         "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$n = 9$, $r = 3$"
        ]
       ],
       "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
      },
      {
       "w": "$\\dbinom53 = 10$",
       "r": "Count the choices with only novels.",
       "m": "M1",
       "rules": [
        [
         "Counting the opposite",
         "wanted $=$ all $-$ unwanted",
         "no poetry book"
        ]
       ],
       "y": "Every result is either wanted or not wanted, never both."
      },
      {
       "w": "$84 - 10 = 74$",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "Case by case: $\\tbinom41\\tbinom52 + \\tbinom42\\tbinom51 + \\tbinom43 = 40 + 30 + 4 = 74$."
      }
     ],
     "ans": "$74$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "In how many ways can all $9$ books stand on a shelf with the $4$ poetry books next to each other?",
     "sol": [
      {
       "p": "Tie the poetry books together into one block. The block can be anywhere among the novels."
      },
      {
       "f": "[[geo auto 320 60 | poly 0,0 1,0 1,1.3 0,1.3 | name 0.5,0.65 N | poly 1.1,0 2.1,0 2.1,1.3 1.1,1.3 | name 1.6,0.65 N | poly 6.9,0 7.9,0 7.9,1.3 6.9,1.3 | name 7.4,0.65 N | poly 8,0 9,0 9,1.3 8,1.3 | name 8.5,0.65 N | poly 9.1,0 10.1,0 10.1,1.3 9.1,1.3 | name 9.6,0.65 N | part 2.3,-0.15 6.7,-0.15 6.7,1.45 2.3,1.45 | name 2.85,0.65 P | name 3.95,0.65 P | name 5.05,0.65 P | name 6.15,0.65 P]]",
       "c": "One example. The four poetry books move as one block."
      },
      {
       "w": "$6!$ ways to order the block and the $5$ novels",
       "r": "Count the block as one object, so there are $6$ objects.",
       "m": "M1",
       "rules": [
        [
         "Factorial",
         "$n! = n \\times (n - 1) \\times \\cdots \\times 1$",
         "$6! = 720$"
        ]
       ],
       "y": "There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $1$."
      },
      {
       "w": "$4!$ ways to order the books inside the block",
       "r": "The poetry books can change places in the block.",
       "m": "M1"
      },
      {
       "w": "$720 \\times 24 = 17\\,280$",
       "r": "Multiply the two numbers.",
       "m": "A1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "outside, then inside the block"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "The block has $6$ possible places, and each has $5! \\times 4! = 2880$ orders: $6 \\times 2880 = 17\\,280$."
      }
     ],
     "ans": "$17\\,280$"
    }
   ],
   "marks": 10,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "Serving in tennis",
   "stem": "A player's first serve is in with probability $0.6$. When it is in, the player wins the point with probability $0.75$. When it is not in, the player wins the point with probability $0.5$.\n\n[[tree in 0.6 > win 0.75, lose 0.25 | out 0.4 > win 0.5, lose 0.5]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that the player wins the point.",
     "sol": [
      {
       "p": "Two paths of the tree end in a win. Multiply along each one, then add."
      },
      {
       "w": "$0.6 \\times 0.75 + 0.4 \\times 0.5$",
       "r": "Use the paths in-win and out-win.",
       "m": "M1",
       "rules": [
        [
         "Tree diagram paths",
         "multiply along a path, then add the paths that count",
         "two paths that end in a win"
        ]
       ],
       "y": "Along one path every step happens. Two different paths can never happen together."
      },
      {
       "w": "$= 0.45 + 0.2 = 0.65$",
       "r": "Add the two products.",
       "m": "A1"
      },
      {
       "k": "The answer must be between $0.5$ and $0.75$, and closer to $0.75$, because the first serve is usually in."
      }
     ],
     "ans": "$0.65$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The player wins the point. Find the probability that the first serve was in.",
     "sol": [
      {
       "p": "The result is known, and you want the cause. Put one winning path over all the winning paths."
      },
      {
       "f": "[[geo auto 320 60 | part 0,0 8.3,0 8.3,1.2 0,1.2 | name 4.15,0.6 in: 0.45 | poly 8.3,0 12,0 12,1.2 8.3,1.2 | name 10.15,0.6 out: 0.20]]",
       "c": "This bar is every point that is won, $0.65$ in total."
      },
      {
       "w": "$\\dfrac{0.6 \\times 0.75}{0.6 \\times 0.75 + 0.4 \\times 0.5}$",
       "r": "The top is the path in-win.",
       "m": "M1",
       "rules": [
        [
         "Bayes' formula",
         "$P(C \\mid R) = \\dfrac{P(C)\\,P(R \\mid C)}{P(R)}$",
         "cause: in, result: win"
        ]
       ],
       "y": "$P(C \\cap R)$ can be built from either end, so divide by the chance of what you already know."
      },
      {
       "w": "$= \\dfrac{0.45}{0.65} = 0.692$",
       "r": "Divide the unrounded numbers.",
       "m": "A1"
      },
      {
       "k": "It is greater than $0.6$. A win makes it more likely that the serve was in."
      }
     ],
     "ans": "$\\dfrac{9}{13} \\; (0.692)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The player wins each serving point with probability $0.65$, independently. Find the probability of winning exactly $6$ of the next $8$.",
     "sol": [
      {
       "p": "There is a fixed number of points and one probability for each. The order of the wins does not matter."
      },
      {
       "f": "[[bars 0.0002 0.0033 0.0217 0.0808 0.1875 0.2786 0.2587 0.1373 0.0319 | 0 1 2 3 4 5 6 7 8 | xl points won | yl probability | hl 7]]",
       "c": "The darker bar is the probability that is wanted."
      },
      {
       "w": "$\\dbinom86(0.65)^6(0.35)^2$",
       "r": "Six wins and two losses.",
       "m": "M1",
       "rules": [
        [
         "Binomial probability",
         "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
         "$n = 8$, $p = 0.65$, $k = 6$"
        ]
       ],
       "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
      },
      {
       "w": "$= 0.259$",
       "r": "Use the binomial PD command.",
       "m": "A1"
      },
      {
       "k": "The mean is $8 \\times 0.65 = 5.2$, so $6$ wins is a likely result."
      }
     ],
     "ans": "$0.259$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "The player wins each serving point with probability $0.65$, independently. Find the least number of points for which the probability of losing **at least one** is greater than $0.95$.",
     "sol": [
      {
       "p": "\"At least one loss\" is the opposite of \"wins them all\". Write that with a power, then try whole numbers."
      },
      {
       "w": "$1 - 0.65^n > 0.95$, so $0.65^n < 0.05$",
       "r": "Let $n$ be the number of points.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the opposite is to win all $n$ points"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$0.65^6 = 0.0754$ and $0.65^7 = 0.0490$",
       "r": "Test whole numbers on each side of $0.05$.",
       "m": "M1"
      },
      {
       "w": "$n = 7$",
       "r": "This is the first value for which the power is below $0.05$.",
       "m": "A1"
      },
      {
       "k": "With $7$ points the probability is $1 - 0.049 = 0.951$. With $6$ it is only $0.925$."
      }
     ],
     "ans": "$7$ points"
    }
   ],
   "marks": 9,
   "pages": [
    7,
    9,
    10
   ],
   "calc": true
  },
  {
   "id": "a3-b-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "Waiting at a clinic",
   "stem": "The time that a patient waits at a clinic is normal with mean $18$ minutes and standard deviation $6$ minutes. A wait of more than $25$ minutes is \"long\".",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Is the number of long waits in one day discrete or continuous?",
     "sol": [
      {
       "p": "Read carefully: the question is about a number of waits, not about a time."
      },
      {
       "w": "Discrete",
       "r": "It is counted: $0, 1, 2$ and so on.",
       "m": "A1",
       "rules": [
        [
         "Discrete or continuous",
         "separate values only: discrete; every value in an interval: continuous",
         "counted, not measured"
        ]
       ],
       "y": "Ask whether a value halfway between two inputs would make sense."
      }
     ],
     "ans": "Discrete"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a wait is long.",
     "sol": [
      {
       "p": "Shade the right tail of the curve, starting at $25$ minutes."
      },
      {
       "w": "[[normal 18 6 | 25 oo | xl waiting time (min)]]",
       "r": "Mark the mean and the limit, and shade to the right.",
       "m": "M1",
       "rules": [
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         "mean $18$, standard deviation $6$"
        ]
       ],
       "y": "The whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "w": "$0.122$",
       "r": "Use the normal CD command from $25$ to a very large number, $(0.1216\\ldots)$.",
       "m": "A1"
      },
      {
       "k": "One standard deviation above the mean is $24$ minutes, and about $16\\%$ wait longer than that. So $12\\%$ for $25$ minutes fits."
      }
     ],
     "ans": "$0.122$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The clinic says that $90\\%$ of patients wait less than $w$ minutes. Find $w$.",
     "sol": [
      {
       "p": "The area is known and the time is not. The area is already on the left."
      },
      {
       "f": "[[normal 18 6 | -oo 25.69 | in 90% | lab w | xl waiting time (min)]]",
       "c": ""
      },
      {
       "w": "$P(T < w) = 0.9$",
       "r": "Write the statement with $T$ for the waiting time.",
       "m": "M1",
       "rules": [
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         "left area $0.9$"
        ]
       ],
       "y": "The whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "w": "$w = 25.7$ minutes",
       "r": "Use the inverse normal command with mean $18$ and standard deviation $6$.",
       "m": "A1"
      },
      {
       "k": "$w$ is about $1.28$ standard deviations above the mean: $18 + 1.28 \\times 6 = 25.7$."
      }
     ],
     "ans": "$w = 25.7$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "One day the clinic has $30$ patients, and their waits are independent. Find the probability that at most $2$ of the waits are long.",
     "sol": [
      {
       "p": "Each patient has a long wait or not, with the same probability. So count the long waits with a binomial model."
      },
      {
       "w": "$P(\\text{wait} > 25) = 0.1216\\ldots$",
       "r": "Find the probability for one patient. Keep the unrounded value.",
       "m": "M1",
       "rules": [
        [
         "Area under a density curve",
         "$P(a < X < b)$ is the area between $a$ and $b$",
         "mean $18$, standard deviation $6$"
        ]
       ],
       "y": "The whole area is $1$, so each slice of area is a share of all the results."
      },
      {
       "w": "You need $P(Y \\le 2)$",
       "r": "Let $Y$ be the number of long waits. It is binomial with $30$ trials.",
       "m": "M1",
       "rules": [
        [
         "Binomial probability",
         "$P(X = r) = \\dbinom{n}{r}p^r(1 - p)^{n - r}$",
         "$n = 30$, $p = 0.1216\\ldots$"
        ]
       ],
       "y": "$p^r(1 - p)^{n - r}$ is the chance of one order, and $\\dbinom{n}{r}$ counts the orders."
      },
      {
       "w": "$= 0.276$",
       "r": "Use the binomial CD command.",
       "m": "A1"
      },
      {
       "k": "The mean is $30 \\times 0.1217 = 3.65$ long waits, so $2$ or fewer should happen less than half of the time."
      }
     ],
     "ans": "$0.276$"
    }
   ],
   "marks": 8,
   "pages": [
    8,
    10,
    11,
    12
   ],
   "calc": true
  }
 ]
};
