window.UNITS=window.UNITS||{};
window.UNITS.p2={
 "id": "p2",
 "no": 2,
 "title": "Exponential and Logarithmic Functions",
 "pages": [
  {
   "n": 1,
   "title": "Arithmetic and geometric sequences",
   "skills": "2.1",
   "topic": "Sequences",
   "uses": [],
   "goal": "Decide whether a sequence is arithmetic, geometric or neither, and find any term from a known term.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p2-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which sequence is geometric?",
     "opts": [
      {
       "t": "$3, 6, 9, 12, \\ldots$",
       "fb": "It adds $3$ each time.",
       "ok": false,
       "y": "Took a constant difference for a constant ratio."
      },
      {
       "t": "$1, 4, 9, 16, \\ldots$",
       "fb": "Neither the differences nor the ratios are constant.",
       "ok": false,
       "y": "Saw a pattern of squares and called it geometric."
      },
      {
       "t": "$3, 6, 12, 24, \\ldots$",
       "fb": "Each term is twice the one before.",
       "ok": true
      },
      {
       "t": "$2, 4, 7, 11, \\ldots$",
       "fb": "The differences grow.",
       "ok": false,
       "y": "Chose a sequence that only gets larger quickly."
      }
     ],
     "sol": [
      {
       "p": "Divide each term by the one before and see whether the result stays the same."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 3 | seg 3,-0.15 3,0.15 | name 3,-0.65 6 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 9 | seg 6,-0.15 6,0.15 | name 6,-0.65 12 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 15 | seg 9,-0.15 9,0.15 | name 9,-0.65 18 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 21 | seg 12,-0.15 12,0.15 | name 12,-0.65 24 | arr 1.5,0.75 3,0.75 | name 2.25,1.25 × 2 | arr 3,1.9 6,1.9 | name 4.5,2.4 × 2 | dash 3,0.75 3,1.9 | arr 6,3.05 12,3.05 | name 9,3.55 × 2 | dash 6,1.9 6,3.05 | dot 1.5,0 | dot 3,0 | dot 6,0 | dot 12,0]]",
       "c": "Each jump multiplies by $2$, so the jumps get longer."
      },
      {
       "w": "$\\dfrac{6}{3} = \\dfrac{12}{6} = \\dfrac{24}{12} = 2$",
       "r": "Compare neighboring ratios.",
       "rules": [
        [
         "Geometric sequence",
         "$a_n = a_1 r^{n-1}$, where $r$ is the common ratio",
         ""
        ]
       ],
       "y": "Reaching term $n$ from term $1$ takes $n - 1$ multiplications by $r$."
      },
      {
       "k": "The next term would be $48$, again double."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "An arithmetic sequence has $a_4 = 11$ and $a_{10} = 35$. What is the common difference?",
     "opts": [
      {
       "t": "$4$",
       "fb": "Six steps add $24$.",
       "ok": true
      },
      {
       "t": "$3.5$",
       "fb": "That is $\\dfrac{35}{10}$.",
       "ok": false,
       "y": "Divided a term by its position."
      },
      {
       "t": "$24$",
       "fb": "That is the total change.",
       "ok": false,
       "y": "Did not divide by the number of steps."
      },
      {
       "t": "$\\dfrac{24}{7}$",
       "fb": "There are six steps from term $4$ to term $10$, not seven.",
       "ok": false,
       "y": "Counted terms instead of steps."
      }
     ],
     "sol": [
      {
       "p": "The change between two terms is the number of steps times the difference."
      },
      {
       "f": "[[plot -1 12 -4 42 | dots 4,11 5,15 6,19 7,23 8,27 9,31 10,35 | pt 4,11 nw (4, 11) | pt 10,35 nw (10, 35) | guide 4,11 10,11 | guide 10,11 10,35 | tag 7,11 s 6 steps | tag 10,23 e 6d | step 1 6]]",
       "c": "Let $d$ be the common difference. From term $4$ to term $10$ there are $6$ steps."
      },
      {
       "w": "$11 + 6d = 35$, so $d = 4$",
       "r": "Count the steps from term $4$ to term $10$.",
       "rules": [
        [
         "Term from a known term",
         "arithmetic: $a_n = a_k + d(n - k)$. Geometric: $g_n = g_k\\, r^{n-k}$",
         "arithmetic with $k = 4$ and $n = 10$"
        ]
       ],
       "y": "From term $k$ to term $n$ there are $n - k$ equal steps, each adding $d$ or multiplying by $r$."
      },
      {
       "k": "Going forward, $11, 15, 19, 23, 27, 31, 35$ lands on the tenth term."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p1-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A geometric sequence has $g_3 = 12$ and common ratio $\\dfrac12$. Which expression gives $g_8$?",
     "opts": [
      {
       "t": "$12 - 5\\left(\\dfrac12\\right)$",
       "fb": "That subtracts instead of multiplying.",
       "ok": false,
       "y": "Used the arithmetic pattern."
      },
      {
       "t": "$12\\left(\\dfrac12\\right)^{7}$",
       "fb": "That counts from the first term.",
       "ok": false,
       "y": "Treated $12$ as the first term."
      },
      {
       "t": "$12\\left(\\dfrac12\\right)^{8}$",
       "fb": "That counts from a term numbered $0$.",
       "ok": false,
       "y": "Used the position of the wanted term as the number of steps."
      },
      {
       "t": "$12\\left(\\dfrac12\\right)^{5}$",
       "fb": "There are five steps from term $3$ to term $8$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Start from the term that is given and count the multiplications needed."
      },
      {
       "w": "$g_8 = 12\\left(\\dfrac12\\right)^{8 - 3}$",
       "r": "Count the steps from $g_3$.",
       "rules": [
        [
         "Term from a known term",
         "arithmetic: $a_n = a_k + d(n - k)$. Geometric: $g_n = g_k\\, r^{n-k}$",
         "geometric with $k = 3$ and $n = 8$"
        ]
       ],
       "y": "From term $k$ to term $n$ there are $n - k$ equal steps, each adding $d$ or multiplying by $r$."
      },
      {
       "k": "Halving $12$ five times gives $6, 3, 1.5, 0.75, 0.375$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The $n$th term of a sequence is $b_n = 7 - 3n$. Which statement is true?",
     "opts": [
      {
       "t": "It is geometric with common ratio $-3$.",
       "fb": "Nothing is multiplied.",
       "ok": false,
       "y": "Read the coefficient of $n$ as a ratio."
      },
      {
       "t": "It is neither.",
       "fb": "The differences are constant.",
       "ok": false,
       "y": "Looked at the ratios only."
      },
      {
       "t": "It is arithmetic with common difference $7$.",
       "fb": "The $7$ is not the step.",
       "ok": false,
       "y": "Took the constant for the difference."
      },
      {
       "t": "It is arithmetic with common difference $-3$.",
       "fb": "Each step in $n$ subtracts $3$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find the change in the term when $n$ grows by $1$."
      },
      {
       "f": "[[plot -1 7 -14 8 | dots 1,4 2,1 3,-2 4,-5 5,-8 | tag 3.6,1.5 e n = term number | xl n | yl bₙ | step 1 2]]",
       "c": "Each point is $3$ lower than the one before."
      },
      {
       "w": "$b_{n+1} - b_n = -3$",
       "r": "Subtract neighboring terms.",
       "rules": [
        [
         "Arithmetic sequence",
         "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
         ""
        ]
       ],
       "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
      },
      {
       "k": "The first terms are $4, 1, -2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p1-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The points $(n, a_n)$ of a sequence lie on a curve of the form $y = 5(2)^x$. Which describes the sequence?",
     "opts": [
      {
       "t": "Arithmetic with common difference $5$",
       "fb": "The difference between terms keeps growing.",
       "ok": false,
       "y": "Used the coefficient as a step."
      },
      {
       "t": "Arithmetic with common difference $2$",
       "fb": "The points do not lie on a line.",
       "ok": false,
       "y": "Took the base for a difference."
      },
      {
       "t": "Geometric with common ratio $2$",
       "fb": "Each step in $n$ doubles the value.",
       "ok": true
      },
      {
       "t": "Geometric with common ratio $5$",
       "fb": "$5$ is the starting value.",
       "ok": false,
       "y": "Swapped the starting value and the ratio."
      }
     ],
     "sol": [
      {
       "p": "A sequence is a function on whole numbers, so compare it with the exponential curve."
      },
      {
       "f": "[[plot -1 5 -10 90 | dots 1,10 2,20 3,40 4,80 | fn 5*2^x | xl n | yl aₙ | step 1 10]]",
       "c": "Each point is twice as high as the one before."
      },
      {
       "w": "$\\dfrac{a_{n+1}}{a_n} = \\dfrac{5 \\cdot 2^{n+1}}{5 \\cdot 2^n} = 2$",
       "r": "Form the ratio of neighboring terms.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         ""
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "k": "The values $10, 20, 40$ double at each step."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two sequences",
     "stem": "A sequence starts $5, 9, 13, 17, \\ldots$ and another starts $64, 48, 36, 27, \\ldots$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For each sequence, state whether it is arithmetic or geometric, with its common difference or common ratio.",
       "sol": [
        {
         "p": "Try subtracting neighbors first, and if that fails, divide them."
        },
        {
         "w": "First: differences $4, 4, 4$, so it is arithmetic with $d = 4$.",
         "r": "Subtract neighboring terms.",
         "m": "A1",
         "rules": [
          [
           "Arithmetic sequence",
           "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
           ""
          ]
         ],
         "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
        },
        {
         "f": "[[plot -1 6 -6 70 | dots 1,5 2,9 3,13 4,17 | open 1,64 2,48 3,36 4,27 | tag 3,13 se + d | tag 3,36 ne × r | xl term number | yl term | step 1 10]]",
         "c": "Let $d$ be the common difference and let $r$ be the common ratio. Solid points: the first sequence lies on a line. Open points: the second one curves."
        },
        {
         "w": "Second: ratios $\\dfrac{48}{64} = \\dfrac{36}{48} = \\dfrac34$, so it is geometric with $r = \\dfrac34$.",
         "r": "Divide neighboring terms.",
         "m": "A1",
         "rules": [
          [
           "Geometric sequence",
           "$a_n = a_1 r^{n-1}$, where $r$ is the common ratio",
           ""
          ]
         ],
         "y": "Reaching term $n$ from term $1$ takes $n - 1$ multiplications by $r$."
        },
        {
         "k": "The third ratio $\\dfrac{27}{36}$ is also $\\dfrac34$."
        }
       ],
       "ans": "Arithmetic, $d = 4$; geometric, $r = \\dfrac34$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the next term of each sequence.",
       "sol": [
        {
         "p": "Apply the step once more to the last term shown."
        },
        {
         "w": "$17 + 4 = 21$",
         "r": "Add the difference.",
         "m": "A1"
        },
        {
         "w": "$27 \\cdot \\dfrac34 = \\dfrac{81}{4}$",
         "r": "Multiply by the ratio.",
         "m": "A1"
        },
        {
         "k": "$20.25$ is smaller than $27$, as a ratio below $1$ requires."
        }
       ],
       "ans": "$21$ and $\\dfrac{81}{4}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From a middle term",
     "stem": "An arithmetic sequence has $a_5 = 23$ and $a_{12} = 2$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the common difference.",
       "sol": [
        {
         "p": "Both terms are given, so compare the change in value with the number of steps."
        },
        {
         "f": "[[plot -1 14 -5 40 | dots 5,23 6,20 7,17 8,14 9,11 10,8 11,5 12,2 | pt 5,23 ne (5, 23) | pt 12,2 ne (12, 2) | guide 5,2 5,23 | guide 5,2 12,2 | tag 9.5,2 n 7 steps | tag 5,12 w 7d | step 1 5]]",
         "c": "Let $d$ be the common difference. From term $5$ to term $12$ there are $7$ steps."
        },
        {
         "w": "$2 = 23 + 7d$",
         "r": "Seven steps lead from term $5$ to term $12$.",
         "m": "M1",
         "rules": [
          [
           "Term from a known term",
           "arithmetic: $a_n = a_k + d(n - k)$. Geometric: $g_n = g_k\\, r^{n-k}$",
           "arithmetic with $k = 5$ and $n = 12$"
          ]
         ],
         "y": "From term $k$ to term $n$ there are $n - k$ equal steps, each adding $d$ or multiplying by $r$."
        },
        {
         "w": "$d = -3$",
         "r": "Solve the linear equation for the difference.",
         "m": "A1"
        },
        {
         "k": "Seven drops of $3$ make $21$, which takes $23$ down to $2$."
        }
       ],
       "ans": "$d = -3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the first term and an expression for $a_n$.",
       "sol": [
        {
         "p": "Step back from the known term to term $1$, then write the rule from there."
        },
        {
         "w": "$a_1 = 23 - 4(-3) = 35$",
         "r": "Go back four steps.",
         "m": "A1"
        },
        {
         "w": "$a_n = 35 - 3(n - 1) = 38 - 3n$",
         "r": "Put the first term and difference into the rule.",
         "m": "A1",
         "rules": [
          [
           "Arithmetic sequence",
           "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
           ""
          ]
         ],
         "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
        },
        {
         "k": "At $n = 5$ the rule returns $38 - 15 = 23$."
        }
       ],
       "ans": "$a_1 = 35$, $a_n = 38 - 3n$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Is $-100$ a term of the sequence? Justify your answer.",
       "sol": [
        {
         "p": "A term needs a whole-number position, so solve for $n$ and look at it."
        },
        {
         "w": "$38 - 3n = -100$, so $n = 46$",
         "r": "Solve for the position.",
         "m": "M1"
        },
        {
         "w": "Yes: $46$ is a positive whole number, so $-100$ is the 46th term.",
         "r": "State the conclusion with its reason.",
         "m": "R1"
        },
        {
         "k": "Substituting $46$ gives $38 - 138 = -100$."
        }
       ],
       "ans": "Yes, it is $a_{46}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p2-p1-f3",
     "type": "frq",
     "level": "On-level",
     "title": "A geometric pattern",
     "stem": "A geometric sequence has positive terms with $g_2 = 6$ and $g_4 = 54$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the common ratio and the first term.",
       "sol": [
        {
         "p": "Two steps separate the given terms, so the ratio is squared between them."
        },
        {
         "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 6 | arr 1.7,0.6 3.76,0.6 | name 2.73,1.25 × r | poly 3.86,0 5.46,0 5.46,1.2 3.86,1.2 | name 4.66,0.6 ? | arr 5.56,0.6 7.62,0.6 | name 6.59,1.25 × r | part 7.72,0 9.32,0 9.32,1.2 7.72,1.2 | name 8.52,0.6 54]]",
         "c": "Let $r$ be the common ratio. From term $2$ to term $4$ there are two steps."
        },
        {
         "w": "$54 = 6r^2$",
         "r": "Relate the two terms.",
         "m": "M1",
         "rules": [
          [
           "Term from a known term",
           "arithmetic: $a_n = a_k + d(n - k)$. Geometric: $g_n = g_k\\, r^{n-k}$",
           "geometric with $k = 2$ and $n = 4$"
          ]
         ],
         "y": "From term $k$ to term $n$ there are $n - k$ equal steps, each adding $d$ or multiplying by $r$."
        },
        {
         "w": "$r = 3$, taking the positive root since all terms are positive",
         "r": "Solve $r^2 = 9$.",
         "m": "A1"
        },
        {
         "w": "$g_1 = \\dfrac{6}{3} = 2$",
         "r": "Divide the second term by the ratio.",
         "m": "A1"
        },
        {
         "k": "The terms $2, 6, 18, 54$ contain both given values."
        }
       ],
       "ans": "$r = 3$, $g_1 = 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the value of $g_7$.",
       "sol": [
        {
         "p": "Count six multiplications from the first term."
        },
        {
         "w": "$g_7 = 2 \\cdot 3^6$",
         "r": "Substitute $n = 7$.",
         "m": "M1",
         "rules": [
          [
           "Geometric sequence",
           "$a_n = a_1 r^{n-1}$, where $r$ is the common ratio",
           ""
          ]
         ],
         "y": "Reaching term $n$ from term $1$ takes $n - 1$ multiplications by $r$."
        },
        {
         "w": "$= 1458$",
         "r": "Work out the power.",
         "m": "A1"
        },
        {
         "k": "Continuing $54, 162, 486, 1458$ agrees."
        }
       ],
       "ans": "$1458$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p1-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Same start, different growth",
     "stem": "An arithmetic sequence $(a_n)$ and a geometric sequence $(g_n)$ both have first term $4$ and third term $16$. All the terms of $(g_n)$ are positive.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the second term of each sequence.",
       "sol": [
        {
         "p": "Each sequence takes two equal steps from $4$ to $16$, added in one case and multiplied in the other."
        },
        {
         "w": "$4 + 2d = 16$ gives $d = 6$, so $a_2 = 10$",
         "r": "Solve for the difference.",
         "m": "A1",
         "rules": [
          [
           "Arithmetic sequence",
           "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
           ""
          ]
         ],
         "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
        },
        {
         "w": "$4r^2 = 16$ gives $r = 2$",
         "r": "Solve for the positive ratio.",
         "m": "M1",
         "rules": [
          [
           "Geometric sequence",
           "$a_n = a_1 r^{n-1}$, where $r$ is the common ratio",
           ""
          ]
         ],
         "y": "Reaching term $n$ from term $1$ takes $n - 1$ multiplications by $r$."
        },
        {
         "w": "$g_2 = 8$",
         "r": "Multiply the first term by the ratio.",
         "m": "A1"
        },
        {
         "k": "The lists $4, 10, 16$ and $4, 8, 16$ share their ends."
        }
       ],
       "ans": "$a_2 = 10$, $g_2 = 8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that $g_n > a_n$ when $n = 4$ and explain what happens for larger $n$.",
       "sol": [
        {
         "p": "Compute the fourth term of each, then compare how the steps behave."
        },
        {
         "w": "$g_4 = 32$ and $a_4 = 22$",
         "r": "Take one more step in each sequence.",
         "m": "M1"
        },
        {
         "f": "[[plot -0.5 5 -4 36 | dots 1,4 2,10 3,16 4,22 | open 1,4 2,8 3,16 4,32 | tag 4,22 e a₄ | tag 4,32 e g₄ | xl n | yl term | step 1 4]]",
         "c": "Solid points: arithmetic. Open points: geometric."
        },
        {
         "w": "The geometric steps keep doubling while the arithmetic step stays $6$, so $g_n$ stays ahead.",
         "r": "Compare the sizes of the steps.",
         "m": "R1",
         "rules": [
          [
           "Linear and exponential change",
           "over equal input steps a linear function adds a fixed amount and an exponential function multiplies by a fixed factor",
           ""
          ]
         ],
         "y": "A constant slope adds the same rise each time, while $ab^x$ picks up one more factor of $b$ each time."
        },
        {
         "k": "At $n = 5$ the values are $64$ and $28$."
        }
       ],
       "ans": "$32 > 22$, and the gap keeps growing"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "For $1 < n < 3$, which sequence has the smaller value at $n = 2$, and what does this say about the two graphs?",
       "sol": [
        {
         "p": "Look at the middle terms found in part (a)."
        },
        {
         "f": "[[plot 0.5 3.4 0 20 | line 6,-2 | fn 4*2^(x-1) | dots 1,4 3,16 | pt 2,10 nw a₂ | pt 2,8 se g₂ | xl n | yl term | step 1 4]]",
         "c": "Between the shared points the curve is below the line."
        },
        {
         "w": "$g_2 < a_2$, so between the shared points the curve lies below the line",
         "r": "Compare $8$ with $10$.",
         "m": "R1"
        },
        {
         "k": "A curve that bends upward sits under the straight segment joining two of its points."
        }
       ],
       "ans": "The geometric curve lies below the arithmetic line between $n = 1$ and $n = 3$"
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
   "title": "Linear and exponential change",
   "skills": "2.2",
   "topic": "Sequences",
   "uses": [],
   "goal": "Tell linear change from exponential change in tables and situations, and write the function from two values.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p2-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Over equal intervals of $x$, the values of $f$ increase by $20\\%$ each time. What kind of function is $f$?",
     "opts": [
      {
       "t": "Rational",
       "fb": "Nothing is divided by the input.",
       "ok": false,
       "y": "Connected percent with a fraction."
      },
      {
       "t": "Exponential",
       "fb": "Each interval multiplies the value by $1.2$.",
       "ok": true
      },
      {
       "t": "Quadratic",
       "fb": "The second differences are not constant.",
       "ok": false,
       "y": "Chose a curve just because the graph bends."
      },
      {
       "t": "Linear",
       "fb": "The amount added grows.",
       "ok": false,
       "y": "Read a constant percent as a constant amount."
      }
     ],
     "sol": [
      {
       "p": "A constant percent change means a constant multiplier."
      },
      {
       "w": "$f(x + h) = 1.2 f(x)$",
       "r": "Let $h$ be the step size and turn the percent into a multiplier.",
       "rules": [
        [
         "Linear and exponential change",
         "over equal input steps a linear function adds a fixed amount and an exponential function multiplies by a fixed factor",
         ""
        ]
       ],
       "y": "A constant slope adds the same rise each time, while $ab^x$ picks up one more factor of $b$ each time."
      },
      {
       "k": "Starting at $100$ the values are $100, 120, 144$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which table of values could come from a linear function?",
     "opts": [
      {
       "t": "Inputs $0, 2, 4$ with outputs $1, 4, 16$",
       "fb": "The changes are $3$ and $12$.",
       "ok": false,
       "y": "Saw equal input steps and stopped there."
      },
      {
       "t": "Inputs $0, 1, 2$ with outputs $2, 6, 18$",
       "fb": "Each value triples.",
       "ok": false,
       "y": "Took a constant ratio for a constant rate."
      },
      {
       "t": "Inputs $1, 3, 5$ with outputs $4, 10, 16$",
       "fb": "Each step of $2$ adds $6$.",
       "ok": true
      },
      {
       "t": "Inputs $1, 2, 4$ with outputs $3, 5, 7$",
       "fb": "The input steps differ.",
       "ok": false,
       "y": "Compared outputs without checking the input steps."
      }
     ],
     "sol": [
      {
       "p": "Divide each change in output by its change in input."
      },
      {
       "f": "[[plot -1 6 -2 20 | dots 0,4 2,10 4,16 | line 3,4 | step 1 4]]",
       "c": "Equal steps across give equal steps up."
      },
      {
       "w": "$\\dfrac{10 - 4}{2} = \\dfrac{16 - 10}{2} = 3$",
       "r": "Compare the rates.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         ""
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "The line $y = 3x + 1$ passes through all three points."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "An exponential function has $f(0) = 5$ and $f(2) = 45$. Which is $f(x)$?",
     "opts": [
      {
       "t": "$5(9)^x$",
       "fb": "The factor $9$ covers two steps.",
       "ok": false,
       "y": "Used the two-step factor as the one-step base."
      },
      {
       "t": "$3(5)^x$",
       "fb": "The starting value is $5$.",
       "ok": false,
       "y": "Swapped the two numbers."
      },
      {
       "t": "$5 + 20x$",
       "fb": "That is linear.",
       "ok": false,
       "y": "Fitted a line through the two points."
      },
      {
       "t": "$5(3)^x$",
       "fb": "Two steps multiply by $9$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The value at $0$ is the coefficient, and the ratio over two steps gives the square of the base."
      },
      {
       "f": "[[plot -1.5 3 -5 60 | fn 5*3^x | pt 0,5 nw (0, 5) | pt 2,45 nw (2, 45) | pt 1,15 se (1, 5b) | step 1 10]]",
       "c": "Let $b$ be the factor for each step. From $x = 0$ to $x = 2$ the value is multiplied by $b$ twice."
      },
      {
       "w": "$b^2 = \\dfrac{45}{5} = 9$, so $b = 3$",
       "r": "Divide the two values.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         ""
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "k": "$5 \\cdot 3^2$ is $45$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A sum of money in an account grows by $50$ baht each month. Another grows by $3\\%$ each month. Which statement is true in the long run?",
     "opts": [
      {
       "t": "The second eventually exceeds the first.",
       "fb": "A constant percent beats a constant amount over time.",
       "ok": true
      },
      {
       "t": "They grow at the same rate.",
       "fb": "One adds and one multiplies.",
       "ok": false,
       "y": "Treated both as linear."
      },
      {
       "t": "The second is linear and the first is exponential.",
       "fb": "The names are reversed.",
       "ok": false,
       "y": "Swapped the two kinds of growth."
      },
      {
       "t": "The first always stays larger.",
       "fb": "The percent gain keeps growing.",
       "ok": false,
       "y": "Compared only the first few months."
      }
     ],
     "sol": [
      {
       "p": "Compare what each account gains in one month as the balance rises."
      },
      {
       "f": "[[plot -10 110 -500 11000 | fn 500+50*x ; 0 110 | fd 500*1.03^x ; 0 104 | xl months | yl balance (baht) | step 20 2000]]",
       "c": "One example, both starting at $500$ baht. The dashed curve overtakes the line."
      },
      {
       "w": "$3\\%$ of a large balance is more than $50$",
       "r": "Think about large balances.",
       "rules": [
        [
         "Linear and exponential change",
         "over equal input steps a linear function adds a fixed amount and an exponential function multiplies by a fixed factor",
         ""
        ]
       ],
       "y": "A constant slope adds the same rise each time, while $ab^x$ picks up one more factor of $b$ each time."
      },
      {
       "k": "Once the balance passes $1667$ baht, $3\\%$ of it is over $50$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p2-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A linear function $g$ and an exponential function $h$ satisfy $g(0) = h(0) = 8$ and $g(1) = h(1) = 12$. What is $h(2) - g(2)$?",
     "opts": [
      {
       "t": "$-2$",
       "fb": "The exponential is above the line after $1$.",
       "ok": false,
       "y": "Subtracted in the wrong order."
      },
      {
       "t": "$0$",
       "fb": "They only agree at $0$ and $1$.",
       "ok": false,
       "y": "Assumed both keep matching."
      },
      {
       "t": "$4$",
       "fb": "The linear value is $16$.",
       "ok": false,
       "y": "Used $14$ for $g(2)$."
      },
      {
       "t": "$2$",
       "fb": "$h(2) = 18$ and $g(2) = 16$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find the slope of the line and the ratio of the exponential from the two shared points."
      },
      {
       "f": "[[plot -1 3 -2 24 | line 4,8 | fd 8*1.5^x | dots 0,8 1,12 | pt 2,16 se g(2) | pt 2,18 nw h(2) | step 1 4]]",
       "c": "The two functions agree at $x = 0$ and at $x = 1$, and then they separate."
      },
      {
       "w": "$g(2) = 8 + 2(4) = 16$ and $h(2) = 8\\left(\\dfrac{12}{8}\\right)^2 = 18$",
       "r": "Extend each pattern.",
       "rules": [
        [
         "Linear and exponential change",
         "over equal input steps a linear function adds a fixed amount and an exponential function multiplies by a fixed factor",
         ""
        ]
       ],
       "y": "A constant slope adds the same rise each time, while $ab^x$ picks up one more factor of $b$ each time."
      },
      {
       "k": "The line adds $4$, while the curve multiplies by $1.5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Which kind?",
     "stem": "The table gives two functions.\n\n$\\begin{array}{c|cccc} x & 0 & 1 & 2 & 3 \\\\ \\hline p(x) & 7 & 12 & 17 & 22 \\\\ q(x) & 4 & 6 & 9 & 13.5 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State which function is linear and which is exponential, with a reason.",
       "sol": [
        {
         "p": "Subtract neighbors for one test and divide them for the other."
        },
        {
         "w": "$p$ has constant differences of $5$, so it is linear.",
         "r": "Subtract neighboring outputs.",
         "m": "A1"
        },
        {
         "f": "[[plot -0.5 4 -2 26 | dots 0,7 1,12 2,17 3,22 | open 0,4 1,6 2,9 3,13.5 | line 5,7 | fd 4*1.5^x | step 1 4]]",
         "c": "Solid points: $p$ lies on a line. Open points: $q$ lies on a curve."
        },
        {
         "w": "$q$ has a constant ratio of $1.5$, so it is exponential.",
         "r": "Divide neighboring outputs.",
         "m": "A1",
         "rules": [
          [
           "Linear and exponential change",
           "over equal input steps a linear function adds a fixed amount and an exponential function multiplies by a fixed factor",
           ""
          ]
         ],
         "y": "A constant slope adds the same rise each time, while $ab^x$ picks up one more factor of $b$ each time."
        },
        {
         "k": "The last ratio $13.5 \\div 9$ is also $1.5$."
        }
       ],
       "ans": "$p$ linear, $q$ exponential"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write a formula for each function.",
       "sol": [
        {
         "p": "The value at $0$ is the starting number in both formulas."
        },
        {
         "w": "$p(x) = 7 + 5x$",
         "r": "Use the start and the difference.",
         "m": "A1"
        },
        {
         "w": "$q(x) = 4(1.5)^x$",
         "r": "Use the start and the ratio.",
         "m": "A1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           ""
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "k": "Both formulas give the listed values at $x = 3$: $22$ and $13.5$."
        }
       ],
       "ans": "$p(x) = 7 + 5x$, $q(x) = 4(1.5)^x$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two points, two models",
     "stem": "A quantity is $200$ at time $t = 1$ and $450$ at time $t = 3$, where $t$ is in years.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the linear model $L(t)$ through these values.",
       "sol": [
        {
         "p": "The rate of change is the same everywhere on a line."
        },
        {
         "w": "Slope $\\dfrac{450 - 200}{3 - 1} = 125$",
         "r": "Find the change per year.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           ""
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$L(t) = 125t + 75$",
         "r": "Use the point $(1, 200)$.",
         "m": "A1"
        },
        {
         "k": "The line passes through the second value, since $375 + 75$ is $450$."
        }
       ],
       "ans": "$L(t) = 125t + 75$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the exponential model $E(t) = ab^t$ through these values.",
       "sol": [
        {
         "p": "Divide the two equations to remove $a$."
        },
        {
         "w": "$\\dfrac{ab^3}{ab^1} = \\dfrac{450}{200}$, so $b^2 = \\dfrac94$",
         "r": "Divide one equation by the other.",
         "m": "M1"
        },
        {
         "w": "$b = \\dfrac32$",
         "r": "Take the positive root.",
         "m": "A1"
        },
        {
         "w": "$a = \\dfrac{200}{1.5} = \\dfrac{400}{3}$, so $E(t) = \\dfrac{400}{3}\\left(\\dfrac32\\right)^t$",
         "r": "Put the base into the first equation.",
         "m": "A1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           ""
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "k": "Three factors of $\\dfrac32$ take $\\dfrac{400}{3}$ to the second value $450$."
        }
       ],
       "ans": "$E(t) = \\dfrac{400}{3}(1.5)^t$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Which model predicts the larger value at $t = 5$?",
       "sol": [
        {
         "p": "Evaluate both models."
        },
        {
         "f": "[[plot -0.6 6 -80 1200 | line 125,75 | fd 133.333*1.5^x | dots 1,200 3,450 | guide 5,0 5,1012.5 | pt 5,700 se L(5) | pt 5,1012.5 nw E(5) | xl t (years) | step 1 200]]",
         "c": "The curve is dashed. After $t = 3$ it is above the line."
        },
        {
         "w": "$L(5) = 700$ and $E(5) = 1012.5$, so the exponential model is larger",
         "r": "Substitute $t = 5$.",
         "m": "A1"
        },
        {
         "k": "The exponential model multiplies $450$ by $2.25$ again."
        }
       ],
       "ans": "The exponential model"
      }
     ],
     "marks": 6
    },
    {
     "id": "p2-p2-f3",
     "type": "frq",
     "level": "On-level",
     "title": "A car loses value",
     "stem": "A car is bought for $800\\,000$ baht. Its value falls by $15\\%$ each year.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why the value is modeled by an exponential function, not a linear one.",
       "sol": [
        {
         "p": "Compare what is lost in the first year with what is lost in the second."
        },
        {
         "f": "[[plot -0.5 6 -60000 900000 | fn 800000*0.85^x ; 0 6 | dots 0,800000 1,680000 2,578000 3,491300 | xl t (years) | yl value (baht) | step 1 200000]]",
         "c": "Each yearly drop is smaller than the one before."
        },
        {
         "w": "The first year loses $120\\,000$ and the second $102\\,000$",
         "r": "Find the two losses.",
         "m": "M1"
        },
        {
         "w": "The amount lost changes but the percent stays the same, so each year multiplies by $0.85$.",
         "r": "Explain the pattern.",
         "m": "R1",
         "rules": [
          [
           "Linear and exponential change",
           "over equal input steps a linear function adds a fixed amount and an exponential function multiplies by a fixed factor",
           ""
          ]
         ],
         "y": "A constant slope adds the same rise each time, while $ab^x$ picks up one more factor of $b$ each time."
        },
        {
         "k": "Two years of keeping $85\\%$ leave $578\\,000$ baht."
        }
       ],
       "ans": "The multiplier, not the amount lost, is constant"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write a model $V(t)$ for the value after $t$ years.",
       "sol": [
        {
         "p": "Start value times multiplier to the power of the years."
        },
        {
         "w": "$V(t) = 800\\,000(0.85)^t$",
         "r": "Let $V$ be the value in baht after $t$ years.",
         "m": "A1",
         "rules": [
          [
           "Exponential decay",
           "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
           ""
          ]
         ],
         "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
        },
        {
         "w": "The multiplier is $1 - 0.15 = 0.85$.",
         "r": "State where the base comes from.",
         "m": "R1"
        },
        {
         "k": "At $t = 0$ the model gives the purchase price."
        }
       ],
       "ans": "$V(t) = 800\\,000(0.85)^t$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "State one assumption of the model.",
       "sol": [
        {
         "p": "Think about what a real car does that the formula ignores."
        },
        {
         "w": "The car loses the same percent every year, whatever its condition or the market.",
         "r": "Name the simplification.",
         "m": "R1"
        },
        {
         "k": "A crash or a shortage of cars would break the pattern."
        }
       ],
       "ans": "A constant percent loss each year"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p2-f5",
     "type": "frq",
     "level": "On-level",
     "title": "Exponential with a constant added",
     "stem": "The table gives values of $f(x) = ab^x + k$, where $a$, $b$ and $k$ are constants.\n\n$\\begin{array}{c|cccc} x & 0 & 1 & 2 & 3 \\\\ \\hline f(x) & 9 & 13 & 25 & 61 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that the outputs do not have a constant ratio.",
       "sol": [
        {
         "p": "Divide each output by the one before it. Two different answers are enough."
        },
        {
         "w": "$\\dfrac{13}{9} \\approx 1.44$ and $\\dfrac{25}{13} \\approx 1.92$",
         "r": "Divide neighboring outputs.",
         "m": "M1"
        },
        {
         "w": "The ratios differ, so $f$ is not of the form $ab^x$",
         "r": "Compare the ratios and conclude.",
         "m": "R1",
         "rules": [
          [
           "Linear and exponential change",
           "over equal input steps a linear function adds a fixed amount and an exponential function multiplies by a fixed factor",
           ""
          ]
         ],
         "y": "A constant slope adds the same rise each time, while $ab^x$ picks up one more factor of $b$ each time."
        },
        {
         "k": "The last ratio, $\\dfrac{61}{25} = 2.44$, is different again."
        }
       ],
       "ans": "$\\dfrac{13}{9} \\ne \\dfrac{25}{13}$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find $a$, $b$ and $k$.",
       "sol": [
        {
         "p": "The constant $k$ is in every output, so it disappears when neighbors are subtracted. Work with the differences."
        },
        {
         "w": "$13 - 9 = 4$, $25 - 13 = 12$ and $61 - 25 = 36$",
         "r": "Subtract neighboring outputs.",
         "m": "M1"
        },
        {
         "w": "$b = \\dfrac{12}{4} = \\dfrac{36}{12} = 3$",
         "r": "Divide neighboring differences.",
         "m": "A1",
         "rules": [
          [
           "Exponential with a constant",
           "for $f(x) = ab^x + k$, the differences $f(x + 1) - f(x)$ have the constant ratio $b$",
           "the differences are $4, 12, 36$"
          ]
         ],
         "y": "Subtracting removes $k$ and leaves $ab^x(b - 1)$, which is an exponential function with the same base."
        },
        {
         "w": "$a(3 - 1) = 4$, so $a = 2$",
         "r": "Use $f(1) - f(0) = ab - a$.",
         "m": "A1"
        },
        {
         "w": "$k = 9 - 2 = 7$",
         "r": "Use $f(0) = a + k = 9$.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 4 -5 66 | fn 2*3^x+7 ; -3 3.1 | ha 7 | dots 0,9 1,13 2,25 3,61 | step 1 10]]",
         "c": "The graph of $2(3)^x + 7$ goes through every point and levels off at $y = 7$ on the left."
        },
        {
         "k": "The last column fits: $2(3)^3 + 7 = 54 + 7 = 61$."
        }
       ],
       "ans": "$a = 2$, $b = 3$, $k = 7$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Explain why $f(x) - 7$ has a constant ratio although $f(x)$ does not.",
       "sol": [
        {
         "p": "Write both functions side by side and see what one step in $x$ multiplies."
        },
        {
         "w": "$f(x) - 7 = 2(3)^x$, so each step multiplies it by $3$",
         "r": "Subtract the constant.",
         "m": "M1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           "$a = 2$, $b = 3$"
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "w": "In $f$ only the part $2(3)^x$ is multiplied by $3$. The $7$ stays the same, so the total is not multiplied by $3$",
         "r": "Look at what happens to each part.",
         "m": "R1"
        },
        {
         "k": "The outputs less $7$ are $2, 6, 18, 54$, and each is $3$ times the last."
        }
       ],
       "ans": "One step triples $2(3)^x$ but leaves the $7$ unchanged"
      }
     ],
     "marks": 8
    },
    {
     "id": "p2-p2-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A shared multiplier",
     "stem": "The function $f$ is exponential with $f(2) = 12$ and $f(5) = 96$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $f(x)$ in the form $ab^x$.",
       "sol": [
        {
         "p": "Three steps separate the inputs, so the ratio of outputs is the cube of the base."
        },
        {
         "w": "$b^{5 - 2} = \\dfrac{96}{12} = 8$",
         "r": "Divide the two values.",
         "m": "M1",
         "rules": [
          [
           "Term from a known term",
           "arithmetic: $a_n = a_k + d(n - k)$. Geometric: $g_n = g_k\\, r^{n-k}$",
           "geometric with $k = 2$ and $n = 5$"
          ]
         ],
         "y": "From term $k$ to term $n$ there are $n - k$ equal steps, each adding $d$ or multiplying by $r$."
        },
        {
         "w": "$b = 2$",
         "r": "Take the cube root.",
         "m": "A1"
        },
        {
         "w": "$a = \\dfrac{12}{4} = 3$, so $f(x) = 3(2)^x$",
         "r": "Use $f(2) = 12$.",
         "m": "A1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           ""
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "k": "The formula also hits the point at $5$, where $3 \\cdot 32 = 96$."
        }
       ],
       "ans": "$f(x) = 3(2)^x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that $\\dfrac{f(x + 4)}{f(x)}$ does not depend on $x$, and state its value.",
       "sol": [
        {
         "p": "Write both values with the formula and cancel."
        },
        {
         "w": "$\\dfrac{3 \\cdot 2^{x+4}}{3 \\cdot 2^x}$",
         "r": "Substitute the two inputs.",
         "m": "M1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           ""
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$= 2^4 = 16$, the same for every $x$",
         "r": "Subtract the exponents.",
         "m": "A1"
        },
        {
         "k": "From $x = 1$ to $x = 5$ the values go from $6$ to $96$."
        }
       ],
       "ans": "$16$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Find a linear function that agrees with $f$ at $x = 2$ and $x = 5$, and say which is larger at $x = 3$.",
       "sol": [
        {
         "p": "Join the two points with a line."
        },
        {
         "f": "[[plot -0.5 6 -20 120 | fn 3*2^x | dash 28,-44 | pt 2,12 nw (2, 12) | pt 5,96 nw (5, 96) | guide 3,0 3,40 | dots 3,24 3,40 | step 1 20]]",
         "c": "The dashed line joins the two points of the curve. At $x = 3$ it is above the curve."
        },
        {
         "w": "$y = 28x - 44$ gives $40$ at $x = 3$, while $f(3) = 24$, so the line is larger",
         "r": "Compare the line with the curve.",
         "m": "A1"
        },
        {
         "k": "The curve bends upward, so it lies under the joining segment."
        }
       ],
       "ans": "The line $y = 28x - 44$ is larger at $x = 3$"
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
   "title": "Exponential functions",
   "skills": "2.3",
   "topic": "Exponential functions",
   "uses": [],
   "goal": "Describe the growth or decay, the concavity and the end behavior of exponential functions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p2-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which function shows exponential decay?",
     "opts": [
      {
       "t": "$f(x) = 0.7(4)^x$",
       "fb": "The base $4$ is bigger than $1$.",
       "ok": false,
       "y": "Looked at the coefficient instead of the base."
      },
      {
       "t": "$f(x) = -4(0.7)^x$",
       "fb": "Its values rise toward $0$.",
       "ok": false,
       "y": "Took a negative coefficient for decay."
      },
      {
       "t": "$f(x) = 4(0.7)^x$",
       "fb": "The base is between $0$ and $1$.",
       "ok": true
      },
      {
       "t": "$f(x) = 4 - 0.7x$",
       "fb": "It loses the same amount each time.",
       "ok": false,
       "y": "Took any decreasing function for decay."
      }
     ],
     "sol": [
      {
       "p": "Decay means a positive start multiplied again and again by a number below $1$."
      },
      {
       "w": "Base $0.7 < 1$ and coefficient $4 > 0$",
       "r": "Check the base and the sign.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         ""
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "f": "[[plot -3 7 -1 12 | fn 4*0.7^x | pt 0,4 ne (0, 4) | step 1 2]]",
       "c": "The graph of $y = 4(0.7)^x$ falls towards the $x$-axis."
      },
      {
       "k": "The values $4, 2.8, 1.96$ fall."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which describes the graph of $f(x) = -3(2)^x$?",
     "opts": [
      {
       "t": "Increasing and concave up",
       "fb": "That is $3(2)^x$.",
       "ok": false,
       "y": "Ignored the negative sign."
      },
      {
       "t": "Decreasing and concave up",
       "fb": "The graph is flipped, so the bend flips too.",
       "ok": false,
       "y": "Flipped the direction but not the bend."
      },
      {
       "t": "Decreasing and concave down",
       "fb": "The positive graph is turned upside down.",
       "ok": true
      },
      {
       "t": "Increasing and concave down",
       "fb": "The values get more negative.",
       "ok": false,
       "y": "Thought the values rise toward $0$ as $x$ grows."
      }
     ],
     "sol": [
      {
       "p": "Picture $3(2)^x$ and reflect it in the $x$-axis."
      },
      {
       "f": "[[plot -4 3 -20 4 | fn -3*2^x | dots 0,-3 1,-6 2,-12 | step 1 4]]",
       "c": "The graph falls, and it gets steeper."
      },
      {
       "w": "The values $-3, -6, -12$ fall faster and faster",
       "r": "Look at a few values.",
       "rules": [
        [
         "Exponential concavity",
         "$ab^x$ with $b > 0$, $b \\ne 1$ is concave up if $a > 0$ and concave down if $a < 0$",
         ""
        ]
       ],
       "y": "Its rate of change is a multiple of $b^x$ that keeps rising when $a > 0$, and a negative $a$ turns the graph over."
      },
      {
       "k": "The changes $-3$ and $-6$ are negative and getting larger in size."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p3-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which is $\\displaystyle\\lim_{x \\to -\\infty} 5(3)^x$?",
     "opts": [
      {
       "t": "$-\\infty$",
       "fb": "The values stay positive.",
       "ok": false,
       "y": "Read a negative input as a negative output."
      },
      {
       "t": "$\\infty$",
       "fb": "That is the limit as $x \\to \\infty$.",
       "ok": false,
       "y": "Used the other end."
      },
      {
       "t": "$5$",
       "fb": "$5$ is the value at $x = 0$.",
       "ok": false,
       "y": "Put in the starting value."
      },
      {
       "t": "$0$",
       "fb": "Large negative powers of $3$ are tiny.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A negative exponent gives a fraction, which shrinks as the size grows."
      },
      {
       "w": "$3^{-10} = \\dfrac{1}{59049}$",
       "r": "Try a large negative input.",
       "rules": [
        [
         "Exponential limits",
         "for $a > 0$: if $b > 1$, $ab^x$ tends to $\\infty$ as $x \\to \\infty$ and to $0$ as $x \\to -\\infty$; if $0 < b < 1$ the two ends swap",
         "$b = 3$"
        ]
       ],
       "y": "Repeated multiplication by more than $1$ grows without bound, and by less than $1$ shrinks toward $0$."
      },
      {
       "f": "[[plot -5 2 -2 20 | fn 5*3^x | pt 0,5 nw (0, 5) | step 1 4]]",
       "c": "Far to the left the graph gets close to the $x$-axis."
      },
      {
       "k": "The graph gets close to the $x$-axis on the left."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The function $g(x) = 6(0.5)^x$ has which asymptote?",
     "opts": [
      {
       "t": "$y = 6$",
       "fb": "That is the value at $0$.",
       "ok": false,
       "y": "Took the coefficient as an asymptote."
      },
      {
       "t": "$y = 0.5$",
       "fb": "That is the base.",
       "ok": false,
       "y": "Used the base as a height."
      },
      {
       "t": "$x = 0$",
       "fb": "Exponential graphs have no vertical asymptote.",
       "ok": false,
       "y": "Confused with a logarithm graph."
      },
      {
       "t": "$y = 0$",
       "fb": "The powers shrink toward $0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Follow the graph to the right and see what height it approaches."
      },
      {
       "w": "$(0.5)^x \\to 0$ as $x \\to \\infty$",
       "r": "Look at large inputs.",
       "rules": [
        [
         "Exponential limits",
         "for $a > 0$: if $b > 1$, $ab^x$ tends to $\\infty$ as $x \\to \\infty$ and to $0$ as $x \\to -\\infty$; if $0 < b < 1$ the two ends swap",
         "$b = 0.5$"
        ]
       ],
       "y": "Repeated multiplication by more than $1$ grows without bound, and by less than $1$ shrinks toward $0$."
      },
      {
       "f": "[[plot -2 7 -2 16 | fn 6*0.5^x | pt 0,6 ne (0, 6) | step 1 2]]",
       "c": "To the right the graph gets close to the $x$-axis."
      },
      {
       "k": "At $x = 10$ the value is less than $0.01$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p3-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which function is decreasing and concave up?",
     "opts": [
      {
       "t": "$f(x) = -2\\left(\\dfrac13\\right)^x$",
       "fb": "It increases toward $0$.",
       "ok": false,
       "y": "Ignored the sign."
      },
      {
       "t": "$f(x) = -2(3)^x$",
       "fb": "It is concave down.",
       "ok": false,
       "y": "Chose decreasing only."
      },
      {
       "t": "$f(x) = 2(3)^x$",
       "fb": "It increases.",
       "ok": false,
       "y": "Chose concave up only."
      },
      {
       "t": "$f(x) = 2\\left(\\dfrac13\\right)^x$",
       "fb": "Positive coefficient with a base below $1$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Concave up needs a positive coefficient, and then decreasing needs a base below $1$."
      },
      {
       "w": "$a = 2 > 0$ and $b = \\dfrac13 < 1$",
       "r": "Match both features.",
       "rules": [
        [
         "Exponential concavity",
         "$ab^x$ with $b > 0$, $b \\ne 1$ is concave up if $a > 0$ and concave down if $a < 0$",
         ""
        ]
       ],
       "y": "Its rate of change is a multiple of $b^x$ that keeps rising when $a > 0$, and a negative $a$ turns the graph over."
      },
      {
       "f": "[[plot -2 4 -2 14 | fn 2*(1/3)^x | pt 0,2 ne (0, 2) | tag 2,6 n a = 2, b = ⅓ | step 1 2]]",
       "c": "Let $a$ be the value at $0$ and let $b$ be the factor. The graph of $y = 2\\left(\\dfrac13\\right)^x$ falls and bends upward."
      },
      {
       "k": "The values $2, \\dfrac23, \\dfrac29$ drop by smaller amounts."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read the graph",
     "stem": "The graph of $f(x) = ab^x$ passes through $(0, 3)$ and $(1, 6)$.\n\n[[plot -3 4 -2 26 | fn 3*2^x ; -3 3 | pt 0,3 nw (0, 3) | pt 1,6 se (1, 6) | step 1 5]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $a$ and $b$.",
       "sol": [
        {
         "p": "The value at $0$ is the coefficient, and the ratio of the next value is the base."
        },
        {
         "w": "$a = 3$",
         "r": "Read the point at $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           ""
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "w": "$b = \\dfrac{6}{3} = 2$",
         "r": "Divide the value at $1$ by the value at $0$.",
         "m": "A1"
        },
        {
         "k": "$3 \\cdot 2^1$ gives back $6$."
        }
       ],
       "ans": "$a = 3$, $b = 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the range of $f$ and its end behavior as $x \\to -\\infty$.",
       "sol": [
        {
         "p": "Look at how low the curve goes."
        },
        {
         "w": "Range $(0, \\infty)$",
         "r": "The values stay above the axis.",
         "m": "A1"
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to -\\infty} f(x) = 0$",
         "r": "The curve flattens toward the axis on the left.",
         "m": "A1",
         "rules": [
          [
           "Exponential limits",
           "for $a > 0$: if $b > 1$, $ab^x$ tends to $\\infty$ as $x \\to \\infty$ and to $0$ as $x \\to -\\infty$; if $0 < b < 1$ the two ends swap",
           "$b = 2$"
          ]
         ],
         "y": "Repeated multiplication by more than $1$ grows without bound, and by less than $1$ shrinks toward $0$."
        },
        {
         "k": "A very negative input leaves the value within a few millionths of $0$."
        }
       ],
       "ans": "Range $(0, \\infty)$; the limit is $0$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two ends of a graph",
     "stem": "$h(x) = -5\\left(\\dfrac14\\right)^x$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\displaystyle\\lim_{x \\to \\infty} h(x)$ and $\\displaystyle\\lim_{x \\to -\\infty} h(x)$.",
       "sol": [
        {
         "p": "Find what the power does at each end and then apply the sign."
        },
        {
         "f": "[[plot -2 4 -12 2 | fn -5*0.25^x | pt 0,-5 e (0, −5)]]",
         "c": "A decay curve, reflected in the $x$-axis by the negative coefficient."
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to \\infty} h(x) = 0$",
         "r": "The power shrinks to $0$.",
         "m": "A1"
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to -\\infty} h(x) = -\\infty$",
         "r": "The power grows and the minus sign turns it downward.",
         "m": "A1",
         "rules": [
          [
           "Exponential limits",
           "for $a > 0$: if $b > 1$, $ab^x$ tends to $\\infty$ as $x \\to \\infty$ and to $0$ as $x \\to -\\infty$; if $0 < b < 1$ the two ends swap",
           "$b = \\tfrac14$"
          ]
         ],
         "y": "Repeated multiplication by more than $1$ grows without bound, and by less than $1$ shrinks toward $0$."
        },
        {
         "k": "A sample on the left, $h(-2) = -80$, is already far below zero."
        }
       ],
       "ans": "$0$ and $-\\infty$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State whether $h$ is increasing or decreasing and whether it is concave up or down.",
       "sol": [
        {
         "p": "Sketch the positive version and reflect it."
        },
        {
         "w": "$h$ is increasing, since its values rise toward $0$",
         "r": "Compare $h(0) = -5$ with $h(1) = -1.25$.",
         "m": "A1"
        },
        {
         "w": "Concave down, since the coefficient is negative",
         "r": "Use the sign of $a$.",
         "m": "A1",
         "rules": [
          [
           "Exponential concavity",
           "$ab^x$ with $b > 0$, $b \\ne 1$ is concave up if $a > 0$ and concave down if $a < 0$",
           ""
          ]
         ],
         "y": "Its rate of change is a multiple of $b^x$ that keeps rising when $a > 0$, and a negative $a$ turns the graph over."
        },
        {
         "k": "The rises $3.75$ and then about $0.94$ get smaller."
        }
       ],
       "ans": "Increasing and concave down"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "State the range of $h$.",
       "sol": [
        {
         "p": "The graph never reaches the axis."
        },
        {
         "w": "$(-\\infty, 0)$",
         "r": "All outputs are negative and they get as close to $0$ as you like.",
         "m": "A1"
        },
        {
         "k": "A negative number times a positive power is negative."
        }
       ],
       "ans": "$(-\\infty, 0)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p3-f3",
     "type": "frq",
     "level": "On-level",
     "title": "A shifted graph",
     "stem": "$f(x) = 2(3)^x - 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the horizontal asymptote and the $y$-intercept.",
       "sol": [
        {
         "p": "Shifting down moves the asymptote with the graph."
        },
        {
         "w": "$y = -4$",
         "r": "The power term tends to $0$ on the left.",
         "m": "A1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           ""
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "w": "$f(0) = 2 - 4 = -2$",
         "r": "Substitute $x = 0$.",
         "m": "A1"
        },
        {
         "k": "The graph crosses the vertical axis below $0$ and above its asymptote."
        }
       ],
       "ans": "$y = -4$; $y$-intercept $-2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Sketch the graph of $f$.",
       "sol": [
        {
         "p": "Draw the asymptote first, then plot the values at $-1$, $0$ and $1$."
        },
        {
         "w": "$f(-1) = -\\dfrac{10}{3}$, $f(0) = -2$, $f(1) = 2$",
         "r": "Compute three points.",
         "m": "M1"
        },
        {
         "w": "[[plot -4 3 -6 8 | fn 2*3^x-4 ; -4 1.6 | ha -4 | pt 0,-2 nw (0, −2) | pt 1,2 se (1, 2) | step 1 2]]",
         "r": "Draw the curve rising away from the asymptote.",
         "m": "A1"
        },
        {
         "w": "The curve is increasing and concave up.",
         "r": "Check the shape.",
         "m": "A1",
         "rules": [
          [
           "Exponential concavity",
           "$ab^x$ with $b > 0$, $b \\ne 1$ is concave up if $a > 0$ and concave down if $a < 0$",
           ""
          ]
         ],
         "y": "Its rate of change is a multiple of $b^x$ that keeps rising when $a > 0$, and a negative $a$ turns the graph over."
        },
        {
         "k": "It meets the axis once, between $0$ and $1$."
        }
       ],
       "ans": "A rising curve above $y = -4$ through $(0, -2)$ and $(1, 2)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p3-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the rule",
     "stem": "The function $g$ is exponential, $g(x) = ab^x$. It is decreasing and concave down, with $g(0) = -2$ and $g(2) = -18$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why $a < 0$ and $b > 1$.",
       "sol": [
        {
         "p": "Use the two features one at a time."
        },
        {
         "w": "$a = g(0) = -2 < 0$",
         "r": "The value at $0$ is the coefficient.",
         "m": "R1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           ""
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "w": "A negative $a$ gives a decreasing graph only when the size of $b^x$ grows, so $b > 1$",
         "r": "Connect direction with the base.",
         "m": "R1",
         "rules": [
          [
           "Exponential concavity",
           "$ab^x$ with $b > 0$, $b \\ne 1$ is concave up if $a > 0$ and concave down if $a < 0$",
           ""
          ]
         ],
         "y": "Its rate of change is a multiple of $b^x$ that keeps rising when $a > 0$, and a negative $a$ turns the graph over."
        },
        {
         "k": "With $b < 1$ the values would climb toward $0$ instead."
        }
       ],
       "ans": "$a = -2$, so the size must grow and $b > 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $b$ and write $g(x)$.",
       "sol": [
        {
         "p": "Use the second point."
        },
        {
         "w": "$-2b^2 = -18$, so $b^2 = 9$ and $b = 3$",
         "r": "Substitute and take the positive root.",
         "m": "M1"
        },
        {
         "w": "$g(x) = -2(3)^x$",
         "r": "Write the function.",
         "m": "A1"
        },
        {
         "k": "$g(1) = -6$, between the two given values."
        }
       ],
       "ans": "$g(x) = -2(3)^x$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the average rate of change of $g$ on $[0, 2]$ and on $[2, 4]$, and explain how they show concavity.",
       "sol": [
        {
         "p": "Compute both rates and compare them."
        },
        {
         "f": "[[plot -0.6 4.4 -180 20 | fn -2*3^x | seg 0,-2 2,-18 -- | seg 2,-18 4,-162 -- | pt 2,-18 sw (2, −18) | pt 4,-162 w (4, −162) | tag 0.1,-4 sw (0, −2) | step 1 40]]",
         "c": "The second secant line is much steeper than the first."
        },
        {
         "w": "$\\dfrac{-18 - (-2)}{2} = -8$ and $\\dfrac{-162 - (-18)}{2} = -72$",
         "r": "Use the values at $0$, $2$ and $4$.",
         "m": "M1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 0$, $q = 2$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "The rate falls from $-8$ to $-72$, so the graph is concave down",
         "r": "Compare the two rates.",
         "m": "A1",
         "rules": [
          [
           "Concavity",
           "concave up: the rate of change is increasing; concave down: the rate of change is decreasing",
           ""
          ]
         ],
         "y": "The graph bends upward when each step up is bigger than the one before it, and downward when each step up is smaller."
        },
        {
         "k": "A rate that keeps dropping bends the graph downward."
        }
       ],
       "ans": "$-8$ and $-72$, decreasing, so concave down"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Exponential function manipulation",
   "skills": "2.4",
   "topic": "Exponential functions",
   "uses": [],
   "goal": "Rewrite exponential expressions with exponent rules and read shifts, dilations and changes of base from the new form.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p2-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which function has the same graph as $f(x) = 2^{x+3}$?",
     "opts": [
      {
       "t": "$g(x) = 6 \\cdot 2^x$",
       "fb": "$2^3 = 8$, not $6$.",
       "ok": false,
       "y": "Multiplied the base by the exponent."
      },
      {
       "t": "$g(x) = 2^{3x}$",
       "fb": "That multiplies the exponent.",
       "ok": false,
       "y": "Turned a sum of exponents into a product."
      },
      {
       "t": "$g(x) = 2^x + 8$",
       "fb": "That moves the graph up.",
       "ok": false,
       "y": "Added where the rule multiplies."
      },
      {
       "t": "$g(x) = 8 \\cdot 2^x$",
       "fb": "A shift of $3$ equals a vertical dilation by $8$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Split the exponent that is a sum into a product of powers."
      },
      {
       "w": "$2^{x+3} = 2^x \\cdot 2^3 = 8 \\cdot 2^x$",
       "r": "Separate the two parts of the exponent.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         ""
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "f": "[[plot -5 3 -2 20 | fd 2^x | fn 8*2^x | pt 0,1 nw (0, 1) | pt -3,1 nw (−3, 1) | pt 0,8 ne (0, 8) | step 1 4]]",
       "c": "Dashed: $y = 2^x$. A shift of $3$ left and a stretch by $8$ give the same graph."
      },
      {
       "k": "At $x = 0$ both give $8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is equal to $9^{x/2}$?",
     "opts": [
      {
       "t": "$4.5^x$",
       "fb": "Halving the base is not allowed.",
       "ok": false,
       "y": "Divided the base by the $2$ in the exponent."
      },
      {
       "t": "$3^x$",
       "fb": "$9 = 3^2$, so the exponents multiply to $x$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{9^x}{2}$",
       "fb": "The $2$ belongs to the exponent.",
       "ok": false,
       "y": "Moved the divisor out of the power."
      },
      {
       "t": "$3^{x/4}$",
       "fb": "The exponent gets larger, not smaller.",
       "ok": false,
       "y": "Divided the exponents instead of multiplying."
      }
     ],
     "sol": [
      {
       "p": "Write $9$ as a power of $3$ and use the power rule."
      },
      {
       "w": "$(3^2)^{x/2} = 3^x$",
       "r": "Multiply the exponents.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         ""
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "Testing the input $2$, each expression comes to $9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which form shows that $f(x) = 4^x$ is a horizontal dilation of $g(x) = 2^x$?",
     "opts": [
      {
       "t": "$f(x) = 2^{2x}$",
       "fb": "The input of $g$ is doubled.",
       "ok": true
      },
      {
       "t": "$f(x) = (2^x)^4$",
       "fb": "That would be $16^x$.",
       "ok": false,
       "y": "Used the base as the exponent."
      },
      {
       "t": "$f(x) = 2^x + 2^x$",
       "fb": "That is $2^{x+1}$.",
       "ok": false,
       "y": "Added where the rule squares."
      },
      {
       "t": "$f(x) = 2 \\cdot 2^x$",
       "fb": "That is a vertical change.",
       "ok": false,
       "y": "Took the factor $2$ outside the power."
      }
     ],
     "sol": [
      {
       "p": "Write both functions with the same base."
      },
      {
       "w": "$4^x = (2^2)^x = 2^{2x}$",
       "r": "Rewrite the base of $f$.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         ""
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "f": "[[plot -3 4 -1 12 | fd 2^x | fn 4^x | guide 0,4 2,4 | pt 2,4 se (2, 4) | pt 1,4 nw (1, 4) | step 1 2]]",
       "c": "Dashed: $y = 2^x$. The solid graph reaches each height at half the $x$-value."
      },
      {
       "k": "One step of $f$ reaches $4$, the value $g$ needs two steps to reach."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The amount $A(t) = 500(1.21)^t$ is given with $t$ in years. Which gives the same amount with a factor for every half year?",
     "opts": [
      {
       "t": "$500(1.1)^{2t}$",
       "fb": "$1.1^2 = 1.21$.",
       "ok": true
      },
      {
       "t": "$250(1.21)^{2t}$",
       "fb": "The starting amount does not change.",
       "ok": false,
       "y": "Halved the start as well as the time."
      },
      {
       "t": "$500(1.21)^{t/2}$",
       "fb": "That takes two years for each factor.",
       "ok": false,
       "y": "Halved the exponent."
      },
      {
       "t": "$500(0.605)^{2t}$",
       "fb": "Halving the base is not the same as taking a root.",
       "ok": false,
       "y": "Divided the multiplier by $2$."
      }
     ],
     "sol": [
      {
       "p": "Ask what factor, used twice, gives the yearly factor."
      },
      {
       "w": "$1.21^t = (1.1^2)^t = 1.1^{2t}$",
       "r": "Take the square root of the yearly factor.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         ""
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "After one year $1.1 \\times 1.1 = 1.21$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p4-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which is equal to $\\dfrac{6^{x}}{3 \\cdot 2^{x}}$?",
     "opts": [
      {
       "t": "$3^{x+1}$",
       "fb": "Dividing lowers the exponent.",
       "ok": false,
       "y": "Added $1$ instead of subtracting it."
      },
      {
       "t": "$3^{x}$",
       "fb": "The $3$ below was dropped.",
       "ok": false,
       "y": "Cancelled the factor $3$ with the base."
      },
      {
       "t": "$3^{x-1}$",
       "fb": "$\\dfrac{6^x}{2^x} = 3^x$, then divide by $3$.",
       "ok": true
      },
      {
       "t": "$1^x$",
       "fb": "The bases do not all cancel.",
       "ok": false,
       "y": "Divided $6$ by $3 \\cdot 2$ and kept one power."
      }
     ],
     "sol": [
      {
       "p": "Pair the powers with the same exponent first."
      },
      {
       "w": "$\\dfrac{1}{3} \\cdot \\left(\\dfrac62\\right)^x = 3^{-1} \\cdot 3^x$",
       "r": "Combine the bases, then write $\\tfrac13$ as a power.",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         ""
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "k": "Testing $x = 1$, the fraction is $\\dfrac66$, matching $3^0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Rewrite",
     "stem": "Write each function in the form $f(x) = a \\cdot b^x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$f(x) = 5 \\cdot 2^{x-1}$",
       "sol": [
        {
         "p": "Split off the constant part of the exponent."
        },
        {
         "w": "$5 \\cdot 2^x \\cdot 2^{-1}$",
         "r": "Separate the exponent into two powers.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           ""
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$f(x) = \\dfrac52 \\cdot 2^x$",
         "r": "Combine the constants.",
         "m": "A1"
        },
        {
         "k": "The original and the rewritten rule both produce $5$ from the input $1$."
        }
       ],
       "ans": "$\\dfrac52 \\cdot 2^x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$f(x) = 3^{2x+1}$",
       "sol": [
        {
         "p": "Take out the single factor of $3$ and then combine the doubled exponent."
        },
        {
         "w": "$3^{2x} \\cdot 3$",
         "r": "Separate the exponent into two powers.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           ""
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$f(x) = 3 \\cdot 9^x$",
         "r": "Write $3^{2x}$ as a power of $9$.",
         "m": "A1"
        },
        {
         "k": "At the start, $3^{1}$ and $3 \\cdot 9^0$ give the same value $3$."
        }
       ],
       "ans": "$3 \\cdot 9^x$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A shift that is a stretch",
     "stem": "$g(x) = 4 \\cdot 3^x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that the graph of $g$ is also a horizontal translation of the graph of $h(x) = 3^x$, and find the translation.",
       "sol": [
        {
         "p": "Write the coefficient $4$ as a power of $3$."
        },
        {
         "f": "[[plot -4 3 -2 16 | fd 3^x | fn 4*3^x | arr 1.262,4 0,4 | pt 0,4 nw (0, 4) | tag 0.7,4 s ? | step 1 2]]",
         "c": "Dashed: $y = 3^x$. It reaches the height $4$ at $x = \\log_3 4$."
        },
        {
         "w": "$4 = 3^{\\log_3 4}$, so $g(x) = 3^{x + \\log_3 4}$",
         "r": "Combine the two powers.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           ""
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "A translation to the left by $\\log_3 4$ units",
         "r": "Read the sign inside the exponent.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           ""
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "k": "At $x = 0$ the shifted graph gives $3^{\\log_3 4} = 4$, which is $g(0)$."
        }
       ],
       "ans": "Left by $\\log_3 4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $k(x) = 3^{x-2}$ as a vertical dilation of $h(x) = 3^x$.",
       "sol": [
        {
         "p": "Separate the constant in the exponent and keep it as a multiplier."
        },
        {
         "w": "$k(x) = 3^{-2} \\cdot 3^x$",
         "r": "Split the exponent.",
         "m": "M1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           ""
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "w": "A vertical dilation by the factor $\\dfrac19$",
         "r": "Evaluate the constant.",
         "m": "A1"
        },
        {
         "k": "The point at $x = 2$ agrees, since a ninth of $9$ is $1$."
        }
       ],
       "ans": "Factor $\\dfrac19$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "State whether $g$ and $k$ have the same asymptote.",
       "sol": [
        {
         "p": "A dilation or a sideways shift leaves the $x$-axis where it is."
        },
        {
         "w": "Yes, both have $y = 0$",
         "r": "Neither change adds a constant.",
         "m": "A1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           ""
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "k": "Both values are tiny at $x = -20$."
        }
       ],
       "ans": "Yes, $y = 0$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p4-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Change the time unit",
     "stem": "A culture of cells has size $N(t) = 300(8)^{t/6}$, where $t$ is in hours.",
     "hint": "units",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $N(t)$ in the form $300 \\cdot b^t$ with $b$ exact.",
       "sol": [
        {
         "p": "Move the $\\tfrac16$ inside the base."
        },
        {
         "w": "$N(t) = 300 \\left(8^{1/6}\\right)^t$",
         "r": "Rewrite the exponent as a product.",
         "m": "M1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           ""
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "w": "$8^{1/6} = \\left(2^3\\right)^{1/6} = \\sqrt2$, so $N(t) = 300(\\sqrt2)^t$",
         "r": "Write $8$ as a power of $2$.",
         "m": "A1"
        },
        {
         "k": "Two hours of multiplying by $\\sqrt2$ double the culture."
        }
       ],
       "ans": "$300(\\sqrt2)^t$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $N$ in terms of $d$, the time in days, and state the factor of growth for one day.",
       "sol": [
        {
         "p": "One day is $24$ hours, so replace $t$ by $24d$."
        },
        {
         "w": "$N = 300 \\cdot 8^{24d/6} = 300 \\cdot 8^{4d}$",
         "r": "Let $d$ be the number of days, so $t = 24d$.",
         "m": "M1"
        },
        {
         "w": "$8^4 = 4096$, so the factor for one day is $4096$",
         "r": "Work out the factor.",
         "m": "A1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           ""
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "k": "Over $24$ hours there are four blocks of $6$ hours, each multiplying by $8$."
        }
       ],
       "ans": "$300 \\cdot 4096^d$, factor $4096$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "How long does the culture take to double?",
       "sol": [
        {
         "p": "Use the form with base $\\sqrt2$."
        },
        {
         "f": "[[plot -0.6 7 -200 2800 | fn 300*1.41421^x ; 0 6.4 | dots 0,300 2,600 4,1200 6,2400 | xl t (hours) | yl N | step 1 400]]",
         "c": "Each marked point is twice as high as the one before."
        },
        {
         "w": "$(\\sqrt2)^2 = 2$, so it takes $2$ hours",
         "r": "Find the power that gives $2$.",
         "m": "A1"
        },
        {
         "k": "After two hours the culture has gone from $300$ to $600$."
        }
       ],
       "ans": "$2$ hours"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p4-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Two forms, one function",
     "stem": "The function $p(x) = 12 \\cdot 4^{x} - 2^{2x+1}$ can be written as $a \\cdot b^x$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $a$ and $b$.",
       "sol": [
        {
         "p": "Write both terms with the same base so that they are like terms."
        },
        {
         "w": "$2^{2x+1} = 2 \\cdot 4^x$",
         "r": "Rewrite the second term with base $4$.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           ""
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$p(x) = 12 \\cdot 4^x - 2 \\cdot 4^x$",
         "r": "Line up the like powers.",
         "m": "M1"
        },
        {
         "w": "$p(x) = 10 \\cdot 4^x$, so $a = 10$ and $b = 4$",
         "r": "Subtract the coefficients.",
         "m": "A1"
        },
        {
         "k": "Both forms agree at one point, giving $40$ when $x = 1$."
        }
       ],
       "ans": "$a = 10$, $b = 4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Hence solve $p(x) = 5$.",
       "sol": [
        {
         "p": "Divide by the coefficient and write both sides with base $2$."
        },
        {
         "w": "$4^x = \\dfrac12$",
         "r": "Divide both sides by $10$.",
         "m": "M1"
        },
        {
         "f": "[[plot -3 2 -4 40 | fn 10*4^x | ha 5 | pt -0.5,5 nw (?, 5) | step 1 10]]",
         "c": "The graph of $y = 10 \\cdot 4^x$ reaches the height $5$ to the left of the $y$-axis."
        },
        {
         "w": "$x = -\\dfrac12$",
         "r": "Write $4^x = 2^{2x}$ and $\\tfrac12 = 2^{-1}$, then compare.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           ""
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "k": "Putting the root back, ten halves make $5$."
        }
       ],
       "ans": "$x = -\\dfrac12$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A student claims that $12 \\cdot 4^x - 2^{2x+1} = 10 \\cdot 2^x$. Show with one value that the claim is false, and name the mistake.",
       "sol": [
        {
         "p": "Choose a value of $x$ where the two sides are easy to compute."
        },
        {
         "w": "At $x = 1$ the left side is $40$ and the right side is $20$",
         "r": "Compare the two sides.",
         "m": "M1"
        },
        {
         "w": "The student replaced $4^x$ by $2^x$, but $4^x = 2^{2x}$.",
         "r": "Name the wrong step.",
         "m": "R1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           ""
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "k": "The two sides agree only at $x = 0$, where each is $10$."
        }
       ],
       "ans": "False: $40 \\ne 20$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Exponential models from context and data",
   "skills": "2.5",
   "topic": "Modeling",
   "uses": [],
   "goal": "Build an exponential model from two values, a percent change or a data set, and use it to predict.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p2-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A quantity grows by $4\\%$ each year from a start of $1500$. Which models it after $t$ years?",
     "opts": [
      {
       "t": "$1500(0.04)^t$",
       "fb": "That keeps only the growth.",
       "ok": false,
       "y": "Used the rate as the whole multiplier."
      },
      {
       "t": "$1500(1.04)^t$",
       "fb": "Each year multiplies by $1.04$.",
       "ok": true
      },
      {
       "t": "$1500 + 60t$",
       "fb": "That adds the same amount each year.",
       "ok": false,
       "y": "Treated a percent change as linear."
      },
      {
       "t": "$1500(1.4)^t$",
       "fb": "$4\\%$ is $0.04$.",
       "ok": false,
       "y": "Misplaced the decimal point."
      }
     ],
     "sol": [
      {
       "p": "Keep the whole amount and add the percent."
      },
      {
       "f": "[[geo auto 320 100 | poly 0,2 10,2 10,3.2 0,3.2 | name 5,2.6 1500 | poly 0,0 10,0 10,1.2 0,1.2 | name 5,0.6 1500 | part 10,0 10.6,0 10.6,1.2 10,1.2 | tag 10.6,0.6 e 4% more | tag 0,2.6 w start | tag 0,0.6 w next year]]",
       "c": "Each year keeps the whole amount and adds $4\\%$ of it."
      },
      {
       "w": "$1 + 0.04 = 1.04$",
       "r": "Turn the percent into a multiplier.",
       "rules": [
        [
         "Exponential growth",
         "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
         ""
        ]
       ],
       "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
      },
      {
       "k": "After one year the amount is $1560$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A sample decays so that $M(t) = 80(0.5)^{t/12}$, with $t$ in days. What does the $12$ mean?",
     "opts": [
      {
       "t": "The amount falls by $12$ units each day.",
       "fb": "The model is not linear.",
       "ok": false,
       "y": "Took the number for an amount."
      },
      {
       "t": "The amount halves $12$ times a day.",
       "fb": "The time is divided, not multiplied.",
       "ok": false,
       "y": "Read the divisor as a number of halvings per day."
      },
      {
       "t": "The sample is gone after $12$ days.",
       "fb": "Half is still left.",
       "ok": false,
       "y": "Took one half-life for the whole life."
      },
      {
       "t": "The amount halves every $12$ days.",
       "fb": "The exponent reaches $1$ after $12$ days.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find the value of $t$ that makes the exponent equal to $1$."
      },
      {
       "f": "[[plot -3 40 -8 90 | fn 80*0.5^(x/12) ; 0 40 | guide 0,40 12,40 | guide 12,0 12,40 | guide 12,40 24,40 | guide 24,40 24,20 | pt 0,80 ne (0, 80) | pt 12,40 ne (12, 40) | pt 24,20 ne (24, 20) | xl t (days) | yl M | step 4 20]]",
       "c": "The amount halves in the first $12$ days, and again in the next $12$."
      },
      {
       "w": "$\\dfrac{t}{12} = 1$ when $t = 12$, and $M(12) = 40$",
       "r": "Test the time that uses one factor.",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         ""
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "After $24$ days a quarter, $20$, is left."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "An exponential model $y = ab^t$ gives $y = 30$ at $t = 0$ and $y = 45$ at $t = 3$. Which gives $b$?",
     "opts": [
      {
       "t": "$b = \\dfrac{45 - 30}{3}$",
       "fb": "That is a slope.",
       "ok": false,
       "y": "Used the linear rate."
      },
      {
       "t": "$b = \\left(\\dfrac{45}{30}\\right)^{1/3}$",
       "fb": "Three steps multiply by $1.5$.",
       "ok": true
      },
      {
       "t": "$b = \\dfrac{1}{3} \\cdot \\dfrac{45}{30}$",
       "fb": "Roots, not division, undo powers.",
       "ok": false,
       "y": "Divided the factor by the number of steps."
      },
      {
       "t": "$b = \\dfrac{45}{30}$",
       "fb": "That is the factor for three steps.",
       "ok": false,
       "y": "Forgot that there are three steps."
      }
     ],
     "sol": [
      {
       "p": "The ratio of the outputs is $b$ raised to the number of steps."
      },
      {
       "w": "$30b^3 = 45$, so $b^3 = 1.5$",
       "r": "Set up the equation for three steps.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         ""
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "k": "Cubing the base $1.1447$ turns $30$ back into about $45$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A town has $N(t) = 24\\,000 e^{0.018t}$ people, $t$ years after 2020. Which statement is correct?",
     "opts": [
      {
       "t": "The population grows by $432$ people every year.",
       "fb": "Only the first year is near that.",
       "ok": false,
       "y": "Turned a percent change into a fixed amount."
      },
      {
       "t": "The population grows by $18\\%$ each year.",
       "fb": "The rate inside is $0.018$.",
       "ok": false,
       "y": "Read $0.018$ as $18\\%$."
      },
      {
       "t": "The population in 2020 was $e^{0.018}$.",
       "fb": "The value at $t = 0$ is $24\\,000$.",
       "ok": false,
       "y": "Took the multiplier for the start."
      },
      {
       "t": "The population is multiplied by $e^{0.018}$ each year.",
       "fb": "That is about $1.0182$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Rewrite the power as a number raised to $t$."
      },
      {
       "w": "$e^{0.018t} = \\left(e^{0.018}\\right)^t$",
       "r": "Separate the yearly multiplier.",
       "rules": [
        [
         "Continuous growth base",
         "$y = ae^{kt}$, with $k > 0$ for growth and $k < 0$ for decay",
         ""
        ]
       ],
       "y": "$e^{kt} = (e^k)^t$, so $e^k$ is the multiplier for one unit of time."
      },
      {
       "k": "The yearly multiplier $e^{0.018}$ is just over $1.018$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p5-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The exponential regression of a data set is $y = 6.2(1.35)^x$. What does the model predict at $x = 4$, to one decimal place?",
     "opts": [
      {
       "t": "$20.6$",
       "fb": "$6.2 \\times 1.35^4 \\approx 20.6$.",
       "ok": true
      },
      {
       "t": "$27.8$",
       "fb": "That uses five factors.",
       "ok": false,
       "y": "Counted one factor too many."
      },
      {
       "t": "$15.3$",
       "fb": "That uses three factors.",
       "ok": false,
       "y": "Counted one factor too few."
      },
      {
       "t": "$33.5$",
       "fb": "The $4$ is a power, not a factor.",
       "ok": false,
       "y": "Computed $6.2 \\times 1.35 \\times 4$."
      }
     ],
     "sol": [
      {
       "p": "Raise the base to the power first and then multiply."
      },
      {
       "w": "$6.2 \\times 1.35^4 = 6.2 \\times 3.3215 = 20.6$",
       "r": "Substitute $x = 4$.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         ""
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "f": "[[plot -0.6 5.4 -3 32 | fn 6.2*1.35^x ; 0 5.4 | guide 4,0 4,20.6 | guide 0,20.6 4,20.6 | pt 4,20.6 nw (4, 20.6) | step 1 5]]",
       "c": "Go up from $4$ to the curve, then across."
      },
      {
       "k": "The value grows from $6.2$ by about a factor of $3.3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Growth of savings",
     "stem": "Ploy puts $40\\,000$ baht into an account that pays $3.5\\%$ interest each year.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write a model $A(t)$ for the amount after $t$ years.",
       "sol": [
        {
         "p": "Start value times the yearly multiplier to the power of $t$."
        },
        {
         "w": "$A(t) = 40\\,000(1.035)^t$",
         "r": "Let $A$ be the amount in baht after $t$ years.",
         "m": "A1",
         "rules": [
          [
           "Exponential growth",
           "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
           ""
          ]
         ],
         "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
        },
        {
         "w": "The multiplier is $1 + 0.035 = 1.035$.",
         "r": "State where the base comes from.",
         "m": "R1"
        },
        {
         "k": "One year of interest adds $1400$ baht."
        }
       ],
       "ans": "$A(t) = 40\\,000(1.035)^t$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the amount after $8$ years, to the nearest baht.",
       "sol": [
        {
         "p": "Substitute the number of years."
        },
        {
         "f": "[[plot -1 11 -5000 64000 | fn 40000*1.035^x ; 0 11 | guide 8,0 8,52672 | guide 0,52672 8,52672 | pt 8,52672 nw (8, ?) | xl t (years) | yl amount (baht) | step 1 10000]]",
         "c": "Go up from $8$ to the curve, then across."
        },
        {
         "w": "$A(8) = 40\\,000(1.035)^8$",
         "r": "Put $t = 8$ into the model.",
         "m": "M1"
        },
        {
         "w": "$\\approx 52\\,672$ baht",
         "r": "Work out the power on the calculator.",
         "m": "A1"
        },
        {
         "k": "Eight years of at least $1400$ a year give more than $51\\,200$."
        }
       ],
       "ans": "$52\\,672$ baht"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two readings",
     "stem": "The number of users of an app can be modeled by $U(t) = ab^t$, where $t$ is in months. There were $1800$ users at $t = 3$ and $5000$ users at $t = 7$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write two equations that can be used to find $a$ and $b$.",
       "sol": [
        {
         "p": "Each reading gives one equation."
        },
        {
         "w": "$ab^3 = 1800$",
         "r": "Use the reading at month $3$.",
         "m": "A1"
        },
        {
         "w": "$ab^7 = 5000$",
         "r": "Use the reading at month $7$.",
         "m": "A1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           ""
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "k": "The later equation has the larger power and the larger value."
        }
       ],
       "ans": "$ab^3 = 1800$ and $ab^7 = 5000$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $a$ and $b$, to three decimal places.",
       "sol": [
        {
         "p": "Divide the equations so that $a$ cancels."
        },
        {
         "w": "$b^4 = \\dfrac{5000}{1800}$, so $b \\approx 1.291$",
         "r": "Divide and take the fourth root.",
         "m": "M1"
        },
        {
         "w": "$a = \\dfrac{1800}{b^3} \\approx 836.564$",
         "r": "Put the unrounded base into the first equation.",
         "m": "A1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           ""
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "k": "Using the stored values, $ab^7$ returns $5000$."
        }
       ],
       "ans": "$a \\approx 836.564$, $b \\approx 1.291$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Use the model to find the average rate of change in users from $t = 3$ to $t = 10$, with units.",
       "sol": [
        {
         "p": "Find the value at month $10$ and divide the change by the number of months."
        },
        {
         "w": "$U(10) \\approx 10\\,758$",
         "r": "Use the unrounded $a$ and $b$.",
         "m": "M1"
        },
        {
         "f": "[[plot -0.8 11.5 -1000 13000 | fn 836.564*1.291^x ; 0 10.7 | seg 3,1800 10,10758 -- | pt 3,1800 se (3, 1800) | pt 10,10758 nw (10, 10758) | xl t (months) | yl users U | step 1 2000]]",
         "c": "The rate is the slope between the two points."
        },
        {
         "w": "$\\dfrac{10\\,758 - 1800}{7} \\approx 1280$ users per month",
         "r": "Divide the change in users by the change in months.",
         "m": "A1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 3$, $q = 10$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "k": "From month $7$ to month $10$ alone the users more than double."
        }
       ],
       "ans": "About $1280$ users per month"
      }
     ],
     "marks": 6
    },
    {
     "id": "p2-p5-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Fit and predict",
     "stem": "The table shows the number of subscribers, in thousands, of a channel $x$ months after it opened.\n\n$\\begin{array}{c|cccccc} x & 0 & 1 & 2 & 3 & 4 & 5 \\\\ \\hline y & 80 & 97 & 118 & 141 & 172 & 208 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find an exponential regression model, with constants to three decimal places.",
       "sol": [
        {
         "p": "Enter the two lists and choose exponential regression."
        },
        {
         "w": "$y = 80.117(1.210)^x$",
         "r": "In Statistics, choose REG, then EXP.",
         "m": "A1"
        },
        {
         "w": "[[plot -1 6 -20 240 | fn 80.117*1.21008^x ; 0 5 | dots 0,80 1,97 2,118 3,141 4,172 5,208 | step 1 40]]",
         "r": "The curve runs through the points.",
         "m": "R1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           ""
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "k": "At $x = 5$ the model gives about $207.9$, close to the recorded $208$."
        }
       ],
       "ans": "$y = 80.117(1.210)^x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use the model to predict the number of subscribers after $8$ months, and comment on the reliability.",
       "sol": [
        {
         "p": "Substitute, then compare $8$ with the months in the table."
        },
        {
         "w": "$y(8) \\approx 368$ thousand",
         "r": "Substitute $x = 8$.",
         "m": "A1"
        },
        {
         "w": "Less reliable, since $8$ months is outside the data from $0$ to $5$.",
         "r": "Judge the prediction.",
         "m": "R1",
         "rules": [
          [
           "Interpolation and extrapolation",
           "inside the data range: interpolation. Outside: extrapolation",
           ""
          ]
         ],
         "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
        },
        {
         "k": "Three more factors of $1.21$ raise $208$ to about $368$."
        }
       ],
       "ans": "About $368\\,000$, an extrapolation"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Interpret the value $1.210$ in context.",
       "sol": [
        {
         "p": "The base is the factor for one month."
        },
        {
         "w": "The subscribers are multiplied by $1.210$ each month",
         "r": "State the factor per month.",
         "m": "M1"
        },
        {
         "w": "They grow by about $21\\%$ per month",
         "r": "Turn the factor into a percent.",
         "m": "A1",
         "rules": [
          [
           "Exponential growth",
           "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
           ""
          ]
         ],
         "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
        },
        {
         "k": "The first step, $80$ to $97$, is a rise of about $21\\%$."
        }
       ],
       "ans": "About $21\\%$ growth each month"
      }
     ],
     "marks": 6
    },
    {
     "id": "p2-p5-f5",
     "type": "frq",
     "level": "On-level",
     "title": "Continuous growth rate",
     "stem": "The mass of algae in a pond is modeled by $M(t) = 3.2e^{rt}$ kilograms, where $t$ is in weeks and $r$ is the continuous growth rate. After $4$ weeks the mass is $5.1$ kg.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the value of $r$, to three decimal places.",
       "sol": [
        {
         "p": "The starting value is already in the model. One more reading leaves $r$ as the only unknown."
        },
        {
         "w": "$3.2e^{4r} = 5.1$",
         "r": "Substitute $t = 4$ and $M = 5.1$.",
         "m": "M1",
         "rules": [
          [
           "Continuous growth base",
           "$y = ae^{kt}$, with $k > 0$ for growth and $k < 0$ for decay",
           "$a = 3.2$, and $k$ is the rate $r$"
          ]
         ],
         "y": "$e^{kt} = (e^k)^t$, so $e^k$ is the multiplier for one unit of time."
        },
        {
         "h": "Method 1: Graph"
        },
        {
         "w": "Graph $y = 3.2e^{4x}$ and $y = 5.1$",
         "r": "Enter both sides, with $x$ in place of $r$.",
         "m": "M1"
        },
        {
         "w": "$r = 0.117$",
         "r": "Use G-Solv INTSECT and read $x = 0.1165\\ldots$",
         "m": "A1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           ""
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "h": "Method 2: Logarithm"
        },
        {
         "w": "$4r = \\ln\\left(\\dfrac{5.1}{3.2}\\right)$",
         "r": "Divide by $3.2$, then take the natural logarithm of both sides.",
         "m": "M1",
         "rules": [
          [
           "Logarithm undoes exponential",
           "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
           "$b = e$"
          ]
         ],
         "y": "The two functions are inverses, so each cancels the other."
        },
        {
         "w": "$r = 0.117$",
         "r": "Divide by $4$ and round $0.1165\\ldots$",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -1 9 -1 10 | fn 3.2*2.71828^(0.11652x) ; 0 8.5 | pt 0,3.2 nw (0, 3.2) | pt 4,5.1 nw (4, 5.1) | xl t (weeks) | yl M (kg)]]",
         "c": "The model passes through both readings."
        },
        {
         "k": "$3.2e^{4(0.117)} = 3.2e^{0.468}$, which is about $5.11$ kg."
        }
       ],
       "ans": "$r = 0.117$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "By what percent does the mass grow each week?",
       "sol": [
        {
         "p": "$r$ is not the weekly percent. Turn $e^r$ into a multiplier for one week."
        },
        {
         "w": "$e^{0.1165\\ldots} = 1.1235\\ldots$",
         "r": "Find the factor for one step of $t$.",
         "m": "M1",
         "rules": [
          [
           "Continuous growth base",
           "$y = ae^{kt}$, with $k > 0$ for growth and $k < 0$ for decay",
           "one week multiplies the mass by $e^r$"
          ]
         ],
         "y": "$e^{kt} = (e^k)^t$, so $e^k$ is the multiplier for one unit of time."
        },
        {
         "w": "About $12.4\\%$",
         "r": "Subtract $1$ and write the rest as a percent.",
         "m": "A1",
         "rules": [
          [
           "Exponential growth",
           "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
           ""
          ]
         ],
         "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
        },
        {
         "k": "Four weeks at this factor give $1.1236^4 \\approx 1.594$, and $\\dfrac{5.1}{3.2} \\approx 1.594$."
        }
       ],
       "ans": "About $12.4\\%$ each week"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p5-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A warming drink",
     "stem": "A cold drink is left in a room. Its temperature, in degrees Celsius, after $t$ minutes is $D(t) = 27 - 22(0.94)^t$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $D(0)$ and explain what the number $27$ means in context.",
       "sol": [
        {
         "p": "Substitute $0$, then look at what happens after a long time."
        },
        {
         "w": "$D(0) = 27 - 22 = 5$ degrees",
         "r": "Substitute $t = 0$.",
         "m": "A1"
        },
        {
         "w": "$27$ degrees is the room temperature, which the drink approaches.",
         "r": "Explain the horizontal asymptote.",
         "m": "R1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           ""
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "k": "After $200$ minutes the value is just under $27$."
        }
       ],
       "ans": "$5$ degrees; $27$ is the room temperature"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the time at which the drink reaches $20$ degrees.",
       "sol": [
        {
         "p": "Isolate the power, then solve with a graph or a logarithm."
        },
        {
         "f": "[[plot -3 50 -3 32 | fn 27-22*0.94^x ; 0 50 | ha 27 | guide 0,20 18.5,20 | guide 18.5,0 18.5,20 | pt 18.5,20 se (?, 20) | pt 0,5 se (0, 5) | xl t (min) | yl D (°C) | step 5 5]]",
         "c": "Go across from $20$ to the curve, then down."
        },
        {
         "w": "$22(0.94)^t = 7$",
         "r": "Rearrange $27 - 22(0.94)^t = 20$.",
         "m": "M1"
        },
        {
         "w": "$0.94^t = \\dfrac{7}{22}$, so $t = \\dfrac{\\ln(7/22)}{\\ln 0.94}$",
         "r": "Take logarithms of both sides.",
         "m": "M1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           ""
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$t \\approx 18.5$ minutes",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "Putting $18.5$ minutes back gives a temperature of about $20.0$."
        }
       ],
       "ans": "About $18.5$ minutes"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Is $D$ concave up or concave down? Explain what this means for the warming.",
       "sol": [
        {
         "p": "Look at the sign of the coefficient of the power."
        },
        {
         "w": "Concave down, since the coefficient $-22$ is negative",
         "r": "Use the sign of the coefficient.",
         "m": "A1",
         "rules": [
          [
           "Exponential concavity",
           "$ab^x$ with $b > 0$, $b \\ne 1$ is concave up if $a > 0$ and concave down if $a < 0$",
           ""
          ]
         ],
         "y": "Its rate of change is a multiple of $b^x$ that keeps rising when $a > 0$, and a negative $a$ turns the graph over."
        },
        {
         "w": "The drink warms more slowly as time passes.",
         "r": "Put the shape into words.",
         "m": "R1"
        },
        {
         "k": "The rise in the first ten minutes is larger than in the next ten."
        }
       ],
       "ans": "Concave down: it warms ever more slowly"
      }
     ],
     "marks": 7
    },
    {
     "id": "p2-p5-f6",
     "type": "frq",
     "level": "Advanced",
     "title": "Beyond the readings",
     "stem": "A film club had $340$ members $2$ months after it opened and $460$ members $5$ months after it opened.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the average rate of change in the number of members from month $2$ to month $5$, with units.",
       "sol": [
        {
         "p": "Two readings give one rate: the change in members over the change in time."
        },
        {
         "w": "$\\dfrac{460 - 340}{5 - 2}$",
         "r": "Put the readings into the formula.",
         "m": "M1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 2$, $q = 5$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "$40$ members per month",
         "r": "Divide $120$ by $3$ and give the units.",
         "m": "A1"
        },
        {
         "k": "Three months at $40$ a month add the $120$ members."
        }
       ],
       "ans": "$40$ members per month"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use this rate to estimate the number of members after $8$ months.",
       "sol": [
        {
         "p": "Start at the later reading and let the same rate carry on."
        },
        {
         "w": "$460 + 40(8 - 5)$",
         "r": "Add three more months at $40$ members a month.",
         "m": "M1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = 40$, from the point $(5, 460)$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "$580$ members",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "From the first reading it is $6$ months: $340 + 240 = 580$."
        }
       ],
       "ans": "$580$ members"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "The members are in fact modeled by an exponential function $N(t) = ab^t$ through both readings. Without finding $a$ and $b$, find $N(8)$ and say why the estimate in (b) is too low.",
       "sol": [
        {
         "p": "The inputs $2$, $5$ and $8$ are equally spaced, so an exponential function multiplies by the same factor each time."
        },
        {
         "w": "$\\dfrac{460}{340} = 1.3529\\ldots$",
         "r": "Find the factor for $3$ months.",
         "m": "M1",
         "rules": [
          [
           "Linear and exponential change",
           "over equal input steps a linear function adds a fixed amount and an exponential function multiplies by a fixed factor",
           "the factor for a step of $3$ is $\\dfrac{460}{340}$"
          ]
         ],
         "y": "A constant slope adds the same rise each time, while $ab^x$ picks up one more factor of $b$ each time."
        },
        {
         "w": "$N(8) = 460 \\times 1.3529\\ldots \\approx 622$ members",
         "r": "Multiply by the same factor again.",
         "m": "A1"
        },
        {
         "w": "The model is concave up, so its rate after month $5$ is greater than $40$ members per month",
         "r": "Compare the later rate with the average rate on $[2, 5]$.",
         "m": "R1",
         "rules": [
          [
           "Exponential concavity",
           "$ab^x$ with $b > 0$, $b \\ne 1$ is concave up if $a > 0$ and concave down if $a < 0$",
           "$a > 0$"
          ]
         ],
         "y": "Its rate of change is a multiple of $b^x$ that keeps rising when $a > 0$, and a negative $a$ turns the graph over."
        },
        {
         "f": "[[plot -1 10 -50 750 | fn 340*1.3529^((x-2)/3) ; 0 9 | segd 2,340 8,580 | pt 2,340 nw (2, 340) | pt 5,460 nw (5, 460) | pt 8,580 se (8, 580) | pt 8,622.35 nw (8, 622) | step 1 100 | xl t (months) | yl members]]",
         "c": "The dashed line leaves the curve after month $5$."
        },
        {
         "k": "The model gains $162$ members in the last three months, which is more than the $120$ of the straight line."
        }
       ],
       "ans": "About $622$; the model is concave up, so growth speeds up after month $5$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Validating competing models",
   "skills": "2.6",
   "topic": "Modeling",
   "uses": [],
   "goal": "Use residuals and residual plots to decide which model fits, and whether a prediction is too high or too low.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p2-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A residual plot of a linear model shows a clear U shape. What does this suggest?",
     "opts": [
      {
       "t": "The linear model is not suitable.",
       "fb": "A pattern means structure was missed.",
       "ok": true
      },
      {
       "t": "The linear model is very good.",
       "fb": "A good model leaves no shape.",
       "ok": false,
       "y": "Took a neat shape for a good fit."
      },
      {
       "t": "The data are exactly quadratic.",
       "fb": "A U shape hints at a curve but does not prove the type.",
       "ok": false,
       "y": "Claimed more than the plot shows."
      },
      {
       "t": "The residuals are all positive.",
       "fb": "A U shape usually crosses zero.",
       "ok": false,
       "y": "Read the shape as a sign."
      }
     ],
     "sol": [
      {
       "p": "A suitable model leaves residuals scattered around zero with no shape."
      },
      {
       "f": "[[plot -1 8 -5 5 | dots 1,3.5 2,1 3,-1.2 4,-2 5,-1.3 6,0.9 7,3.4 | xl x | yl residual | step 1 1]]",
       "c": "One example of a residual plot with a U shape."
      },
      {
       "w": "A U shape is a pattern, so the model is missing a curve",
       "r": "Read what is left over.",
       "rules": [
        [
         "Residual plot",
         "a model is suitable when its residuals show no pattern",
         ""
        ]
       ],
       "y": "A curve left in the residuals is structure that the model missed."
      },
      {
       "k": "A line through curved data is too low at both ends and too high in the middle."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A model predicts $58$ where the actual value is $63$. What is the residual, and is the model an overestimate or an underestimate there?",
     "opts": [
      {
       "t": "$-5$, underestimate",
       "fb": "The sign is wrong.",
       "ok": false,
       "y": "Kept the right word with the wrong order."
      },
      {
       "t": "$5$, overestimate",
       "fb": "The model is below the actual value.",
       "ok": false,
       "y": "Matched a positive residual with a high model."
      },
      {
       "t": "$-5$, overestimate",
       "fb": "That subtracts in the wrong order.",
       "ok": false,
       "y": "Computed predicted minus actual."
      },
      {
       "t": "$5$, underestimate",
       "fb": "Actual minus predicted is positive.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Residual is actual minus predicted."
      },
      {
       "f": "[[geo auto 200 150 | dot 0,5 | tag 0,5 e actual 63 | dot 0,0 | tag 0,0 e model 58 | arr 0,0 0,5 | tag 0,2.5 w residual ?]]",
       "c": "The actual value is above the prediction."
      },
      {
       "w": "$63 - 58 = 5 > 0$",
       "r": "Subtract the prediction from the actual value.",
       "rules": [
        [
         "Over and under estimates",
         "a positive residual means the model is too low, and a negative residual means it is too high",
         ""
        ]
       ],
       "y": "The residual is actual minus predicted."
      },
      {
       "k": "The prediction $58$ lies below the true $63$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p6-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Two models are fitted to the same data. Which gives the best reason to prefer one of them?",
     "opts": [
      {
       "t": "It has larger predictions.",
       "fb": "Size says nothing about fit.",
       "ok": false,
       "y": "Chose by the size of the outputs."
      },
      {
       "t": "It is the more complicated model.",
       "fb": "Complexity is not accuracy.",
       "ok": false,
       "y": "Thought a harder formula must be better."
      },
      {
       "t": "Its residual plot shows no pattern.",
       "fb": "That is the sign of a suitable form.",
       "ok": true
      },
      {
       "t": "It passes through the first point.",
       "fb": "One point does not show a fit.",
       "ok": false,
       "y": "Judged by one point."
      }
     ],
     "sol": [
      {
       "p": "Judge a model by what it leaves unexplained."
      },
      {
       "w": "Look at the residuals of each model",
       "r": "Compare what is left over.",
       "rules": [
        [
         "Residual plot",
         "a model is suitable when its residuals show no pattern",
         ""
        ]
       ],
       "y": "A curve left in the residuals is structure that the model missed."
      },
      {
       "k": "A pattern in the residuals points to a missing feature."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The residuals of an exponential model at $x = 1, 2, 3, 4$ are $0.4$, $-0.3$, $0.2$, $-0.5$. What can be said?",
     "opts": [
      {
       "t": "The model should be linear.",
       "fb": "Nothing suggests that.",
       "ok": false,
       "y": "Jumped to another type without a pattern."
      },
      {
       "t": "The residuals add to $0$, so it is exact.",
       "fb": "The sum is not $0$, and a small sum is not exactness.",
       "ok": false,
       "y": "Judged by a total."
      },
      {
       "t": "The model is too low everywhere.",
       "fb": "Two residuals are negative.",
       "ok": false,
       "y": "Looked at only one residual."
      },
      {
       "t": "The model looks suitable.",
       "fb": "The signs change with no trend.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Check for a trend or a shape in the signs and sizes."
      },
      {
       "f": "[[plot -1 6 -1 1 | dots 1,0.4 2,-0.3 3,0.2 4,-0.5 | yl residual | step 1 0.5]]",
       "c": "The points jump above and below $0$ with no pattern."
      },
      {
       "w": "Small values with mixed signs and no shape",
       "r": "Describe the pattern.",
       "rules": [
        [
         "Residual plot",
         "a model is suitable when its residuals show no pattern",
         ""
        ]
       ],
       "y": "A curve left in the residuals is structure that the model missed."
      },
      {
       "k": "Every residual is under $1$ in size."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p6-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A model is $y = 40(1.5)^x$. At $x = 3$ the actual value is $128$. What is the residual?",
     "opts": [
      {
       "t": "$135$",
       "fb": "That is the prediction.",
       "ok": false,
       "y": "Gave the model value."
      },
      {
       "t": "$-7$",
       "fb": "$128 - 135 = -7$.",
       "ok": true
      },
      {
       "t": "$7$",
       "fb": "That is predicted minus actual.",
       "ok": false,
       "y": "Subtracted in the wrong order."
      },
      {
       "t": "$-52$",
       "fb": "The model value is $135$, not $180$.",
       "ok": false,
       "y": "Multiplied $40 \\times 1.5$ by $3$."
      }
     ],
     "sol": [
      {
       "p": "Find the prediction, then subtract it from the actual value."
      },
      {
       "f": "[[plot -0.6 4 -15 180 | fn 40*1.5^x | open 3,135 | pt 3,128 se (3, 128) | tag 3,137 nw (3, ?) | step 1 30]]",
       "c": "The open point is on the model. The actual value is a little lower."
      },
      {
       "w": "$40(1.5)^3 = 135$ and $128 - 135 = -7$",
       "r": "Predict, then subtract.",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         ""
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "A negative result means the model is too high."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One residual",
     "stem": "The model $P(t) = 250(1.08)^t$ predicts a population. The actual value at $t = 4$ is $348$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the predicted value at $t = 4$, to one decimal place.",
       "sol": [
        {
         "p": "Substitute $4$ into the model."
        },
        {
         "w": "$P(4) = 250(1.08)^4$",
         "r": "Put $t = 4$ into the model.",
         "m": "M1"
        },
        {
         "w": "$\\approx 340.1$",
         "r": "Work out the power.",
         "m": "A1"
        },
        {
         "k": "Four years of about $20$ a year add a little over $80$ to $250$."
        }
       ],
       "ans": "$340.1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the residual and state whether the model is too high or too low.",
       "sol": [
        {
         "p": "Subtract the prediction from the actual value."
        },
        {
         "w": "$348 - 340.1 = 7.9$",
         "r": "Actual minus predicted.",
         "m": "A1"
        },
        {
         "w": "The model is too low, since the residual is positive.",
         "r": "Read the sign.",
         "m": "A1",
         "rules": [
          [
           "Over and under estimates",
           "a positive residual means the model is too low, and a negative residual means it is too high",
           ""
          ]
         ],
         "y": "The residual is actual minus predicted."
        },
        {
         "k": "The actual value lies above the curve."
        }
       ],
       "ans": "$7.9$; the model underestimates"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Which way is it off?",
     "stem": "The table shows a quantity and the exponential regression model is $y = 950.095(0.803)^x$.\n\n$\\begin{array}{c|cccccc} x & 0 & 1 & 2 & 3 & 4 & 5 \\\\ \\hline y & 950 & 760 & 615 & 490 & 398 & 315 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the error in the model at $x = 3$.",
       "sol": [
        {
         "p": "Predict at $3$ and compare with the table."
        },
        {
         "f": "[[plot -0.6 6 -80 1050 | fn 950.095*0.803^x ; 0 6 | dots 0,950 1,760 2,615 3,490 4,398 5,315 | guide 3,0 3,491.6 | step 1 200]]",
         "c": "The points are very close to the curve, so the error at $x = 3$ is small."
        },
        {
         "w": "Predicted $\\approx 491.6$",
         "r": "Put $x = 3$ into the model.",
         "m": "M1"
        },
        {
         "w": "Error $= 490 - 491.6 = -1.6$",
         "r": "Subtract the prediction from the actual value.",
         "m": "A1"
        },
        {
         "k": "The model is within $2$ units of a value near $500$."
        }
       ],
       "ans": "About $-1.6$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "State whether the model gives an overestimate or an underestimate at $x = 3$.",
       "sol": [
        {
         "p": "Use the sign of the error."
        },
        {
         "w": "Overestimate, since the prediction is above the actual value",
         "r": "Compare the two values.",
         "m": "A1",
         "rules": [
          [
           "Over and under estimates",
           "a positive residual means the model is too low, and a negative residual means it is too high",
           ""
          ]
         ],
         "y": "The residual is actual minus predicted."
        },
        {
         "k": "The curve passes slightly above the recorded $490$."
        }
       ],
       "ans": "Overestimate"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Predict the value at $x = 8$ and give one reason for caution.",
       "sol": [
        {
         "p": "Substitute and then compare with the range of the data."
        },
        {
         "w": "$y \\approx 164$",
         "r": "Substitute $x = 8$.",
         "m": "A1"
        },
        {
         "w": "$x = 8$ lies outside the data, so the trend may not continue.",
         "r": "Give the reason.",
         "m": "R1",
         "rules": [
          [
           "Interpolation and extrapolation",
           "inside the data range: interpolation. Outside: extrapolation",
           ""
          ]
         ],
         "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
        },
        {
         "k": "Three more factors of about $0.8$ cut $315$ roughly in half."
        }
       ],
       "ans": "About $164$, an extrapolation"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p6-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Two residual plots",
     "stem": "A student fits a linear model and then an exponential model to the same data. The residuals are shown.\n\n$\\begin{array}{c|ccccc} x & 1 & 2 & 3 & 4 & 5 \\\\ \\hline \\text{linear} & 6 & -2 & -7 & -3 & 6 \\\\ \\text{exponential} & 0.5 & -0.4 & 0.3 & -0.2 & -0.1 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Describe the pattern in each row.",
       "sol": [
        {
         "p": "Look at the signs and the sizes from left to right."
        },
        {
         "w": "Linear: positive, then negative, then positive, a curved pattern",
         "r": "Describe the first row.",
         "m": "A1"
        },
        {
         "f": "[[plot -0.6 6 -9 9 | dots 1,6 2,-2 3,-7 4,-3 5,6 | open 1,0.5 2,-0.4 3,0.3 4,-0.2 5,-0.1 | yl residual | step 1 3]]",
         "c": "Solid points: the linear model. Open points: the exponential model."
        },
        {
         "w": "Exponential: small values with mixed signs and no clear shape",
         "r": "Describe the second row.",
         "m": "A1",
         "rules": [
          [
           "Residual plot",
           "a model is suitable when its residuals show no pattern",
           ""
          ]
         ],
         "y": "A curve left in the residuals is structure that the model missed."
        },
        {
         "k": "The linear residuals are ten times larger."
        }
       ],
       "ans": "A U shape for linear; scatter for exponential"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which model is more appropriate? Justify your choice.",
       "sol": [
        {
         "p": "Choose the model whose residuals show no structure."
        },
        {
         "w": "The exponential model",
         "r": "Name the better model.",
         "m": "A1"
        },
        {
         "w": "Its residuals have no pattern and are close to $0$, while the linear ones curve.",
         "r": "Give the reason.",
         "m": "R1",
         "rules": [
          [
           "Residual plot",
           "a model is suitable when its residuals show no pattern",
           ""
          ]
         ],
         "y": "A curve left in the residuals is structure that the model missed."
        },
        {
         "k": "A curve in the residuals means the straight line missed the bend."
        }
       ],
       "ans": "The exponential model"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "At $x = 3$ the exponential model predicts $24.7$. Find the actual value.",
       "sol": [
        {
         "p": "Undo the definition of the residual."
        },
        {
         "w": "Actual $=$ predicted $+$ residual",
         "r": "Rearrange the definition.",
         "m": "M1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           ""
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "$24.7 + 0.3 = 25$",
         "r": "Add the residual from the table.",
         "m": "A1"
        },
        {
         "k": "Then $25 - 24.7$ is the listed $0.3$."
        }
       ],
       "ans": "$25$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p2-p6-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Choose between curves",
     "stem": "The table gives the height $h$, in centimeters, of a plant after $w$ weeks.\n\n$\\begin{array}{c|ccccc} w & 1 & 2 & 3 & 4 & 5 \\\\ \\hline h & 3 & 6 & 11 & 18 & 27 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that a quadratic model fits these data exactly.",
       "sol": [
        {
         "p": "Compute the first and second differences."
        },
        {
         "f": "[[geo auto 330 130 | name 0,2 3 | name 3,2 6 | name 6,2 11 | name 9,2 18 | name 12,2 27 | name 1.5,1 3 | name 4.5,1 5 | name 7.5,1 7 | name 10.5,1 9 | seg 0.3,1.75 1.15,1.28 | seg 2.7,1.75 1.85,1.28 | seg 3.3,1.75 4.15,1.28 | seg 5.7,1.75 4.85,1.28 | seg 6.3,1.75 7.15,1.28 | seg 8.7,1.75 7.85,1.28 | seg 9.3,1.75 10.15,1.28 | seg 11.7,1.75 10.85,1.28 | name 3,0 2 | name 6,0 2 | name 9,0 2 | seg 1.8,0.75 2.65,0.28 | seg 4.2,0.75 3.35,0.28 | seg 4.8,0.75 5.65,0.28 | seg 7.2,0.75 6.35,0.28 | seg 7.8,0.75 8.65,0.28 | seg 10.2,0.75 9.35,0.28]]",
         "c": "First differences in the middle row, second differences in the bottom row."
        },
        {
         "w": "First differences $3, 5, 7, 9$",
         "r": "Subtract neighboring heights.",
         "m": "M1"
        },
        {
         "w": "Second differences are all $2$, so the data are quadratic.",
         "r": "State the conclusion.",
         "m": "A1",
         "rules": [
          [
           "Second differences",
           "for equal steps in $x$, constant second differences mean a quadratic",
           ""
          ]
         ],
         "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
        },
        {
         "k": "The formula $w^2 + 2$ reproduces all five heights."
        }
       ],
       "ans": "Constant second differences of $2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The exponential regression is $h = 1.910(1.732)^w$. Find the residual of this model at $w = 5$.",
       "sol": [
        {
         "p": "Predict at $5$ and subtract."
        },
        {
         "f": "[[plot -0.6 6 -3 36 | fd 1.91*1.732^x | dots 1,3 2,6 3,11 4,18 5,27 | guide 5,0 5,29.8 | open 5,29.8 | step 1 5]]",
         "c": "The open point is on the exponential model. The actual value is below it."
        },
        {
         "w": "Predicted $\\approx 29.8$",
         "r": "Put $w = 5$ into the model.",
         "m": "M1"
        },
        {
         "w": "Residual $= 27 - 29.8 = -2.8$",
         "r": "Subtract the prediction from the actual height.",
         "m": "A1"
        },
        {
         "k": "The quadratic model has residual $0$ there."
        }
       ],
       "ans": "About $-2.8$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Compare what the two models predict for $w = 20$, and say which is more believable for a plant.",
       "sol": [
        {
         "p": "Evaluate both and think about how plants grow."
        },
        {
         "w": "Quadratic $402$ cm; exponential about $113\\,000$ cm",
         "r": "Substitute $w = 20$ into each.",
         "m": "M1"
        },
        {
         "w": "Neither is certain, but the quadratic one is far less extreme; growth also slows in real plants.",
         "r": "Judge in context.",
         "m": "R1",
         "rules": [
          [
           "Interpolation and extrapolation",
           "inside the data range: interpolation. Outside: extrapolation",
           ""
          ]
         ],
         "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
        },
        {
         "k": "A height of more than $1$ kilometer is impossible for a small plant."
        }
       ],
       "ans": "$402$ cm and about $113\\,000$ cm; the quadratic is more believable"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Composition of functions",
   "skills": "2.7",
   "topic": "Composition and inverses",
   "uses": [],
   "goal": "Evaluate and build composite functions from formulas, tables and graphs, and take a function apart.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p2-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "If $f(x) = x + 4$ and $g(x) = x^2$, what is $(f \\circ g)(3)$?",
     "opts": [
      {
       "t": "$13$",
       "fb": "$g$ acts first: $9 + 4$.",
       "ok": true
      },
      {
       "t": "$63$",
       "fb": "That is $f(3) \\cdot g(3)$.",
       "ok": false,
       "y": "Multiplied instead of composing."
      },
      {
       "t": "$16$",
       "fb": "That is $f(3) + g(3)$.",
       "ok": false,
       "y": "Added the two outputs."
      },
      {
       "t": "$49$",
       "fb": "That is $g(f(3))$.",
       "ok": false,
       "y": "Applied the outside function first."
      }
     ],
     "sol": [
      {
       "p": "Work from the inside out."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 3 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 f | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
       "c": "$g$ is inside, so it works first."
      },
      {
       "w": "$g(3) = 9$, then $f(9) = 13$",
       "r": "Apply $g$ first and then $f$.",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         ""
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "The formula $x^2 + 4$ at $3$ gives $13$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$f(x) = 2x - 1$ and $g(x) = x^2 + 1$. Which is $g(f(x))$?",
     "opts": [
      {
       "t": "$4x^2 - 4x + 2$",
       "fb": "$(2x - 1)^2 + 1$.",
       "ok": true
      },
      {
       "t": "$4x^2 + 2$",
       "fb": "The middle term is missing.",
       "ok": false,
       "y": "Squared each part of $2x - 1$ separately."
      },
      {
       "t": "$(2x - 1)(x^2 + 1)$",
       "fb": "That is a product.",
       "ok": false,
       "y": "Multiplied the functions."
      },
      {
       "t": "$2x^2 + 1$",
       "fb": "That is $f(g(x))$.",
       "ok": false,
       "y": "Put $g$ inside $f$."
      }
     ],
     "sol": [
      {
       "p": "Replace the input of $g$ with the whole expression $f(x)$."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 f | poly 3.5,0 6.72,0 6.72,1.2 3.5,1.2 | name 5.11,0.6 2x − 1 | arr 6.82,0.6 8.52,0.6 | name 7.67,1.25 g | part 8.62,0 10.22,0 10.22,1.2 8.62,1.2 | name 9.42,0.6 ?]]",
       "c": "Everything that $f$ gives goes into $g$."
      },
      {
       "w": "$(2x - 1)^2 + 1 = 4x^2 - 4x + 2$",
       "r": "Square the bracket in full.",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         ""
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "k": "Following the input $1$ through $f$ and then $g$ gives $2$, as the formula does."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p7-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "The table gives $u$ and $v$.\n\n$\\begin{array}{c|cccc} x & 1 & 2 & 3 & 4 \\\\ \\hline u(x) & 3 & 4 & 1 & 2 \\\\ v(x) & 4 & 3 & 1 & 2 \\end{array}$\n\nWhat is $v(u(2))$?",
     "opts": [
      {
       "t": "$1$",
       "fb": "That is $u(v(2))$.",
       "ok": false,
       "y": "Applied $v$ first and then $u$."
      },
      {
       "t": "$12$",
       "fb": "That is a product.",
       "ok": false,
       "y": "Multiplied $u(2)$ by $v(2)$."
      },
      {
       "t": "$2$",
       "fb": "$u(2) = 4$ and $v(4) = 2$.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "That is $v(2)$.",
       "ok": false,
       "y": "Skipped the inside function."
      }
     ],
     "sol": [
      {
       "p": "Look up the inside value first."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 2 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 u | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 v | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
       "c": "$u$ is inside, so it works first."
      },
      {
       "w": "$u(2) = 4$, then $v(4) = 2$",
       "r": "Read the table twice.",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         ""
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "The row for $u$ gives the input of the row for $v$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "If $h(x) = \\sqrt{3x + 5}$, which pair satisfies $h = f \\circ g$?",
     "opts": [
      {
       "t": "$f(x) = \\sqrt{3x}$, $g(x) = 5$",
       "fb": "That is a constant.",
       "ok": false,
       "y": "Split the sum into separate functions."
      },
      {
       "t": "$f(x) = \\sqrt{x}$, $g(x) = 3x + 5$",
       "fb": "The inside is $3x + 5$.",
       "ok": true
      },
      {
       "t": "$f(x) = \\sqrt x$, $g(x) = 3x$",
       "fb": "The $5$ is lost.",
       "ok": false,
       "y": "Left part of the inside out."
      },
      {
       "t": "$f(x) = 3x + 5$, $g(x) = \\sqrt x$",
       "fb": "That gives $3\\sqrt x + 5$.",
       "ok": false,
       "y": "Swapped the inside and outside."
      }
     ],
     "sol": [
      {
       "p": "Find the last operation; that is the outside function."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 6.72,0 6.72,1.2 3.5,1.2 | name 5.11,0.6 3x + 5 | arr 6.82,0.6 8.52,0.6 | name 7.67,1.25 f | part 8.62,0 13.1,0 13.1,1.2 8.62,1.2 | name 10.86,0.6 √(3x + 5)]]",
       "c": "Name what is done first and what is done last."
      },
      {
       "w": "The square root is applied last, to $3x + 5$",
       "r": "Identify outside and inside.",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         ""
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "Both routes give $\\sqrt8$ when the input is $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p7-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "$f(x) = \\dfrac{1}{x - 2}$ and $g(x) = x^2 - 2$. For which $x$ is $f(g(x))$ undefined?",
     "opts": [
      {
       "t": "$x = \\pm\\sqrt2$",
       "fb": "There the inside is $0$, which $f$ allows.",
       "ok": false,
       "y": "Set the inside to $0$."
      },
      {
       "t": "$x = \\pm 2$",
       "fb": "The inside equals $2$ there.",
       "ok": true
      },
      {
       "t": "$x = 2$ only",
       "fb": "$(-2)^2 - 2$ is also $2$.",
       "ok": false,
       "y": "Forgot the negative root."
      },
      {
       "t": "No values",
       "fb": "The inside can equal $2$.",
       "ok": false,
       "y": "Assumed a composition keeps the domain of the inside."
      }
     ],
     "sol": [
      {
       "p": "$f$ cannot take the input $2$, so find where $g$ gives $2$."
      },
      {
       "w": "$x^2 - 2 = 2$, so $x = \\pm 2$",
       "r": "Solve $g(x) = 2$.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         ""
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "$g(-2) = 2$, and $f(2)$ divides by $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two formulas",
     "stem": "$f(x) = 3x - 2$ and $g(x) = x^2$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(g(2))$ and $g(f(2))$.",
       "sol": [
        {
         "p": "Do the inside function first each time."
        },
        {
         "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 2 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 f | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
         "c": "For $f(g(2))$, $g$ works first."
        },
        {
         "w": "$f(g(2)) = f(4) = 10$",
         "r": "Square, then triple and subtract $2$.",
         "m": "A1"
        },
        {
         "w": "$g(f(2)) = g(4) = 16$",
         "r": "Triple and subtract, then square.",
         "m": "A1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           ""
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "k": "The two answers differ, so the order matters."
        }
       ],
       "ans": "$10$ and $16$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write expressions for $f(g(x))$ and $g(f(x))$.",
       "sol": [
        {
         "p": "Substitute a whole formula for the input."
        },
        {
         "w": "$f(g(x)) = 3x^2 - 2$",
         "r": "Put $x^2$ into $f$.",
         "m": "A1"
        },
        {
         "w": "$g(f(x)) = (3x - 2)^2 = 9x^2 - 12x + 4$",
         "r": "Put $3x - 2$ into $g$.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           ""
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "k": "At $x = 2$ these give $10$ and $16$."
        }
       ],
       "ans": "$3x^2 - 2$ and $9x^2 - 12x + 4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From a graph and a table",
     "stem": "The graph of $f$ is shown, and the table gives $g$.\n\n[[plot -1 7 -1 7 | seg 0,1 2,5 cc | seg 2,5 4,3 cc | seg 4,3 6,6 cc | step 1 1]]\n\n$\\begin{array}{c|ccccc} x & 1 & 3 & 4 & 5 & 6 \\\\ \\hline g(x) & 4 & 6 & 2 & 0 & 3 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(g(1))$ and $g(f(2))$.",
       "sol": [
        {
         "p": "Find the inside value from the table or graph and feed it to the other."
        },
        {
         "w": "$g(1) = 4$, so $f(4) = 3$",
         "r": "Use the table, then the graph.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 7 -1 7 | seg 0,1 2,5 cc | seg 2,5 4,3 cc | seg 4,3 6,6 cc | guide 4,0 4,3 | guide 0,3 4,3 | guide 2,0 2,5 | guide 0,5 2,5 | step 1 1]]",
         "c": "Read $f(4)$ and $f(2)$: go up to the graph, then across."
        },
        {
         "w": "$f(2) = 5$, so $g(5) = 0$",
         "r": "Use the graph, then the table.",
         "m": "A1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           ""
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "k": "Both values exist, so both compositions are defined here."
        }
       ],
       "ans": "$3$ and $0$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find all $x$ in the table with $f(g(x)) = 6$.",
       "sol": [
        {
         "p": "First ask which input of $f$ gives output $6$."
        },
        {
         "w": "$f$ gives the output $6$ only at the input $6$",
         "r": "Read the graph backwards.",
         "m": "M1"
        },
        {
         "w": "$g(x) = 6$ at $x = 3$",
         "r": "Read the table backwards.",
         "m": "A1"
        },
        {
         "k": "Reading forward again, $g(3)$ goes into $f$ and returns $6$."
        }
       ],
       "ans": "$x = 3$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Explain whether $g(f(1))$ is defined by the table.",
       "sol": [
        {
         "p": "Find $f(1)$ on the graph, then look for it among the inputs of $g$."
        },
        {
         "w": "$f(1) = 3$",
         "r": "Read halfway along the first segment.",
         "m": "M1"
        },
        {
         "w": "Yes: $g(3) = 6$, so $g(f(1)) = 6$.",
         "r": "Look up the input $3$.",
         "m": "A1"
        },
        {
         "k": "The input $3$ is listed."
        }
       ],
       "ans": "Defined, equal to $6$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p2-p7-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Money exchange",
     "stem": "A shop takes $p$ baht off a price with a coupon and then adds $7\\%$ tax. For a price $x$ in baht, let $c(x) = x - p$ and $T(x) = 1.07x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $T(c(x))$ and explain what it represents.",
       "sol": [
        {
         "p": "Follow the order in which the price changes."
        },
        {
         "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 c | poly 3.5,0 6.3,0 6.3,1.2 3.5,1.2 | name 4.9,0.6 x − p | arr 6.4,0.6 8.1,0.6 | name 7.25,1.25 T | part 8.2,0 9.8,0 9.8,1.2 8.2,1.2 | name 9,0.6 ?]]",
         "c": "The coupon works first, then the tax."
        },
        {
         "w": "$T(c(x)) = 1.07(x - p)$",
         "r": "Apply the coupon first, then the tax.",
         "m": "A1"
        },
        {
         "w": "It is the amount paid when the coupon is used before tax.",
         "r": "Explain the meaning.",
         "m": "R1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           ""
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "k": "With $x = 500$ and $p = 50$ this gives $481.50$."
        }
       ],
       "ans": "$1.07(x - p)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $c(T(x))$ and find how much more or less the customer pays than in part (a).",
       "sol": [
        {
         "p": "Change the order and subtract the two results."
        },
        {
         "w": "$c(T(x)) = 1.07x - p$",
         "r": "Apply the tax first, then the coupon.",
         "m": "A1"
        },
        {
         "w": "$1.07(x - p) - (1.07x - p) = -0.07p$, so the second way costs $0.07p$ more",
         "r": "Subtract the two amounts.",
         "m": "A1"
        },
        {
         "k": "With $p = 50$ the difference is $3.50$ baht."
        }
       ],
       "ans": "$1.07x - p$; it costs $0.07p$ more"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "For $p = 100$, find the price $x$ at which the customer pays $749$ baht using $T(c(x))$.",
       "sol": [
        {
         "p": "Undo the steps in reverse order."
        },
        {
         "w": "$x - 100 = 700$, so $x = 800$",
         "r": "Divide by $1.07$ and add $100$.",
         "m": "A1"
        },
        {
         "k": "Adding the tax to $700$ baht brings back the $749$ paid."
        }
       ],
       "ans": "$800$ baht"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p7-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Composing back",
     "stem": "$f(x) = \\dfrac{2x + 1}{x - 3}$ and $g(x) = \\dfrac{3x + 1}{x - 2}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $f(g(x)) = x$ for $x \\ne 2$.",
       "sol": [
        {
         "p": "Substitute $g(x)$ into $f$ and clear the small fractions."
        },
        {
         "w": "$f(g(x)) = \\dfrac{2g(x) + 1}{g(x) - 3}$",
         "r": "Put the value into the formula.",
         "m": "M1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           ""
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "w": "Top: $\\dfrac{6x + 2 + x - 2}{x - 2} = \\dfrac{7x}{x - 2}$; bottom: $\\dfrac{3x + 1 - 3x + 6}{x - 2} = \\dfrac{7}{x - 2}$",
         "r": "Use a common denominator.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{7x}{7} = x$",
         "r": "Divide the fractions.",
         "m": "A1"
        },
        {
         "k": "Trying the number three, $g$ gives $10$ and $f$ brings it back."
        }
       ],
       "ans": "$f(g(x)) = x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What does part (a) suggest about $f$ and $g$? State the value of $x$ for which $f$ is undefined and relate it to $g$.",
       "sol": [
        {
         "p": "Two functions that undo each other are inverses."
        },
        {
         "w": "$g$ is the inverse of $f$",
         "r": "Name the relationship.",
         "m": "A1",
         "rules": [
          [
           "Inverse functions",
           "$f(g(x)) = x$ and $g(f(x)) = x$",
           ""
          ]
         ],
         "y": "Each function undoes the other, so doing both brings back the starting number."
        },
        {
         "w": "$f$ is undefined at $x = 3$, and $3$ is never an output of $g$.",
         "r": "Match the excluded input and output.",
         "m": "R1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           ""
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "k": "The equation $\\dfrac{3x + 1}{x - 2} = 3$ leads to $1 = -6$, which is impossible."
        }
       ],
       "ans": "$g = f^{-1}$; $3$ is excluded as a domain value of $f$ and as a range value of $g$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Is $f(f(x)) = x$? Test with $x = 0$.",
       "sol": [
        {
         "p": "Evaluate twice and compare with the input."
        },
        {
         "w": "$f(0) = -\\dfrac13$ and $f\\left(-\\tfrac13\\right) = -\\dfrac{1}{10}$, so no",
         "r": "Apply $f$ twice.",
         "m": "A1"
        },
        {
         "k": "The answer $-0.1$ is not the input $0$."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 8,
   "title": "Inverse functions",
   "skills": "2.8",
   "topic": "Composition and inverses",
   "uses": [],
   "goal": "Find inverses from tables, graphs and formulas, and state the domain and range of an inverse.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p2-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The point $(2, 7)$ is on the graph of a one-to-one function $f$. Which point is on $f^{-1}$?",
     "opts": [
      {
       "t": "$(-2, -7)$",
       "fb": "That is a half turn.",
       "ok": false,
       "y": "Changed both signs."
      },
      {
       "t": "$(2, -7)$",
       "fb": "Only one sign changed.",
       "ok": false,
       "y": "Reflected in the $x$-axis."
      },
      {
       "t": "$\\left(\\dfrac12, \\dfrac17\\right)$",
       "fb": "The inverse is not a reciprocal.",
       "ok": false,
       "y": "Read $f^{-1}$ as $\\tfrac1f$."
      },
      {
       "t": "$(7, 2)$",
       "fb": "The coordinates swap.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The inverse sends outputs back to inputs."
      },
      {
       "f": "[[plot -1 9 -1 9 | grid | dash 1,0 | pt 2,7 n (2, 7) | pt 7,2 e (?, ?)]]",
       "c": "The points are mirror images in the line $y = x$."
      },
      {
       "w": "$f(2) = 7$ means $f^{-1}(7) = 2$",
       "r": "Swap the two coordinates.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "k": "Applying $f$ then $f^{-1}$ returns $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p8-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which function has an inverse that is also a function?",
     "opts": [
      {
       "t": "$g(x) = x^2 + 1$",
       "fb": "Two inputs share an output.",
       "ok": false,
       "y": "Ignored the negative inputs."
      },
      {
       "t": "$h(x) = |x - 1|$",
       "fb": "The V shape repeats outputs.",
       "ok": false,
       "y": "Took a piecewise shape for one-to-one."
      },
      {
       "t": "$k(x) = 5$",
       "fb": "Every input gives the same output.",
       "ok": false,
       "y": "Thought a horizontal line is one-to-one."
      },
      {
       "t": "$f(x) = x^3 + 1$",
       "fb": "No horizontal line meets it twice.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "An inverse function needs each output to come from only one input."
      },
      {
       "w": "$x^3 + 1$ keeps increasing",
       "r": "Use the horizontal line test.",
       "rules": [
        [
         "Horizontal line test",
         "the inverse is a function if no horizontal line meets the graph twice",
         ""
        ]
       ],
       "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
      },
      {
       "f": "[[plot -3 3 -8 10 | fn x^3+1 | ha 4 | dots 1.442,4 | step 1 2]]",
       "c": "Every horizontal line meets the graph of $y = x^3 + 1$ once."
      },
      {
       "k": "$g(1) = g(-1) = 2$, so $g$ fails."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p8-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To find the inverse of $f(x) = 4x - 3$, what should you do first?",
     "opts": [
      {
       "t": "Add $3$ to the whole function",
       "fb": "One step is not enough.",
       "ok": false,
       "y": "Undid only part of the rule."
      },
      {
       "t": "Change the signs: $-4x + 3$",
       "fb": "That is a reflection in the $x$-axis.",
       "ok": false,
       "y": "Confused the inverse with a negative."
      },
      {
       "t": "Write $y = 4x - 3$ and swap $x$ and $y$",
       "fb": "Then solve for $y$.",
       "ok": true
      },
      {
       "t": "Write $f^{-1}(x) = \\dfrac{1}{4x - 3}$",
       "fb": "That is the reciprocal.",
       "ok": false,
       "y": "Treated the inverse as a reciprocal."
      }
     ],
     "sol": [
      {
       "p": "Swapping turns output into input, then solving restores the form $y = \\ldots$"
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.76,0.6 | name 2.73,1.25 × 4 | poly 3.86,0 5.46,0 5.46,1.2 3.86,1.2 | name 4.66,0.6 4x | arr 5.56,0.6 7.62,0.6 | name 6.59,1.25 − 3 | part 7.72,0 10.94,0 10.94,1.2 7.72,1.2 | name 9.33,0.6 4x − 3]]",
       "c": "To go back, undo the last operation first."
      },
      {
       "w": "$x = 4y - 3$, so $y = \\dfrac{x + 3}{4}$",
       "r": "Swap and solve.",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         ""
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "k": "Forward $2 \\to 5$, and the new rule sends $5$ back to $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A one-to-one function $f$ has domain $[1, 9]$ and range $[-4, 2]$. What are the domain and range of $f^{-1}$?",
     "opts": [
      {
       "t": "Domain $\\left[\\tfrac19, 1\\right]$, range $\\left[-\\tfrac14, \\tfrac12\\right]$",
       "fb": "That takes reciprocals.",
       "ok": false,
       "y": "Used the reciprocal idea."
      },
      {
       "t": "Domain $[-2, 4]$, range $[-9, -1]$",
       "fb": "That changes signs.",
       "ok": false,
       "y": "Negated the values."
      },
      {
       "t": "Domain $[1, 9]$, range $[-4, 2]$",
       "fb": "That is $f$ itself.",
       "ok": false,
       "y": "Kept the two sets where they were."
      },
      {
       "t": "Domain $[-4, 2]$, range $[1, 9]$",
       "fb": "They trade places.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Inputs and outputs swap roles."
      },
      {
       "f": "[[plot -6 10 -6 10 | fn -4+6*((x-1)/8)^0.7 ; 1 9 | fd 1+8*((x+4)/6)^1.4286 ; -4 2 | dash 1,0 | dots 1,-4 9,2 -4,1 2,9 | step 2 2]]",
       "c": "One example. The inverse is dashed. The reflection swaps across with up."
      },
      {
       "w": "Old range becomes new domain",
       "r": "Swap the two sets.",
       "rules": [
        [
         "Inverse domain and range",
         "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
         ""
        ]
       ],
       "y": "The inverse runs backwards, so the old outputs are the new inputs."
      },
      {
       "k": "The point $(1, -4)$ would become $(-4, 1)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p8-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "$f(x) = \\dfrac{x + 5}{x - 1}$. Which is $f^{-1}(x)$?",
     "opts": [
      {
       "t": "$\\dfrac{5 - x}{x - 1}$",
       "fb": "The numerator has the wrong sign.",
       "ok": false,
       "y": "Lost a sign when collecting terms."
      },
      {
       "t": "$\\dfrac{x - 5}{x + 1}$",
       "fb": "The swap and solve give a different sign.",
       "ok": false,
       "y": "Changed signs instead of solving."
      },
      {
       "t": "$\\dfrac{x + 5}{x - 1}$",
       "fb": "This function is its own inverse.",
       "ok": true
      },
      {
       "t": "$\\dfrac{x - 1}{x + 5}$",
       "fb": "That is the reciprocal.",
       "ok": false,
       "y": "Flipped the fraction."
      }
     ],
     "sol": [
      {
       "p": "Swap $x$ and $y$, then collect the $y$ terms."
      },
      {
       "w": "$x(y - 1) = y + 5$, so $y(x - 1) = x + 5$",
       "r": "Clear the fraction and factor out $y$.",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         ""
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "k": "The function swaps $3$ and $4$, as a self-inverse should."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "From a table",
     "stem": "The table gives a one-to-one function $f$.\n\n$\\begin{array}{c|ccccc} x & -2 & 0 & 1 & 4 & 6 \\\\ \\hline f(x) & 8 & 5 & 4 & 1 & -3 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f^{-1}(4)$ and $f^{-1}(8)$.",
       "sol": [
        {
         "p": "Look for the given number among the outputs."
        },
        {
         "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 1 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 f | part 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 4]]",
         "c": "$f$ sends $1$ to $4$, so $f^{-1}$ sends $4$ back to $1$."
        },
        {
         "w": "$f^{-1}(4) = 1$",
         "r": "The output $4$ comes from the input $1$.",
         "m": "A1"
        },
        {
         "w": "$f^{-1}(8) = -2$",
         "r": "The output $8$ comes from the input $-2$.",
         "m": "A1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "k": "Running $f$ forward from $1$ and $-2$ gives $4$ and $8$."
        }
       ],
       "ans": "$1$ and $-2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $f^{-1}(f(6))$ and $f(f^{-1}(5))$.",
       "sol": [
        {
         "p": "A function and its inverse undo each other."
        },
        {
         "w": "$f^{-1}(f(6)) = 6$",
         "r": "Going forward and back returns the input.",
         "m": "A1"
        },
        {
         "w": "$f(f^{-1}(5)) = 5$",
         "r": "Going back and forward returns the output.",
         "m": "A1",
         "rules": [
          [
           "Inverse functions",
           "$f(g(x)) = x$ and $g(f(x)) = x$",
           ""
          ]
         ],
         "y": "Each function undoes the other, so doing both brings back the starting number."
        },
        {
         "k": "In the table $f(6) = -3$, and $-3$ points back to $6$."
        }
       ],
       "ans": "$6$ and $5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Sketch an inverse",
     "stem": "The graph of $f$ is shown for $-2 \\le x \\le 3$.\n\n[[plot -4 10 -4 10 | fn 2^x+1 ; -2 3 | pt 0,2 se (0, 2) | pt 1,3 se (1, 3) | step 2 2]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Give two points that lie on the graph of $f^{-1}$.",
       "sol": [
        {
         "p": "Swap the coordinates of known points."
        },
        {
         "w": "$(2, 0)$",
         "r": "From the point $(0, 2)$.",
         "m": "A1"
        },
        {
         "w": "$(3, 1)$",
         "r": "From the point $(1, 3)$.",
         "m": "A1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "k": "The first coordinates are heights of the original curve."
        }
       ],
       "ans": "$(2, 0)$ and $(3, 1)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch the graph of $f^{-1}$.",
       "sol": [
        {
         "p": "Reflect the whole curve in the line $y = x$."
        },
        {
         "w": "[[plot -4 10 -4 10 | fn 2^x+1 ; -2 3 | fn log(x-1)/log(2) ; 1.25 9 | fn x ; -4 10 | pt 2,0 se (2, 0) | pt 3,1 se (3, 1) | step 2 2]]",
         "r": "Draw the mirror image of the curve.",
         "m": "A1",
         "rules": [
          [
           "Inverse graph",
           "the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y = x$",
           ""
          ]
         ],
         "y": "Swapping the two coordinates of a point gives its mirror image in the line $y = x$."
        },
        {
         "w": "Its vertical asymptote is $x = 1$, the mirror of $y = 1$.",
         "r": "State what the asymptote becomes.",
         "m": "A1"
        },
        {
         "k": "The two curves are symmetric about the line $y = x$."
        }
       ],
       "ans": "The reflection, passing through $(2, 0)$ and $(3, 1)$ with asymptote $x = 1$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "State the domain of $f^{-1}$.",
       "sol": [
        {
         "p": "The domain of the inverse is the range of $f$."
        },
        {
         "w": "The values of $f$ run from $\\dfrac54$ to $9$, so the domain is $\\left[\\dfrac54, 9\\right]$",
         "r": "Find the heights at the ends.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           ""
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "k": "At the ends, $f(-2) = 1.25$ and $f(3) = 9$."
        }
       ],
       "ans": "$\\left[\\frac54, 9\\right]$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p8-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Solve for the other letter",
     "stem": "$g(x) = \\sqrt[3]{2x - 5}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $g^{-1}(x)$.",
       "sol": [
        {
         "p": "Swap, then undo the operations from the outside in."
        },
        {
         "w": "$x = \\sqrt[3]{2y - 5}$",
         "r": "Write $y = g(x)$ and swap.",
         "m": "M1",
         "rules": [
          [
           "Finding an inverse",
           "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
           ""
          ]
         ],
         "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
        },
        {
         "w": "$x^3 = 2y - 5$",
         "r": "Cube both sides.",
         "m": "M1"
        },
        {
         "w": "$g^{-1}(x) = \\dfrac{x^3 + 5}{2}$",
         "r": "Add $5$ and halve.",
         "m": "A1"
        },
        {
         "k": "The pair $(16, 3)$ on $g$ reappears reversed on the inverse."
        }
       ],
       "ans": "$\\dfrac{x^3 + 5}{2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $g^{-1}(x) = 0$ and explain what the solution means for $g$.",
       "sol": [
        {
         "p": "Set the inverse to zero and read the pair of values."
        },
        {
         "w": "$x^3 = -5$, so $x = -\\sqrt[3]{5}$",
         "r": "Solve for $x$.",
         "m": "A1"
        },
        {
         "w": "It means $g(0) = -\\sqrt[3]{5}$.",
         "r": "Relate the value to the original function.",
         "m": "R1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "k": "Substituting $0$ into $g$ gives $\\sqrt[3]{-5}$."
        }
       ],
       "ans": "$-\\sqrt[3]{5}$, the value of $g(0)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p8-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Restrict the domain",
     "stem": "$h(x) = (x - 2)^2 + 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why $h$ has no inverse function on all real numbers and choose a largest domain $x \\ge k$ on which it does.",
       "sol": [
        {
         "p": "Find the turning point of the parabola."
        },
        {
         "f": "[[plot -2 6 -1 12 | fd (x-2)^2+3 | fn (x-2)^2+3 ; 2 6 | ha 7 | dots 0,7 4,7 | pt 2,3 s (2, 3) | step 1 2]]",
         "c": "A horizontal line meets the whole graph twice, but the solid half only once."
        },
        {
         "w": "Two inputs on either side of $2$ give the same output, for example $h(1) = h(3) = 4$",
         "r": "Show a repeated output.",
         "m": "R1",
         "rules": [
          [
           "Horizontal line test",
           "the inverse is a function if no horizontal line meets the graph twice",
           ""
          ]
         ],
         "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
        },
        {
         "w": "$k = 2$",
         "r": "Start the domain at the turning point.",
         "m": "A1"
        },
        {
         "k": "To the right of $2$ the parabola only rises."
        }
       ],
       "ans": "Not one-to-one; $k = 2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "With that domain, find $h^{-1}(x)$ and its domain and range.",
       "sol": [
        {
         "p": "Swap and solve, keeping the branch that matches the restriction."
        },
        {
         "w": "$x = (y - 2)^2 + 3$",
         "r": "Swap the letters.",
         "m": "M1",
         "rules": [
          [
           "Finding an inverse",
           "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
           ""
          ]
         ],
         "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
        },
        {
         "w": "$y = 2 + \\sqrt{x - 3}$, choosing the plus sign because $y \\ge 2$",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "w": "Domain $x \\ge 3$, range $y \\ge 2$",
         "r": "Swap the range and domain of $h$.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           ""
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "k": "The point $(5, 12)$ of $h$ comes back as $(12, 5)$."
        }
       ],
       "ans": "$2 + \\sqrt{x - 3}$; domain $[3, \\infty)$, range $[2, \\infty)$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Find the points where the graphs of $h$ and $h^{-1}$ could meet the line $y = x$.",
       "sol": [
        {
         "p": "On $y = x$ a point of $h$ is also a point of the inverse."
        },
        {
         "w": "$(x - 2)^2 + 3 = x$ gives $x^2 - 5x + 7 = 0$, which has no real solutions, so they do not meet it",
         "r": "Use the discriminant.",
         "m": "A1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           ""
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "f": "[[plot -1 11 -1 11 | fn (x-2)^2+3 ; 2 5 | fd 2+sqrt(x-3) ; 3 11 | dash 1,0 | step 1 1]]",
         "c": "The two graphs are mirror images, and neither one reaches the line $y = x$."
        },
        {
         "k": "The discriminant is $25 - 28 = -3$."
        }
       ],
       "ans": "No meeting points"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 9,
   "title": "Logarithmic expressions",
   "skills": "2.9",
   "topic": "Logarithms",
   "uses": [],
   "goal": "Read a logarithm as an exponent, find exact values, and compare sizes on a logarithmic scale.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p2-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equivalent to $\\log_5 125 = 3$?",
     "opts": [
      {
       "t": "$5 \\cdot 3 = 125$",
       "fb": "A logarithm is not a multiplication.",
       "ok": false,
       "y": "Turned the power into a product."
      },
      {
       "t": "$5^3 = 125$",
       "fb": "The logarithm is the exponent.",
       "ok": true
      },
      {
       "t": "$3^5 = 125$",
       "fb": "The base is $5$.",
       "ok": false,
       "y": "Swapped the base and the exponent."
      },
      {
       "t": "$125^3 = 5$",
       "fb": "The result and base are swapped.",
       "ok": false,
       "y": "Read the argument as the base."
      }
     ],
     "sol": [
      {
       "p": "Ask which power of the base gives the argument."
      },
      {
       "w": "$\\log_b c = a$ means $b^a = c$",
       "r": "Match the three parts.",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "Three factors of $5$ multiply to the argument."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p9-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $\\log_2 \\dfrac{1}{8}$?",
     "opts": [
      {
       "t": "$\\dfrac13$",
       "fb": "That exponent gives a root.",
       "ok": false,
       "y": "Confused a reciprocal with a fraction exponent."
      },
      {
       "t": "$-\\dfrac13$",
       "fb": "That is a cube root of one half.",
       "ok": false,
       "y": "Mixed a negative with a root."
      },
      {
       "t": "$3$",
       "fb": "That gives $8$.",
       "ok": false,
       "y": "Ignored the fraction."
      },
      {
       "t": "$-3$",
       "fb": "$2^{-3} = \\tfrac18$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A fraction below $1$ needs a negative power."
      },
      {
       "w": "$2^{-3} = \\dfrac18$",
       "r": "Rewrite the fraction as a power of $2$.",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         ""
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "k": "$2^3 = 8$, and its reciprocal is $\\tfrac18$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p9-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which should you use to find $\\log_9 27$ without a calculator?",
     "opts": [
      {
       "t": "Take $\\sqrt{27}$",
       "fb": "That finds a different number.",
       "ok": false,
       "y": "Guessed a root from the base."
      },
      {
       "t": "Multiply $9 \\times 3$",
       "fb": "That only rebuilds $27$.",
       "ok": false,
       "y": "Looked for a factor instead of a power."
      },
      {
       "t": "Write both $9$ and $27$ as powers of $3$",
       "fb": "Then compare exponents.",
       "ok": true
      },
      {
       "t": "Divide $27$ by $9$",
       "fb": "That gives $3$, which is not the answer.",
       "ok": false,
       "y": "Treated a logarithm as a division."
      }
     ],
     "sol": [
      {
       "p": "Put both numbers on the same base."
      },
      {
       "w": "$9^u = 27$ gives $3^{2u} = 3^3$",
       "r": "Let $u$ be the value of the logarithm and use base $3$.",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         ""
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "Raising $9$ to the power found, $1.5$, returns $27$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p9-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "On a scale where each unit means a factor of $10$, sound A measures $4$ and sound B measures $7$. How many times as strong is B?",
     "opts": [
      {
       "t": "$3$",
       "fb": "That is the difference of the readings.",
       "ok": false,
       "y": "Read the scale as linear."
      },
      {
       "t": "$30$",
       "fb": "That multiplies $3$ by $10$.",
       "ok": false,
       "y": "Multiplied the difference by the base."
      },
      {
       "t": "$\\dfrac74$",
       "fb": "That is a ratio of readings.",
       "ok": false,
       "y": "Divided the readings."
      },
      {
       "t": "$1000$",
       "fb": "Three units are three factors of $10$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Each step on the scale multiplies the quantity by $10$."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 3 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 4 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 5 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 6 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 7 | seg 12,-0.15 12,0.15 | name 12,-0.65 8 | arr 2.4,0.75 4.8,0.75 | name 3.6,1.25 × 10 | arr 4.8,1.9 7.2,1.9 | name 6,2.4 × 10 | dash 4.8,0.75 4.8,1.9 | arr 7.2,3.05 9.6,3.05 | name 8.4,3.55 × 10 | dash 7.2,1.9 7.2,3.05 | dot 2.4,0 | name 2.4,0.7 A | dot 9.6,0 | name 9.6,0.7 B]]",
       "c": "From $4$ to $7$ there are three steps."
      },
      {
       "w": "$10^{7 - 4} = 1000$",
       "r": "Raise the base to the difference.",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "From $4$ to $5$ to $6$ to $7$ is three multiplications."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p9-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which is largest?",
     "opts": [
      {
       "t": "$\\log_3 20$",
       "fb": "It is between $2$ and $3$.",
       "ok": false,
       "y": "Thought a bigger base gives a bigger value."
      },
      {
       "t": "$\\log_{10} 20$",
       "fb": "It is between $1$ and $2$.",
       "ok": false,
       "y": "Picked the familiar base."
      },
      {
       "t": "$\\log_5 20$",
       "fb": "It is between $1$ and $2$.",
       "ok": false,
       "y": "Looked at the base only."
      },
      {
       "t": "$\\log_2 20$",
       "fb": "It is between $4$ and $5$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "For the same number, a smaller base needs a larger exponent."
      },
      {
       "w": "$2^4 = 16 < 20$, while $3^3 = 27 > 20$",
       "r": "Compare powers.",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "$\\log_2 20 \\approx 4.32$ is the largest of the four."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Exact values",
     "stem": "Find each value without a calculator.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\log_3 81$ and $\\log_4 \\dfrac{1}{16}$",
       "sol": [
        {
         "p": "Ask what power of the base gives each number."
        },
        {
         "w": "$\\log_3 81 = 4$",
         "r": "Since $3^4 = 81$.",
         "m": "A1"
        },
        {
         "w": "$\\log_4 \\dfrac1{16} = -2$",
         "r": "Since $4^{-2} = \\dfrac1{16}$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "Both exponents rebuild the arguments."
        }
       ],
       "ans": "$4$ and $-2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\log 1000$ and $\\ln e^5$",
       "sol": [
        {
         "p": "A logarithm with no base written uses $10$, and $\\ln$ uses $e$."
        },
        {
         "w": "$\\log 1000 = 3$",
         "r": "Since $10^3 = 1000$.",
         "m": "A1"
        },
        {
         "w": "$\\ln e^5 = 5$",
         "r": "The logarithm undoes the exponential.",
         "m": "A1",
         "rules": [
          [
           "Logarithm undoes exponential",
           "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
           ""
          ]
         ],
         "y": "The two functions are inverses, so each cancels the other."
        },
        {
         "k": "$10^3$ is $1000$ and $e^5$ has exponent $5$."
        }
       ],
       "ans": "$3$ and $5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Unknown inside",
     "stem": "Solve each equation exactly.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\log_2 x = 5$",
       "sol": [
        {
         "p": "Rewrite as a power."
        },
        {
         "w": "$x = 2^5 = 32$",
         "r": "Turn the logarithm into an exponential statement.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "The argument $32$ is positive, so it is valid.",
         "r": "Check the domain.",
         "m": "R1",
         "rules": [
          [
           "Positive argument",
           "$\\log_b X$ is defined only when $X > 0$",
           ""
          ]
         ],
         "y": "No power of a positive base is zero or negative."
        },
        {
         "k": "The answer satisfies the original equation, since $2$ to the fifth is $32$."
        }
       ],
       "ans": "$32$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\log_x 49 = 2$",
       "sol": [
        {
         "p": "Read the statement as a power with unknown base."
        },
        {
         "w": "$x^2 = 49$",
         "r": "Rewrite in exponential form.",
         "m": "M1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "$x = 7$, since a base must be positive",
         "r": "Reject the negative root.",
         "m": "A1"
        },
        {
         "k": "Squaring the base found returns the argument $49$."
        }
       ],
       "ans": "$7$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$\\log_8 x = -\\dfrac23$",
       "sol": [
        {
         "p": "Rewrite as a power and use the fraction exponent."
        },
        {
         "w": "$x = 8^{-2/3}$",
         "r": "Turn into exponential form.",
         "m": "M1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "$x = \\dfrac14$",
         "r": "Take the cube root, square and reciprocate.",
         "m": "A1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           ""
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "k": "Working back, the cube root of $8$ is $2$ and its reciprocal square is $\\dfrac14$."
        }
       ],
       "ans": "$\\dfrac14$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p2-p9-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Acidity",
     "stem": "The pH of a liquid is $-\\log H$, where $H$ is the hydrogen ion level.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the pH when $H = 10^{-4}$, and $H$ when the pH is $6$.",
       "sol": [
        {
         "p": "Use the logarithm as the exponent of $10$."
        },
        {
         "w": "pH $= -\\log 10^{-4} = 4$",
         "r": "The logarithm of $10^{-4}$ is $-4$.",
         "m": "A1"
        },
        {
         "w": "$H = 10^{-6}$",
         "r": "Set $-\\log H = 6$.",
         "m": "A1",
         "rules": [
          [
           "Logarithm undoes exponential",
           "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
           ""
          ]
         ],
         "y": "The two functions are inverses, so each cancels the other."
        },
        {
         "k": "A larger pH means a smaller level."
        }
       ],
       "ans": "pH $4$; $H = 10^{-6}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A liquid has pH $3$ and another pH $5$. How many times as large is $H$ in the first?",
       "sol": [
        {
         "p": "Turn each pH back into $H$."
        },
        {
         "w": "$H_1 = 10^{-3}$ and $H_2 = 10^{-5}$",
         "r": "Undo the logarithms.",
         "m": "M1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 2 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 3 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 4 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 5 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 6 | seg 12,-0.15 12,0.15 | name 12,-0.65 7 | arr 4.8,0.75 2.4,0.75 | name 3.6,1.25 × 10 | arr 7.2,1.9 4.8,1.9 | name 6,2.4 × 10 | dash 7.2,0.75 7.2,1.9 | dot 2.4,0 | name 2.4,-1.4 pH 3 | dot 7.2,0 | name 7.2,-1.4 pH 5]]",
         "c": "Each step down in pH multiplies $H$ by $10$."
        },
        {
         "w": "$\\dfrac{10^{-3}}{10^{-5}} = 100$",
         "r": "Divide the two levels.",
         "m": "A1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           ""
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "k": "Two units on the scale are two factors of $10$."
        }
       ],
       "ans": "$100$ times"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "What happens to the pH when $H$ is doubled?",
       "sol": [
        {
         "p": "Find the change in $-\\log H$."
        },
        {
         "w": "It falls by $\\log 2 \\approx 0.30$",
         "r": "Subtract $\\log 2$ from the pH.",
         "m": "A1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "k": "Numerically the drop $\\log 2$ is a little over $0.3$ of a unit."
        }
       ],
       "ans": "It drops by about $0.30$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p9-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Trapping a value",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Between which consecutive integers does $\\log_2 50$ lie? Justify your answer.",
       "sol": [
        {
         "p": "Find the powers of $2$ on each side of $50$."
        },
        {
         "w": "$2^5 = 32 < 50 < 64 = 2^6$",
         "r": "Trap the argument between powers.",
         "m": "M1"
        },
        {
         "f": "[[plot -0.6 7 -8 75 | fn 2^x | ha 50 | pt 5,32 se (5, 32) | pt 6,64 nw (6, 64) | guide 5.644,0 5.644,50 | step 1 10]]",
         "c": "The curve $y = 2^x$ reaches the height $50$ between $5$ and $6$."
        },
        {
         "w": "So $5 < \\log_2 50 < 6$",
         "r": "State the bounds.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "The function $\\log_2$ increases, so the order is kept."
        }
       ],
       "ans": "Between $5$ and $6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Given $\\log_2 50 \\approx 5.64$, find $\\log_2 100$ and $\\log_2 12.5$.",
       "sol": [
        {
         "p": "Use doubling and quartering of $50$."
        },
        {
         "w": "$\\log_2 100 = \\log_2 50 + 1 \\approx 6.64$",
         "r": "Doubling adds $1$.",
         "m": "A1"
        },
        {
         "w": "$\\log_2 12.5 = \\log_2 50 - 2 \\approx 3.64$",
         "r": "Dividing by $4$ subtracts $2$.",
         "m": "A1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "k": "$2^{6.64}$ is close to $100$."
        }
       ],
       "ans": "$6.64$ and $3.64$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Explain why $\\log_2 (-8)$ is not a real number.",
       "sol": [
        {
         "p": "Think about what a power of $2$ can be."
        },
        {
         "w": "Every power of $2$ is positive",
         "r": "Say what powers of this base look like.",
         "m": "M1"
        },
        {
         "w": "So no exponent gives $-8$.",
         "r": "Conclude.",
         "m": "R1",
         "rules": [
          [
           "Positive argument",
           "$\\log_b X$ is defined only when $X > 0$",
           ""
          ]
         ],
         "y": "No power of a positive base is zero or negative."
        },
        {
         "k": "The graph of $y = 2^x$ never goes below the axis."
        }
       ],
       "ans": "No power of $2$ is negative"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 10,
   "title": "Inverses of exponential functions",
   "skills": "2.10",
   "topic": "Logarithms",
   "uses": [],
   "goal": "Connect an exponential function with its logarithmic inverse in tables, graphs and formulas.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p2-p10-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is the inverse of $f(x) = 5^x$?",
     "opts": [
      {
       "t": "$f^{-1}(x) = x^5$",
       "fb": "That swaps base and exponent.",
       "ok": false,
       "y": "Mixed up power and exponential."
      },
      {
       "t": "$f^{-1}(x) = \\dfrac{1}{5^x}$",
       "fb": "That is the reciprocal.",
       "ok": false,
       "y": "Took the inverse for a reciprocal."
      },
      {
       "t": "$f^{-1}(x) = \\log_5 x$",
       "fb": "The logarithm with the same base undoes the power.",
       "ok": true
      },
      {
       "t": "$f^{-1}(x) = \\log_x 5$",
       "fb": "The base and argument are swapped.",
       "ok": false,
       "y": "Put the variable in the base."
      }
     ],
     "sol": [
      {
       "p": "Swap $x$ and $y$ in $y = 5^x$ and solve for $y$."
      },
      {
       "w": "$x = 5^y$, so $y = \\log_5 x$",
       "r": "Read the power as a logarithm.",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "f": "[[plot -4 8 -4 8 | fn 5^x ; -4 1.29 | fd ln(x)/ln(5) ; 0.0016 8 | dash 1,0 | step 2 2]]",
       "c": "The inverse is dashed. It is the reflection in the line $y = x$."
      },
      {
       "k": "The point $(1, 5)$ on $f$ becomes $(5, 1)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p10-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$g(x) = \\log_2 x$. Which point lies on the graph of $g^{-1}$?",
     "opts": [
      {
       "t": "$(8, 3)$",
       "fb": "That point is on $g$.",
       "ok": false,
       "y": "Kept the point from the original."
      },
      {
       "t": "$(3, 8)$",
       "fb": "$g(8) = 3$.",
       "ok": true
      },
      {
       "t": "$(3, 6)$",
       "fb": "$2^3$ is $8$, not $6$.",
       "ok": false,
       "y": "Multiplied instead of raising."
      },
      {
       "t": "$(2, 1)$",
       "fb": "That point is on $g$.",
       "ok": false,
       "y": "Read the base as an output."
      }
     ],
     "sol": [
      {
       "p": "Find a point on $g$ and swap its coordinates."
      },
      {
       "f": "[[plot -2 10 -2 10 | fn ln(x)/ln(2) ; 0.25 10 | fd 2^x ; -2 3.32 | dash 1,0 | pt 8,3 se (8, 3) | pt 3,8 w (?, ?) | step 2 2]]",
       "c": "Solid: $y = \\log_2 x$. Dashed: its inverse."
      },
      {
       "w": "$\\log_2 8 = 3$, so the inverse passes through $(3, 8)$",
       "r": "Swap the coordinates.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "k": "$g^{-1}(x) = 2^x$ gives $2^3 = 8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p10-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To show that $f(x) = 2 \\cdot 3^x$ and $g(x) = \\log_3 \\dfrac{x}{2}$ are inverses, which should you compute?",
     "opts": [
      {
       "t": "$f(x) + g(x)$",
       "fb": "A sum says nothing about inverses.",
       "ok": false,
       "y": "Added the functions."
      },
      {
       "t": "$f(g(x))$",
       "fb": "It should simplify to $x$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{1}{f(x)}$",
       "fb": "That is the reciprocal.",
       "ok": false,
       "y": "Confused inverse with reciprocal."
      },
      {
       "t": "$f(x) \\cdot g(x)$",
       "fb": "A product says nothing about inverses.",
       "ok": false,
       "y": "Multiplied the functions."
      }
     ],
     "sol": [
      {
       "p": "Inverses undo each other, so compose them."
      },
      {
       "w": "$f(g(x)) = 2 \\cdot 3^{\\log_3 (x/2)} = x$",
       "r": "Substitute $g$ into $f$.",
       "rules": [
        [
         "Inverse functions",
         "$f(g(x)) = x$ and $g(f(x)) = x$",
         ""
        ]
       ],
       "y": "Each function undoes the other, so doing both brings back the starting number."
      },
      {
       "k": "The round trip $18 \\to 2 \\to 18$ returns the starting input."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p10-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph of $y = 4^x$ has the horizontal asymptote $y = 0$. What does this become for the inverse $y = \\log_4 x$?",
     "opts": [
      {
       "t": "The line $y = x$",
       "fb": "That is the mirror line.",
       "ok": false,
       "y": "Named the mirror instead of the image."
      },
      {
       "t": "No asymptote",
       "fb": "A reflection keeps asymptotes.",
       "ok": false,
       "y": "Thought reflections remove them."
      },
      {
       "t": "The horizontal asymptote $y = 0$",
       "fb": "The inverse is not the same graph.",
       "ok": false,
       "y": "Left the asymptote unchanged."
      },
      {
       "t": "The vertical asymptote $x = 0$",
       "fb": "Reflection swaps the two directions.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Reflect the asymptote in the line $y = x$."
      },
      {
       "w": "$y = 0$ reflects to $x = 0$",
       "r": "Swap the letters in the equation.",
       "rules": [
        [
         "Inverse graph",
         "the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y = x$",
         ""
        ]
       ],
       "y": "Swapping the two coordinates of a point gives its mirror image in the line $y = x$."
      },
      {
       "f": "[[plot -4 8 -4 8 | fn 4^x ; -4 1.5 | fd ln(x)/ln(4) ; 0.004 8 | dash 1,0 | step 2 2]]",
       "c": "The reflection turns a horizontal asymptote into a vertical one."
      },
      {
       "k": "$\\log_4 x$ falls without bound as $x$ nears $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p10-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The inverse of $f(x) = e^{x} + 3$ is:",
     "opts": [
      {
       "t": "$f^{-1}(x) = \\ln x - 3$",
       "fb": "The $3$ is taken after the logarithm.",
       "ok": false,
       "y": "Undid the operations in the wrong order."
      },
      {
       "t": "$f^{-1}(x) = \\ln(x - 3)$",
       "fb": "Undo the $3$ first, then the power.",
       "ok": true
      },
      {
       "t": "$f^{-1}(x) = \\ln x + 3$",
       "fb": "The sign of $3$ must change.",
       "ok": false,
       "y": "Kept the same operation."
      },
      {
       "t": "$f^{-1}(x) = e^{x} - 3$",
       "fb": "That is not an inverse.",
       "ok": false,
       "y": "Only changed the sign of $3$."
      }
     ],
     "sol": [
      {
       "p": "Swap and then peel the operations from the outside."
      },
      {
       "w": "$x - 3 = e^y$, so $y = \\ln(x - 3)$",
       "r": "Subtract $3$ before taking the logarithm.",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         ""
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "f": "[[plot -4 10 -4 10 | fn e^x+3 ; -4 1.94 | fd ln(x-3) ; 3.001 10 | dash 1,0 | ha 3 | vd 3 | step 2 2]]",
       "c": "The asymptote $y = 3$ becomes $x = 3$."
      },
      {
       "k": "Since $f$ sends $0$ to $4$, the inverse should send $4$ back, and $\\ln 1 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Table and inverse",
     "stem": "The table gives $f(x) = 10^x$.\n\n$\\begin{array}{c|cccc} x & -1 & 0 & 1 & 2 \\\\ \\hline f(x) & 0.1 & 1 & 10 & 100 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Make the matching table for $f^{-1}$.",
       "sol": [
        {
         "p": "The inverse swaps the two rows."
        },
        {
         "w": "Inputs $0.1, 1, 10, 100$",
         "r": "Use the old outputs as inputs.",
         "m": "A1"
        },
        {
         "w": "Outputs $-1, 0, 1, 2$",
         "r": "Use the old inputs as outputs.",
         "m": "A1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "k": "Each pair is read in reverse."
        }
       ],
       "ans": "$(0.1, -1), (1, 0), (10, 1), (100, 2)$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write a formula for $f^{-1}(x)$.",
       "sol": [
        {
         "p": "The inverse of a power of $10$ is the common logarithm."
        },
        {
         "w": "$f^{-1}(x) = \\log x$",
         "r": "The logarithm gives the exponent.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "$\\log 100 = 2$ agrees with the table."
        }
       ],
       "ans": "$\\log x$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "State the domain of $f^{-1}$.",
       "sol": [
        {
         "p": "The domain of an inverse is the range of the function."
        },
        {
         "w": "$(0, \\infty)$",
         "r": "Powers of $10$ are always positive.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           ""
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "f": "[[plot -3 11 -3 3 | fn ln(x)/ln(10) ; 0.001 11 | pt 1,0 se (1, 0) | pt 10,1 n (10, 1) | step 1 1]]",
         "c": "The graph of $y = \\log x$ is only to the right of the $y$-axis."
        },
        {
         "k": "No input to $\\log$ may be $0$ or negative."
        }
       ],
       "ans": "$(0, \\infty)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Swap and solve",
     "stem": "$f(x) = 3 \\cdot 2^{x} - 6$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $f^{-1}(x)$.",
       "sol": [
        {
         "p": "Swap, then undo the $-6$, the factor $3$ and the power in that order."
        },
        {
         "w": "$x = 3 \\cdot 2^y - 6$",
         "r": "Write $y = f(x)$ and swap.",
         "m": "M1",
         "rules": [
          [
           "Finding an inverse",
           "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
           ""
          ]
         ],
         "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
        },
        {
         "w": "$2^y = \\dfrac{x + 6}{3}$",
         "r": "Add $6$, then divide by $3$.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}(x) = \\log_2 \\dfrac{x + 6}{3}$",
         "r": "Read the power as a logarithm.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "A matching pair: $f$ takes $1$ to $0$, and the inverse returns $0$ to $1$."
        }
       ],
       "ans": "$\\log_2 \\dfrac{x + 6}{3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the domain of $f^{-1}$ and its vertical asymptote.",
       "sol": [
        {
         "p": "The argument of a logarithm must be positive."
        },
        {
         "w": "$\\dfrac{x + 6}{3} > 0$, so $x > -6$",
         "r": "Solve the inequality for the argument.",
         "m": "A1",
         "rules": [
          [
           "Positive argument",
           "$\\log_b X$ is defined only when $X > 0$",
           ""
          ]
         ],
         "y": "No power of a positive base is zero or negative."
        },
        {
         "f": "[[plot -8 12 -5 5 | fn ln((x+6)/3)/ln(2) ; -5.9 12 | vd -6 | pt -3,0 nw (−3, 0) | step 2 1]]",
         "c": "The graph of $f^{-1}$ exists only to the right of $x = -6$."
        },
        {
         "w": "Vertical asymptote $x = -6$",
         "r": "The argument approaches $0$ there.",
         "m": "A1"
        },
        {
         "k": "The asymptote of $f$ is $y = -6$."
        }
       ],
       "ans": "Domain $(-6, \\infty)$, asymptote $x = -6$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Evaluate $f^{-1}(42)$.",
       "sol": [
        {
         "p": "Put $42$ into the inverse."
        },
        {
         "w": "$\\log_2 16 = 4$",
         "r": "Simplify the argument first.",
         "m": "A1"
        },
        {
         "k": "Running $f$ on the result, $48 - 6$ returns the input $42$."
        }
       ],
       "ans": "$4$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p2-p10-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Draw both",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "On one set of axes, sketch $y = 2^x$, $y = \\log_2 x$ and $y = x$.",
       "sol": [
        {
         "p": "Plot powers of $2$, then swap the coordinates."
        },
        {
         "w": "Points $(0, 1), (1, 2), (2, 4)$ for $2^x$ and $(1, 0), (2, 1), (4, 2)$ for $\\log_2 x$",
         "r": "List matching points.",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "[[plot -4 6 -4 6 | fn 2^x ; -4 2.55 | fn log(x)/log(2) ; 0.07 6 | fn x ; -4 6 | pt 1,2 nw (1, 2) | pt 2,1 se (2, 1) | step 1 1]]",
         "r": "Draw the three graphs.",
         "m": "A1"
        },
        {
         "w": "The two curves are mirror images in $y = x$.",
         "r": "Describe the symmetry.",
         "m": "R1",
         "rules": [
          [
           "Inverse graph",
           "the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y = x$",
           ""
          ]
         ],
         "y": "Swapping the two coordinates of a point gives its mirror image in the line $y = x$."
        },
        {
         "k": "$(2, 4)$ and $(4, 2)$ are reflections of each other."
        }
       ],
       "ans": "The curve $2^x$, its mirror image $\\log_2 x$, and the line $y = x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe how the two graphs differ in their domain, range and asymptotes.",
       "sol": [
        {
         "p": "Swap each feature from one graph to the other."
        },
        {
         "w": "$2^x$: domain all real numbers, range positive, asymptote $y = 0$",
         "r": "Describe the exponential.",
         "m": "A1"
        },
        {
         "w": "$\\log_2 x$: domain positive, range all real numbers, asymptote $x = 0$",
         "r": "Describe the logarithm.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           ""
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "k": "The words domain and range trade places."
        }
       ],
       "ans": "Domain, range and asymptote swap between the two"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p10-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the constants",
     "stem": "The function $g(x) = a \\cdot b^x$ has the inverse $h$, and $h(12) = 1$, $h(48) = 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $a$ and $b$, with $a, b > 0$.",
       "sol": [
        {
         "p": "Turn statements about $h$ into points on $g$."
        },
        {
         "w": "$g(1) = 12$ and $g(3) = 48$",
         "r": "Swap inputs and outputs.",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "$b^2 = 4$, so $b = 2$",
         "r": "Divide the two equations.",
         "m": "M1"
        },
        {
         "w": "$a = 6$",
         "r": "Put $b = 2$ into $ab = 12$.",
         "m": "A1"
        },
        {
         "k": "The values agree with $h(48) = 3$, because $g(3)$ is $48$."
        }
       ],
       "ans": "$a = 6$, $b = 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $h(x)$.",
       "sol": [
        {
         "p": "Solve $x = 6 \\cdot 2^y$ for $y$."
        },
        {
         "w": "$2^y = \\dfrac x6$",
         "r": "Divide both sides by $6$.",
         "m": "M1",
         "rules": [
          [
           "Finding an inverse",
           "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
           ""
          ]
         ],
         "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
        },
        {
         "w": "$h(x) = \\log_2 \\dfrac x6$",
         "r": "Take the logarithm with base $2$.",
         "m": "A1"
        },
        {
         "k": "The formula returns $1$ at the given input $12$."
        }
       ],
       "ans": "$\\log_2 \\dfrac x6$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Solve $h(x) = 5$.",
       "sol": [
        {
         "p": "Use the inverse relationship."
        },
        {
         "w": "$x = g(5) = 192$",
         "r": "Apply $g$ to both sides.",
         "m": "A1",
         "rules": [
          [
           "Inverse functions",
           "$f(g(x)) = x$ and $g(f(x)) = x$",
           ""
          ]
         ],
         "y": "Each function undoes the other, so doing both brings back the starting number."
        },
        {
         "k": "Undoing the answer, $192 \\div 6$ is $32$, whose logarithm is $5$."
        }
       ],
       "ans": "$192$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 11,
   "title": "Logarithmic functions",
   "skills": "2.11",
   "topic": "Logarithms",
   "uses": [],
   "goal": "Describe the domain, range, asymptote, limits and shape of logarithmic functions and their transformations.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p2-p11-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the domain of $f(x) = \\ln(x - 4)$?",
     "opts": [
      {
       "t": "All real numbers",
       "fb": "Only positive arguments are allowed.",
       "ok": false,
       "y": "Forgot the restriction."
      },
      {
       "t": "$(-4, \\infty)$",
       "fb": "The shift is to the right.",
       "ok": false,
       "y": "Read the sign the wrong way."
      },
      {
       "t": "$(4, \\infty)$",
       "fb": "The argument $x - 4$ must be positive.",
       "ok": true
      },
      {
       "t": "$[4, \\infty)$",
       "fb": "$\\ln 0$ is not defined.",
       "ok": false,
       "y": "Included the endpoint."
      }
     ],
     "sol": [
      {
       "p": "Set the argument greater than $0$."
      },
      {
       "w": "$x - 4 > 0$, so $x > 4$",
       "r": "Solve the inequality.",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         ""
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "f": "[[plot -1 12 -4 4 | fn ln(x-4) ; 4.018 12 | vd 4 | pt 5,0 se (5, 0)]]",
       "c": "The graph exists only to the right of $x = 4$."
      },
      {
       "k": "At $x = 5$ the value is $\\ln 1 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p11-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which describes the graph of $y = \\log_3 x$?",
     "opts": [
      {
       "t": "Increasing and concave down",
       "fb": "It rises ever more slowly.",
       "ok": true
      },
      {
       "t": "Increasing and concave up",
       "fb": "That is $3^x$.",
       "ok": false,
       "y": "Swapped with the exponential."
      },
      {
       "t": "Increasing with a horizontal asymptote",
       "fb": "Its asymptote is vertical.",
       "ok": false,
       "y": "Kept the asymptote of the exponential."
      },
      {
       "t": "Decreasing and concave down",
       "fb": "It rises.",
       "ok": false,
       "y": "Misread the direction."
      }
     ],
     "sol": [
      {
       "p": "Reflect the graph of $3^x$ in the line $y = x$."
      },
      {
       "f": "[[plot -1 11 -3 4 | fn ln(x)/ln(3) ; 0.037 11 | pt 1,0 se (1, 0) | pt 3,1 se (3, 1) | pt 9,2 se (9, 2)]]",
       "c": "Each step up takes three times as much $x$."
      },
      {
       "w": "Values rise by $1$ each time $x$ triples",
       "r": "Look at equal ratios.",
       "rules": [
        [
         "Logarithm graph",
         "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
         ""
        ]
       ],
       "y": "It is the reflection of an exponential graph in the line $y = x$."
      },
      {
       "k": "The points $(1, 0), (3, 1), (9, 2)$ need wider and wider steps in $x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p11-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which is $\\displaystyle\\lim_{x \\to 0^{+}} \\log_2 x$?",
     "opts": [
      {
       "t": "$0$",
       "fb": "$\\log_2 1 = 0$, not the limit at $0$.",
       "ok": false,
       "y": "Read the zero of the function as the limit."
      },
      {
       "t": "It does not exist on the right",
       "fb": "The graph runs down toward the axis.",
       "ok": false,
       "y": "Thought the function stops."
      },
      {
       "t": "$-\\infty$",
       "fb": "Ever smaller arguments need ever more negative exponents.",
       "ok": true
      },
      {
       "t": "$\\infty$",
       "fb": "That is the limit as $x \\to \\infty$.",
       "ok": false,
       "y": "Used the other end."
      }
     ],
     "sol": [
      {
       "p": "Test a tiny positive number."
      },
      {
       "w": "$\\log_2 \\dfrac{1}{1024} = -10$",
       "r": "Choose powers of $2$ near $0$.",
       "rules": [
        [
         "Logarithm graph",
         "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
         ""
        ]
       ],
       "y": "It is the reflection of an exponential graph in the line $y = x$."
      },
      {
       "f": "[[plot -1 9 -6 4 | fn ln(x)/ln(2) ; 0.016 9 | pt 1,0 se (1, 0) | step 1 2]]",
       "c": "Close to the $y$-axis the graph drops without end."
      },
      {
       "k": "Each halving lowers the value by $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p11-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The table comes from a logarithmic function. What is the missing value?\n\n$\\begin{array}{c|cccc} x & 2 & 6 & 18 & 54 \\\\ \\hline y & 5 & 8 & 11 & ? \\end{array}$",
     "opts": [
      {
       "t": "$33$",
       "fb": "That triples $11$.",
       "ok": false,
       "y": "Applied the ratio of the inputs to the outputs."
      },
      {
       "t": "$15$",
       "fb": "The step is $3$, not $4$.",
       "ok": false,
       "y": "Guessed the step."
      },
      {
       "t": "$14$",
       "fb": "Each tripling adds $3$.",
       "ok": true
      },
      {
       "t": "$22$",
       "fb": "That doubles $11$.",
       "ok": false,
       "y": "Doubled the last value."
      }
     ],
     "sol": [
      {
       "p": "Inputs are multiplied by $3$ each time, so outputs should add a fixed amount."
      },
      {
       "f": "[[geo auto 320 130 | name 0,2 2 | name 3,2 6 | name 6,2 18 | name 9,2 54 | tag 1.5,2 n × 3 | tag 4.5,2 n × 3 | tag 7.5,2 n × 3 | name 0,0 5 | name 3,0 8 | name 6,0 11 | name 9,0 ? | tag 1.5,0 s + 3 | tag 4.5,0 s + 3 | tag 7.5,0 s + 3 | arr 0.7,2 2.3,2 | arr 3.7,2 5.3,2 | arr 6.7,2 8.3,2 | arr 0.7,0 2.3,0 | arr 3.7,0 5.3,0 | arr 6.7,0 8.3,0 | tag -0.8,2 w x | tag -0.8,0 w y]]",
       "c": "Multiplying $x$ by $3$ adds $3$ to $y$."
      },
      {
       "w": "$11 + 3 = 14$",
       "r": "Keep the same difference.",
       "rules": [
        [
         "Ratios in and steps out",
         "a logarithmic function adds a fixed amount each time the input is multiplied by a fixed factor",
         ""
        ]
       ],
       "y": "This is the exponential pattern read backwards."
      },
      {
       "k": "The differences $3, 3, 3$ are constant."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p11-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "$g(x) = -\\log_2(x + 1)$. Which is true?",
     "opts": [
      {
       "t": "Decreasing with vertical asymptote $x = 1$",
       "fb": "The shift is to the left.",
       "ok": false,
       "y": "Read the shift the wrong way."
      },
      {
       "t": "Increasing with vertical asymptote $x = -1$",
       "fb": "The sign reverses the direction.",
       "ok": false,
       "y": "Ignored the negative sign."
      },
      {
       "t": "Decreasing with vertical asymptote $x = -1$",
       "fb": "The negative sign flips the graph.",
       "ok": true
      },
      {
       "t": "Increasing with vertical asymptote $x = 0$",
       "fb": "Both features are wrong.",
       "ok": false,
       "y": "Used the parent graph."
      }
     ],
     "sol": [
      {
       "p": "Apply the shift and then the reflection to the parent graph."
      },
      {
       "w": "Shift left $1$, reflect in the $x$-axis",
       "r": "Read the two changes.",
       "rules": [
        [
         "Reflection in the x-axis",
         "$y = -f(x)$",
         ""
        ]
       ],
       "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
      },
      {
       "f": "[[plot -3 8 -4 5 | fn -ln(x+1)/ln(2) ; -0.969 8 | vd -1 | pt 0,0 ne (0, 0)]]",
       "c": "The graph falls and has the asymptote $x = -1$."
      },
      {
       "k": "Plotting two points, the graph goes from $0$ down to $-1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A parent graph",
     "stem": "$f(x) = \\log_2 x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the domain, range and vertical asymptote of $f$.",
       "sol": [
        {
         "p": "Recall what the graph of a logarithm does."
        },
        {
         "w": "Domain $(0, \\infty)$ and range all real numbers",
         "r": "Read the parent graph.",
         "m": "A1"
        },
        {
         "w": "Vertical asymptote $x = 0$",
         "r": "The values fall without bound near $0$.",
         "m": "A1",
         "rules": [
          [
           "Logarithm graph",
           "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
           ""
          ]
         ],
         "y": "It is the reflection of an exponential graph in the line $y = x$."
        },
        {
         "k": "The function accepts $0.001$ but not $0$."
        }
       ],
       "ans": "$(0, \\infty)$, all reals, $x = 0$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch the graph, marking the points where $x = 1$, $2$ and $4$.",
       "sol": [
        {
         "p": "Each doubling of $x$ adds one to the value."
        },
        {
         "w": "$(1, 0), (2, 1), (4, 2)$",
         "r": "Work out the three values.",
         "m": "A1"
        },
        {
         "w": "[[plot -1 8 -4 4 | fn log(x)/log(2) ; 0.07 8 | pt 1,0 se (1, 0) | pt 2,1 se (2, 1) | pt 4,2 se (4, 2) | va 0 | step 1 1]]",
         "r": "Draw a rising curve that hugs the axis on the left.",
         "m": "A1",
         "rules": [
          [
           "Logarithm graph",
           "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
           ""
          ]
         ],
         "y": "It is the reflection of an exponential graph in the line $y = x$."
        },
        {
         "k": "The curve flattens as $x$ grows."
        }
       ],
       "ans": "A rising curve through $(1,0)$, $(2,1)$, $(4,2)$ with asymptote $x = 0$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Transformed",
     "stem": "$h(x) = 2\\log_3(x - 1) + 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the domain and the equation of the vertical asymptote.",
       "sol": [
        {
         "p": "The argument must be positive."
        },
        {
         "w": "$x > 1$",
         "r": "Solve $x - 1 > 0$.",
         "m": "A1",
         "rules": [
          [
           "Positive argument",
           "$\\log_b X$ is defined only when $X > 0$",
           ""
          ]
         ],
         "y": "No power of a positive base is zero or negative."
        },
        {
         "w": "$x = 1$",
         "r": "The argument approaches $0$ there.",
         "m": "A1"
        },
        {
         "k": "The shift is $1$ to the right."
        }
       ],
       "ans": "Domain $(1, \\infty)$, asymptote $x = 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\displaystyle\\lim_{x \\to 1^{+}} h(x)$ and $\\displaystyle\\lim_{x \\to \\infty} h(x)$.",
       "sol": [
        {
         "p": "The logarithm falls without bound near its asymptote and grows without bound far away."
        },
        {
         "w": "$-\\infty$ near $1$",
         "r": "The argument approaches $0$.",
         "m": "A1"
        },
        {
         "w": "$\\infty$ for large $x$",
         "r": "The logarithm keeps growing, slowly.",
         "m": "A1",
         "rules": [
          [
           "Logarithm graph",
           "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
           ""
          ]
         ],
         "y": "It is the reflection of an exponential graph in the line $y = x$."
        },
        {
         "k": "$h(1.001) = 2\\log_3 0.001 + 4$ is already below $-8$."
        }
       ],
       "ans": "$-\\infty$ and $\\infty$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the $x$-intercept of $h$.",
       "sol": [
        {
         "p": "Set the output to $0$ and undo each operation."
        },
        {
         "w": "$\\log_3(x - 1) = -2$",
         "r": "Solve for the logarithm.",
         "m": "M1"
        },
        {
         "w": "$x = 1 + \\dfrac19 = \\dfrac{10}{9}$",
         "r": "Rewrite as a power.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "f": "[[plot -1 9 -6 10 | fn 2*ln(x-1)/ln(3)+4 ; 1.005 9 | vd 1 | pt 1.111,0 se (10/9, 0) | step 1 2]]",
         "c": "The graph crosses the $x$-axis very close to its asymptote."
        },
        {
         "k": "The zero is confirmed since a ninth is three to the power $-2$."
        }
       ],
       "ans": "$\\dfrac{10}{9}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p2-p11-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Read a graph",
     "stem": "The graph of $k(x) = a + \\log_2(x - c)$ has the vertical asymptote $x = -2$ and passes through $(0, 4)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $c$ and $a$.",
       "sol": [
        {
         "p": "The asymptote gives $c$ and the point gives $a$."
        },
        {
         "w": "$c = -2$, so $k(x) = a + \\log_2(x + 2)$",
         "r": "Match the asymptote.",
         "m": "A1",
         "rules": [
          [
           "Positive argument",
           "$\\log_b X$ is defined only when $X > 0$",
           ""
          ]
         ],
         "y": "No power of a positive base is zero or negative."
        },
        {
         "w": "$4 = a + \\log_2 2$, so $a = 3$",
         "r": "Substitute the point.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "The curve passes through the given point, height $4$ at $0$."
        }
       ],
       "ans": "$c = -2$, $a = 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $k(x) = 6$.",
       "sol": [
        {
         "p": "Isolate the logarithm and rewrite it."
        },
        {
         "f": "[[plot -4 9 -3 8 | fn 3+ln(x+2)/ln(2) ; -1.985 9 | vd -2 | pt 0,4 se (0, 4) | guide 0,6 6,6 | guide 6,0 6,6 | pt 6,6 nw (?, 6) | step 1 1]]",
         "c": "Go across from $6$ to the curve, then down."
        },
        {
         "w": "$\\log_2(x + 2) = 3$",
         "r": "Subtract $3$.",
         "m": "M1"
        },
        {
         "w": "$x = 6$",
         "r": "Write $x + 2 = 8$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "The argument $8$ is indeed $2$ cubed."
        }
       ],
       "ans": "$6$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Explain whether the graph of $k$ is concave up or down.",
       "sol": [
        {
         "p": "Compare the rises over equal steps."
        },
        {
         "w": "From $x = 0$ to $2$ the rise is $1$, and from $2$ to $4$ it is about $0.58$",
         "r": "Compare equal steps in $x$.",
         "m": "M1"
        },
        {
         "w": "The rises shrink, so the graph is concave down.",
         "r": "Name the concavity.",
         "m": "A1",
         "rules": [
          [
           "Concavity",
           "concave up: the rate of change is increasing; concave down: the rate of change is decreasing",
           ""
          ]
         ],
         "y": "The graph bends upward when each step up is bigger than the one before it, and downward when each step up is smaller."
        },
        {
         "k": "The rate of change keeps falling."
        }
       ],
       "ans": "Concave down"
      }
     ],
     "marks": 6
    },
    {
     "id": "p2-p11-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Compare two",
     "stem": "$p(x) = \\ln x$ and $q(x) = \\ln(x^2)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the domain of each function.",
       "sol": [
        {
         "p": "The argument of each logarithm must be positive."
        },
        {
         "w": "$p$: $x > 0$",
         "r": "The argument is $x$.",
         "m": "A1"
        },
        {
         "w": "$q$: $x \\ne 0$",
         "r": "$x^2$ is positive for every nonzero $x$.",
         "m": "A1",
         "rules": [
          [
           "Positive argument",
           "$\\log_b X$ is defined only when $X > 0$",
           ""
          ]
         ],
         "y": "No power of a positive base is zero or negative."
        },
        {
         "k": "$q(-3) = \\ln 9$ exists, but $p(-3)$ does not."
        }
       ],
       "ans": "$(0, \\infty)$ and all $x \\ne 0$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A student says $q(x) = 2p(x)$ for all $x$ in the domain of $q$. Correct the statement.",
       "sol": [
        {
         "p": "Check what the power law needs."
        },
        {
         "w": "$\\ln(x^2) = 2\\ln x$ only when $x > 0$",
         "r": "State the condition.",
         "m": "M1"
        },
        {
         "w": "For all $x \\ne 0$, $q(x) = 2\\ln|x|$.",
         "r": "Write the corrected form.",
         "m": "A1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           ""
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "k": "At $x = -3$, $2\\ln 3$ equals $\\ln 9$."
        }
       ],
       "ans": "$q(x) = 2\\ln|x|$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Sketch the graph of $q$.",
       "sol": [
        {
         "p": "Draw $2\\ln x$ and then reflect it in the $y$-axis."
        },
        {
         "w": "$q$ is even, since $q(-x) = q(x)$",
         "r": "Check the symmetry.",
         "m": "M1",
         "rules": [
          [
           "Even function",
           "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
           ""
          ]
         ],
         "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
        },
        {
         "w": "[[plot -6 6 -6 5 | fn 2*ln(x) ; 0.08 6 | fn 2*ln(-x) ; -6 -0.08 | va 0 | step 2 1]]",
         "r": "Draw both branches.",
         "m": "A1"
        },
        {
         "k": "Both branches fall toward $-\\infty$ at $0$."
        }
       ],
       "ans": "Two mirror-image branches with asymptote $x = 0$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 12,
   "title": "Logarithmic function manipulation",
   "skills": "2.12",
   "topic": "Logarithms",
   "uses": [],
   "goal": "Expand, condense and change the base of logarithms, and see a dilation inside as a shift.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p2-p12-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equal to $\\log(5x)$?",
     "opts": [
      {
       "t": "$5\\log x$",
       "fb": "That is $\\log(x^5)$.",
       "ok": false,
       "y": "Treated a factor as an exponent."
      },
      {
       "t": "$\\log 5 + \\log x$",
       "fb": "A product inside becomes a sum.",
       "ok": true
      },
      {
       "t": "$\\log 5 \\cdot \\log x$",
       "fb": "That is a product of logarithms.",
       "ok": false,
       "y": "Turned the product law around."
      },
      {
       "t": "$\\log 5 + x$",
       "fb": "The logarithm applies to $x$ too.",
       "ok": false,
       "y": "Took only one logarithm."
      }
     ],
     "sol": [
      {
       "p": "Use the law that splits a product."
      },
      {
       "w": "$\\log(5x) = \\log 5 + \\log x$",
       "r": "Split the two factors.",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         ""
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "k": "At $x = 2$ both equal $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p12-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is equal to $\\ln\\dfrac{a}{b^2}$?",
     "opts": [
      {
       "t": "$(\\ln a - \\ln b)^2$",
       "fb": "The square belongs to $b$ only.",
       "ok": false,
       "y": "Squared the whole expression."
      },
      {
       "t": "$\\dfrac{\\ln a}{2\\ln b}$",
       "fb": "A quotient inside is not a quotient outside.",
       "ok": false,
       "y": "Kept the fraction form."
      },
      {
       "t": "$\\ln a + 2\\ln b$",
       "fb": "The power is in the denominator.",
       "ok": false,
       "y": "Added where the quotient subtracts."
      },
      {
       "t": "$\\ln a - 2\\ln b$",
       "fb": "Divide gives a difference, a power gives a factor.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Split the quotient first and then bring the power down."
      },
      {
       "w": "$\\ln a - \\ln(b^2) = \\ln a - 2\\ln b$",
       "r": "Use both laws in turn.",
       "rules": [
        [
         "Quotient law of logarithms",
         "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
         ""
        ]
       ],
       "y": "Dividing powers of $b$ subtracts their exponents."
      },
      {
       "k": "With $a = e$ and $b = e$ both give $-1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p12-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To write $\\log_4 30$ using a calculator that only has $\\ln$, what should you compute?",
     "opts": [
      {
       "t": "$\\ln 30 - \\ln 4$",
       "fb": "That is $\\ln 7.5$.",
       "ok": false,
       "y": "Used the quotient law."
      },
      {
       "t": "$\\dfrac{\\ln 4}{\\ln 30}$",
       "fb": "That is $\\log_{30} 4$.",
       "ok": false,
       "y": "Flipped the two logarithms."
      },
      {
       "t": "$\\dfrac{\\ln 30}{\\ln 4}$",
       "fb": "This is the change of base.",
       "ok": true
      },
      {
       "t": "$\\ln \\dfrac{30}{4}$",
       "fb": "That is the same error.",
       "ok": false,
       "y": "Divided inside one logarithm."
      }
     ],
     "sol": [
      {
       "p": "The base goes underneath."
      },
      {
       "w": "$\\log_4 30 = \\dfrac{\\ln 30}{\\ln 4}$",
       "r": "Apply the change of base.",
       "rules": [
        [
         "Change of base",
         "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
         ""
        ]
       ],
       "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
      },
      {
       "k": "The value is between $2$ and $3$, since $16 < 30 < 64$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p12-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph of $y = \\log_2(8x)$ is the graph of $y = \\log_2 x$ moved how?",
     "opts": [
      {
       "t": "Up $8$ units",
       "fb": "$\\log_2 8 = 3$.",
       "ok": false,
       "y": "Used the factor instead of its logarithm."
      },
      {
       "t": "Right $8$ units",
       "fb": "The $8$ multiplies, it is not subtracted.",
       "ok": false,
       "y": "Read a factor as a shift."
      },
      {
       "t": "Left $3$ units",
       "fb": "The change is vertical.",
       "ok": false,
       "y": "Moved sideways instead of up."
      },
      {
       "t": "Up $3$ units",
       "fb": "$\\log_2(8x) = 3 + \\log_2 x$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Split the product and see what is added."
      },
      {
       "f": "[[plot -1 9 -4 7 | fd ln(x)/ln(2) ; 0.0625 9 | fn ln(8*x)/ln(2) ; 0.0078 9 | arr 4,2 4,5 | dots 1,0 1,3 4,2 | tag 4,3.5 e ? | step 1 1]]",
       "c": "Dashed: $y = \\log_2 x$. Every point moves up by the same amount."
      },
      {
       "w": "$\\log_2(8x) = \\log_2 8 + \\log_2 x$",
       "r": "Separate the constant.",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         ""
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "k": "At $x = 1$ the new value is $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p12-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which is equal to $2\\log_3 x - \\log_3 y + 1$?",
     "opts": [
      {
       "t": "$\\log_3 \\dfrac{x^2 + 3}{y}$",
       "fb": "The $3$ is a factor.",
       "ok": false,
       "y": "Added $3$ inside instead of multiplying."
      },
      {
       "t": "$\\log_3 (x^2 - y + 1)$",
       "fb": "Logarithms of sums are not sums.",
       "ok": false,
       "y": "Moved the operations inside."
      },
      {
       "t": "$\\log_3 \\dfrac{x^2}{3y}$",
       "fb": "The $1$ multiplies the top.",
       "ok": false,
       "y": "Put the extra factor below."
      },
      {
       "t": "$\\log_3 \\dfrac{3x^2}{y}$",
       "fb": "The $1$ is $\\log_3 3$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Write every term as a logarithm with base $3$, then combine."
      },
      {
       "w": "$\\log_3 x^2 - \\log_3 y + \\log_3 3 = \\log_3 \\dfrac{3x^2}{y}$",
       "r": "Combine using the laws.",
       "rules": [
        [
         "Quotient law of logarithms",
         "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
         ""
        ]
       ],
       "y": "Dividing powers of $b$ subtracts their exponents."
      },
      {
       "k": "With both letters equal to $3$, the original and the single logarithm give $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Expand",
     "stem": "Write each expression as a sum or difference of logarithms of $x$, $y$ and $z$, with no powers inside.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\log(x^3 y)$",
       "sol": [
        {
         "p": "Split the product and bring down the power."
        },
        {
         "w": "$\\log x^3 + \\log y$",
         "r": "Split the product.",
         "m": "M1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "w": "$3\\log x + \\log y$",
         "r": "Move the exponent in front.",
         "m": "A1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           ""
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "k": "With $x = y = 10$ both equal $4$."
        }
       ],
       "ans": "$3\\log x + \\log y$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\ln\\dfrac{\\sqrt{x}}{yz}$",
       "sol": [
        {
         "p": "Split the quotient, keeping the whole denominator subtracted."
        },
        {
         "w": "$\\ln\\sqrt x - \\ln(yz)$",
         "r": "Split the fraction.",
         "m": "M1",
         "rules": [
          [
           "Quotient law of logarithms",
           "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
           ""
          ]
         ],
         "y": "Dividing powers of $b$ subtracts their exponents."
        },
        {
         "w": "$\\dfrac12\\ln x - \\ln y - \\ln z$",
         "r": "Write the root as a power and split the product.",
         "m": "A1"
        },
        {
         "k": "With all three equal to $e$ both sides give $-1.5$."
        }
       ],
       "ans": "$\\frac12\\ln x - \\ln y - \\ln z$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Condense",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $\\log_2 12 + \\log_2 6 - \\log_2 9$ as a single integer.",
       "sol": [
        {
         "p": "Combine first, then evaluate."
        },
        {
         "w": "$\\log_2 \\dfrac{12 \\cdot 6}{9}$",
         "r": "Multiply for a sum and divide for a difference.",
         "m": "M1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "w": "$\\log_2 8 = 3$",
         "r": "Simplify the fraction and evaluate.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "Multiplying and dividing the numbers first also gives $8$, so the logarithm is $3$."
        }
       ],
       "ans": "$3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $3\\ln x - \\dfrac12\\ln(x + 1)$ as one logarithm.",
       "sol": [
        {
         "p": "Move each factor inside as a power, then subtract."
        },
        {
         "w": "$\\ln x^3 - \\ln\\sqrt{x + 1}$",
         "r": "Use the power law.",
         "m": "M1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           ""
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$\\ln\\dfrac{x^3}{\\sqrt{x + 1}}$",
         "r": "Combine the difference.",
         "m": "A1",
         "rules": [
          [
           "Quotient law of logarithms",
           "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
           ""
          ]
         ],
         "y": "Dividing powers of $b$ subtracts their exponents."
        },
        {
         "k": "Substituting three into each version yields $\\ln 13.5$."
        }
       ],
       "ans": "$\\ln\\dfrac{x^3}{\\sqrt{x+1}}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p12-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Change of base",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\log_8 32$ exactly.",
       "sol": [
        {
         "p": "Both numbers are powers of $2$."
        },
        {
         "w": "$\\log_8 32 = \\dfrac{\\log_2 32}{\\log_2 8}$",
         "r": "Change to base $2$.",
         "m": "M1",
         "rules": [
          [
           "Change of base",
           "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
           ""
          ]
         ],
         "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
        },
        {
         "w": "$= \\dfrac53$",
         "r": "Evaluate both logarithms.",
         "m": "A1"
        },
        {
         "k": "Raising $8$ to five thirds gives back $32$."
        }
       ],
       "ans": "$\\dfrac53$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that $\\log_{25} x = \\dfrac12\\log_5 x$.",
       "sol": [
        {
         "p": "Change the base to $5$."
        },
        {
         "w": "$\\log_{25} x = \\dfrac{\\log_5 x}{\\log_5 25}$",
         "r": "Apply the change of base.",
         "m": "M1",
         "rules": [
          [
           "Change of base",
           "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
           ""
          ]
         ],
         "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
        },
        {
         "w": "$= \\dfrac12\\log_5 x$",
         "r": "Use $\\log_5 25 = 2$.",
         "m": "A1"
        },
        {
         "k": "Choosing the argument $25$ makes the two logarithms agree on $1$."
        }
       ],
       "ans": "$\\frac12\\log_5 x$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Describe the graph of $y = \\log_{25} x$ as a transformation of $y = \\log_5 x$.",
       "sol": [
        {
         "p": "Read the factor found in part (b)."
        },
        {
         "w": "A vertical dilation by the factor $\\dfrac12$",
         "r": "The whole output is halved.",
         "m": "A1",
         "rules": [
          [
           "Stretching a graph",
           "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
           ""
          ]
         ],
         "y": "Every height is multiplied by $a$ while the inputs stay where they are."
        },
        {
         "f": "[[plot -1 28 -2 3 | fd ln(x)/ln(5) ; 0.04 28 | fn ln(x)/ln(25) ; 0.0016 28 | pt 25,2 nw (25, 2) | pt 25,1 se (25, 1) | step 5 1]]",
         "c": "Dashed: $y = \\log_5 x$. The solid graph is half as high."
        },
        {
         "k": "Every height of the first graph is halved."
        }
       ],
       "ans": "Vertical dilation by $\\frac12$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p12-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "From given values",
     "stem": "Let $\\log_b 2 = m$ and $\\log_b 3 = n$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $\\log_b 72$ and $\\log_b \\dfrac{3}{8}$ in terms of $m$ and $n$.",
       "sol": [
        {
         "p": "Factor the numbers into $2$s and $3$s."
        },
        {
         "w": "$72 = 2^3 \\cdot 3^2$, so $\\log_b 72 = 3m + 2n$",
         "r": "Factor and use the laws.",
         "m": "A1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           ""
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$\\dfrac38 = 3 \\cdot 2^{-3}$",
         "r": "Write the fraction with a negative power.",
         "m": "M1"
        },
        {
         "w": "$\\log_b \\dfrac38 = n - 3m$",
         "r": "Split into two logarithms.",
         "m": "A1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "k": "With $b = 2$ and $m = 1$, $72$ gives $3 + 2\\log_2 3$."
        }
       ],
       "ans": "$3m + 2n$ and $n - 3m$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $\\log_b 6$ and $\\log_2 3$ in terms of $m$ and $n$.",
       "sol": [
        {
         "p": "Use a product and then a change of base."
        },
        {
         "w": "$\\log_b 6 = m + n$",
         "r": "Split $6 = 2 \\cdot 3$.",
         "m": "A1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "w": "$\\log_2 3 = \\dfrac{n}{m}$",
         "r": "Change the base to $b$.",
         "m": "A1",
         "rules": [
          [
           "Change of base",
           "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
           ""
          ]
         ],
         "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
        },
        {
         "k": "For $b = 10$, $\\dfrac{\\log 3}{\\log 2} \\approx 1.585$."
        }
       ],
       "ans": "$m + n$ and $\\dfrac{n}{m}$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "A student writes $\\log_b 5 = m + n$. Explain the error.",
       "sol": [
        {
         "p": "Compare what the sum of logarithms stands for."
        },
        {
         "w": "$m + n = \\log_b 6$, a product, not the logarithm of $2 + 3$.",
         "r": "State what the sum equals.",
         "m": "R1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "k": "$\\log_b$ of a sum has no law of its own."
        }
       ],
       "ans": "The sum of logarithms belongs to a product"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 13,
   "title": "Exponential and logarithmic equations and inequalities",
   "skills": "2.13",
   "topic": "Equations",
   "uses": [],
   "goal": "Solve exponential and logarithmic equations and inequalities, rejecting values outside the domain.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p2-p13-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is the solution of $7^{x} = 20$?",
     "opts": [
      {
       "t": "$x = \\dfrac{20}{7}$",
       "fb": "That divides instead of undoing a power.",
       "ok": false,
       "y": "Treated the exponent like a factor."
      },
      {
       "t": "$x = \\log_7 20$",
       "fb": "The logarithm names the exponent.",
       "ok": true
      },
      {
       "t": "$x = \\log_{20} 7$",
       "fb": "The base and argument are swapped.",
       "ok": false,
       "y": "Put the result as the base."
      },
      {
       "t": "$x = \\sqrt[7]{20}$",
       "fb": "That solves $x^7 = 20$.",
       "ok": false,
       "y": "Swapped the variable and the exponent."
      }
     ],
     "sol": [
      {
       "p": "The unknown is the exponent, so take a logarithm with the same base."
      },
      {
       "w": "$x = \\log_7 20$",
       "r": "Read the equation as a logarithm.",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "f": "[[plot -1 2.4 -3 30 | fn 7^x | guide 0,20 1.54,20 | guide 1.54,0 1.54,20 | pt 1.54,20 nw (?, 20) | step 1 5]]",
       "c": "The solution is between $1$ and $2$."
      },
      {
       "k": "$7^1 = 7 < 20 < 49 = 7^2$, so $x$ is between $1$ and $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p13-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Solving $\\log_2 x + \\log_2(x - 2) = 3$ gives $x = 4$ and $x = -2$. What is the solution set?",
     "opts": [
      {
       "t": "$\\{4\\}$",
       "fb": "$-2$ makes a logarithm undefined.",
       "ok": true
      },
      {
       "t": "$\\{-2, 4\\}$",
       "fb": "$\\log_2(-2)$ is not real.",
       "ok": false,
       "y": "Kept a root without checking the domain."
      },
      {
       "t": "No solution",
       "fb": "$x = 4$ works.",
       "ok": false,
       "y": "Rejected both roots."
      },
      {
       "t": "$\\{-2\\}$",
       "fb": "That is the value that fails.",
       "ok": false,
       "y": "Rejected the wrong root."
      }
     ],
     "sol": [
      {
       "p": "Every argument of a logarithm must be positive."
      },
      {
       "f": "[[plot -3 7 -4 6 | fn (ln(x)+ln(x-2))/ln(2) ; 2.031 7 | vd 2 | ha 3 | pt 4,3 se (4, 3)]]",
       "c": "The left side exists only for $x > 2$, so only one solution can work."
      },
      {
       "w": "$x = 4$ gives $\\log_2 4 + \\log_2 2 = 3$, while $x = -2$ fails",
       "r": "Test each root in the original equation.",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         ""
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "k": "The two separate logarithms are $2$ and $1$, which add to the right side."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p13-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which is the best first step for $3 \\cdot 2^{x+1} - 4 = 20$?",
     "opts": [
      {
       "t": "Multiply $3 \\cdot 2$ first",
       "fb": "The exponent belongs to $2$ only.",
       "ok": false,
       "y": "Changed the base."
      },
      {
       "t": "Add $4$ and divide by $3$",
       "fb": "That isolates the power.",
       "ok": true
      },
      {
       "t": "Subtract $1$ from both sides",
       "fb": "The $1$ is in the exponent.",
       "ok": false,
       "y": "Removed a number from inside the power."
      },
      {
       "t": "Take $\\log$ of each term",
       "fb": "The logarithm of a difference has no law.",
       "ok": false,
       "y": "Took the logarithm too early."
      }
     ],
     "sol": [
      {
       "p": "Get the power by itself before using a logarithm."
      },
      {
       "w": "$2^{x+1} = 8$",
       "r": "Isolate the power.",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         ""
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "$x + 1 = 3$ gives $x = 2$, and $3 \\cdot 8 - 4 = 20$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p13-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Solve $\\ln(x - 1) \\le 0$.",
     "opts": [
      {
       "t": "$1 < x \\le 2$",
       "fb": "The argument is positive and at most $1$.",
       "ok": true
      },
      {
       "t": "$0 < x \\le 1$",
       "fb": "That is for $\\ln x \\le 0$.",
       "ok": false,
       "y": "Forgot the shift."
      },
      {
       "t": "$x \\le 2$",
       "fb": "Values at or below $1$ are not allowed.",
       "ok": false,
       "y": "Ignored the domain."
      },
      {
       "t": "$x \\ge 2$",
       "fb": "That is where $\\ln(x - 1) \\ge 0$.",
       "ok": false,
       "y": "Reversed the inequality."
      }
     ],
     "sol": [
      {
       "p": "Use the domain first and then the increasing behavior of $\\ln$."
      },
      {
       "f": "[[plot -1 6 -4 3 | fn ln(x-1) ; 2 6 | fd ln(x-1) ; 1.02 2 | vd 1 | pt 2,0 se (2, 0)]]",
       "c": "The dashed part of the graph is below the $x$-axis."
      },
      {
       "w": "$0 < x - 1 \\le 1$",
       "r": "Combine the domain with the inequality.",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         ""
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "k": "At $x = 1.5$ the value is $\\ln 0.5 < 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p13-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which value solves $e^{2x} - 5e^{x} + 6 = 0$?",
     "opts": [
      {
       "t": "$x = \\ln 6$",
       "fb": "$6$ is the constant term.",
       "ok": false,
       "y": "Used the product of the roots."
      },
      {
       "t": "$x = \\ln 3$",
       "fb": "With $u = e^x$, $u = 2$ or $3$.",
       "ok": true
      },
      {
       "t": "$x = 3$",
       "fb": "$3$ is a value of $e^x$.",
       "ok": false,
       "y": "Stopped before undoing the exponential."
      },
      {
       "t": "$x = e^3$",
       "fb": "That raises instead of undoing.",
       "ok": false,
       "y": "Applied the exponential to the root."
      }
     ],
     "sol": [
      {
       "p": "The equation is a quadratic in $e^x$."
      },
      {
       "w": "$(e^x - 2)(e^x - 3) = 0$",
       "r": "Let $u$ stand for $e^x$ and factor.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         ""
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -2 2 -2 8 | fn e^(2x)-5*e^x+6 | pt 0.693,0 sw ln 2 | pt 1.099,0 se ln 3 | step 1 2]]",
       "c": "The graph crosses the $x$-axis twice."
      },
      {
       "k": "$e^{\\ln 3} = 3$ makes $9 - 15 + 6 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p13-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One-step equations",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $5^{x-2} = 125$.",
       "sol": [
        {
         "p": "Write $125$ as a power of $5$."
        },
        {
         "w": "$5^{x - 2} = 5^3$",
         "r": "Use a common base.",
         "m": "M1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           ""
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "w": "$x = 5$",
         "r": "Set the exponents equal.",
         "m": "A1"
        },
        {
         "k": "Cubing $5$ gives $125$, as required."
        }
       ],
       "ans": "$5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $\\log_3(x + 4) = 2$.",
       "sol": [
        {
         "p": "Rewrite the logarithm as a power."
        },
        {
         "w": "$x + 4 = 9$",
         "r": "Turn into exponential form.",
         "m": "M1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "$x = 5$, which keeps the argument positive",
         "r": "Solve and check the domain.",
         "m": "A1",
         "rules": [
          [
           "Positive argument",
           "$\\log_b X$ is defined only when $X > 0$",
           ""
          ]
         ],
         "y": "No power of a positive base is zero or negative."
        },
        {
         "k": "The argument $9$ is the square of the base."
        }
       ],
       "ans": "$5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p13-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Extraneous roots",
     "stem": "Solve $\\log(x + 2) + \\log(x - 1) = 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the solution set.",
       "sol": [
        {
         "p": "Combine into one logarithm, solve the quadratic and check the domain."
        },
        {
         "w": "$\\log\\big((x + 2)(x - 1)\\big) = 1$",
         "r": "Use the product law.",
         "m": "M1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "w": "$(x + 2)(x - 1) = 10$, so $x^2 + x - 12 = 0$",
         "r": "Rewrite as a power of $10$.",
         "m": "M1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "$x = 3$ or $x = -4$; reject $-4$, so $x = 3$",
         "r": "Keep the value in the domain.",
         "m": "A1",
         "rules": [
          [
           "Positive argument",
           "$\\log_b X$ is defined only when $X > 0$",
           ""
          ]
         ],
         "y": "No power of a positive base is zero or negative."
        },
        {
         "f": "[[plot -5 6 -2 3 | fn (ln(x+2)+ln(x-1))/ln(10) ; 1.004 6 | vd 1 | ha 1 | pt 3,1 nw (3, 1)]]",
         "c": "The left side does not exist at $x = -4$."
        },
        {
         "k": "Both arguments are positive and their logarithms total $1$."
        }
       ],
       "ans": "$\\{3\\}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $\\log(x + 2) = \\log(2x - 3)$.",
       "sol": [
        {
         "p": "Equal logarithms have equal arguments."
        },
        {
         "w": "$x + 2 = 2x - 3$",
         "r": "Match the arguments.",
         "m": "M1",
         "rules": [
          [
           "Equal logarithms",
           "if $\\log_b M = \\log_b N$ with $M, N > 0$, then $M = N$",
           ""
          ]
         ],
         "y": "A logarithm never repeats a value, so equal outputs come from equal inputs."
        },
        {
         "w": "$x = 5$, and both arguments are positive",
         "r": "Solve and check.",
         "m": "A1"
        },
        {
         "k": "Both sides are $\\log 7$."
        }
       ],
       "ans": "$5$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p13-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Exact and approximate",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $4 \\cdot 3^{x} = 50$, giving an exact answer and a value to three decimals.",
       "sol": [
        {
         "p": "Isolate the power and take a logarithm."
        },
        {
         "w": "$3^x = \\dfrac{25}{2}$",
         "r": "Divide by $4$.",
         "m": "M1"
        },
        {
         "w": "$x = \\log_3 12.5 \\approx 2.299$",
         "r": "Take the logarithm and evaluate.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "Feeding $2.299$ back in gives very nearly $50$."
        }
       ],
       "ans": "$\\log_3 12.5 \\approx 2.299$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $2^{x+3} = 5^{x}$, to three decimal places.",
       "sol": [
        {
         "p": "Take $\\ln$ of both sides and gather the $x$ terms."
        },
        {
         "w": "$(x + 3)\\ln 2 = x\\ln 5$",
         "r": "Bring the exponents down.",
         "m": "M1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           ""
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$x(\\ln 5 - \\ln 2) = 3\\ln 2$",
         "r": "Collect the terms with $x$.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{3\\ln 2}{\\ln 2.5} \\approx 2.269$",
         "r": "Divide the top by the bottom.",
         "m": "A1",
         "rules": [
          [
           "Quotient law of logarithms",
           "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
           ""
          ]
         ],
         "y": "Dividing powers of $b$ subtracts their exponents."
        },
        {
         "f": "[[plot -1 3 -5 50 | fn 2^(x+3) | fd 5^x | pt 2.269,38.6 nw (2.269, 38.6) | step 1 10]]",
         "c": "Solid: $y = 2^{x + 3}$. Dashed: $y = 5^x$. They meet once."
        },
        {
         "k": "$2^{5.269} \\approx 38.56$ and $5^{2.269} \\approx 38.56$."
        }
       ],
       "ans": "$\\dfrac{3\\ln 2}{\\ln 2.5} \\approx 2.269$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p13-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A quadratic in disguise",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $4^{x} - 6 \\cdot 2^{x} - 16 = 0$.",
       "sol": [
        {
         "p": "Write $4^x$ as $(2^x)^2$ and solve a quadratic."
        },
        {
         "w": "$u^2 - 6u - 16 = 0$",
         "r": "Let $u$ stand for $2^x$ and rewrite with one unknown.",
         "m": "M1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           ""
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "w": "$(u - 8)(u + 2) = 0$, so $u = 8$ since $u > 0$",
         "r": "Factor and reject the negative value.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = 3$",
         "r": "Solve $2^x = 8$.",
         "m": "A1"
        },
        {
         "k": "Substituting the answer, $64$ take away $48$ and $16$ leaves nothing."
        }
       ],
       "ans": "$3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $4^{x} - 6 \\cdot 2^{x} - 16 < 0$.",
       "sol": [
        {
         "p": "Use the factored form in $u$."
        },
        {
         "w": "$-2 < 2^x < 8$",
         "r": "The quadratic is negative between its roots.",
         "m": "M1",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "$a = 1$"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "f": "[[plot -3 4.4 -32 40 | fd 4^x-6*2^x-16 ; 3 3.4 | fn 4^x-6*2^x-16 ; -3 3 | open 3,0 | step 1 8]]",
         "c": "The solid part is below the $x$-axis."
        },
        {
         "w": "$x < 3$",
         "r": "Every power of $2$ exceeds $-2$.",
         "m": "A1"
        },
        {
         "k": "The origin satisfies the inequality, being left of the boundary."
        }
       ],
       "ans": "$x < 3$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Solve $\\ln x + \\ln(x - 3) < \\ln 10$.",
       "sol": [
        {
         "p": "Find the domain, combine, then compare arguments."
        },
        {
         "w": "Domain $x > 3$, and $x(x - 3) < 10$",
         "r": "Combine using the product law.",
         "m": "M1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "w": "$-2 < x < 5$, so $3 < x < 5$",
         "r": "Intersect with the domain.",
         "m": "A1"
        },
        {
         "k": "A sample inside the interval, four, keeps the product below ten."
        }
       ],
       "ans": "$3 < x < 5$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 14,
   "title": "Logarithmic models from context and data",
   "skills": "2.14",
   "topic": "Modeling",
   "uses": [],
   "goal": "Choose, fit and use a logarithmic model, and interpret its parameters.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p2-p14-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which situation is best modeled by a logarithmic function?",
     "opts": [
      {
       "t": "A skill score that improves quickly at first and then more and more slowly",
       "fb": "It rises without leveling off completely.",
       "ok": true
      },
      {
       "t": "The height of a thrown ball",
       "fb": "It rises and then falls.",
       "ok": false,
       "y": "Chose quadratic behavior."
      },
      {
       "t": "A car driving at a steady speed",
       "fb": "The rate is constant.",
       "ok": false,
       "y": "Chose linear behavior."
      },
      {
       "t": "A bank balance earning fixed interest",
       "fb": "Growth speeds up.",
       "ok": false,
       "y": "Chose exponential behavior."
      }
     ],
     "sol": [
      {
       "p": "Logarithms rise fast, then slowly, but keep rising."
      },
      {
       "f": "[[plot -1 12 -1 5 | fn 1.5*ln(x)+0.5 ; 0.7 12 | step 2 1]]",
       "c": "One example. It keeps rising, but more and more slowly."
      },
      {
       "w": "Slowing growth that never turns around",
       "r": "Match the shape.",
       "rules": [
        [
         "Logarithmic model",
         "$y = a + b\\ln x$, with $b > 0$ for slowing growth",
         ""
        ]
       ],
       "y": "It rises by the same amount each time $x$ is multiplied by the same factor."
      },
      {
       "k": "$\\ln x$ rises less on each equal step."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p14-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For $y = 15 + 6\\ln x$, how much does $y$ grow when $x$ is doubled?",
     "opts": [
      {
       "t": "$6\\ln 2$",
       "fb": "The added amount depends on the factor, not on $x$.",
       "ok": true
      },
      {
       "t": "$6$",
       "fb": "That is the change for a factor of $e$.",
       "ok": false,
       "y": "Used $\\ln 2 = 1$."
      },
      {
       "t": "$2y$",
       "fb": "The whole output is not doubled.",
       "ok": false,
       "y": "Treated the model as proportional."
      },
      {
       "t": "$12$",
       "fb": "Doubling $x$ does not double the term.",
       "ok": false,
       "y": "Doubled the coefficient."
      }
     ],
     "sol": [
      {
       "p": "Compare $y$ at $2x$ with $y$ at $x$."
      },
      {
       "w": "$6\\ln(2x) - 6\\ln x = 6\\ln 2$",
       "r": "Subtract the two values.",
       "rules": [
        [
         "Quotient law of logarithms",
         "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
         ""
        ]
       ],
       "y": "Dividing powers of $b$ subtracts their exponents."
      },
      {
       "f": "[[plot -1 9 -4 32 | fn 15+6*ln(x) ; 0.08 9 | dots 1,15 2,19.16 4,23.32 8,27.48 | guide 1,15 2,15 | guide 2,15 2,19.16 | guide 2,19.16 4,19.16 | guide 4,19.16 4,23.32 | guide 4,23.32 8,23.32 | guide 8,23.32 8,27.48 | step 1 5]]",
       "c": "Each time $x$ doubles, the graph rises by the same step."
      },
      {
       "k": "From $x = 5$ to $10$ the change is about $4.16$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p14-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Data rise quickly and then slowly. Which regression should you try?",
     "opts": [
      {
       "t": "QuadReg",
       "fb": "A parabola eventually turns.",
       "ok": false,
       "y": "Picked a curve that turns back."
      },
      {
       "t": "LnReg, $y = a + b\\ln x$",
       "fb": "It matches slowing growth.",
       "ok": true
      },
      {
       "t": "ExpReg",
       "fb": "That bends upward.",
       "ok": false,
       "y": "Chose a curve with the wrong bend."
      },
      {
       "t": "LinReg",
       "fb": "A line rises at a fixed rate.",
       "ok": false,
       "y": "Ignored the bend."
      }
     ],
     "sol": [
      {
       "p": "Match the shape before pressing a key."
      },
      {
       "w": "A logarithmic fit",
       "r": "Choose by the shape of the data.",
       "rules": [
        [
         "Logarithmic model",
         "$y = a + b\\ln x$, with $b > 0$ for slowing growth",
         ""
        ]
       ],
       "y": "It rises by the same amount each time $x$ is multiplied by the same factor."
      },
      {
       "k": "The scatter plot would bend downward."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p14-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A model is $S(t) = 20 + 9\\ln t$ for $t \\ge 1$ week. What does $20$ represent?",
     "opts": [
      {
       "t": "The score after $1$ week",
       "fb": "$\\ln 1 = 0$.",
       "ok": true
      },
      {
       "t": "The weekly rise",
       "fb": "The rise changes each week.",
       "ok": false,
       "y": "Read it as a slope."
      },
      {
       "t": "The highest possible score",
       "fb": "The logarithm keeps rising.",
       "ok": false,
       "y": "Took it for a limit."
      },
      {
       "t": "The score before any practice",
       "fb": "$t = 0$ is outside the model.",
       "ok": false,
       "y": "Set $t = 0$."
      }
     ],
     "sol": [
      {
       "p": "Find the input that removes the logarithm."
      },
      {
       "w": "$S(1) = 20$",
       "r": "Put $t = 1$.",
       "rules": [
        [
         "Logarithmic model",
         "$y = a + b\\ln x$, with $b > 0$ for slowing growth",
         ""
        ]
       ],
       "y": "It rises by the same amount each time $x$ is multiplied by the same factor."
      },
      {
       "f": "[[plot -1 12 -4 48 | fn 20+9*ln(x) ; 1 12 | pt 1,20 se (1, 20) | xl t (weeks) | yl S | step 1 10]]",
       "c": "The graph starts at the point $(1, 20)$."
      },
      {
       "k": "The constant is the whole value in week one, since $\\ln 1$ vanishes."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p14-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The model $H(d) = 3 + 2\\ln d$ gives height in meters, with $d$ the diameter in centimeters. For which $d$ is $H = 9$?",
     "opts": [
      {
       "t": "$e^3$",
       "fb": "$\\ln d = 3$.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "That is $\\ln d$.",
       "ok": false,
       "y": "Stopped before undoing the logarithm."
      },
      {
       "t": "$e^9$",
       "fb": "That ignores the constants.",
       "ok": false,
       "y": "Raised $e$ to the output."
      },
      {
       "t": "$\\dfrac92$",
       "fb": "That treats the model as linear.",
       "ok": false,
       "y": "Divided without undoing the logarithm."
      }
     ],
     "sol": [
      {
       "p": "Isolate the logarithm and use its inverse."
      },
      {
       "w": "$2\\ln d = 6$, so $d = e^3$",
       "r": "Solve for $d$.",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "$e^3 \\approx 20.1$ and $3 + 2(3) = 9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p14-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Using a model",
     "stem": "The score of a learner after $t$ weeks, for $t \\ge 1$, is modeled by $S(t) = 45 + 12\\ln t$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $S(1)$ and $S(4)$, to one decimal place.",
       "sol": [
        {
         "p": "Substitute each time."
        },
        {
         "w": "$S(1) = 45$",
         "r": "$\\ln 1 = 0$.",
         "m": "A1"
        },
        {
         "w": "$S(4) = 45 + 12\\ln 4 \\approx 61.6$",
         "r": "Put $t = 4$ into the model.",
         "m": "A1",
         "rules": [
          [
           "Logarithmic model",
           "$y = a + b\\ln x$, with $b > 0$ for slowing growth",
           ""
          ]
         ],
         "y": "It rises by the same amount each time $x$ is multiplied by the same factor."
        },
        {
         "k": "Four weeks add about $16.6$ points."
        }
       ],
       "ans": "$45$ and $61.6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "After how many weeks is the score $70$?",
       "sol": [
        {
         "p": "Isolate $\\ln t$ and use $e$."
        },
        {
         "f": "[[plot -1 11 -8 84 | fn 45+12*ln(x) ; 1 11 | guide 0,70 8.03,70 | guide 8.03,0 8.03,70 | pt 8.03,70 nw (?, 70) | pt 1,45 se (1, 45) | xl t (weeks) | yl S | step 1 10]]",
         "c": "Go across from $70$ to the curve, then down."
        },
        {
         "w": "$\\ln t = \\dfrac{25}{12}$",
         "r": "Subtract $45$ and divide by $12$.",
         "m": "M1"
        },
        {
         "w": "$t = e^{25/12} \\approx 8.0$ weeks",
         "r": "Undo the logarithm.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "$S(8) \\approx 69.95$, just under $70$."
        }
       ],
       "ans": "About $8$ weeks"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p14-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Fit a curve",
     "stem": "The table shows test scores $y$ after $x$ hours of study.\n\n$\\begin{array}{c|cccccc} x & 1 & 2 & 4 & 6 & 9 & 12 \\\\ \\hline y & 40 & 52 & 63 & 70 & 77 & 83 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find a logarithmic regression model $y = a + b\\ln x$, to two decimal places.",
       "sol": [
        {
         "p": "Enter the two lists and choose logarithmic regression."
        },
        {
         "w": "$y = 39.86 + 17.05\\ln x$",
         "r": "In Statistics, choose REG, then Log.",
         "m": "A1"
        },
        {
         "w": "[[plot 0 14 30 100 | fn 39.86+17.05*ln(x) ; 0.6 13 | dots 1,40 2,52 4,63 6,70 9,77 12,83 | step 2 10]]",
         "r": "The curve follows the points.",
         "m": "R1",
         "rules": [
          [
           "Logarithmic model",
           "$y = a + b\\ln x$, with $b > 0$ for slowing growth",
           ""
          ]
         ],
         "y": "It rises by the same amount each time $x$ is multiplied by the same factor."
        },
        {
         "k": "At $x = 1$ the model gives $39.86$, close to $40$."
        }
       ],
       "ans": "$y = 39.86 + 17.05\\ln x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the residual at $x = 6$.",
       "sol": [
        {
         "p": "Subtract the prediction from the actual value."
        },
        {
         "w": "Predicted $\\approx 70.4$",
         "r": "Use the model at $x = 6$.",
         "m": "M1"
        },
        {
         "w": "Residual $= 70 - 70.4 = -0.4$",
         "r": "Actual minus predicted.",
         "m": "A1"
        },
        {
         "k": "The model is a little too high at that point."
        }
       ],
       "ans": "About $-0.4$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Predict the score after $20$ hours and comment on it.",
       "sol": [
        {
         "p": "Substitute and check the range."
        },
        {
         "w": "$\\approx 90.9$",
         "r": "Use the model at $x = 20$.",
         "m": "A1"
        },
        {
         "w": "This is outside the data and a score cannot pass $100$, so long times are doubtful.",
         "r": "Judge the value.",
         "m": "R1"
        },
        {
         "k": "The gains shrink as study time grows."
        }
       ],
       "ans": "About $90.9$, an extrapolation"
      }
     ],
     "marks": 6
    },
    {
     "id": "p2-p14-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Two readings",
     "stem": "A model for the height of a plant is $h(t) = a + b\\ln t$, with $t \\ge 1$ in weeks. The height is $8$ cm at $t = 1$ and $20$ cm at $t = 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $a$ and $b$, giving $b$ to three decimal places.",
       "sol": [
        {
         "p": "The reading at $t = 1$ fixes $a$, and the other fixes $b$."
        },
        {
         "w": "$a = 8$",
         "r": "$\\ln 1 = 0$.",
         "m": "A1",
         "rules": [
          [
           "Logarithmic model",
           "$y = a + b\\ln x$, with $b > 0$ for slowing growth",
           ""
          ]
         ],
         "y": "It rises by the same amount each time $x$ is multiplied by the same factor."
        },
        {
         "w": "$b = \\dfrac{20 - 8}{\\ln 4} \\approx 8.656$",
         "r": "Substitute the second reading.",
         "m": "A1"
        },
        {
         "k": "$8 + 8.656 \\ln 4$ is about $20$."
        }
       ],
       "ans": "$a = 8$, $b \\approx 8.656$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the height at $t = 16$.",
       "sol": [
        {
         "p": "Sixteen is $4^2$, so the logarithm doubles."
        },
        {
         "f": "[[plot -1 18 -4 38 | fn 8+8.656*ln(x) ; 1 18 | pt 1,8 se (1, 8) | pt 4,20 se (4, 20) | pt 16,32 nw (16, ?) | xl t (weeks) | yl h (cm) | step 2 4]]",
         "c": "From $1$ to $4$ and from $4$ to $16$, time is multiplied by $4$ each time."
        },
        {
         "w": "$h(16) = 8 + b\\ln 16 = 8 + 2 \\cdot 12$",
         "r": "Use $\\ln 16 = 2\\ln 4$.",
         "m": "M1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           ""
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$= 32$ cm",
         "r": "Add the values.",
         "m": "A1"
        },
        {
         "k": "Each factor of $4$ in time adds $12$ cm."
        }
       ],
       "ans": "$32$ cm"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Explain what $b$ tells you about growth.",
       "sol": [
        {
         "p": "Think about multiplying the time by $e$."
        },
        {
         "w": "Each time $t$ is multiplied by $e$, the height rises by $b$ cm, so growth slows.",
         "r": "Interpret the coefficient.",
         "m": "R1"
        },
        {
         "k": "The factor $e$ raises $\\ln t$ by exactly $1$."
        }
       ],
       "ans": "Height rises by $8.656$ cm each time $t$ is multiplied by $e$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p2-p14-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Inverting a model",
     "stem": "The loudness of a sound is $L(I) = 10\\log\\dfrac{I}{I_0}$ decibels, where $I_0$ is a fixed reference intensity.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $L$ when $I = 100 I_0$ and when $I = 1000 I_0$.",
       "sol": [
        {
         "p": "The ratio $\\dfrac{I}{I_0}$ is what goes into the logarithm."
        },
        {
         "w": "$L = 10\\log 100 = 20$",
         "r": "Put in the first ratio.",
         "m": "A1"
        },
        {
         "w": "$L = 10\\log 1000 = 30$",
         "r": "Put in the second ratio.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           ""
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "Ten times the intensity adds $10$ decibels."
        }
       ],
       "ans": "$20$ and $30$ decibels"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write $I$ in terms of $L$, and compare the intensities of sounds of $70$ and $50$ decibels.",
       "sol": [
        {
         "p": "Solve the model for $I$ by undoing each operation."
        },
        {
         "w": "$\\log\\dfrac{I}{I_0} = \\dfrac{L}{10}$",
         "r": "Divide by $10$.",
         "m": "M1"
        },
        {
         "w": "$I = I_0 \\cdot 10^{L/10}$",
         "r": "Rewrite as a power.",
         "m": "A1",
         "rules": [
          [
           "Finding an inverse",
           "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
           ""
          ]
         ],
         "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
        },
        {
         "w": "$\\dfrac{10^{7}}{10^{5}} = 100$, so the first is $100$ times as intense",
         "r": "Divide the two intensities.",
         "m": "A1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           ""
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "k": "Twenty decibels are two factors of $10$."
        }
       ],
       "ans": "$I = I_0 \\cdot 10^{L/10}$; $100$ times"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Two identical speakers double the intensity. How many decibels are added?",
       "sol": [
        {
         "p": "Find the change when $I$ becomes $2I$."
        },
        {
         "w": "$10\\log 2 \\approx 3$ decibels",
         "r": "Use the product law.",
         "m": "A1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "k": "The answer does not depend on the starting loudness."
        }
       ],
       "ans": "About $3$ decibels"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 15,
   "title": "Semi-log plots",
   "skills": "2.15",
   "topic": "Modeling",
   "uses": [],
   "goal": "Read a graph of $\\log y$ against $x$, decide whether data are exponential, and recover the model.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p2-p15-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A graph of $\\log y$ against $x$ is a straight line. What is true of $y$?",
     "opts": [
      {
       "t": "$y$ is quadratic in $x$.",
       "fb": "That would not straighten.",
       "ok": false,
       "y": "Guessed a different type."
      },
      {
       "t": "$y$ is an exponential function of $x$.",
       "fb": "A linear $\\log y$ means a constant factor.",
       "ok": true
      },
      {
       "t": "$y$ is linear in $x$.",
       "fb": "The logarithm has been taken.",
       "ok": false,
       "y": "Read the plot as the data."
      },
      {
       "t": "$y$ is logarithmic in $x$.",
       "fb": "Then $y$ against $\\log x$ would be the line.",
       "ok": false,
       "y": "Swapped which axis is logged."
      }
     ],
     "sol": [
      {
       "p": "A line means $\\log y = mx + c$, so raise $10$ to both sides."
      },
      {
       "f": "[[plot -1 6 -1 5 | line 0.6,1 | pt 0,1 nw (0, c) | slope 1,1.6 3,2.8 | tag 4.2,4 w slope m | yl log y | step 1 1]]",
       "c": "Let $m$ be the slope of the line and let $c$ be its height at $x = 0$."
      },
      {
       "w": "$y = 10^{c} \\cdot (10^{m})^{x}$",
       "r": "Let $m$ be the slope and $c$ the intercept, then undo the logarithm.",
       "rules": [
        [
         "Semi-log plot",
         "if $y = ab^x$ with $a > 0$, then $\\log y = \\log a + x\\log b$ is a line in $x$",
         ""
        ]
       ],
       "y": "The product and power laws turn repeated multiplication into repeated addition."
      },
      {
       "k": "Equal steps in $x$ multiply $y$ by a fixed number."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p15-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "If $\\log y = 0.3x + 2$, which is $y$?",
     "opts": [
      {
       "t": "$100 + 10^{0.3x}$",
       "fb": "Sums in exponents become products.",
       "ok": false,
       "y": "Added the powers."
      },
      {
       "t": "$100 \\cdot 10^{0.3x}$",
       "fb": "$10^2 = 100$.",
       "ok": true
      },
      {
       "t": "$2 \\cdot 10^{0.3x}$",
       "fb": "The $2$ is inside the exponent.",
       "ok": false,
       "y": "Used the intercept as the coefficient."
      },
      {
       "t": "$0.3x + 100$",
       "fb": "The logarithm applies to the whole side.",
       "ok": false,
       "y": "Removed the logarithm from one term only."
      }
     ],
     "sol": [
      {
       "p": "Raise $10$ to each side and split the exponent."
      },
      {
       "w": "$y = 10^{0.3x + 2} = 100 \\cdot 10^{0.3x}$",
       "r": "Separate the two powers.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         ""
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "k": "The starting height is $100$, whose common logarithm is the intercept $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p15-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To test whether data are exponential with a semi-log plot, what should you plot?",
     "opts": [
      {
       "t": "$y$ against $\\log x$",
       "fb": "That tests a logarithmic model.",
       "ok": false,
       "y": "Logged the wrong variable."
      },
      {
       "t": "$\\log y$ against $x$",
       "fb": "A line shows a constant factor.",
       "ok": true
      },
      {
       "t": "$\\log y$ against $\\log x$",
       "fb": "That tests a power model.",
       "ok": false,
       "y": "Logged both variables."
      },
      {
       "t": "$y$ against $x$",
       "fb": "A curve does not show the type clearly.",
       "ok": false,
       "y": "Skipped the transformation."
      }
     ],
     "sol": [
      {
       "p": "Take logarithms of the output only."
      },
      {
       "w": "$\\log y = \\log a + x\\log b$",
       "r": "Write the logged model.",
       "rules": [
        [
         "Semi-log plot",
         "if $y = ab^x$ with $a > 0$, then $\\log y = \\log a + x\\log b$ is a line in $x$",
         ""
        ]
       ],
       "y": "The product and power laws turn repeated multiplication into repeated addition."
      },
      {
       "k": "The slope is $\\log b$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p15-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "On a semi-log plot the line has intercept $\\log 40$ and slope $\\log 1.5$. Which is the model?",
     "opts": [
      {
       "t": "$y = 40 x^{1.5}$",
       "fb": "The variable is in the exponent.",
       "ok": false,
       "y": "Turned an exponential into a power."
      },
      {
       "t": "$y = 1.5(40)^x$",
       "fb": "The two are swapped.",
       "ok": false,
       "y": "Swapped intercept and slope."
      },
      {
       "t": "$y = 40 + 1.5x$",
       "fb": "A line in $\\log y$ is not a line in $y$.",
       "ok": false,
       "y": "Forgot the logarithm."
      },
      {
       "t": "$y = 40(1.5)^x$",
       "fb": "The intercept gives $a$, the slope gives $b$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Undo $\\log$ on both parts of the line."
      },
      {
       "f": "[[plot -1 6 -0.5 3 | line 0.17609,1.60206 | pt 0,1.602 nw log 40 | tag 4,2.35 nw slope log 1.5 | yl log y | step 1 1]]",
       "c": "The intercept gives the starting value and the slope gives the multiplier."
      },
      {
       "w": "$a = 40$, $b = 1.5$",
       "r": "Take the inverse of each logarithm.",
       "rules": [
        [
         "Semi-log plot",
         "if $y = ab^x$ with $a > 0$, then $\\log y = \\log a + x\\log b$ is a line in $x$",
         ""
        ]
       ],
       "y": "The product and power laws turn repeated multiplication into repeated addition."
      },
      {
       "k": "Adding the slope once to the intercept gives the logarithm of $60$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p15-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "For $y = 8(2)^x$, what is the slope of the graph of $\\log_2 y$ against $x$?",
     "opts": [
      {
       "t": "$1$",
       "fb": "$\\log_2 y = 3 + x$.",
       "ok": true
      },
      {
       "t": "$8$",
       "fb": "That is the coefficient.",
       "ok": false,
       "y": "Used $a$ as the slope."
      },
      {
       "t": "$3$",
       "fb": "That is the intercept.",
       "ok": false,
       "y": "Read the intercept as the slope."
      },
      {
       "t": "$2$",
       "fb": "That is the base.",
       "ok": false,
       "y": "Used $b$ as the slope."
      }
     ],
     "sol": [
      {
       "p": "Apply the logarithm to the whole model."
      },
      {
       "w": "$\\log_2 y = \\log_2 8 + x\\log_2 2 = 3 + x$",
       "r": "Split the product and the power.",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         ""
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "f": "[[plot -1 5 -1 9 | line 1,3 | pt 0,3 nw (0, 3) | pt 2,5 nw (2, 5) | slope 0,3 2,5 | yl log₂ y | step 1 1]]",
       "c": "The graph of $\\log_2 y$ against $x$ is a line."
      },
      {
       "k": "The line predicts $4$ at $x = 1$, which matches $16 = 2^4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p2-p15-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read the line",
     "stem": "The graph of $\\log y$ against $x$ is a line through $(0, 1)$ and $(2, 2)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the equation of the line, using $\\log y$.",
       "sol": [
        {
         "p": "Use the slope between the points and the intercept."
        },
        {
         "f": "[[plot -1 5 -1 4 | line 0.5,1 | pt 0,1 nw (0, 1) | pt 2,2 nw (2, 2) | slope 0,1 2,2 | yl log y | step 1 1]]",
         "c": "Rise over run between the two points."
        },
        {
         "w": "Slope $\\dfrac{2 - 1}{2} = 0.5$",
         "r": "Use the two points.",
         "m": "A1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           ""
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$\\log y = 0.5x + 1$",
         "r": "Put the intercept in.",
         "m": "A1"
        },
        {
         "k": "At $x = 2$ the line gives $2$."
        }
       ],
       "ans": "$\\log y = 0.5x + 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $y$ in the form $ab^x$, giving $b$ to three decimal places.",
       "sol": [
        {
         "p": "Raise $10$ to both sides."
        },
        {
         "w": "$y = 10^{0.5x + 1} = 10 \\cdot 10^{0.5x}$",
         "r": "Split the exponent.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           ""
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$y = 10(3.162)^x$",
         "r": "Evaluate $10^{0.5}$.",
         "m": "A1"
        },
        {
         "k": "At $x = 0$, $y = 10$, matching $\\log y = 1$."
        }
       ],
       "ans": "$y = 10(3.162)^x$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p2-p15-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Straighten the data",
     "stem": "The table gives values of $y$.\n\n$\\begin{array}{c|ccccc} x & 0 & 1 & 2 & 3 & 4 \\\\ \\hline y & 5 & 13 & 31 & 78 & 196 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Calculate $\\log y$ to three decimal places and describe the pattern.",
       "sol": [
        {
         "p": "Take the logarithm of each output and subtract neighbors."
        },
        {
         "w": "$0.699, 1.114, 1.491, 1.892, 2.292$",
         "r": "Use the log key on each value.",
         "m": "M1"
        },
        {
         "f": "[[plot -0.5 5 -0.3 3 | dots 0,0.699 1,1.114 2,1.491 3,1.892 4,2.292 | yl log y | step 1 0.5]]",
         "c": "The points are close to a line."
        },
        {
         "w": "The differences are about $0.4$ each, so the points are nearly on a line.",
         "r": "Describe the steps.",
         "m": "R1",
         "rules": [
          [
           "Semi-log plot",
           "if $y = ab^x$ with $a > 0$, then $\\log y = \\log a + x\\log b$ is a line in $x$",
           ""
          ]
         ],
         "y": "The product and power laws turn repeated multiplication into repeated addition."
        },
        {
         "k": "A nearly constant step means a nearly constant factor in $y$."
        }
       ],
       "ans": "Differences near $0.4$, so nearly linear"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Fit a line to $\\log y$ against $x$, and write an exponential model for $y$.",
       "sol": [
        {
         "p": "Do a linear regression on the transformed data, then undo the logarithm."
        },
        {
         "f": "[[plot -0.5 5 -0.3 3 | dots 0,0.699 1,1.114 2,1.491 3,1.892 4,2.292 | line 0.396,0.705 | tag 0.1,0.75 nw log a | tag 2.6,1.85 nw slope log b | yl log y | step 1 0.5]]",
         "c": "Let $a$ be the value at $0$ and let $b$ be the factor. The fitted line goes through the points."
        },
        {
         "w": "$\\log y = 0.396x + 0.705$",
         "r": "Use linear regression on $x$ and $\\log y$.",
         "m": "M1"
        },
        {
         "w": "$a = 10^{0.705} \\approx 5.07$ and $b = 10^{0.396} \\approx 2.49$",
         "r": "Undo each logarithm.",
         "m": "M1"
        },
        {
         "w": "$y = 5.07(2.49)^x$",
         "r": "Write the model.",
         "m": "A1",
         "rules": [
          [
           "Semi-log plot",
           "if $y = ab^x$ with $a > 0$, then $\\log y = \\log a + x\\log b$ is a line in $x$",
           ""
          ]
         ],
         "y": "The product and power laws turn repeated multiplication into repeated addition."
        },
        {
         "k": "At $x = 3$ the model gives about $78$."
        }
       ],
       "ans": "$y = 5.07(2.49)^x$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Interpret the slope $0.396$.",
       "sol": [
        {
         "p": "The slope is the logarithm of the factor."
        },
        {
         "w": "Each step of $1$ multiplies $y$ by $10^{0.396} \\approx 2.49$.",
         "r": "State the factor.",
         "m": "R1",
         "rules": [
          [
           "Semi-log plot",
           "if $y = ab^x$ with $a > 0$, then $\\log y = \\log a + x\\log b$ is a line in $x$",
           ""
          ]
         ],
         "y": "The product and power laws turn repeated multiplication into repeated addition."
        },
        {
         "k": "The data grow from $5$ to $13$, a factor near $2.5$."
        }
       ],
       "ans": "$y$ grows by a factor of about $2.49$ per step"
      }
     ],
     "marks": 6
    },
    {
     "id": "p2-p15-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Compare two lines",
     "stem": "Two sets of data give the semi-log lines $\\log p = 0.2x + 1$ and $\\log q = 0.3x + 0.5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $p$ and $q$ as exponential functions, with constants to three decimal places.",
       "sol": [
        {
         "p": "Undo the logarithm on each line."
        },
        {
         "w": "$p = 10(1.585)^x$",
         "r": "Raise $10$ to each side of the first line.",
         "m": "A1"
        },
        {
         "w": "$q = 3.162(1.995)^x$",
         "r": "Do the same for the second line.",
         "m": "A1",
         "rules": [
          [
           "Semi-log plot",
           "if $y = ab^x$ with $a > 0$, then $\\log y = \\log a + x\\log b$ is a line in $x$",
           ""
          ]
         ],
         "y": "The product and power laws turn repeated multiplication into repeated addition."
        },
        {
         "k": "The starting values $10$ and $10^{0.5}$ come from the two intercepts."
        }
       ],
       "ans": "$p = 10(1.585)^x$, $q = 3.162(1.995)^x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the value of $x$ at which $p = q$.",
       "sol": [
        {
         "p": "Equal quantities have equal logarithms."
        },
        {
         "f": "[[plot -1 10 -0.5 4 | line 0.2,1 | dash 0.3,0.5 | pt 5,2 nw (?, 2) | yl log | step 1 1]]",
         "c": "Solid: $\\log p$. Dashed: $\\log q$. They meet once."
        },
        {
         "w": "$0.2x + 1 = 0.3x + 0.5$",
         "r": "Set the two lines equal.",
         "m": "M1",
         "rules": [
          [
           "Equal logarithms",
           "if $\\log_b M = \\log_b N$ with $M, N > 0$, then $M = N$",
           ""
          ]
         ],
         "y": "A logarithm never repeats a value, so equal outputs come from equal inputs."
        },
        {
         "w": "$x = 5$",
         "r": "Solve the linear equation.",
         "m": "A1"
        },
        {
         "k": "Both lines give $\\log = 2$ at $5$, so $p = q = 100$."
        }
       ],
       "ans": "$5$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Which quantity is larger for $x > 5$? Explain using the slopes.",
       "sol": [
        {
         "p": "Compare how fast the two lines rise."
        },
        {
         "w": "$q$ is larger",
         "r": "Name the quantity.",
         "m": "A1"
        },
        {
         "w": "Its line has the greater slope, so after the lines cross it lies above.",
         "r": "Give the reason.",
         "m": "R1",
         "rules": [
          [
           "Semi-log plot",
           "if $y = ab^x$ with $a > 0$, then $\\log y = \\log a + x\\log b$ is a line in $x$",
           ""
          ]
         ],
         "y": "The product and power laws turn repeated multiplication into repeated addition."
        },
        {
         "k": "Far past the crossing, at $10$, the second line is half a unit higher."
        }
       ],
       "ans": "$q$, because its slope is steeper"
      }
     ],
     "marks": 6
    },
    {
     "id": "p2-p15-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Back and forth",
     "stem": "A quantity is modeled by $y = 250(0.8)^t$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $\\log y$ is a linear function of $t$, and give its slope and intercept to three decimal places.",
       "sol": [
        {
         "p": "Take logarithms of both sides and use the laws."
        },
        {
         "w": "$\\log y = \\log 250 + t\\log 0.8$",
         "r": "Split the product and bring down $t$.",
         "m": "M1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           ""
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "w": "Intercept $2.398$, slope $-0.097$",
         "r": "Evaluate the two logarithms.",
         "m": "A1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           ""
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "k": "The negative slope agrees with decay."
        }
       ],
       "ans": "slope $-0.097$, intercept $2.398$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $t$ when $\\log y = 1$, to one decimal place.",
       "sol": [
        {
         "p": "Solve the linear equation in $t$."
        },
        {
         "f": "[[plot -2 26 -0.5 3 | line -0.0969,2.398 | guide 0,1 14.4,1 | guide 14.4,0 14.4,1 | pt 14.4,1 ne (?, 1) | xl t | yl log y | step 2 1]]",
         "c": "Go across from $1$ to the line, then down."
        },
        {
         "w": "$1 = 2.398 - 0.097t$",
         "r": "Substitute $\\log y = 1$.",
         "m": "M1"
        },
        {
         "w": "$t = \\dfrac{\\log 250 - 1}{-\\log 0.8}$",
         "r": "Solve for $t$, keeping full accuracy.",
         "m": "M1"
        },
        {
         "w": "$t \\approx 14.4$",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "$250(0.8)^{14.4}$ is about $10$."
        }
       ],
       "ans": "$14.4$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "A classmate plots $y$ against $t$ and says the graph is a line. Explain why this is not so.",
       "sol": [
        {
         "p": "A line in $y$ needs equal differences."
        },
        {
         "f": "[[plot -0.5 8 -25 280 | fn 250*0.8^x ; 0 8 | dots 0,250 1,200 2,160 | xl t | yl y | step 1 50]]",
         "c": "The graph of $y$ itself is a curve. The drops get smaller."
        },
        {
         "w": "$y$ loses a percent, not a fixed amount: $250, 200, 160$",
         "r": "Show that the differences change.",
         "m": "R1",
         "rules": [
          [
           "Linear and exponential change",
           "over equal input steps a linear function adds a fixed amount and an exponential function multiplies by a fixed factor",
           ""
          ]
         ],
         "y": "A constant slope adds the same rise each time, while $ab^x$ picks up one more factor of $b$ each time."
        },
        {
         "k": "The differences are $-50$ and $-40$."
        }
       ],
       "ans": "The differences are not constant"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "p2-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A geometric sequence has first term $80$ and common ratio $\\dfrac14$. What is the third term?",
   "opts": [
    {
     "t": "$5$",
     "fb": "$80 \\cdot \\tfrac1{16}$.",
     "ok": true
    },
    {
     "t": "$1.25$",
     "fb": "That is the fourth term.",
     "ok": false,
     "y": "Multiplied three times."
    },
    {
     "t": "$20$",
     "fb": "That is the second term.",
     "ok": false,
     "y": "Multiplied only once."
    },
    {
     "t": "$79.5$",
     "fb": "That subtracts.",
     "ok": false,
     "y": "Treated the sequence as arithmetic."
    }
   ],
   "sol": [
    {
     "p": "Multiply by the ratio twice."
    },
    {
     "w": "$80 \\cdot \\left(\\dfrac14\\right)^2 = 5$",
     "r": "Two steps from the first term.",
     "rules": [
      [
       "Geometric sequence",
       "$a_n = a_1 r^{n-1}$, where $r$ is the common ratio",
       ""
      ]
     ],
     "y": "Reaching term $n$ from term $1$ takes $n - 1$ multiplications by $r$."
    },
    {
     "k": "The terms run $80, 20, 5$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A function has $f(0) = 6$, $f(1) = 9$ and $f(2) = 13.5$. Which best describes it?",
   "opts": [
    {
     "t": "Exponential with factor $3$",
     "fb": "The factor is a ratio, not a difference.",
     "ok": false,
     "y": "Took the first difference for the ratio."
    },
    {
     "t": "Quadratic with constant second difference",
     "fb": "Three points cannot settle that, and the ratio is constant.",
     "ok": false,
     "y": "Guessed a curve from the differences."
    },
    {
     "t": "Exponential with factor $1.5$",
     "fb": "Each step multiplies by $1.5$.",
     "ok": true
    },
    {
     "t": "Linear with slope $3$",
     "fb": "The second step adds $4.5$.",
     "ok": false,
     "y": "Used only the first difference."
    }
   ],
   "sol": [
    {
     "p": "Compare both ratios of neighboring values."
    },
    {
     "f": "[[plot -1 4 -2 24 | dots 0,6 1,9 2,13.5 | fd 6*1.5^x | step 1 4]]",
     "c": "The steps up get larger, so the points are not on a line."
    },
    {
     "w": "$\\dfrac96 = \\dfrac{13.5}{9} = 1.5$",
     "r": "Divide neighboring outputs.",
     "rules": [
      [
       "Linear and exponential change",
       "over equal input steps a linear function adds a fixed amount and an exponential function multiplies by a fixed factor",
       ""
      ]
     ],
     "y": "A constant slope adds the same rise each time, while $ab^x$ picks up one more factor of $b$ each time."
    },
    {
     "k": "Two more factors of $1.5$ turn $6$ into the third value."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-m3",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which function increases and is concave down?",
   "opts": [
    {
     "t": "$y = -4(2)^x$",
     "fb": "It decreases.",
     "ok": false,
     "y": "Flipped the wrong feature."
    },
    {
     "t": "$y = 4(0.5)^x$",
     "fb": "It decreases.",
     "ok": false,
     "y": "Ignored the sign."
    },
    {
     "t": "$y = 4(2)^x$",
     "fb": "It is concave up.",
     "ok": false,
     "y": "Chose increasing only."
    },
    {
     "t": "$y = -4(0.5)^x$",
     "fb": "Negative coefficient with a base below $1$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A negative coefficient makes the graph concave down, then the base sets the direction."
    },
    {
     "w": "$a < 0$ and $0 < b < 1$",
     "r": "Match the two features.",
     "rules": [
      [
       "Exponential concavity",
       "$ab^x$ with $b > 0$, $b \\ne 1$ is concave up if $a > 0$ and concave down if $a < 0$",
       ""
      ]
     ],
     "y": "Its rate of change is a multiple of $b^x$ that keeps rising when $a > 0$, and a negative $a$ turns the graph over."
    },
    {
     "f": "[[plot -2 6 -8 2 | fn -3*0.5^x | pt 0,-3 se (0, −3) | tag 3,-4 s a = −3, b = 0.5 | step 1 2]]",
     "c": "Let $a$ be the value at $0$ and let $b$ be the factor. One example has $a = -3$ and $b = 0.5$. It rises and levels off."
    },
    {
     "k": "The values $-4, -2, -1$ rise by smaller steps."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which is equal to $\\dfrac{8^{x}}{2^{x+1}}$?",
   "opts": [
    {
     "t": "$2^{2x + 1}$",
     "fb": "The $+1$ is subtracted.",
     "ok": false,
     "y": "Added the exponents below."
    },
    {
     "t": "$2^{2x - 1}$",
     "fb": "$8^x = 2^{3x}$, then subtract the exponents.",
     "ok": true
    },
    {
     "t": "$4^{x-1}$",
     "fb": "That is $2^{2x-2}$.",
     "ok": false,
     "y": "Divided the bases and kept one power."
    },
    {
     "t": "$6^{-1}$",
     "fb": "Exponents are subtracted, not bases.",
     "ok": false,
     "y": "Subtracted the bases."
    }
   ],
   "sol": [
    {
     "p": "Write both powers with base $2$."
    },
    {
     "w": "$\\dfrac{2^{3x}}{2^{x+1}} = 2^{2x - 1}$",
     "r": "Subtract the exponents.",
     "rules": [
      [
       "Quotient rule",
       "$\\dfrac{a^m}{a^n} = a^{m-n}$",
       ""
      ]
     ],
     "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
    },
    {
     "k": "Numerically at $x = 1$ the quotient is $2$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-m5",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "The number of views of a video triples every $5$ days from a start of $200$. Which gives the views after $t$ days?",
   "opts": [
    {
     "t": "$200(5)^{t/3}$",
     "fb": "The factor and period are swapped.",
     "ok": false,
     "y": "Exchanged the two numbers."
    },
    {
     "t": "$200(3)^{5t}$",
     "fb": "That triples every fifth of a day.",
     "ok": false,
     "y": "Multiplied by the period."
    },
    {
     "t": "$200 + 120t$",
     "fb": "The growth is not linear.",
     "ok": false,
     "y": "Spread the increase evenly."
    },
    {
     "t": "$200(3)^{t/5}$",
     "fb": "One factor of $3$ for each $5$ days.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The exponent counts how many $5$-day periods pass."
    },
    {
     "f": "[[plot -1 17 -400 6000 | fn 200*3^(x/5) ; 0 15.4 | dots 0,200 5,600 10,1800 15,5400 | xl t (days) | yl views | step 5 1000]]",
     "c": "Each marked point is three times as high as the one before."
    },
    {
     "w": "$200 \\cdot 3^{t/5}$",
     "r": "Let $t$ be in days.",
     "rules": [
      [
       "Exponential function",
       "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
       ""
      ]
     ],
     "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
    },
    {
     "k": "At $t = 5$ the count is $600$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "p2-a-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A residual plot of an exponential model shows points randomly above and below zero. What is the best conclusion?",
   "opts": [
    {
     "t": "The model is too high overall.",
     "fb": "The points are on both sides.",
     "ok": false,
     "y": "Counted only the low points."
    },
    {
     "t": "A linear model is needed.",
     "fb": "Nothing suggests it.",
     "ok": false,
     "y": "Switched without a pattern."
    },
    {
     "t": "The data are exact.",
     "fb": "The residuals are not all zero.",
     "ok": false,
     "y": "Read scatter as exactness."
    },
    {
     "t": "The model is appropriate.",
     "fb": "No pattern remains.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Random scatter means nothing systematic is missing."
    },
    {
     "f": "[[plot -1 8 -3 3 | dots 1,1 2,-1.4 3,0.6 4,1.5 5,-0.8 6,-1.2 7,0.7 | yl residual | step 1 1]]",
     "c": "One example. There is no curve in the points."
    },
    {
     "w": "No pattern, so suitable",
     "r": "Judge the shape of the residuals.",
     "rules": [
      [
       "Residual plot",
       "a model is suitable when its residuals show no pattern",
       ""
      ]
     ],
     "y": "A curve left in the residuals is structure that the model missed."
    },
    {
     "k": "A missed curve would show a shape."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "p2-a-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$f(x) = x - 5$ and $g(x) = x^2$. Which is $g(f(x))$?",
   "opts": [
    {
     "t": "$x^3 - 5x^2$",
     "fb": "That is a product.",
     "ok": false,
     "y": "Multiplied the two functions."
    },
    {
     "t": "$x^2 - 10x + 25$",
     "fb": "$(x - 5)^2$.",
     "ok": true
    },
    {
     "t": "$x^2 - 5$",
     "fb": "That is $f(g(x))$.",
     "ok": false,
     "y": "Applied $g$ first."
    },
    {
     "t": "$x^2 - 25$",
     "fb": "The middle term is missing.",
     "ok": false,
     "y": "Squared the two parts separately."
    }
   ],
   "sol": [
    {
     "p": "$f$ is on the inside."
    },
    {
     "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 f | poly 3.5,0 6.3,0 6.3,1.2 3.5,1.2 | name 4.9,0.6 x − 5 | arr 6.4,0.6 8.1,0.6 | name 7.25,1.25 g | part 8.2,0 9.8,0 9.8,1.2 8.2,1.2 | name 9,0.6 ?]]",
     "c": "$f$ is inside, so it works first."
    },
    {
     "w": "$(x - 5)^2 = x^2 - 10x + 25$",
     "r": "Square the whole bracket.",
     "rules": [
      [
       "Square of a binomial",
       "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
       ""
      ]
     ],
     "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
    },
    {
     "k": "The argument shifted by five vanishes there."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "The inverse of $f(x) = \\dfrac{x - 4}{3}$ is:",
   "opts": [
    {
     "t": "$\\dfrac{3}{x - 4}$",
     "fb": "That is the reciprocal.",
     "ok": false,
     "y": "Took a reciprocal."
    },
    {
     "t": "$3x + 4$",
     "fb": "Undo the division, then the subtraction.",
     "ok": true
    },
    {
     "t": "$3(x + 4)$",
     "fb": "Undo the division first.",
     "ok": false,
     "y": "Reversed the order."
    },
    {
     "t": "$\\dfrac{x + 4}{3}$",
     "fb": "Only the sign changed.",
     "ok": false,
     "y": "Did not reverse the division."
    }
   ],
   "sol": [
    {
     "p": "Reverse the operations in reverse order."
    },
    {
     "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.76,0.6 | name 2.73,1.25 − 4 | poly 3.86,0 6.66,0 6.66,1.2 3.86,1.2 | name 5.26,0.6 x − 4 | arr 6.76,0.6 8.82,0.6 | name 7.79,1.25 ÷ 3 | part 8.92,0 13.4,0 13.4,1.2 8.92,1.2 | name 11.16,0.6 (x − 4)/3]]",
     "c": "To go back, undo the last operation first."
    },
    {
     "w": "$x = \\dfrac{y - 4}{3}$, so $y = 3x + 4$",
     "r": "Swap and solve.",
     "rules": [
      [
       "Finding an inverse",
       "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
       ""
      ]
     ],
     "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
    },
    {
     "k": "The pair $(10, 2)$ is undone by the new rule, which returns $10$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which value is closest to $\\log_2 70$?",
   "opts": [
    {
     "t": "$1.85$",
     "fb": "That is $\\log_{10} 70$.",
     "ok": false,
     "y": "Used base ten."
    },
    {
     "t": "$6.1$",
     "fb": "$2^6 = 64$, just below $70$.",
     "ok": true
    },
    {
     "t": "$35$",
     "fb": "That is half of $70$.",
     "ok": false,
     "y": "Divided by the base."
    },
    {
     "t": "$7$",
     "fb": "$2^7 = 128$.",
     "ok": false,
     "y": "Chose the next power."
    }
   ],
   "sol": [
    {
     "p": "Trap the number between powers of $2$."
    },
    {
     "f": "[[plot -0.6 8 -12 140 | fn 2^x | ha 70 | pt 6,64 w (6, 64) | pt 7,128 nw (7, 128) | guide 6.13,0 6.13,70 | step 1 20]]",
     "c": "The curve $y = 2^x$ reaches the height $70$ just after $6$."
    },
    {
     "w": "$64 < 70 < 128$, close to $64$",
     "r": "Compare powers.",
     "rules": [
      [
       "Meaning of a logarithm",
       "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
       ""
      ]
     ],
     "y": "A logarithm is the exponent that the base needs to make $c$."
    },
    {
     "k": "A calculator confirms that $2$ to the power $6.13$ is near $70$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-m10",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "The function $g$ is the inverse of $f(x) = 6^x$. Which is $g(36)$?",
   "opts": [
    {
     "t": "$6$",
     "fb": "That is the base.",
     "ok": false,
     "y": "Returned the base."
    },
    {
     "t": "$2$",
     "fb": "$6^2 = 36$.",
     "ok": true
    },
    {
     "t": "$216$",
     "fb": "That raises instead of inverting.",
     "ok": false,
     "y": "Applied $f$ to $3$."
    },
    {
     "t": "$\\dfrac{1}{36}$",
     "fb": "That is a reciprocal.",
     "ok": false,
     "y": "Confused inverse with reciprocal."
    }
   ],
   "sol": [
    {
     "p": "The inverse is $\\log_6$."
    },
    {
     "w": "$g(36) = \\log_6 36 = 2$",
     "r": "Find the exponent.",
     "rules": [
      [
       "Logarithm undoes exponential",
       "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
       ""
      ]
     ],
     "y": "The two functions are inverses, so each cancels the other."
    },
    {
     "k": "The original function sends $2$ to $36$, as the inverse reverses."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-m11",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which function has the vertical asymptote $x = 3$?",
   "opts": [
    {
     "t": "$y = \\log(x + 3)$",
     "fb": "That is at $x = -3$.",
     "ok": false,
     "y": "Read the sign wrongly."
    },
    {
     "t": "$y = \\log(x - 3)$",
     "fb": "The argument is $0$ at $3$.",
     "ok": true
    },
    {
     "t": "$y = 3^x$",
     "fb": "It has a horizontal asymptote.",
     "ok": false,
     "y": "Chose an exponential."
    },
    {
     "t": "$y = \\log x - 3$",
     "fb": "Its asymptote is $x = 0$.",
     "ok": false,
     "y": "Moved down instead of right."
    }
   ],
   "sol": [
    {
     "p": "Find where the argument reaches $0$."
    },
    {
     "w": "$x - 3 = 0$ at $x = 3$",
     "r": "Set the argument to zero.",
     "rules": [
      [
       "Positive argument",
       "$\\log_b X$ is defined only when $X > 0$",
       ""
      ]
     ],
     "y": "No power of a positive base is zero or negative."
    },
    {
     "f": "[[plot -1 10 -4 4 | fn ln(x-3) ; 3.019 10 | vd 3]]",
     "c": "A graph with this asymptote."
    },
    {
     "k": "Just right of $3$ the values are very negative."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-m12",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is equal to $\\log_2 6 + \\log_2 \\dfrac{2}{3}$?",
   "opts": [
    {
     "t": "$1$",
     "fb": "The product is $4$, not $2$.",
     "ok": false,
     "y": "Cancelled wrongly."
    },
    {
     "t": "$2$",
     "fb": "$\\log_2 4$.",
     "ok": true
    },
    {
     "t": "$\\log_2 \\dfrac{20}{3}$",
     "fb": "Arguments multiply, they do not add.",
     "ok": false,
     "y": "Added inside one logarithm."
    },
    {
     "t": "$\\log_4 4$",
     "fb": "The base does not change.",
     "ok": false,
     "y": "Added the bases."
    }
   ],
   "sol": [
    {
     "p": "Adding logarithms multiplies the arguments."
    },
    {
     "w": "$\\log_2\\left(6 \\cdot \\dfrac23\\right) = \\log_2 4 = 2$",
     "r": "Multiply and evaluate.",
     "rules": [
      [
       "Product law of logarithms",
       "$\\log_b(xy) = \\log_b x + \\log_b y$",
       ""
      ]
     ],
     "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
    },
    {
     "k": "Two squared is the combined argument."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-m13",
   "type": "mcq",
   "kind": "First step",
   "stem": "The solutions of $\\log_5(x^2) = 2$ are:",
   "opts": [
    {
     "t": "$x = 5$ and $x = -5$",
     "fb": "Both give $x^2 = 25$.",
     "ok": true
    },
    {
     "t": "$x = 2$",
     "fb": "That solves a different equation.",
     "ok": false,
     "y": "Confused base and power."
    },
    {
     "t": "$x = 25$",
     "fb": "$x^2 = 25$, not $x = 25$.",
     "ok": false,
     "y": "Solved for the argument."
    },
    {
     "t": "$x = 5$ only",
     "fb": "$(-5)^2$ is also $25$.",
     "ok": false,
     "y": "Dropped the negative root."
    }
   ],
   "sol": [
    {
     "p": "Rewrite as $x^2 = 25$ and keep every value with a positive argument."
    },
    {
     "w": "$x^2 = 25$, so $x = \\pm 5$",
     "r": "Take both roots.",
     "rules": [
      [
       "Meaning of a logarithm",
       "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
       ""
      ]
     ],
     "y": "A logarithm is the exponent that the base needs to make $c$."
    },
    {
     "k": "The negative root also gives a positive argument of $25$."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-m14",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A model is $y = 8 + 5\\ln x$. What is $y$ when $x = e^2$?",
   "opts": [
    {
     "t": "$26$",
     "fb": "That multiplies $13$ by $2$.",
     "ok": false,
     "y": "Doubled the whole value."
    },
    {
     "t": "$13$",
     "fb": "That uses $\\ln e = 1$ once.",
     "ok": false,
     "y": "Read the exponent as $1$."
    },
    {
     "t": "$18$",
     "fb": "$\\ln e^2 = 2$.",
     "ok": true
    },
    {
     "t": "$8 + 5e^2$",
     "fb": "The logarithm was not applied.",
     "ok": false,
     "y": "Left out the logarithm."
    }
   ],
   "sol": [
    {
     "p": "The logarithm cancels the power of $e$."
    },
    {
     "w": "$8 + 5 \\cdot 2 = 18$",
     "r": "Put the value into the formula.",
     "rules": [
      [
       "Logarithm undoes exponential",
       "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
       ""
      ]
     ],
     "y": "The two functions are inverses, so each cancels the other."
    },
    {
     "k": "At $x = 1$ the value would be $8$."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "p2-a-s-m15",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A semi-log plot of $\\ln y$ against $x$ is a line with slope $0.5$ and intercept $\\ln 3$. Which is $y$?",
   "opts": [
    {
     "t": "$3e^{0.5x}$",
     "fb": "Raise $e$ to both sides.",
     "ok": true
    },
    {
     "t": "$3 + 0.5x$",
     "fb": "The logarithm was forgotten.",
     "ok": false,
     "y": "Treated the line as $y$."
    },
    {
     "t": "$e^{3} \\cdot 0.5^{x}$",
     "fb": "That reverses both parts.",
     "ok": false,
     "y": "Put the slope in the base."
    },
    {
     "t": "$0.5e^{3x}$",
     "fb": "The numbers are swapped.",
     "ok": false,
     "y": "Swapped intercept and slope."
    }
   ],
   "sol": [
    {
     "p": "Undo $\\ln$ on the whole equation."
    },
    {
     "f": "[[plot -1 5 -1 5 | line 0.5,1.0986 | pt 0,1.099 nw ln 3 | tag 3,2.8 nw slope 0.5 | yl ln y | step 1 1]]",
     "c": "The intercept gives the starting value and the slope gives the growth."
    },
    {
     "w": "$y = e^{\\ln 3 + 0.5x} = 3e^{0.5x}$",
     "r": "Split the sum of exponents.",
     "rules": [
      [
       "Semi-log plot",
       "if $y = ab^x$ with $a > 0$, then $\\log y = \\log a + x\\log b$ is a line in $x$",
       ""
      ]
     ],
     "y": "The product and power laws turn repeated multiplication into repeated addition."
    },
    {
     "k": "The curve meets the vertical axis at $3$, matching the intercept."
    }
   ],
   "marks": 1,
   "pages": [
    15
   ],
   "calc": true
  },
  {
   "id": "p2-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A missing term",
   "stem": "A geometric sequence has $g_3 = 20$ and $g_6 = 160$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the common ratio.",
     "sol": [
      {
       "p": "Three steps separate the two terms."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 20 | arr 1.7,0.6 3.76,0.6 | name 2.73,1.25 × r | poly 3.86,0 5.46,0 5.46,1.2 3.86,1.2 | name 4.66,0.6 ? | arr 5.56,0.6 7.62,0.6 | name 6.59,1.25 × r | poly 7.72,0 9.32,0 9.32,1.2 7.72,1.2 | name 8.52,0.6 ? | arr 9.42,0.6 11.48,0.6 | name 10.45,1.25 × r | part 11.58,0 13.54,0 13.54,1.2 11.58,1.2 | name 12.56,0.6 160]]",
       "c": "Let $r$ be the common ratio. From term $3$ to term $6$ there are three steps."
      },
      {
       "w": "$160 = 20r^3$",
       "r": "Relate the terms.",
       "m": "M1",
       "rules": [
        [
         "Term from a known term",
         "arithmetic: $a_n = a_k + d(n - k)$. Geometric: $g_n = g_k\\, r^{n-k}$",
         "geometric with $k = 3$ and $n = 6$"
        ]
       ],
       "y": "From term $k$ to term $n$ there are $n - k$ equal steps, each adding $d$ or multiplying by $r$."
      },
      {
       "w": "$r = 2$",
       "r": "Take the cube root.",
       "m": "A1"
      },
      {
       "k": "Doubling three times carries the third term to the sixth."
      }
     ],
     "ans": "$r = 2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the first term and the value of $g_{10}$.",
     "sol": [
      {
       "p": "Step back to the first term, then forward."
      },
      {
       "w": "$g_1 = \\dfrac{20}{4} = 5$",
       "r": "Divide by the ratio twice.",
       "m": "A1"
      },
      {
       "w": "$g_{10} = 5 \\cdot 2^9 = 2560$",
       "r": "Use the geometric rule.",
       "m": "A1",
       "rules": [
        [
         "Geometric sequence",
         "$a_n = a_1 r^{n-1}$, where $r$ is the common ratio",
         ""
        ]
       ],
       "y": "Reaching term $n$ from term $1$ takes $n - 1$ multiplications by $r$."
      },
      {
       "k": "From $160$ four more doublings give $2560$."
      }
     ],
     "ans": "$g_1 = 5$, $g_{10} = 2560$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Which change?",
   "stem": "A phone plan costs $300$ baht in month $1$ and $345$ baht in month $2$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the cost in month $n$ if it rises by a fixed amount each month, and if it rises by a fixed percent.",
     "sol": [
      {
       "p": "Two readings give the step or the factor."
      },
      {
       "w": "Fixed amount: $300 + 45(n - 1)$",
       "r": "The rise is $45$.",
       "m": "A1",
       "rules": [
        [
         "Arithmetic sequence",
         "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
         ""
        ]
       ],
       "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
      },
      {
       "w": "Fixed percent: $300(1.15)^{n - 1}$",
       "r": "The factor is $\\dfrac{345}{300} = 1.15$.",
       "m": "A1",
       "rules": [
        [
         "Geometric sequence",
         "$a_n = a_1 r^{n-1}$, where $r$ is the common ratio",
         ""
        ]
       ],
       "y": "Reaching term $n$ from term $1$ takes $n - 1$ multiplications by $r$."
      },
      {
       "k": "Both give $345$ at $n = 2$."
      }
     ],
     "ans": "$300 + 45(n-1)$; $300(1.15)^{n-1}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the difference between the two costs in month $6$, to the nearest baht.",
     "sol": [
      {
       "p": "Evaluate both rules at $n = 6$."
      },
      {
       "f": "[[plot -0.5 7.4 -50 700 | dots 1,345 2,390 3,435 4,480 5,525 | open 1,345 2,396.75 3,456.26 4,524.7 5,603.41 | tag 5,525 e 525 | tag 5,603.41 e 603.41 | xl months after month 1 | yl cost (baht) | step 1 100]]",
       "c": "Solid points: a fixed amount. Open points: a fixed percent. Month $6$ is $5$ months after month $1$."
      },
      {
       "w": "$525$ and $603.41$",
       "r": "Substitute $n = 6$.",
       "m": "M1"
      },
      {
       "w": "Difference about $78$ baht",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "The percent plan has pulled ahead."
      }
     ],
     "ans": "About $78$ baht"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Describe the graph",
   "stem": "$f(x) = 10(0.6)^x - 2$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the horizontal asymptote, and whether $f$ is increasing or decreasing and concave up or down.",
     "sol": [
      {
       "p": "The shift moves the asymptote, and the base and sign set the shape."
      },
      {
       "w": "$y = -2$",
       "r": "The power tends to $0$ on the right.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         ""
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "w": "Decreasing and concave up",
       "r": "$a > 0$ and $0 < b < 1$.",
       "m": "A1",
       "rules": [
        [
         "Exponential concavity",
         "$ab^x$ with $b > 0$, $b \\ne 1$ is concave up if $a > 0$ and concave down if $a < 0$",
         ""
        ]
       ],
       "y": "Its rate of change is a multiple of $b^x$ that keeps rising when $a > 0$, and a negative $a$ turns the graph over."
      },
      {
       "k": "Two sample values, $8$ then $4$, show the fall slowing."
      }
     ],
     "ans": "$y = -2$; decreasing, concave up"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $\\displaystyle\\lim_{x \\to -\\infty} f(x)$ and the value of $x$ for which $f(x) = 0$, to two decimal places.",
     "sol": [
      {
       "p": "Look to the left, then solve with a logarithm."
      },
      {
       "f": "[[plot -2 7 -4 16 | fn 10*0.6^x-2 | ha -2 | pt 0,8 ne (0, 8) | pt 3.15,0 ne (?, 0) | step 1 2]]",
       "c": "To the left the graph rises without end. It crosses the $x$-axis once."
      },
      {
       "w": "$\\infty$",
       "r": "A base below $1$ grows on the left.",
       "m": "A1"
      },
      {
       "w": "$x = \\dfrac{\\ln 0.2}{\\ln 0.6} \\approx 3.15$",
       "r": "Solve $0.6^x = 0.2$.",
       "m": "A1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         ""
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "k": "Raising $0.6$ to the solution brings the function back to zero."
      }
     ],
     "ans": "$\\infty$; $x \\approx 3.15$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Same function, new shape",
   "stem": "$g(x) = 2^{3x - 1}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $g(x)$ in the form $a \\cdot b^x$.",
     "sol": [
      {
       "p": "Separate the exponent."
      },
      {
       "w": "$2^{3x} \\cdot 2^{-1}$",
       "r": "Split the power.",
       "m": "M1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         ""
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$\\dfrac12 \\cdot 8^x$",
       "r": "Write $2^{3x}$ as $8^x$.",
       "m": "A1"
      },
      {
       "k": "Both forms give $4$ when the input is $1$."
      }
     ],
     "ans": "$\\dfrac12 \\cdot 8^x$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Describe $g$ as a transformation of $h(x) = 8^x$, and as a horizontal dilation and translation of $k(x) = 2^x$.",
     "sol": [
      {
       "p": "Read the two forms."
      },
      {
       "w": "Vertical dilation of $8^x$ by $\\dfrac12$",
       "r": "Use the first form.",
       "m": "A1"
      },
      {
       "w": "Horizontal dilation of $2^x$ by $\\dfrac13$, then shift right $\\dfrac13$",
       "r": "Write $3x - 1 = 3(x - \\tfrac13)$.",
       "m": "A1",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         ""
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "k": "Following one point, $\\tfrac13$ on $g$ matches the start of $2^x$."
      }
     ],
     "ans": "Dilation $\\frac12$ of $8^x$; dilation $\\frac13$ and right $\\frac13$ of $2^x$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Club members",
   "stem": "A new club has $72$ members after $t = 1$ month and $162$ after $t = 3$ months. The number of members is modeled by $P(t) = ab^t$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $a$ and $b$.",
     "sol": [
      {
       "p": "Divide the two equations."
      },
      {
       "w": "$b^2 = \\dfrac{162}{72} = \\dfrac94$, so $b = 1.5$",
       "r": "Take the positive root.",
       "m": "A1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         ""
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "$a = \\dfrac{72}{1.5} = 48$",
       "r": "Use the first reading.",
       "m": "A1"
      },
      {
       "k": "Three factors of $1.5$ take $48$ to the second reading."
      }
     ],
     "ans": "$a = 48$, $b = 1.5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the average rate of change of $P$ from $t = 1$ to $t = 4$, with units.",
     "sol": [
      {
       "p": "Compute $P(4)$ and divide the change by $3$."
      },
      {
       "w": "$P(4) = 243$",
       "r": "Multiply $162$ by $1.5$.",
       "m": "M1"
      },
      {
       "f": "[[plot -0.6 5 -30 320 | fn 48*1.5^x ; 0 4.6 | seg 1,72 4,243 -- | pt 1,72 se (1, 72) | pt 4,243 nw (4, 243) | xl t (months) | yl members P | step 1 50]]",
       "c": "The rate is the slope between the two points."
      },
      {
       "w": "$\\dfrac{243 - 72}{3} = 57$ members per month",
       "r": "Divide the change.",
       "m": "A1",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = 1$, $q = 4$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "k": "Three months at the average rate recover $P(4)$."
      }
     ],
     "ans": "$57$ members per month"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "p2-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Too high or too low",
   "stem": "A model $y = 50(0.9)^x$ is compared with data. At $x = 3$ the actual value is $38$, and at $x = 5$ it is $28$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the residual at $x = 3$ and at $x = 5$, to two decimal places.",
     "sol": [
      {
       "p": "Predict, then subtract."
      },
      {
       "w": "$38 - 36.45 = 1.55$",
       "r": "Use $50(0.9)^3 = 36.45$.",
       "m": "A1"
      },
      {
       "w": "$28 - 29.52 = -1.52$",
       "r": "Use $50(0.9)^5 \\approx 29.52$.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         ""
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "One is positive and one negative."
      }
     ],
     "ans": "$1.55$ and $-1.52$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State whether the model overestimates or underestimates at each point.",
     "sol": [
      {
       "p": "Use the sign of each residual."
      },
      {
       "f": "[[plot -0.6 7 -5 58 | fn 50*0.9^x ; 0 7 | pt 3,38 ne (3, 38) | pt 5,28 sw (5, 28) | step 1 10]]",
       "c": "One point is above the model and the other is below it."
      },
      {
       "w": "At $x = 3$ underestimate",
       "r": "The residual is positive.",
       "m": "A1"
      },
      {
       "w": "At $x = 5$ overestimate",
       "r": "The residual is negative.",
       "m": "A1",
       "rules": [
        [
         "Over and under estimates",
         "a positive residual means the model is too low, and a negative residual means it is too high",
         ""
        ]
       ],
       "y": "The residual is actual minus predicted."
      },
      {
       "k": "The actual values are above, then below, the curve."
      }
     ],
     "ans": "Underestimate, then overestimate"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "p2-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Composite from a rule",
   "stem": "$f(x) = \\sqrt{x + 1}$ and $g(x) = x^2 - 2x$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $f(g(4))$ and $g(f(8))$.",
     "sol": [
      {
       "p": "Inside function first."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 4 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 f | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
       "c": "For $f(g(4))$, $g$ works first."
      },
      {
       "w": "$g(4) = 8$, so $f(8) = 3$",
       "r": "Evaluate inside then outside.",
       "m": "A1"
      },
      {
       "w": "$f(8) = 3$, so $g(3) = 3$",
       "r": "Evaluate inside then outside.",
       "m": "A1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         ""
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "Both routes give $3$, by coincidence of these numbers."
      }
     ],
     "ans": "$3$ and $3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $f(g(x))$ and state its domain.",
     "sol": [
      {
       "p": "Substitute, then require a nonnegative radicand."
      },
      {
       "w": "$f(g(x)) = \\sqrt{x^2 - 2x + 1} = |x - 1|$",
       "r": "Recognize the square.",
       "m": "A1",
       "rules": [
        [
         "Square root of a square",
         "$\\sqrt{a^2} = |a|$",
         ""
        ]
       ],
       "y": "A square root is never negative: $\\sqrt{(-3)^2} = \\sqrt9 = 3$, which is $|-3|$."
      },
      {
       "w": "Domain all real numbers",
       "r": "The square is never negative.",
       "m": "A1"
      },
      {
       "f": "[[plot -3 5 -1 5 | fn abs(x-1) | pt 1,0 s (1, 0)]]",
       "c": "The graph of $y = |x - 1|$ exists for every $x$."
      },
      {
       "k": "A negative input, $-3$, still gives a positive distance of $4$."
      }
     ],
     "ans": "$|x - 1|$; all real numbers"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A rational inverse",
   "stem": "$f(x) = \\dfrac{x + 2}{x - 4}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $f^{-1}(x)$.",
     "sol": [
      {
       "p": "Swap, clear the fraction, then collect $y$."
      },
      {
       "w": "$x(y - 4) = y + 2$",
       "r": "Write $x = \\dfrac{y+2}{y-4}$ and clear it.",
       "m": "M1"
      },
      {
       "w": "$y(x - 1) = 4x + 2$",
       "r": "Collect the $y$ terms.",
       "m": "M1"
      },
      {
       "w": "$f^{-1}(x) = \\dfrac{4x + 2}{x - 1}$",
       "r": "Divide the top by the bottom.",
       "m": "A1",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         ""
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "k": "The inverse takes $4$ back to $6$, the input that produced it."
      }
     ],
     "ans": "$\\dfrac{4x + 2}{x - 1}$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "State the number that $f^{-1}$ cannot take.",
     "sol": [
      {
       "p": "The denominator of the inverse cannot vanish."
      },
      {
       "w": "$x = 1$",
       "r": "It is the horizontal asymptote of $f$.",
       "m": "A1",
       "rules": [
        [
         "Inverse domain and range",
         "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
         ""
        ]
       ],
       "y": "The inverse runs backwards, so the old outputs are the new inputs."
      },
      {
       "f": "[[plot -9 11 -8 14 | fn (4*x+2)/(x-1) ; -9 0.5 | fn (4*x+2)/(x-1) ; 1.6 11 | vd 1 | ha 4 | step 2 2]]",
       "c": "The graph of $f^{-1}$ has the asymptotes $x = 1$ and $y = 4$."
      },
      {
       "k": "$\\dfrac{x+2}{x-4} = 1$ has no solution."
      }
     ],
     "ans": "$1$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Exact logarithms",
   "stem": "Find each value without a calculator.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$\\log_4 32$",
     "sol": [
      {
       "p": "Use base $2$."
      },
      {
       "w": "$4^{u} = 32$ gives $2^{2u} = 2^5$",
       "r": "Let $u$ be the value and rewrite.",
       "m": "M1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         ""
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$u = \\dfrac52$",
       "r": "Solve the exponent equation.",
       "m": "A1"
      },
      {
       "k": "The power $4^{2.5}$ is indeed $32$."
      }
     ],
     "ans": "$\\dfrac52$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$\\log 0.001 + \\ln e^4$",
     "sol": [
      {
       "p": "Evaluate each logarithm."
      },
      {
       "w": "$\\log 0.001 = -3$ and $\\ln e^4 = 4$",
       "r": "Read both as exponents.",
       "m": "M1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         ""
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "w": "Sum $1$",
       "r": "Add.",
       "m": "A1"
      },
      {
       "k": "The first argument is ten to the power $-3$."
      }
     ],
     "ans": "$1$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Invert a growth model",
   "stem": "The amount is $A(t) = 250 \\cdot 2^{t/6}$, with $t$ in years.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $t$ as a function of the amount $A$.",
     "sol": [
      {
       "p": "Undo the multiplication, the power and the division."
      },
      {
       "w": "$2^{t/6} = \\dfrac{A}{250}$",
       "r": "Isolate the power.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$t = 6\\log_2 \\dfrac{A}{250}$",
       "r": "Read it as a logarithm.",
       "m": "A1"
      },
      {
       "k": "Testing the formula, an amount of $500$ is reached after $6$ years."
      }
     ],
     "ans": "$6\\log_2 \\dfrac{A}{250}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "After how long is the amount $2000$?",
     "sol": [
      {
       "p": "Put $2000$ into the inverse."
      },
      {
       "f": "[[plot -2 21 -200 2600 | fn 250*2^(x/6) ; 0 19.9 | dots 0,250 6,500 12,1000 | guide 0,2000 18,2000 | guide 18,0 18,2000 | pt 18,2000 nw (?, 2000) | xl t (years) | yl A | step 6 500]]",
       "c": "Each marked point is twice as high as the one before."
      },
      {
       "w": "$t = 6\\log_2 8 = 18$ years",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "w": "Three doublings of $250$ reach $2000$.",
       "r": "Explain.",
       "m": "R1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         ""
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "k": "Counting doublings by hand, the amount passes $500$ and $1000$ to reach $2000$."
      }
     ],
     "ans": "$18$ years"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "A logarithm moved",
   "stem": "$k(x) = \\log_2(x + 4) - 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the domain, vertical asymptote and $x$-intercept.",
     "sol": [
      {
       "p": "Look at the argument, then solve $k(x) = 0$."
      },
      {
       "w": "Domain $x > -4$, asymptote $x = -4$",
       "r": "The argument must be positive.",
       "m": "A1",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         ""
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "w": "$\\log_2(x + 4) = 1$, so $x = -2$",
       "r": "Solve for the intercept.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "The intercept satisfies the rule, leaving zero."
      }
     ],
     "ans": "$x > -4$; $x = -4$; $(-2, 0)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $k(4)$ and $k(12)$, and say what the two values show about concavity.",
     "sol": [
      {
       "p": "Compare the rises over equal steps."
      },
      {
       "f": "[[plot -6 14 -4 5 | fn ln(x+4)/ln(2)-1 ; -3.87 14 | vd -4 | pt -2,0 se (−2, 0) | pt 4,2 se (4, 2) | pt 12,3 se (12, 3) | step 2 1]]",
       "c": "The steps up take longer and longer."
      },
      {
       "w": "$k(4) = 2$ and $k(12) = 3$",
       "r": "Work out the value.",
       "m": "M1"
      },
      {
       "w": "From $-2$ to $4$ the rise is $2$, from $4$ to $12$ only $1$ for a wider step, so concave down",
       "r": "Compare rates.",
       "m": "R1"
      },
      {
       "k": "The average rates are $\\tfrac13$ and $\\tfrac18$."
      }
     ],
     "ans": "$2$ and $3$; concave down"
    }
   ],
   "marks": 4,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Rewrite and solve",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $2\\log_3 x - \\log_3 9$ as a single logarithm.",
     "sol": [
      {
       "p": "Use the power and quotient laws."
      },
      {
       "w": "$\\log_3 x^2 - \\log_3 9$",
       "r": "Bring the factor inside.",
       "m": "M1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         ""
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$\\log_3 \\dfrac{x^2}{9}$",
       "r": "Turn the difference into one logarithm.",
       "m": "A1",
       "rules": [
        [
         "Quotient law of logarithms",
         "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
         ""
        ]
       ],
       "y": "Dividing powers of $b$ subtracts their exponents."
      },
      {
       "k": "At $x = 9$ both give $2$."
      }
     ],
     "ans": "$\\log_3 \\dfrac{x^2}{9}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Hence solve $2\\log_3 x - \\log_3 9 = 2$, $x > 0$.",
     "sol": [
      {
       "p": "Turn the single logarithm into a power."
      },
      {
       "w": "$\\dfrac{x^2}{9} = 9$",
       "r": "Rewrite.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$x = 9$",
       "r": "Take the positive root.",
       "m": "A1"
      },
      {
       "k": "Substituting nine leaves a value of two, as required."
      }
     ],
     "ans": "$9$"
    }
   ],
   "marks": 4,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "An inequality in base 2",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $2^{x} < 40$ exactly.",
     "sol": [
      {
       "p": "Take $\\log_2$, which keeps the order."
      },
      {
       "f": "[[plot -1 7 -6 70 | fn 2^x ; -1 5.32 | fd 2^x ; 5.32 6.13 | ha 40 | open 5.32,40 | step 1 10]]",
       "c": "The solid part of $y = 2^x$ is below the height $40$."
      },
      {
       "w": "$x < \\log_2 40$",
       "r": "Since $\\log_2$ increases.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$\\approx 5.32$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "The bound lies between the exponents $5$ and $6$."
      }
     ],
     "ans": "$x < \\log_2 40 \\approx 5.32$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $\\log_2(x + 1) \\le 3$.",
     "sol": [
      {
       "p": "Combine the domain with the inequality."
      },
      {
       "w": "Domain $x > -1$",
       "r": "The argument is positive.",
       "m": "A1",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         ""
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "w": "$x + 1 \\le 8$",
       "r": "Undo the logarithm.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$-1 < x \\le 7$",
       "r": "Intersect the two.",
       "m": "A1"
      },
      {
       "f": "[[nl -2 9 1 | (-1,7] ]]",
       "c": "The domain gives the left end."
      },
      {
       "k": "The boundary value $7$ makes the logarithm exactly $3$."
      }
     ],
     "ans": "$-1 < x \\le 7$"
    }
   ],
   "marks": 5,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "A logarithmic reading",
   "stem": "A model for the number of words learned is $W(t) = 120 + 90\\ln t$, with $t \\ge 1$ in days.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $W(1)$ and the number of days needed to learn $390$ words, to one decimal place.",
     "sol": [
      {
       "p": "Use $\\ln 1 = 0$, then solve."
      },
      {
       "w": "$W(1) = 120$",
       "r": "$\\ln 1 = 0$.",
       "m": "A1"
      },
      {
       "w": "$\\ln t = 3$, so $t = e^3 \\approx 20.1$",
       "r": "Solve the equation.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "Three more units of $90$ above $120$ make the target."
      }
     ],
     "ans": "$120$ words; about $20.1$ days"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the increase from day $10$ to day $20$, and say what the model predicts for day $20$ to day $40$.",
     "sol": [
      {
       "p": "Each doubling adds the same amount."
      },
      {
       "f": "[[plot -4 44 -40 520 | fn 120+90*ln(x) ; 1 44 | guide 10,327.2 20,327.2 | guide 20,327.2 20,389.6 | guide 20,389.6 40,389.6 | guide 40,389.6 40,452 | dots 10,327.2 20,389.6 40,452 | xl t (days) | yl words W | step 10 100]]",
       "c": "Each time $t$ doubles, the curve rises by the same step."
      },
      {
       "w": "$90\\ln 2 \\approx 62$ words",
       "r": "Subtract the two values.",
       "m": "M1",
       "rules": [
        [
         "Quotient law of logarithms",
         "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
         ""
        ]
       ],
       "y": "Dividing powers of $b$ subtracts their exponents."
      },
      {
       "w": "The same, about $62$ words",
       "r": "Both are doublings.",
       "m": "A1"
      },
      {
       "k": "The difference of the logarithms only depends on the ratio of the days."
      }
     ],
     "ans": "About $62$ words in each period"
    }
   ],
   "marks": 4,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "p2-a-s-f15",
   "type": "frq",
   "level": "On-level",
   "title": "From a semi-log line",
   "stem": "Data give the line $\\log y = 0.25x + 1.5$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $y$ in the form $ab^x$, to three decimal places.",
     "sol": [
      {
       "p": "Raise $10$ to both sides."
      },
      {
       "w": "$y = 10^{1.5} \\cdot 10^{0.25x}$",
       "r": "Split the exponent.",
       "m": "M1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         ""
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$y = 31.623(1.778)^x$",
       "r": "Evaluate both powers.",
       "m": "A1"
      },
      {
       "k": "Reading the intercept, the line starts at $1.5$ when $x$ is zero."
      }
     ],
     "ans": "$31.623(1.778)^x$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $x$ when $y = 1000$.",
     "sol": [
      {
       "p": "Use $\\log 1000 = 3$."
      },
      {
       "f": "[[plot -1 9 -0.5 5 | line 0.25,1.5 | pt 6,3 nw (?, 3) | pt 0,1.5 nw (0, 1.5) | guide 0,3 6,3 | guide 6,0 6,3 | yl log y | step 1 1]]",
       "c": "$\\log 1000 = 3$, so go across from $3$ to the line, then down."
      },
      {
       "w": "$0.25x + 1.5 = 3$",
       "r": "Put $\\log y = 3$.",
       "m": "M1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         ""
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "w": "$x = 6$",
       "r": "Solve the linear equation.",
       "m": "A1"
      },
      {
       "k": "A thousand is ten cubed."
      }
     ],
     "ans": "$6$"
    }
   ],
   "marks": 4,
   "pages": [
    15
   ],
   "calc": true
  },
  {
   "id": "p2-a-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "A savings plan",
   "stem": "An account starts with $12\\,000$ baht and earns $5\\%$ a year, so $B(t) = 12\\,000(1.05)^t$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that the balances at whole years form a geometric sequence and give its ratio.",
     "sol": [
      {
       "p": "Compare neighboring years."
      },
      {
       "w": "$\\dfrac{B(t+1)}{B(t)} = 1.05$",
       "r": "Divide neighboring balances.",
       "m": "M1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         ""
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "So geometric with ratio $1.05$",
       "r": "State it.",
       "m": "A1"
      },
      {
       "k": "The first year's balance divided by the start gives the ratio."
      }
     ],
     "ans": "Ratio $1.05$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $B(10)$ to the nearest baht and the average rate of change over the first ten years.",
     "sol": [
      {
       "p": "Evaluate, then divide the change by $10$."
      },
      {
       "w": "$B(10) \\approx 19\\,547$",
       "r": "Substitute $t = 10$.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 12 -2000 24000 | fn 12000*1.05^x ; 0 12 | seg 0,12000 10,19547 -- | pt 0,12000 se (0, 12000) | pt 10,19547 nw (10, 19547) | xl t (years) | yl B (baht) | step 1 4000]]",
       "c": "The rate is the slope between the two points."
      },
      {
       "w": "$\\approx 755$ baht per year",
       "r": "Divide $7547$ by $10$.",
       "m": "A1",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = 0$, $q = 10$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "k": "The first year adds $600$, less than the average over ten years."
      }
     ],
     "ans": "$19\\,547$ baht; $755$ baht per year"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Write $B$ with a multiplier for one month and find it to five decimal places.",
     "sol": [
      {
       "p": "A twelfth root spreads the yearly factor over months."
      },
      {
       "w": "$1.05^t = \\left(1.05^{1/12}\\right)^{12t}$",
       "r": "Rewrite the exponent.",
       "m": "M1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         ""
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "Monthly factor $1.00407$",
       "r": "Evaluate the root.",
       "m": "A1"
      },
      {
       "k": "Twelve monthly factors rebuild a year of growth."
      }
     ],
     "ans": "$1.00407$"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2,
    4,
    5
   ],
   "calc": true
  },
  {
   "id": "p2-a-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "A curve and its inverse",
   "stem": "$f(x) = 2^{x} - 3$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the range of $f$ and find $f(0)$ and $f(3)$.",
     "sol": [
      {
       "p": "The power is positive, then shifted down."
      },
      {
       "w": "Range $(-3, \\infty)$",
       "r": "The power is always positive.",
       "m": "A1"
      },
      {
       "w": "$f(0) = -2$, $f(3) = 5$",
       "r": "Put the value into the formula.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         ""
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "k": "Both values exceed $-3$."
      }
     ],
     "ans": "$(-3, \\infty)$; $-2$, $5$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $f^{-1}(x)$ and its domain.",
     "sol": [
      {
       "p": "Swap and solve with a logarithm."
      },
      {
       "w": "$x + 3 = 2^y$",
       "r": "Swap and add $3$.",
       "m": "M1",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         ""
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "w": "$f^{-1}(x) = \\log_2(x + 3)$",
       "r": "Read as a logarithm.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "f": "[[plot -5 9 -5 9 | fn 2^x-3 ; -5 3.58 | fd ln(x+3)/ln(2) ; -2.96 9 | dash 1,0 | ha -3 | vd -3 | step 2 2]]",
       "c": "The inverse is dashed. The asymptote $y = -3$ becomes $x = -3$."
      },
      {
       "w": "Domain $x > -3$",
       "r": "The range of $f$.",
       "m": "A1",
       "rules": [
        [
         "Inverse domain and range",
         "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
         ""
        ]
       ],
       "y": "The inverse runs backwards, so the old outputs are the new inputs."
      },
      {
       "k": "A point check: the inverse sends $5$ to $3$, and $f(3)$ is $5$."
      }
     ],
     "ans": "$\\log_2(x + 3)$; $x > -3$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find $f^{-1}(13)$ and explain what it means for $f$.",
     "sol": [
      {
       "p": "Evaluate the inverse and translate back."
      },
      {
       "w": "$\\log_2 16 = 4$",
       "r": "Substitute $13$.",
       "m": "A1"
      },
      {
       "w": "$f(4) = 13$",
       "r": "State the meaning.",
       "m": "R1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "k": "Running $f$ at $4$ lands on $13$."
      }
     ],
     "ans": "$4$, meaning $f(4) = 13$"
    }
   ],
   "marks": 7,
   "pages": [
    8,
    9,
    11
   ],
   "calc": false
  },
  {
   "id": "p2-a-s-f18",
   "type": "frq",
   "level": "Multistage",
   "title": "Two ways to model",
   "stem": "The table shows a population $y$, in thousands, after $x$ years.\n\n$\\begin{array}{c|ccccc} x & 0 & 1 & 2 & 3 & 4 \\\\ \\hline y & 12 & 16 & 23 & 31 & 44 \\end{array}$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find an exponential regression model, to three decimal places.",
     "sol": [
      {
       "p": "Use exponential regression."
      },
      {
       "w": "$y = 11.825(1.385)^x$",
       "r": "Choose EXP in the regression menu.",
       "m": "A1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         ""
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "[[plot -1 5 0 55 | fn 11.825*1.385^x ; 0 4 | dots 0,12 1,16 2,23 3,31 4,44 | step 1 10]]",
       "r": "The curve follows the points.",
       "m": "R1"
      },
      {
       "k": "At $x = 4$ the model gives about $43.5$, near $44$."
      }
     ],
     "ans": "$11.825(1.385)^x$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the residual at $x = 4$ and say whether the model is too high or too low there.",
     "sol": [
      {
       "p": "Predict and subtract."
      },
      {
       "w": "$44 - 43.6 = 0.4$",
       "r": "Actual minus predicted.",
       "m": "A1"
      },
      {
       "w": "Too low",
       "r": "The residual is positive.",
       "m": "A1",
       "rules": [
        [
         "Over and under estimates",
         "a positive residual means the model is too low, and a negative residual means it is too high",
         ""
        ]
       ],
       "y": "The residual is actual minus predicted."
      },
      {
       "k": "The last point sits above the curve."
      }
     ],
     "ans": "About $0.4$; too low"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Write $\\ln y$ as a linear function of $x$ for this model.",
     "sol": [
      {
       "p": "Take $\\ln$ of the model."
      },
      {
       "w": "$\\ln y = \\ln 11.825 + x\\ln 1.385$",
       "r": "Use the laws.",
       "m": "M1",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         ""
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "w": "$\\ln y \\approx 2.470 + 0.326x$",
       "r": "Work out the value.",
       "m": "A1",
       "rules": [
        [
         "Semi-log plot",
         "if $y = ab^x$ with $a > 0$, then $\\log y = \\log a + x\\log b$ is a line in $x$",
         ""
        ]
       ],
       "y": "The product and power laws turn repeated multiplication into repeated addition."
      },
      {
       "k": "The constant $e^{2.470}$ returns about $11.8$."
      }
     ],
     "ans": "$\\ln y \\approx 2.470 + 0.326x$"
    }
   ],
   "marks": 6,
   "pages": [
    5,
    6,
    15
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "p2-b-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "An arithmetic sequence has $a_1 = 50$ and $a_2 = 43$. What is $a_6$?",
   "opts": [
    {
     "t": "$85$",
     "fb": "The difference is negative.",
     "ok": false,
     "y": "Added where the sequence falls."
    },
    {
     "t": "$15$",
     "fb": "$50 + 5(-7)$.",
     "ok": true
    },
    {
     "t": "$8$",
     "fb": "That is the seventh term.",
     "ok": false,
     "y": "Used six steps."
    },
    {
     "t": "$22$",
     "fb": "That is $50 - 4(7)$.",
     "ok": false,
     "y": "Used four steps."
    }
   ],
   "sol": [
    {
     "p": "Count five steps from the first term."
    },
    {
     "f": "[[plot -0.6 8 -6 58 | dots 1,50 2,43 3,36 4,29 5,22 6,15 | tag 1,50 e a₁ | tag 6,15 e a₆ = ? | xl term number | yl term | step 1 10]]",
     "c": "From term $1$ to term $6$ there are $5$ steps."
    },
    {
     "w": "$a_6 = 50 + 5(-7) = 15$",
     "r": "Apply the common difference five times.",
     "rules": [
      [
       "Arithmetic sequence",
       "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
       ""
      ]
     ],
     "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
    },
    {
     "k": "The terms run $50, 43, 36, 29, 22, 15$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Over each equal interval, $p$ loses $12$ units and $q$ loses $12\\%$. Which is correct?",
   "opts": [
    {
     "t": "$p$ is exponential and $q$ is linear.",
     "fb": "The names are reversed.",
     "ok": false,
     "y": "Swapped the two kinds of change."
    },
    {
     "t": "Both are exponential.",
     "fb": "A fixed amount is not a factor.",
     "ok": false,
     "y": "Treated a fixed loss as a factor."
    },
    {
     "t": "Both are linear.",
     "fb": "A percent loss shrinks in size.",
     "ok": false,
     "y": "Treated a percent as a fixed amount."
    },
    {
     "t": "$p$ is linear and $q$ is exponential.",
     "fb": "One subtracts, one multiplies.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Ask whether the change is an amount or a factor."
    },
    {
     "f": "[[plot -0.6 8 -10 110 | line -12,100 | fd 100*0.88^x ; 0 8 | step 1 20]]",
     "c": "One example with both starting at $100$. Solid: $p$. Dashed: $q$."
    },
    {
     "w": "Fixed amount for $p$, fixed factor $0.88$ for $q$",
     "r": "Name each pattern.",
     "rules": [
      [
       "Linear and exponential change",
       "over equal input steps a linear function adds a fixed amount and an exponential function multiplies by a fixed factor",
       ""
      ]
     ],
     "y": "A constant slope adds the same rise each time, while $ab^x$ picks up one more factor of $b$ each time."
    },
    {
     "k": "From $100$, the values are $88, 76$ for $p$ and $88, 77.44$ for $q$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-m3",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "Which statement about $y = 7\\left(\\dfrac{5}{3}\\right)^x$ is true?",
   "opts": [
    {
     "t": "It increases and approaches $0$ as $x \\to -\\infty$.",
     "fb": "The base exceeds $1$.",
     "ok": true
    },
    {
     "t": "It is concave down.",
     "fb": "The coefficient is positive.",
     "ok": false,
     "y": "Took the base to set the bend."
    },
    {
     "t": "It decreases, since $\\tfrac53$ is a fraction.",
     "fb": "The base is bigger than $1$.",
     "ok": false,
     "y": "Treated any fraction as decay."
    },
    {
     "t": "It approaches $7$ as $x \\to -\\infty$.",
     "fb": "$7$ is the value at $0$.",
     "ok": false,
     "y": "Used the intercept as the limit."
    }
   ],
   "sol": [
    {
     "p": "Compare the base with $1$ and check the sign."
    },
    {
     "w": "$\\dfrac53 > 1$ and $7 > 0$",
     "r": "Read the two numbers.",
     "rules": [
      [
       "Exponential limits",
       "for $a > 0$: if $b > 1$, $ab^x$ tends to $\\infty$ as $x \\to \\infty$ and to $0$ as $x \\to -\\infty$; if $0 < b < 1$ the two ends swap",
       "$b = \\tfrac53$"
      ]
     ],
     "y": "Repeated multiplication by more than $1$ grows without bound, and by less than $1$ shrinks toward $0$."
    },
    {
     "f": "[[plot -4 4 -4 44 | fn 7*(5/3)^x | pt 0,7 nw (0, 7) | step 1 10]]",
     "c": "The graph rises and gets steeper."
    },
    {
     "k": "Far to the left, at $-10$, the value is already tiny."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "To solve $4^{x+1} = 8$, rewrite both sides with base:",
   "opts": [
    {
     "t": "$8$",
     "fb": "$4$ is not a whole power of $8$.",
     "ok": false,
     "y": "Picked the other number."
    },
    {
     "t": "$10$",
     "fb": "That gives only decimals.",
     "ok": false,
     "y": "Reached for the common logarithm."
    },
    {
     "t": "$2$",
     "fb": "$4 = 2^2$ and $8 = 2^3$.",
     "ok": true
    },
    {
     "t": "$4$",
     "fb": "$8$ is not a whole power of $4$.",
     "ok": false,
     "y": "Picked one of the numbers without checking."
    }
   ],
   "sol": [
    {
     "p": "Find the common base."
    },
    {
     "w": "$2^{2x+2} = 2^3$, so $x = \\dfrac12$",
     "r": "Compare the exponents.",
     "rules": [
      [
       "Matching exponents",
       "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
       ""
      ]
     ],
     "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
    },
    {
     "k": "A half step above $1$ in the exponent turns $4$ into $8$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-m5",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A substance has a half-life of $30$ years and starts at $64$ grams. How much is left after $90$ years?",
   "opts": [
    {
     "t": "$32$ grams",
     "fb": "That is one halving.",
     "ok": false,
     "y": "Stopped after one half-life."
    },
    {
     "t": "$21.3$ grams",
     "fb": "The amount is not divided by $3$.",
     "ok": false,
     "y": "Divided by the number of periods."
    },
    {
     "t": "$8$ grams",
     "fb": "Three halvings.",
     "ok": true
    },
    {
     "t": "$0$ grams",
     "fb": "Exponential decay never reaches $0$.",
     "ok": false,
     "y": "Took a linear loss."
    }
   ],
   "sol": [
    {
     "p": "Count the half-lives."
    },
    {
     "f": "[[plot -8 110 -6 72 | fn 64*0.5^(x/30) ; 0 110 | pt 0,64 ne (0, 64) | pt 30,32 ne (30, 32) | pt 60,16 ne (60, 16) | pt 90,8 ne (90, ?) | xl years | yl grams | step 30 16]]",
     "c": "The amount halves every $30$ years, so there are three halvings."
    },
    {
     "w": "$64 \\cdot \\left(\\dfrac12\\right)^3 = 8$",
     "r": "Halve three times.",
     "rules": [
      [
       "Exponential decay",
       "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
       ""
      ]
     ],
     "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
    },
    {
     "k": "Halving in turn: $32$, then $16$, then $8$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "p2-b-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A model predicts $200$ but the actual value is $188$. The residual and the model are:",
   "opts": [
    {
     "t": "$-12$, an overestimate",
     "fb": "The model is above the data.",
     "ok": true
    },
    {
     "t": "$12$, an overestimate",
     "fb": "The sign is wrong.",
     "ok": false,
     "y": "Kept the sign of predicted minus actual."
    },
    {
     "t": "$12$, an underestimate",
     "fb": "The model is higher than the data.",
     "ok": false,
     "y": "Subtracted predicted from actual in reverse."
    },
    {
     "t": "$-12$, an underestimate",
     "fb": "A high model is an overestimate.",
     "ok": false,
     "y": "Matched a negative residual with a low model."
    }
   ],
   "sol": [
    {
     "p": "Actual minus predicted."
    },
    {
     "f": "[[geo auto 200 150 | dot 0,12 | tag 0,12 e model 200 | dot 0,0 | tag 0,0 e actual 188 | arr 0,12 0,0 | tag 0,6 w residual ?]]",
     "c": "The actual value is below the prediction."
    },
    {
     "w": "$188 - 200 = -12$",
     "r": "Subtract the prediction from the data.",
     "rules": [
      [
       "Over and under estimates",
       "a positive residual means the model is too low, and a negative residual means it is too high",
       ""
      ]
     ],
     "y": "The residual is actual minus predicted."
    },
    {
     "k": "The model lies above the point."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "p2-b-s-m7",
   "type": "mcq",
   "kind": "First step",
   "stem": "$h(x) = (x^2 + 1)^{5}$. Which inner function $g$ gives $h = f \\circ g$ with $f(x) = x^5$?",
   "opts": [
    {
     "t": "$g(x) = x^2$",
     "fb": "The $1$ is lost.",
     "ok": false,
     "y": "Left out part of the inside."
    },
    {
     "t": "$g(x) = x^{10} + 1$",
     "fb": "That expands the power wrongly.",
     "ok": false,
     "y": "Multiplied the exponents onto each term."
    },
    {
     "t": "$g(x) = x^2 + 1$",
     "fb": "It is raised to the power.",
     "ok": true
    },
    {
     "t": "$g(x) = x^5$",
     "fb": "That is $f$ again.",
     "ok": false,
     "y": "Repeated the outer function."
    }
   ],
   "sol": [
    {
     "p": "Find what is being raised."
    },
    {
     "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 f | part 7,0 11.48,0 11.48,1.2 7,1.2 | name 9.24,0.6 (x² + 1)⁵]]",
     "c": "$g$ is what happens first, inside the brackets."
    },
    {
     "w": "$g(x) = x^2 + 1$",
     "r": "Read the bracket.",
     "rules": [
      [
       "Composite function",
       "$(f \\circ g)(x) = f(g(x))$",
       ""
      ]
     ],
     "y": "The inside function runs first, and its output becomes the input of the outside one."
    },
    {
     "k": "At $x = 1$: $2^5 = 32$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$f$ is one-to-one with $f(3) = -5$ and $f(-5) = 8$. What is $f^{-1}(-5)$?",
   "opts": [
    {
     "t": "$5$",
     "fb": "Only the sign changed.",
     "ok": false,
     "y": "Negated the number."
    },
    {
     "t": "$-\\dfrac15$",
     "fb": "The inverse is not a reciprocal.",
     "ok": false,
     "y": "Took the reciprocal."
    },
    {
     "t": "$8$",
     "fb": "That is $f(-5)$.",
     "ok": false,
     "y": "Applied $f$ instead of the inverse."
    },
    {
     "t": "$3$",
     "fb": "$f(3) = -5$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the input that produced $-5$."
    },
    {
     "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 3 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 f | part 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 −5]]",
     "c": "$f$ sends $3$ to $-5$, so $f^{-1}$ sends $-5$ back."
    },
    {
     "w": "$f^{-1}(-5) = 3$",
     "r": "Read the pair backwards.",
     "rules": [
      [
       "Inverse points",
       "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
       ""
      ]
     ],
     "y": "The inverse runs the function backwards, so what went in now comes out."
    },
    {
     "k": "$f(3) = -5$ confirms it."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which is $\\log_3 \\dfrac{1}{27}$?",
   "opts": [
    {
     "t": "$\\dfrac13$",
     "fb": "That gives a cube root.",
     "ok": false,
     "y": "Used a fraction exponent."
    },
    {
     "t": "$-3$",
     "fb": "$3^{-3} = \\tfrac1{27}$.",
     "ok": true
    },
    {
     "t": "$3$",
     "fb": "That gives $27$.",
     "ok": false,
     "y": "Ignored the reciprocal."
    },
    {
     "t": "$-9$",
     "fb": "That is $-27 \\div 3$.",
     "ok": false,
     "y": "Divided by the base."
    }
   ],
   "sol": [
    {
     "p": "Write the argument as a power of $3$."
    },
    {
     "w": "$\\dfrac1{27} = 3^{-3}$",
     "r": "Rewrite.",
     "rules": [
      [
       "Meaning of a logarithm",
       "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
       ""
      ]
     ],
     "y": "A logarithm is the exponent that the base needs to make $c$."
    },
    {
     "k": "Cubing $3$ recovers the denominator."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-m10",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "The inverse of $y = \\log_7(x + 2)$ is:",
   "opts": [
    {
     "t": "$y = 7^{x - 2}$",
     "fb": "The shift comes after the power.",
     "ok": false,
     "y": "Moved the shift into the exponent."
    },
    {
     "t": "$y = 7^x - 2$",
     "fb": "Raise $7$, then subtract $2$.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac{1}{\\log_7(x+2)}$",
     "fb": "That is a reciprocal.",
     "ok": false,
     "y": "Took the inverse for a reciprocal."
    },
    {
     "t": "$y = 7^x + 2$",
     "fb": "The sign must reverse.",
     "ok": false,
     "y": "Kept the sign of the shift."
    }
   ],
   "sol": [
    {
     "p": "Swap and solve."
    },
    {
     "w": "$x = \\log_7(y + 2)$, so $y = 7^x - 2$",
     "r": "Write as a power and subtract.",
     "rules": [
      [
       "Finding an inverse",
       "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
       ""
      ]
     ],
     "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
    },
    {
     "f": "[[plot -4 8 -4 8 | fn ln(x+2)/ln(7) ; -1.99 8 | fd 7^x-2 ; -4 1.18 | dash 1,0 | vd -2 | ha -2 | step 2 2]]",
     "c": "The inverse is dashed. The asymptote $x = -2$ becomes $y = -2$."
    },
    {
     "k": "$(5, 1)$ on the log, since $\\log_7 7 = 1$, gives $(1, 5)$ on the inverse."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-m11",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "$f(x) = \\log_5 x$ and $g(x) = \\log_5 x + 2$. How is $g$ related to $f$?",
   "opts": [
    {
     "t": "It is $f$ moved right $2$.",
     "fb": "That would be $\\log_5(x - 2)$.",
     "ok": false,
     "y": "Put the change inside."
    },
    {
     "t": "It is $f$ moved up $2$.",
     "fb": "The $2$ is added outside.",
     "ok": true
    },
    {
     "t": "It is $f$ stretched by $2$.",
     "fb": "Nothing multiplies.",
     "ok": false,
     "y": "Read a sum as a product."
    },
    {
     "t": "It has a different vertical asymptote.",
     "fb": "The asymptote stays at $x = 0$.",
     "ok": false,
     "y": "Moved the asymptote with a vertical shift."
    }
   ],
   "sol": [
    {
     "p": "Changes outside the function act on the outputs."
    },
    {
     "f": "[[plot -1 9 -3 5 | fd ln(x)/ln(5) ; 0.008 9 | fn ln(x)/ln(5)+2 ; 0.0004 9 | arr 5,1 5,3 | dots 5,1 1,0 1,2 | tag 5,2 e 2]]",
     "c": "Dashed: $y = f(x)$. Every point moves up $2$."
    },
    {
     "w": "Every output rises by $2$",
     "r": "Read the added constant.",
     "rules": [
      [
       "Shifting a graph",
       "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
       ""
      ]
     ],
     "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
    },
    {
     "k": "$g(1) = 2$ while $f(1) = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-m12",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which law would you use first to expand $\\log(100x^4)$?",
   "opts": [
    {
     "t": "No law applies",
     "fb": "The argument is a product.",
     "ok": false,
     "y": "Did not see the product."
    },
    {
     "t": "The quotient law",
     "fb": "There is no division.",
     "ok": false,
     "y": "Chose the wrong operation."
    },
    {
     "t": "The product law",
     "fb": "It splits $100$ from $x^4$.",
     "ok": true
    },
    {
     "t": "The change of base",
     "fb": "The base is already $10$.",
     "ok": false,
     "y": "Changed base without need."
    }
   ],
   "sol": [
    {
     "p": "Split the product before moving exponents."
    },
    {
     "w": "$\\log 100 + \\log x^4 = 2 + 4\\log x$",
     "r": "Split, then use the power.",
     "rules": [
      [
       "Product law of logarithms",
       "$\\log_b(xy) = \\log_b x + \\log_b y$",
       ""
      ]
     ],
     "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
    },
    {
     "k": "At $x = 10$ both equal $6$."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-m13",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which is the solution of $\\ln x = -1$?",
   "opts": [
    {
     "t": "$x = 1 - e$",
     "fb": "That is not an inverse operation.",
     "ok": false,
     "y": "Subtracted instead of raising."
    },
    {
     "t": "No solution",
     "fb": "A logarithm can be negative.",
     "ok": false,
     "y": "Thought logarithms are positive."
    },
    {
     "t": "$x = -e$",
     "fb": "The argument must be positive.",
     "ok": false,
     "y": "Negated the base."
    },
    {
     "t": "$x = e^{-1}$",
     "fb": "Raise $e$ to both sides.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Undo the logarithm."
    },
    {
     "w": "$x = e^{-1} \\approx 0.37$",
     "r": "Rewrite as a power.",
     "rules": [
      [
       "Meaning of a logarithm",
       "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
       ""
      ]
     ],
     "y": "A logarithm is the exponent that the base needs to make $c$."
    },
    {
     "f": "[[plot -0.5 4 -3 2 | fn ln(x) ; 0.05 4 | ha -1 | pt 0.368,-1 se (0.37, −1)]]",
     "c": "The graph is below the axis for $x$ between $0$ and $1$."
    },
    {
     "k": "Since $e^{-1}$ is about $0.37$, its logarithm is $-1$."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-m14",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "In the model $N(t) = 90 + 40\\ln t$, what happens to $N$ when $t$ is multiplied by $3$?",
   "opts": [
    {
     "t": "It rises by $\\ln 3$.",
     "fb": "The coefficient $40$ matters.",
     "ok": false,
     "y": "Dropped the coefficient."
    },
    {
     "t": "It rises by $120$.",
     "fb": "That multiplies $40$ by $3$.",
     "ok": false,
     "y": "Applied the factor to the coefficient."
    },
    {
     "t": "It triples.",
     "fb": "The logarithm does not scale.",
     "ok": false,
     "y": "Treated the model as proportional."
    },
    {
     "t": "It rises by $40\\ln 3$.",
     "fb": "The increase does not depend on $t$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Subtract $N(t)$ from $N(3t)$."
    },
    {
     "w": "$40\\ln 3$",
     "r": "Use the difference of logarithms.",
     "rules": [
      [
       "Quotient law of logarithms",
       "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
       ""
      ]
     ],
     "y": "Dividing powers of $b$ subtracts their exponents."
    },
    {
     "f": "[[plot -1 11 -20 220 | fn 90+40*ln(x) ; 1 11 | guide 1,90 3,90 | guide 3,90 3,133.9 | guide 3,133.9 9,133.9 | guide 9,133.9 9,177.9 | dots 1,90 3,133.9 9,177.9 | xl t | yl N | step 1 40]]",
     "c": "Each time $t$ is multiplied by $3$, the curve rises by the same step."
    },
    {
     "k": "From $t = 2$ to $6$ the change is about $43.9$."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "p2-b-s-m15",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A plot of $y$ on a logarithmic scale against $x$ is a line with negative slope. Which is $y$?",
   "opts": [
    {
     "t": "A decreasing linear function",
     "fb": "The scale is logarithmic.",
     "ok": false,
     "y": "Read the line as if on an ordinary scale."
    },
    {
     "t": "Exponential decay",
     "fb": "The factor is less than $1$.",
     "ok": true
    },
    {
     "t": "Exponential growth",
     "fb": "A negative slope means shrinking.",
     "ok": false,
     "y": "Ignored the sign of the slope."
    },
    {
     "t": "Logarithmic decay",
     "fb": "The variable $x$ is not logged.",
     "ok": false,
     "y": "Logged the wrong axis."
    }
   ],
   "sol": [
    {
     "p": "A line in $\\log y$ means a constant factor, and a negative slope means the factor is below $1$."
    },
    {
     "f": "[[plot -1 7 -1 4 | line -0.4,3 | dots 0,3 | tag 3.5,1.6 ne slope log b | tag 0,3.3 w log a | yl log y | step 1 1]]",
     "c": "One example. Let $a$ be the value at $0$ and let $b$ be the factor for each step. The log of $y$ falls by the same amount each step, so $b$ is less than $1$."
    },
    {
     "w": "$y = a b^x$ with $0 < b < 1$",
     "r": "Translate the line.",
     "rules": [
      [
       "Semi-log plot",
       "if $y = ab^x$ with $a > 0$, then $\\log y = \\log a + x\\log b$ is a line in $x$",
       ""
      ]
     ],
     "y": "The product and power laws turn repeated multiplication into repeated addition."
    },
    {
     "k": "A slope of $\\log 0.5$ halves $y$ every step."
    }
   ],
   "marks": 1,
   "pages": [
    15
   ],
   "calc": true
  },
  {
   "id": "p2-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Seats in rows",
   "stem": "The seats in a hall form an arithmetic sequence by row: row $4$ has $26$ seats and row $15$ has $59$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the common difference and the number of seats in row $1$.",
     "sol": [
      {
       "p": "Eleven steps separate the rows."
      },
      {
       "f": "[[plot -1 19 -6 70 | line 3,14 | guide 4,26 15,26 | guide 15,26 15,59 | pt 4,26 nw (4, 26) | pt 15,59 nw (15, 59) | tag 9.5,26 s 11 rows | tag 15,43 e 11d = 33 | xl row | yl seats | step 1 10]]",
       "c": "Let $d$ be the common difference. The rise is shared equally by the $11$ steps."
      },
      {
       "w": "$d = \\dfrac{59 - 26}{11} = 3$",
       "r": "Divide the change by the steps.",
       "m": "A1",
       "rules": [
        [
         "Term from a known term",
         "arithmetic: $a_n = a_k + d(n - k)$. Geometric: $g_n = g_k\\, r^{n-k}$",
         "arithmetic with $k = 4$ and $n = 15$"
        ]
       ],
       "y": "From term $k$ to term $n$ there are $n - k$ equal steps, each adding $d$ or multiplying by $r$."
      },
      {
       "w": "Row $1$: $26 - 3 \\cdot 3 = 17$",
       "r": "Step back three rows.",
       "m": "A1"
      },
      {
       "k": "Fourteen more steps of $3$ take row $1$ to the $59$ seats of row $15$."
      }
     ],
     "ans": "$d = 3$; $17$ seats"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which row has $92$ seats?",
     "sol": [
      {
       "p": "Solve for the position."
      },
      {
       "w": "$17 + 3(n - 1) = 92$",
       "r": "Set up the equation.",
       "m": "M1",
       "rules": [
        [
         "Arithmetic sequence",
         "$a_n = a_1 + (n - 1)d$, where $d$ is the common difference",
         ""
        ]
       ],
       "y": "Reaching term $n$ from term $1$ takes $n - 1$ equal steps."
      },
      {
       "w": "$n = 26$",
       "r": "Solve the linear equation for the unknown.",
       "m": "A1"
      },
      {
       "k": "Row $26$ adds $75$ seats to the first row."
      }
     ],
     "ans": "Row $26$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Two tables",
   "stem": "The table gives two quantities.\n\n$\\begin{array}{c|cccc} t & 0 & 3 & 6 & 9 \\\\ \\hline r(t) & 500 & 400 & 320 & 256 \\\\ s(t) & 500 & 440 & 380 & 320 \\end{array}$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Which is exponential and which is linear? Give a reason.",
     "sol": [
      {
       "p": "Test ratios for one and differences for the other."
      },
      {
       "w": "$r$: ratios of $0.8$, so exponential",
       "r": "Divide neighbors.",
       "m": "A1"
      },
      {
       "f": "[[plot -0.6 10 -50 560 | dots 0,500 3,400 6,320 9,256 | open 0,500 3,440 6,380 9,320 | line -20,500 | fd 500*0.8^(x/3) ; 0 10 | xl t | step 3 100]]",
       "c": "Solid points: $r$ is on a curve. Open points: $s$ is on a line."
      },
      {
       "w": "$s$: differences of $-60$, so linear",
       "r": "Subtract neighbors.",
       "m": "A1",
       "rules": [
        [
         "Linear and exponential change",
         "over equal input steps a linear function adds a fixed amount and an exponential function multiplies by a fixed factor",
         ""
        ]
       ],
       "y": "A constant slope adds the same rise each time, while $ab^x$ picks up one more factor of $b$ each time."
      },
      {
       "k": "The last ratio is $256 \\div 320 = 0.8$."
      }
     ],
     "ans": "$r$ exponential, $s$ linear"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write a formula for each.",
     "sol": [
      {
       "p": "Use the start and the step, which covers $3$ units."
      },
      {
       "w": "$r(t) = 500(0.8)^{t/3}$",
       "r": "One factor for every $3$.",
       "m": "A1",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         ""
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "w": "$s(t) = 500 - 20t$",
       "r": "A drop of $60$ every $3$.",
       "m": "A1"
      },
      {
       "k": "After the first interval the formulas reproduce $400$ and $440$."
      }
     ],
     "ans": "$500(0.8)^{t/3}$ and $500 - 20t$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Feature list",
   "stem": "$g(x) = -4(3)^x + 12$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the asymptote and the intercepts, to two decimal places where needed.",
     "sol": [
      {
       "p": "The constant moves the asymptote; solve for each intercept."
      },
      {
       "w": "$y = 12$, and $g(0) = 8$",
       "r": "The power tends to $0$ on the left.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         ""
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "w": "$3^x = 3$, so $x = 1$",
       "r": "Set $g(x) = 0$.",
       "m": "A1"
      },
      {
       "k": "At $x = 1$ the two terms cancel, confirming the zero."
      }
     ],
     "ans": "$y = 12$; $y$-intercept $8$, $x$-intercept $1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State whether $g$ is increasing or decreasing and its concavity, with a reason.",
     "sol": [
      {
       "p": "Use the sign of the coefficient and the base."
      },
      {
       "f": "[[plot -4 3 -12 16 | fn 12-4*3^x | ha 12 | pt 0,8 ne (0, 8) | pt 1,0 ne (1, 0) | step 1 4]]",
       "c": "The graph falls and bends downward, below its asymptote."
      },
      {
       "w": "Decreasing and concave down",
       "r": "The coefficient is negative and the base exceeds $1$.",
       "m": "A1",
       "rules": [
        [
         "Exponential concavity",
         "$ab^x$ with $b > 0$, $b \\ne 1$ is concave up if $a > 0$ and concave down if $a < 0$",
         ""
        ]
       ],
       "y": "Its rate of change is a multiple of $b^x$ that keeps rising when $a > 0$, and a negative $a$ turns the graph over."
      },
      {
       "w": "The range is $(-\\infty, 12)$.",
       "r": "Read the range from the asymptote.",
       "m": "A1"
      },
      {
       "k": "One step further the value is $-24$, still falling."
      }
     ],
     "ans": "Decreasing, concave down"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Rewrite a model",
   "stem": "The value of a painting is $V(t) = 20\\,000 (4)^{t/10}$ baht, with $t$ in years.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $V(t)$ in the form $20\\,000 \\cdot b^{t}$ and state the yearly percent increase.",
     "sol": [
      {
       "p": "Move the $\\tfrac1{10}$ inside the base."
      },
      {
       "w": "$b = 4^{1/10} \\approx 1.1487$",
       "r": "Take the tenth root.",
       "m": "A1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         ""
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "About $14.9\\%$ per year",
       "r": "Subtract $1$.",
       "m": "A1"
      },
      {
       "k": "Ten yearly factors multiply back to about $4$."
      }
     ],
     "ans": "$20\\,000(1.1487)^t$; about $14.9\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many years does the value take to double?",
     "sol": [
      {
       "p": "Set the factor equal to $2$."
      },
      {
       "f": "[[plot -1 12 -10000 100000 | fn 20000*4^(x/10) ; 0 11.4 | dots 0,20000 10,80000 | guide 0,40000 5,40000 | guide 5,0 5,40000 | pt 5,40000 nw (?, 40000) | xl t (years) | yl V (baht) | step 1 20000]]",
       "c": "Go across from twice the starting value to the curve, then down."
      },
      {
       "w": "$4^{t/10} = 2$, so $\\dfrac{2t}{10} = 1$",
       "r": "Write $4$ as $2^2$.",
       "m": "M1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         ""
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$t = 5$",
       "r": "Solve the linear equation for the unknown.",
       "m": "A1"
      },
      {
       "k": "Half a period of the exponent gives a factor of $2$."
      }
     ],
     "ans": "$5$ years"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A phone's charge",
   "stem": "A phone loses charge so that its percent charge after $t$ hours is $C(t) = 100(0.84)^t$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the charge after $4$ hours and the hourly percent loss.",
     "sol": [
      {
       "p": "Substitute and read the base."
      },
      {
       "w": "$C(4) \\approx 49.8\\%$",
       "r": "Put $t = 4$.",
       "m": "A1"
      },
      {
       "w": "It loses $16\\%$ each hour.",
       "r": "$1 - 0.84$.",
       "m": "A1",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         ""
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "Four factors of $0.84$ is a little under one half."
      }
     ],
     "ans": "About $49.8\\%$; $16\\%$ per hour"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "When does the charge fall to $10\\%$?",
     "sol": [
      {
       "p": "Isolate the power and take logarithms."
      },
      {
       "f": "[[plot -1.5 18 -10 110 | fn 100*0.84^x ; 0 18 | guide 0,10 13.2,10 | guide 13.2,0 13.2,10 | pt 13.2,10 ne (?, 10) | pt 4,49.8 ne (4, 49.8) | xl t (hours) | yl charge (%) | step 2 20]]",
       "c": "Go across from $10$ to the curve, then down."
      },
      {
       "w": "$0.84^t = 0.1$",
       "r": "Divide by $100$.",
       "m": "M1"
      },
      {
       "w": "$t = \\dfrac{\\ln 0.1}{\\ln 0.84}$",
       "r": "Use logarithms.",
       "m": "M1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         ""
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$t \\approx 13.2$ hours",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "The solution time brings the power down to a tenth."
      }
     ],
     "ans": "About $13.2$ hours"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "p2-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Judge the model",
   "stem": "The residuals of a model at six points are $-3.1, -0.2, 2.4, 2.9, 0.4, -2.6$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe the pattern and state what it suggests.",
     "sol": [
      {
       "p": "Read the signs and sizes from left to right."
      },
      {
       "f": "[[plot -0.6 7 -4 4 | dots 1,-3.1 2,-0.2 3,2.4 4,2.9 5,0.4 6,-2.6 | yl residual | step 1 1]]",
       "c": "The points follow a curve."
      },
      {
       "w": "Negative, then positive, then negative: a curved pattern",
       "r": "Describe the shape.",
       "m": "A1"
      },
      {
       "w": "The model type is not suitable.",
       "r": "Draw the conclusion.",
       "m": "R1",
       "rules": [
        [
         "Residual plot",
         "a model is suitable when its residuals show no pattern",
         ""
        ]
       ],
       "y": "A curve left in the residuals is structure that the model missed."
      },
      {
       "k": "An arch shape is not random."
      }
     ],
     "ans": "A curved pattern; choose a different model"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "At the third point the actual value is $45$. What did the model predict?",
     "sol": [
      {
       "p": "Predicted equals actual minus residual."
      },
      {
       "w": "$45 - 2.4 = 42.6$",
       "r": "Subtract the residual.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         ""
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "The difference between actual and predicted is the listed residual."
      }
     ],
     "ans": "$42.6$"
    }
   ],
   "marks": 3,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "p2-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Unit conversions",
   "stem": "Let $f(x) = 1.8x + 32$ change Celsius to Fahrenheit, and $g(t) = 20 + 3t$ give the Celsius temperature after $t$ minutes.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $f(g(5))$ and explain what it means.",
     "sol": [
      {
       "p": "Evaluate $g$ first."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 5 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 f | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
       "c": "Minutes to Celsius first, then Celsius to Fahrenheit."
      },
      {
       "w": "$g(5) = 35$ and $f(35) = 95$",
       "r": "Inside first.",
       "m": "A1"
      },
      {
       "w": "The temperature after $5$ minutes is $95$ degrees Fahrenheit.",
       "r": "Interpret.",
       "m": "R1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         ""
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "Converting $35$ degrees by hand gives $95$."
      }
     ],
     "ans": "$95$ degrees Fahrenheit"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $f(g(t))$ and find when it equals $122$.",
     "sol": [
      {
       "p": "Substitute and solve."
      },
      {
       "w": "$f(g(t)) = 68 + 5.4t$",
       "r": "Multiply out the brackets.",
       "m": "A1"
      },
      {
       "w": "$t = 10$ minutes",
       "r": "Solve $68 + 5.4t = 122$.",
       "m": "A1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         ""
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "At $t = 10$ the Celsius value is $50$."
      }
     ],
     "ans": "$68 + 5.4t$; $t = 10$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Undo a square root",
   "stem": "$f(x) = \\sqrt{x - 1} + 2$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $f^{-1}(x)$ and its domain.",
     "sol": [
      {
       "p": "Swap, isolate the root and square."
      },
      {
       "w": "$x - 2 = \\sqrt{y - 1}$",
       "r": "Swap and subtract $2$.",
       "m": "M1",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         ""
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "w": "$f^{-1}(x) = (x - 2)^2 + 1$",
       "r": "Square and add $1$.",
       "m": "A1"
      },
      {
       "w": "Domain $x \\ge 2$",
       "r": "The range of $f$.",
       "m": "A1",
       "rules": [
        [
         "Inverse domain and range",
         "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
         ""
        ]
       ],
       "y": "The inverse runs backwards, so the old outputs are the new inputs."
      },
      {
       "k": "The point $(5, 4)$ on $f$ is mirrored as $(4, 5)$ on the inverse."
      }
     ],
     "ans": "$(x - 2)^2 + 1$, $x \\ge 2$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Describe the relationship between the two graphs.",
     "sol": [
      {
       "p": "Use the mirror property."
      },
      {
       "w": "They are reflections of each other in the line $y = x$.",
       "r": "State the reflection.",
       "m": "A1",
       "rules": [
        [
         "Inverse graph",
         "the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y = x$",
         ""
        ]
       ],
       "y": "Swapping the two coordinates of a point gives its mirror image in the line $y = x$."
      },
      {
       "f": "[[plot -1 11 -1 11 | fn sqrt(x-1)+2 ; 1 11 | fd (x-2)^2+1 ; 2 5.16 | dash 1,0 | pt 1,2 nw (1, 2) | pt 2,1 se (2, 1) | step 1 1]]",
       "c": "Solid: $f$. Dashed: $f^{-1}$."
      },
      {
       "k": "The point $(5, 4)$ reflects to $(4, 5)$."
      }
     ],
     "ans": "Reflections in $y = x$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Between powers",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Without a calculator, give the two consecutive integers around $\\log_5 80$.",
     "sol": [
      {
       "p": "Compare $80$ with powers of $5$."
      },
      {
       "f": "[[plot -0.6 4 -12 140 | fn 5^x | ha 80 | pt 2,25 se (2, 25) | pt 3,125 se (3, 125) | guide 2.72,0 2.72,80 | step 1 20]]",
       "c": "The curve $y = 5^x$ reaches the height $80$ between $2$ and $3$."
      },
      {
       "w": "$25 < 80 < 125$",
       "r": "Trap the number.",
       "m": "M1"
      },
      {
       "w": "So $2 < \\log_5 80 < 3$",
       "r": "State the bounds.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "$5^2$ and $5^3$ straddle $80$."
      }
     ],
     "ans": "Between $2$ and $3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Simplify $\\log_2 \\sqrt{32}$.",
     "sol": [
      {
       "p": "Write the root as a power."
      },
      {
       "w": "$\\sqrt{32} = 2^{5/2}$",
       "r": "Use a fraction exponent.",
       "m": "M1",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         ""
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "w": "$\\dfrac52$",
       "r": "The logarithm returns the exponent.",
       "m": "A1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         ""
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "k": "Both sides are about $5.657$."
      }
     ],
     "ans": "$\\dfrac52$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Exponent and log",
   "stem": "$h(x) = \\log_4(x) - 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $h^{-1}(x)$ and evaluate $h^{-1}(1)$.",
     "sol": [
      {
       "p": "Swap, add $1$, then raise $4$."
      },
      {
       "w": "$h^{-1}(x) = 4^{x + 1}$",
       "r": "Solve $x = \\log_4 y - 1$.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$h^{-1}(1) = 16$",
       "r": "Substitute the given number.",
       "m": "A1"
      },
      {
       "k": "Sixteen returns to $1$ through the original function."
      }
     ],
     "ans": "$4^{x+1}$; $16$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the asymptote of $h$ and of $h^{-1}$.",
     "sol": [
      {
       "p": "Reflect the asymptote with the graph."
      },
      {
       "w": "$h$: $x = 0$",
       "r": "The argument approaches $0$.",
       "m": "A1"
      },
      {
       "w": "$h^{-1}$: $y = 0$",
       "r": "A reflection swaps them.",
       "m": "A1",
       "rules": [
        [
         "Inverse graph",
         "the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y = x$",
         ""
        ]
       ],
       "y": "Swapping the two coordinates of a point gives its mirror image in the line $y = x$."
      },
      {
       "f": "[[plot -5 9 -5 9 | fn ln(x)/ln(4)-1 ; 0.004 9 | fd 4^(x+1) ; -5 0.58 | dash 1,0 | step 2 2]]",
       "c": "Solid: $h$. Dashed: $h^{-1}$. The reflection swaps the asymptotes."
      },
      {
       "k": "$4^{-20}$ is tiny."
      }
     ],
     "ans": "$x = 0$ and $y = 0$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Features of a transformation",
   "stem": "$k(x) = -2\\ln(x - 1)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the domain, the asymptote and the end behavior as $x \\to 1^{+}$.",
     "sol": [
      {
       "p": "Look at the argument, then at the sign in front."
      },
      {
       "w": "Domain $x > 1$, asymptote $x = 1$",
       "r": "The argument must be positive.",
       "m": "A1",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         ""
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "w": "$k(x) \\to \\infty$",
       "r": "The negative multiplier flips the fall into a rise.",
       "m": "A1",
       "rules": [
        [
         "Reflection in the x-axis",
         "$y = -f(x)$",
         ""
        ]
       ],
       "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
      },
      {
       "k": "Very near the asymptote the graph is already above $13$."
      }
     ],
     "ans": "$x > 1$; $x = 1$; $\\infty$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $k(x) = -4$.",
     "sol": [
      {
       "p": "Isolate the logarithm and use $e$."
      },
      {
       "f": "[[plot -1 11 -6 6 | fn -2*ln(x-1) ; 1.05 11 | vd 1 | ha -4 | pt 8.389,-4 ne (?, −4) | pt 2,0 ne (2, 0) | step 1 2]]",
       "c": "Go across at the height $-4$ to the curve."
      },
      {
       "w": "$\\ln(x - 1) = 2$",
       "r": "Divide by $-2$.",
       "m": "M1"
      },
      {
       "w": "$x = 1 + e^2$",
       "r": "Undo the logarithm.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "The logarithm of $e^2$ is $2$, and twice that with a minus is $-4$."
      }
     ],
     "ans": "$1 + e^2$"
    }
   ],
   "marks": 4,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "One logarithm",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $\\dfrac12\\log x + 2\\log y - \\log z$ as a single logarithm.",
     "sol": [
      {
       "p": "Move factors inside, then combine."
      },
      {
       "w": "$\\log\\sqrt{x} + \\log y^2 - \\log z$",
       "r": "Use the power law.",
       "m": "M1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         ""
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$\\log\\dfrac{\\sqrt{x}\\,y^2}{z}$",
       "r": "Turn the sum and difference into one logarithm.",
       "m": "A1",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         ""
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "k": "With $x = 100$, $y = 10$, $z = 10$ both equal $2$."
      }
     ],
     "ans": "$\\log\\dfrac{y^2\\sqrt{x}}{z}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "If $\\log x = 4$, $\\log y = 1$ and $\\log z = 3$, find the value.",
     "sol": [
      {
       "p": "Put the given values into the original expression."
      },
      {
       "w": "$\\dfrac12(4) + 2(1) - 3$",
       "r": "Substitute the given number.",
       "m": "M1"
      },
      {
       "w": "$= 1$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "Using the numbers, $100 \\cdot 100 \\div 1000$ is $10$."
      }
     ],
     "ans": "$1$"
    }
   ],
   "marks": 4,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "Exponential equation",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $5 \\cdot e^{2x} = 40$ exactly.",
     "sol": [
      {
       "p": "Isolate the exponential."
      },
      {
       "w": "$e^{2x} = 8$",
       "r": "Divide by $5$.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac{\\ln 8}{2}$",
       "r": "Take $\\ln$.",
       "m": "A1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         ""
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "k": "Exponentiating $\\ln 8$ gives $8$, and five of those are $40$."
      }
     ],
     "ans": "$\\dfrac12\\ln 8$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $\\log_2(x) + \\log_2(x - 6) = 4$.",
     "sol": [
      {
       "p": "Combine, form a quadratic and check the domain."
      },
      {
       "w": "$x(x - 6) = 16$",
       "r": "Use the product law.",
       "m": "M1",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         ""
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "f": "[[plot -4 11 -4 7 | fn (ln(x)+ln(x-6))/ln(2) ; 6.011 11 | vd 6 | ha 4 | pt 8,4 nw (8, 4)]]",
       "c": "The left side exists only for $x > 6$."
      },
      {
       "w": "$x = 8$ or $x = -2$",
       "r": "Factor $x^2 - 6x - 16 = 0$.",
       "m": "M1"
      },
      {
       "w": "$x = 8$ only, since arguments must be positive",
       "r": "Reject $-2$.",
       "m": "A1",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         ""
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "k": "The two logarithms are $3$ and $1$, adding to the right side."
      }
     ],
     "ans": "$8$"
    }
   ],
   "marks": 5,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "A sales model",
   "stem": "Monthly sales (in thousands) are modeled by $S(t) = 6 + 5\\ln t$, for $t \\ge 1$ months.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the sales at $t = 1$ and at $t = 12$, to one decimal place.",
     "sol": [
      {
       "p": "Substitute both times."
      },
      {
       "w": "$S(1) = 6$",
       "r": "$\\ln 1 = 0$.",
       "m": "A1"
      },
      {
       "w": "$S(12) \\approx 18.4$",
       "r": "Work out the value.",
       "m": "A1",
       "rules": [
        [
         "Logarithmic model",
         "$y = a + b\\ln x$, with $b > 0$ for slowing growth",
         ""
        ]
       ],
       "y": "It rises by the same amount each time $x$ is multiplied by the same factor."
      },
      {
       "k": "Twelve months add about $12.4$."
      }
     ],
     "ans": "$6$ and $18.4$ thousand"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "When do sales reach $20$ thousand?",
     "sol": [
      {
       "p": "Isolate $\\ln t$."
      },
      {
       "f": "[[plot -1.5 20 -2 26 | fn 6+5*ln(x) ; 1 20 | guide 0,20 16.4,20 | guide 16.4,0 16.4,20 | pt 16.4,20 nw (?, 20) | pt 1,6 se (1, 6) | xl t (months) | yl sales (thousands) | step 2 4]]",
       "c": "Go across from $20$ to the curve, then down."
      },
      {
       "w": "$\\ln t = 2.8$",
       "r": "Solve for the logarithm.",
       "m": "M1"
      },
      {
       "w": "$t = e^{2.8} \\approx 16.4$ months",
       "r": "Undo it.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "By month $17$ the model has just passed $20$."
      }
     ],
     "ans": "About $16.4$ months"
    }
   ],
   "marks": 4,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "p2-b-s-f15",
   "type": "frq",
   "level": "On-level",
   "title": "Reading the plot",
   "stem": "A semi-log plot of $\\log_{10} y$ against $x$ passes through $(1, 2)$ and $(4, 1.1)$ in a straight line.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope and intercept of the line.",
     "sol": [
      {
       "p": "Use the two points."
      },
      {
       "f": "[[plot -1 6 -0.5 3 | line -0.3,2.3 | pt 1,2 ne (1, 2) | pt 4,1.1 ne (4, 1.1) | guide 1,1.1 1,2 | guide 1,1.1 4,1.1 | tag 1,1.55 w −0.9 | tag 2.5,1.1 s 3 | yl log y | step 1 1]]",
       "c": "The line falls $0.9$ over a run of $3$."
      },
      {
       "w": "Slope $\\dfrac{1.1 - 2}{4 - 1} = -0.3$",
       "r": "Divide the change.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         ""
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "Intercept $2.3$",
       "r": "Step back one unit from $(1, 2)$.",
       "m": "A1"
      },
      {
       "k": "The line passes through the second point, ending at $1.1$."
      }
     ],
     "ans": "slope $-0.3$, intercept $2.3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the model $y = ab^x$, to three decimal places.",
     "sol": [
      {
       "p": "Raise $10$ to both parts."
      },
      {
       "w": "$a = 10^{2.3} \\approx 199.526$",
       "r": "Undo the intercept.",
       "m": "A1"
      },
      {
       "w": "$b = 10^{-0.3} \\approx 0.501$",
       "r": "Undo the slope.",
       "m": "A1",
       "rules": [
        [
         "Semi-log plot",
         "if $y = ab^x$ with $a > 0$, then $\\log y = \\log a + x\\log b$ is a line in $x$",
         ""
        ]
       ],
       "y": "The product and power laws turn repeated multiplication into repeated addition."
      },
      {
       "k": "The model falls by about half each step."
      }
     ],
     "ans": "$199.526(0.501)^x$"
    }
   ],
   "marks": 4,
   "pages": [
    15
   ],
   "calc": true
  },
  {
   "id": "p2-b-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "Two populations",
   "stem": "Town A has $P(t) = 5000(1.04)^t$ people and town B has $Q(t) = 8000(1.01)^t$, $t$ years from now.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find both populations in $10$ years, to the nearest person.",
     "sol": [
      {
       "p": "Evaluate both models."
      },
      {
       "w": "$P(10) \\approx 7401$",
       "r": "Substitute the given number.",
       "m": "A1"
      },
      {
       "w": "$Q(10) \\approx 8837$",
       "r": "Substitute the given number.",
       "m": "A1",
       "rules": [
        [
         "Exponential growth",
         "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
         ""
        ]
       ],
       "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
      },
      {
       "k": "Town B is still larger."
      }
     ],
     "ans": "$7401$ and $8837$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "When does town A overtake town B?",
     "sol": [
      {
       "p": "Set the models equal and use logarithms."
      },
      {
       "f": "[[plot -2 26 -1000 15000 | fn 5000*1.04^x ; 0 26 | fd 8000*1.01^x ; 0 26 | guide 16.1,0 16.1,9400 | pt 16.1,9400 nw (?, ?) | xl t (years) | yl people | step 2 3000]]",
       "c": "Solid: town A. Dashed: town B. They are equal at one time."
      },
      {
       "w": "$\\left(\\dfrac{1.04}{1.01}\\right)^t = 1.6$",
       "r": "Divide the two models.",
       "m": "M1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         ""
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "$t = \\dfrac{\\ln 1.6}{\\ln(1.04/1.01)}$",
       "r": "Take $\\ln$.",
       "m": "M1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         ""
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$t \\approx 16.1$ years",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "At $t = 16.1$ both are about $9400$."
      }
     ],
     "ans": "After about $16.1$ years"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Which kind of change do both towns show, and why does A win in the end?",
     "sol": [
      {
       "p": "Compare the two factors."
      },
      {
       "w": "Both are exponential; A has the larger factor.",
       "r": "State the reason.",
       "m": "R1",
       "rules": [
        [
         "Linear and exponential change",
         "over equal input steps a linear function adds a fixed amount and an exponential function multiplies by a fixed factor",
         ""
        ]
       ],
       "y": "A constant slope adds the same rise each time, while $ab^x$ picks up one more factor of $b$ each time."
      },
      {
       "k": "Town A multiplies by more each year."
      }
     ],
     "ans": "Exponential; A's factor is larger"
    }
   ],
   "marks": 6,
   "pages": [
    2,
    5,
    13
   ],
   "calc": true
  },
  {
   "id": "p2-b-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "Compose and undo",
   "stem": "$f(x) = 3^{x} + 1$ and $g(x) = x - 2$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $f(g(4))$ and $g(f(0))$.",
     "sol": [
      {
       "p": "Inside function first."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 4 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 f | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
       "c": "For $f(g(4))$, $g$ works first."
      },
      {
       "w": "$f(2) = 10$",
       "r": "Since $g(4) = 2$.",
       "m": "A1"
      },
      {
       "w": "$g(2) = 0$",
       "r": "Since $f(0) = 2$.",
       "m": "A1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         ""
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "Raising $3$ to the output of $g(4)$ gives $9$ before adding $1$."
      }
     ],
     "ans": "$10$ and $0$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $f(g(x))$ and state its range.",
     "sol": [
      {
       "p": "Substitute and watch the constant."
      },
      {
       "w": "$f(g(x)) = 3^{x - 2} + 1$",
       "r": "Replace $x$ by $x - 2$.",
       "m": "A1"
      },
      {
       "w": "Range $(1, \\infty)$",
       "r": "The power is positive.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         ""
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "f": "[[plot -3 5 -1 14 | fn 3^(x-2)+1 | ha 1 | pt 2,2 se (2, 2) | step 1 2]]",
       "c": "The graph of $y = 3^{x - 2} + 1$ stays above $y = 1$."
      },
      {
       "k": "The smallest interesting input, $2$, gives $2$."
      }
     ],
     "ans": "$3^{x-2} + 1$; $(1, \\infty)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find $f^{-1}(x)$ and use it to solve $f(x) = 28$.",
     "sol": [
      {
       "p": "Swap and take a logarithm."
      },
      {
       "w": "$f^{-1}(x) = \\log_3(x - 1)$",
       "r": "Subtract $1$ first.",
       "m": "A1",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         ""
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "w": "$x = \\log_3 27 = 3$",
       "r": "Apply the inverse to $28$.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         ""
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "Cubing $3$ and adding $1$ gives the target."
      }
     ],
     "ans": "$\\log_3(x-1)$; $x = 3$"
    }
   ],
   "marks": 6,
   "pages": [
    7,
    8,
    10
   ],
   "calc": false
  },
  {
   "id": "p2-b-s-f18",
   "type": "frq",
   "level": "Multistage",
   "title": "Laws in action",
   "stem": "Let $p(x) = \\log_2(x + 6) + \\log_2(x - 1)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the domain of $p$.",
     "sol": [
      {
       "p": "Both arguments must be positive."
      },
      {
       "w": "$x > 1$ and $x > -6$",
       "r": "Check each argument.",
       "m": "M1",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         ""
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "w": "Domain $x > 1$",
       "r": "Take the stricter condition.",
       "m": "A1"
      },
      {
       "k": "The sample input $2$ gives $p = 3$, as the domain allows."
      }
     ],
     "ans": "$x > 1$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $p(x) = 3$.",
     "sol": [
      {
       "p": "Combine into one logarithm and solve."
      },
      {
       "w": "$(x + 6)(x - 1) = 8$",
       "r": "Combine using the product law.",
       "m": "M1",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         ""
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "w": "$x^2 + 5x - 14 = 0$, so $x = 2$ or $x = -7$",
       "r": "Factor the top and the bottom.",
       "m": "M1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         ""
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = 2$",
       "r": "Reject the value outside the domain.",
       "m": "A1"
      },
      {
       "k": "The two logarithms at the answer are $3$ and $0$."
      }
     ],
     "ans": "$2$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Solve $p(x) > 3$.",
     "sol": [
      {
       "p": "Use that $\\log_2$ increases."
      },
      {
       "f": "[[plot -2 6 -4 7 | fn (ln(x+6)+ln(x-1))/ln(2) ; 1.009 6 | vd 1 | ha 3 | open 2,3 | step 1 1]]",
       "c": "The graph of $p$ is above the dashed line to the right of $x = 2$."
      },
      {
       "w": "$(x + 6)(x - 1) > 8$ on the domain",
       "r": "Compare the arguments.",
       "m": "M1"
      },
      {
       "w": "$x > 2$",
       "r": "Intersect with $x > 1$.",
       "m": "A1"
      },
      {
       "k": "A point beyond the boundary, $3$, gives $\\log_2 18$, which exceeds $3$."
      }
     ],
     "ans": "$x > 2$"
    }
   ],
   "marks": 7,
   "pages": [
    11,
    12,
    13
   ],
   "calc": false
  }
 ]
};
