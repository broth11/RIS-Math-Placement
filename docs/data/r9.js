window.UNITS=window.UNITS||{};
window.UNITS.r9={
 "id": "r9",
 "no": 9,
 "title": "Probability",
 "pages": [
  {
   "n": 1,
   "title": "Sets and set notation",
   "skills": "8.09, 8.10, 8.12",
   "topic": "Sets",
   "uses": [],
   "goal": "List the members of sets, and use the symbols for \"in\", \"and\", \"or\" and \"not\".",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r9-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$A = \\{2, 5, 9\\}$. Which statement is true?",
     "opts": [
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
      },
      {
       "t": "$\\{5\\} \\in A$",
       "fb": "$\\{5\\}$ is a set. It is a subset of $A$, not a member.",
       "ok": false,
       "y": "Used the member sign for a subset."
      },
      {
       "t": "$5 \\subseteq A$",
       "fb": "$\\subseteq$ links two sets, and $5$ is a number.",
       "ok": false,
       "y": "Used the subset sign for a member."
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
     "id": "r9-p1-m2",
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
       "t": "$7$",
       "fb": "$3$ and $5$ are in both sets and are listed once.",
       "ok": false,
       "y": "Added $4$ and $3$ and counted the overlap twice."
      },
      {
       "t": "$5$",
       "fb": "The union is $\\{1, 3, 4, 5, 7\\}$.",
       "ok": true
      },
      {
       "t": "$2$",
       "fb": "That is $n(A \\cap B)$.",
       "ok": false,
       "y": "Found the intersection."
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
     "id": "r9-p1-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$U$ is the set of all students in a school, and $G$ is the set of students who wear glasses. What is $G'$?",
     "opts": [
      {
       "t": "The students who wear glasses and are in $U$",
       "fb": "This is $G$ itself.",
       "ok": false,
       "y": "Read the mark as \"also in $U$\"."
      },
      {
       "t": "The students who do not wear glasses",
       "fb": "The complement is everything in $U$ outside $G$.",
       "ok": true
      },
      {
       "t": "The empty set",
       "fb": "This happens only if every student wears glasses.",
       "ok": false,
       "y": "Took the complement for \"nothing\"."
      },
      {
       "t": "Everyone in the world who does not wear glasses",
       "fb": "Only members of $U$ count.",
       "ok": false,
       "y": "Forgot the universal set."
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
     "id": "r9-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which statement is true for every pair of sets $A$ and $B$?",
     "opts": [
      {
       "t": "$(A \\cup B) \\subseteq A$",
       "fb": "$B$ can have members that are not in $A$.",
       "ok": false,
       "y": "Swapped union and intersection."
      },
      {
       "t": "$(A \\cap B) \\subseteq A$",
       "fb": "Anything in both sets is in $A$.",
       "ok": true
      },
      {
       "t": "$n(A \\cup B) = n(A) + n(B)$",
       "fb": "The overlap is counted twice.",
       "ok": false,
       "y": "Added without looking at the overlap."
      },
      {
       "t": "$A \\cap B = \\emptyset$",
       "fb": "This is true only when the sets share nothing.",
       "ok": false,
       "y": "Thought that two sets are always separate."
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
     "id": "r9-p1-f1",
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
     "id": "r9-p1-f2",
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
     "id": "r9-p1-f3",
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
   "title": "Venn diagrams",
   "skills": "8.05, 8.06, 8.07",
   "topic": "Sets",
   "uses": [
    1
   ],
   "goal": "Read, shade and fill in Venn diagrams with two and three sets, and use them to solve problems.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r9-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which set is shaded?\n\n[[venn A B | shade 10]]",
     "opts": [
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
      },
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
     "id": "r9-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which part of the diagram is **not** in $A' \\cup B$?\n\n[[venn A B | p | q | r | s]]",
     "opts": [
      {
       "t": "$p$",
       "fb": "These points are in $A$ and not in $B$.",
       "ok": true
      },
      {
       "t": "$s$",
       "fb": "These points are in $A'$, which is enough.",
       "ok": false,
       "y": "Looked only inside the circles."
      },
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
     "id": "r9-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In a class of $30$ students, $18$ play a sport, $12$ play an instrument and $7$ do both. How many play a sport only?",
     "opts": [
      {
       "t": "$18$",
       "fb": "Some of these also play an instrument.",
       "ok": false,
       "y": "Used the whole circle."
      },
      {
       "t": "$11$",
       "fb": "Take the $7$ who do both away from the $18$.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "These play an instrument only.",
       "ok": false,
       "y": "Found the other region."
      },
      {
       "t": "$6$",
       "fb": "Those who do both must be subtracted, not all $12$.",
       "ok": false,
       "y": "Subtracted the whole second group."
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
     "id": "r9-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$30$ students were asked about two games. $18$ play the first, $14$ play the second and $5$ play neither. How many play both?",
     "opts": [
      {
       "t": "$7$",
       "fb": "$25$ students play at least one game, and $18 + 14 - 25 = 7$.",
       "ok": true
      },
      {
       "t": "$12$",
       "fb": "This is $30 - 18$.",
       "ok": false,
       "y": "Found the students who do not play the first game."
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
     "id": "r9-p2-f1",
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
     "id": "r9-p2-f2",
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
     "id": "r9-p2-f3",
     "type": "frq",
     "level": "Advanced",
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
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "Two-way tables",
   "skills": "8.01, 8.02, 8.03, 8.04",
   "topic": "Sets",
   "uses": [],
   "goal": "Complete a two-way table and read \"and\", \"or\" and \"not\" probabilities from it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r9-p3-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "A two-way table shows which of $60$ people have a car and which have a bike. $25$ have a car, $32$ have a bike and $9$ have both. How do you find the number with a car but no bike?",
     "opts": [
      {
       "t": "$32 - 25$",
       "fb": "These two totals do not make one row.",
       "ok": false,
       "y": "Subtracted two row or column totals."
      },
      {
       "t": "$60 - 25$",
       "fb": "This gives the people with no car.",
       "ok": false,
       "y": "Used the total of the wrong group."
      },
      {
       "t": "$25 - 9$",
       "fb": "Take the people with both away from all the people with a car.",
       "ok": true
      },
      {
       "t": "$25 + 9$",
       "fb": "The $9$ people are already among the $25$.",
       "ok": false,
       "y": "Added in place of subtracting."
      }
     ],
     "sol": [
      {
       "p": "Look at the row for \"car\". Its two cells must add to $25$."
      },
      {
       "w": "$25 - 9 = 16$",
       "r": "The row total minus the cell you know.",
       "rules": [
        [
         "Two-way table totals",
         "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
         "$9 + 16 = 25$"
        ]
       ],
       "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
      },
      {
       "k": "$9$ people with both and $16$ with only a car make $25$ with a car."
      }
     ],
     "marks": 1
    },
    {
     "id": "r9-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The table shows $100$ students.\n\n| ¦ Walks ¦ Does not walk ¦ Total\n| Grade 9 ¦ $18$ ¦ $32$ ¦ $50$\n| Grade 10 ¦ $22$ ¦ $28$ ¦ $50$\n| Total ¦ $40$ ¦ $60$ ¦ $100$\n\nOne student is chosen at random. What is $P(\\text{Grade 9} \\cap \\text{walks})$?",
     "opts": [
      {
       "t": "$0.90$",
       "fb": "This adds two totals. The word \"and\" needs one cell.",
       "ok": false,
       "y": "Added the two groups."
      },
      {
       "t": "$0.36$",
       "fb": "This divides by the $50$ students in Grade 9.",
       "ok": false,
       "y": "Used a row total in place of the whole table."
      },
      {
       "t": "$0.45$",
       "fb": "This divides by the $40$ students who walk.",
       "ok": false,
       "y": "Used a column total in place of the whole table."
      },
      {
       "t": "$0.18$",
       "fb": "$18$ of the $100$ students are in both groups.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "\"And\" means both things at once. Find the cell where the row and the column meet."
      },
      {
       "w": "$\\dfrac{18}{100} = 0.18$",
       "r": "Divide the cell by all the students.",
       "rules": [
        [
         "Probability",
         "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
         "$18$ of $100$ students"
        ]
       ],
       "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
      },
      {
       "k": "The four inside cells give $0.18 + 0.32 + 0.22 + 0.28 = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r9-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In a group of $50$ people, $20$ play chess, $15$ play cards and $6$ play both. A student says, \"$35$ people play chess or cards.\" What is the correct number?",
     "opts": [
      {
       "t": "$23$",
       "fb": "Subtract the overlap only once.",
       "ok": false,
       "y": "Subtracted the overlap twice."
      },
      {
       "t": "$29$",
       "fb": "The $6$ people who play both were counted two times.",
       "ok": true
      },
      {
       "t": "$41$",
       "fb": "Subtract the overlap once; do not add it.",
       "ok": false,
       "y": "Added the overlap again."
      },
      {
       "t": "$35$",
       "fb": "This counts the people with both games twice.",
       "ok": false,
       "y": "Added the two groups only."
      }
     ],
     "sol": [
      {
       "p": "\"Or\" includes the people who play both, but each person counts once."
      },
      {
       "w": "$20 + 15 - 6 = 29$",
       "r": "Take the overlap away once.",
       "rules": [
        [
         "Size of a union",
         "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
         "$20 + 15 - 6$"
        ]
       ],
       "y": "Adding the two sizes counts the overlap twice, so take it away once."
      },
      {
       "k": "Only chess $14$, only cards $9$ and both $6$: $14 + 9 + 6 = 29$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r9-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A two-way table shows $P(\\text{glasses}) = 0.35$ for a class. What is $P(\\text{glasses}')$?",
     "opts": [
      {
       "t": "$0.65$",
       "fb": "Everyone else does not wear glasses.",
       "ok": true
      },
      {
       "t": "$0.35$",
       "fb": "This is the probability of the event itself.",
       "ok": false,
       "y": "Ignored the symbol for \"not\"."
      },
      {
       "t": "It cannot be found without the table",
       "fb": "The two probabilities add to $1$.",
       "ok": false,
       "y": "Did not use the complement."
      },
      {
       "t": "$-0.35$",
       "fb": "A probability cannot be negative.",
       "ok": false,
       "y": "Changed the sign for \"not\"."
      }
     ],
     "sol": [
      {
       "p": "The mark after the event means \"not\"."
      },
      {
       "w": "$1 - 0.35 = 0.65$",
       "r": "The two events cover the whole class.",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "$P(A) = 0.35$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "k": "In a class of $20$, $7$ wear glasses and $13$ do not, and $\\dfrac{13}{20} = 0.65$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r9-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Breakfast",
     "stem": "A school asks $80$ students if they had breakfast and if they came by bus.\n\n| ¦ Breakfast ¦ No breakfast ¦ Total\n| Bus ¦ $30$ ¦ ? ¦ $44$\n| No bus ¦ ? ¦ $10$ ¦ ?\n| Total ¦ ? ¦ ? ¦ $80$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Complete the table.",
       "sol": [
        {
         "p": "Look for a row or a column with only one missing number."
        },
        {
         "w": "Bus row: $44 - 30 = 14$",
         "r": "The two cells add to $44$.",
         "m": "A1",
         "rules": [
          [
           "Two-way table totals",
           "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
           "row total $44$"
          ]
         ],
         "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
        },
        {
         "w": "No bus: total $80 - 44 = 36$, so the missing cell is $36 - 10 = 26$",
         "r": "Use the last column first.",
         "m": "A1"
        },
        {
         "w": "Column totals: $30 + 26 = 56$ and $14 + 10 = 24$",
         "r": "Add down each column.",
         "m": "A1"
        },
        {
         "k": "The column totals add to $56 + 24 = 80$."
        }
       ],
       "ans": "Bus: $30, 14, 44$. No bus: $26, 10, 36$. Total: $56, 24, 80$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "One student is chosen at random. Find the probability that the student had breakfast.",
       "sol": [
        {
         "p": "Use the total of the breakfast column."
        },
        {
         "w": "$\\dfrac{56}{80}$",
         "r": "$56$ of the $80$ students.",
         "m": "M1",
         "rules": [
          [
           "Probability",
           "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
           "$56$ of $80$ equally likely students"
          ]
         ],
         "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
        },
        {
         "w": "$\\dfrac{7}{10} = 0.7$",
         "r": "Write the fraction in simplest form.",
         "m": "A1"
        },
        {
         "k": "The probability of no breakfast is $\\dfrac{24}{80} = 0.3$, and $0.7 + 0.3 = 1$."
        }
       ],
       "ans": "$0.7$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r9-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A pet survey",
     "stem": "In a group of $90$ people, $38$ have a dog ($D$), $27$ have a cat ($C$) and $12$ have both.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show this in a two-way table.",
       "sol": [
        {
         "p": "Put in the numbers you know: two totals, the overlap and the total for everyone."
        },
        {
         "w": "Dog row: $12$ with a cat and $38 - 12 = 26$ without",
         "r": "The row total is $38$.",
         "m": "A1",
         "rules": [
          [
           "Two-way table totals",
           "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
           "$12 + 26 = 38$"
          ]
         ],
         "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
        },
        {
         "w": "No dog, cat: $27 - 12 = 15$",
         "r": "The column total is $27$.",
         "m": "A1"
        },
        {
         "w": "Neither: $90 - 38 - 15 = 37$",
         "r": "Everyone else.",
         "m": "A1"
        },
        {
         "w": "Dog: $12$, $26$, total $38$. No dog: $15$, $37$, total $52$",
         "r": "Write the columns \"cat\", \"no cat\" and the total.",
         "m": ""
        },
        {
         "k": "The four cells add to $12 + 26 + 15 + 37 = 90$."
        }
       ],
       "ans": "Dog: $12$ (cat), $26$ (no cat). No dog: $15$ (cat), $37$ (no cat)"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A person is chosen at random. Find $P(D \\cup C)$.",
       "sol": [
        {
         "p": "\"Or\" includes three of the four cells."
        },
        {
         "w": "$12 + 26 + 15 = 53$",
         "r": "Dog, cat, or both.",
         "m": "M1",
         "rules": [
          [
           "Size of a union",
           "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
           "$38 + 27 - 12 = 53$"
          ]
         ],
         "y": "Adding the two sizes counts the overlap twice, so take it away once."
        },
        {
         "w": "$\\dfrac{53}{90} = 0.589$",
         "r": "Divide by everyone.",
         "m": "A1"
        },
        {
         "k": "The other cell gives $\\dfrac{37}{90} = 0.411$, and $0.589 + 0.411 = 1$."
        }
       ],
       "ans": "$\\dfrac{53}{90}$, about $0.589$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $P(D' \\cap C)$ and say in words what it means.",
       "sol": [
        {
         "p": "Read the mark first: $D'$ means \"no dog\"."
        },
        {
         "w": "$\\dfrac{15}{90} = \\dfrac16$",
         "r": "The cell \"no dog\" and \"cat\".",
         "m": "A1",
         "rules": [
          [
           "Complement of a set",
           "$A'$ is everything in $U$ that is not in $A$, so $n(A') = n(U) - n(A)$",
           "$D'$: people without a dog"
          ]
         ],
         "y": "Each member of $U$ is either in $A$ or not in $A$, so the two groups fill $U$."
        },
        {
         "w": "The probability that a person has a cat but no dog",
         "r": "Say both parts.",
         "m": "A1"
        },
        {
         "k": "Of the $27$ people with a cat, $12$ also have a dog, and $27 - 12 = 15$."
        }
       ],
       "ans": "$\\dfrac16$: a person has a cat but no dog"
      }
     ],
     "marks": 7
    },
    {
     "id": "r9-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An unknown in a table",
     "stem": "A cinema records $120$ tickets. Some cells are written with $x$.\n\n| ¦ Child ¦ Adult ¦ Total\n| Afternoon ¦ $2x$ ¦ $x + 6$ ¦ ?\n| Evening ¦ $15$ ¦ $3x - 9$ ¦ ?\n| Total ¦ ? ¦ ? ¦ $120$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $x$.",
       "sol": [
        {
         "p": "The four inside cells add to all the tickets."
        },
        {
         "w": "$2x + (x + 6) + 15 + (3x - 9) = 120$",
         "r": "Add the four cells.",
         "m": "M1",
         "rules": [
          [
           "Two-way table totals",
           "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
           "total $120$"
          ]
         ],
         "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
        },
        {
         "w": "$6x + 12 = 120$",
         "r": "Collect like terms.",
         "m": "M1"
        },
        {
         "w": "$x = 18$",
         "r": "Subtract $12$, then divide by $6$.",
         "m": "A1"
        },
        {
         "k": "The cells are $36, 24, 15, 45$, and they add to $120$."
        }
       ],
       "ans": "$x = 18$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A ticket is chosen at random. Find the probability that it is for an adult or for the evening.",
       "sol": [
        {
         "p": "Use every cell in the adult column or in the evening row."
        },
        {
         "w": "$24 + 45 + 15 = 84$",
         "r": "The adult-evening cell counts once.",
         "m": "M1",
         "rules": [
          [
           "Size of a union",
           "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
           "adults $69$, evening $60$, both $45$"
          ]
         ],
         "y": "Adding the two sizes counts the overlap twice, so take it away once."
        },
        {
         "w": "$\\dfrac{84}{120} = 0.7$",
         "r": "Divide by all tickets.",
         "m": "A1"
        },
        {
         "k": "Only the child-afternoon cell is left out: $\\dfrac{36}{120} = 0.3$, and $1 - 0.3 = 0.7$."
        }
       ],
       "ans": "$0.7$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Next week the cinema expects $400$ tickets. How many of them should be for children, if the pattern is the same?",
       "sol": [
        {
         "p": "Find the proportion of child tickets, then use it for $400$."
        },
        {
         "w": "$P(\\text{child}) = \\dfrac{36 + 15}{120} = 0.425$",
         "r": "Child column.",
         "m": "M1",
         "rules": [
          [
           "Expected number",
           "$n \\times P(A)$",
           "$n = 400$, $p = 0.425$"
          ]
         ],
         "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
        },
        {
         "w": "$400 \\times 0.425 = 170$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "$400$ is $\\dfrac{10}{3}$ of $120$, and $\\dfrac{10}{3} \\times 51 = 170$."
        }
       ],
       "ans": "$170$ tickets"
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
   "title": "Sample spaces",
   "skills": "8.13, 8.14, 8.15, 8.43",
   "topic": "Chance",
   "uses": [],
   "goal": "List all the outcomes in a list, a table or a tree, and find probabilities when they are equally likely.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r9-p4-m1",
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
       "t": "$\\dfrac14$",
       "fb": "Both orders count.",
       "ok": false,
       "y": "Counted HT but not TH."
      },
      {
       "t": "$\\dfrac13$",
       "fb": "The three results are not equally likely.",
       "ok": false,
       "y": "Used \"two heads\", \"two tails\" and \"one of each\" as equally likely."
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
     "id": "r9-p4-m2",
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
       "t": "$\\dfrac{4}{11}$",
       "fb": "The $11$ sums are not equally likely.",
       "ok": false,
       "y": "Counted the sums $9, 10, 11, 12$ among $11$ possible sums."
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
     "id": "r9-p4-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A coin is tossed and a fair die is rolled. How many outcomes are in the sample space?",
     "opts": [
      {
       "t": "$12$",
       "fb": "Each of the $2$ sides of the coin goes with each of the $6$ numbers.",
       "ok": true
      },
      {
       "t": "$6$",
       "fb": "This counts the die only.",
       "ok": false,
       "y": "Left out the coin."
      },
      {
       "t": "$8$",
       "fb": "Multiply the numbers of choices; do not add them.",
       "ok": false,
       "y": "Added $2$ and $6$."
      },
      {
       "t": "$36$",
       "fb": "That is for two dice.",
       "ok": false,
       "y": "Used the sample space of two dice."
      }
     ],
     "sol": [
      {
       "p": "Make a list in an order: first all outcomes with heads, then all with tails."
      },
      {
       "w": "heads with $1, 2, 3, 4, 5, 6$ and tails with $1, 2, 3, 4, 5, 6$",
       "r": "Two rows with six outcomes each.",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$2 \\times 6 = 12$"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "The list has two rows of six, which is $12$ outcomes."
      }
     ],
     "marks": 1
    },
    {
     "id": "r9-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A fair die is rolled $90$ times. How many times do you expect a number greater than $4$?",
     "opts": [
      {
       "t": "$60$",
       "fb": "This is for the numbers $1$ to $4$.",
       "ok": false,
       "y": "Found the opposite event."
      },
      {
       "t": "$15$",
       "fb": "This is for one number only.",
       "ok": false,
       "y": "Used $\\dfrac16$."
      },
      {
       "t": "$30$",
       "fb": "The probability is $\\dfrac26$, and $\\dfrac26 \\times 90 = 30$.",
       "ok": true
      },
      {
       "t": "$45$",
       "fb": "Three numbers would give half. Only $5$ and $6$ are greater than $4$.",
       "ok": false,
       "y": "Included $4$."
      }
     ],
     "sol": [
      {
       "p": "Find the probability for one roll, then multiply by the number of rolls."
      },
      {
       "w": "$P(5 \\text{ or } 6) = \\dfrac26 = \\dfrac13$",
       "r": "Two of six equally likely numbers.",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         "$2$ of $6$"
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "w": "$90 \\times \\dfrac13 = 30$",
       "r": "Multiply by the number of rolls.",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$n = 90$, $p = \\dfrac13$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "k": "Each number is expected $15$ times, and two numbers give $15 + 15 = 30$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r9-p4-f1",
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
     "id": "r9-p4-f2",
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
     "id": "r9-p4-f3",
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
   "n": 5,
   "title": "The addition rule and mutually exclusive events",
   "skills": "8.08, 8.16, 8.17",
   "topic": "Chance",
   "uses": [
    "2 4"
   ],
   "goal": "Find the probability of \"A or B\", with and without an overlap.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r9-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two events are mutually exclusive. What does this mean?",
     "opts": [
      {
       "t": "One of them must happen.",
       "fb": "There can be other outcomes.",
       "ok": false,
       "y": "Mixed it up with events that cover everything."
      },
      {
       "t": "One does not affect the other.",
       "fb": "This describes independent events.",
       "ok": false,
       "y": "Mixed it up with independence."
      },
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
     "id": "r9-p5-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A student finds $P(A) = 0.7$ and $P(B) = 0.5$ for two events of the same experiment. What must be true?",
     "opts": [
      {
       "t": "$A$ and $B$ can happen together.",
       "fb": "The sum is more than $1$.",
       "ok": true
      },
      {
       "t": "There is a mistake, because the sum is $1.2$.",
       "fb": "Events that overlap may have such a sum.",
       "ok": false,
       "y": "Expected all probabilities to add to $1$."
      },
      {
       "t": "$A$ and $B$ are mutually exclusive.",
       "fb": "Then $P(A \\text{ or } B)$ would be $1.2$.",
       "ok": false,
       "y": "Added without checking the total."
      },
      {
       "t": "$P(A \\text{ or } B) = 1.2$.",
       "fb": "No probability is greater than $1$.",
       "ok": false,
       "y": "Used the rule without the condition."
      }
     ],
     "sol": [
      {
       "p": "Suppose the events had no overlap, and see what follows."
      },
      {
       "w": "$0.7 + 0.5 = 1.2 > 1$",
       "r": "Without an overlap this would be a probability.",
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
       "w": "This is impossible, so they overlap",
       "r": "Draw the conclusion."
      },
      {
       "k": "The overlap must be at least $0.2$, since $1.2 - 1 = 0.2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r9-p5-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why does the general addition rule subtract $P(A \\text{ and } B)$?",
     "opts": [
      {
       "t": "The overlap is counted twice when $P(A)$ and $P(B)$ are added.",
       "fb": "Once in each circle.",
       "ok": true
      },
      {
       "t": "The overlap is always $0$.",
       "fb": "Then nothing would need to be subtracted.",
       "ok": false,
       "y": "Mixed it up with mutually exclusive events."
      },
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
     "id": "r9-p5-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "$P(A) = 0.55$, $P(B) = 0.3$ and $P(A \\text{ or } B) = 0.7$. How do you find $P(A \\text{ and } B)$?",
     "opts": [
      {
       "t": "Multiply $0.55$ by $0.3$",
       "fb": "This needs independent events.",
       "ok": false,
       "y": "Assumed independence."
      },
      {
       "t": "Subtract $0.7$ from $1$",
       "fb": "This gives the region outside both circles.",
       "ok": false,
       "y": "Found \"neither\"."
      },
      {
       "t": "Subtract $0.3$ from $0.55$",
       "fb": "This has no meaning for the overlap.",
       "ok": false,
       "y": "Subtracted one circle from the other."
      },
      {
       "t": "Put the three values into the general addition rule and solve",
       "fb": "Only one value is unknown.",
       "ok": true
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
     "id": "r9-p5-f1",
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
     "id": "r9-p5-f2",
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
     "id": "r9-p5-f3",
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
   "n": 6,
   "title": "Independent events",
   "skills": "8.18, 8.19",
   "topic": "More than one event",
   "uses": [
    4
   ],
   "goal": "Multiply probabilities of independent events, and test if two events are independent.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r9-p6-m1",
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
       "t": "$P(A \\text{ and } B) = 0$",
       "fb": "This describes mutually exclusive events.",
       "ok": false,
       "y": "Mixed up two different ideas."
      },
      {
       "t": "$P(A \\text{ or } B) = P(A) + P(B)$",
       "fb": "This also describes mutually exclusive events.",
       "ok": false,
       "y": "Used the rule for events with no overlap."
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
     "id": "r9-p6-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "$P(\\text{plays chess}) = 0.2$, $P(\\text{wears glasses}) = 0.35$ and $P(\\text{both}) = 0.07$. How do you test if the events are independent?",
     "opts": [
      {
       "t": "Check if $0.07$ is $0$",
       "fb": "This tests for mutually exclusive events.",
       "ok": false,
       "y": "Used the test for another property."
      },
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
     "id": "r9-p6-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A bag has $3$ green and $5$ white balls. A ball is taken, put back, and then a second ball is taken. What is the probability that both are green?",
     "opts": [
      {
       "t": "$\\dfrac38 \\times \\dfrac27$",
       "fb": "This is right only when the first ball stays out.",
       "ok": false,
       "y": "Did not put the ball back."
      },
      {
       "t": "$\\dfrac{3}{8} \\times \\dfrac{3}{5}$",
       "fb": "The denominator is all the balls, not the white ones.",
       "ok": false,
       "y": "Divided by the other color."
      },
      {
       "t": "$\\dfrac38 + \\dfrac38$",
       "fb": "Multiply along a path.",
       "ok": false,
       "y": "Added for \"and\"."
      },
      {
       "t": "$\\dfrac38 \\times \\dfrac38$",
       "fb": "The bag is the same for the second ball.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "\"Put back\" means the first ball does not change the second probability."
      },
      {
       "w": "First green: $\\dfrac38$; second green: $\\dfrac38$",
       "r": "Three of eight balls each time.",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         "$P(A) = P(B) = \\dfrac38$"
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "k": "The product is $\\dfrac{9}{64}$, about $0.14$, which is less than $\\dfrac38$, as it must be for two conditions."
      }
     ],
     "marks": 1
    },
    {
     "id": "r9-p6-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Two events are independent, with $P(A) = 0.4$ and $P(B) = 0.5$. A student writes $P(A \\cup B) = 0.9$. What is the correct value?",
     "opts": [
      {
       "t": "$0.7$",
       "fb": "Subtract $P(A \\cap B) = 0.4 \\times 0.5 = 0.2$.",
       "ok": true
      },
      {
       "t": "$0.2$",
       "fb": "This is $P(A \\cap B)$.",
       "ok": false,
       "y": "Found \"and\" in place of \"or\"."
      },
      {
       "t": "$0.1$",
       "fb": "This is the difference of the probabilities.",
       "ok": false,
       "y": "Subtracted $P(A)$ from $P(B)$."
      },
      {
       "t": "$0.9$",
       "fb": "Independent events can happen together, so there is an overlap.",
       "ok": false,
       "y": "Mixed up independent and mutually exclusive."
      }
     ],
     "sol": [
      {
       "p": "Find the overlap first, because it must be subtracted."
      },
      {
       "w": "$P(A \\cap B) = 0.4 \\times 0.5 = 0.2$",
       "r": "The events are independent.",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         "$0.4 \\times 0.5$"
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "w": "$0.4 + 0.5 - 0.2 = 0.7$",
       "r": "Use the addition rule.",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         "overlap $0.2$"
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "k": "Neither happens with probability $0.6 \\times 0.5 = 0.3$, and $1 - 0.3 = 0.7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r9-p6-f1",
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
     "id": "r9-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Three penalty shots",
     "stem": "A handball player scores a penalty shot with probability $0.8$. The shots are independent.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that the player scores three times in a row.",
       "sol": [
        {
         "p": "Three independent scores: multiply three times."
        },
        {
         "w": "$0.8^3$",
         "r": "Multiply the probabilities.",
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
         "w": "$= 0.512$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Each shot keeps $80\\%$ of the cases: $0.8$, $0.64$, $0.512$."
        }
       ],
       "ans": "$0.512$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability of at least one miss in three shots.",
       "sol": [
        {
         "p": "\"At least one miss\" is the opposite of \"no miss\"."
        },
        {
         "w": "$1 - 0.512$",
         "r": "Use part (a).",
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
         "w": "$= 0.488$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "k": "A miss is not likely in one shot, but almost as likely as not in three."
        }
       ],
       "ans": "$0.488$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The player missed the first two shots. A fan says, \"The third shot will surely go in.\" Is this right? What did you assume?",
       "sol": [
        {
         "p": "Go back to the word \"independent\"."
        },
        {
         "w": "No, the probability is still $0.8$",
         "r": "State the probability.",
         "m": "A1"
        },
        {
         "w": "The shots are independent, so earlier misses do not change it. In real life a player may get nervous",
         "r": "Name the assumption.",
         "m": "R1",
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
         "k": "Even at $0.8$, one shot in five misses."
        }
       ],
       "ans": "No, it is $0.8$; the shots are assumed to be independent"
      }
     ],
     "marks": 6
    },
    {
     "id": "r9-p6-f3",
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
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Dependent events and tree diagrams",
   "skills": "8.14, 8.20, 8.21",
   "topic": "More than one event",
   "uses": [
    6
   ],
   "goal": "Use a tree diagram when the first result changes the second probability.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r9-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In a tree diagram, what kind of probability is written on a second branch?",
     "opts": [
      {
       "t": "The probability of the first event",
       "fb": "This stands on the first branch.",
       "ok": false,
       "y": "Mixed up the two steps."
      },
      {
       "t": "The probability of the second event without any condition",
       "fb": "It can differ from branch to branch.",
       "ok": false,
       "y": "Used the same value for all branches."
      },
      {
       "t": "The probability of the whole path",
       "fb": "This stands at the end of the path.",
       "ok": false,
       "y": "Mixed up a branch and a path."
      },
      {
       "t": "A conditional probability, given the first branch",
       "fb": "It says what happens after the first step.",
       "ok": true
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
     "id": "r9-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A box has $6$ blue and $4$ red markers. Two markers are taken without putting the first one back. What is the probability that both are blue?",
     "opts": [
      {
       "t": "$\\dfrac{6}{10} + \\dfrac{5}{9}$",
       "fb": "This is more than $1$.",
       "ok": false,
       "y": "Added along the path."
      },
      {
       "t": "$\\dfrac{6}{10} \\times \\dfrac{5}{9}$",
       "fb": "One blue marker is gone.",
       "ok": true
      },
      {
       "t": "$\\dfrac{6}{10} \\times \\dfrac{6}{10}$",
       "fb": "This is correct if the first marker goes back.",
       "ok": false,
       "y": "Did not change the second fraction."
      },
      {
       "t": "$\\dfrac{6}{10} \\times \\dfrac{5}{10}$",
       "fb": "Only $9$ markers are left.",
       "ok": false,
       "y": "Changed the top of the fraction but not the bottom."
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
     "id": "r9-p7-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$70\\%$ of the flights of an airline leave in the morning. Of these, $10\\%$ are late. Of the other flights, $25\\%$ are late. You want the probability that a flight is late. What do you do?",
     "opts": [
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
       "t": "Add $10\\%$ and $25\\%$",
       "fb": "These are percents of different groups.",
       "ok": false,
       "y": "Added conditional probabilities."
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
     "id": "r9-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Two cards are taken from a pile without putting the first one back. The tree shows the colors.\n\n[[tree Red 3/10 > Red 2/9, Blue 7/9 | Blue 7/10 > Red 3/9, Blue 6/9]]\n\nWhat is the probability that the cards have the same color?",
     "opts": [
      {
       "t": "$\\dfrac{8}{15}$",
       "fb": "Add the paths red-red and blue-blue.",
       "ok": true
      },
      {
       "t": "$\\dfrac{1}{15}$",
       "fb": "This is only the path red-red.",
       "ok": false,
       "y": "Used one path."
      },
      {
       "t": "$\\dfrac12$",
       "fb": "Same and different colors are not equally likely here.",
       "ok": false,
       "y": "Guessed from two possibilities."
      },
      {
       "t": "$\\dfrac{7}{15}$",
       "fb": "This is for two different colors.",
       "ok": false,
       "y": "Added the wrong paths."
      }
     ],
     "sol": [
      {
       "p": "Two paths give the same color. Multiply along each path, then add."
      },
      {
       "w": "red-red: $\\dfrac{3}{10} \\times \\dfrac29 = \\dfrac{6}{90}$",
       "r": "Multiply along the path.",
       "rules": [
        [
         "Paths of a tree diagram",
         "multiply along a path, add the paths that count",
         "multiply along, then add"
        ]
       ],
       "y": "Along a path all steps happen, and different paths cannot happen together."
      },
      {
       "w": "blue-blue: $\\dfrac{7}{10} \\times \\dfrac69 = \\dfrac{42}{90}$",
       "r": "Do the same for the other path."
      },
      {
       "w": "$\\dfrac{6}{90} + \\dfrac{42}{90} = \\dfrac{48}{90} = \\dfrac{8}{15}$",
       "r": "Add the two paths."
      },
      {
       "k": "The two other paths give $\\dfrac{21}{90} + \\dfrac{21}{90} = \\dfrac{7}{15}$, and $\\dfrac{8}{15} + \\dfrac{7}{15} = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r9-p7-f1",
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
     "id": "r9-p7-f2",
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
     "id": "r9-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Until the first success",
     "stem": "A key ring has $5$ keys that look the same. Exactly one opens the door. Sam tries the keys one after another and never tries a key twice.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that the door opens on the second try.",
       "sol": [
        {
         "p": "The first key must be wrong, and the second must be the right one of the $4$ that are left."
        },
        {
         "w": "$\\dfrac45 \\times \\dfrac14$",
         "r": "Multiply along the path.",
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
         "w": "$= \\dfrac15 = 0.2$",
         "r": "Cancel the $4$.",
         "m": "A1"
        },
        {
         "k": "The right key is in any place of the order with the same chance, one in five."
        }
       ],
       "ans": "$0.2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Show that the fourth try has the same probability.",
       "sol": [
        {
         "p": "Three wrong keys come first. Each time one key fewer is left."
        },
        {
         "w": "$\\dfrac45 \\times \\dfrac34 \\times \\dfrac23 \\times \\dfrac12$",
         "r": "Write the path: wrong, wrong, wrong, right.",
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
         "w": "$= \\dfrac{4 \\times 3 \\times 2 \\times 1}{5 \\times 4 \\times 3 \\times 2}$",
         "r": "Multiply the fractions.",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac15$",
         "r": "The numbers $4$, $3$ and $2$ cancel.",
         "m": "A1"
        },
        {
         "k": "All five tries have $\\dfrac15$, and $5 \\times \\dfrac15 = 1$."
        }
       ],
       "ans": "$\\dfrac15$, as in part (a)"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Kit does not remember which keys were tried and picks any of the $5$ each time. Find the probability that Kit opens the door on the second try. Compare it with Sam.",
       "sol": [
        {
         "p": "Now each try is independent of the one before."
        },
        {
         "w": "$\\dfrac45 \\times \\dfrac15 = 0.16$",
         "r": "Multiply. The chance does not change.",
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
         "w": "It is less than Sam's $0.2$, because Kit may pick the same wrong key again",
         "r": "Compare.",
         "m": "R1"
        },
        {
         "k": "Kit's chance for each try stays at $\\dfrac15$, while Sam's grows from $\\dfrac15$ to $\\dfrac14$."
        }
       ],
       "ans": "$0.16$, less than $0.2$"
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
   "title": "Conditional probability",
   "skills": "8.22, 8.23, 8.24",
   "topic": "More than one event",
   "uses": [
    "3 7"
   ],
   "goal": "Find the probability of an event when you already know that another one has happened.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r9-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What does $P(\\text{late} \\mid \\text{rain})$ mean for a bus?",
     "opts": [
      {
       "t": "The probability that the bus is late if it rains",
       "fb": "The condition comes after the bar.",
       "ok": true
      },
      {
       "t": "The probability that it rains if the bus is late",
       "fb": "The two events are swapped.",
       "ok": false,
       "y": "Read the bar in the wrong direction."
      },
      {
       "t": "The probability that it rains and the bus is late",
       "fb": "This is a joint probability.",
       "ok": false,
       "y": "Read the bar as \"and\"."
      },
      {
       "t": "The probability that the bus is late, divided by the probability of rain",
       "fb": "The bar is not a division sign.",
       "ok": false,
       "y": "Read the bar as a fraction."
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
     "id": "r9-p8-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A box has $12$ chocolates: $5$ with nuts and $7$ without. Of the $5$ with nuts, $2$ are dark. Of the $7$ without, $4$ are dark. A chocolate is dark. What is the probability that it has nuts?",
     "opts": [
      {
       "t": "$\\dfrac25$",
       "fb": "This is the probability of dark if it has nuts.",
       "ok": false,
       "y": "Turned the condition around."
      },
      {
       "t": "$\\dfrac{5}{12}$",
       "fb": "The new information was not used.",
       "ok": false,
       "y": "Ignored that the chocolate is dark."
      },
      {
       "t": "$\\dfrac13$",
       "fb": "$2$ of the $6$ dark ones.",
       "ok": true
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
     "id": "r9-p8-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$P(A) = 0.5$, $P(B) = 0.4$ and $P(A \\text{ and } B) = 0.1$. You need $P(A \\mid B)$. What goes into the denominator?",
     "opts": [
      {
       "t": "$P(A) = 0.5$",
       "fb": "This would give $P(B \\mid A)$.",
       "ok": false,
       "y": "Divided by the probability of the wrong event."
      },
      {
       "t": "$P(B) = 0.4$",
       "fb": "$B$ is the condition.",
       "ok": true
      },
      {
       "t": "$1$",
       "fb": "The whole has become smaller.",
       "ok": false,
       "y": "Used the whole sample space."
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
     "id": "r9-p8-m4",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "[[venn Gym Pool | 48 | 24 | 16 | 32]]\n\nThe diagram shows how many of $120$ hotel guests used the gym and the pool. A guest used the pool. What is the probability that this guest also used the gym?",
     "opts": [
      {
       "t": "$0.6$",
       "fb": "$24$ of the $40$ pool guests.",
       "ok": true
      },
      {
       "t": "$0.2$",
       "fb": "This is the probability of both for any guest.",
       "ok": false,
       "y": "Divided by all $120$ guests."
      },
      {
       "t": "$0.333$",
       "fb": "This is the probability of the pool for a guest who used the gym.",
       "ok": false,
       "y": "Divided by the $72$ gym guests."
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
     "id": "r9-p8-f1",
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
     "id": "r9-p8-f2",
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
     "id": "r9-p8-f3",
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
   "n": 9,
   "title": "Probability with algebra",
   "skills": "8.25",
   "topic": "More than one event",
   "uses": [
    "5 6 8"
   ],
   "goal": "Write and solve equations to find unknown probabilities and numbers of outcomes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r9-p9-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "The probabilities of the four results of a game are $x$, $2x$, $0.1$ and $0.3$. Which equation gives $x$?",
     "opts": [
      {
       "t": "$x + 2x + 0.1 + 0.3 = 4$",
       "fb": "The total is $1$, not the number of results.",
       "ok": false,
       "y": "Used the number of results."
      },
      {
       "t": "$x \\times 2x \\times 0.1 \\times 0.3 = 1$",
       "fb": "Add the results of one game; do not multiply.",
       "ok": false,
       "y": "Multiplied in place of adding."
      },
      {
       "t": "$x + 2x = 0.1 + 0.3$",
       "fb": "Nothing says that these two sums are equal.",
       "ok": false,
       "y": "Made two parts equal."
      },
      {
       "t": "$x + 2x + 0.1 + 0.3 = 1$",
       "fb": "The probabilities of all the results add to $1$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Exactly one of the results must happen."
      },
      {
       "w": "$3x + 0.4 = 1$",
       "r": "Add all four.",
       "rules": [
        [
         "Probabilities add to one",
         "$\\sum P(X = x) = 1$",
         "four results"
        ]
       ],
       "y": "Exactly one of the listed values happens every time."
      },
      {
       "w": "$x = 0.2$",
       "r": "Subtract $0.4$, then divide by $3$."
      },
      {
       "k": "The probabilities are $0.2, 0.4, 0.1, 0.3$, and they add to $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r9-p9-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$A$ and $B$ are mutually exclusive, with $P(A) = 0.35$ and $P(A \\cup B) = 0.8$. What is $P(B)$?",
     "opts": [
      {
       "t": "$0.28$",
       "fb": "Multiplying gives $P(A \\cap B)$ for independent events.",
       "ok": false,
       "y": "Multiplied the two numbers."
      },
      {
       "t": "$0.45$",
       "fb": "There is no overlap, so $P(B)$ is the difference.",
       "ok": true
      },
      {
       "t": "$0.2$",
       "fb": "This is $P$ of neither event.",
       "ok": false,
       "y": "Subtracted from $1$."
      },
      {
       "t": "$1.15$",
       "fb": "A probability cannot be more than $1$.",
       "ok": false,
       "y": "Added in place of subtracting."
      }
     ],
     "sol": [
      {
       "p": "For mutually exclusive events the overlap is $0$."
      },
      {
       "w": "$0.8 = 0.35 + P(B)$",
       "r": "Put the values in the rule.",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         "$P(A \\cap B) = 0$"
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "w": "$P(B) = 0.45$",
       "r": "Subtract $0.35$."
      },
      {
       "k": "$0.35 + 0.45 = 0.8$, which is less than $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r9-p9-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$A$ and $B$ are independent, with $P(A) = 0.6$ and $P(A \\cap B) = 0.15$. A student says $P(B) = 0.6 - 0.15 = 0.45$. What is $P(B)$?",
     "opts": [
      {
       "t": "$0.45$",
       "fb": "This is the probability that $A$ happens without $B$.",
       "ok": false,
       "y": "Subtracted in place of dividing."
      },
      {
       "t": "$0.25$",
       "fb": "For independent events, divide $P(A \\cap B)$ by $P(A)$.",
       "ok": true
      },
      {
       "t": "$4$",
       "fb": "A probability cannot be more than $1$.",
       "ok": false,
       "y": "Divided in the wrong order."
      },
      {
       "t": "$0.09$",
       "fb": "Multiply only when you look for \"and\".",
       "ok": false,
       "y": "Multiplied the two numbers."
      }
     ],
     "sol": [
      {
       "p": "Write the rule with the unknown before you calculate."
      },
      {
       "w": "$0.6 \\times P(B) = 0.15$",
       "r": "The events are independent.",
       "rules": [
        [
         "Multiplication of independent events",
         "$P(A \\text{ and } B) = P(A) \\times P(B)$",
         "$P(A) = 0.6$"
        ]
       ],
       "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
      },
      {
       "w": "$P(B) = \\dfrac{0.15}{0.6} = 0.25$",
       "r": "Divide both sides by $0.6$."
      },
      {
       "k": "Going back, $60\\%$ of $0.25$ is $0.15$, the given probability of both."
      }
     ],
     "marks": 1
    },
    {
     "id": "r9-p9-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A bag has $n$ balls, and $6$ of them are red. The probability of a red ball is $\\dfrac{2}{7}$. What is $n$?",
     "opts": [
      {
       "t": "$21$",
       "fb": "$\\dfrac{6}{21} = \\dfrac27$.",
       "ok": true
      },
      {
       "t": "$15$",
       "fb": "This is the number of balls that are not red.",
       "ok": false,
       "y": "Found the other color."
      },
      {
       "t": "$7$",
       "fb": "Then the probability would be $\\dfrac67$.",
       "ok": false,
       "y": "Used the denominator as the number of balls."
      },
      {
       "t": "$42$",
       "fb": "Then the probability would be $\\dfrac17$.",
       "ok": false,
       "y": "Multiplied $6$ and $7$ only."
      }
     ],
     "sol": [
      {
       "p": "Write the probability as a fraction with $n$."
      },
      {
       "w": "$\\dfrac6n = \\dfrac27$",
       "r": "Red balls out of all the balls.",
       "rules": [
        [
         "Probability",
         "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
         "$6$ of $n$ equally likely balls"
        ]
       ],
       "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
      },
      {
       "w": "$2n = 42$, so $n = 21$",
       "r": "Cross multiply.",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$6 \\times 7 = 2n$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "k": "$\\dfrac{6}{21}$ simplifies to $\\dfrac27$ when you divide by $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r9-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A colored wheel",
     "stem": "A wheel can stop on red, blue, green or yellow. The probabilities are shown.\n\n| Color ¦ Red ¦ Blue ¦ Green ¦ Yellow\n| Probability ¦ $k$ ¦ $0.25$ ¦ $2k$ ¦ $0.15$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $k$.",
       "sol": [
        {
         "p": "The wheel must stop on one of the colors, so the probabilities add to $1$."
        },
        {
         "w": "$k + 0.25 + 2k + 0.15 = 1$",
         "r": "Add all four.",
         "m": "M1",
         "rules": [
          [
           "Probabilities add to one",
           "$\\sum P(X = x) = 1$",
           "four colors"
          ]
         ],
         "y": "Exactly one of the listed values happens every time."
        },
        {
         "w": "$3k = 0.6$, so $k = 0.2$",
         "r": "Subtract $0.4$ and divide by $3$.",
         "m": "A1"
        },
        {
         "k": "The table becomes $0.2, 0.25, 0.4, 0.15$, with sum $1$."
        }
       ],
       "ans": "$k = 0.2$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the probability that the wheel stops on blue or green.",
       "sol": [
        {
         "p": "The wheel cannot stop on two colors at once."
        },
        {
         "w": "$0.25 + 0.4 = 0.65$",
         "r": "Green is $2k = 0.4$.",
         "m": "A1",
         "rules": [
          [
           "Addition of exclusive events",
           "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
           "blue $0.25$, green $0.4$"
          ]
         ],
         "y": "With no overlap, no outcome is counted twice."
        },
        {
         "k": "Red or yellow has probability $0.35$, and $0.65 + 0.35 = 1$."
        }
       ],
       "ans": "$0.65$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The wheel is spun $60$ times. How many times do you expect yellow?",
       "sol": [
        {
         "p": "Multiply the number of spins by the probability of yellow."
        },
        {
         "w": "$60 \\times 0.15$",
         "r": "Use $P(\\text{yellow}) = 0.15$.",
         "m": "M1",
         "rules": [
          [
           "Expected number",
           "$n \\times P(A)$",
           "$n = 60$, $p = 0.15$"
          ]
         ],
         "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
        },
        {
         "w": "$9$ times",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "$10\\%$ of $60$ is $6$ and $5\\%$ is $3$, and $6 + 3 = 9$."
        }
       ],
       "ans": "$9$ times"
      }
     ],
     "marks": 5
    },
    {
     "id": "r9-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Unknown overlap",
     "stem": "For two events, $P(A) = 0.5$, $P(B) = p$ and $P(A \\cup B) = 0.8$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $p$ if $A$ and $B$ are mutually exclusive.",
       "sol": [
        {
         "p": "Mutually exclusive means that there is no overlap."
        },
        {
         "w": "$0.8 = 0.5 + p$",
         "r": "$P(A \\cap B) = 0$.",
         "m": "M1",
         "rules": [
          [
           "Addition of exclusive events",
           "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
           "no overlap"
          ]
         ],
         "y": "With no overlap, no outcome is counted twice."
        },
        {
         "w": "$p = 0.3$",
         "r": "Subtract $0.5$.",
         "m": "A1"
        },
        {
         "k": "Two separate circles with $0.5$ and $0.3$ cover $0.8$ together."
        }
       ],
       "ans": "$p = 0.3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $p$ if $A$ and $B$ are independent.",
       "sol": [
        {
         "p": "Now there is an overlap. Write it with $p$."
        },
        {
         "w": "$P(A \\cap B) = 0.5p$",
         "r": "Multiply for independent events.",
         "m": "M1",
         "rules": [
          [
           "Multiplication of independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           "$P(A) = 0.5$, $P(B) = p$"
          ]
         ],
         "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
        },
        {
         "w": "$0.8 = 0.5 + p - 0.5p$",
         "r": "Put it in the addition rule.",
         "m": "M1",
         "rules": [
          [
           "General addition rule",
           "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
           "overlap $0.5p$"
          ]
         ],
         "y": "The sum counts the overlap twice, so take it away once."
        },
        {
         "w": "$0.3 = 0.5p$, so $p = 0.6$",
         "r": "Collect like terms.",
         "m": "A1"
        },
        {
         "f": "[[venn A B | 0.2 | 0.3 | 0.3 | 0.2]]",
         "c": "The four regions for $p = 0.6$."
        },
        {
         "k": "With $p = 0.6$ the overlap is $0.3$, and $0.5 + 0.6 - 0.3 = 0.8$."
        }
       ],
       "ans": "$p = 0.6$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For $p = 0.6$ from part (b), find $P(A \\mid B)$. Explain the result.",
       "sol": [
        {
         "p": "Think about what independence says before you calculate."
        },
        {
         "w": "$P(A \\mid B) = \\dfrac{0.3}{0.6} = 0.5$",
         "r": "Overlap divided by $P(B)$.",
         "m": "A1",
         "rules": [
          [
           "Conditional probability rule",
           "$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$",
           "$P(A \\cap B) = 0.3$, $P(B) = 0.6$"
          ]
         ],
         "y": "Knowing $B$ makes $B$ the new whole, and only the part of $A$ inside $B$ still counts."
        },
        {
         "w": "It is equal to $P(A)$, because $B$ does not change the probability of $A$",
         "r": "This is the meaning of independent.",
         "m": "R1"
        },
        {
         "k": "$P(A) = 0.5$ is given in the question."
        }
       ],
       "ans": "$0.5$, the same as $P(A)$, because the events are independent"
      }
     ],
     "marks": 7
    },
    {
     "id": "r9-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "How many blue pens?",
     "stem": "A box has $4$ black pens and $n$ blue pens. Two pens are taken without putting the first one back.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the probability that both pens are black, in terms of $n$.",
       "sol": [
        {
         "p": "There are $n + 4$ pens at first, and one pen less for the second."
        },
        {
         "w": "$\\dfrac{4}{n + 4} \\times \\dfrac{3}{n + 3}$",
         "r": "One black pen is gone.",
         "m": "M1",
         "rules": [
          [
           "General multiplication rule",
           "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
           "first black, then black again"
          ]
         ],
         "y": "Take the share with $A$, then the share of those that also has $B$."
        },
        {
         "w": "$\\dfrac{12}{(n + 4)(n + 3)}$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "For $n = 0$ all pens are black, and the formula gives $\\dfrac{12}{12} = 1$."
        }
       ],
       "ans": "$\\dfrac{12}{(n + 4)(n + 3)}$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "This probability is $\\dfrac{1}{6}$. Find $n$.",
       "sol": [
        {
         "p": "Set the two equal. This gives a quadratic equation."
        },
        {
         "w": "$(n + 4)(n + 3) = 72$",
         "r": "Cross multiply.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$12 \\times 6 = 72$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$n^2 + 7n - 60 = 0$",
         "r": "Expand and subtract $72$.",
         "m": "A1"
        },
        {
         "w": "$(n + 12)(n - 5) = 0$",
         "r": "Find two numbers with product $-60$ and sum $7$.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$n = -12$ or $n = 5$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$n = 5$",
         "r": "A number of pens cannot be negative.",
         "m": "A1"
        },
        {
         "k": "With $n = 5$: $\\dfrac49 \\times \\dfrac38 = \\dfrac{12}{72} = \\dfrac16$."
        }
       ],
       "ans": "$n = 5$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Use $n = 5$. Find the probability that the pens have different colors.",
       "sol": [
        {
         "p": "There are two orders: black then blue, or blue then black."
        },
        {
         "f": "[[tree Black 4/9 > Black 3/8, Blue 5/8 | Blue 5/9 > Black 4/8, Blue 4/8]]",
         "c": "The second fractions depend on the first pen."
        },
        {
         "w": "$\\dfrac49 \\times \\dfrac58 + \\dfrac59 \\times \\dfrac48$",
         "r": "Add the two paths.",
         "m": "M1",
         "rules": [
          [
           "Paths of a tree diagram",
           "multiply along a path, add the paths that count",
           "multiply along, add between"
          ]
         ],
         "y": "Along a path all steps happen, and different paths cannot happen together."
        },
        {
         "w": "$\\dfrac{40}{72} = \\dfrac59$",
         "r": "Write the fraction in simplest form.",
         "m": "A1"
        },
        {
         "k": "The same-color paths give $\\dfrac{12 + 20}{72} = \\dfrac49$, and $\\dfrac49 + \\dfrac59 = 1$."
        }
       ],
       "ans": "$\\dfrac59$"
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
   "id": "r9-a-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$A = \\{1, 4, 9, 16\\}$ and $B$ is the set of even numbers from $2$ to $10$. What is $A \\cap B$?",
   "opts": [
    {
     "t": "$\\{4, 16\\}$",
     "fb": "$16$ is even, but $B$ stops at $10$.",
     "ok": false,
     "y": "Forgot the limit on $B$."
    },
    {
     "t": "$\\{4\\}$",
     "fb": "$4$ is the only number in both sets.",
     "ok": true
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
   "id": "r9-a-s-m2",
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
    },
    {
     "t": "$30$",
     "fb": "This is everyone in the group.",
     "ok": false,
     "y": "Added every number in the diagram."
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
    2
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-m3",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "The table shows $75$ books.\n\n| ¦ English ¦ Thai ¦ Total\n| Novel ¦ $18$ ¦ $27$ ¦ $45$\n| Other ¦ $12$ ¦ $18$ ¦ $30$\n| Total ¦ $30$ ¦ $45$ ¦ $75$\n\nOne book is chosen at random. What is $P(\\text{novel} \\cup \\text{English})$?",
   "opts": [
    {
     "t": "$\\dfrac{39}{75}$",
     "fb": "The English novels belong to \"or\" as well.",
     "ok": false,
     "y": "Left out the overlap."
    },
    {
     "t": "$\\dfrac{75}{75}$",
     "fb": "The $18$ English novels are counted twice here.",
     "ok": false,
     "y": "Added the two totals."
    },
    {
     "t": "$\\dfrac{57}{75}$",
     "fb": "Add the three cells that are a novel, in English or both.",
     "ok": true
    },
    {
     "t": "$\\dfrac{18}{75}$",
     "fb": "This is \"novel and English\".",
     "ok": false,
     "y": "Found the overlap only."
    }
   ],
   "sol": [
    {
     "p": "\"Or\" means at least one of the two. Count every book once."
    },
    {
     "w": "$45 + 30 - 18 = 57$",
     "r": "Take the overlap away once.",
     "rules": [
      [
       "Size of a union",
       "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
       "$n(\\text{novel}) = 45$, $n(\\text{English}) = 30$"
      ]
     ],
     "y": "Adding the two sizes counts the overlap twice, so take it away once."
    },
    {
     "w": "$\\dfrac{57}{75}$",
     "r": "Divide by all the books."
    },
    {
     "k": "The only books left out are the $18$ other books in Thai, and $75 - 18 = 57$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-m4",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A bag has $5$ red, $8$ yellow and $7$ green sweets. One is taken at random. What is the probability that it is red or green?",
   "opts": [
    {
     "t": "$0.4$",
     "fb": "This is the probability of yellow.",
     "ok": false,
     "y": "Found the opposite event."
    },
    {
     "t": "$0.0875$",
     "fb": "One sweet cannot be red and green.",
     "ok": false,
     "y": "Multiplied the two probabilities."
    },
    {
     "t": "$0.6$",
     "fb": "$12$ of the $20$ sweets.",
     "ok": true
    },
    {
     "t": "$0.67$",
     "fb": "Outcomes of different colors do not have the same probability.",
     "ok": false,
     "y": "Used two of three colors."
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
    4
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "In a survey, $46\\%$ of the people like tea, $39\\%$ like juice and $28\\%$ like neither. What do you find first to get the percent who like both?",
   "opts": [
    {
     "t": "The product $46\\% \\times 39\\%$",
     "fb": "This works only for independent events.",
     "ok": false,
     "y": "Assumed independence."
    },
    {
     "t": "The sum $46\\% + 39\\% + 28\\%$",
     "fb": "The overlap makes this more than $100\\%$.",
     "ok": false,
     "y": "Added groups that overlap."
    },
    {
     "t": "The difference $46\\% - 39\\%$",
     "fb": "This tells nothing about the overlap.",
     "ok": false,
     "y": "Subtracted the two groups."
    },
    {
     "t": "The percent who like at least one: $100\\% - 28\\%$",
     "fb": "Then the addition rule has one unknown.",
     "ok": true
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
    5
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$P(A) = 0.5$, $P(B) = 0.3$ and $P(A \\text{ and } B) = 0.12$. What is true?",
   "opts": [
    {
     "t": "$A$ and $B$ are independent.",
     "fb": "The product is $0.15$.",
     "ok": false,
     "y": "Did not compare with the product."
    },
    {
     "t": "$A$ and $B$ are not independent and not mutually exclusive.",
     "fb": "$0.12$ is neither $0.15$ nor $0$.",
     "ok": true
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
    6
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-m7",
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
     "t": "$0.4697$",
     "fb": "These socks have the same color.",
     "ok": false,
     "y": "Found the opposite event."
    },
    {
     "t": "$0.2652$",
     "fb": "The white sock can also come first.",
     "ok": false,
     "y": "Used only one of the two paths."
    },
    {
     "t": "$0.5303$",
     "fb": "Both orders count, and the first sock is gone.",
     "ok": true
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
    7
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-m8",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Of $60$ students, $24$ take art. Of these, $15$ also take drama. In total, $20$ students take drama. What is $P(\\text{art} \\mid \\text{drama})$?",
   "opts": [
    {
     "t": "$0.75$",
     "fb": "$15$ of the $20$ drama students.",
     "ok": true
    },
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
    8
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-m9",
   "type": "mcq",
   "kind": "First step",
   "stem": "The probability of rain on Monday is $p$. The probability of rain on Tuesday is also $p$, independently. The probability of rain on both days is $0.49$. Which equation do you solve?",
   "opts": [
    {
     "t": "$p^2 = 0.49$",
     "fb": "Multiply the two equal probabilities.",
     "ok": true
    },
    {
     "t": "$2p = 0.49$",
     "fb": "Adding is not the rule for \"both\".",
     "ok": false,
     "y": "Added in place of multiplying."
    },
    {
     "t": "$1 - p = 0.49$",
     "fb": "This is for no rain on Monday.",
     "ok": false,
     "y": "Used the complement."
    },
    {
     "t": "$p + p - p^2 = 0.49$",
     "fb": "This is for rain on at least one day.",
     "ok": false,
     "y": "Used the rule for \"or\"."
    }
   ],
   "sol": [
    {
     "p": "\"Both\" with independent events means multiply."
    },
    {
     "w": "$p \\times p = 0.49$",
     "r": "The probability is $p$ on each day.",
     "rules": [
      [
       "Multiplication of independent events",
       "$P(A \\text{ and } B) = P(A) \\times P(B)$",
       "$P(A) = P(B) = p$"
      ]
     ],
     "y": "If $A$ does not change the chance of $B$, the same share of the cases with $A$ also has $B$."
    },
    {
     "w": "$p = 0.7$",
     "r": "Take the positive square root."
    },
    {
     "k": "Rain on both days should be less likely than on one day, and $0.49 < 0.7$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-f1",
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
   "id": "r9-a-s-f2",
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
    2
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Theater tickets",
   "stem": "A theater sells $200$ tickets. Of these, $120$ are for the evening. $70$ of the evening tickets and $35$ of the afternoon tickets are for students.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Make a two-way table with totals.",
     "sol": [
      {
       "p": "Write what you know in the table, then use the totals to fill in the rest."
      },
      {
       "w": "Evening: $70$ student, $120 - 70 = 50$ other",
       "r": "The row total is $120$.",
       "m": "A1",
       "rules": [
        [
         "Two-way table totals",
         "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
         "$70 + 50 = 120$"
        ]
       ],
       "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
      },
      {
       "w": "Afternoon: total $200 - 120 = 80$, with $35$ student and $80 - 35 = 45$ other",
       "r": "Use the total for all tickets.",
       "m": "M1"
      },
      {
       "w": "Totals: $105$ student and $95$ other",
       "r": "Add down the columns.",
       "m": "A1"
      },
      {
       "k": "$105 + 95 = 200$, all the tickets."
      }
     ],
     "ans": "Evening $70, 50, 120$; afternoon $35, 45, 80$; total $105, 95, 200$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "One ticket is chosen at random. Find $P(\\text{student}')$.",
     "sol": [
      {
       "p": "The mark means \"not a student ticket\"."
      },
      {
       "w": "$\\dfrac{95}{200}$",
       "r": "The column \"other\".",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "$1 - \\dfrac{105}{200}$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$0.475$",
       "r": "Divide. Keep all three digits, because the value is exact.",
       "m": "A1"
      },
      {
       "k": "The student tickets have probability $0.525$, and with $0.475$ this makes $1$."
      }
     ],
     "ans": "$0.475$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the probability that a ticket is for a student or for the afternoon.",
     "sol": [
      {
       "p": "Add the two groups and take away the overlap."
      },
      {
       "w": "$105 + 80 - 35 = 150$",
       "r": "The overlap is $35$.",
       "m": "M1",
       "rules": [
        [
         "Size of a union",
         "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
         "$105$ student, $80$ afternoon, $35$ both"
        ]
       ],
       "y": "Adding the two sizes counts the overlap twice, so take it away once."
      },
      {
       "w": "$\\dfrac{150}{200} = 0.75$",
       "r": "Divide by all tickets.",
       "m": "A1"
      },
      {
       "k": "The only cell left out is evening and other: $\\dfrac{50}{200} = 0.25$."
      }
     ],
     "ans": "$0.75$"
    }
   ],
   "marks": 7,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-f4",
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
    4
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Numbered cards",
   "stem": "A card is chosen at random from cards with the numbers $1$ to $30$. $A$ is the event \"a multiple of $6$\", and $B$ is the event \"a multiple of $10$\".",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $P(A)$ and $P(B)$.",
     "sol": [
      {
       "p": "List the numbers in each event."
      },
      {
       "w": "$A = \\{6, 12, 18, 24, 30\\}$, so $P(A) = \\dfrac{5}{30}$",
       "r": "Five numbers.",
       "m": "A1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         "$30$ cards"
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "w": "$B = \\{10, 20, 30\\}$, so $P(B) = \\dfrac{3}{30}$",
       "r": "Three numbers.",
       "m": "A1"
      },
      {
       "k": "$30 \\div 6 = 5$ and $30 \\div 10 = 3$ give the same counts."
      }
     ],
     "ans": "$P(A) = \\dfrac16$, $P(B) = \\dfrac{1}{10}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Are $A$ and $B$ mutually exclusive? Explain.",
     "sol": [
      {
       "p": "Look for a number that is in both lists."
      },
      {
       "w": "$30$ is a multiple of $6$ and of $10$",
       "r": "It is in both events.",
       "m": "R1",
       "rules": [
        [
         "Mutually exclusive events",
         "$P(A \\cap B) = 0$",
         "they cannot happen together"
        ]
       ],
       "y": "The two events cannot happen in the same trial, so there is nothing in the overlap."
      },
      {
       "w": "No, they are not mutually exclusive",
       "r": "Both can happen at once.",
       "m": "A1"
      },
      {
       "k": "Dividing $30$ by $6$ and by $10$ leaves no remainder."
      }
     ],
     "ans": "No, because $30$ is in both events"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find $P(A \\cup B)$.",
     "sol": [
      {
       "p": "Use the addition rule with the overlap from (b)."
      },
      {
       "w": "$\\dfrac{5}{30} + \\dfrac{3}{30} - \\dfrac{1}{30}$",
       "r": "The overlap is one card.",
       "m": "M1",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         "$P(A \\cap B) = \\dfrac{1}{30}$"
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "w": "$\\dfrac{7}{30}$",
       "r": "Add and subtract.",
       "m": "A1"
      },
      {
       "k": "The numbers are $6, 10, 12, 18, 20, 24, 30$: seven numbers."
      }
     ],
     "ans": "$\\dfrac{7}{30}$"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-f6",
   "type": "frq",
   "level": "Advanced",
   "title": "Lights on the way",
   "stem": "Ploy passes two traffic lights that are not linked. The first is green with probability $0.45$, the second with probability $0.6$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that both are green.",
     "sol": [
      {
       "p": "The lights are not linked, so take them as independent."
      },
      {
       "w": "$0.45 \\times 0.6$",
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
       "w": "$= 0.27$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "It is less than each of the two probabilities, as it must be."
      }
     ],
     "ans": "$0.27$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the probability that exactly one is green.",
     "sol": [
      {
       "p": "There are two ways: only the first is green, or only the second."
      },
      {
       "w": "$0.45 \\times 0.4 = 0.18$",
       "r": "First green, second not.",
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
       "w": "$0.55 \\times 0.6 = 0.33$",
       "r": "First not green, second green.",
       "m": "M1"
      },
      {
       "w": "$0.18 + 0.33 = 0.51$",
       "r": "Add, since both ways cannot happen together.",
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
       "k": "None green: $0.55 \\times 0.4 = 0.22$. Then $0.27 + 0.51 + 0.22 = 1$."
      }
     ],
     "ans": "$0.51$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The city links the lights. Ploy now finds both green on $108$ of $300$ days, and each light is green as often as before. Are the lights still independent?",
     "sol": [
      {
       "p": "Compare the new proportion with the product from part (a)."
      },
      {
       "w": "$\\dfrac{108}{300} = 0.36$",
       "r": "Estimate the new joint probability.",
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
       "w": "It is much more than $0.27$ over many days, so the lights are no longer independent",
       "r": "Compare and conclude.",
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
       "k": "The second light is now green on $\\dfrac{0.36}{0.45} = 0.8$ of the days when the first is green, not $0.6$."
      }
     ],
     "ans": "No: $0.36$ is much more than $0.27$"
    }
   ],
   "marks": 7,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-f7",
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
    7
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-f8",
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
    8
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Two groups of members",
   "stem": "For a member of a club, the probability of playing tennis is $x$, the probability of swimming is $2x$ and the probability of doing both is $0.12$. The probability of doing neither is $0.22$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down the probability of doing at least one of the two.",
     "sol": [
      {
       "p": "\"At least one\" is the opposite of \"neither\"."
      },
      {
       "w": "$1 - 0.22$",
       "r": "Take away \"neither\".",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "$P(\\text{neither}) = 0.22$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$0.78$",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "Every member is in one of the two groups: $0.78 + 0.22 = 1$."
      }
     ],
     "ans": "$0.78$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "Put all the values in the addition rule. Only $x$ is unknown."
      },
      {
       "w": "$x + 2x - 0.12 = 0.78$",
       "r": "Tennis or swimming.",
       "m": "M1",
       "rules": [
        [
         "General addition rule",
         "$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$",
         "$P(A) = x$, $P(B) = 2x$, overlap $0.12$"
        ]
       ],
       "y": "The sum counts the overlap twice, so take it away once."
      },
      {
       "w": "$3x = 0.9$",
       "r": "Add $0.12$ to both sides.",
       "m": "M1"
      },
      {
       "w": "$x = 0.3$",
       "r": "Divide by $3$.",
       "m": "A1"
      },
      {
       "f": "[[venn Tennis Swimming | 0.18 | 0.12 | 0.48 | 0.22]]",
       "c": "Tennis is $0.3$ in total and swimming $0.6$."
      },
      {
       "k": "The regions are $0.18$ tennis only, $0.12$ both, $0.48$ swimming only and $0.22$ neither, with sum $1$."
      }
     ],
     "ans": "$x = 0.3$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "The club has $250$ members. How many are expected to do both?",
     "sol": [
      {
       "p": "Multiply the number of members by the probability of both."
      },
      {
       "w": "$250 \\times 0.12 = 30$",
       "r": "Use the overlap.",
       "m": "A1",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$n = 250$, $p = 0.12$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "k": "$10\\%$ of $250$ is $25$ and $2\\%$ is $5$, and $25 + 5 = 30$."
      }
     ],
     "ans": "$30$ members"
    }
   ],
   "marks": 6,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-f10",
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
    2
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "The new drink",
   "stem": "A café gives $240$ guests a free cup of a new drink and asks if they like it.\n\n| ¦ Likes it ¦ Does not like it ¦ Total\n| Student ¦ $81$ ¦ $27$ ¦ $108$\n| Teacher ¦ $75$ ¦ $57$ ¦ $132$\n| Total ¦ $156$ ¦ $84$ ¦ $240$",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Estimate the probability that a guest likes the drink.",
     "sol": [
      {
       "p": "Use the proportion for all the guests."
      },
      {
       "w": "$\\dfrac{156}{240} = 0.65$",
       "r": "Divide those who like it by all guests.",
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
       "k": "$\\dfrac{84}{240} = 0.35$ is the rest."
      }
     ],
     "ans": "$0.65$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a student likes it. Compare it with (a).",
     "sol": [
      {
       "p": "Use only the row for students."
      },
      {
       "w": "$\\dfrac{81}{108} = 0.75$",
       "r": "Divide within the row.",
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
       "w": "It is greater than $0.65$",
       "r": "Compare.",
       "m": "A1"
      },
      {
       "k": "Three of four students like it, since $3 \\times 27 = 81$."
      }
     ],
     "ans": "$0.75$, more than $0.65$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Are \"student\" and \"likes it\" independent for these guests? Explain.",
     "sol": [
      {
       "p": "Use the two values from (a) and (b)."
      },
      {
       "w": "$P(\\text{likes it} \\mid \\text{student}) \\ne P(\\text{likes it})$",
       "r": "Compare $0.75$ with $0.65$.",
       "m": "M1",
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
       "w": "They are not independent. Students like the drink more often",
       "r": "Conclude in context.",
       "m": "A1"
      },
      {
       "k": "For independent events, $0.65 \\times 108 \\approx 70$ students would like it, not $81$."
      }
     ],
     "ans": "Not independent"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Two of the $240$ guests are chosen at random for a prize, one after the other. Find the probability that both like the drink, to $4$ decimal places.",
     "sol": [
      {
       "p": "The second guest is chosen from those who are left."
      },
      {
       "w": "$\\dfrac{156}{240} \\times \\dfrac{155}{239}$",
       "r": "One guest fewer in both numbers.",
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
       "w": "$= 0.4215$ $(0.421548\\ldots)$",
       "r": "Multiply and round.",
       "m": "A1"
      },
      {
       "k": "Since the group is large, $0.65^2 = 0.4225$ is almost the same."
      }
     ],
     "ans": "$0.4215$"
    }
   ],
   "marks": 7,
   "pages": [
    3,
    6,
    7,
    8
   ],
   "calc": true
  },
  {
   "id": "r9-a-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "A game with two dice",
   "stem": "Two fair dice are rolled. $S$ is the sum of the two numbers.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that $P(S = 7) = \\dfrac16$.",
     "sol": [
      {
       "p": "Count the pairs with sum $7$ among the $36$ equally likely pairs."
      },
      {
       "w": "$(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)$",
       "r": "Six pairs.",
       "m": "M1",
       "rules": [
        [
         "Equally likely outcomes",
         "$P(A) = \\dfrac{\\text{outcomes in } A}{\\text{all outcomes}}$",
         "$6 \\times 6 = 36$ pairs"
        ]
       ],
       "y": "Each outcome has the same share of the total $1$, so counting them is enough."
      },
      {
       "w": "$\\dfrac{6}{36} = \\dfrac16$",
       "r": "Divide by all pairs.",
       "m": "A1"
      },
      {
       "k": "For every number on the first die there is exactly one number on the second that makes $7$."
      }
     ],
     "ans": "$P(S = 7) = \\dfrac{6}{36} = \\dfrac16$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the probability that $S = 7$ or the two numbers are equal.",
     "sol": [
      {
       "p": "First ask if the two events can happen together."
      },
      {
       "w": "Two equal numbers have an even sum, so the sum is not $7$",
       "r": "The events are mutually exclusive.",
       "m": "R1",
       "rules": [
        [
         "Mutually exclusive events",
         "$P(A \\cap B) = 0$",
         "no pair is in both"
        ]
       ],
       "y": "The two events cannot happen in the same trial, so there is nothing in the overlap."
      },
      {
       "w": "$P(\\text{equal}) = \\dfrac{6}{36}$",
       "r": "$(1,1)$ to $(6,6)$.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{6}{36} + \\dfrac{6}{36} = \\dfrac13$",
       "r": "Add, with no overlap.",
       "m": "A1",
       "rules": [
        [
         "Addition of exclusive events",
         "$P(A \\text{ or } B) = P(A) + P(B)$ when $A$ and $B$ cannot happen together",
         "$\\dfrac16 + \\dfrac16$"
        ]
       ],
       "y": "With no overlap, no outcome is counted twice."
      },
      {
       "k": "$12$ of the $36$ pairs are in one of the two events, and $\\dfrac{12}{36} = \\dfrac13$."
      }
     ],
     "ans": "$\\dfrac13$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A player rolls the dice $90$ times. How many times does the event in (b) happen, on average?",
     "sol": [
      {
       "p": "Multiply the number of rolls by the probability."
      },
      {
       "w": "$90 \\times \\dfrac13$",
       "r": "Use the answer to (b).",
       "m": "M1",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$n = 90$, $p = \\dfrac13$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "w": "$30$ times",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "$30$ is one third of $90$."
      }
     ],
     "ans": "$30$ times"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Another game uses a die that is not fair. The probabilities of $1$ to $6$ are $y, y, y, y, 2y, 3y$. Find $y$ and the probability of a number greater than $4$.",
     "sol": [
      {
       "p": "The six probabilities add to $1$. This gives $y$."
      },
      {
       "w": "$9y = 1$",
       "r": "$4y + 2y + 3y$.",
       "m": "M1",
       "rules": [
        [
         "Probabilities add to one",
         "$\\sum P(X = x) = 1$",
         "six numbers"
        ]
       ],
       "y": "Exactly one of the listed values happens every time."
      },
      {
       "w": "$y = \\dfrac19$",
       "r": "Divide by $9$.",
       "m": "A1"
      },
      {
       "w": "$2y + 3y = \\dfrac59$",
       "r": "The numbers $5$ and $6$.",
       "m": "A1"
      },
      {
       "k": "The numbers $1$ to $4$ have probability $\\dfrac49$, and $\\dfrac49 + \\dfrac59 = 1$."
      }
     ],
     "ans": "$y = \\dfrac19$ and $\\dfrac59$"
    }
   ],
   "marks": 10,
   "pages": [
    4,
    5,
    9
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "r9-b-s-m1",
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
     "t": "$\\{2, 8\\}$",
     "fb": "Both members are in the set.",
     "ok": true
    },
    {
     "t": "$\\{2, 3\\}$",
     "fb": "$3$ is not in the set.",
     "ok": false,
     "y": "Checked only the first member."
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
   "id": "r9-b-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "In a class of $35$ students, $20$ have a brother, $17$ have a sister and $8$ have both. How many have neither?",
   "opts": [
    {
     "t": "$29$",
     "fb": "These students have at least one.",
     "ok": false,
     "y": "Stopped one step early."
    },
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
    2
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The table shows how $64$ workers eat lunch.\n\n| ¦ Brings food ¦ Buys food ¦ Total\n| Office ¦ $14$ ¦ $26$ ¦ $40$\n| Shop ¦ $15$ ¦ $9$ ¦ $24$\n| Total ¦ $29$ ¦ $35$ ¦ $64$\n\nWhat does the fraction $\\dfrac{9}{64}$ show?",
   "opts": [
    {
     "t": "The probability that a worker who buys food is from the shop",
     "fb": "That is $\\dfrac{9}{35}$.",
     "ok": false,
     "y": "Used the whole table for one column."
    },
    {
     "t": "The probability that a worker is from the shop or buys food",
     "fb": "That needs three cells, $\\dfrac{50}{64}$.",
     "ok": false,
     "y": "Mixed up \"and\" and \"or\"."
    },
    {
     "t": "The probability that a random worker is from the shop and buys food",
     "fb": "$9$ workers are in both groups, out of all $64$.",
     "ok": true
    },
    {
     "t": "The probability that a shop worker buys food",
     "fb": "That is $\\dfrac{9}{24}$.",
     "ok": false,
     "y": "Used the whole table for one row."
    }
   ],
   "sol": [
    {
     "p": "The bottom number tells which group you choose from. The top number tells which cells you count."
    },
    {
     "w": "$64$ is every worker",
     "r": "So the choice is from the whole table."
    },
    {
     "w": "$9$ is the cell \"shop\" and \"buys food\"",
     "r": "One cell means \"and\".",
     "rules": [
      [
       "Probability",
       "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
       "$9$ of $64$ workers"
      ]
     ],
     "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
    },
    {
     "k": "The four cells $14 + 26 + 15 + 9$ add to $64$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "Two fair dice are rolled. You want the probability that the two numbers are different. What is the fastest way?",
   "opts": [
    {
     "t": "Use $\\dfrac12$, because they are equal or different",
     "fb": "Two cases need not be equally likely.",
     "ok": false,
     "y": "Took two outcomes as equally likely."
    },
    {
     "t": "Find the probability of equal numbers and subtract it from $1$",
     "fb": "Only $6$ outcomes to count.",
     "ok": true
    },
    {
     "t": "Multiply $\\dfrac56$ by $\\dfrac56$",
     "fb": "This is \"no six\" with two dice.",
     "ok": false,
     "y": "Used a product that answers another question."
    },
    {
     "t": "List all $30$ outcomes with different numbers",
     "fb": "It works, but it takes long.",
     "ok": false,
     "y": "Did not use the opposite event."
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
    4
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-m5",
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
     "t": "$1.06$",
     "fb": "The overlap was counted twice.",
     "ok": false,
     "y": "Added $0.55$ and $0.51$ without subtracting."
    },
    {
     "t": "$0.24$",
     "fb": "This is \"swims and runs\".",
     "ok": false,
     "y": "Mixed up \"or\" and \"and\"."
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
    5
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A basket has $4$ apples and $6$ pears. Two pieces are taken one after the other. In which case are \"first is an apple\" and \"second is an apple\" independent?",
   "opts": [
    {
     "t": "The first piece does not go back.",
     "fb": "Then $3$ or $4$ apples are left.",
     "ok": false,
     "y": "Did not see that the basket changes."
    },
    {
     "t": "In both cases",
     "fb": "Without putting it back, the first piece changes the chance.",
     "ok": false,
     "y": "Thought that random always means independent."
    },
    {
     "t": "In neither case",
     "fb": "If it goes back, nothing changes.",
     "ok": false,
     "y": "Thought that two draws always affect each other."
    },
    {
     "t": "The first piece goes back before the second is taken.",
     "fb": "The basket is the same for both.",
     "ok": true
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
    6
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "[[tree Sunny 0.6 > Picnic 0.7, None 0.3 | Cloudy 0.4 > Picnic 0.2, None 0.8]]\n\nWhat does the number $0.2$ in the tree tell you?",
   "opts": [
    {
     "t": "The probability of a picnic is $0.2$.",
     "fb": "Both paths to \"picnic\" are needed for that.",
     "ok": false,
     "y": "Left out the condition."
    },
    {
     "t": "If there is a picnic, the probability of clouds is $0.2$.",
     "fb": "The condition comes first in the tree.",
     "ok": false,
     "y": "Read the tree from right to left."
    },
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
    7
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Of the people who buy a ticket online, $30\\%$ are under $20$. Of the people under $20$ who buy a ticket, $85\\%$ buy it online. Which statement is right?",
   "opts": [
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
    },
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
    8
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-m9",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A bag has red and blue counters. $P(\\text{red}) = 3 \\times P(\\text{blue})$. A student says $P(\\text{blue}) = \\dfrac13$. What is $P(\\text{blue})$?",
   "opts": [
    {
     "t": "$\\dfrac34$",
     "fb": "This is $P(\\text{red})$.",
     "ok": false,
     "y": "Found the other color."
    },
    {
     "t": "$\\dfrac12$",
     "fb": "Then the two colors would be equally likely.",
     "ok": false,
     "y": "Thought that two colors always share equally."
    },
    {
     "t": "$\\dfrac13$",
     "fb": "Then $P(\\text{red}) = 1$, and the total is more than $1$.",
     "ok": false,
     "y": "Compared red with blue only."
    },
    {
     "t": "$\\dfrac14$",
     "fb": "If $P(\\text{blue}) = b$, then $3b + b = 1$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Let $b$ be $P(\\text{blue})$. Write the other probability with $b$ too."
    },
    {
     "w": "$3b + b = 1$",
     "r": "A counter is red or blue.",
     "rules": [
      [
       "Probabilities add to one",
       "$\\sum P(X = x) = 1$",
       "red $3b$, blue $b$"
      ]
     ],
     "y": "Exactly one of the listed values happens every time."
    },
    {
     "w": "$b = \\dfrac14$",
     "r": "Divide by $4$."
    },
    {
     "k": "$\\dfrac34$ is three times $\\dfrac14$, and together they make $1$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-f1",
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
   "id": "r9-b-s-f2",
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
    2
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Rain and the bus",
   "stem": "For $60$ days, Tan writes down if it rains and if the bus is late.\n\n| ¦ Late ¦ On time ¦ Total\n| Rain ¦ $15$ ¦ $9$ ¦ ?\n| No rain ¦ ? ¦ $30$ ¦ ?\n| Total ¦ ? ¦ ? ¦ $60$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Complete the table.",
     "sol": [
      {
       "p": "Start with the row or column that has only one gap."
      },
      {
       "w": "Rain total: $15 + 9 = 24$, on time total: $9 + 30 = 39$",
       "r": "Add across and down.",
       "m": "A1",
       "rules": [
        [
         "Two-way table totals",
         "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
         "rain row and \"on time\" column"
        ]
       ],
       "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
      },
      {
       "w": "No rain total: $60 - 24 = 36$, so the missing cell is $36 - 30 = 6$",
       "r": "Use the total of $60$ days.",
       "m": "A1"
      },
      {
       "w": "Late total: $15 + 6 = 21$",
       "r": "Add down.",
       "m": "A1"
      },
      {
       "k": "The last row and the last column both add to $60$ days: $21 + 39$ and $24 + 36$."
      }
     ],
     "ans": "Rain: $15, 9, 24$. No rain: $6, 30, 36$. Total: $21, 39, 60$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A day is chosen at random. Find $P(\\text{rain} \\cap \\text{late})$ and $P(\\text{late}')$.",
     "sol": [
      {
       "p": "One is a single cell. The other is a column total."
      },
      {
       "w": "$\\dfrac{15}{60} = 0.25$",
       "r": "Cell \"rain\" and \"late\".",
       "m": "A1",
       "rules": [
        [
         "Probability",
         "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
         "$15$ of $60$ days"
        ]
       ],
       "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
      },
      {
       "w": "$\\dfrac{39}{60} = 0.65$",
       "r": "\"Not late\" is the \"on time\" column.",
       "m": "A1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "$1 - \\dfrac{21}{60}$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "k": "$P(\\text{late}) = \\dfrac{21}{60} = 0.35$, and $1 - 0.35 = 0.65$."
      }
     ],
     "ans": "$0.25$ and $0.65$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find $P(\\text{rain} \\cup \\text{late})$.",
     "sol": [
      {
       "p": "Take the days with rain, late or both, and count each day once."
      },
      {
       "w": "$15 + 9 + 6 = 30$",
       "r": "Three cells.",
       "m": "M1",
       "rules": [
        [
         "Size of a union",
         "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
         "$24 + 21 - 15 = 30$"
        ]
       ],
       "y": "Adding the two sizes counts the overlap twice, so take it away once."
      },
      {
       "w": "$\\dfrac{30}{60} = 0.5$",
       "r": "Divide by all days.",
       "m": "A1"
      },
      {
       "k": "The other half is the $30$ days with no rain and the bus on time."
      }
     ],
     "ans": "$0.5$"
    }
   ],
   "marks": 7,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-f4",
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
    4
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-f5",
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
    5
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-f6",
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
   "id": "r9-b-s-f7",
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
    7
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-f8",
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
    8
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "A Venn diagram with letters",
   "stem": "The Venn diagram shows the probabilities for two events $A$ and $B$.\n\n[[venn A B | 2k | 0.15 | k | 0.25]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $k$.",
     "sol": [
      {
       "p": "The four regions cover everything that can happen."
      },
      {
       "w": "$2k + 0.15 + k + 0.25 = 1$",
       "r": "Add the four regions.",
       "m": "M1",
       "rules": [
        [
         "Probabilities add to one",
         "$\\sum P(X = x) = 1$",
         "four regions"
        ]
       ],
       "y": "Exactly one of the listed values happens every time."
      },
      {
       "w": "$3k = 0.6$, so $k = 0.2$",
       "r": "Subtract $0.4$ and divide by $3$.",
       "m": "A1"
      },
      {
       "k": "With $k = 0.2$ the regions are $0.4$, $0.15$, $0.2$ and $0.25$, which add to $1$."
      }
     ],
     "ans": "$k = 0.2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $P(A)$ and $P(B)$.",
     "sol": [
      {
       "p": "Each circle has two regions."
      },
      {
       "w": "$P(A) = 0.4 + 0.15 = 0.55$",
       "r": "Add the overlap to the left part.",
       "m": "A1",
       "rules": [
        [
         "Regions of a Venn diagram",
         "overlap first, then \"only $A$\" $= A - $ overlap, and all regions add to the total",
         "the circle $A$ is $2k$ and the overlap"
        ]
       ],
       "y": "Each outcome lies in exactly one region."
      },
      {
       "w": "$P(B) = 0.2 + 0.15 = 0.35$",
       "r": "Add the overlap to the right part.",
       "m": "A1"
      },
      {
       "k": "$0.55 + 0.35 - 0.15 = 0.75$, and outside both is $0.25$."
      }
     ],
     "ans": "$P(A) = 0.55$, $P(B) = 0.35$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Are $A$ and $B$ independent? Show your reason.",
     "sol": [
      {
       "p": "Compare the overlap with the product of the two probabilities."
      },
      {
       "w": "$0.55 \\times 0.35 = 0.1925$",
       "r": "Multiply.",
       "m": "M1",
       "rules": [
        [
         "Test for independence",
         "$P(A \\mid B) = P(A)$",
         "$P(A) = 0.55$, $P(B) = 0.35$"
        ]
       ],
       "y": "Independent means that knowing $B$ happened does not change the chance of $A$."
      },
      {
       "w": "$0.1925 \\neq 0.15$, so they are not independent",
       "r": "Compare with the overlap.",
       "m": "A1"
      },
      {
       "k": "$P(A \\mid B) = \\dfrac{0.15}{0.35} = 0.43$, which is different from $P(A) = 0.55$."
      }
     ],
     "ans": "No: $0.55 \\times 0.35 = 0.1925$, but $P(A \\cap B) = 0.15$"
    }
   ],
   "marks": 6,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-f10",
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
    2,
    5
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-f11",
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
    3,
    6,
    8
   ],
   "calc": true
  },
  {
   "id": "r9-b-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "A box of chocolates",
   "stem": "A box has $12$ chocolates. $5$ are dark and the rest are milk chocolates. Lin takes one at random, eats it, and then takes another one.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Draw a tree diagram with all the probabilities.",
     "sol": [
      {
       "p": "After the first chocolate there are $11$ left. Its type decides how many of each are left."
      },
      {
       "w": "first: dark $\\dfrac{5}{12}$, milk $\\dfrac{7}{12}$",
       "r": "$12 - 5 = 7$ milk chocolates.",
       "m": "A1",
       "rules": [
        [
         "Dependent events",
         "$P(A \\text{ then } B) = P(A) \\times P(B \\text{ after } A)$",
         "the first chocolate is not put back"
        ]
       ],
       "y": "The first result changes what is left, so the second chance is worked out from the new total."
      },
      {
       "w": "after dark: $\\dfrac{4}{11}$ and $\\dfrac{7}{11}$; after milk: $\\dfrac{5}{11}$ and $\\dfrac{6}{11}$",
       "r": "Take one away from the type that was eaten.",
       "m": "A1"
      },
      {
       "w": "[[tree Dark 5/12 > Dark 4/11, Milk 7/11 | Milk 7/12 > Dark 5/11, Milk 6/11]]",
       "r": "Draw two pairs of second branches.",
       "m": "A1"
      },
      {
       "k": "Each pair of branches adds to $1$: $\\dfrac{4}{11} + \\dfrac{7}{11} = 1$ and $\\dfrac{5}{11} + \\dfrac{6}{11} = 1$."
      }
     ],
     "ans": "A tree with $\\dfrac{5}{12}, \\dfrac{7}{12}$, then $\\dfrac{4}{11}, \\dfrac{7}{11}$ and $\\dfrac{5}{11}, \\dfrac{6}{11}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that both are dark.",
     "sol": [
      {
       "p": "Follow one path of the tree."
      },
      {
       "w": "$\\dfrac{5}{12} \\times \\dfrac{4}{11}$",
       "r": "Multiply along the path.",
       "m": "M1",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         "dark, then dark again"
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "w": "$\\dfrac{20}{132} = \\dfrac{5}{33}$",
       "r": "Write the fraction in simplest form.",
       "m": "A1"
      },
      {
       "k": "As a decimal it is $0.152$, less than $\\dfrac{5}{12} = 0.417$, as expected for two conditions."
      }
     ],
     "ans": "$\\dfrac{5}{33}$, about $0.152$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the probability that at least one is milk.",
     "sol": [
      {
       "p": "\"At least one milk\" is the opposite of \"both dark\"."
      },
      {
       "w": "$1 - \\dfrac{5}{33}$",
       "r": "Use (b).",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "$P(\\text{both dark}) = \\dfrac{5}{33}$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$\\dfrac{28}{33}$",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "The other three paths give $\\dfrac{35 + 35 + 42}{132} = \\dfrac{112}{132} = \\dfrac{28}{33}$."
      }
     ],
     "ans": "$\\dfrac{28}{33}$, about $0.848$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Another box has $n$ chocolates, and $3$ of them are dark. Two are taken in the same way. The probability that both are dark is $\\dfrac{1}{15}$. Find $n$.",
     "sol": [
      {
       "p": "Write the same product with $n$. This gives a quadratic equation."
      },
      {
       "w": "$\\dfrac3n \\times \\dfrac{2}{n - 1} = \\dfrac{1}{15}$",
       "r": "Three dark, then two dark.",
       "m": "M1",
       "rules": [
        [
         "General multiplication rule",
         "$P(A \\text{ and } B) = P(A) \\times P(B \\mid A)$",
         "$n$ chocolates, then $n - 1$"
        ]
       ],
       "y": "Take the share with $A$, then the share of those that also has $B$."
      },
      {
       "w": "$n(n - 1) = 90$, so $n^2 - n - 90 = 0$",
       "r": "Cross multiply.",
       "m": "M1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$(n - 10)(n + 9) = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$n = 10$",
       "r": "The other solution, $-9$, cannot be a number of chocolates.",
       "m": "A1"
      },
      {
       "k": "With $n = 10$: $\\dfrac{3}{10} \\times \\dfrac29 = \\dfrac{6}{90} = \\dfrac{1}{15}$."
      }
     ],
     "ans": "$n = 10$"
    }
   ],
   "marks": 10,
   "pages": [
    4,
    7,
    9
   ],
   "calc": true
  }
 ]
};
