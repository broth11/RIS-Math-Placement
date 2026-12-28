window.UNITS=window.UNITS||{};
window.UNITS.t8={
 "id": "t8",
 "no": 8,
 "title": "Sets, Venn Diagrams and Probability",
 "pages": [
  {
   "n": 1,
   "title": "Sets and set notation",
   "skills": "8.01",
   "topic": "Sets",
   "uses": [],
   "goal": "List the members of sets, unions, intersections and complements, and use the symbols correctly.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t8-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$A = \\{2, 5, 9\\}$. Which statement is true?",
     "opts": [
      {
       "t": "$5 \\subseteq A$",
       "fb": "$\\subseteq$ links two sets, and $5$ is a number.",
       "ok": false,
       "y": "Used the subset sign for a member."
      },
      {
       "t": "$\\{5\\} \\in A$",
       "fb": "$\\{5\\}$ is a set. It is a subset of $A$, not a member.",
       "ok": false,
       "y": "Used the member sign for a subset."
      },
      {
       "t": "$5 \\in A$",
       "fb": "$5$ is one of the members of $A$.",
       "ok": true
      },
      {
       "t": "$3 \\in A$",
       "fb": "$3$ is how many members $A$ has.",
       "ok": false,
       "y": "Mixed up the size of the set with its members."
      }
     ],
     "sol": [
      {
       "p": "Decide if the left side is a single object or a set. Then choose the matching sign."
      },
      {
       "w": "$5$ is a member of $\\{2, 5, 9\\}$",
       "r": "Read the list.",
       "rules": [
        [
         "Element and subset",
         "$x \\in A$: $x$ is one of the members of $A$; $B \\subseteq A$: every member of $B$ is also in $A$",
         "$x = 5$"
        ]
       ],
       "y": "A member is a single object and a subset is a set, so the two signs link different things."
      },
      {
       "w": "$5 \\in A$",
       "r": "Use the sign for \"is a member of\"."
      },
      {
       "k": "The subset version needs braces on the left: $\\{5\\} \\subseteq A$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$A = \\{1, 3, 5, 7\\}$ and $B = \\{3, 4, 5\\}$. What is $n(A \\cup B)$?",
     "opts": [
      {
       "t": "$20$",
       "fb": "$n$ counts the members, it does not add them.",
       "ok": false,
       "y": "Added the members together."
      },
      {
       "t": "$2$",
       "fb": "That is $n(A \\cap B)$.",
       "ok": false,
       "y": "Found the intersection."
      },
      {
       "t": "$7$",
       "fb": "$3$ and $5$ are in both sets and are listed once.",
       "ok": false,
       "y": "Added $4$ and $3$ and counted the overlap twice."
      },
      {
       "t": "$5$",
       "fb": "The union is $\\{1, 3, 4, 5, 7\\}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The union has everything that is in $A$ or in $B$. Write each member once, then count."
      },
      {
       "w": "$A \\cup B = \\{1, 3, 4, 5, 7\\}$",
       "r": "List $A$, then add what is new in $B$.",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "$A \\cup B$"
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "w": "$n(A \\cup B) = 5$",
       "r": "Count the members."
      },
      {
       "f": "[[venn A B | 1, 7 | 3, 5 | 4 | ]]",
       "c": "The three regions hold every member once."
      },
      {
       "k": "$4 + 3 - 2 = 5$, because the two shared members were counted twice."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p1-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$U$ is the set of all students in a school, and $G$ is the set of students who wear glasses. What is $G'$?",
     "opts": [
      {
       "t": "The students who do not wear glasses",
       "fb": "The complement is everything in $U$ outside $G$.",
       "ok": true
      },
      {
       "t": "Everyone in the world who does not wear glasses",
       "fb": "Only members of $U$ count.",
       "ok": false,
       "y": "Forgot the universal set."
      },
      {
       "t": "The empty set",
       "fb": "This happens only if every student wears glasses.",
       "ok": false,
       "y": "Took the complement for \"nothing\"."
      },
      {
       "t": "The students who wear glasses and are in $U$",
       "fb": "This is $G$ itself.",
       "ok": false,
       "y": "Read the mark as \"also in $U$\"."
      }
     ],
     "sol": [
      {
       "p": "The mark $'$ means \"not in the set\". The universal set says who we are talking about."
      },
      {
       "w": "$G'$: in $U$ and not in $G$",
       "r": "Use both parts of the meaning.",
       "rules": [
        [
         "Complement of a set",
         "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
         "$A = G$"
        ]
       ],
       "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
      },
      {
       "k": "Together $G$ and $G'$ contain every student in the school, and nobody is in both."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which statement is true for every pair of sets $A$ and $B$?",
     "opts": [
      {
       "t": "$(A \\cap B) \\subseteq A$",
       "fb": "Anything in both sets is in $A$.",
       "ok": true
      },
      {
       "t": "$A \\cap B = \\emptyset$",
       "fb": "This is true only when the sets share nothing.",
       "ok": false,
       "y": "Thought that two sets are always separate."
      },
      {
       "t": "$(A \\cup B) \\subseteq A$",
       "fb": "$B$ can have members that are not in $A$.",
       "ok": false,
       "y": "Swapped union and intersection."
      },
      {
       "t": "$n(A \\cup B) = n(A) + n(B)$",
       "fb": "The overlap is counted twice.",
       "ok": false,
       "y": "Added without looking at the overlap."
      }
     ],
     "sol": [
      {
       "p": "Test each statement with the meaning of the symbols."
      },
      {
       "w": "A member of $A \\cap B$ is in $A$ and in $B$",
       "r": "Use the meaning of the intersection.",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "$A \\cap B$"
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "w": "So it is in $A$, which gives $(A \\cap B) \\subseteq A$",
       "r": "This is what a subset means.",
       "rules": [
        [
         "Element and subset",
         "$x \\in A$: $x$ is one of the members of $A$; $B \\subseteq A$: every member of $B$ is also in $A$",
         "$B$ is replaced by $A \\cap B$"
        ]
       ],
       "y": "A member is a single object and a subset is a set, so the two signs link different things."
      },
      {
       "k": "Try $A = \\{1, 2\\}$ and $B = \\{2, 3\\}$: the intersection $\\{2\\}$ is a subset of $A$, and the other three statements fail."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Multiples and odd numbers",
     "stem": "$U = \\{x \\in \\mathbb{Z} \\mid 1 \\leq x \\leq 15\\}$. $A$ is the set of multiples of $3$ in $U$ and $B$ is the set of odd numbers in $U$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "List the members of $A$ and of $B$.",
       "sol": [
        {
         "p": "Go through the numbers from $1$ to $15$ and test each condition."
        },
        {
         "w": "$A = \\{3, 6, 9, 12, 15\\}$",
         "r": "Count in threes.",
         "m": "A1",
         "rules": [
          [
           "Set-builder notation",
           "$\\{x \\in S \\mid \\text{condition}\\}$: the members of $S$ that make the condition true",
           "$S = \\mathbb{Z}$, condition $1 \\leq x \\leq 15$"
          ]
         ],
         "y": "The first part says which numbers are allowed, and the part after the line chooses from them."
        },
        {
         "w": "$B = \\{1, 3, 5, 7, 9, 11, 13, 15\\}$",
         "r": "Count in twos from $1$.",
         "m": "A1"
        },
        {
         "k": "$15 \\div 3 = 5$, so $A$ should have $5$ members."
        }
       ],
       "ans": "$A = \\{3, 6, 9, 12, 15\\}$, $B = \\{1, 3, 5, 7, 9, 11, 13, 15\\}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "List $A \\cap B$.",
       "sol": [
        {
         "p": "Look for numbers that are in both lists."
        },
        {
         "w": "$A \\cap B = \\{3, 9, 15\\}$",
         "r": "These are the odd multiples of $3$.",
         "m": "A1",
         "rules": [
          [
           "Union and intersection",
           "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
           "$A \\cap B$"
          ]
         ],
         "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
        },
        {
         "k": "The numbers left in $A$ are $6$ and $12$, and both are even."
        }
       ],
       "ans": "$\\{3, 9, 15\\}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $n(A \\cup B)$.",
       "sol": [
        {
         "p": "Add the sizes, then correct for the members that were counted twice."
        },
        {
         "w": "$5 + 8 - 3$",
         "r": "Use the sizes of $A$, $B$ and $A \\cap B$.",
         "m": "M1",
         "rules": [
          [
           "Size of a union",
           "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
           "$n(A) = 5$, $n(B) = 8$, $n(A \\cap B) = 3$"
          ]
         ],
         "y": "Adding the two sizes counts the overlap twice, so take it away once."
        },
        {
         "w": "$10$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "f": "[[venn A B | 6, 12 | 3, 9, 15 | others | 5 more]]",
         "c": "The region \"others\" has the $5$ numbers $1, 5, 7, 11, 13$."
        },
        {
         "k": "The union is $\\{1, 3, 5, 6, 7, 9, 11, 12, 13, 15\\}$, which has $10$ members."
        }
       ],
       "ans": "$10$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t8-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Primes and factors",
     "stem": "$U = \\{x \\in \\mathbb{Z}^+ \\mid x < 20\\}$. $P$ is the set of prime numbers in $U$ and $F$ is the set of factors of $18$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "List $P$, $F$ and $P \\cap F$.",
       "sol": [
        {
         "p": "List both sets first. The intersection comes from comparing the lists."
        },
        {
         "w": "$P = \\{2, 3, 5, 7, 11, 13, 17, 19\\}$",
         "r": "Remember that $1$ is not prime.",
         "m": "A1"
        },
        {
         "w": "$F = \\{1, 2, 3, 6, 9, 18\\}$",
         "r": "Find the pairs $1 \\times 18$, $2 \\times 9$, $3 \\times 6$.",
         "m": "A1"
        },
        {
         "w": "$P \\cap F = \\{2, 3\\}$",
         "r": "These are in both lists.",
         "m": "A1",
         "rules": [
          [
           "Union and intersection",
           "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
           "$P \\cap F$"
          ]
         ],
         "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
        },
        {
         "k": "$18 = 2 \\times 3^2$, so its prime factors are $2$ and $3$."
        }
       ],
       "ans": "$P \\cap F = \\{2, 3\\}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "List $P' \\cap F$ and describe it in words.",
       "sol": [
        {
         "p": "Keep the members of $F$ that are not prime."
        },
        {
         "w": "$P' \\cap F = \\{1, 6, 9, 18\\}$",
         "r": "Take $2$ and $3$ out of $F$.",
         "m": "A1",
         "rules": [
          [
           "Complement of a set",
           "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
           "$A = P$"
          ]
         ],
         "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
        },
        {
         "w": "The factors of $18$ that are not prime",
         "r": "Put \"not in $P$\" and \"in $F$\" into words.",
         "m": "A1"
        },
        {
         "k": "The two parts of $F$ add up: $n(P' \\cap F) + n(P \\cap F) = 4 + 2 = 6 = n(F)$."
        }
       ],
       "ans": "$\\{1, 6, 9, 18\\}$, the factors of $18$ that are not prime"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $n((P \\cup F)')$.",
       "sol": [
        {
         "p": "Count the union, then take it from the size of $U$."
        },
        {
         "w": "$n(P \\cup F) = 8 + 6 - 2 = 12$",
         "r": "Take the overlap away once.",
         "m": "M1",
         "rules": [
          [
           "Size of a union",
           "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
           "$n(P) = 8$, $n(F) = 6$, $n(P \\cap F) = 2$"
          ]
         ],
         "y": "Adding the two sizes counts the overlap twice, so take it away once."
        },
        {
         "w": "$19 - 12 = 7$",
         "r": "$U$ has $19$ members.",
         "m": "A1",
         "rules": [
          [
           "Complement of a set",
           "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
           "$n(U) = 19$"
          ]
         ],
         "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
        },
        {
         "k": "The numbers in neither set are $4, 8, 10, 12, 14, 15, 16$, seven of them."
        }
       ],
       "ans": "$7$"
      }
     ],
     "marks": 7
    },
    {
     "id": "t8-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Sizes without lists",
     "stem": "$A$ and $B$ are subsets of $U$, with $n(U) = 40$, $n(A) = 23$, $n(B) = 18$ and $n(A \\cap B) = 7$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $n(A \\cup B)$.",
       "sol": [
        {
         "p": "There are no lists, so use the sizes."
        },
        {
         "w": "$23 + 18 - 7$",
         "r": "Substitute the three sizes.",
         "m": "M1",
         "rules": [
          [
           "Size of a union",
           "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
           "$n(A) = 23$, $n(B) = 18$, $n(A \\cap B) = 7$"
          ]
         ],
         "y": "Adding the two sizes counts the overlap twice, so take it away once."
        },
        {
         "w": "$34$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "The regions are $16$, $7$ and $11$, and $16 + 7 + 11 = 34$."
        }
       ],
       "ans": "$34$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $n(A' \\cap B')$.",
       "sol": [
        {
         "p": "\"Not in $A$ and not in $B$\" is everything outside the union."
        },
        {
         "w": "$40 - 34$",
         "r": "Take the union away from $U$.",
         "m": "M1",
         "rules": [
          [
           "Complement of a set",
           "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
           "$n(U) = 40$"
          ]
         ],
         "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
        },
        {
         "w": "$6$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "f": "[[venn A B | 16 | 7 | 11 | 6]]",
         "c": ""
        },
        {
         "k": "All four regions add to $16 + 7 + 11 + 6 = 40$."
        }
       ],
       "ans": "$6$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "$C$ and $D$ are two other subsets of the same $U$, with $n(C) = 25$ and $n(D) = 22$. Find the least and the greatest possible values of $n(C \\cap D)$.",
       "sol": [
        {
         "p": "The overlap is large when one set sits inside the other. It is small when the union fills all of $U$."
        },
        {
         "w": "greatest: $D \\subseteq C$, so $n(C \\cap D) = 22$",
         "r": "The overlap cannot be larger than the smaller set.",
         "m": "A1",
         "rules": [
          [
           "Element and subset",
           "$x \\in A$: $x$ is one of the members of $A$; $B \\subseteq A$: every member of $B$ is also in $A$",
           "$D$ inside $C$"
          ]
         ],
         "y": "A member is a single object and a subset is a set, so the two signs link different things."
        },
        {
         "w": "least: $n(C \\cup D) = 40$, so $25 + 22 - n(C \\cap D) = 40$",
         "r": "The union cannot have more than $40$ members.",
         "m": "M1",
         "rules": [
          [
           "Size of a union",
           "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
           "$n(C) = 25$, $n(D) = 22$"
          ]
         ],
         "y": "Adding the two sizes counts the overlap twice, so take it away once."
        },
        {
         "w": "$n(C \\cap D) = 7$",
         "r": "Solve for the overlap.",
         "m": "A1"
        },
        {
         "k": "With an overlap of $6$ the union would need $41$ members, which is too many."
        }
       ],
       "ans": "Least $7$, greatest $22$"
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
   "title": "Number sets",
   "skills": "8.02",
   "topic": "Sets",
   "uses": [
    1
   ],
   "goal": "Name the sets of natural, integer, rational, irrational and real numbers, and decide where a number belongs. In this unit $\\mathbb{N}$ includes $0$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t8-p2-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which symbol stands for the set of irrational numbers?",
     "opts": [
      {
       "t": "$\\mathbb{Z}'$",
       "fb": "This also contains fractions such as $\\dfrac12$.",
       "ok": false,
       "y": "Took \"not a whole number\" for \"irrational\"."
      },
      {
       "t": "$\\mathbb{R}$",
       "fb": "This has the rational numbers in it too.",
       "ok": false,
       "y": "Named the set that contains them."
      },
      {
       "t": "$\\mathbb{Q}'$",
       "fb": "These are the real numbers that are not rational.",
       "ok": true
      },
      {
       "t": "$\\mathbb{Q}$",
       "fb": "This is the set of rational numbers.",
       "ok": false,
       "y": "Left out the complement mark."
      }
     ],
     "sol": [
      {
       "p": "\"Irrational\" means \"real, but not rational\". Look for the complement of the rational numbers."
      },
      {
       "w": "$\\mathbb{Q}'$, the complement of $\\mathbb{Q}$ in $\\mathbb{R}$",
       "r": "The mark means \"not in\".",
       "rules": [
        [
         "Number set symbols",
         "$\\mathbb{N} = \\{0, 1, 2, \\ldots\\}$, $\\mathbb{Z}$ integers, $\\mathbb{Z}^+$ positive integers, $\\mathbb{Q}$ rational, $\\mathbb{Q}'$ irrational, $\\mathbb{R}$ real",
         "$\\mathbb{Q}'$"
        ]
       ],
       "y": "Each set was made by adding new numbers to the last one, and the letters are short names for them."
      },
      {
       "k": "$\\sqrt2$ is in $\\mathbb{R}$ and not in $\\mathbb{Q}$, so it is in this set, as it should be."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p2-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which of these numbers is rational?",
     "opts": [
      {
       "t": "$\\sqrt7$",
       "fb": "$7$ is not a square number.",
       "ok": false,
       "y": "Thought that every root of a whole number is rational."
      },
      {
       "t": "$1 + \\sqrt2$",
       "fb": "Adding $1$ does not remove the root.",
       "ok": false,
       "y": "Looked only at the whole number."
      },
      {
       "t": "$\\pi$",
       "fb": "Its decimal never ends and never repeats.",
       "ok": false,
       "y": "Used $\\dfrac{22}{7}$ as an exact value."
      },
      {
       "t": "$\\sqrt{49}$",
       "fb": "It is equal to $7$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Simplify each number first. A root sign does not always mean \"irrational\"."
      },
      {
       "w": "$\\sqrt{49} = 7 = \\dfrac71$",
       "r": "$49$ is a square number.",
       "rules": [
        [
         "Rational number",
         "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
         "$p = 7$, $q = 1$"
        ]
       ],
       "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
      },
      {
       "k": "$7 \\times 7 = 49$, and $\\sqrt7$ is between $2$ and $3$ with no exact fraction."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $\\mathbb{Z}^+ \\cup \\mathbb{Z}^-$, where $\\mathbb{Z}^-$ is the set of negative integers?",
     "opts": [
      {
       "t": "$\\mathbb{Z}$",
       "fb": "One integer is missing.",
       "ok": false,
       "y": "Forgot that $0$ has no sign."
      },
      {
       "t": "$\\emptyset$",
       "fb": "That is the intersection of the two sets.",
       "ok": false,
       "y": "Swapped union and intersection."
      },
      {
       "t": "All integers except $0$",
       "fb": "$0$ is not positive and not negative.",
       "ok": true
      },
      {
       "t": "$\\mathbb{N}$",
       "fb": "There are negative numbers in the union.",
       "ok": false,
       "y": "Looked only at the positive part."
      }
     ],
     "sol": [
      {
       "p": "Think of the number line. Which integers are in neither set?"
      },
      {
       "w": "$\\{\\ldots, -2, -1\\} \\cup \\{1, 2, \\ldots\\}$",
       "r": "Join the two lists.",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "$\\mathbb{Z}^+ \\cup \\mathbb{Z}^-$"
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "w": "$0$ is missing",
       "r": "It lies between the two lists.",
       "rules": [
        [
         "Number set symbols",
         "$\\mathbb{N} = \\{0, 1, 2, \\ldots\\}$, $\\mathbb{Z}$ integers, $\\mathbb{Z}^+$ positive integers, $\\mathbb{Q}$ rational, $\\mathbb{Q}'$ irrational, $\\mathbb{R}$ real",
         "$\\mathbb{Z}^+$ starts at $1$"
        ]
       ],
       "y": "Each set was made by adding new numbers to the last one, and the letters are short names for them."
      },
      {
       "k": "$0 \\in \\mathbb{Z}$, but $0$ is in neither part, so the union cannot be all of $\\mathbb{Z}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which is the smallest of these sets that contains $-4$?",
     "opts": [
      {
       "t": "$\\mathbb{Q}$",
       "fb": "This contains $-4$, but $\\mathbb{Z}$ is smaller.",
       "ok": false,
       "y": "Chose a set that is true but too big."
      },
      {
       "t": "$\\mathbb{N}$",
       "fb": "Natural numbers are not negative.",
       "ok": false,
       "y": "Ignored the minus sign."
      },
      {
       "t": "$\\mathbb{Z}$",
       "fb": "$-4$ is an integer.",
       "ok": true
      },
      {
       "t": "$\\mathbb{R}$",
       "fb": "This contains every number on the number line.",
       "ok": false,
       "y": "Chose the biggest set."
      }
     ],
     "sol": [
      {
       "p": "Start with the smallest set and move out until the number fits."
      },
      {
       "w": "$-4 \\notin \\mathbb{N}$, but $-4 \\in \\mathbb{Z}$",
       "r": "Negative whole numbers first appear in the integers.",
       "rules": [
        [
         "Number set symbols",
         "$\\mathbb{N} = \\{0, 1, 2, \\ldots\\}$, $\\mathbb{Z}$ integers, $\\mathbb{Z}^+$ positive integers, $\\mathbb{Q}$ rational, $\\mathbb{Q}'$ irrational, $\\mathbb{R}$ real",
         "$\\mathbb{N}$, then $\\mathbb{Z}$"
        ]
       ],
       "y": "Each set was made by adding new numbers to the last one, and the letters are short names for them."
      },
      {
       "f": "[[nest ℝ ℚ ℤ ℕ |  |  | −4 | ]]",
       "c": "Each set is inside the next one."
      },
      {
       "k": "$-4 = \\dfrac{-4}{1}$ is also rational and real, so those two are true but not smallest."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Place the numbers",
     "stem": "The numbers are $-7$, $2.6$, $\\sqrt{10}$, $8$, $0$ and $-\\dfrac34$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Place each number in a diagram that shows $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{Q}$ and $\\mathbb{R}$ inside one another.",
       "sol": [
        {
         "p": "For each number, ask in order: is it natural, an integer, rational, or none of these?"
        },
        {
         "w": "$\\mathbb{N}$: $0$ and $8$; next, $\\mathbb{Z}$: $-7$",
         "r": "$0$ counts as natural here.",
         "m": "A1",
         "rules": [
          [
           "Number set symbols",
           "$\\mathbb{N} = \\{0, 1, 2, \\ldots\\}$, $\\mathbb{Z}$ integers, $\\mathbb{Z}^+$ positive integers, $\\mathbb{Q}$ rational, $\\mathbb{Q}'$ irrational, $\\mathbb{R}$ real",
           "from the smallest set to the largest"
          ]
         ],
         "y": "Each set was made by adding new numbers to the last one, and the letters are short names for them."
        },
        {
         "w": "$\\mathbb{Q}$: $2.6 = \\dfrac{26}{10}$ and $-\\dfrac34$",
         "r": "Both can be written as fractions.",
         "m": "A1",
         "rules": [
          [
           "Rational number",
           "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
           "$p$ and $q$ are integers"
          ]
         ],
         "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
        },
        {
         "w": "$\\mathbb{R}$ only: $\\sqrt{10}$",
         "r": "$10$ is not a square number.",
         "m": "A1"
        },
        {
         "f": "[[nest ℝ ℚ ℤ ℕ | √10 | 2.6, −¾ | −7 | 0, 8]]",
         "c": ""
        },
        {
         "k": "There are six numbers in the list and six in the diagram."
        }
       ],
       "ans": "$\\mathbb{N}$: $0, 8$; $\\mathbb{Z}$: $-7$; $\\mathbb{Q}$: $2.6, -\\dfrac34$; $\\mathbb{R}$: $\\sqrt{10}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Which of the numbers are integers?",
       "sol": [
        {
         "p": "The integers include everything in the inner set too."
        },
        {
         "w": "$-7$, $0$ and $8$",
         "r": "Take both inner rings of the diagram.",
         "m": "A1",
         "rules": [
          [
           "Number set symbols",
           "$\\mathbb{N} = \\{0, 1, 2, \\ldots\\}$, $\\mathbb{Z}$ integers, $\\mathbb{Z}^+$ positive integers, $\\mathbb{Q}$ rational, $\\mathbb{Q}'$ irrational, $\\mathbb{R}$ real",
           "$\\mathbb{N} \\subseteq \\mathbb{Z}$"
          ]
         ],
         "y": "Each set was made by adding new numbers to the last one, and the letters are short names for them."
        },
        {
         "k": "None of the three has a fraction part."
        }
       ],
       "ans": "$-7, 0, 8$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t8-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "True or false?",
     "stem": "State whether each statement is true or false, and give a reason.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$0.333\\ldots \\in \\mathbb{Q}$",
       "sol": [
        {
         "p": "Try to write the repeating decimal as a fraction."
        },
        {
         "w": "$0.333\\ldots = \\dfrac13$",
         "r": "Recognize the decimal.",
         "m": "M1",
         "rules": [
          [
           "Rational number",
           "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
           "$p = 1$, $q = 3$"
          ]
         ],
         "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
        },
        {
         "w": "True",
         "r": "It is a fraction of two integers.",
         "m": "A1"
        },
        {
         "k": "$1 \\div 3$ on a calculator gives $0.333\\ldots$, with a decimal that repeats."
        }
       ],
       "ans": "True, it is equal to $\\dfrac13$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\sqrt{\\dfrac49} \\in \\mathbb{Q}'$",
       "sol": [
        {
         "p": "Simplify the root before you decide."
        },
        {
         "w": "$\\sqrt{\\dfrac49} = \\dfrac23$",
         "r": "Take the root of the top and of the bottom.",
         "m": "M1",
         "rules": [
          [
           "Rational number",
           "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
           "$p = 2$, $q = 3$"
          ]
         ],
         "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
        },
        {
         "w": "False",
         "r": "The number is rational, so it is not in the complement.",
         "m": "A1"
        },
        {
         "k": "$\\dfrac23 \\times \\dfrac23 = \\dfrac49$, so the root is exact."
        }
       ],
       "ans": "False, it is equal to $\\dfrac23$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$\\mathbb{Z} \\cap \\mathbb{Q} = \\mathbb{Z}$",
       "sol": [
        {
         "p": "Ask which numbers are integers and rational at the same time."
        },
        {
         "w": "Every integer $k$ is $\\dfrac{k}{1}$, so every integer is rational",
         "r": "Let $k$ be any integer.",
         "m": "M1",
         "rules": [
          [
           "Rational number",
           "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
           "$p = k$, $q = 1$"
          ]
         ],
         "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
        },
        {
         "w": "True",
         "r": "The numbers in both sets are exactly the integers.",
         "m": "A1",
         "rules": [
          [
           "Union and intersection",
           "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
           "$\\mathbb{Z} \\cap \\mathbb{Q}$"
          ]
         ],
         "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
        },
        {
         "k": "$\\dfrac12$ is in $\\mathbb{Q}$ but not in $\\mathbb{Z}$, so it is not in the intersection, as the statement says."
        }
       ],
       "ans": "True, every integer is also rational"
      },
      {
       "label": "d",
       "marks": 2,
       "text": "Every real number is in $\\mathbb{Q}$ or in $\\mathbb{Z}$.",
       "sol": [
        {
         "p": "One counterexample is enough to show that a statement is false."
        },
        {
         "w": "$\\sqrt3$ is real, but it is not rational and not an integer",
         "r": "Give a counterexample.",
         "m": "M1"
        },
        {
         "w": "False",
         "r": "The irrational numbers are left out.",
         "m": "A1",
         "rules": [
          [
           "Number set symbols",
           "$\\mathbb{N} = \\{0, 1, 2, \\ldots\\}$, $\\mathbb{Z}$ integers, $\\mathbb{Z}^+$ positive integers, $\\mathbb{Q}$ rational, $\\mathbb{Q}'$ irrational, $\\mathbb{R}$ real",
           "$\\mathbb{Q}'$ is not empty"
          ]
         ],
         "y": "Each set was made by adding new numbers to the last one, and the letters are short names for them."
        },
        {
         "k": "$\\mathbb{Z}$ is already inside $\\mathbb{Q}$, so the statement would mean that every real number is rational."
        }
       ],
       "ans": "False, for example $\\sqrt3$"
      }
     ],
     "marks": 8
    },
    {
     "id": "t8-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Reasons and proofs",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $0.272727\\ldots$ is rational.",
       "sol": [
        {
         "p": "Multiply by a power of $10$ that moves the decimal by one full repeat, then subtract."
        },
        {
         "w": "Let $x = 0.272727\\ldots$ Then $100x = 27.272727\\ldots$",
         "r": "Two digits repeat, so multiply by $100$.",
         "m": "M1"
        },
        {
         "w": "$99x = 27$",
         "r": "Subtract. The repeating parts cancel.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{27}{99} = \\dfrac{3}{11}$, which is rational",
         "r": "Divide and simplify.",
         "m": "A1",
         "rules": [
          [
           "Rational number",
           "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
           "$p = 3$, $q = 11$"
          ]
         ],
         "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
        },
        {
         "k": "Divide to go back to the decimal: $3 \\div 11 = 0.2727\\ldots$"
        }
       ],
       "ans": "$\\dfrac{3}{11}$, as required"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Give two irrational numbers whose sum is rational.",
       "sol": [
        {
         "p": "Choose numbers whose root parts cancel."
        },
        {
         "w": "$\\sqrt5$ and $3 - \\sqrt5$",
         "r": "Use a root and its negative.",
         "m": "M1"
        },
        {
         "w": "$\\sqrt5 + (3 - \\sqrt5) = 3$",
         "r": "The sum is an integer, so it is rational.",
         "m": "A1",
         "rules": [
          [
           "Rational number",
           "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
           "$p = 3$, $q = 1$"
          ]
         ],
         "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
        },
        {
         "k": "Both numbers have decimals that never repeat: $2.236\\ldots$ and $0.763\\ldots$, and these add to $3$."
        }
       ],
       "ans": "For example $\\sqrt5$ and $3 - \\sqrt5$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write down $\\mathbb{Q} \\cup \\mathbb{Q}'$ and $\\mathbb{Q} \\cap \\mathbb{Q}'$.",
       "sol": [
        {
         "p": "A real number is rational or it is not. It cannot be both."
        },
        {
         "w": "$\\mathbb{Q} \\cup \\mathbb{Q}' = \\mathbb{R}$",
         "r": "Every real number is in one of the two.",
         "m": "A1",
         "rules": [
          [
           "Complement of a set",
           "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
           "$A = \\mathbb{Q}$, $U = \\mathbb{R}$"
          ]
         ],
         "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
        },
        {
         "w": "$\\mathbb{Q} \\cap \\mathbb{Q}' = \\emptyset$",
         "r": "No number is in both.",
         "m": "A1"
        },
        {
         "k": "The same is true for any set and its complement: together they make $U$, with no overlap."
        }
       ],
       "ans": "$\\mathbb{R}$ and $\\emptyset$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Set-builder and interval notation",
   "skills": "8.03",
   "topic": "Sets",
   "uses": [
    "1 2"
   ],
   "goal": "Change between set-builder notation, interval notation and number lines.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t8-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which interval is $\\{x \\in \\mathbb{R} \\mid -2 \\leq x < 5\\}$?",
     "opts": [
      {
       "t": "$[-2, 5)$",
       "fb": "$-2$ is included and $5$ is not.",
       "ok": true
      },
      {
       "t": "$[-2, 5]$",
       "fb": "The sign at $5$ is $<$, so $5$ is left out.",
       "ok": false,
       "y": "Included both ends."
      },
      {
       "t": "$(-2, 5]$",
       "fb": "The brackets are the wrong way round.",
       "ok": false,
       "y": "Swapped \"included\" and \"not included\"."
      },
      {
       "t": "$\\{-2, 5\\}$",
       "fb": "Braces list single members, here only two numbers.",
       "ok": false,
       "y": "Used braces for an interval."
      }
     ],
     "sol": [
      {
       "p": "Look at each end by itself. The line under $\\leq$ means that the end is included."
      },
      {
       "w": "$-2 \\leq x$ gives $[-2$ and $x < 5$ gives $5)$",
       "r": "A square bracket keeps the end value.",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "ends $-2$ and $5$"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "f": "[[nl -4 7 | [-2,5)]]",
       "c": "A filled dot goes with the square bracket."
      },
      {
       "k": "Test the ends: $-2$ makes the condition true, and $5$ does not."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which set does the number line show?\n\n[[nl -2 8 | (3,oo)]]",
     "opts": [
      {
       "t": "$\\{x \\in \\mathbb{R} \\mid x < 3\\}$",
       "fb": "The line goes to the right, to greater numbers.",
       "ok": false,
       "y": "Reversed the direction."
      },
      {
       "t": "$\\{x \\in \\mathbb{R} \\mid x \\geq 3\\}$",
       "fb": "This would need a filled dot at $3$.",
       "ok": false,
       "y": "Read an open dot as included."
      },
      {
       "t": "$\\{x \\in \\mathbb{Z} \\mid x > 3\\}$",
       "fb": "The line is solid, so it has fractions too.",
       "ok": false,
       "y": "Used integers for a solid line."
      },
      {
       "t": "$\\{x \\in \\mathbb{R} \\mid x > 3\\}$",
       "fb": "The open dot leaves $3$ out.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Read three things: the dot, the direction, and if the line is solid."
      },
      {
       "w": "open dot at $3$, solid line to the right",
       "r": "Every real number greater than $3$.",
       "rules": [
        [
         "Set-builder notation",
         "$\\{x \\in S \\mid \\text{condition}\\}$: the members of $S$ that make the condition true",
         "$S = \\mathbb{R}$, condition $x > 3$"
        ]
       ],
       "y": "The first part says which numbers are allowed, and the part after the line chooses from them."
      },
      {
       "k": "$3.5$ is on the line and makes $x > 3$ true. $3$ itself is not in the set."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which list is $\\{x \\in \\mathbb{Z} \\mid -2 < x \\leq 3\\}$?",
     "opts": [
      {
       "t": "$\\{-1, 0, 1, 2, 3\\}$",
       "fb": "$-2$ is left out and $3$ is included.",
       "ok": true
      },
      {
       "t": "$\\{1, 2, 3\\}$",
       "fb": "$\\mathbb{Z}$ has $0$ and the negative integers.",
       "ok": false,
       "y": "Used only positive integers."
      },
      {
       "t": "$\\{-2, -1, 0, 1, 2, 3\\}$",
       "fb": "The sign at $-2$ is $<$.",
       "ok": false,
       "y": "Included the open end."
      },
      {
       "t": "$\\{-1, 0, 1, 2\\}$",
       "fb": "The sign at $3$ is $\\leq$.",
       "ok": false,
       "y": "Left out the closed end."
      }
     ],
     "sol": [
      {
       "p": "$\\mathbb{Z}$ means that you can list the members. Check both ends with care."
      },
      {
       "w": "The first integer greater than $-2$ is $-1$",
       "r": "$-2 < x$ leaves out $-2$."
      },
      {
       "w": "The last one is $3$",
       "r": "$x \\leq 3$ keeps $3$.",
       "rules": [
        [
         "Set-builder notation",
         "$\\{x \\in S \\mid \\text{condition}\\}$: the members of $S$ that make the condition true",
         "$S = \\mathbb{Z}$"
        ]
       ],
       "y": "The first part says which numbers are allowed, and the part after the line chooses from them."
      },
      {
       "k": "There are $3 - (-2) = 5$ integers when one end is left out."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is $[1, 6] \\cap (4, 9)$?",
     "opts": [
      {
       "t": "$(4, 6]$",
       "fb": "Both intervals contain these numbers.",
       "ok": true
      },
      {
       "t": "$[4, 6]$",
       "fb": "$4$ is not in the second interval.",
       "ok": false,
       "y": "Changed the bracket at $4$."
      },
      {
       "t": "$[1, 9)$",
       "fb": "That is the union.",
       "ok": false,
       "y": "Joined the intervals."
      },
      {
       "t": "$(4, 9)$",
       "fb": "Numbers above $6$ are not in the first interval.",
       "ok": false,
       "y": "Wrote the second interval."
      }
     ],
     "sol": [
      {
       "p": "Draw the two intervals above each other and look for the part they share."
      },
      {
       "w": "The shared part starts at $4$ and stops at $6$",
       "r": "Take the larger left end and the smaller right end.",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "$[1, 6] \\cap (4, 9)$"
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "f": "[[nl 0 10 | P: [1,6] | Q: (4,9) | both: (4,6]]]",
       "c": "$P$ and $Q$ are the two given intervals."
      },
      {
       "w": "$(4, 6]$",
       "r": "$4$ is missing from the second interval. $6$ is in both."
      },
      {
       "k": "$5$ is in both intervals, $4$ is only in the first, and $7$ is only in the second."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Change the notation",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write $(-4, 1]$ in set-builder notation.",
       "sol": [
        {
         "p": "Turn each bracket into an inequality sign."
        },
        {
         "w": "$\\{x \\in \\mathbb{R} \\mid -4 < x \\leq 1\\}$",
         "r": "Round bracket: $<$. Square bracket: $\\leq$.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "ends $-4$ and $1$"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "k": "$1$ belongs to both versions, and $-4$ belongs to neither."
        }
       ],
       "ans": "$\\{x \\in \\mathbb{R} \\mid -4 < x \\leq 1\\}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write $\\{x \\in \\mathbb{R} \\mid x \\leq 2\\}$ in interval notation.",
       "sol": [
        {
         "p": "There is no lower end, so the interval starts at $-\\infty$."
        },
        {
         "w": "$(-\\infty, 2]$",
         "r": "Infinity always takes a round bracket.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "one end is $-\\infty$"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "k": "$-100$ makes $x \\leq 2$ true and lies in this interval."
        }
       ],
       "ans": "$(-\\infty, 2]$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Show $\\{x \\in \\mathbb{R} \\mid -1 \\leq x < 3.5\\}$ on a number line.",
       "sol": [
        {
         "p": "Mark the two ends with the correct dots, then join them."
        },
        {
         "w": "filled dot at $-1$, open dot at $3.5$",
         "r": "$\\leq$ includes the end and $<$ does not.",
         "m": "A1",
         "rules": [
          [
           "Graphing an inequality",
           "an open dot for $<$ or $>$, a filled dot for $\\le$ or $\\ge$, then shade the values that work",
           "ends $-1$ and $3.5$"
          ]
         ],
         "y": "The dot shows whether the boundary is a solution and the shading shows the others."
        },
        {
         "w": "[[nl -3 6 | [-1,3.5)]]",
         "r": "Draw a solid line between the dots.",
         "m": "A1"
        },
        {
         "k": "$0$ is in the set and is covered by the line. $4$ is not."
        }
       ],
       "ans": "A line from a filled dot at $-1$ to an open dot at $3.5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t8-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two intervals",
     "stem": "$A = \\{x \\in \\mathbb{R} \\mid -3 \\leq x < 4\\}$ and $B = \\{x \\in \\mathbb{R} \\mid 1 < x \\leq 7\\}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show $A$ and $B$ on number lines, one above the other.",
       "sol": [
        {
         "p": "Use the same scale for both, so that you can compare them."
        },
        {
         "w": "Filled dots at $-3$ and $7$, open dots at $4$ and $1$",
         "r": "$\\leq$ includes the end and $<$ does not.",
         "m": "A1",
         "rules": [
          [
           "Graphing an inequality",
           "an open dot for $<$ or $>$, a filled dot for $\\le$ or $\\ge$, then shade the values that work",
           "ends $-3$, $4$ and $1$, $7$"
          ]
         ],
         "y": "The dot shows whether the boundary is a solution and the shading shows the others."
        },
        {
         "w": "[[nl -4 8 | A: [-3,4) | B: (1,7]]]",
         "r": "Join each pair of dots.",
         "m": "A1"
        },
        {
         "k": "$2$ is in both sets, and both lines cover it."
        }
       ],
       "ans": "$A$ from $-3$ (filled) to $4$ (open); $B$ from $1$ (open) to $7$ (filled)"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $A \\cap B$ in interval notation.",
       "sol": [
        {
         "p": "Look for the part where the two lines are above each other."
        },
        {
         "w": "between $1$ and $4$",
         "r": "This part belongs to both sets.",
         "m": "M1",
         "rules": [
          [
           "Union and intersection",
           "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
           "$A \\cap B$"
          ]
         ],
         "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
        },
        {
         "w": "$(1, 4)$",
         "r": "$1$ is not in $B$ and $4$ is not in $A$.",
         "m": "A1"
        },
        {
         "k": "Test the ends: each of them is in only one of the sets, so both brackets are round."
        }
       ],
       "ans": "$(1, 4)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write $A \\cup B$ in interval notation, and state how many integers are in $A \\cap B$.",
       "sol": [
        {
         "p": "The union is everything covered by at least one line."
        },
        {
         "w": "$A \\cup B = [-3, 7]$",
         "r": "There is no gap, because the lines overlap.",
         "m": "A1",
         "rules": [
          [
           "Union and intersection",
           "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
           "$A \\cup B$"
          ]
         ],
         "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
        },
        {
         "w": "$2$ and $3$, so $2$ integers",
         "r": "Both ends of $(1, 4)$ are left out.",
         "m": "A1"
        },
        {
         "k": "$4$ is not in $A$, but it is in $B$, so it is in the union."
        }
       ],
       "ans": "$[-3, 7]$; $2$ integers"
      }
     ],
     "marks": 6
    },
    {
     "id": "t8-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Work back from a condition",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find how many members $\\{x \\in \\mathbb{Z} \\mid x^2 < 20\\}$ has.",
       "sol": [
        {
         "p": "Find the largest integer that works. Then remember the negative ones and $0$."
        },
        {
         "w": "$4^2 = 16 < 20$ and $5^2 = 25 > 20$",
         "r": "Test integers near $\\sqrt{20}$.",
         "m": "M1",
         "rules": [
          [
           "Set-builder notation",
           "$\\{x \\in S \\mid \\text{condition}\\}$: the members of $S$ that make the condition true",
           "$S = \\mathbb{Z}$, condition $x^2 < 20$"
          ]
         ],
         "y": "The first part says which numbers are allowed, and the part after the line chooses from them."
        },
        {
         "w": "$\\{-4, -3, \\ldots, 3, 4\\}$ has $9$ members",
         "r": "Count four negative, zero, and four positive.",
         "m": "A1"
        },
        {
         "k": "$\\sqrt{20} = 4.47\\ldots$, so the integers go from $-4$ to $4$."
        }
       ],
       "ans": "$9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$U = \\mathbb{R}$ and $M = [-1, 5)$. Write $M'$ in interval notation.",
       "sol": [
        {
         "p": "The complement is everything outside $M$, so it has two pieces."
        },
        {
         "w": "[[nl -4 8 | M: [-1,5) | M′: (-oo,-1) U [5,oo)]]",
         "r": "Each end changes from filled to open, or from open to filled.",
         "m": "M1",
         "rules": [
          [
           "Complement of a set",
           "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
           "$A = M$, $U = \\mathbb{R}$"
          ]
         ],
         "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
        },
        {
         "w": "$(-\\infty, -1) \\cup [5, \\infty)$",
         "r": "$5$ is not in $M$, so it is in $M'$.",
         "m": "A1"
        },
        {
         "k": "$-1$ is in $M$ only and $5$ is in $M'$ only. Every number is in exactly one of them."
        }
       ],
       "ans": "$(-\\infty, -1) \\cup [5, \\infty)$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find all integers $k$ for which $[k, k + 3] \\subseteq (-2, 6]$.",
       "sol": [
        {
         "p": "The interval has length $3$. Both of its ends have to lie in $(-2, 6]$."
        },
        {
         "w": "$k > -2$",
         "r": "The left end must be to the right of $-2$.",
         "m": "M1",
         "rules": [
          [
           "Element and subset",
           "$x \\in A$: $x$ is one of the members of $A$; $B \\subseteq A$: every member of $B$ is also in $A$",
           "$[k, k + 3]$ inside $(-2, 6]$"
          ]
         ],
         "y": "A member is a single object and a subset is a set, so the two signs link different things."
        },
        {
         "w": "$k + 3 \\leq 6$, so $k \\leq 3$",
         "r": "The right end may be equal to $6$.",
         "m": "M1"
        },
        {
         "w": "$k = -1, 0, 1, 2, 3$",
         "r": "List the integers with $-2 < k \\leq 3$.",
         "m": "A1"
        },
        {
         "k": "$k = 3$ gives $[3, 6]$, which fits. $k = -2$ gives $[-2, 1]$, and $-2$ is not allowed."
        }
       ],
       "ans": "$k = -1, 0, 1, 2, 3$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Regions of a Venn diagram",
   "skills": "8.04",
   "topic": "Venn diagrams",
   "uses": [
    1
   ],
   "goal": "Match shaded regions with set notation, for two sets and for three.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t8-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which set is shaded?\n\n[[venn A B | shade 10]]",
     "opts": [
      {
       "t": "$A$",
       "fb": "The overlap is part of $A$ too, and it is not shaded.",
       "ok": false,
       "y": "Forgot that $A$ is the whole circle."
      },
      {
       "t": "$A \\cup B'$",
       "fb": "This would shade everything except the part in $B$ only.",
       "ok": false,
       "y": "Used \"or\" for \"and\"."
      },
      {
       "t": "$A \\cap B'$",
       "fb": "In $A$ and not in $B$.",
       "ok": true
      },
      {
       "t": "$A' \\cap B$",
       "fb": "This is the other side, in $B$ only.",
       "ok": false,
       "y": "Swapped the two sets."
      }
     ],
     "sol": [
      {
       "p": "Say in words what is true for a point in the shaded part."
      },
      {
       "w": "in $A$, and not in $B$",
       "r": "Check the point against each circle.",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "\"and\" is $\\cap$"
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "w": "$A \\cap B'$",
       "r": "\"Not in $B$\" is $B'$.",
       "rules": [
        [
         "Complement of a set",
         "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
         "$B'$"
        ]
       ],
       "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
      },
      {
       "k": "The point is inside the left circle and outside the right one, and only this answer says both."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p4-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which set is shaded?\n\n[[venn A B | shade 10 01 00]]",
     "opts": [
      {
       "t": "$(A \\cap B)'$",
       "fb": "Everything is shaded except the overlap.",
       "ok": true
      },
      {
       "t": "$A \\cup B$",
       "fb": "The outside is shaded too, and the overlap is not.",
       "ok": false,
       "y": "Did not look at the region outside."
      },
      {
       "t": "$A' \\cap B'$",
       "fb": "This is the same as $(A \\cup B)'$.",
       "ok": false,
       "y": "Thought that the mark goes onto each set with the same sign."
      },
      {
       "t": "$(A \\cup B)'$",
       "fb": "This is only the part outside both circles.",
       "ok": false,
       "y": "Used the union in place of the intersection."
      }
     ],
     "sol": [
      {
       "p": "When most of the diagram is shaded, describe the part that is **not** shaded."
      },
      {
       "w": "not shaded: $A \\cap B$",
       "r": "Only the overlap is white.",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "$A \\cap B$"
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "w": "shaded: $(A \\cap B)'$",
       "r": "The complement is all the rest.",
       "rules": [
        [
         "Complement of a set",
         "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
         "$A$ is replaced by $A \\cap B$"
        ]
       ],
       "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
      },
      {
       "k": "A point in $A$ only is not in the overlap, so it should be shaded, and it is."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which part of the diagram is **not** in $A' \\cup B$?\n\n[[venn A B | p | q | r | s]]",
     "opts": [
      {
       "t": "$q$",
       "fb": "These points are in $B$, which is enough.",
       "ok": false,
       "y": "Thought that a point must be in both sets."
      },
      {
       "t": "$r$",
       "fb": "These points are in $B$ and in $A'$.",
       "ok": false,
       "y": "Used \"exactly one\" for \"or\"."
      },
      {
       "t": "$s$",
       "fb": "These points are in $A'$, which is enough.",
       "ok": false,
       "y": "Looked only inside the circles."
      },
      {
       "t": "$p$",
       "fb": "These points are in $A$ and not in $B$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A union needs only one of the conditions. Shade $A'$, then shade $B$, and see what is left."
      },
      {
       "w": "$A'$ is $r$ and $s$; $B$ is $q$ and $r$",
       "r": "Take each set by itself.",
       "rules": [
        [
         "Complement of a set",
         "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
         "$A'$ is outside the left circle"
        ],
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "$A' \\cup B$"
        ]
       ],
       "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$.\nOn a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "f": "[[venn A B | p | q | r | s | shade 11 01 00]]",
       "c": "The union has $q$, $r$ and $s$. Only $p$ is left."
      },
      {
       "k": "A point of $p$ is in $A$, so not in $A'$. It is not in $B$ either."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p4-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "The diagram has three sets. Which set is shaded?\n\n[[venn P Q R | shade 110 111]]",
     "opts": [
      {
       "t": "$P \\cap Q$",
       "fb": "All of the overlap of $P$ and $Q$ is shaded, with and without $R$.",
       "ok": true
      },
      {
       "t": "$P \\cap Q \\cap R$",
       "fb": "This is only the small part in the middle.",
       "ok": false,
       "y": "Took only the center."
      },
      {
       "t": "$P \\cup Q$",
       "fb": "This is both of the upper circles.",
       "ok": false,
       "y": "Used \"or\" for \"and\"."
      },
      {
       "t": "$P \\cap Q \\cap R'$",
       "fb": "This leaves out the middle.",
       "ok": false,
       "y": "Left out the part inside $R$."
      }
     ],
     "sol": [
      {
       "p": "Check two points: one in the middle, and one in $P$ and $Q$ only."
      },
      {
       "w": "Both points are in $P$ and in $Q$",
       "r": "One is in $R$ and one is not, so $R$ does not matter.",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "$P \\cap Q$"
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "k": "$P \\cap Q$ is made of two regions, and exactly two regions are shaded."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Shade the region",
     "stem": "Copy the Venn diagram for each part and shade the set.\n\n[[venn A B]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$A'$",
       "sol": [
        {
         "p": "$A'$ is everything outside circle $A$."
        },
        {
         "w": "[[venn A B | shade 01 00]]",
         "r": "Shade the outside and the part in $B$ only.",
         "m": "A1",
         "rules": [
          [
           "Complement of a set",
           "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
           "$A'$"
          ]
         ],
         "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
        },
        {
         "k": "No part of the circle $A$ is shaded, and nothing outside it is white."
        }
       ],
       "ans": "Everything outside circle $A$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$A \\cup B$",
       "sol": [
        {
         "p": "\"In $A$ or in $B$ or in both\" takes in both circles."
        },
        {
         "w": "[[venn A B | shade 10 11 01]]",
         "r": "Shade both circles completely.",
         "m": "A1",
         "rules": [
          [
           "Union and intersection",
           "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
           "$A \\cup B$"
          ]
         ],
         "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
        },
        {
         "k": "Three of the four regions are shaded, all except the outside."
        }
       ],
       "ans": "Both circles"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$A \\cap B$ when $B \\subseteq A$. Draw a new diagram for this part.",
       "sol": [
        {
         "p": "If every member of $B$ is in $A$, circle $B$ lies inside circle $A$."
        },
        {
         "w": "[[venn A B | inside]]",
         "r": "Draw $B$ inside $A$.",
         "m": "M1",
         "rules": [
          [
           "Element and subset",
           "$x \\in A$: $x$ is one of the members of $A$; $B \\subseteq A$: every member of $B$ is also in $A$",
           "$B \\subseteq A$"
          ]
         ],
         "y": "A member is a single object and a subset is a set, so the two signs link different things."
        },
        {
         "w": "[[venn A B | inside | shade 11]]",
         "r": "The part in both circles is all of $B$.",
         "m": "A1"
        },
        {
         "k": "Here $A \\cap B = B$, because everything in $B$ is already in $A$."
        }
       ],
       "ans": "Circle $B$ inside circle $A$, with all of $B$ shaded"
      }
     ],
     "marks": 4
    },
    {
     "id": "t8-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Read the members",
     "stem": "The Venn diagram shows the members of $U = \\{1, 2, \\ldots, 12\\}$. The numbers in neither set are not shown.\n\n[[venn A B | 2, 10 | 5, 8 | 3, 7, 9 | ]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "List $A$ and $B'$.",
       "sol": [
        {
         "p": "$A$ is a whole circle. $B'$ is everything outside the other circle."
        },
        {
         "w": "$A = \\{2, 5, 8, 10\\}$",
         "r": "Include the overlap.",
         "m": "A1",
         "rules": [
          [
           "Regions of a Venn diagram",
           "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
           "$A$ only and the overlap"
          ]
         ],
         "y": "Each outcome lies in exactly one region."
        },
        {
         "w": "$B' = \\{1, 2, 4, 6, 10, 11, 12\\}$",
         "r": "Take $3, 5, 7, 8, 9$ out of $U$.",
         "m": "A1",
         "rules": [
          [
           "Complement of a set",
           "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
           "$B'$"
          ]
         ],
         "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
        },
        {
         "k": "Every number is in $B$ or outside it: $n(B) + n(B') = 5 + 7 = 12$."
        }
       ],
       "ans": "$A = \\{2, 5, 8, 10\\}$, $B' = \\{1, 2, 4, 6, 10, 11, 12\\}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "List $(A \\cup B)'$ and write this set in a second way.",
       "sol": [
        {
         "p": "Find the numbers that do not appear in the diagram."
        },
        {
         "w": "$\\{1, 4, 6, 11, 12\\}$",
         "r": "These are in neither circle.",
         "m": "A1",
         "rules": [
          [
           "Complement of a set",
           "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
           "$A$ is replaced by $A \\cup B$"
          ]
         ],
         "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
        },
        {
         "w": "$A' \\cap B'$",
         "r": "\"Neither\" means not in $A$ and not in $B$.",
         "m": "A1"
        },
        {
         "k": "The diagram shows $7$ numbers, and $12 - 7 = 5$."
        }
       ],
       "ans": "$\\{1, 4, 6, 11, 12\\}$, which is $A' \\cap B'$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $n(A' \\cup B)$.",
       "sol": [
        {
         "p": "It is quicker to find the part that is left out: in $A$ and not in $B$."
        },
        {
         "w": "left out: $\\{2, 10\\}$",
         "r": "These are in $A$ only.",
         "m": "M1"
        },
        {
         "w": "$12 - 2 = 10$",
         "r": "Every other number is in $A'$ or in $B$.",
         "m": "A1",
         "rules": [
          [
           "Complement of a set",
           "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
           "$n(U) = 12$"
          ]
         ],
         "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
        },
        {
         "k": "Counting by regions: $2$ in the overlap, $3$ in $B$ only and $5$ outside make $10$."
        }
       ],
       "ans": "$10$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t8-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Three circles",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "On a Venn diagram with sets $P$, $Q$ and $R$, shade $(P \\cup Q) \\cap R$.\n\n[[venn P Q R]]",
       "sol": [
        {
         "p": "Do the bracket first. Then keep only the part that lies in $R$."
        },
        {
         "w": "$P \\cup Q$ is both upper circles",
         "r": "Find the bracket.",
         "m": "M1",
         "rules": [
          [
           "Union and intersection",
           "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
           "\"or\" first, then \"and\""
          ]
         ],
         "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
        },
        {
         "w": "[[venn P Q R | shade 101 011 111]]",
         "r": "Keep only what is inside $R$.",
         "m": "A1"
        },
        {
         "k": "A point in $R$ only is not in $P \\cup Q$, so that part stays white."
        }
       ],
       "ans": "The parts of $R$ that lie in $P$ or $Q$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe the shaded region in words and in set notation.\n\n[[venn P Q R | shade 001]]",
       "sol": [
        {
         "p": "Check a point in the region against each of the three circles."
        },
        {
         "w": "In $R$, but not in $P$ and not in $Q$",
         "r": "Go through the circles one by one.",
         "m": "A1"
        },
        {
         "w": "$P' \\cap Q' \\cap R$",
         "r": "Each \"not\" becomes a complement.",
         "m": "A1",
         "rules": [
          [
           "Complement of a set",
           "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
           "$P'$ and $Q'$"
          ]
         ],
         "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
        },
        {
         "k": "$(P \\cup Q)' \\cap R$ says the same thing, since \"outside both\" is outside the union."
        }
       ],
       "ans": "In $R$ only: $P' \\cap Q' \\cap R$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Show with diagrams that $(P \\cap Q)' = P' \\cup Q'$ for two sets.",
       "sol": [
        {
         "p": "Shade each side on its own diagram, then compare."
        },
        {
         "w": "[[venn P Q | shade 10 01 00]]",
         "r": "Left side: everything except the overlap.",
         "m": "A1",
         "rules": [
          [
           "Complement of a set",
           "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
           "$A$ is replaced by $P \\cap Q$"
          ]
         ],
         "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
        },
        {
         "w": "$P'$ covers the outside and $Q$ only; $Q'$ covers the outside and $P$ only",
         "r": "Take the right side in two steps.",
         "m": "M1",
         "rules": [
          [
           "Union and intersection",
           "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
           "$P' \\cup Q'$"
          ]
         ],
         "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
        },
        {
         "w": "Together they cover everything except the overlap, the same region",
         "r": "So the two sets are equal.",
         "m": "A1"
        },
        {
         "k": "With $U = \\{1, 2, 3, 4\\}$, $P = \\{1, 2\\}$ and $Q = \\{2, 3\\}$, both sides are $\\{1, 3, 4\\}$."
        }
       ],
       "ans": "Both sides are everything except the overlap"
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
   "title": "Solve problems with Venn diagrams",
   "skills": "8.05",
   "topic": "Venn diagrams",
   "uses": [
    4
   ],
   "goal": "Fill a Venn diagram from counts, with two sets and with three, and find an unknown number.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t8-p5-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In a class of $30$ students, $18$ play a sport, $12$ play an instrument and $7$ do both. How many play a sport only?",
     "opts": [
      {
       "t": "$6$",
       "fb": "Those who do both must be subtracted, not all $12$.",
       "ok": false,
       "y": "Subtracted the whole second group."
      },
      {
       "t": "$11$",
       "fb": "Take the $7$ who do both away from the $18$.",
       "ok": true
      },
      {
       "t": "$18$",
       "fb": "Some of these also play an instrument.",
       "ok": false,
       "y": "Used the whole circle."
      },
      {
       "t": "$5$",
       "fb": "These play an instrument only.",
       "ok": false,
       "y": "Found the other region."
      }
     ],
     "sol": [
      {
       "p": "Put the overlap into the diagram first. Then work outward."
      },
      {
       "w": "$18 - 7 = 11$",
       "r": "Remove the overlap from the sport circle.",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         ""
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "f": "[[venn Sport Music | 11 | 7 | 5 | 7]]",
       "c": "Fill in the other regions in the same way."
      },
      {
       "k": "The regions add to $11 + 7 + 5 + 7 = 30$ students."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p5-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "In a group of $40$ students, $22$ take art, $17$ take music and $8$ take both. You draw a Venn diagram. Which number do you write first?",
     "opts": [
      {
       "t": "$8$, in the overlap",
       "fb": "Then $22 - 8$ and $17 - 8$ fill the rest of each circle.",
       "ok": true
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
       "t": "$40$, outside the circles",
       "fb": "Only the students who take neither go outside.",
       "ok": false,
       "y": "Put the whole group outside the circles."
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
     "id": "t8-p5-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In a group, $11$ people like both parks and museums, and $4$ of them also like zoos. How many like parks and museums but **not** zoos?",
     "opts": [
      {
       "t": "$11$",
       "fb": "This also counts the people who like all three.",
       "ok": false,
       "y": "Read \"both\" as \"only these two\"."
      },
      {
       "t": "$4$",
       "fb": "These people like all three.",
       "ok": false,
       "y": "Took the number in the middle."
      },
      {
       "t": "$15$",
       "fb": "The $4$ are already part of the $11$.",
       "ok": false,
       "y": "Added in place of subtracting."
      },
      {
       "t": "$7$",
       "fb": "Take away the $4$ who like all three.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "\"Both\" does not say anything about the third place. The $11$ people fill two regions."
      },
      {
       "w": "$11 - 4 = 7$",
       "r": "Take the middle region away from the overlap of the two sets.",
       "rules": [
        [
         "Three-set Venn diagram",
         "fill the middle first, then each pair minus the middle, then each set minus what it already has",
         "pair $11$, middle $4$"
        ]
       ],
       "y": "Each person belongs in exactly one region, and the middle is the only region that every number includes."
      },
      {
       "f": "[[venn Parks Museums Zoos |  |  |  | 7 |  |  | 4 | ]]",
       "c": "The two regions together have the $11$ people."
      },
      {
       "k": "$7 + 4 = 11$, all the people who like both parks and museums."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$30$ students were asked about two games. $18$ play the first, $14$ play the second and $5$ play neither. How many play both?",
     "opts": [
      {
       "t": "$12$",
       "fb": "This is $30 - 18$.",
       "ok": false,
       "y": "Found the students who do not play the first game."
      },
      {
       "t": "$7$",
       "fb": "$25$ students play at least one game, and $18 + 14 - 25 = 7$.",
       "ok": true
      },
      {
       "t": "$2$",
       "fb": "This is $18 + 14 - 30$.",
       "ok": false,
       "y": "Forgot the $5$ students who play neither."
      },
      {
       "t": "$4$",
       "fb": "This is $18 - 14$.",
       "ok": false,
       "y": "Subtracted the two groups."
      }
     ],
     "sol": [
      {
       "p": "Take away the students outside both sets first. Then compare the sum with what is left."
      },
      {
       "w": "$30 - 5 = 25$ play at least one",
       "r": "These fill the two circles.",
       "rules": [
        [
         "Complement of a set",
         "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
         "$n(U) = 30$"
        ]
       ],
       "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
      },
      {
       "w": "$18 + 14 - 25 = 7$",
       "r": "The sum is too large by the number who were counted twice.",
       "rules": [
        [
         "Size of a union",
         "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
         "$n(A) = 18$, $n(B) = 14$, $n(A \\cup B) = 25$"
        ]
       ],
       "y": "Adding the two sizes counts the overlap twice, so take it away once."
      },
      {
       "f": "[[venn First Second | 11 | 7 | 7 | 5]]",
       "c": ""
      },
      {
       "k": "All four regions make the whole class: $11 + 7 + 7 + 5 = 30$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p5-f1",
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
     "id": "t8-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "After-school clubs",
     "stem": "A school asks $80$ students about sport ($S$), music ($M$) and drama ($D$). $45$ do sport, $32$ do music and $28$ do drama. $15$ do sport and music, $12$ do sport and drama, $10$ do music and drama, and $5$ do all three.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Draw a Venn diagram with the number of students in each region.",
       "sol": [
        {
         "p": "Start in the middle and work outward. The larger numbers include the smaller ones."
        },
        {
         "w": "middle $5$",
         "r": "These students do all three.",
         "m": "A1",
         "rules": [
          [
           "Three-set Venn diagram",
           "fill the middle first, then each pair minus the middle, then each set minus what it already has",
           "middle $5$"
          ]
         ],
         "y": "Each person belongs in exactly one region, and the middle is the only region that every number includes."
        },
        {
         "w": "$15 - 5 = 10$, $12 - 5 = 7$, $10 - 5 = 5$",
         "r": "Take the middle away from each pair.",
         "m": "A1"
        },
        {
         "w": "$S$ only: $45 - 10 - 7 - 5 = 23$. $M$ only: $32 - 10 - 5 - 5 = 12$. $D$ only: $28 - 7 - 5 - 5 = 11$",
         "r": "Take what is already there away from each set.",
         "m": "M1A1"
        },
        {
         "f": "[[venn S M D | 23 | 12 | 11 | 10 | 7 | 5 | 5 | 7]]",
         "c": "The number outside is found in part (b)."
        },
        {
         "k": "The circle for sport has $23 + 10 + 7 + 5 = 45$ students, as given."
        }
       ],
       "ans": "$S$ only $23$, $M$ only $12$, $D$ only $11$; pairs $10$, $7$, $5$; all three $5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many students do none of the three?",
       "sol": [
        {
         "p": "Add every region inside the circles, then subtract from $80$."
        },
        {
         "w": "$23 + 12 + 11 + 10 + 7 + 5 + 5 = 73$",
         "r": "Each student is counted once.",
         "m": "M1",
         "rules": [
          [
           "Regions of a Venn diagram",
           "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
           "seven regions"
          ]
         ],
         "y": "Each outcome lies in exactly one region."
        },
        {
         "w": "$80 - 73 = 7$",
         "r": "The rest are outside all of the circles.",
         "m": "A1",
         "rules": [
          [
           "Complement of a set",
           "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
           "$n(U) = 80$"
          ]
         ],
         "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
        },
        {
         "k": "$45 + 32 + 28 - 15 - 12 - 10 + 5 = 73$, the same total."
        }
       ],
       "ans": "$7$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "How many students do exactly two of the three?",
       "sol": [
        {
         "p": "Use the three regions where exactly two circles overlap. Leave out the middle."
        },
        {
         "w": "$10 + 7 + 5$",
         "r": "Add the three regions.",
         "m": "M1",
         "rules": [
          [
           "Regions of a Venn diagram",
           "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
           "exactly two sets"
          ]
         ],
         "y": "Each outcome lies in exactly one region."
        },
        {
         "w": "$22$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "$15 + 12 + 10 = 37$ counts the middle three times, and $37 - 3 \\times 5 = 22$."
        }
       ],
       "ans": "$22$"
      }
     ],
     "marks": 8
    },
    {
     "id": "t8-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An unknown in the middle",
     "stem": "At a market, $60$ people are asked what they bought. $33$ bought fruit ($F$), $29$ bought rice ($R$) and $24$ bought tea ($T$). $12$ bought fruit and rice, $10$ bought fruit and tea, and $9$ bought rice and tea. $2$ people bought none of these. Let $x$ be the number who bought all three.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that the number who bought only fruit is $11 + x$, and write the number for only rice and only tea in the same way.",
       "sol": [
        {
         "p": "Write the pair regions with $x$ first. Then subtract everything already in each circle."
        },
        {
         "w": "pairs: $12 - x$, $10 - x$, $9 - x$",
         "r": "Take the middle away from each pair.",
         "m": "M1",
         "rules": [
          [
           "Three-set Venn diagram",
           "fill the middle first, then each pair minus the middle, then each set minus what it already has",
           "middle $x$"
          ]
         ],
         "y": "Each person belongs in exactly one region, and the middle is the only region that every number includes."
        },
        {
         "w": "only fruit: $33 - (12 - x) - (10 - x) - x = 11 + x$",
         "r": "Subtract three regions from $33$.",
         "m": "A1"
        },
        {
         "w": "only rice: $8 + x$, only tea: $5 + x$",
         "r": "$29 - (12 - x) - (9 - x) - x$ and $24 - (10 - x) - (9 - x) - x$.",
         "m": "A1"
        },
        {
         "f": "[[venn F R T | 11 + x | 8 + x | 5 + x | 12 − x | 10 − x | 9 − x | x | 2]]",
         "c": ""
        },
        {
         "k": "The fruit circle adds to $(11 + x) + (12 - x) + (10 - x) + x = 33$."
        }
       ],
       "ans": "$11 + x$, as required; $8 + x$ and $5 + x$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $x$.",
       "sol": [
        {
         "p": "All the regions, with the $2$ people outside, add to $60$."
        },
        {
         "w": "$(11 + x) + (8 + x) + (5 + x) + (12 - x) + (10 - x) + (9 - x) + x + 2 = 60$",
         "r": "Add all eight regions.",
         "m": "M1",
         "rules": [
          [
           "Regions of a Venn diagram",
           "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
           "total $60$"
          ]
         ],
         "y": "Each outcome lies in exactly one region."
        },
        {
         "w": "$57 + x = 60$",
         "r": "Simplify. The $x$-terms leave one $x$.",
         "m": "A1"
        },
        {
         "w": "$x = 3$",
         "r": "Subtract $57$.",
         "m": "A1"
        },
        {
         "k": "The regions become $14, 11, 8, 9, 7, 6, 3$ and $2$, which add to $60$."
        }
       ],
       "ans": "$x = 3$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "One of these people is chosen at random. Find the probability that this person bought exactly one of the three things.",
       "sol": [
        {
         "p": "Add the three \"only\" regions and divide by the total."
        },
        {
         "w": "$14 + 11 + 8 = 33$",
         "r": "Put $x = 3$ into the three expressions.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{33}{60} = \\dfrac{11}{20} = 0.55$",
         "r": "Divide by all the people.",
         "m": "A1",
         "rules": [
          [
           "Probability",
           "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
           "$n(A) = 33$, $n(\\text{total}) = 60$"
          ]
         ],
         "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
        },
        {
         "k": "The others are $22$ with exactly two, $3$ with all and $2$ with none: $33 + 22 + 3 + 2 = 60$."
        }
       ],
       "ans": "$\\dfrac{11}{20}$"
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
   "title": "Experimental probability and expected number",
   "skills": "8.06",
   "topic": "Probability",
   "uses": [],
   "goal": "Estimate a probability from results, and use it to predict how many times something happens.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t8-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The probability of rain on a day in October is $0.4$ in a town. What does this mean?",
     "opts": [
      {
       "t": "It rains for $40\\%$ of each day.",
       "fb": "The event is \"rain on a day\".",
       "ok": false,
       "y": "Read the probability as a part of the day."
      },
      {
       "t": "Over many, many October days, about $40\\%$ have rain.",
       "fb": "Probability speaks about the long run.",
       "ok": true
      },
      {
       "t": "It will not rain tomorrow, because $0.4$ is less than $0.5$.",
       "fb": "Rain is still possible.",
       "ok": false,
       "y": "Turned a probability into a yes or no."
      },
      {
       "t": "It rains on exactly $4$ of the next $10$ October days.",
       "fb": "Short runs can differ.",
       "ok": false,
       "y": "Took the long run for a promise about $10$ days."
      }
     ],
     "sol": [
      {
       "p": "Think of a very large number of October days and not of one day."
      },
      {
       "w": "Proportion of days with rain: close to $0.4$",
       "r": "Say what settles down in the long run.",
       "rules": [
        [
         "Long-run proportion",
         "a probability is the proportion of times an event happens over many, many trials",
         ""
        ]
       ],
       "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
      },
      {
       "k": "In $1000$ such days you would expect about $400$ days with rain, but hardly ever exactly $400$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A fair coin has landed on heads $6$ times in a row. What is the probability of tails on the next toss?",
     "opts": [
      {
       "t": "$0$, because this coin always lands on heads",
       "fb": "The question says that the coin is fair.",
       "ok": false,
       "y": "Ignored that the coin is fair."
      },
      {
       "t": "$0.5$",
       "fb": "The coin has no memory.",
       "ok": true
      },
      {
       "t": "Less than $0.5$, because heads is on a streak",
       "fb": "The streak has no effect on the next toss.",
       "ok": false,
       "y": "Thought that a streak continues."
      },
      {
       "t": "More than $0.5$, because tails is due",
       "fb": "Earlier results do not change the coin.",
       "ok": false,
       "y": "Expected the coin to balance the results soon."
      }
     ],
     "sol": [
      {
       "p": "Ask what could tell the coin about its earlier results."
      },
      {
       "w": "Each toss is independent of the ones before",
       "r": "The probability stays the same.",
       "rules": [
        [
         "Law of large numbers",
         "with more and more trials, the proportion gets closer to the probability",
         ""
        ]
       ],
       "y": "Early streaks are not paid back. They only count for less and less among many trials."
      },
      {
       "k": "In the long run the $6$ extra heads do not disappear. After $10\\,000$ tosses they are just a tiny part."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p6-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to estimate the probability that a paper cup lands on its side when it is dropped. What do you do?",
     "opts": [
      {
       "t": "Drop it many times and count how often it lands on its side",
       "fb": "The proportion in many trials is a good estimate.",
       "ok": true
      },
      {
       "t": "Drop it once",
       "fb": "One trial gives only yes or no.",
       "ok": false,
       "y": "Used a single trial."
      },
      {
       "t": "Ask people what they think",
       "fb": "Opinions are not results.",
       "ok": false,
       "y": "Asked for guesses in place of data."
      },
      {
       "t": "Use $\\dfrac13$, because it can land on its side, its top or its bottom",
       "fb": "The three results are not equally likely.",
       "ok": false,
       "y": "Took three outcomes as equally likely."
      }
     ],
     "sol": [
      {
       "p": "The shape of a cup gives no equally likely outcomes, so counting outcomes does not work. Use data."
      },
      {
       "w": "$\\dfrac{\\text{times on its side}}{\\text{all drops}}$",
       "r": "Find the proportion in many drops.",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "k": "For a fair die, both methods work: count the $6$ faces, or roll many times."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p6-m4",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A website shows an advertisement $20\\,000$ times. People click on it $340$ times. About how many clicks do you expect in the next $50\\,000$ times?",
     "opts": [
      {
       "t": "$850$",
       "fb": "The estimated probability is $0.017$.",
       "ok": true
      },
      {
       "t": "$30\\,340$",
       "fb": "The extra times are not all clicks.",
       "ok": false,
       "y": "Added the difference of the two totals."
      },
      {
       "t": "$8500$",
       "fb": "Check the decimal places of $0.017$.",
       "ok": false,
       "y": "Used $0.17$ as the probability."
      },
      {
       "t": "$340$",
       "fb": "The number of clicks grows with the number of times.",
       "ok": false,
       "y": "Kept the count and not the proportion."
      }
     ],
     "sol": [
      {
       "p": "Estimate the probability first, then use it for the new number of trials."
      },
      {
       "w": "$\\dfrac{340}{20\\,000} = 0.017$",
       "r": "Find the proportion of clicks.",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "w": "$0.017 \\times 50\\,000 = 850$",
       "r": "Multiply by the new number."
      },
      {
       "k": "$50\\,000$ is $2.5$ times $20\\,000$, and $2.5 \\times 340 = 850$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Basket of balls",
     "stem": "A machine throws a ball at a basket. It scores in $184$ of $250$ throws.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Estimate the probability that it scores.",
       "sol": [
        {
         "p": "Use the proportion in the $250$ throws."
        },
        {
         "w": "$\\dfrac{184}{250} = 0.736$",
         "r": "Divide the scores by the throws.",
         "m": "A1",
         "rules": [
          [
           "Estimate from trials",
           "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
           ""
          ]
         ],
         "y": "The proportion in many trials is close to the long-run proportion."
        },
        {
         "k": "It misses $66$ times, and $\\dfrac{66}{250} = 0.264$."
        }
       ],
       "ans": "$0.736$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Interpret this value in context.",
       "sol": [
        {
         "p": "Say what happens in the long run, and what the number is a proportion of."
        },
        {
         "w": "Over many, many throws",
         "r": "Say that it is about the long run.",
         "m": "A1"
        },
        {
         "w": "The machine scores in about $73.6\\%$ of them",
         "r": "Give the proportion in context.",
         "m": "A1",
         "rules": [
          [
           "Long-run proportion",
           "a probability is the proportion of times an event happens over many, many trials",
           ""
          ]
         ],
         "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
        },
        {
         "k": "The sentence does not say anything certain about the next single throw."
        }
       ],
       "ans": "Over many, many throws, the machine scores about $73.6\\%$ of the time"
      }
     ],
     "marks": 3
    },
    {
     "id": "t8-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two students, one coin",
     "stem": "Pim tosses a coin $20$ times and gets $13$ heads. Oat tosses the same coin $2000$ times and gets $1012$ heads.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the proportion of heads for each of them.",
       "sol": [
        {
         "p": "Divide the heads by the number of tosses."
        },
        {
         "w": "Pim: $\\dfrac{13}{20} = 0.65$",
         "r": "Use Pim's results.",
         "m": "A1",
         "rules": [
          [
           "Estimate from trials",
           "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
           ""
          ]
         ],
         "y": "The proportion in many trials is close to the long-run proportion."
        },
        {
         "w": "Oat: $\\dfrac{1012}{2000} = 0.506$",
         "r": "Use Oat's results.",
         "m": "A1"
        },
        {
         "k": "Half of the tosses would be $10$ and $1000$ heads."
        }
       ],
       "ans": "$0.65$ and $0.506$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Pim says that the coin is not fair. Use Oat's result to reply.",
       "sol": [
        {
         "p": "Compare how many tosses are behind each proportion."
        },
        {
         "w": "Oat's proportion is close to $0.5$ and comes from many more tosses",
         "r": "Compare the evidence.",
         "m": "R1"
        },
        {
         "w": "With only $20$ tosses, a proportion such as $0.65$ can happen by chance with a fair coin",
         "r": "Explain Pim's result.",
         "m": "R1",
         "rules": [
          [
           "Law of large numbers",
           "with more and more trials, the proportion gets closer to the probability",
           ""
          ]
         ],
         "y": "Early streaks are not paid back. They only count for less and less among many trials."
        },
        {
         "k": "$13$ heads are only $3$ more than the $10$ that you expect."
        }
       ],
       "ans": "Many tosses give about $0.5$; $20$ tosses can easily give $0.65$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Oat has $12$ heads more than $1000$. Pim has $3$ more than $10$. Why is Oat's result still closer to a fair coin?",
       "sol": [
        {
         "p": "Compare differences with the number of tosses."
        },
        {
         "w": "$\\dfrac{12}{2000} = 0.006$ and $\\dfrac{3}{20} = 0.15$",
         "r": "Change the differences to proportions.",
         "m": "A1"
        },
        {
         "w": "The proportion counts, not the number of extra heads",
         "r": "Say what gets closer to $0.5$.",
         "m": "R1",
         "rules": [
          [
           "Law of large numbers",
           "with more and more trials, the proportion gets closer to the probability",
           ""
          ]
         ],
         "y": "Early streaks are not paid back. They only count for less and less among many trials."
        },
        {
         "k": "These are the distances from $0.5$: $0.506 - 0.5$ and $0.65 - 0.5$."
        }
       ],
       "ans": "As proportions, the differences are $0.006$ and $0.15$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t8-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "What the law does not say",
     "stem": "A spinner has a probability of $0.25$ for red. After $80$ spins, red has come $28$ times.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the proportion of red so far, and the number of reds that you expect in $80$ spins.",
       "sol": [
        {
         "p": "Compare the real count with the count that the probability gives."
        },
        {
         "w": "$\\dfrac{28}{80} = 0.35$",
         "r": "Find the proportion.",
         "m": "A1",
         "rules": [
          [
           "Estimate from trials",
           "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
           ""
          ]
         ],
         "y": "The proportion in many trials is close to the long-run proportion."
        },
        {
         "w": "$0.25 \\times 80 = 20$",
         "r": "Find the expected number.",
         "m": "A1"
        },
        {
         "k": "There are $8$ reds more than expected."
        }
       ],
       "ans": "$0.35$; $20$ reds expected"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The spinner is spun $920$ more times, and red comes $230$ times, exactly as expected. Find the new proportion of red for all $1000$ spins. What happened to the $8$ extra reds?",
       "sol": [
        {
         "p": "Add up all the reds and all the spins."
        },
        {
         "w": "$\\dfrac{28 + 230}{1000} = 0.258$",
         "r": "Find the proportion for all spins.",
         "m": "A1",
         "rules": [
          [
           "Estimate from trials",
           "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
           ""
          ]
         ],
         "y": "The proportion in many trials is close to the long-run proportion."
        },
        {
         "w": "The $8$ extra reds are still there: $258$ and not $250$",
         "r": "Compare the counts.",
         "m": "A1"
        },
        {
         "w": "Among $1000$ spins they change the proportion by only $0.008$",
         "r": "Compare the proportions.",
         "m": "R1",
         "rules": [
          [
           "Law of large numbers",
           "with more and more trials, the proportion gets closer to the probability",
           ""
          ]
         ],
         "y": "Early streaks are not paid back. They only count for less and less among many trials."
        },
        {
         "k": "$\\dfrac{8}{80} = 0.1$ at first, and $\\dfrac{8}{1000} = 0.008$ now."
        }
       ],
       "ans": "$0.258$; the extra reds stay but matter less and less"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A player says, \"Red came too often, so now I bet against red.\" Is this a good idea?",
       "sol": [
        {
         "p": "Ask what the first $80$ spins do to the next spin."
        },
        {
         "w": "No, the probability of red is still $0.25$ on each spin",
         "r": "State the probability.",
         "m": "A1"
        },
        {
         "w": "The proportion gets closer to $0.25$ because of many new spins, not because red comes less often",
         "r": "Explain.",
         "m": "R1",
         "rules": [
          [
           "Law of large numbers",
           "with more and more trials, the proportion gets closer to the probability",
           ""
          ]
         ],
         "y": "Early streaks are not paid back. They only count for less and less among many trials."
        },
        {
         "k": "In part (b), red came at its usual rate of $\\dfrac{230}{920} = 0.25$, and the proportion still fell."
        }
       ],
       "ans": "No, the spins do not make up for earlier results"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Sample spaces and theoretical probability",
   "skills": "8.07",
   "topic": "Probability",
   "uses": [
    6
   ],
   "goal": "List or table all the outcomes, and find probabilities from equally likely outcomes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t8-p7-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Two fair coins are tossed. What is the probability of one head and one tail?",
     "opts": [
      {
       "t": "$1$",
       "fb": "Both coins can show the same side.",
       "ok": false,
       "y": "Expected the coins to differ."
      },
      {
       "t": "$\\dfrac13$",
       "fb": "The three results are not equally likely.",
       "ok": false,
       "y": "Used \"two heads\", \"two tails\" and \"one of each\" as equally likely."
      },
      {
       "t": "$\\dfrac14$",
       "fb": "Both orders count.",
       "ok": false,
       "y": "Counted HT but not TH."
      },
      {
       "t": "$\\dfrac12$",
       "fb": "Two of the four outcomes, HT and TH.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Write the result of each coin, first and second, so that all outcomes are equally likely."
      },
      {
       "w": "HH, HT, TH, TT",
       "r": "List the sample space."
      },
      {
       "w": "$\\dfrac24 = \\dfrac12$",
       "r": "Count the outcomes with one head.",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "The other outcomes, HH and TT, have the other half."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p7-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A box has red, blue, green and white pens. $P(\\text{red}) = 0.2$, $P(\\text{blue}) = 0.35$ and $P(\\text{green}) = 0.3$. What is the fastest way to find the probability that a pen is not white?",
     "opts": [
      {
       "t": "Add the three given probabilities",
       "fb": "\"Not white\" means red, blue or green.",
       "ok": true
      },
      {
       "t": "Multiply the three probabilities",
       "fb": "One pen cannot have three colors.",
       "ok": false,
       "y": "Used the rule for \"and\"."
      },
      {
       "t": "Find how many pens there are",
       "fb": "The probabilities are enough.",
       "ok": false,
       "y": "Looked for counts that are not needed."
      },
      {
       "t": "Subtract the three probabilities from $1$",
       "fb": "This gives $P(\\text{white})$.",
       "ok": false,
       "y": "Found the opposite event."
      }
     ],
     "sol": [
      {
       "p": "Turn \"not white\" into the colors that remain. One pen has one color, so these events do not overlap."
      },
      {
       "w": "$0.2 + 0.35 + 0.3 = 0.85$",
       "r": "Add the probabilities.",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "k": "$P(\\text{white}) = 1 - 0.85 = 0.15$, so all four add to $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p7-m3",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Two fair dice are rolled. What is the probability that the sum is $9$ or more?",
     "opts": [
      {
       "t": "$\\dfrac{5}{18}$",
       "fb": "$10$ of the $36$ outcomes.",
       "ok": true
      },
      {
       "t": "$\\dfrac16$",
       "fb": "Include the sum $9$.",
       "ok": false,
       "y": "Used \"more than $9$\"."
      },
      {
       "t": "$\\dfrac19$",
       "fb": "This is only the sum $9$.",
       "ok": false,
       "y": "Found the probability of exactly $9$."
      },
      {
       "t": "$\\dfrac{4}{11}$",
       "fb": "The $11$ sums are not equally likely.",
       "ok": false,
       "y": "Counted the sums $9, 10, 11, 12$ among $11$ possible sums."
      }
     ],
     "sol": [
      {
       "p": "There are $6 \\times 6 = 36$ equally likely pairs. Count the pairs for each sum from $9$ to $12$."
      },
      {
       "w": "$4 + 3 + 2 + 1 = 10$",
       "r": "Sum $9$: $4$ pairs, $10$: $3$, $11$: $2$, $12$: $1$."
      },
      {
       "w": "$\\dfrac{10}{36} = \\dfrac{5}{18}$",
       "r": "Divide by all the pairs.",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "The sums $2$ to $5$ also have $1 + 2 + 3 + 4 = 10$ pairs, because the sums are symmetric around $7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Tickets in a box",
     "stem": "A box has $25$ tickets with the numbers $1$ to $25$. One ticket is drawn.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that the number is a multiple of $4$.",
       "sol": [
        {
         "p": "List the multiples of $4$ up to $25$ and divide by all tickets."
        },
        {
         "w": "$4, 8, 12, 16, 20, 24$: $6$ tickets",
         "r": "List the outcomes that count.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{6}{25} = 0.24$",
         "r": "Divide by $25$.",
         "m": "A1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "k": "Every fourth number is a multiple of $4$, so a value close to $0.25$ is right."
        }
       ],
       "ans": "$0.24$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the probability that it is not a multiple of $4$.",
       "sol": [
        {
         "p": "This is the opposite of the event in part (a)."
        },
        {
         "w": "$1 - 0.24 = 0.76$",
         "r": "Subtract from $1$.",
         "m": "A1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           ""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "k": "$19$ tickets are left, and $\\dfrac{19}{25} = 0.76$."
        }
       ],
       "ans": "$0.76$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t8-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two spinners",
     "stem": "Spinner 1 has the equal parts $1$, $2$, $3$. Spinner 2 has the equal parts $1$, $2$, $3$, $4$. Both are spun and the two numbers are added.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show all the sums in a table.",
       "sol": [
        {
         "p": "Use one row for each number of Spinner 1 and one column for each number of Spinner 2."
        },
        {
         "w": "$3 \\times 4 = 12$ outcomes, all equally likely",
         "r": "Count the cells first.",
         "m": "M1"
        },
        {
         "f": "| $+$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$\n| $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| $2$ ¦ $3$ ¦ $4$ ¦ $5$ ¦ $6$\n| $3$ ¦ $4$ ¦ $5$ ¦ $6$ ¦ $7$",
         "c": ""
        },
        {
         "w": "The sums go from $2$ to $7$",
         "r": "Fill in the cells.",
         "m": "A1"
        },
        {
         "k": "Each step to the right or down makes the sum $1$ greater."
        }
       ],
       "ans": "A table with $12$ sums from $2$ to $7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that the sum is $5$.",
       "sol": [
        {
         "p": "Count the cells with $5$ among the $12$."
        },
        {
         "w": "$3$ cells: $1 + 4$, $2 + 3$, $3 + 2$",
         "r": "Count the outcomes.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{3}{12} = 0.25$",
         "r": "Divide the top by the bottom.",
         "m": "A1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "k": "The three cells lie on a diagonal of the table."
        }
       ],
       "ans": "$0.25$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that the sum is at least $3$.",
       "sol": [
        {
         "p": "Only one outcome is left out, so use the opposite event."
        },
        {
         "w": "$1 - P(\\text{sum is } 2) = 1 - \\dfrac{1}{12}$",
         "r": "Only $1 + 1$ gives $2$.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           ""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$= \\dfrac{11}{12}$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "k": "Counting directly gives $11$ of the $12$ cells."
        }
       ],
       "ans": "$\\dfrac{11}{12}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t8-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An unfair die",
     "stem": "A die is made so that each even number is twice as likely as each odd number.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the probability of each number.",
       "sol": [
        {
         "p": "Use one letter for the smallest probability and write the others with it. The total must be $1$."
        },
        {
         "w": "Odd: $p$, even: $2p$",
         "r": "Let $p$ be the probability of each odd number.",
         "m": "M1"
        },
        {
         "w": "$3p + 3(2p) = 1$, so $9p = 1$",
         "r": "There are three odd and three even numbers.",
         "m": "M1",
         "rules": [
          [
           "Probability distribution",
           "every probability is from $0$ to $1$, and all of them add to $1$",
           ""
          ]
         ],
         "y": "Exactly one of the listed values happens each time, so the chances share out the whole."
        },
        {
         "w": "$p = \\dfrac19$, so each odd number has $\\dfrac19$ and each even number $\\dfrac29$",
         "r": "Solve for $p$.",
         "m": "A1"
        },
        {
         "k": "$3 \\times \\dfrac19 + 3 \\times \\dfrac29 = \\dfrac39 + \\dfrac69$, which is the whole."
        }
       ],
       "ans": "Odd numbers $\\dfrac19$, even numbers $\\dfrac29$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability of a number greater than $3$.",
       "sol": [
        {
         "p": "The numbers are $4$, $5$ and $6$. They are not equally likely, so add their probabilities."
        },
        {
         "w": "$\\dfrac29 + \\dfrac19 + \\dfrac29$",
         "r": "Use the values from (a).",
         "m": "M1",
         "rules": [
          [
           "Addition of exclusive events",
           "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
           ""
          ]
         ],
         "y": "With no overlap, no outcome is counted twice."
        },
        {
         "w": "$= \\dfrac59$",
         "r": "Add.",
         "m": "A1"
        },
        {
         "k": "For a fair die it would be $\\dfrac12$. Two of the three numbers are even here, so a larger value makes sense."
        }
       ],
       "ans": "$\\dfrac59$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "In a game you win with an even number. Your friend wins with a number of $4$ or less. Who has the better chance?",
       "sol": [
        {
         "p": "Find both probabilities with the values for this die."
        },
        {
         "w": "You: $3 \\times \\dfrac29 = \\dfrac69$",
         "r": "Add the three even numbers.",
         "m": "A1",
         "rules": [
          [
           "Addition of exclusive events",
           "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
           ""
          ]
         ],
         "y": "With no overlap, no outcome is counted twice."
        },
        {
         "w": "Friend: $\\dfrac19 + \\dfrac29 + \\dfrac19 + \\dfrac29 = \\dfrac69$, so the chances are equal",
         "r": "Add $1$, $2$, $3$ and $4$.",
         "m": "A1"
        },
        {
         "k": "With a fair die, the friend would be ahead with $\\dfrac46$ to $\\dfrac36$."
        }
       ],
       "ans": "Equal chances, $\\dfrac23$ each"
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
   "title": "The addition rule and mutually exclusive events",
   "skills": "8.08",
   "topic": "Probability",
   "uses": [
    "5 7"
   ],
   "goal": "Find the probability of one event or another, with and without an overlap.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t8-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two events are mutually exclusive. What does this mean?",
     "opts": [
      {
       "t": "They have the same probability.",
       "fb": "Their probabilities can differ.",
       "ok": false,
       "y": "Read \"exclusive\" as \"equal\"."
      },
      {
       "t": "They cannot happen at the same time.",
       "fb": "They have no outcome in common.",
       "ok": true
      },
      {
       "t": "One does not affect the other.",
       "fb": "This describes independent events.",
       "ok": false,
       "y": "Mixed it up with independence."
      },
      {
       "t": "One of them must happen.",
       "fb": "There can be other outcomes.",
       "ok": false,
       "y": "Mixed it up with events that cover everything."
      }
     ],
     "sol": [
      {
       "p": "\"Exclusive\" means that one excludes the other."
      },
      {
       "w": "If one happens, the other cannot",
       "r": "Say it in plain words.",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "k": "On one roll of a die, \"$2$\" and \"odd\" are mutually exclusive, and \"$4$\" belongs to neither."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why does the general addition rule subtract $P(A \\text{ and } B)$?",
     "opts": [
      {
       "t": "The overlap does not belong to \"$A$ or $B$\".",
       "fb": "It does belong; it must be counted once.",
       "ok": false,
       "y": "Read \"or\" as \"one but not both\"."
      },
      {
       "t": "The answer must be smaller than $P(A)$.",
       "fb": "$P(A \\text{ or } B)$ is never smaller than $P(A)$.",
       "ok": false,
       "y": "Mixed up \"or\" and \"and\"."
      },
      {
       "t": "The overlap is always $0$.",
       "fb": "Then nothing would need to be subtracted.",
       "ok": false,
       "y": "Mixed it up with mutually exclusive events."
      },
      {
       "t": "The overlap is counted twice when $P(A)$ and $P(B)$ are added.",
       "fb": "Once in each circle.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Shade the first circle, then the second. Look at the part that is shaded two times."
      },
      {
       "w": "$P(A) + P(B)$ counts the middle part two times",
       "r": "The overlap is part of both circles.",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         ""
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "f": "[[venn $A$ $B$ | once | twice | once | none]]",
       "c": "Each word says how often a region is counted in the sum."
      },
      {
       "k": "With $10$ people in each circle and $4$ in both, there are $16$ different people, not $20$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p8-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$P(A) = 0.55$, $P(B) = 0.3$ and $P(A \\text{ or } B) = 0.7$. How do you find $P(A \\text{ and } B)$?",
     "opts": [
      {
       "t": "Subtract $0.7$ from $1$",
       "fb": "This gives the region outside both circles.",
       "ok": false,
       "y": "Found \"neither\"."
      },
      {
       "t": "Multiply $0.55$ by $0.3$",
       "fb": "This needs independent events.",
       "ok": false,
       "y": "Assumed independence."
      },
      {
       "t": "Put the three values into the general addition rule and solve",
       "fb": "Only one value is unknown.",
       "ok": true
      },
      {
       "t": "Subtract $0.3$ from $0.55$",
       "fb": "This has no meaning for the overlap.",
       "ok": false,
       "y": "Subtracted one circle from the other."
      }
     ],
     "sol": [
      {
       "p": "Look for one equation that contains all three given values and the unknown one."
      },
      {
       "w": "$0.7 = 0.55 + 0.3 - P(A \\text{ and } B)$",
       "r": "Write the rule with the given values.",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         ""
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "w": "$P(A \\text{ and } B) = 0.85 - 0.7 = 0.15$",
       "r": "Solve for the overlap."
      },
      {
       "k": "The regions are $0.4$, $0.15$, $0.15$ and $0.3$, which add to $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p8-m4",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The table shows $80$ films in a list.\n\n| ¦ Long ¦ Short ¦ Total\n| Comedy ¦ $9$ ¦ $23$ ¦ $32$\n| Drama ¦ $27$ ¦ $21$ ¦ $48$\n| Total ¦ $36$ ¦ $44$ ¦ $80$\n\nOne film is chosen at random. What is the probability that it is long or a comedy?",
     "opts": [
      {
       "t": "$0.7375$",
       "fb": "$59$ of the $80$ films.",
       "ok": true
      },
      {
       "t": "$0.85$",
       "fb": "Nine films are counted twice.",
       "ok": false,
       "y": "Added the two totals without subtracting the overlap."
      },
      {
       "t": "$0.45$",
       "fb": "These are all the long films.",
       "ok": false,
       "y": "Used only one of the two events."
      },
      {
       "t": "$0.1125$",
       "fb": "These films are long comedies.",
       "ok": false,
       "y": "Found \"and\" in place of \"or\"."
      }
     ],
     "sol": [
      {
       "p": "\"Or\" includes long films, comedies and long comedies, each film once."
      },
      {
       "w": "$\\dfrac{36}{80} + \\dfrac{32}{80} - \\dfrac{9}{80} = \\dfrac{59}{80} = 0.7375$",
       "r": "Add the totals and subtract the overlap.",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         ""
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "k": "The only films left out are short dramas, and $1 - \\dfrac{21}{80} = \\dfrac{59}{80}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two languages",
     "stem": "In a group of $50$ travelers, $32$ speak English, $21$ speak Chinese and $11$ speak both.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Draw a Venn diagram.",
       "sol": [
        {
         "p": "Begin with those who speak both languages, and work outward."
        },
        {
         "w": "English only: $32 - 11 = 21$, Chinese only: $21 - 11 = 10$",
         "r": "Remove the overlap from each circle.",
         "m": "M1",
         "rules": [
          [
           "Regions of a Venn diagram",
           "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
           ""
          ]
         ],
         "y": "Each outcome lies in exactly one region."
        },
        {
         "w": "Neither: $50 - (21 + 11 + 10) = 8$",
         "r": "Subtract the three regions from the total.",
         "m": "A1"
        },
        {
         "w": "[[venn English Chinese | 21 | 11 | 10 | 8]]",
         "r": "Write each number into its region.",
         "m": "A1"
        },
        {
         "k": "All four regions together have $50$ travelers, and the English circle has $21 + 11 = 32$."
        }
       ],
       "ans": "Regions $21$, $11$, $10$ and $8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "One traveler is chosen at random. Find the probability that this person speaks at least one of the two languages.",
       "sol": [
        {
         "p": "\"At least one\" means everything inside the circles."
        },
        {
         "w": "$\\dfrac{21 + 11 + 10}{50} = \\dfrac{42}{50}$",
         "r": "Add the three regions.",
         "m": "M1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "w": "$= 0.84$",
         "r": "Divide the top by the bottom.",
         "m": "A1"
        },
        {
         "k": "By the opposite event: $1 - \\dfrac{8}{50} = 0.84$."
        }
       ],
       "ans": "$0.84$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t8-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Streaming services",
     "stem": "In a city, $58\\%$ of the homes have Service A, $37\\%$ have Service B and $22\\%$ have both.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that a home chosen at random has at least one of them.",
       "sol": [
        {
         "p": "The events overlap, so use the general rule."
        },
        {
         "w": "$0.58 + 0.37 - 0.22$",
         "r": "Put the values into the rule.",
         "m": "M1",
         "rules": [
          [
           "General addition rule",
           "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
           "$0.58$, $0.37$ and $0.22$"
          ]
         ],
         "y": "The sum counts the overlap twice, so take it away once."
        },
        {
         "w": "$= 0.73$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "f": "[[venn $A$ $B$ | 0.36 | 0.22 | 0.15 | 0.27]]",
         "c": "The diagram shows the four regions."
        },
        {
         "k": "The three regions inside the circles add to $0.36 + 0.22 + 0.15 = 0.73$."
        }
       ],
       "ans": "$0.73$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that a home has exactly one of the two services.",
       "sol": [
        {
         "p": "\"Exactly one\" leaves out the overlap."
        },
        {
         "w": "$(0.58 - 0.22) + (0.37 - 0.22)$",
         "r": "Add the two outer parts of the circles.",
         "m": "M1",
         "rules": [
          [
           "Regions of a Venn diagram",
           "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
           ""
          ]
         ],
         "y": "Each outcome lies in exactly one region."
        },
        {
         "w": "$= 0.36 + 0.15 = 0.51$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "From part (a): $0.73 - 0.22 = 0.51$."
        }
       ],
       "ans": "$0.51$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Are \"has A\" and \"has B\" mutually exclusive? Explain.",
       "sol": [
        {
         "p": "Look at the overlap."
        },
        {
         "w": "No, because $P(A \\text{ and } B) = 0.22$ is not $0$",
         "r": "Use the given value.",
         "m": "R1",
         "rules": [
          [
           "Addition of exclusive events",
           "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
           ""
          ]
         ],
         "y": "With no overlap, no outcome is counted twice."
        },
        {
         "k": "If they were, the answer to (a) would be $0.95$."
        }
       ],
       "ans": "No, $22\\%$ of the homes have both"
      }
     ],
     "marks": 5
    },
    {
     "id": "t8-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Limits for the overlap",
     "stem": "For a visitor to a park, $P(\\text{map}) = 0.6$ and $P(\\text{hat}) = 0.7$, where the events are \"carries a map\" and \"wears a hat\".",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why the events cannot be mutually exclusive.",
       "sol": [
        {
         "p": "Suppose that they are, and look at the sum."
        },
        {
         "w": "Without an overlap, $P(\\text{map or hat}) = 0.6 + 0.7 = 1.3$",
         "r": "Use the rule for events with no overlap.",
         "m": "M1",
         "rules": [
          [
           "Addition of exclusive events",
           "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
           ""
          ]
         ],
         "y": "With no overlap, no outcome is counted twice."
        },
        {
         "w": "A probability cannot be greater than $1$",
         "r": "Find the contradiction.",
         "m": "R1"
        },
        {
         "k": "Of $10$ visitors, $6$ have maps and $7$ have hats, so some must have both."
        }
       ],
       "ans": "The sum would be $1.3$, more than $1$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the smallest and the largest possible value of $P(\\text{map and hat})$.",
       "sol": [
        {
         "p": "The overlap is smallest when the circles cover everything, and largest when the smaller one lies inside the larger one."
        },
        {
         "w": "$0.6 + 0.7 - P(\\text{map and hat}) \\le 1$",
         "r": "\"Map or hat\" is at most $1$.",
         "m": "M1",
         "rules": [
          [
           "General addition rule",
           "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
           ""
          ]
         ],
         "y": "The sum counts the overlap twice, so take it away once."
        },
        {
         "w": "Smallest: $0.3$",
         "r": "Solve for the overlap.",
         "m": "A1"
        },
        {
         "w": "Largest: $0.6$",
         "r": "All visitors with a map also wear a hat.",
         "m": "A1"
        },
        {
         "k": "With the overlap $0.6$, \"map or hat\" is $0.6 + 0.7 - 0.6 = 0.7$, just the hats."
        }
       ],
       "ans": "From $0.3$ to $0.6$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "In fact $15\\%$ of the visitors have neither. Find $P(\\text{map and hat})$.",
       "sol": [
        {
         "p": "\"Neither\" is the opposite of \"map or hat\"."
        },
        {
         "w": "$P(\\text{map or hat}) = 1 - 0.15 = 0.85$",
         "r": "Use the opposite event.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           ""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$0.6 + 0.7 - 0.85 = 0.45$",
         "r": "Solve the rule for the overlap.",
         "m": "A1",
         "rules": [
          [
           "General addition rule",
           "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
           ""
          ]
         ],
         "y": "The sum counts the overlap twice, so take it away once."
        },
        {
         "k": "$0.45$ lies between the limits $0.3$ and $0.6$."
        }
       ],
       "ans": "$0.45$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 9,
   "title": "Conditional probability",
   "skills": "8.09",
   "topic": "Conditions",
   "uses": [
    5
   ],
   "goal": "Find the probability of one event when you know that another has happened, from a table, a Venn diagram or the rule.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t8-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What does $P(\\text{late} \\mid \\text{rain})$ mean for a bus?",
     "opts": [
      {
       "t": "The probability that the bus is late, divided by the probability of rain",
       "fb": "The bar is not a division sign.",
       "ok": false,
       "y": "Read the bar as a fraction."
      },
      {
       "t": "The probability that the bus is late if it rains",
       "fb": "The condition comes after the bar.",
       "ok": true
      },
      {
       "t": "The probability that it rains and the bus is late",
       "fb": "This is a joint probability.",
       "ok": false,
       "y": "Read the bar as \"and\"."
      },
      {
       "t": "The probability that it rains if the bus is late",
       "fb": "The two events are swapped.",
       "ok": false,
       "y": "Read the bar in the wrong direction."
      }
     ],
     "sol": [
      {
       "p": "Read the bar as \"given that\". What stands after it is already known."
      },
      {
       "w": "Known: rain. Wanted: late",
       "r": "Look only at days with rain.",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "k": "If it rains on $50$ days and the bus is late on $20$ of them, the value is $\\dfrac{20}{50} = 0.4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p9-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A box has $12$ chocolates: $5$ with nuts and $7$ without. Of the $5$ with nuts, $2$ are dark. Of the $7$ without, $4$ are dark. A chocolate is dark. What is the probability that it has nuts?",
     "opts": [
      {
       "t": "$\\dfrac13$",
       "fb": "$2$ of the $6$ dark ones.",
       "ok": true
      },
      {
       "t": "$\\dfrac{5}{12}$",
       "fb": "The new information was not used.",
       "ok": false,
       "y": "Ignored that the chocolate is dark."
      },
      {
       "t": "$\\dfrac25$",
       "fb": "This is the probability of dark if it has nuts.",
       "ok": false,
       "y": "Turned the condition around."
      },
      {
       "t": "$\\dfrac16$",
       "fb": "This is the probability of dark and nuts.",
       "ok": false,
       "y": "Divided by all $12$ chocolates."
      }
     ],
     "sol": [
      {
       "p": "It is known that the chocolate is dark. Count only the dark ones."
      },
      {
       "w": "Dark: $2 + 4 = 6$",
       "r": "Find the size of the new group."
      },
      {
       "w": "$\\dfrac26 = \\dfrac13$",
       "r": "Count those with nuts among them.",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "k": "The other $4$ dark ones have no nuts, and $\\dfrac46$ and $\\dfrac26$ make the whole."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p9-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$P(A) = 0.5$, $P(B) = 0.4$ and $P(A \\text{ and } B) = 0.1$. You need $P(A \\mid B)$. What goes into the denominator?",
     "opts": [
      {
       "t": "$1$",
       "fb": "The whole has become smaller.",
       "ok": false,
       "y": "Used the whole sample space."
      },
      {
       "t": "$P(B) = 0.4$",
       "fb": "$B$ is the condition.",
       "ok": true
      },
      {
       "t": "$P(A) = 0.5$",
       "fb": "This would give $P(B \\mid A)$.",
       "ok": false,
       "y": "Divided by the probability of the wrong event."
      },
      {
       "t": "$P(A \\text{ or } B) = 0.8$",
       "fb": "Only $B$ is known to have happened.",
       "ok": false,
       "y": "Used both circles as the new whole."
      }
     ],
     "sol": [
      {
       "p": "The event after the bar becomes the new whole."
      },
      {
       "w": "$P(A \\mid B) = \\dfrac{0.1}{0.4} = 0.25$",
       "r": "Divide the overlap by $P(B)$.",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         "overlap $0.1$, $P(B) = 0.4$"
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "k": "A quarter of the circle for $B$ lies inside $A$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p9-m4",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "[[venn Gym Pool | 48 | 24 | 16 | 32]]\n\nThe diagram shows how many of $120$ hotel guests used the gym and the pool. A guest used the pool. What is the probability that this guest also used the gym?",
     "opts": [
      {
       "t": "$0.333$",
       "fb": "This is the probability of the pool for a guest who used the gym.",
       "ok": false,
       "y": "Divided by the $72$ gym guests."
      },
      {
       "t": "$0.2$",
       "fb": "This is the probability of both for any guest.",
       "ok": false,
       "y": "Divided by all $120$ guests."
      },
      {
       "t": "$0.6$",
       "fb": "$24$ of the $40$ pool guests.",
       "ok": true
      },
      {
       "t": "$1.5$",
       "fb": "A probability cannot be more than $1$.",
       "ok": false,
       "y": "Divided by the $16$ guests who used only the pool."
      }
     ],
     "sol": [
      {
       "p": "Take the whole circle \"Pool\" as the new total."
      },
      {
       "w": "$24 + 16 = 40$",
       "r": "Count all the pool guests.",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         ""
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "w": "$\\dfrac{24}{40} = 0.6$",
       "r": "Count the gym guests among them.",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "k": "More of the pool circle lies inside the gym circle than outside, so a value above $0.5$ is right."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Books in a store",
     "stem": "A store has these $90$ books.\n\n| ¦ New ¦ Used ¦ Total\n| Fiction ¦ $30$ ¦ $24$ ¦ $54$\n| Other ¦ $15$ ¦ $21$ ¦ $36$\n| Total ¦ $45$ ¦ $45$ ¦ $90$\n\nA book is chosen at random. Give rounded answers to $3$ decimal places.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find $P(\\text{fiction})$.",
       "sol": [
        {
         "p": "No condition is given, so use all $90$ books."
        },
        {
         "w": "$\\dfrac{54}{90} = 0.6$",
         "r": "Divide the row total by the grand total.",
         "m": "A1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "k": "$36$ books are not fiction, and $\\dfrac{36}{90} = 0.4$."
        }
       ],
       "ans": "$0.6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $P(\\text{fiction} \\mid \\text{used})$.",
       "sol": [
        {
         "p": "The book is known to be used, so only the \"Used\" column counts."
        },
        {
         "w": "$\\dfrac{24}{45}$",
         "r": "Use the total of the column.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$= 0.533$ $(0.53333\\ldots)$",
         "r": "Divide and round.",
         "m": "A1"
        },
        {
         "k": "Half of $45$ is $22.5$, so $24$ books are a little more than half."
        }
       ],
       "ans": "$0.533$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $P(\\text{used} \\mid \\text{fiction})$.",
       "sol": [
        {
         "p": "Now the row \"Fiction\" is the new whole."
        },
        {
         "w": "$\\dfrac{24}{54}$",
         "r": "Use the total of the row.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$= 0.444$ $(0.44444\\ldots)$",
         "r": "Divide and round.",
         "m": "A1"
        },
        {
         "k": "The same $24$ books are divided by a larger group than in (b), so the value is smaller."
        }
       ],
       "ans": "$0.444$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t8-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Who won the prize?",
     "stem": "A shop gives $150$ customers a card. The table shows who won something.\n\n| ¦ Won ¦ Did not win ¦ Total\n| Member ¦ $21$ ¦ $49$ ¦ $70$\n| Not a member ¦ $8$ ¦ $72$ ¦ $80$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that a member won.",
       "sol": [
        {
         "p": "\"A member\" is the condition."
        },
        {
         "w": "$\\dfrac{21}{70}$",
         "r": "Use the row for members.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$= 0.3$",
         "r": "Divide the top by the bottom.",
         "m": "A1"
        },
        {
         "k": "$0.7$ of the members did not win, and $\\dfrac{49}{70} = 0.7$."
        }
       ],
       "ans": "$0.3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A customer won. Find the probability that this person is a member, to $3$ significant figures.",
       "sol": [
        {
         "p": "\"Won\" is now the condition. The total of its column is not in the table, so find it first."
        },
        {
         "w": "$21 + 8 = 29$",
         "r": "Add the column.",
         "m": "M1",
         "rules": [
          [
           "Two-way table totals",
           "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
           ""
          ]
         ],
         "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
        },
        {
         "w": "$\\dfrac{21}{29} = 0.724$ $(0.724137\\ldots)$",
         "r": "Divide the members who won by all who won.",
         "m": "A1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "k": "Members are less than half of the customers but about three quarters of those who won."
        }
       ],
       "ans": "$0.724$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Were members more likely to win than other customers? Use probabilities.",
       "sol": [
        {
         "p": "Compare the same event under two conditions."
        },
        {
         "w": "$P(\\text{won} \\mid \\text{not a member}) = \\dfrac{8}{80} = 0.1$",
         "r": "Find the second probability.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "Yes, $0.3$ is $3$ times $0.1$",
         "r": "Compare.",
         "m": "A1"
        },
        {
         "k": "At the rate of the others, only $7$ of the $70$ members would have won."
        }
       ],
       "ans": "Yes: $0.3$ compared with $0.1$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t8-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From two conditions",
     "stem": "For the workers of a company, $P(\\text{car}) = 0.4$, $P(\\text{lives far} \\mid \\text{car}) = 0.7$ and $P(\\text{car} \\mid \\text{lives far}) = 0.8$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $P(\\text{car and lives far})$.",
       "sol": [
        {
         "p": "One condition comes with the probability of its event. Use this pair."
        },
        {
         "w": "$0.4 \\times 0.7$",
         "r": "Take $70\\%$ of the workers with a car.",
         "m": "M1",
         "rules": [
          [
           "General multiplication rule",
           "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
           ""
          ]
         ],
         "y": "Take the share with $A$, then the share of those that also has $B$."
        },
        {
         "w": "$= 0.28$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "Of $100$ workers, $40$ have a car, and $28$ of these live far away."
        }
       ],
       "ans": "$0.28$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $P(\\text{lives far})$.",
       "sol": [
        {
         "p": "Use the other condition with the joint probability from (a)."
        },
        {
         "w": "$0.8 = \\dfrac{0.28}{P(\\text{lives far})}$",
         "r": "Write the rule for the second condition.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$P(\\text{lives far}) = \\dfrac{0.28}{0.8} = 0.35$",
         "r": "Solve for $P(\\text{lives far})$.",
         "m": "A1"
        },
        {
         "k": "$80\\%$ of $35$ workers is $28$ workers."
        }
       ],
       "ans": "$0.35$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the probability that a worker without a car lives far away, to $4$ decimal places.",
       "sol": [
        {
         "p": "Find how many live far without a car, then divide by those without a car."
        },
        {
         "w": "$0.35 - 0.28 = 0.07$",
         "r": "Take away the workers with a car.",
         "m": "M1",
         "rules": [
          [
           "Regions of a Venn diagram",
           "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
           ""
          ]
         ],
         "y": "Each outcome lies in exactly one region."
        },
        {
         "w": "$\\dfrac{0.07}{1 - 0.4}$",
         "r": "The condition is \"no car\".",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$= 0.1167$ $(0.116666\\ldots)$",
         "r": "Divide and round.",
         "m": "A1"
        },
        {
         "k": "Workers without a car live far away much less often than workers with a car, $0.1167$ to $0.7$."
        }
       ],
       "ans": "$0.1167$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 10,
   "title": "Independent events",
   "skills": "8.10",
   "topic": "Conditions",
   "uses": [
    9
   ],
   "goal": "Multiply probabilities of independent events, and test if two events are independent.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t8-p10-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Events $A$ and $B$ are independent. Which statement is true?",
     "opts": [
      {
       "t": "$P(A \\mid B) = P(A)$",
       "fb": "Knowing $B$ does not change the chance of $A$.",
       "ok": true
      },
      {
       "t": "$P(A \\text{ or } B) = P(A) + P(B)$",
       "fb": "This also describes mutually exclusive events.",
       "ok": false,
       "y": "Used the rule for events with no overlap."
      },
      {
       "t": "$P(A \\text{ and } B) = 0$",
       "fb": "This describes mutually exclusive events.",
       "ok": false,
       "y": "Mixed up two different ideas."
      },
      {
       "t": "$P(A) = P(B)$",
       "fb": "Independent events can have different probabilities.",
       "ok": false,
       "y": "Read \"independent\" as \"equal\"."
      }
     ],
     "sol": [
      {
       "p": "\"Independent\" means that one event gives no information about the other. Say this with a condition."
      },
      {
       "w": "The chance of $A$ is the same with and without $B$",
       "r": "Compare the two chances.",
       "rules": [
        [
         "Test for independence",
         "$P(A \\mid B) = P(A)$",
         ""
        ]
       ],
       "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
      },
      {
       "k": "Two coins: the second lands on heads with probability $0.5$, whatever the first one shows."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p10-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "$P(\\text{plays chess}) = 0.2$, $P(\\text{wears glasses}) = 0.35$ and $P(\\text{both}) = 0.07$. How do you test if the events are independent?",
     "opts": [
      {
       "t": "Compare $0.2$ with $0.35$",
       "fb": "The two probabilities need not be equal.",
       "ok": false,
       "y": "Read \"independent\" as \"equal\"."
      },
      {
       "t": "Compare $0.2 + 0.35$ with $0.07$",
       "fb": "Adding is for \"or\".",
       "ok": false,
       "y": "Used the wrong operation."
      },
      {
       "t": "Compare $0.2 \\times 0.35$ with $0.07$",
       "fb": "For independent events they are equal.",
       "ok": true
      },
      {
       "t": "Check if $0.07$ is $0$",
       "fb": "This tests for mutually exclusive events.",
       "ok": false,
       "y": "Used the test for another property."
      }
     ],
     "sol": [
      {
       "p": "Independent events have a special product. See if the given joint probability fits."
      },
      {
       "w": "$0.2 \\times 0.35 = 0.07$",
       "r": "The product is equal to $P(\\text{both})$, so the events are independent.",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         ""
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "k": "$\\dfrac{0.07}{0.35} = 0.2$: chess players are as common among people with glasses as among all."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p10-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a school, $P(\\text{takes the bus}) = 0.4$ and $P(\\text{takes the bus} \\mid \\text{Grade 6}) = 0.7$. What do you conclude?",
     "opts": [
      {
       "t": "\"Takes the bus\" and \"Grade 6\" are not independent.",
       "fb": "The grade changes the probability.",
       "ok": true
      },
      {
       "t": "$70\\%$ of the students on the bus are in Grade 6.",
       "fb": "This turns the condition around.",
       "ok": false,
       "y": "Swapped the event and the condition."
      },
      {
       "t": "$28\\%$ of the students are in Grade 6 and take the bus.",
       "fb": "$P(\\text{Grade 6})$ is needed for this.",
       "ok": false,
       "y": "Multiplied two numbers that do not belong together."
      },
      {
       "t": "They are independent, because both probabilities are less than $1$.",
       "fb": "All probabilities are at most $1$.",
       "ok": false,
       "y": "Used a fact that is always true."
      }
     ],
     "sol": [
      {
       "p": "Compare the probability with and without the condition."
      },
      {
       "w": "$0.7 \\ne 0.4$",
       "r": "Knowing the grade changes the chance.",
       "rules": [
        [
         "Test for independence",
         "$P(A \\mid B) = P(A)$",
         ""
        ]
       ],
       "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
      },
      {
       "k": "If the events were independent, $40\\%$ of the Grade 6 students would take the bus."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two alarms",
     "stem": "Kai sets two alarms. Each one works with probability $0.95$, independently of the other.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that both alarms work.",
       "sol": [
        {
         "p": "\"Both\" means the first and the second. They are independent, so multiply."
        },
        {
         "w": "$0.95 \\times 0.95$",
         "r": "Multiply the two probabilities.",
         "m": "M1",
         "rules": [
          [
           "Multiplication of independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           ""
          ]
         ],
         "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
        },
        {
         "w": "$= 0.9025$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "The value is smaller than $0.95$, because two things must go right."
        }
       ],
       "ans": "$0.9025$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that at least one alarm works.",
       "sol": [
        {
         "p": "The opposite is that both fail."
        },
        {
         "w": "$1 - 0.05 \\times 0.05$",
         "r": "Each alarm fails with probability $0.05$.",
         "m": "M1",
         "rules": [
          [
           "At least one",
           "$P(\\text{at least one}) = 1 - P(\\text{none})$",
           ""
          ]
         ],
         "y": "\"None\" is the only case left out, so it is quicker to find that one case."
        },
        {
         "w": "$= 0.9975$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Both work, or exactly one works: $0.9025 + 2(0.95)(0.05) = 0.9975$."
        }
       ],
       "ans": "$0.9975$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t8-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Is it independent?",
     "stem": "The table shows $200$ people in a gym.\n\n| ¦ Under $40$ ¦ $40$ or older ¦ Total\n| Uses the sauna ¦ $42$ ¦ $28$ ¦ $70$\n| Does not ¦ $78$ ¦ $52$ ¦ $130$\n| Total ¦ $120$ ¦ $80$ ¦ $200$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Test if \"uses the sauna\" and \"under $40$\" are independent.",
       "sol": [
        {
         "p": "Compare the chance of using the sauna for everyone with the chance for people under $40$."
        },
        {
         "w": "$P(\\text{sauna}) = \\dfrac{70}{200} = 0.35$",
         "r": "Use all $200$ people.",
         "m": "A1",
         "rules": [
          [
           "Equally likely outcomes",
           "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
           ""
          ]
         ],
         "y": "Each outcome has the same share of the total $1$, so counting them is enough."
        },
        {
         "w": "$P(\\text{sauna} \\mid \\text{under } 40) = \\dfrac{42}{120} = 0.35$",
         "r": "Use only those under $40$.",
         "m": "A1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "The values are equal, so the events are independent",
         "r": "Compare.",
         "m": "A1",
         "rules": [
          [
           "Test for independence",
           "$P(A \\mid B) = P(A)$",
           ""
          ]
         ],
         "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
        },
        {
         "k": "For people of $40$ or older it is also $\\dfrac{28}{80} = 0.35$."
        }
       ],
       "ans": "Independent, since both values are $0.35$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Check your answer with the multiplication rule.",
       "sol": [
        {
         "p": "Compare the product of the two probabilities with the joint probability from the table."
        },
        {
         "w": "$0.35 \\times \\dfrac{120}{200} = 0.21$",
         "r": "Multiply $P(\\text{sauna})$ by $P(\\text{under } 40)$.",
         "m": "M1",
         "rules": [
          [
           "Multiplication of independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           ""
          ]
         ],
         "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
        },
        {
         "w": "$\\dfrac{42}{200} = 0.21$, the same value",
         "r": "Read the joint probability.",
         "m": "A1"
        },
        {
         "k": "Both ways use the same four numbers, $42$, $70$, $120$ and $200$."
        }
       ],
       "ans": "$0.21 = 0.21$, so they are independent"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "What would a segmented bar graph of these data look like?",
       "sol": [
        {
         "p": "Use the percents for the two age groups."
        },
        {
         "w": "Both bars would be cut at $35\\%$",
         "r": "Equal percents give equal bars.",
         "m": "A1",
         "rules": [
          [
           "Association of categories",
           "the variables are associated when the conditional percents differ from group to group",
           ""
          ]
         ],
         "y": "If knowing the group changes the percents, then the group tells you something about the other variable."
        },
        {
         "f": "[[segbar Sauna No_sauna | Under_40 35 65 | 40_or_older 35 65 | xl Percent]]",
         "c": "The bars show no association."
        },
        {
         "k": "Independent events and \"no association\" describe the same situation."
        }
       ],
       "ans": "Two bars with the same split, $35\\%$ and $65\\%$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t8-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Backup systems",
     "stem": "A computer center has pumps that work independently. Each pump fails on a given day with probability $0.1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "The center needs at least one working pump. It has $2$ pumps. Find the probability that the center has no problem on a given day.",
       "sol": [
        {
         "p": "There is a problem only if both pumps fail."
        },
        {
         "w": "$1 - 0.1^2$",
         "r": "Subtract the chance that both fail.",
         "m": "M1",
         "rules": [
          [
           "At least one",
           "$P(\\text{at least one}) = 1 - P(\\text{none})$",
           ""
          ]
         ],
         "y": "\"None\" is the only case left out, so it is quicker to find that one case."
        },
        {
         "w": "$= 0.99$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "With one pump it would be only $0.9$."
        }
       ],
       "ans": "$0.99$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "How many pumps are needed so that this probability is at least $0.9999$?",
       "sol": [
        {
         "p": "Each new pump multiplies the chance of a problem by $0.1$."
        },
        {
         "w": "$1 - 0.1^n \\ge 0.9999$",
         "r": "Let $n$ be the number of pumps.",
         "m": "M1",
         "rules": [
          [
           "At least one",
           "$P(\\text{at least one}) = 1 - P(\\text{none})$",
           ""
          ]
         ],
         "y": "\"None\" is the only case left out, so it is quicker to find that one case."
        },
        {
         "w": "$0.1^n \\le 0.0001$",
         "r": "Isolate the power.",
         "m": "M1"
        },
        {
         "w": "$n = 4$",
         "r": "$0.1^4 = 0.0001$.",
         "m": "A1"
        },
        {
         "k": "Three pumps give $0.999$, which is not enough."
        }
       ],
       "ans": "$4$ pumps"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "In a storm the power fails, and all pumps stop together. What does this do to the calculation?",
       "sol": [
        {
         "p": "Look for the assumption that the storm breaks."
        },
        {
         "w": "The pumps are then not independent, because one cause stops all of them",
         "r": "Name the assumption.",
         "m": "R1"
        },
        {
         "w": "So the real chance of a problem is greater than $0.0001$",
         "r": "Say what follows.",
         "m": "A1",
         "rules": [
          [
           "Multiplication of independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           ""
          ]
         ],
         "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
        },
        {
         "k": "If a storm comes on $1$ day in $1000$, this alone gives a chance of $0.001$, ten times $0.0001$."
        }
       ],
       "ans": "Independence fails, and the real risk is greater"
      }
     ],
     "marks": 7
    },
    {
     "id": "t8-p10-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says, \"Mutually exclusive events are independent, because they have nothing to do with each other.\" Both events have positive probabilities. Why is this wrong?",
     "opts": [
      {
       "t": "It is correct",
       "fb": "Compare $P(A \\cap B) = 0$ with $P(A)P(B) > 0$.",
       "ok": false,
       "y": "Accepted the claim without testing the product."
      },
      {
       "t": "If one happens, the other cannot, so knowing one changes the other",
       "fb": "$P(A \\mid B) = 0$, which is not $P(A)$.",
       "ok": true
      },
      {
       "t": "Independent events must have equal probabilities",
       "fb": "They do not need to.",
       "ok": false,
       "y": "Added a condition that independence does not have."
      },
      {
       "t": "Mutually exclusive events always happen together",
       "fb": "They never happen together.",
       "ok": false,
       "y": "Claimed the opposite of what mutually exclusive means."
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
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 11,
   "title": "Dependent events and tree diagrams",
   "skills": "8.11",
   "topic": "Conditions",
   "uses": [
    "9 10"
   ],
   "goal": "Use tree diagrams for two-stage problems, with and without replacement.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t8-p11-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In a tree diagram, what kind of probability is written on a second branch?",
     "opts": [
      {
       "t": "A conditional probability, given the first branch",
       "fb": "It says what happens after the first step.",
       "ok": true
      },
      {
       "t": "The probability of the second event without any condition",
       "fb": "It can differ from branch to branch.",
       "ok": false,
       "y": "Used the same value for all branches."
      },
      {
       "t": "The probability of the first event",
       "fb": "This stands on the first branch.",
       "ok": false,
       "y": "Mixed up the two steps."
      },
      {
       "t": "The probability of the whole path",
       "fb": "This stands at the end of the path.",
       "ok": false,
       "y": "Mixed up a branch and a path."
      }
     ],
     "sol": [
      {
       "p": "Follow one path. When you reach the second branch, the first step has already happened."
      },
      {
       "w": "The second branch after $A$ is $P(B \\mid A)$",
       "r": "It already knows that $A$ happened.",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         ""
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "f": "[[tree $A$ 0.7 > $B$ 0.2, not_$B$ 0.8 | not_$A$ 0.3 > $B$ 0.6, not_$B$ 0.4]]",
       "c": "An example. Here $P(B \\mid A) = 0.2$, but $P(B \\mid \\text{not } A) = 0.6$."
      },
      {
       "k": "The branches that start at one point always add to $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p11-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A box has $6$ blue and $4$ red markers. Two markers are taken without putting the first one back. What is the probability that both are blue?",
     "opts": [
      {
       "t": "$\\dfrac{6}{10} \\times \\dfrac{5}{9}$",
       "fb": "One blue marker is gone.",
       "ok": true
      },
      {
       "t": "$\\dfrac{6}{10} \\times \\dfrac{5}{10}$",
       "fb": "Only $9$ markers are left.",
       "ok": false,
       "y": "Changed the top of the fraction but not the bottom."
      },
      {
       "t": "$\\dfrac{6}{10} \\times \\dfrac{6}{10}$",
       "fb": "This is correct if the first marker goes back.",
       "ok": false,
       "y": "Did not change the second fraction."
      },
      {
       "t": "$\\dfrac{6}{10} + \\dfrac{5}{9}$",
       "fb": "This is more than $1$.",
       "ok": false,
       "y": "Added along the path."
      }
     ],
     "sol": [
      {
       "p": "The second marker comes from a box that has changed. Say what is left in it."
      },
      {
       "w": "First blue: $\\dfrac{6}{10}$, then $5$ blue among $9$: $\\dfrac59$",
       "r": "Find both probabilities."
      },
      {
       "w": "$\\dfrac{6}{10} \\times \\dfrac59 = \\dfrac13$",
       "r": "Multiply along the path.",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         ""
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "k": "By counting pairs: $\\dfrac{6 \\times 5}{10 \\times 9} = \\dfrac{30}{90}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p11-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$70\\%$ of the flights of an airline leave in the morning. Of these, $10\\%$ are late. Of the other flights, $25\\%$ are late. You want the probability that a flight is late. What do you do?",
     "opts": [
      {
       "t": "Add $10\\%$ and $25\\%$",
       "fb": "These are percents of different groups.",
       "ok": false,
       "y": "Added conditional probabilities."
      },
      {
       "t": "Find both paths that end in \"late\" and add them",
       "fb": "A late flight belongs to one of two groups.",
       "ok": true
      },
      {
       "t": "Find the mean of $10\\%$ and $25\\%$",
       "fb": "The groups do not have the same size.",
       "ok": false,
       "y": "Gave both groups the same weight."
      },
      {
       "t": "Multiply $10\\%$ by $25\\%$",
       "fb": "One flight cannot be in both groups.",
       "ok": false,
       "y": "Multiplied across two paths."
      }
     ],
     "sol": [
      {
       "p": "Split the late flights by the time they leave."
      },
      {
       "f": "[[tree Morning 0.7 > Late 0.1, On_time 0.9 | Later 0.3 > Late 0.25, On_time 0.75 | ends 0.07 0.63 0.075 0.225]]",
       "c": "Draw the tree and multiply along each path."
      },
      {
       "w": "$0.07 + 0.075 = 0.145$",
       "r": "Add the two paths to \"late\".",
       "rules": [
        [
         "Paths of a tree diagram",
         "multiply along a path, add the paths that count",
         ""
        ]
       ],
       "y": "Along a path all steps happen, and different paths cannot happen together."
      },
      {
       "k": "The result lies between $10\\%$ and $25\\%$, nearer to $10\\%$, because more flights leave in the morning."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p11-m4",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "[[tree Bus 0.6 > Late 0.2, On_time 0.8 | Walk 0.4 > Late 0.05, On_time 0.95]]\n\nThe tree shows how Ana goes to school. She is late today. What is the probability that she took the bus, to $3$ significant figures?",
     "opts": [
      {
       "t": "$0.857$",
       "fb": "$0.12$ of $0.14$.",
       "ok": true
      },
      {
       "t": "$0.200$",
       "fb": "This is the probability of being late if she takes the bus.",
       "ok": false,
       "y": "Turned the condition around."
      },
      {
       "t": "$0.800$",
       "fb": "The two groups do not have the same size.",
       "ok": false,
       "y": "Compared $0.2$ with $0.25$ and left out how often she takes the bus."
      },
      {
       "t": "$0.120$",
       "fb": "This is the probability of the bus and being late.",
       "ok": false,
       "y": "Did not divide by $P(\\text{late})$."
      }
     ],
     "sol": [
      {
       "p": "\"She is late\" is the condition. Find both ways to be late, then the share of the bus."
      },
      {
       "w": "$0.6 \\times 0.2 = 0.12$ and $0.4 \\times 0.05 = 0.02$",
       "r": "Multiply along the two paths to \"late\".",
       "rules": [
        [
         "Paths of a tree diagram",
         "multiply along a path, add the paths that count",
         ""
        ]
       ],
       "y": "Along a path all steps happen, and different paths cannot happen together."
      },
      {
       "w": "$\\dfrac{0.12}{0.12 + 0.02} = 0.857$ $(0.857142\\ldots)$",
       "r": "Divide by the total for \"late\".",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "k": "Of $100$ days she is late on $14$, and $12$ of these are bus days."
      }
     ],
     "marks": 1
    },
    {
     "id": "t8-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Practice and a concert",
     "stem": "The probability that Mei practices today is $0.8$. If she practices, she plays a piece without a mistake with probability $0.6$. If not, this probability is $0.3$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Draw a tree diagram.",
       "sol": [
        {
         "p": "First step: does she practice? Second step: does she play without a mistake?"
        },
        {
         "w": "No practice: $1 - 0.8 = 0.2$. Mistake: $0.4$ and $0.7$",
         "r": "Each pair of branches adds to $1$.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           ""
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "[[tree Practice 0.8 > No_mistake 0.6, Mistake 0.4 | No_practice 0.2 > No_mistake 0.3, Mistake 0.7]]",
         "r": "Write the probabilities on the branches.",
         "m": "A1"
        },
        {
         "k": "The three pairs are $0.8 + 0.2$, $0.6 + 0.4$ and $0.3 + 0.7$."
        }
       ],
       "ans": "A tree with $0.8, 0.2$, then $0.6, 0.4$ and $0.3, 0.7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that she plays without a mistake.",
       "sol": [
        {
         "p": "Two paths end in \"no mistake\"."
        },
        {
         "w": "$0.8 \\times 0.6 + 0.2 \\times 0.3$",
         "r": "Multiply along each path.",
         "m": "M1",
         "rules": [
          [
           "Paths of a tree diagram",
           "multiply along a path, add the paths that count",
           ""
          ]
         ],
         "y": "Along a path all steps happen, and different paths cannot happen together."
        },
        {
         "w": "$= 0.48 + 0.06 = 0.54$",
         "r": "Add the paths.",
         "m": "A1"
        },
        {
         "k": "The two paths with a mistake have $0.32 + 0.14 = 0.46$, the rest."
        }
       ],
       "ans": "$0.54$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t8-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two winners",
     "stem": "A club has $9$ girls and $6$ boys. Two different members are chosen at random for a trip.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that both are girls. Give the answer to $4$ decimal places.",
       "sol": [
        {
         "p": "After one girl is chosen, $8$ girls are left among $14$ members."
        },
        {
         "w": "$\\dfrac{9}{15} \\times \\dfrac{8}{14}$",
         "r": "Change both numbers in the second fraction.",
         "m": "M1",
         "rules": [
          [
           "General multiplication rule",
           "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
           ""
          ]
         ],
         "y": "Take the share with $A$, then the share of those that also has $B$."
        },
        {
         "w": "$= 0.3429$ $(0.342857\\ldots)$",
         "r": "Multiply and round.",
         "m": "A1"
        },
        {
         "k": "If the first girl could be chosen again, it would be $0.6^2 = 0.36$, a little more."
        }
       ],
       "ans": "$0.3429$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability that one girl and one boy are chosen, to $4$ decimal places.",
       "sol": [
        {
         "p": "The girl can be first or second, so two paths count."
        },
        {
         "w": "$\\dfrac{9}{15} \\times \\dfrac{6}{14}$ and $\\dfrac{6}{15} \\times \\dfrac{9}{14}$",
         "r": "Write both paths.",
         "m": "M1",
         "rules": [
          [
           "Paths of a tree diagram",
           "multiply along a path, add the paths that count",
           ""
          ]
         ],
         "y": "Along a path all steps happen, and different paths cannot happen together."
        },
        {
         "w": "$\\dfrac{54}{210} + \\dfrac{54}{210}$",
         "r": "Both paths have the same value.",
         "m": "M1"
        },
        {
         "w": "$= 0.5143$ $(0.514285\\ldots)$",
         "r": "Add and round.",
         "m": "A1"
        },
        {
         "k": "Two boys: $\\dfrac{6}{15} \\times \\dfrac{5}{14} = 0.1429$, and $0.3429 + 0.5143 + 0.1429 \\approx 1$."
        }
       ],
       "ans": "$0.5143$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t8-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Spam filter",
     "stem": "Of the emails that a company gets, $35\\%$ are spam. The word \"prize\" is in $24\\%$ of the spam emails and in $2\\%$ of the others.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that an email has the word \"prize\".",
       "sol": [
        {
         "p": "The word can come from spam or from other emails."
        },
        {
         "w": "$0.35 \\times 0.24 + 0.65 \\times 0.02$",
         "r": "Add the two paths.",
         "m": "M1",
         "rules": [
          [
           "Paths of a tree diagram",
           "multiply along a path, add the paths that count",
           ""
          ]
         ],
         "y": "Along a path all steps happen, and different paths cannot happen together."
        },
        {
         "w": "$= 0.084 + 0.013 = 0.097$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "f": "[[tree Spam 0.35 > Prize 0.24, No_prize 0.76 | Other 0.65 > Prize 0.02, No_prize 0.98 | ends 0.084 0.266 0.013 0.637]]",
         "c": "The first and the third path end in \"prize\"."
        },
        {
         "k": "Of $1000$ emails, $84$ spam and $13$ other emails have the word."
        }
       ],
       "ans": "$0.097$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "An email has the word \"prize\". Find the probability that it is spam, to $3$ significant figures.",
       "sol": [
        {
         "p": "The word is known, so part (a) is the denominator."
        },
        {
         "w": "$\\dfrac{0.084}{0.097}$",
         "r": "Divide the spam path by the total.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           ""
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "$= 0.866$ $(0.865979\\ldots)$",
         "r": "Divide and round.",
         "m": "A1"
        },
        {
         "k": "Without the word, the chance of spam was $0.35$. The word is strong evidence."
        }
       ],
       "ans": "$0.866$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The company deletes every email with the word \"prize\". What is lost, and how often?",
       "sol": [
        {
         "p": "Look at the path for emails that are not spam."
        },
        {
         "w": "Emails that are not spam: $0.013$ of all emails",
         "r": "Read the path \"other, prize\".",
         "m": "A1"
        },
        {
         "w": "This is about $13$ real emails in every $1000$, so deleting them all is risky",
         "r": "Say what it means.",
         "m": "R1",
         "rules": [
          [
           "Long-run proportion",
           "a probability is the proportion of times an event happens over many, many trials",
           ""
          ]
         ],
         "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
        },
        {
         "k": "$1 - 0.866 = 0.134$ of the deleted emails are real ones."
        }
       ],
       "ans": "About $1.3\\%$ of all emails are real ones that get deleted"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 12,
   "title": "The binomial distribution",
   "skills": "8.12",
   "topic": "Distributions",
   "uses": [
    10
   ],
   "goal": "Decide when a binomial distribution fits, and find its probabilities and expected value with a calculator.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t8-p12-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which situation can be modeled by a binomial distribution?",
     "opts": [
      {
       "t": "The height of $15$ students",
       "fb": "Height is measured. It is not a count of successes.",
       "ok": false,
       "y": "A measurement is recorded, not a yes or no result."
      },
      {
       "t": "The number of red cards in $5$ cards drawn without replacement",
       "fb": "The probability changes after each draw.",
       "ok": false,
       "y": "Taking cards out changes what is left for the next draw."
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
     "id": "t8-p12-m2",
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
      },
      {
       "t": "Find $1 - P(\\text{all } 10 \\text{ grow})$",
       "fb": "\"At least one does not grow\" is the complement of \"all grow\".",
       "ok": true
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
     "id": "t8-p12-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is equal to $P(3 \\le X \\le 6)$ for a binomial variable $X$?",
     "opts": [
      {
       "t": "$P(X \\le 5) - P(X \\le 2)$",
       "fb": "This leaves out $X = 6$.",
       "ok": false,
       "y": "Stopped at five and so lost the top value."
      },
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
     "id": "t8-p12-m4",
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
       "t": "The company is certainly lying",
       "fb": "A very unlikely result is not impossible.",
       "ok": false,
       "y": "Treated a tiny probability as an impossibility."
      },
      {
       "t": "The real rate is $0.01\\%$",
       "fb": "This is the chance of the result, not the fault rate.",
       "ok": false,
       "y": "Read the probability of a sample result as a fault rate."
      },
      {
       "t": "The model shows that $9$ faulty bulbs is normal",
       "fb": "The expected number is $2$.",
       "ok": false,
       "y": "Ignored that the sample holds far more faults than expected."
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
     "id": "t8-p12-f1",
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
     "id": "t8-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Left-handed players",
     "stem": "In a sport, $35\\%$ of the players are left-handed. $12$ players are chosen at random. Let $X$ be the number of left-handed players. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $P(X \\le 3)$.",
       "sol": [
        {
         "p": "Start at $0$ and stop at $3$."
        },
        {
         "w": "$P(0 \\le X \\le 3)$",
         "r": "Write the limits. There are $12$ trials with probability $0.35$.",
         "m": "M1",
         "rules": [
          [
           "Binomial on the calculator",
           "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
           "Lower $0$, Upper $3$"
          ]
         ],
         "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
        },
        {
         "w": "$= 0.347$ $(0.346652\\ldots)$",
         "r": "Use Bcd.",
         "m": "A1"
        },
        {
         "k": "The mean is $4.2$, so three or fewer has a chance below a half."
        }
       ],
       "ans": "$0.347$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that more than $5$ of the players are left-handed.",
       "sol": [
        {
         "p": "\"More than $5$\" starts at $6$, so everything up to $5$ is taken away."
        },
        {
         "w": "$P(X > 5) = 1 - P(X \\le 5)$",
         "r": "Use the opposite event.",
         "m": "M1",
         "rules": [
          [
           "Complement rule",
           "$P(\\text{not } A) = 1 - P(A)$",
           "the event is $X > 5$"
          ]
         ],
         "y": "$A$ either happens or it does not, so the two chances add to $1$."
        },
        {
         "w": "$= 0.213$ $(0.212735\\ldots)$",
         "r": "Use Bcd with Lower $0$, Upper $5$, then subtract from $1$.",
         "m": "A1",
         "rules": [
          [
           "Binomial on the calculator",
           "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
           "Lower $0$, Upper $5$"
          ]
         ],
         "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
        },
        {
         "k": "Bcd with Lower $6$ and Upper $12$ gives $0.213$ directly."
        }
       ],
       "ans": "$0.213$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that $X$ is within one standard deviation of its mean.",
       "sol": [
        {
         "p": "Work out the interval first, then find the whole numbers inside it."
        },
        {
         "w": "$4.2 \\pm 1.65$, from $2.55$ to $5.85$",
         "r": "Use $\\mu = 12(0.35) = 4.2$ and $\\sigma = \\sqrt{12(0.35)(0.65)} = 1.65$.",
         "m": "M1",
         "rules": [
          [
           "Mean and SD of a binomial variable",
           "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
           "$n = 12$, $p = 0.35$"
          ]
         ],
         "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
        },
        {
         "w": "$P(3 \\le X \\le 5) = 0.636$ $(0.635978\\ldots)$",
         "r": "Use Bcd with the whole numbers $3$, $4$ and $5$.",
         "m": "A1",
         "rules": [
          [
           "Binomial on the calculator",
           "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
           "Lower $3$, Upper $5$"
          ]
         ],
         "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
        },
        {
         "k": "This is close to the $68\\%$ of a normal distribution."
        }
       ],
       "ans": "$0.636$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t8-p12-f3",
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
   "mai": false
  },
  {
   "n": 13,
   "title": "The normal distribution",
   "skills": "8.13",
   "topic": "Distributions",
   "uses": [],
   "goal": "Find probabilities, percentages and boundary values for data that follow a normal distribution.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t8-p13-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$X$ is normally distributed with mean $50$. What is $P(X > 50)$?",
     "opts": [
      {
       "t": "$1$",
       "fb": "This is the total area under the curve.",
       "ok": false,
       "y": "Counted the whole curve instead of the part to the right."
      },
      {
       "t": "$0$",
       "fb": "This is $P(X = 50)$.",
       "ok": false,
       "y": "Gave the chance of exactly one value."
      },
      {
       "t": "It depends on the standard deviation",
       "fb": "The mean splits the area in half for any standard deviation.",
       "ok": false,
       "y": "Spread matters for other boundaries, but not for one at the center."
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
     "id": "t8-p13-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For a normal distribution, about $68\\%$ of the values are within $1$ standard deviation of the mean. The mean is $170$ cm and the standard deviation is $8$ cm. About what percentage are taller than $178$ cm?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$34\\%$",
       "fb": "This is the part between $170$ and $178$.",
       "ok": false,
       "y": "Gave the area from the mean up to the boundary."
      },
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
     "id": "t8-p13-f1",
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
     "id": "t8-p13-f2",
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
     "id": "t8-p13-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$X$ is normal, and you want the value $k$ with $P(X > k) = 0.1$. Your calculator uses the area on the **left**. Which area do you enter?",
     "hint": "sketch",
     "opts": [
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
      },
      {
       "t": "$0.9$",
       "fb": "If $0.1$ is on the right, then $0.9$ is on the left.",
       "ok": true
      },
      {
       "t": "$0.1$",
       "fb": "This gives the value with $0.1$ below it.",
       "ok": false,
       "y": "Entered the tail that lies above the wanted value."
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
     "id": "t8-p13-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "When do you use the inverse normal command instead of the normal cumulative command?",
     "opts": [
      {
       "t": "When the probability is less than $0.5$",
       "fb": "Both commands work for any probability.",
       "ok": false,
       "y": "Chose by the size of the probability, which has no bearing on the command."
      },
      {
       "t": "When the mean is $0$",
       "fb": "Both commands work for any mean.",
       "ok": false,
       "y": "Chose by the value of the mean, which has no bearing on the command."
      },
      {
       "t": "When you know the value and want the probability",
       "fb": "This is the cumulative command.",
       "ok": false,
       "y": "Swapped which quantity is given and which is wanted."
      },
      {
       "t": "When you know the probability and want the value",
       "fb": "It goes from an area to a boundary.",
       "ok": true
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
     "id": "t8-p13-f3",
     "type": "frq",
     "level": "Advanced",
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
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "t8-a-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$A = \\{1, 4, 9, 16\\}$ and $B$ is the set of even numbers from $2$ to $10$. What is $A \\cap B$?",
   "opts": [
    {
     "t": "$\\{4\\}$",
     "fb": "$4$ is the only number in both sets.",
     "ok": true
    },
    {
     "t": "$\\{4, 16\\}$",
     "fb": "$16$ is even, but $B$ stops at $10$.",
     "ok": false,
     "y": "Forgot the limit on $B$."
    },
    {
     "t": "$\\{1, 2, 4, 6, 8, 9, 10, 16\\}$",
     "fb": "This is $A \\cup B$.",
     "ok": false,
     "y": "Found the union."
    },
    {
     "t": "$4$",
     "fb": "An intersection is a set, so it needs braces.",
     "ok": false,
     "y": "Wrote a member in place of a set."
    }
   ],
   "sol": [
    {
     "p": "List $B$ first, then compare the two lists."
    },
    {
     "w": "$B = \\{2, 4, 6, 8, 10\\}$",
     "r": "Use both conditions: even, and from $2$ to $10$."
    },
    {
     "w": "$A \\cap B = \\{4\\}$",
     "r": "Only $4$ is in both lists.",
     "rules": [
      [
       "Union and intersection",
       "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
       "$A \\cap B$"
      ]
     ],
     "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
    },
    {
     "k": "$16$ is in $A$ but not in $B$, and $2$ is in $B$ but not in $A$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "t8-a-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which number is in $\\mathbb{Q}$ but not in $\\mathbb{Z}$?",
   "opts": [
    {
     "t": "$-6$",
     "fb": "This is an integer.",
     "ok": false,
     "y": "Forgot that integers can be negative."
    },
    {
     "t": "$-2.5$",
     "fb": "It equals $-\\dfrac52$, and it is not a whole number.",
     "ok": true
    },
    {
     "t": "$\\dfrac{12}{4}$",
     "fb": "This equals $3$, an integer.",
     "ok": false,
     "y": "Looked at the form and did not simplify."
    },
    {
     "t": "$\\sqrt{11}$",
     "fb": "This is irrational.",
     "ok": false,
     "y": "Took a root for a fraction."
    }
   ],
   "sol": [
    {
     "p": "Look for a number that can be written as a fraction, but does not simplify to an integer."
    },
    {
     "w": "$-2.5 = \\dfrac{-5}{2}$",
     "r": "It is a fraction of integers in lowest terms.",
     "rules": [
      [
       "Number set symbols",
       "$\\mathbb{N} = \\{0, 1, 2, \\ldots\\}$, $\\mathbb{Z}$ integers, $\\mathbb{Z}^+$ positive integers, $\\mathbb{Q}$ rational, $\\mathbb{Q}'$ irrational, $\\mathbb{R}$ real",
       "$\\mathbb{Q}$ and $\\mathbb{Z}$"
      ]
     ],
     "y": "Each set was made by adding new numbers to the last one, and the letters are short names for them."
    },
    {
     "k": "$-2.5$ lies between $-3$ and $-2$ on the number line, so it is not an integer."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "t8-a-s-m3",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which interval is $\\{x \\in \\mathbb{R} \\mid x \\leq 4\\}$?",
   "opts": [
    {
     "t": "$(-\\infty, 4)$",
     "fb": "The sign $\\leq$ includes $4$.",
     "ok": false,
     "y": "Left out the end."
    },
    {
     "t": "$(-\\infty, 4]$",
     "fb": "Everything to the left of $4$, with $4$ included.",
     "ok": true
    },
    {
     "t": "$[-\\infty, 4]$",
     "fb": "Infinity is not a number that can be included.",
     "ok": false,
     "y": "Used a square bracket at infinity."
    },
    {
     "t": "$[4, \\infty)$",
     "fb": "This is $x \\geq 4$.",
     "ok": false,
     "y": "Reversed the direction."
    }
   ],
   "sol": [
    {
     "p": "Find the direction first, then the bracket at $4$."
    },
    {
     "w": "to the left of $4$, with $4$: $(-\\infty, 4]$",
     "r": "$\\leq$ gives a square bracket.",
     "rules": [
      [
       "Interval notation",
       "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
       "ends $-\\infty$ and $4$"
      ]
     ],
     "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
    },
    {
     "f": "[[nl -3 7 | (-oo,4]]]",
     "c": ""
    },
    {
     "k": "$0$ makes the condition true and lies in the interval."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t8-a-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which set is shaded?\n\n[[venn A B | shade 01]]",
   "opts": [
    {
     "t": "$B$",
     "fb": "The overlap belongs to $B$ and is not shaded.",
     "ok": false,
     "y": "Took part of the circle for all of it."
    },
    {
     "t": "$A \\cap B'$",
     "fb": "This is the part in $A$ only.",
     "ok": false,
     "y": "Swapped the sets."
    },
    {
     "t": "$A' \\cap B$",
     "fb": "In $B$ and not in $A$.",
     "ok": true
    },
    {
     "t": "$A'$",
     "fb": "The outside is in $A'$ and is not shaded.",
     "ok": false,
     "y": "Used only one of the two conditions."
    }
   ],
   "sol": [
    {
     "p": "Describe a point in the region with respect to both circles."
    },
    {
     "w": "not in $A$, but in $B$: $A' \\cap B$",
     "r": "Join the two facts with \"and\".",
     "rules": [
      [
       "Union and intersection",
       "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
       "$A' \\cap B$"
      ]
     ],
     "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
    },
    {
     "k": "The point is inside the right circle and outside the left circle."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "t8-a-s-m5",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The diagram shows how many of a group of friends like three kinds of film. How many like **exactly one** kind?\n\n[[venn Action Comedy Horror | 8 | 6 | 3 | 4 | 2 | 1 | 5 | 1]]",
   "opts": [
    {
     "t": "$17$",
     "fb": "$8 + 6 + 3$, the three \"only\" regions.",
     "ok": true
    },
    {
     "t": "$30$",
     "fb": "This is everyone in the group.",
     "ok": false,
     "y": "Added every number in the diagram."
    },
    {
     "t": "$7$",
     "fb": "These friends like exactly two kinds.",
     "ok": false,
     "y": "Added the overlaps of two."
    },
    {
     "t": "$29$",
     "fb": "These friends like at least one kind.",
     "ok": false,
     "y": "Added every region inside the circles."
    }
   ],
   "sol": [
    {
     "p": "Find the regions that lie in one circle only."
    },
    {
     "w": "$8 + 6 + 3 = 17$",
     "r": "Add the three outer regions.",
     "rules": [
      [
       "Regions of a Venn diagram",
       "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
       "exactly one set"
      ]
     ],
     "y": "Each outcome lies in exactly one region."
    },
    {
     "k": "The other friends are $4 + 2 + 1 + 5 + 1 = 13$, and $17 + 13 = 30$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A weather app says that the probability of rain tomorrow is $0.8$. It does not rain. What follows?",
   "opts": [
    {
     "t": "The app was wrong.",
     "fb": "The app did not say that it would rain for sure.",
     "ok": false,
     "y": "Read $0.8$ as \"yes\"."
    },
    {
     "t": "It will rain on the day after.",
     "fb": "Days do not make up for each other.",
     "ok": false,
     "y": "Expected the results to balance soon."
    },
    {
     "t": "The probability of rain was really $0$.",
     "fb": "The result of one trial is not the probability.",
     "ok": false,
     "y": "Turned one result into a probability."
    },
    {
     "t": "Nothing certain, since no rain has a probability of $0.2$.",
     "fb": "One day cannot show if the app is right.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Think of many days for which the app says $0.8$."
    },
    {
     "w": "On about $20\\%$ of such days there is no rain",
     "r": "Use the long run.",
     "rules": [
      [
       "Long-run proportion",
       "a probability is the proportion of times an event happens over many, many trials",
       ""
      ]
     ],
     "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
    },
    {
     "k": "To test the app, collect many days with \"$0.8$\" and see if it rains on about $80\\%$ of them."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-m7",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A bag has $5$ red, $8$ yellow and $7$ green sweets. One is taken at random. What is the probability that it is red or green?",
   "opts": [
    {
     "t": "$0.6$",
     "fb": "$12$ of the $20$ sweets.",
     "ok": true
    },
    {
     "t": "$0.4$",
     "fb": "This is the probability of yellow.",
     "ok": false,
     "y": "Found the opposite event."
    },
    {
     "t": "$0.67$",
     "fb": "Outcomes of different colors do not have the same probability.",
     "ok": false,
     "y": "Used two of three colors."
    },
    {
     "t": "$0.0875$",
     "fb": "One sweet cannot be red and green.",
     "ok": false,
     "y": "Multiplied the two probabilities."
    }
   ],
   "sol": [
    {
     "p": "A sweet has one color only, so add the two groups."
    },
    {
     "w": "$\\dfrac{5}{20} + \\dfrac{7}{20} = \\dfrac{12}{20} = 0.6$",
     "r": "Add the probabilities for red and green.",
     "rules": [
      [
       "Addition of exclusive events",
       "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
       ""
      ]
     ],
     "y": "With no overlap, no outcome is counted twice."
    },
    {
     "k": "Yellow has $\\dfrac{8}{20} = 0.4$, and $1 - 0.4 = 0.6$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "In a survey, $46\\%$ of the people like tea, $39\\%$ like juice and $28\\%$ like neither. What do you find first to get the percent who like both?",
   "opts": [
    {
     "t": "The percent who like at least one: $100\\% - 28\\%$",
     "fb": "Then the addition rule has one unknown.",
     "ok": true
    },
    {
     "t": "The sum $46\\% + 39\\% + 28\\%$",
     "fb": "The overlap makes this more than $100\\%$.",
     "ok": false,
     "y": "Added groups that overlap."
    },
    {
     "t": "The product $46\\% \\times 39\\%$",
     "fb": "This works only for independent events.",
     "ok": false,
     "y": "Assumed independence."
    },
    {
     "t": "The difference $46\\% - 39\\%$",
     "fb": "This tells nothing about the overlap.",
     "ok": false,
     "y": "Subtracted the two groups."
    }
   ],
   "sol": [
    {
     "p": "\"Neither\" is the region outside both circles. Go from there to the inside."
    },
    {
     "w": "$P(\\text{tea or juice}) = 1 - 0.28 = 0.72$",
     "r": "Use the opposite of \"neither\".",
     "rules": [
      [
       "Complement rule",
       "$P(\\text{not } A) = 1 - P(A)$",
       ""
      ]
     ],
     "y": "$A$ either happens or it does not, so the two chances add to $1$."
    },
    {
     "w": "$0.46 + 0.39 - 0.72 = 0.13$",
     "r": "Find the overlap.",
     "rules": [
      [
       "General addition rule",
       "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
       ""
      ]
     ],
     "y": "The sum counts the overlap twice, so take it away once."
    },
    {
     "k": "The regions are $0.33$, $0.13$, $0.26$ and $0.28$. Together they make $1$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-m9",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Of $60$ students, $24$ take art. Of these, $15$ also take drama. In total, $20$ students take drama. What is $P(\\text{art} \\mid \\text{drama})$?",
   "opts": [
    {
     "t": "$0.25$",
     "fb": "This is the probability of both.",
     "ok": false,
     "y": "Divided by all $60$ students."
    },
    {
     "t": "$0.625$",
     "fb": "This is $P(\\text{drama} \\mid \\text{art})$.",
     "ok": false,
     "y": "Divided by the $24$ art students."
    },
    {
     "t": "$0.4$",
     "fb": "This is $P(\\text{art})$.",
     "ok": false,
     "y": "Ignored the condition."
    },
    {
     "t": "$0.75$",
     "fb": "$15$ of the $20$ drama students.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "\"Drama\" comes after the bar, so the $20$ drama students are the new whole."
    },
    {
     "w": "$\\dfrac{15}{20} = 0.75$",
     "r": "Divide those who take both by the drama students.",
     "rules": [
      [
       "Conditional probability rule",
       "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
       ""
      ]
     ],
     "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
    },
    {
     "k": "$5$ drama students do not take art, one quarter of them."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-m10",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$P(A) = 0.5$, $P(B) = 0.3$ and $P(A \\text{ and } B) = 0.12$. What is true?",
   "opts": [
    {
     "t": "$A$ and $B$ are not independent and not mutually exclusive.",
     "fb": "$0.12$ is neither $0.15$ nor $0$.",
     "ok": true
    },
    {
     "t": "$A$ and $B$ are independent.",
     "fb": "The product is $0.15$.",
     "ok": false,
     "y": "Did not compare with the product."
    },
    {
     "t": "$A$ and $B$ are independent and mutually exclusive.",
     "fb": "Events with positive probabilities cannot be both.",
     "ok": false,
     "y": "Mixed up the two ideas."
    },
    {
     "t": "$A$ and $B$ are mutually exclusive.",
     "fb": "Then the joint probability would be $0$.",
     "ok": false,
     "y": "Took a small overlap for no overlap."
    }
   ],
   "sol": [
    {
     "p": "Test the two properties one after the other with the joint probability."
    },
    {
     "w": "$0.5 \\times 0.3 = 0.15 \\ne 0.12$",
     "r": "Not independent.",
     "rules": [
      [
       "Multiplication of independent events",
       "$P(A \\text{ and } B) = P(A) \\times P(B)$",
       ""
      ]
     ],
     "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
    },
    {
     "w": "$0.12 \\ne 0$",
     "r": "Not mutually exclusive.",
     "rules": [
      [
       "Addition of exclusive events",
       "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
       ""
      ]
     ],
     "y": "With no overlap, no outcome is counted twice."
    },
    {
     "k": "$P(A \\mid B) = \\dfrac{0.12}{0.3} = 0.4$, which is not $P(A) = 0.5$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-m11",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A drawer has $7$ black and $5$ white socks. Two socks are taken at random without putting the first one back. What is the probability that they have different colors, to $4$ decimal places?",
   "opts": [
    {
     "t": "$0.4861$",
     "fb": "The first sock does not go back.",
     "ok": false,
     "y": "Used $12$ socks for both steps."
    },
    {
     "t": "$0.5303$",
     "fb": "Both orders count, and the first sock is gone.",
     "ok": true
    },
    {
     "t": "$0.2652$",
     "fb": "The white sock can also come first.",
     "ok": false,
     "y": "Used only one of the two paths."
    },
    {
     "t": "$0.4697$",
     "fb": "These socks have the same color.",
     "ok": false,
     "y": "Found the opposite event."
    }
   ],
   "sol": [
    {
     "p": "Two paths give different colors: black then white, and white then black."
    },
    {
     "w": "$\\dfrac{7}{12} \\times \\dfrac{5}{11} + \\dfrac{5}{12} \\times \\dfrac{7}{11}$",
     "r": "Multiply along each path and add.",
     "rules": [
      [
       "Paths of a tree diagram",
       "multiply along a path, add the paths that count",
       ""
      ]
     ],
     "y": "Along a path all steps happen, and different paths cannot happen together."
    },
    {
     "w": "$= \\dfrac{70}{132} = 0.5303$ $(0.530303\\ldots)$",
     "r": "Work it out."
    },
    {
     "k": "With groups: ${}_{12}C_{2} = 66$ pairs, and $7 \\times 5 = 35$ of them have two colors. $\\dfrac{35}{66}$ is the same."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-m12",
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
     "t": "$1 - P(X \\le 3)$",
     "fb": "\"More than $3$\" is $4, 5, \\ldots, 12$.",
     "ok": true
    },
    {
     "t": "$1 - P(X \\le 4)$",
     "fb": "This leaves out $X = 4$.",
     "ok": false,
     "y": "Removed four as well, although four is more than three."
    },
    {
     "t": "$1 - P(X \\le 2)$",
     "fb": "This is \"$3$ or more\".",
     "ok": false,
     "y": "Kept the value three, which is not more than three."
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
    12
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-m13",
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
    },
    {
     "t": "$0.3$",
     "fb": "$74$ and $86$ are the same distance from the mean, so $0.2$ is above $86$, and $0.5 - 0.2 = 0.3$.",
     "ok": true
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
    13
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Two kinds of multiples",
   "stem": "$U = \\{x \\in \\mathbb{Z} \\mid 10 \\leq x \\leq 24\\}$. $A$ is the set of multiples of $4$ in $U$ and $B$ is the set of multiples of $3$ in $U$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "List $A$ and $B$.",
     "sol": [
      {
       "p": "Find the first multiple that is at least $10$, then count on."
      },
      {
       "w": "$A = \\{12, 16, 20, 24\\}$",
       "r": "Count in fours.",
       "m": "A1",
       "rules": [
        [
         "Set-builder notation",
         "$\\{x \\in S \\mid \\text{condition}\\}$: the members of $S$ that make the condition true",
         "condition $10 \\leq x \\leq 24$"
        ]
       ],
       "y": "The first part says which numbers are allowed, and the part after the line chooses from them."
      },
      {
       "w": "$B = \\{12, 15, 18, 21, 24\\}$",
       "r": "Count in threes.",
       "m": "A1"
      },
      {
       "k": "$24$ is in both lists, since $24 = 4 \\times 6 = 3 \\times 8$."
      }
     ],
     "ans": "$A = \\{12, 16, 20, 24\\}$, $B = \\{12, 15, 18, 21, 24\\}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "List $A \\cap B$ and find $n(A \\cup B)$.",
     "sol": [
      {
       "p": "Compare the lists, then use the sizes."
      },
      {
       "w": "$A \\cap B = \\{12, 24\\}$",
       "r": "These are multiples of both.",
       "m": "A1",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "$A \\cap B$"
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "w": "$n(A \\cup B) = 4 + 5 - 2 = 7$",
       "r": "Take the overlap away once.",
       "m": "A1",
       "rules": [
        [
         "Size of a union",
         "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
         "$n(A) = 4$, $n(B) = 5$, $n(A \\cap B) = 2$"
        ]
       ],
       "y": "Adding the two sizes counts the overlap twice, so take it away once."
      },
      {
       "k": "The numbers in both sets are the multiples of $12$."
      }
     ],
     "ans": "$\\{12, 24\\}$; $7$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find $n(A')$.",
     "sol": [
      {
       "p": "Count $U$ first. Both ends are included."
      },
      {
       "w": "$n(U) = 24 - 10 + 1 = 15$",
       "r": "Add $1$ because both ends count.",
       "m": "M1"
      },
      {
       "w": "$15 - 4 = 11$",
       "r": "Take away the members of $A$.",
       "m": "A1",
       "rules": [
        [
         "Complement of a set",
         "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
         "$n(U) = 15$, $n(A) = 4$"
        ]
       ],
       "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
      },
      {
       "k": "About a quarter of the numbers are multiples of $4$, so about three quarters should be left."
      }
     ],
     "ans": "$11$"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "t8-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Smallest set, and reasons",
   "stem": "In this question $\\mathbb{N}$ includes $0$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "For each of $\\sqrt{36}$, $-1.2$ and $\\sqrt3$, write the smallest of $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{Q}$, $\\mathbb{R}$ that contains it.",
     "sol": [
      {
       "p": "Simplify, then try the sets from the smallest to the largest."
      },
      {
       "w": "$\\sqrt{36} = 6 \\in \\mathbb{N}$",
       "r": "$36$ is a square number.",
       "m": "A1",
       "rules": [
        [
         "Number set symbols",
         "$\\mathbb{N} = \\{0, 1, 2, \\ldots\\}$, $\\mathbb{Z}$ integers, $\\mathbb{Z}^+$ positive integers, $\\mathbb{Q}$ rational, $\\mathbb{Q}'$ irrational, $\\mathbb{R}$ real",
         "try $\\mathbb{N}$ first"
        ]
       ],
       "y": "Each set was made by adding new numbers to the last one, and the letters are short names for them."
      },
      {
       "w": "$-1.2 = -\\dfrac65 \\in \\mathbb{Q}$",
       "r": "It is a fraction, not an integer.",
       "m": "A1",
       "rules": [
        [
         "Rational number",
         "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
         "$-\\dfrac65$"
        ]
       ],
       "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
      },
      {
       "w": "$\\sqrt3 \\in \\mathbb{R}$",
       "r": "It is irrational.",
       "m": "A1"
      },
      {
       "f": "[[nest ℝ ℚ ℤ ℕ | √3 | −1.2 |  | 6]]",
       "c": ""
      },
      {
       "k": "Each number sits in a different ring of the diagram."
      }
     ],
     "ans": "$\\mathbb{N}$, $\\mathbb{Q}$, $\\mathbb{R}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is every integer a rational number? Give a reason.",
     "sol": [
      {
       "p": "Use the definition of a rational number."
      },
      {
       "w": "Any integer $k$ can be written as $\\dfrac{k}{1}$",
       "r": "Let $k$ be an integer.",
       "m": "M1",
       "rules": [
        [
         "Rational number",
         "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
         "$\\dfrac{k}{1}$"
        ]
       ],
       "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
      },
      {
       "w": "Yes",
       "r": "It is one integer divided by another that is not $0$.",
       "m": "A1"
      },
      {
       "k": "For example, $-8 = \\dfrac{-8}{1}$."
      }
     ],
     "ans": "Yes, since $k = \\dfrac{k}{1}$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "t8-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Intervals that overlap",
   "stem": "$A = (-2, 5]$ and $B = [3, 8)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $A$ in set-builder notation.",
     "sol": [
      {
       "p": "Turn the brackets into signs."
      },
      {
       "w": "$-2 < x$ and $x \\leq 5$",
       "r": "The round bracket leaves $-2$ out. The square bracket keeps $5$.",
       "m": "M1"
      },
      {
       "w": "$\\{x \\in \\mathbb{R} \\mid -2 < x \\leq 5\\}$",
       "r": "Name the kind of number, then the condition.",
       "m": "A1",
       "rules": [
        [
         "Set-builder notation",
         "$\\{x \\in S \\mid \\text{condition}\\}$: the members of $S$ that make the condition true",
         "$S = \\mathbb{R}$"
        ]
       ],
       "y": "The first part says which numbers are allowed, and the part after the line chooses from them."
      },
      {
       "k": "$5$ is included in both ways of writing the set."
      }
     ],
     "ans": "$\\{x \\in \\mathbb{R} \\mid -2 < x \\leq 5\\}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $A \\cap B$ and $A \\cup B$ in interval notation.",
     "sol": [
      {
       "p": "Draw both intervals on the same scale."
      },
      {
       "w": "[[nl -4 10 | A: (-2,5] | B: [3,8)]]",
       "r": "Look for the shared part and for the whole covered part.",
       "m": "M1"
      },
      {
       "w": "$A \\cap B = [3, 5]$",
       "r": "$3$ and $5$ are both in the two sets.",
       "m": "A1",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "shared part"
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "w": "$A \\cup B = (-2, 8)$",
       "r": "The union runs from the lowest end to the highest.",
       "m": "A1"
      },
      {
       "k": "$A \\cap B$ is shorter than each interval, and $A \\cup B$ is longer than each."
      }
     ],
     "ans": "$[3, 5]$ and $(-2, 8)$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "How many integers are in $A \\cap B$?",
     "sol": [
      {
       "p": "Count from $3$ to $5$, with both ends."
      },
      {
       "w": "$3, 4, 5$, so $3$ integers",
       "r": "Both brackets are square.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "$[3, 5]$"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "Last minus first, plus one: $5 - 3 + 1 = 3$."
      }
     ],
     "ans": "$3$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t8-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Describe and shade",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The diagram shows two sets $A$ and $B$. Write the shaded set in set notation in two ways.\n\n[[venn A B | shade 00]]",
     "sol": [
      {
       "p": "The shaded points are outside both circles."
      },
      {
       "w": "$A' \\cap B'$",
       "r": "Not in $A$ and not in $B$.",
       "m": "A1",
       "rules": [
        [
         "Complement of a set",
         "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
         "$A'$ and $B'$"
        ]
       ],
       "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
      },
      {
       "w": "$(A \\cup B)'$",
       "r": "Everything outside the union.",
       "m": "A1"
      },
      {
       "k": "No part of either circle is shaded, so both forms fit."
      }
     ],
     "ans": "$A' \\cap B'$ and $(A \\cup B)'$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Shade $A \\cup B'$ on a Venn diagram.",
     "sol": [
      {
       "p": "Find $B'$ first, then add the rest of $A$."
      },
      {
       "w": "$B'$ is the outside and the part in $A$ only",
       "r": "Everything not in $B$.",
       "m": "M1",
       "rules": [
        [
         "Complement of a set",
         "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
         "$B'$"
        ]
       ],
       "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
      },
      {
       "w": "[[venn A B | shade 10 11 00]]",
       "r": "Add the overlap, which is in $A$. Only the part in $B$ only stays white.",
       "m": "A1"
      },
      {
       "k": "A point in $B$ only is not in $A$ and not in $B'$, so it must stay white."
      }
     ],
     "ans": "Everything except the part in $B$ only"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "t8-a-s-f5",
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
    5
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Will the egg break?",
   "stem": "Students drop wrapped eggs from a balcony. The table shows the total numbers after several days.\n\n| Eggs dropped ¦ $20$ ¦ $50$ ¦ $100$ ¦ $200$ ¦ $400$\n| Eggs broken ¦ $9$ ¦ $16$ ¦ $37$ ¦ $68$ ¦ $140$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the proportion of broken eggs after $20$, $100$ and $400$ drops.",
     "sol": [
      {
       "p": "Each column counts all drops so far. Divide within the column."
      },
      {
       "w": "$\\dfrac{9}{20} = 0.45$ and $\\dfrac{37}{100} = 0.37$",
       "r": "Find the first two proportions.",
       "m": "A1",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "w": "$\\dfrac{140}{400} = 0.35$",
       "r": "Find the last one.",
       "m": "A1"
      },
      {
       "k": "The other columns give $0.32$ and $0.34$, so the values settle down."
      }
     ],
     "ans": "$0.45$, $0.37$ and $0.35$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Give the best estimate of the probability that an egg breaks. Explain your choice.",
     "sol": [
      {
       "p": "Choose the value with the most trials behind it."
      },
      {
       "w": "$0.35$",
       "r": "Use all $400$ drops.",
       "m": "A1"
      },
      {
       "w": "With more trials, the proportion is usually closer to the probability",
       "r": "Give the reason.",
       "m": "R1",
       "rules": [
        [
         "Law of large numbers",
         "with more and more trials, the proportion gets closer to the probability",
         ""
        ]
       ],
       "y": "Early streaks are not paid back. They only count for less and less among many trials."
      },
      {
       "k": "The changes get smaller: from $0.34$ to $0.35$ in the last $200$ drops."
      }
     ],
     "ans": "$0.35$, because it is based on $400$ drops"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "How many of the next $60$ eggs do you expect to break?",
     "sol": [
      {
       "p": "Use the estimate from part (b) for the new number of drops."
      },
      {
       "w": "$0.35 \\times 60 = 21$",
       "r": "Take $35\\%$ of the $60$ eggs.",
       "m": "A1",
       "rules": [
        [
         "Long-run proportion",
         "a probability is the proportion of times an event happens over many, many trials",
         ""
        ]
       ],
       "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
      },
      {
       "k": "$60$ is $15\\%$ of $400$, and $15\\%$ of $140$ is $21$."
      }
     ],
     "ans": "About $21$ eggs"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Two bags of balls",
   "stem": "Bag 1 has balls with the numbers $2$, $3$, $5$. Bag 2 has balls with $1$, $4$, $6$, $8$. One ball is taken from each bag.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "List all the outcomes in a table with the product of the two numbers.",
     "sol": [
      {
       "p": "Use one row for each ball of Bag 1 and one column for each ball of Bag 2."
      },
      {
       "w": "$3 \\times 4 = 12$ outcomes",
       "r": "Each ball of Bag 1 goes with each ball of Bag 2.",
       "m": "M1",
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
       "f": "| $\\times$ ¦ $1$ ¦ $4$ ¦ $6$ ¦ $8$\n| $2$ ¦ $2$ ¦ $8$ ¦ $12$ ¦ $16$\n| $3$ ¦ $3$ ¦ $12$ ¦ $18$ ¦ $24$\n| $5$ ¦ $5$ ¦ $20$ ¦ $30$ ¦ $40$",
       "c": ""
      },
      {
       "w": "The $12$ products are in the table",
       "r": "Multiply row by column.",
       "m": "A1"
      },
      {
       "k": "The number $12$ is there twice, from $2 \\times 6$ and $3 \\times 4$."
      }
     ],
     "ans": "A table with $12$ equally likely outcomes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that the product is greater than $15$.",
     "sol": [
      {
       "p": "Count the cells above $15$ in the table."
      },
      {
       "w": "$16, 18, 20, 24, 30, 40$: $6$ outcomes",
       "r": "Count them row by row.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{6}{12} = 0.5$",
       "r": "Divide by all the cells.",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "The other $6$ products are $2, 3, 5, 8, 12, 12$."
      }
     ],
     "ans": "$0.5$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Are \"the product is odd\" and \"the product is greater than $15$\" mutually exclusive? Explain.",
     "sol": [
      {
       "p": "Find the odd products and see if one of them is large."
      },
      {
       "w": "Odd products: $3$ and $5$",
       "r": "Both numbers must be odd.",
       "m": "A1"
      },
      {
       "w": "Both are less than $15$, so the events cannot happen together. Yes",
       "r": "Compare the lists.",
       "m": "R1",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "k": "So $P(\\text{odd or greater than } 15) = \\dfrac{2}{12} + \\dfrac{6}{12} = \\dfrac{8}{12}$, with nothing to subtract."
      }
     ],
     "ans": "Yes, no product is both odd and greater than $15$"
    }
   ],
   "marks": 6,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Hotel guests",
   "stem": "A hotel asks $160$ guests which rooms they used. $96$ used the restaurant, $72$ used the garden and $44$ used both.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Draw a Venn diagram.",
     "sol": [
      {
       "p": "Write the guests who used both in the middle, then find the other regions."
      },
      {
       "w": "Restaurant only: $96 - 44 = 52$, garden only: $72 - 44 = 28$",
       "r": "Take the overlap away from each circle.",
       "m": "M1",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         ""
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "w": "Neither: $160 - (52 + 44 + 28) = 36$",
       "r": "Subtract from all guests.",
       "m": "A1"
      },
      {
       "w": "[[venn Restaurant Garden | 52 | 44 | 28 | 36]]",
       "r": "Fill in the four regions.",
       "m": "A1"
      },
      {
       "k": "The garden circle has $44 + 28 = 72$ guests, as given."
      }
     ],
     "ans": "Regions $52$, $44$, $28$ and $36$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a guest used the restaurant or the garden. Use the general addition rule.",
     "sol": [
      {
       "p": "Add the two totals and take the overlap away once."
      },
      {
       "w": "$\\dfrac{96}{160} + \\dfrac{72}{160} - \\dfrac{44}{160}$",
       "r": "Put the values into the rule.",
       "m": "M1",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         ""
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "w": "$= \\dfrac{124}{160} = 0.775$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "From the diagram: $36$ guests used neither, and $1 - \\dfrac{36}{160} = 0.775$."
      }
     ],
     "ans": "$0.775$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Find the probability that a guest used the garden but not the restaurant.",
     "sol": [
      {
       "p": "This is one region of the diagram."
      },
      {
       "w": "$\\dfrac{28}{160} = 0.175$",
       "r": "Read \"garden only\".",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "It is also the difference between \"restaurant or garden\", $0.775$, and \"restaurant\", $0.6$."
      }
     ],
     "ans": "$0.175$"
    }
   ],
   "marks": 6,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Bikes and helmets",
   "stem": "A police officer watches $125$ people on bikes.\n\n| ¦ Helmet ¦ No helmet ¦ Total\n| Adult ¦ $36$ ¦ $44$ ¦ $80$\n| Child ¦ $27$ ¦ $18$ ¦ $45$\n| Total ¦ $63$ ¦ $62$ ¦ $125$",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Find the probability that a person on a bike has a helmet.",
     "sol": [
      {
       "p": "There is no condition, so use the whole table."
      },
      {
       "w": "$\\dfrac{63}{125} = 0.504$",
       "r": "Divide the column total by all people.",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         ""
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "k": "Almost the same number have no helmet, so a value near one half is right."
      }
     ],
     "ans": "$0.504$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $P(\\text{helmet} \\mid \\text{adult})$ and $P(\\text{helmet} \\mid \\text{child})$.",
     "sol": [
      {
       "p": "Each row is a new whole."
      },
      {
       "w": "$\\dfrac{36}{80} = 0.45$",
       "r": "Use the row for adults.",
       "m": "A1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$\\dfrac{27}{45} = 0.6$",
       "r": "Use the row for children.",
       "m": "A1"
      },
      {
       "k": "The answer to (a), $0.504$, lies between the two values."
      }
     ],
     "ans": "$0.45$ and $0.6$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A person has a helmet. Find the probability that this person is a child, to $3$ significant figures.",
     "sol": [
      {
       "p": "Now the column \"Helmet\" is the whole."
      },
      {
       "w": "$\\dfrac{27}{63}$",
       "r": "Divide the children by all people with a helmet.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.429$ $(0.428571\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "Children are more likely to have a helmet, but there are more adults, so less than half is possible."
      }
     ],
     "ans": "$0.429$"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-f10",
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
    10
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Two factories",
   "stem": "Factory A makes $65\\%$ of the phones of a company, and Factory B makes the rest. $4\\%$ of the phones from A and $10\\%$ of those from B have a scratch.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that a phone comes from B and has a scratch.",
     "sol": [
      {
       "p": "Follow the path \"B, scratch\"."
      },
      {
       "w": "$0.35 \\times 0.10$",
       "r": "$35\\%$ of the phones come from B.",
       "m": "M1",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         ""
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "w": "$= 0.035$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Of $1000$ phones, $350$ come from B, and $35$ of these have a scratch."
      }
     ],
     "ans": "$0.035$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a phone has a scratch.",
     "sol": [
      {
       "p": "Add the path through A."
      },
      {
       "w": "$0.65 \\times 0.04 + 0.035$",
       "r": "Both paths end in \"scratch\".",
       "m": "M1",
       "rules": [
        [
         "Paths of a tree diagram",
         "multiply along a path, add the paths that count",
         ""
        ]
       ],
       "y": "Along a path all steps happen, and different paths cannot happen together."
      },
      {
       "w": "$= 0.026 + 0.035 = 0.061$",
       "r": "Add.",
       "m": "A1"
      },
      {
       "f": "[[tree A 0.65 > Scratch 0.04, None 0.96 | B 0.35 > Scratch 0.1, None 0.9 | ends 0.026 0.624 0.035 0.315]]",
       "c": "The first and the third path count."
      },
      {
       "k": "$0.061$ lies between $4\\%$ and $10\\%$."
      }
     ],
     "ans": "$0.061$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A phone has a scratch. Find the probability that it comes from B, to $4$ decimal places.",
     "sol": [
      {
       "p": "The scratch is known, so divide by the answer to (b)."
      },
      {
       "w": "$\\dfrac{0.035}{0.061}$",
       "r": "Put the path through B on top.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.5738$ $(0.573770\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "B makes only $35\\%$ of the phones but more than half of the scratched ones, because its rate is higher."
      }
     ],
     "ans": "$0.5738$"
    }
   ],
   "marks": 6,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-f12",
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
    12
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-f13",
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
    13
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-f14",
   "type": "frq",
   "level": "Multistage",
   "title": "A library survey",
   "stem": "$U$ is a group of $50$ students. $F$ is the set of students who read fiction and $G$ is the set who read graphic novels. $n(F) = 26$, $n(G) = 21$ and $n((F \\cup G)') = 9$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $n(F \\cap G)$.",
     "sol": [
      {
       "p": "Find the size of the union first."
      },
      {
       "w": "$n(F \\cup G) = 50 - 9 = 41$",
       "r": "Take away the students in neither set.",
       "m": "M1",
       "rules": [
        [
         "Complement of a set",
         "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
         "$n(U) = 50$"
        ]
       ],
       "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
      },
      {
       "w": "$n(F \\cap G) = 26 + 21 - 41 = 6$",
       "r": "The sum is $6$ too many.",
       "m": "A1",
       "rules": [
        [
         "Size of a union",
         "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
         "$n(F) = 26$, $n(G) = 21$, $n(F \\cup G) = 41$"
        ]
       ],
       "y": "Adding the two sizes counts the overlap twice, so take it away once."
      },
      {
       "k": "The overlap is smaller than both sets, as it must be."
      }
     ],
     "ans": "$6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Draw a Venn diagram with the number of students in each region.",
     "sol": [
      {
       "p": "Write the overlap first. Subtract it from each set."
      },
      {
       "w": "$F$ only: $26 - 6 = 20$, $G$ only: $21 - 6 = 15$",
       "r": "Take away the shared students.",
       "m": "M1",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         "overlap $6$"
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "w": "[[venn F G | 20 | 6 | 15 | 9]]",
       "r": "Write $9$ outside.",
       "m": "A1"
      },
      {
       "k": "The regions make up the group of students: $20 + 6 + 15 + 9 = 50$."
      }
     ],
     "ans": "Regions $20$, $6$, $15$ and $9$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find $n(F' \\cup G)$.",
     "sol": [
      {
       "p": "Everything counts except the students in $F$ and not in $G$."
      },
      {
       "w": "$6 + 15 + 9$",
       "r": "Leave out the region with $20$.",
       "m": "M1",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "$F' \\cup G$"
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "w": "$30$",
       "r": "Add.",
       "m": "A1"
      },
      {
       "k": "The quick way gives the same count: $50 - 20 = 30$."
      }
     ],
     "ans": "$30$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Describe the set $F' \\cap G$ in words, and write its size.",
     "sol": [
      {
       "p": "Read \"$\\cap$\" as \"and\", and the mark as \"not\"."
      },
      {
       "w": "Students who read graphic novels but not fiction",
       "r": "Put both conditions together.",
       "m": "A1",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "$F' \\cap G$"
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "w": "$15$",
       "r": "Read the region of $G$ only.",
       "m": "A1"
      },
      {
       "k": "$n(G) = 21$, and the $6$ students who read both are not in this set: $21 - 6 = 15$."
      }
     ],
     "ans": "Those who read graphic novels but not fiction; $15$"
    }
   ],
   "marks": 8,
   "pages": [
    1,
    4,
    5
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-f15",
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
    5,
    9,
    10
   ],
   "calc": true
  },
  {
   "id": "t8-a-s-f16",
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
    11,
    12
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "t8-b-s-m1",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which is a subset of $\\{2, 4, 6, 8\\}$?",
   "opts": [
    {
     "t": "$\\{2, 4, 6, 8, 10\\}$",
     "fb": "This set is larger. It contains the given set.",
     "ok": false,
     "y": "Reversed the relation."
    },
    {
     "t": "$\\{2, 3\\}$",
     "fb": "$3$ is not in the set.",
     "ok": false,
     "y": "Checked only the first member."
    },
    {
     "t": "$\\{2, 8\\}$",
     "fb": "Both members are in the set.",
     "ok": true
    },
    {
     "t": "$6$",
     "fb": "This is a member, not a set.",
     "ok": false,
     "y": "Mixed up members and subsets."
    }
   ],
   "sol": [
    {
     "p": "Every member of a subset has to be in the bigger set. Test each option."
    },
    {
     "w": "$2 \\in \\{2, 4, 6, 8\\}$ and $8 \\in \\{2, 4, 6, 8\\}$",
     "r": "Check every member.",
     "rules": [
      [
       "Element and subset",
       "$x \\in A$: $x$ is one of the members of $A$; $B \\subseteq A$: every member of $B$ is also in $A$",
       "$B = \\{2, 8\\}$"
      ]
     ],
     "y": "A member is a single object and a subset is a set, so the two signs link different things."
    },
    {
     "k": "$\\{2, 8\\}$ has $2$ members, fewer than the $4$ in the given set."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "t8-b-s-m2",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is $\\mathbb{Q} \\cup \\mathbb{Z}$?",
   "opts": [
    {
     "t": "$\\mathbb{Z}$",
     "fb": "This is the intersection.",
     "ok": false,
     "y": "Swapped union and intersection."
    },
    {
     "t": "$\\mathbb{Q}$",
     "fb": "Every integer is already rational.",
     "ok": true
    },
    {
     "t": "$\\emptyset$",
     "fb": "Both sets have many members.",
     "ok": false,
     "y": "Thought that the sets have nothing in common."
    },
    {
     "t": "$\\mathbb{R}$",
     "fb": "Irrational numbers such as $\\pi$ are in neither set.",
     "ok": false,
     "y": "Thought that the two sets give every number."
    }
   ],
   "sol": [
    {
     "p": "See if one set is inside the other. Then the union is the larger set."
    },
    {
     "w": "$\\mathbb{Z} \\subseteq \\mathbb{Q}$",
     "r": "Every integer can be written over $1$.",
     "rules": [
      [
       "Element and subset",
       "$x \\in A$: $x$ is one of the members of $A$; $B \\subseteq A$: every member of $B$ is also in $A$",
       "$B = \\mathbb{Z}$, $A = \\mathbb{Q}$"
      ]
     ],
     "y": "A member is a single object and a subset is a set, so the two signs link different things."
    },
    {
     "w": "$\\mathbb{Q} \\cup \\mathbb{Z} = \\mathbb{Q}$",
     "r": "The integers add nothing new.",
     "rules": [
      [
       "Union and intersection",
       "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
       "$\\mathbb{Q} \\cup \\mathbb{Z}$"
      ]
     ],
     "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
    },
    {
     "k": "$\\dfrac12$ is in the union, so it cannot be $\\mathbb{Z}$. $\\sqrt2$ is not, so it cannot be $\\mathbb{R}$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "t8-b-s-m3",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "How many members does $\\{x \\in \\mathbb{Z} \\mid -4 \\leq x < 1\\}$ have?",
   "opts": [
    {
     "t": "$4$",
     "fb": "$0$ is an integer between the ends.",
     "ok": false,
     "y": "Forgot $0$."
    },
    {
     "t": "$5$",
     "fb": "$-4, -3, -2, -1, 0$.",
     "ok": true
    },
    {
     "t": "Infinitely many",
     "fb": "That is true for real numbers, but these are integers.",
     "ok": false,
     "y": "Read $\\mathbb{Z}$ as $\\mathbb{R}$."
    },
    {
     "t": "$6$",
     "fb": "$1$ is not in the set.",
     "ok": false,
     "y": "Counted both ends."
    }
   ],
   "sol": [
    {
     "p": "List the integers from the left end and stop before the right end."
    },
    {
     "w": "$\\{-4, -3, -2, -1, 0\\}$",
     "r": "$-4$ is included and $1$ is not.",
     "rules": [
      [
       "Set-builder notation",
       "$\\{x \\in S \\mid \\text{condition}\\}$: the members of $S$ that make the condition true",
       "$S = \\mathbb{Z}$"
      ]
     ],
     "y": "The first part says which numbers are allowed, and the part after the line chooses from them."
    },
    {
     "w": "$5$ members",
     "r": "Count the list."
    },
    {
     "k": "$1 - (-4) = 5$, the count when exactly one end is included."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t8-b-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which set is shaded?\n\n[[venn P Q R | shade 101]]",
   "opts": [
    {
     "t": "$P \\cap R \\cap Q'$",
     "fb": "In $P$ and in $R$, but not in $Q$.",
     "ok": true
    },
    {
     "t": "$(P \\cup R) \\cap Q'$",
     "fb": "This would also shade $P$ only and $R$ only.",
     "ok": false,
     "y": "Used \"or\" for \"and\"."
    },
    {
     "t": "$P \\cap Q \\cap R$",
     "fb": "This is only the middle.",
     "ok": false,
     "y": "Chose the region next to it."
    },
    {
     "t": "$P \\cap R$",
     "fb": "The middle is part of $P \\cap R$, and it is not shaded.",
     "ok": false,
     "y": "Forgot the third set."
    }
   ],
   "sol": [
    {
     "p": "Test one point of the region against each circle."
    },
    {
     "w": "in $P$: yes. In $Q$: no. In $R$: yes",
     "r": "Go through the circles in order.",
     "rules": [
      [
       "Union and intersection",
       "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
       "three conditions joined by \"and\""
      ]
     ],
     "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
    },
    {
     "w": "$P \\cap R \\cap Q'$",
     "r": "\"No\" becomes a complement.",
     "rules": [
      [
       "Complement of a set",
       "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
       "$Q'$"
      ]
     ],
     "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
    },
    {
     "k": "The region touches the middle but does not contain it, so $Q'$ has to be part of the answer."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "t8-b-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "In a class of $35$ students, $20$ have a brother, $17$ have a sister and $8$ have both. How many have neither?",
   "opts": [
    {
     "t": "$6$",
     "fb": "$20 + 17 - 8 = 29$ have at least one, and $35 - 29 = 6$.",
     "ok": true
    },
    {
     "t": "$0$",
     "fb": "$20 + 17$ is more than $35$, but some students are counted twice.",
     "ok": false,
     "y": "Did not correct for the overlap."
    },
    {
     "t": "$29$",
     "fb": "These students have at least one.",
     "ok": false,
     "y": "Stopped one step early."
    },
    {
     "t": "$27$",
     "fb": "This is $35 - 8$.",
     "ok": false,
     "y": "Took away only the overlap."
    }
   ],
   "sol": [
    {
     "p": "Find how many are inside the circles, then subtract from the class."
    },
    {
     "w": "$20 + 17 - 8 = 29$",
     "r": "Count the shared students once.",
     "rules": [
      [
       "Size of a union",
       "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
       "$n(A) = 20$, $n(B) = 17$, $n(A \\cap B) = 8$"
      ]
     ],
     "y": "Adding the two sizes counts the overlap twice, so take it away once."
    },
    {
     "w": "$35 - 29 = 6$",
     "r": "The rest are outside.",
     "rules": [
      [
       "Complement of a set",
       "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
       "$n(U) = 35$"
      ]
     ],
     "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
    },
    {
     "f": "[[venn Brother Sister | 12 | 8 | 9 | 6]]",
     "c": ""
    },
    {
     "k": "The regions give everyone in the class: $12 + 8 + 9 + 6 = 35$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-m6",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A game wins with probability $0.3$. You simulate it many times. Which statement is most likely to be true?",
   "opts": [
    {
     "t": "After $5000$ games, there are exactly $1500$ wins.",
     "fb": "The count hardly ever fits exactly.",
     "ok": false,
     "y": "Took \"close to\" for \"equal to\"."
    },
    {
     "t": "After $10$ games, there are exactly $3$ wins.",
     "fb": "Short runs can differ a lot.",
     "ok": false,
     "y": "Took the long run for a promise about $10$ games."
    },
    {
     "t": "After $4$ losses in a row, the next game wins with a probability above $0.3$.",
     "fb": "The game does not remember.",
     "ok": false,
     "y": "Expected a win to be due."
    },
    {
     "t": "After $5000$ games, the proportion of wins is close to $0.3$.",
     "fb": "The proportion settles in the long run.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Look for a statement about a proportion in many trials."
    },
    {
     "w": "The proportion gets closer to $0.3$",
     "r": "More trials make it more stable.",
     "rules": [
      [
       "Law of large numbers",
       "with more and more trials, the proportion gets closer to the probability",
       ""
      ]
     ],
     "y": "Early streaks are not paid back. They only count for less and less among many trials."
    },
    {
     "k": "$1480$ wins in $5000$ games would give $0.296$, close to $0.3$ but not exact."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-m7",
   "type": "mcq",
   "kind": "First step",
   "stem": "Two fair dice are rolled. You want the probability that the two numbers are different. What is the fastest way?",
   "opts": [
    {
     "t": "Find the probability of equal numbers and subtract it from $1$",
     "fb": "Only $6$ outcomes to count.",
     "ok": true
    },
    {
     "t": "Use $\\dfrac12$, because they are equal or different",
     "fb": "Two cases need not be equally likely.",
     "ok": false,
     "y": "Took two outcomes as equally likely."
    },
    {
     "t": "List all $30$ outcomes with different numbers",
     "fb": "It works, but it takes long.",
     "ok": false,
     "y": "Did not use the opposite event."
    },
    {
     "t": "Multiply $\\dfrac56$ by $\\dfrac56$",
     "fb": "This is \"no six\" with two dice.",
     "ok": false,
     "y": "Used a product that answers another question."
    }
   ],
   "sol": [
    {
     "p": "Compare the sizes of the event and its opposite. Count the smaller one."
    },
    {
     "w": "$P(\\text{equal}) = \\dfrac{6}{36} = \\dfrac16$",
     "r": "Count $1$ and $1$, $2$ and $2$, up to $6$ and $6$.",
     "rules": [
      [
       "Equally likely outcomes",
       "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
       ""
      ]
     ],
     "y": "Each outcome has the same share of the total $1$, so counting them is enough."
    },
    {
     "w": "$1 - \\dfrac16 = \\dfrac56$",
     "r": "Take the opposite event.",
     "rules": [
      [
       "Complement rule",
       "$P(\\text{not } A) = 1 - P(A)$",
       ""
      ]
     ],
     "y": "$A$ either happens or it does not, so the two chances add to $1$."
    },
    {
     "k": "Whatever the first die shows, $5$ of $6$ numbers on the second die are different."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-m8",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "[[venn Swim Run | 0.31 | 0.24 | 0.27 | 0.18]]\n\nThe diagram shows the probabilities for a member of a sports club. What is the probability that a member swims or runs?",
   "opts": [
    {
     "t": "$0.82$",
     "fb": "All three regions inside the circles.",
     "ok": true
    },
    {
     "t": "$0.24$",
     "fb": "This is \"swims and runs\".",
     "ok": false,
     "y": "Mixed up \"or\" and \"and\"."
    },
    {
     "t": "$1.06$",
     "fb": "The overlap was counted twice.",
     "ok": false,
     "y": "Added $0.55$ and $0.51$ without subtracting."
    },
    {
     "t": "$0.58$",
     "fb": "Members who do both belong to \"or\" as well.",
     "ok": false,
     "y": "Left out the overlap."
    }
   ],
   "sol": [
    {
     "p": "Add the regions that lie in at least one circle."
    },
    {
     "w": "$0.31 + 0.24 + 0.27 = 0.82$",
     "r": "Each region counts once.",
     "rules": [
      [
       "Regions of a Venn diagram",
       "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
       ""
      ]
     ],
     "y": "Each outcome lies in exactly one region."
    },
    {
     "k": "The rule gives the same: $0.55 + 0.51 - 0.24 = 0.82$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Of the people who buy a ticket online, $30\\%$ are under $20$. Of the people under $20$ who buy a ticket, $85\\%$ buy it online. Which statement is right?",
   "opts": [
    {
     "t": "$P(\\text{under } 20 \\mid \\text{online}) = 0.85$",
     "fb": "This one is $0.30$.",
     "ok": false,
     "y": "Swapped the event and the condition."
    },
    {
     "t": "$P(\\text{online} \\mid \\text{under } 20) = 0.85$",
     "fb": "The age group is the condition.",
     "ok": true
    },
    {
     "t": "$P(\\text{online and under } 20) = 0.85$",
     "fb": "The $85\\%$ are counted within one age group.",
     "ok": false,
     "y": "Read a conditional probability as a joint one."
    },
    {
     "t": "$30\\%$ of the people under $20$ buy online.",
     "fb": "It is $85\\%$.",
     "ok": false,
     "y": "Read the first sentence in the wrong direction."
    }
   ],
   "sol": [
    {
     "p": "After \"of the people...\" comes the condition."
    },
    {
     "w": "\"Of the people under $20$\": the condition is \"under $20$\"",
     "r": "Write it after the bar.",
     "rules": [
      [
       "Conditional probability rule",
       "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
       ""
      ]
     ],
     "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
    },
    {
     "k": "With $300$ online buyers, $90$ are under $20$. These $90$ are $85\\%$ of about $106$ young buyers, so both percents can be true."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-m10",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A basket has $4$ apples and $6$ pears. Two pieces are taken one after the other. In which case are \"first is an apple\" and \"second is an apple\" independent?",
   "opts": [
    {
     "t": "In both cases",
     "fb": "Without putting it back, the first piece changes the chance.",
     "ok": false,
     "y": "Thought that random always means independent."
    },
    {
     "t": "The first piece goes back before the second is taken.",
     "fb": "The basket is the same for both.",
     "ok": true
    },
    {
     "t": "In neither case",
     "fb": "If it goes back, nothing changes.",
     "ok": false,
     "y": "Thought that two draws always affect each other."
    },
    {
     "t": "The first piece does not go back.",
     "fb": "Then $3$ or $4$ apples are left.",
     "ok": false,
     "y": "Did not see that the basket changes."
    }
   ],
   "sol": [
    {
     "p": "Ask if the first piece changes the basket for the second one."
    },
    {
     "w": "With putting back: $\\dfrac{4}{10}$ both times",
     "r": "Same chance, so independent.",
     "rules": [
      [
       "Test for independence",
       "$P(A \\mid B) = P(A)$",
       ""
      ]
     ],
     "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
    },
    {
     "k": "Without putting back, the second chance is $\\dfrac39$ after an apple and $\\dfrac49$ after a pear."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-m11",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "[[tree Sunny 0.6 > Picnic 0.7, None 0.3 | Cloudy 0.4 > Picnic 0.2, None 0.8]]\n\nWhat does the number $0.2$ in the tree tell you?",
   "opts": [
    {
     "t": "If it is cloudy, the probability of a picnic is $0.2$.",
     "fb": "It stands behind \"cloudy\".",
     "ok": true
    },
    {
     "t": "The probability of a cloudy day with a picnic is $0.2$.",
     "fb": "That is $0.4 \\times 0.2 = 0.08$.",
     "ok": false,
     "y": "Took a branch for a whole path."
    },
    {
     "t": "If there is a picnic, the probability of clouds is $0.2$.",
     "fb": "The condition comes first in the tree.",
     "ok": false,
     "y": "Read the tree from right to left."
    },
    {
     "t": "The probability of a picnic is $0.2$.",
     "fb": "Both paths to \"picnic\" are needed for that.",
     "ok": false,
     "y": "Left out the condition."
    }
   ],
   "sol": [
    {
     "p": "Find the start of the branch. It shows what has already happened."
    },
    {
     "w": "$P(\\text{picnic} \\mid \\text{cloudy}) = 0.2$",
     "r": "The branch starts at \"cloudy\".",
     "rules": [
      [
       "General multiplication rule",
       "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
       ""
      ]
     ],
     "y": "Take the share with $A$, then the share of those that also has $B$."
    },
    {
     "k": "The probability of a picnic on any day is $0.42 + 0.08 = 0.5$, a different number."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-m12",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$X \\sim B(10, 0.5)$. Which probability is equal to $P(X \\le 3)$?",
   "opts": [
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
     "t": "$P(X = 7)$",
     "fb": "How many values does $P(X \\le 3)$ cover?",
     "ok": false,
     "y": "Matched only the one value $X = 3$."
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
    12
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-m13",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$X$ is normal with mean $60$ and standard deviation $5$. Which probability is the greatest?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$P(X < 65)$",
     "fb": "This is half of the curve and more, about $0.84$.",
     "ok": true
    },
    {
     "t": "$P(X > 60)$",
     "fb": "What fraction of the curve is to the right of the mean?",
     "ok": false,
     "y": "This is exactly $0.5$."
    },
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
    13
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Squares and factors",
   "stem": "$U = \\{x \\in \\mathbb{Z}^+ \\mid x \\leq 16\\}$. $S$ is the set of square numbers in $U$ and $F$ is the set of factors of $16$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "List $S$ and $F$.",
     "sol": [
      {
       "p": "Square the integers from $1$. For the factors, look for pairs with product $16$."
      },
      {
       "w": "$S = \\{1, 4, 9, 16\\}$",
       "r": "$1^2, 2^2, 3^2, 4^2$.",
       "m": "A1"
      },
      {
       "w": "$F = \\{1, 2, 4, 8, 16\\}$",
       "r": "$1 \\times 16$, $2 \\times 8$, $4 \\times 4$.",
       "m": "A1",
       "rules": [
        [
         "Set-builder notation",
         "$\\{x \\in S \\mid \\text{condition}\\}$: the members of $S$ that make the condition true",
         "condition $x \\leq 16$"
        ]
       ],
       "y": "The first part says which numbers are allowed, and the part after the line chooses from them."
      },
      {
       "k": "$5^2 = 25$ is already too large for $U$."
      }
     ],
     "ans": "$S = \\{1, 4, 9, 16\\}$, $F = \\{1, 2, 4, 8, 16\\}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "List $S \\cap F$ and $S \\cup F$.",
     "sol": [
      {
       "p": "Take the shared members for one set, and all the members for the other."
      },
      {
       "w": "$S \\cap F = \\{1, 4, 16\\}$",
       "r": "These are in both lists.",
       "m": "A1",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "$S \\cap F$ and $S \\cup F$"
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "w": "$S \\cup F = \\{1, 2, 4, 8, 9, 16\\}$",
       "r": "Write each member once.",
       "m": "A1"
      },
      {
       "k": "$4 + 5 - 3 = 6$ members in the union."
      }
     ],
     "ans": "$\\{1, 4, 16\\}$ and $\\{1, 2, 4, 8, 9, 16\\}$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "List $S \\cap F'$, and find $n(S' \\cap F')$.",
     "sol": [
      {
       "p": "For the second set, count the members of $U$ outside the union."
      },
      {
       "w": "$S \\cap F' = \\{9\\}$",
       "r": "$9$ is a square but not a factor of $16$.",
       "m": "A1",
       "rules": [
        [
         "Complement of a set",
         "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
         "$F'$"
        ]
       ],
       "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
      },
      {
       "w": "$n(S' \\cap F') = 16 - 6 = 10$",
       "r": "Neither set means outside the union.",
       "m": "A1"
      },
      {
       "f": "[[venn S F | 9 | 1, 4, 16 | 2, 8 | 10 more]]",
       "c": ""
      },
      {
       "k": "With the $10$ outside, the regions fill $U$: $1 + 3 + 2 + 10 = 16 = n(U)$."
      }
     ],
     "ans": "$\\{9\\}$; $10$"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "t8-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Statements about numbers",
   "stem": "Decide if each statement is true or false. Give a reason or a counterexample. In this question $\\mathbb{N}$ includes $0$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The difference of two natural numbers is always a natural number.",
     "sol": [
      {
       "p": "Try a small number minus a larger one."
      },
      {
       "w": "$3 - 5 = -2$",
       "r": "Choose a counterexample.",
       "m": "M1"
      },
      {
       "w": "False, since $-2 \\notin \\mathbb{N}$",
       "r": "Natural numbers are not negative.",
       "m": "A1",
       "rules": [
        [
         "Number set symbols",
         "$\\mathbb{N} = \\{0, 1, 2, \\ldots\\}$, $\\mathbb{Z}$ integers, $\\mathbb{Z}^+$ positive integers, $\\mathbb{Q}$ rational, $\\mathbb{Q}'$ irrational, $\\mathbb{R}$ real",
         "$\\mathbb{N}$"
        ]
       ],
       "y": "Each set was made by adding new numbers to the last one, and the letters are short names for them."
      },
      {
       "k": "$-2$ is an integer, so the difference is always in $\\mathbb{Z}$."
      }
     ],
     "ans": "False, for example $3 - 5 = -2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$1.25 \\in \\mathbb{Q}$",
     "sol": [
      {
       "p": "A decimal that ends can be written as a fraction."
      },
      {
       "w": "$1.25 = \\dfrac{5}{4}$",
       "r": "Write it over $100$ and simplify.",
       "m": "M1",
       "rules": [
        [
         "Rational number",
         "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
         "$\\dfrac54$"
        ]
       ],
       "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
      },
      {
       "w": "True",
       "r": "It is an integer divided by an integer.",
       "m": "A1"
      },
      {
       "k": "Going back to a decimal, $5 \\div 4 = 1.25$."
      }
     ],
     "ans": "True, it equals $\\dfrac54$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The product of two irrational numbers is always irrational.",
     "sol": [
      {
       "p": "Multiply a root by itself, or by a multiple of itself."
      },
      {
       "w": "$\\sqrt2 \\times \\sqrt8 = \\sqrt{16} = 4$",
       "r": "Use two irrational numbers with a square product.",
       "m": "M1"
      },
      {
       "w": "False",
       "r": "$4$ is rational.",
       "m": "A1",
       "rules": [
        [
         "Rational number",
         "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
         "$\\dfrac41$"
        ]
       ],
       "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
      },
      {
       "k": "$\\sqrt2 \\approx 1.414$ and $\\sqrt8 \\approx 2.828$, and their product is close to $4$."
      }
     ],
     "ans": "False, for example $\\sqrt2 \\times \\sqrt8 = 4$"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "t8-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "An interval and its complement",
   "stem": "$U = \\mathbb{R}$ and $K = \\{x \\in \\mathbb{R} \\mid -4 \\leq x < 2\\}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $K$ in interval notation and show it on a number line.",
     "sol": [
      {
       "p": "Match each sign with a bracket and with a dot."
      },
      {
       "w": "$K = [-4, 2)$",
       "r": "$\\leq$ gives a square bracket.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "ends $-4$ and $2$"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "w": "[[nl -7 5 | [-4,2)]]",
       "r": "Filled dot at $-4$, open dot at $2$.",
       "m": "A1"
      },
      {
       "k": "$-4$ is in $K$ and has the filled dot."
      }
     ],
     "ans": "$[-4, 2)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $K'$ in interval notation.",
     "sol": [
      {
       "p": "Take the two parts of the line that $K$ does not cover."
      },
      {
       "w": "[[nl -7 5 | K′: (-oo,-4) U [2,oo)]]",
       "r": "Each dot changes its kind.",
       "m": "M1"
      },
      {
       "w": "$(-\\infty, -4) \\cup [2, \\infty)$",
       "r": "$2$ is not in $K$, so it is in $K'$.",
       "m": "A1",
       "rules": [
        [
         "Complement of a set",
         "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
         "$A = K$, $U = \\mathbb{R}$"
        ]
       ],
       "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
      },
      {
       "k": "$K$ and $K'$ together cover the whole line, with no number in both."
      }
     ],
     "ans": "$(-\\infty, -4) \\cup [2, \\infty)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "$L = (0, 6)$. Find $K \\cap L$ and list its integers.",
     "sol": [
      {
       "p": "The shared part starts at the larger left end and stops at the smaller right end."
      },
      {
       "w": "$K \\cap L = (0, 2)$",
       "r": "From $0$ to $2$, with neither end.",
       "m": "A1",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "$K \\cap L$"
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "w": "The only integer is $1$",
       "r": "$0$ is not in $L$ and $2$ is not in $K$.",
       "m": "A1"
      },
      {
       "k": "$1$ is between $-4$ and $2$, and between $0$ and $6$."
      }
     ],
     "ans": "$(0, 2)$; the integer $1$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t8-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Members in regions",
   "stem": "The diagram shows all the members of $U$.\n\n[[venn A B | 2, 6 | 5, 9 | 1, 4, 7 | 8]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "List $B$ and $A'$.",
     "sol": [
      {
       "p": "$B$ has two regions. $A'$ has the regions outside the left circle."
      },
      {
       "w": "$B = \\{1, 4, 5, 7, 9\\}$",
       "r": "Take the overlap and the part in $B$ only.",
       "m": "A1",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         "two regions of $B$"
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "w": "$A' = \\{1, 4, 7, 8\\}$",
       "r": "Take the part in $B$ only and the outside.",
       "m": "A1",
       "rules": [
        [
         "Complement of a set",
         "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
         "$A'$"
        ]
       ],
       "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
      },
      {
       "k": "$A$ and its complement share out all the members: $n(A) + n(A') = 4 + 4 = 8 = n(U)$."
      }
     ],
     "ans": "$B = \\{1, 4, 5, 7, 9\\}$, $A' = \\{1, 4, 7, 8\\}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "List $A \\cup B'$.",
     "sol": [
      {
       "p": "Take $A$, then add anything outside $B$ that is new."
      },
      {
       "w": "$A = \\{2, 5, 6, 9\\}$ and $B' = \\{2, 6, 8\\}$",
       "r": "List each set.",
       "m": "M1",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "$A \\cup B'$"
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "w": "$\\{2, 5, 6, 8, 9\\}$",
       "r": "Join the lists.",
       "m": "A1"
      },
      {
       "k": "The members left out, $1$, $4$ and $7$, are exactly those in $B$ only."
      }
     ],
     "ans": "$\\{2, 5, 6, 8, 9\\}$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Write the set $\\{1, 4, 7\\}$ in set notation, using $A$ and $B$.",
     "sol": [
      {
       "p": "Find the region where these members are."
      },
      {
       "w": "$A' \\cap B$",
       "r": "Not in $A$, and in $B$.",
       "m": "A1",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "$A' \\cap B$"
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "k": "$5$ is in $B$ too, but it is also in $A$, so it is left out as it should be."
      }
     ],
     "ans": "$A' \\cap B$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "t8-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Two places to visit",
   "stem": "$100$ tourists are asked about two places. $52$ visited the temple ($T$), $40$ visited the museum ($M$) and $23$ visited neither.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Draw a Venn diagram with the number in each region.",
     "sol": [
      {
       "p": "Find the overlap from the total inside the circles."
      },
      {
       "w": "$100 - 23 = 77$ visited at least one",
       "r": "Take away \"neither\".",
       "m": "M1",
       "rules": [
        [
         "Complement of a set",
         "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
         "$n(U) = 100$"
        ]
       ],
       "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
      },
      {
       "w": "$52 + 40 - 77 = 15$ visited both",
       "r": "The sum counts them twice.",
       "m": "A1",
       "rules": [
        [
         "Size of a union",
         "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
         "$n(T) = 52$, $n(M) = 40$, $n(T \\cup M) = 77$"
        ]
       ],
       "y": "Adding the two sizes counts the overlap twice, so take it away once."
      },
      {
       "w": "[[venn T M | 37 | 15 | 25 | 23]]",
       "r": "$52 - 15 = 37$ and $40 - 15 = 25$.",
       "m": "A1"
      },
      {
       "k": "Adding the regions gives all the tourists: $37 + 15 + 25 + 23 = 100$."
      }
     ],
     "ans": "Regions $37$, $15$, $25$ and $23$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "One tourist is chosen at random. Find the probability that this tourist visited exactly one of the places.",
     "sol": [
      {
       "p": "Use the two regions outside the overlap."
      },
      {
       "w": "$37 + 25 = 62$",
       "r": "Add the two \"only\" regions.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{62}{100} = 0.62$",
       "r": "Divide by everyone who was asked.",
       "m": "A1",
       "rules": [
        [
         "Probability",
         "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
         "$n(A) = 62$, $n(\\text{total}) = 100$"
        ]
       ],
       "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
      },
      {
       "k": "The other tourists are $15 + 23 = 38$, and $0.62 + 0.38 = 1$."
      }
     ],
     "ans": "$0.62$"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Buttons that fall",
   "stem": "A button can land with its flat side up or down. In a class, each student drops one button $25$ times. The graph shows the proportion of \"flat side up\" for all drops together.\n\n[[scatter 0 600 100 0.2 0.7 0.1 | dots 25,0.56 50,0.48 75,0.44 100,0.46 150,0.4 200,0.427 250,0.42 300,0.41 350,0.417 400,0.413 450,0.42 500,0.414 550,0.416 600,0.415 | xl Number of drops | yl Proportion flat side up]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe how the proportion changes.",
     "sol": [
      {
       "p": "Compare the left part of the graph with the right part."
      },
      {
       "w": "At first the proportion jumps, from $0.56$ down to $0.40$",
       "r": "Describe the first drops.",
       "m": "A1"
      },
      {
       "w": "After about $300$ drops it stays close to $0.41$ or $0.42$",
       "r": "Describe the later drops.",
       "m": "A1",
       "rules": [
        [
         "Law of large numbers",
         "with more and more trials, the proportion gets closer to the probability",
         ""
        ]
       ],
       "y": "Early streaks are not paid back. They only count for less and less among many trials."
      },
      {
       "k": "One new drop changes a proportion of $25$ drops a lot, but hardly changes one of $600$."
      }
     ],
     "ans": "It jumps at first and then settles near $0.415$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "After $600$ drops, $249$ had the flat side up. Estimate the probability.",
     "sol": [
      {
       "p": "Use all the drops."
      },
      {
       "w": "$\\dfrac{249}{600} = 0.415$",
       "r": "Divide by the number of drops.",
       "m": "A1",
       "rules": [
        [
         "Estimate from trials",
         "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
         ""
        ]
       ],
       "y": "The proportion in many trials is close to the long-run proportion."
      },
      {
       "k": "This is the height of the last point."
      }
     ],
     "ans": "$0.415$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Nan's own $25$ drops gave $0.56$. Nan says, \"Our class made a mistake.\" Reply.",
     "sol": [
      {
       "p": "Think about how much a proportion can change in $25$ drops."
      },
      {
       "w": "$0.56$ is $14$ of $25$ drops, and about $10$ were expected",
       "r": "Compare the counts.",
       "m": "A1"
      },
      {
       "w": "A difference of about $4$ in such a small number of drops can happen by chance",
       "r": "Reply to Nan.",
       "m": "R1",
       "rules": [
        [
         "Long-run proportion",
         "a probability is the proportion of times an event happens over many, many trials",
         ""
        ]
       ],
       "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
      },
      {
       "k": "$0.415 \\times 25 = 10.375$."
      }
     ],
     "ans": "No mistake is needed; $25$ drops vary a lot"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Days until delivery",
   "stem": "The table shows the probability for the number of days until a package comes.\n\n| Days ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$ or more\n| Probability ¦ $0.12$ ¦ $0.33$ ¦ $0.28$ ¦ $0.16$ ¦ $h$",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Find $h$.",
     "sol": [
      {
       "p": "All the probabilities together make $1$."
      },
      {
       "w": "$h = 1 - (0.12 + 0.33 + 0.28 + 0.16) = 0.11$",
       "r": "Subtract the known values from $1$.",
       "m": "A1",
       "rules": [
        [
         "Probability distribution",
         "every probability is from $0$ to $1$, and all of them add to $1$",
         ""
        ]
       ],
       "y": "Exactly one of the listed values happens each time, so the chances share out the whole."
      },
      {
       "k": "$0.89 + 0.11$ is $1$."
      }
     ],
     "ans": "$h = 0.11$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a package comes within $3$ days.",
     "sol": [
      {
       "p": "\"Within $3$ days\" means $1$, $2$ or $3$ days."
      },
      {
       "w": "$0.12 + 0.33 + 0.28$",
       "r": "Add the first three values.",
       "m": "M1",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "w": "$= 0.73$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "The other packages need $4$ days or more: $0.16 + 0.11 = 0.27$."
      }
     ],
     "ans": "$0.73$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The company sends $2500$ packages. How many do you expect to need $4$ days or more?",
     "sol": [
      {
       "p": "Find the probability first, then use the long run."
      },
      {
       "w": "$0.16 + 0.11 = 0.27$",
       "r": "Add the last two values.",
       "m": "M1",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         ""
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "w": "$0.27 \\times 2500 = 675$",
       "r": "Take this proportion of the packages.",
       "m": "A1",
       "rules": [
        [
         "Long-run proportion",
         "a probability is the proportion of times an event happens over many, many trials",
         ""
        ]
       ],
       "y": "Single results cannot be predicted, but their proportion settles down as the trials go on."
      },
      {
       "k": "A quarter of $2500$ is $625$, and $27\\%$ is a little more."
      }
     ],
     "ans": "$675$ packages"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Two problems with a car",
   "stem": "For used cars at a dealer, $P(\\text{scratch}) = 0.42$, $P(\\text{worn tires}) = 0.25$ and $P(\\text{scratch or worn tires}) = 0.52$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that a car has both problems.",
     "sol": [
      {
       "p": "Three of the four numbers in the addition rule are known."
      },
      {
       "w": "$0.52 = 0.42 + 0.25 - P(\\text{both})$",
       "r": "Put the values into the rule.",
       "m": "M1",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         ""
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "w": "$P(\\text{both}) = 0.15$",
       "r": "Solve for the overlap.",
       "m": "A1"
      },
      {
       "k": "It is less than both $0.42$ and $0.25$, as an overlap must be."
      }
     ],
     "ans": "$0.15$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Draw a Venn diagram.",
     "sol": [
      {
       "p": "Fill the overlap from (a), then the two sides, then the outside."
      },
      {
       "w": "Scratch only: $0.27$, tires only: $0.10$, neither: $0.48$",
       "r": "Subtract $0.15$ from each event, and $0.52$ from $1$.",
       "m": "M1",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         ""
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "w": "[[venn Scratch Tires | 0.27 | 0.15 | 0.1 | 0.48]]",
       "r": "Write in the probabilities.",
       "m": "A1"
      },
      {
       "k": "$0.27 + 0.15 + 0.10 + 0.48$ is $1$."
      }
     ],
     "ans": "Regions $0.27$, $0.15$, $0.10$ and $0.48$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A buyer accepts at most one of the two problems. Find the probability that a car is fine for this buyer.",
     "sol": [
      {
       "p": "\"At most one\" leaves out only the overlap."
      },
      {
       "w": "$1 - 0.15$",
       "r": "Take the opposite of \"both\".",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         ""
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$= 0.85$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Adding the other three regions gives $0.27 + 0.10 + 0.48 = 0.85$."
      }
     ],
     "ans": "$0.85$"
    }
   ],
   "marks": 6,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Subjects and homework",
   "stem": "A school asks $180$ students which homework they do first.\n\n| ¦ Math ¦ English ¦ Science ¦ Total\n| Grade 8 ¦ $42$ ¦ $30$ ¦ $12$ ¦ $84$\n| Grade 9 ¦ $33$ ¦ $27$ ¦ $36$ ¦ $96$\n| Total ¦ $75$ ¦ $57$ ¦ $48$ ¦ $180$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $P(\\text{Math} \\mid \\text{Grade 8})$ and say what it means.",
     "sol": [
      {
       "p": "Grade 8 is the condition, so use its row."
      },
      {
       "w": "$\\dfrac{42}{84} = 0.5$",
       "r": "Divide by the row total.",
       "m": "A1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "Half of the Grade 8 students do Math first",
       "r": "Say it in context.",
       "m": "A1"
      },
      {
       "k": "The other two values of the row, $30$ and $12$, also add to $42$."
      }
     ],
     "ans": "$0.5$: half of the Grade 8 students do Math first"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $P(\\text{Grade 9} \\mid \\text{Science})$.",
     "sol": [
      {
       "p": "Science is the condition now, so use its column."
      },
      {
       "w": "$\\dfrac{36}{48}$",
       "r": "Divide by the column total.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.75$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "The other $12$ of the $48$ students are in Grade 8."
      }
     ],
     "ans": "$0.75$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A student does not do Math first. Find the probability that this student is in Grade 9, to $3$ significant figures.",
     "sol": [
      {
       "p": "The new whole is English and Science together."
      },
      {
       "w": "$\\dfrac{27 + 36}{57 + 48} = \\dfrac{63}{105}$",
       "r": "Add the two columns.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.600$",
       "r": "Work it out. The value is exact.",
       "m": "A1"
      },
      {
       "k": "In Grade 8 there are $30 + 12 = 42$ such students, and $\\dfrac{42}{105} = 0.4$."
      }
     ],
     "ans": "$0.600$"
    }
   ],
   "marks": 6,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-f10",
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
    10
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Two doctors",
   "stem": "A clinic has two doctors. $55\\%$ of the patients see Dr. Lin, the others see Dr. Suda. $12\\%$ of Dr. Lin's patients and $20\\%$ of Dr. Suda's patients come back within a week.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Draw a tree diagram.",
     "sol": [
      {
       "p": "First branch: the doctor. Second branch: does the patient come back?"
      },
      {
       "w": "Dr. Suda: $0.45$. Not back: $0.88$ and $0.80$",
       "r": "Each pair of branches makes $1$.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         ""
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "[[tree Lin 0.55 > Back 0.12, Not_back 0.88 | Suda 0.45 > Back 0.2, Not_back 0.8]]",
       "r": "Write the values on the branches.",
       "m": "A1"
      },
      {
       "k": "The second branches differ, so \"doctor\" and \"back\" are not independent."
      }
     ],
     "ans": "A tree with $0.55, 0.45$, then $0.12, 0.88$ and $0.20, 0.80$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a patient comes back within a week.",
     "sol": [
      {
       "p": "Two paths end in \"back\"."
      },
      {
       "w": "$0.55 \\times 0.12 + 0.45 \\times 0.20$",
       "r": "Multiply along the paths and add.",
       "m": "M1",
       "rules": [
        [
         "Paths of a tree diagram",
         "multiply along a path, add the paths that count",
         ""
        ]
       ],
       "y": "Along a path all steps happen, and different paths cannot happen together."
      },
      {
       "w": "$= 0.066 + 0.09 = 0.156$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "The mean of $12\\%$ and $20\\%$ is $16\\%$. The result is a bit less, since Dr. Lin has more patients."
      }
     ],
     "ans": "$0.156$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A patient comes back. Find the probability that this patient saw Dr. Lin, to $3$ significant figures.",
     "sol": [
      {
       "p": "\"Back\" is known. Take the share of Dr. Lin's path."
      },
      {
       "w": "$\\dfrac{0.066}{0.156}$",
       "r": "Divide the path by the answer to (b).",
       "m": "M1",
       "rules": [
        [
         "Conditional probability rule",
         "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
         ""
        ]
       ],
       "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
      },
      {
       "w": "$= 0.423$ $(0.423076\\ldots)$",
       "r": "Work it out and round.",
       "m": "A1"
      },
      {
       "k": "It is lower than $0.55$, because Dr. Lin's patients come back less often."
      }
     ],
     "ans": "$0.423$"
    }
   ],
   "marks": 6,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-f12",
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
    12
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-f13",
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
    13
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-f14",
   "type": "frq",
   "level": "Multistage",
   "title": "Three news sources",
   "stem": "$200$ adults are asked where they get their news. The Venn diagram shows how many use television ($T$), radio ($R$) and the internet ($I$).\n\n[[venn T R I | 38 | 12 | 56 | 14 | 30 | 8 | 18 | 24]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $n(T)$ and $n(T \\cap I)$.",
     "sol": [
      {
       "p": "A whole circle has four regions, and the overlap of two circles has two."
      },
      {
       "w": "$n(T) = 38 + 14 + 30 + 18 = 100$",
       "r": "Add the four regions in circle $T$.",
       "m": "A1",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         "the regions inside $T$"
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "w": "$n(T \\cap I) = 30 + 18 = 48$",
       "r": "Include the middle.",
       "m": "A1"
      },
      {
       "k": "The regions outside $T$ are $12 + 56 + 8 + 24 = 100$, the other half of the adults."
      }
     ],
     "ans": "$100$ and $48$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that an adult chosen at random uses the internet or the radio.",
     "sol": [
      {
       "p": "Find the adults who use neither of these two, then take the complement."
      },
      {
       "w": "not in $I$ and not in $R$: $38 + 24 = 62$",
       "r": "These use only television or nothing.",
       "m": "M1"
      },
      {
       "w": "$1 - \\dfrac{62}{200} = 0.69$",
       "r": "Take the complement.",
       "m": "A1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "$P(\\text{not } A) = \\dfrac{62}{200}$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "k": "Adding the regions directly gives $12 + 56 + 14 + 30 + 8 + 18 = 138$, and $\\dfrac{138}{200} = 0.69$."
      }
     ],
     "ans": "$0.69$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Describe the group of $14$ adults in words and in set notation.",
     "sol": [
      {
       "p": "Find the circles that this region is in, and the one it is not in."
      },
      {
       "w": "They use television and radio, but not the internet",
       "r": "Check the three circles.",
       "m": "A1"
      },
      {
       "w": "$T \\cap R \\cap I'$",
       "r": "Write \"not\" as a complement.",
       "m": "A1",
       "rules": [
        [
         "Union and intersection",
         "$A \\cup B$ is in $A$ or $B$ or both; $A \\cap B$ is in both",
         "three conditions joined by \"and\""
        ]
       ],
       "y": "On a number line the union covers everything shaded, and the intersection covers only the overlap."
      },
      {
       "k": "With the $18$ in the middle, $n(T \\cap R) = 32$, so the $14$ are only a part of $T \\cap R$."
      }
     ],
     "ans": "Television and radio but not the internet: $T \\cap R \\cap I'$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Are \"uses the radio\" and \"uses television\" mutually exclusive for this group? Give a reason.",
     "sol": [
      {
       "p": "Mutually exclusive events cannot happen together. Look at the overlap."
      },
      {
       "w": "$n(T \\cap R) = 14 + 18 = 32$",
       "r": "Some adults use both.",
       "m": "M1"
      },
      {
       "w": "No, because the overlap is not empty",
       "r": "$P(T \\cap R) = 0.16$, not $0$.",
       "m": "A1",
       "rules": [
        [
         "Mutually exclusive events",
         "$P(A \\cap B) = 0$",
         "$P(T \\cap R) = \\dfrac{32}{200}$"
        ]
       ],
       "y": "The two events cannot happen in the same trial, so there is nothing in the overlap."
      },
      {
       "k": "The two circles share a region with people in it, which cannot happen for mutually exclusive events."
      }
     ],
     "ans": "No, $32$ adults use both"
    }
   ],
   "marks": 8,
   "pages": [
    4,
    5,
    8
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-f15",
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
    5,
    9,
    10
   ],
   "calc": true
  },
  {
   "id": "t8-b-s-f16",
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
    11,
    12
   ],
   "calc": true
  }
 ]
};
