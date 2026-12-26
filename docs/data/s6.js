window.UNITS=window.UNITS||{};
window.UNITS.s6={
 "id": "s6",
 "no": 6,
 "title": "Analyzing Random Variables",
 "pages": [
  {
   "n": 1,
   "title": "Discrete probability distributions and their mean",
   "skills": "6.1",
   "topic": "Random variables",
   "uses": [],
   "goal": "Read and complete a probability distribution, and find and interpret its mean.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s6-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A random variable $X$ can be $1$, $2$, $3$ or $4$. Which list can be the probabilities of these four values, in order?",
     "opts": [
      {
       "t": "$0.25, \\; 0.25, \\; 0.25, \\; 0.15$",
       "fb": "Add them.",
       "ok": false,
       "y": "Accepted a total of $0.9$, which leaves some chance with no value."
      },
      {
       "t": "$0.2, \\; 0.3, \\; 0.1, \\; 0.4$",
       "fb": "All are from $0$ to $1$ and they add to $1$.",
       "ok": true
      },
      {
       "t": "$0.6, \\; 0.5, \\; -0.2, \\; 0.1$",
       "fb": "Look at each number alone.",
       "ok": false,
       "y": "Checked the total only and accepted a negative probability."
      },
      {
       "t": "$0.5, \\; 0.3, \\; 0.3, \\; 0.1$",
       "fb": "Add them.",
       "ok": false,
       "y": "Checked each value but not the total, which is $1.2$."
      }
     ],
     "sol": [
      {
       "p": "There are two things to test: each number by itself, and then the total."
      },
      {
       "w": "$0.2 + 0.3 + 0.1 + 0.4 = 1$",
       "r": "Add the four probabilities and check that none is negative.",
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
       "k": "The other totals are $1.2$, $1.0$ with a negative entry, and $0.9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The table gives the distribution of $X$.\n\n| $x$ ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$\n| $P(x)$ ¦ $0.1$ ¦ $0.2$ ¦ $0.3$ ¦ $0.4$\n\nWhat is the mean of $X$?",
     "opts": [
      {
       "t": "$1.5$",
       "fb": "The four values are not equally likely.",
       "ok": false,
       "y": "Averaged $0, 1, 2, 3$ and ignored the probabilities."
      },
      {
       "t": "$3$",
       "fb": "This is the most likely value.",
       "ok": false,
       "y": "Gave the value with the greatest probability."
      },
      {
       "t": "$0.5$",
       "fb": "The probabilities already do the sharing out.",
       "ok": false,
       "y": "Divided the sum of the products by $4$."
      },
      {
       "t": "$2$",
       "fb": "Larger values are more likely, so the mean is above $1.5$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The mean is a weighted average, so each value counts by its probability."
      },
      {
       "w": "$0(0.1) + 1(0.2) + 2(0.3) + 3(0.4)$",
       "r": "Multiply each value by its probability.",
       "rules": [
        [
         "Mean of a random variable",
         "$\\mu = \\sum x\\,P(x)$",
         ""
        ]
       ],
       "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
      },
      {
       "w": "$= 0 + 0.2 + 0.6 + 1.2 = 2$",
       "r": "Add the products."
      },
      {
       "k": "The bars get taller to the right, so the balance point is right of the middle, $1.5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p1-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "In the distribution below, $k$ is a number. How do you find it?\n\n| $x$ ¦ $10$ ¦ $20$ ¦ $30$ ¦ $40$\n| $P(x)$ ¦ $k$ ¦ $2k$ ¦ $0.3$ ¦ $0.1$",
     "opts": [
      {
       "t": "Solve $k + 2k = 0.3 + 0.1$",
       "fb": "The two halves need not be equal.",
       "ok": false,
       "y": "Balanced the unknown and the known probabilities."
      },
      {
       "t": "Solve $k + 2k = 1$",
       "fb": "There are two more values.",
       "ok": false,
       "y": "Left out the known probabilities."
      },
      {
       "t": "Solve $10k + 40k + 9 + 4 = 1$",
       "fb": "This total is the mean, which is not given.",
       "ok": false,
       "y": "Set the mean equal to $1$ instead of the sum of the probabilities."
      },
      {
       "t": "Solve $k + 2k + 0.3 + 0.1 = 1$",
       "fb": "The probabilities have a fixed total.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "One fact links all the probabilities, whatever the values of $X$ are."
      },
      {
       "w": "$3k + 0.4 = 1$",
       "r": "Add the four probabilities and set the sum equal to $1$.",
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
       "w": "$k = 0.2$",
       "r": "Subtract $0.4$, then divide by $3$."
      },
      {
       "k": "The row becomes $0.2, 0.4, 0.3, 0.1$, which adds to $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Let $X$ be the number of people in a car that enters a parking lot. The mean of $X$ is $2.4$. What does this mean?",
     "opts": [
      {
       "t": "Half of the cars have more than $2.4$ people.",
       "fb": "That describes a median.",
       "ok": false,
       "y": "Confused the mean with the middle value."
      },
      {
       "t": "The next car will have $2$ or $3$ people.",
       "fb": "One car can have any number.",
       "ok": false,
       "y": "Used a long-run average to predict a single result."
      },
      {
       "t": "Most cars have $2.4$ people.",
       "fb": "No car can have $2.4$ people.",
       "ok": false,
       "y": "Took the mean for the most common value."
      },
      {
       "t": "Over very many cars, the average number of people is about $2.4$.",
       "fb": "The mean describes the long run.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A mean of a random variable describes many repetitions, not one result."
      },
      {
       "w": "$\\mu = \\sum x\\,P(x) = 2.4$",
       "r": "Each number of people is weighted by how often it happens.",
       "rules": [
        [
         "Mean of a random variable",
         "$\\mu = \\sum x\\,P(x)$",
         ""
        ]
       ],
       "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
      },
      {
       "w": "So many cars have about $2.4$ people each on average",
       "r": "Put this into the context."
      },
      {
       "k": "In $1000$ cars you would expect about $2400$ people."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p1-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The bar graph shows the distribution of the number of parcels $X$ that an office receives in a day. What is $P(X \\ge 2)$?\n\n[[bars 0.15 0.35 0.3 0.2 | 0 1 2 3 | xl $x$ | yl Probability | vals]]",
     "opts": [
      {
       "t": "$0.2$",
       "fb": "$2$ is included.",
       "ok": false,
       "y": "Used \"more than $2$\" instead of \"at least $2$\"."
      },
      {
       "t": "$0.5$",
       "fb": "Add the bars at $2$ and $3$.",
       "ok": true
      },
      {
       "t": "$0.8$",
       "fb": "This is the chance of $2$ or fewer.",
       "ok": false,
       "y": "Added the bars on the wrong side."
      },
      {
       "t": "$0.3$",
       "fb": "This is $P(X = 2)$.",
       "ok": false,
       "y": "Used one bar only."
      }
     ],
     "sol": [
      {
       "p": "\"At least $2$\" covers the bar at $2$ and everything to its right."
      },
      {
       "f": "[[bars 0.15 0.35 0.3 0.2 | 0 1 2 3 | xl $x$ | yl Probability | hl 3,4]]",
       "c": "The two darker bars are the values that count."
      },
      {
       "w": "$0.3 + 0.2 = 0.5$",
       "r": "Add the probabilities of $2$ and $3$.",
       "rules": [
        [
         "Addition principle",
         "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
         ""
        ]
       ],
       "y": "Separate cases share nothing, so no result is counted twice."
      },
      {
       "k": "The bars that are left out have $0.15 + 0.35 = 0.5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Drinks in a day",
     "stem": "Let $X$ be the number of cups of coffee that a randomly chosen teacher drinks in a day.\n\n| $x$ ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$\n| $P(x)$ ¦ $0.10$ ¦ $0.25$ ¦ $0.30$ ¦ $0.20$ ¦ $0.15$\n\nGive rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the probability that the teacher drinks at least $3$ cups.",
       "sol": [
        {
         "p": "\"At least $3$\" means $3$ or $4$ here."
        },
        {
         "f": "[[bars 0.1 0.25 0.3 0.2 0.15 | 0 1 2 3 4 | xl $x$, cups of coffee | yl Probability | hl 4,5]]",
         "c": ""
        },
        {
         "w": "$0.20 + 0.15 = 0.35$",
         "r": "Add the probabilities of $3$ and $4$ cups.",
         "m": "A1",
         "rules": [
          [
           "Addition principle",
           "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
           ""
          ]
         ],
         "y": "Separate cases share nothing, so no result is counted twice."
        },
        {
         "k": "The first three probabilities add to $0.65$, which is the rest."
        }
       ],
       "ans": "$0.35$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the mean of $X$.",
       "sol": [
        {
         "p": "Weight each number of cups by its probability."
        },
        {
         "w": "$0(0.10) + 1(0.25) + 2(0.30) + 3(0.20) + 4(0.15)$",
         "r": "Multiply across each column.",
         "m": "M1",
         "rules": [
          [
           "Mean of a random variable",
           "$\\mu = \\sum x\\,P(x)$",
           ""
          ]
         ],
         "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
        },
        {
         "w": "$= 2.05$ cups",
         "r": "Add the five products.",
         "m": "A1"
        },
        {
         "k": "The tallest bar is at $2$, and the graph is nearly balanced there."
        }
       ],
       "ans": "$2.05$ cups"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Interpret the mean.",
       "sol": [
        {
         "p": "Write a sentence about many teachers, with the unit."
        },
        {
         "w": "Over many randomly chosen teachers, the average is about $2.05$ cups a day",
         "r": "Mention the long run, the number and the context.",
         "m": "A1",
         "rules": [
          [
           "Mean of a random variable",
           "$\\mu = \\sum x\\,P(x)$",
           ""
          ]
         ],
         "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
        },
        {
         "k": "$2.05$ is not a possible value of $X$, so the sentence cannot be about one teacher."
        }
       ],
       "ans": "On average, about $2.05$ cups a day over many teachers"
      }
     ],
     "marks": 4
    },
    {
     "id": "s6-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Goals in a match",
     "stem": "Let $X$ be the number of goals that a team scores in a match.\n\n| $x$ ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$\n| $P(x)$ ¦ $0.20$ ¦ $0.30$ ¦ $0.25$ ¦ $k$ ¦ $0.10$\n\nGive rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $k$.",
       "sol": [
        {
         "p": "Only one probability is missing, so it must fill up the total."
        },
        {
         "w": "$0.20 + 0.30 + 0.25 + k + 0.10 = 1$",
         "r": "Write the sum of all the probabilities.",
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
         "w": "$k = 0.15$",
         "r": "Subtract $0.85$ from $1$.",
         "m": "A1"
        },
        {
         "k": "$0.15$ is a possible probability, between the values for $2$ and $4$ goals."
        }
       ],
       "ans": "$k = 0.15$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the mean number of goals.",
       "sol": [
        {
         "p": "With the table complete, multiply each number of goals by its probability."
        },
        {
         "w": "$0(0.20) + 1(0.30) + 2(0.25) + 3(0.15) + 4(0.10)$",
         "r": "Write the sum of the products.",
         "m": "M1",
         "rules": [
          [
           "Mean of a random variable",
           "$\\mu = \\sum x\\,P(x)$",
           ""
          ]
         ],
         "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
        },
        {
         "w": "$= 1.65$ goals",
         "r": "Add $0.30$, $0.50$, $0.45$ and $0.40$.",
         "m": "A1"
        },
        {
         "k": "In $100$ matches the team would score about $165$ goals."
        }
       ],
       "ans": "$1.65$ goals"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that the team scores more goals than its mean.",
       "sol": [
        {
         "p": "Decide which whole numbers are greater than $1.65$."
        },
        {
         "w": "$P(X > 1.65) = P(X \\ge 2)$",
         "r": "Goals are whole numbers, so start at $2$.",
         "m": "M1"
        },
        {
         "w": "$0.25 + 0.15 + 0.10 = 0.5$",
         "r": "Add the probabilities.",
         "m": "A1",
         "rules": [
          [
           "Addition principle",
           "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
           ""
          ]
         ],
         "y": "Separate cases share nothing, so no result is counted twice."
        },
        {
         "k": "$0$ and $1$ goals together have probability $0.5$ too."
        }
       ],
       "ans": "$0.5$"
      }
     ],
     "marks": 6
    },
    {
     "id": "s6-p1-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Two spinners",
     "stem": "Two fair spinners each show $1$, $2$ or $3$ with equal probability. Let $T$ be the total of the two numbers.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the probability distribution of $T$ in a table.",
       "sol": [
        {
         "p": "List all nine pairs in a grid, then count how often each total appears."
        },
        {
         "w": "There are $3 \\times 3 = 9$ equally likely pairs",
         "r": "Count the pairs of numbers.",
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
         "w": "Totals $2, 3, 4, 5, 6$ come from $1, 2, 3, 2, 1$ pairs",
         "r": "Count the pairs for each total.",
         "m": "M1"
        },
        {
         "w": "$P(2) = \\dfrac19, \\; P(3) = \\dfrac29, \\; P(4) = \\dfrac39, \\; P(5) = \\dfrac29, \\; P(6) = \\dfrac19$",
         "r": "Divide each count by $9$.",
         "m": "A1",
         "rules": [
          [
           "Probability",
           "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
           ""
          ]
         ],
         "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
        },
        {
         "k": "The counts add to $1 + 2 + 3 + 2 + 1 = 9$."
        }
       ],
       "ans": "Totals $2, 3, 4, 5, 6$ with probabilities $\\dfrac19, \\dfrac29, \\dfrac39, \\dfrac29, \\dfrac19$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the mean of $T$.",
       "sol": [
        {
         "p": "The distribution is symmetric, but show the sum to confirm where it balances."
        },
        {
         "f": "[[bars 1 2 3 2 1 | 2 3 4 5 6 | xl $t$, total | yl Number of pairs | ystep 1]]",
         "c": "The graph has a line of symmetry at $4$."
        },
        {
         "w": "$\\dfrac{2(1) + 3(2) + 4(3) + 5(2) + 6(1)}{9}$",
         "r": "Multiply each total by its probability, with $9$ as the common denominator.",
         "m": "M1",
         "rules": [
          [
           "Mean of a random variable",
           "$\\mu = \\sum x\\,P(x)$",
           ""
          ]
         ],
         "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
        },
        {
         "w": "$= \\dfrac{36}{9} = 4$",
         "r": "Add the products and divide.",
         "m": "A1"
        },
        {
         "k": "Each spinner has mean $2$, and $2 + 2 = 4$."
        }
       ],
       "ans": "$4$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Find $P(T \\ge 5)$.",
       "sol": [
        {
         "p": "Use the two largest totals."
        },
        {
         "w": "$\\dfrac29 + \\dfrac19 = \\dfrac13$",
         "r": "Add the probabilities of $5$ and $6$.",
         "m": "A1",
         "rules": [
          [
           "Addition principle",
           "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
           ""
          ]
         ],
         "y": "Separate cases share nothing, so no result is counted twice."
        },
        {
         "k": "The pairs are $(2,3)$, $(3,2)$ and $(3,3)$, three out of nine."
        }
       ],
       "ans": "$\\dfrac13$"
      }
     ],
     "marks": 6
    },
    {
     "id": "s6-p1-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Two missing probabilities",
     "stem": "A random variable $X$ has mean $2.5$ and this distribution.\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$\n| $P(x)$ ¦ $a$ ¦ $0.3$ ¦ $b$ ¦ $0.2$",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $a$ and $b$.",
       "sol": [
        {
         "p": "Two unknowns need two equations. The total gives one and the mean gives the other."
        },
        {
         "w": "$a + b = 0.5$",
         "r": "Make the probabilities add to $1$.",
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
         "w": "$a + 0.6 + 3b + 0.8 = 2.5$, so $a + 3b = 1.1$",
         "r": "Write the mean as a sum of products.",
         "m": "M1",
         "rules": [
          [
           "Mean of a random variable",
           "$\\mu = \\sum x\\,P(x)$",
           "$\\mu = 2.5$"
          ]
         ],
         "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
        },
        {
         "w": "$2b = 0.6$, so $b = 0.3$",
         "r": "Subtract the first equation from the second.",
         "m": "A1"
        },
        {
         "w": "$a = 0.2$",
         "r": "Use $a + b = 0.5$.",
         "m": "A1"
        },
        {
         "k": "The mean is then $0.2 + 0.6 + 0.9 + 0.8 = 2.5$."
        }
       ],
       "ans": "$a = 0.2$, $b = 0.3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$X$ is observed twice, and the two results are independent. Find the probability that they add to $5$.",
       "sol": [
        {
         "p": "List the pairs that add to $5$ and remember that the order can be reversed."
        },
        {
         "w": "$(1, 4), (4, 1), (2, 3), (3, 2)$",
         "r": "Write all the pairs with total $5$.",
         "m": "M1"
        },
        {
         "w": "$2(0.2)(0.2) + 2(0.3)(0.3)$",
         "r": "Multiply for each pair, then add.",
         "m": "M1",
         "rules": [
          [
           "Two independent events",
           "$P(A \\text{ and } B) = P(A) \\times P(B)$",
           "multiply the probabilities of the two results"
          ]
         ],
         "y": "When the first result has no effect on the second, the same share of those cases also gives the second."
        },
        {
         "w": "$= 0.26$",
         "r": "Add $0.08$ and $0.18$.",
         "m": "A1"
        },
        {
         "k": "The mean total is $2 \\times 2.5 = 5$, so a total of $5$ should be a common result."
        }
       ],
       "ans": "$0.26$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Expected value, standard deviation and decisions",
   "skills": "6.2",
   "topic": "Random variables",
   "uses": [
    1
   ],
   "goal": "Measure how much a random variable varies, and use expected values to make decisions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s6-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For each play of a game, the expected net gain of the player is $-5$ baht. What does this mean?",
     "opts": [
      {
       "t": "The game costs $5$ baht to play.",
       "fb": "The price is only one part of the net gain.",
       "ok": false,
       "y": "Confused the price with the expected loss."
      },
      {
       "t": "The player has a $5\\%$ chance to win.",
       "fb": "The number is an amount of money.",
       "ok": false,
       "y": "Read an amount in baht as a percent."
      },
      {
       "t": "The player loses exactly $5$ baht in each play.",
       "fb": "One play can end in a win.",
       "ok": false,
       "y": "Used the average as the result of every play."
      },
      {
       "t": "Over many plays, the player loses about $5$ baht a play on average.",
       "fb": "Expected value is a long-run average.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Say what is averaged, and over what."
      },
      {
       "w": "$\\mu = \\sum x\\,P(x) = -5$",
       "r": "Every possible gain, positive or negative, is weighted by its probability.",
       "rules": [
        [
         "Mean of a random variable",
         "$\\mu = \\sum x\\,P(x)$",
         ""
        ]
       ],
       "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
      },
      {
       "w": "In $1000$ plays the total loss is about $5000$ baht",
       "r": "Use the average for many plays."
      },
      {
       "k": "A player can still win on some days, because $-5$ is only an average."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For a random variable, $\\sum (x - \\mu)^2 P(x) = 2.25$. What is its standard deviation?",
     "opts": [
      {
       "t": "$2.25$",
       "fb": "This is the variance.",
       "ok": false,
       "y": "Stopped before the square root."
      },
      {
       "t": "$5.06$",
       "fb": "The distances are already squared.",
       "ok": false,
       "y": "Squared once more."
      },
      {
       "t": "$1.125$",
       "fb": "Halving is not the inverse of squaring.",
       "ok": false,
       "y": "Divided by $2$ instead of taking the root."
      },
      {
       "t": "$1.5$",
       "fb": "Take the square root of the variance.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The sum is an average of squared distances. One step brings it back to the original unit."
      },
      {
       "w": "$\\sigma = \\sqrt{2.25} = 1.5$",
       "r": "Take the square root.",
       "rules": [
        [
         "SD of a random variable",
         "$\\sigma = \\sqrt{\\sum (x - \\mu)^2\\,P(x)}$",
         ""
        ]
       ],
       "y": "It averages the squared distances from the mean with the same weights, and the root brings back the original units."
      },
      {
       "k": "Squaring $1.5$ gives $2.25$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A ticket costs $50$ baht. With probability $0.1$ it wins a prize of $400$ baht, and otherwise it wins nothing. Which values does the net gain $X$ of a buyer have?",
     "opts": [
      {
       "t": "$350$ and $-50$",
       "fb": "Take the price off both results.",
       "ok": true
      },
      {
       "t": "$400$ and $-50$",
       "fb": "The winner also paid for the ticket.",
       "ok": false,
       "y": "Took off the price only for a loss."
      },
      {
       "t": "$400$ and $0$",
       "fb": "The price of the ticket is missing.",
       "ok": false,
       "y": "Used the prize and not the net gain."
      },
      {
       "t": "$450$ and $-50$",
       "fb": "The price is paid, not received.",
       "ok": false,
       "y": "Added the price to the prize."
      }
     ],
     "sol": [
      {
       "p": "Net gain is what comes in minus what goes out, for each possible result."
      },
      {
       "w": "$400 - 50 = 350$ and $0 - 50 = -50$",
       "r": "Subtract the price from the prize in both cases."
      },
      {
       "w": "$\\mu = 350(0.1) + (-50)(0.9) = -10$",
       "r": "Then the expected gain follows.",
       "rules": [
        [
         "Mean of a random variable",
         "$\\mu = \\sum x\\,P(x)$",
         ""
        ]
       ],
       "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
      },
      {
       "k": "The average prize is $0.1 \\times 400 = 40$ baht, $10$ baht less than the price."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Two delivery routes have the same mean time, $40$ minutes. Route A has standard deviation $3$ minutes and route B has $12$ minutes. A customer needs the food within $50$ minutes. Which route is better?",
     "opts": [
      {
       "t": "Route B, because its times can be much shorter than $40$ minutes",
       "fb": "They can also be much longer.",
       "ok": false,
       "y": "Looked only at the good side of a wide spread."
      },
      {
       "t": "Route B, because a greater standard deviation means faster trips",
       "fb": "Spread does not say which side.",
       "ok": false,
       "y": "Read a wide spread as an advantage in speed."
      },
      {
       "t": "Route A, because its times stay closer to $40$ minutes",
       "fb": "$50$ minutes is far from the mean for A.",
       "ok": true
      },
      {
       "t": "Neither, because the mean times are equal",
       "fb": "The limit of $50$ minutes matters.",
       "ok": false,
       "y": "Compared only the centers."
      }
     ],
     "sol": [
      {
       "p": "The centers are equal, so the choice depends on how often a trip goes past $50$ minutes."
      },
      {
       "f": "[[density 0 80 10 | n 40 3 A | n 40 12 B | mark 50 | xl Time (minutes)]]",
       "c": "An example with normal curves. Much more of B is on the right of $50$ minutes."
      },
      {
       "w": "A: $\\dfrac{50 - 40}{3} = 3.33$. B: $\\dfrac{50 - 40}{12} = 0.833$",
       "r": "Count the standard deviations up to the limit.",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 50$, $\\mu = 40$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "k": "A trip on route B passes $50$ minutes with a time less than one standard deviation above the mean, which is common."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p2-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "$X$ is $0$, $1$ or $2$ with probabilities $0.25$, $0.5$ and $0.25$. What is the standard deviation of $X$? Give the answer to $3$ significant figures.",
     "opts": [
      {
       "t": "$0.5$",
       "fb": "This is the variance.",
       "ok": false,
       "y": "Left out the square root."
      },
      {
       "t": "$0.707$",
       "fb": "The variance is $0.5$.",
       "ok": true
      },
      {
       "t": "$0.816$",
       "fb": "This is for three equally likely values.",
       "ok": false,
       "y": "Ignored the probabilities."
      },
      {
       "t": "$1$",
       "fb": "This is the mean.",
       "ok": false,
       "y": "Gave the center and not the spread."
      }
     ],
     "sol": [
      {
       "p": "Find the mean from the symmetry, then average the squared distances from it."
      },
      {
       "w": "$\\mu = 1$",
       "r": "The distribution is symmetric about $1$."
      },
      {
       "w": "$(0-1)^2(0.25) + (1-1)^2(0.5) + (2-1)^2(0.25) = 0.5$",
       "r": "Weight each squared distance by its probability."
      },
      {
       "w": "$\\sigma = \\sqrt{0.5} = 0.707$ $(0.707106\\ldots)$",
       "r": "Take the square root.",
       "rules": [
        [
         "SD of a random variable",
         "$\\sigma = \\sqrt{\\sum (x - \\mu)^2\\,P(x)}$",
         "$\\mu = 1$"
        ]
       ],
       "y": "It averages the squared distances from the mean with the same weights, and the root brings back the original units."
      },
      {
       "k": "The distances from the mean are $0$ or $1$, so a typical distance between them is right."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Repairing a motorbike",
     "stem": "Let $X$ be the repair cost of a motorbike in one month, in baht.\n\n| $x$ ¦ $0$ ¦ $500$ ¦ $2000$\n| $P(x)$ ¦ $0.7$ ¦ $0.2$ ¦ $0.1$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the expected repair cost.",
       "sol": [
        {
         "p": "\"Expected\" is another word for the mean, so weight each cost by its probability."
        },
        {
         "w": "$0(0.7) + 500(0.2) + 2000(0.1)$",
         "r": "Write the sum of the products.",
         "m": "M1",
         "rules": [
          [
           "Mean of a random variable",
           "$\\mu = \\sum x\\,P(x)$",
           ""
          ]
         ],
         "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
        },
        {
         "w": "$= 300$ baht",
         "r": "Add $100$ and $200$.",
         "m": "A1"
        },
        {
         "k": "In $10$ typical months the costs are two times $500$ and once $2000$, a total of $3000$ baht."
        }
       ],
       "ans": "$300$ baht"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the standard deviation of the cost.",
       "sol": [
        {
         "p": "Find how far each cost is from $300$, square it, and weight it."
        },
        {
         "w": "$(0-300)^2(0.7) + (500-300)^2(0.2) + (2000-300)^2(0.1)$",
         "r": "Write the weighted sum of the squared distances.",
         "m": "M1",
         "rules": [
          [
           "SD of a random variable",
           "$\\sigma = \\sqrt{\\sum (x - \\mu)^2\\,P(x)}$",
           "$\\mu = 300$"
          ]
         ],
         "y": "It averages the squared distances from the mean with the same weights, and the root brings back the original units."
        },
        {
         "w": "$= 63\\,000 + 8000 + 289\\,000 = 360\\,000$",
         "r": "Work out the three terms.",
         "m": "A1"
        },
        {
         "w": "$\\sigma = \\sqrt{360\\,000} = 600$ baht",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "On the calculator, 1-Variable statistics with the costs as the list and the probabilities as the frequency also gives $\\sigma x = 600$."
        }
       ],
       "ans": "$600$ baht"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "The owner saves $300$ baht each month for repairs. Why may this not be enough in a short time?",
       "sol": [
        {
         "p": "Compare the size of the spread with the size of the mean."
        },
        {
         "w": "The cost varies a lot, and one month in ten costs $2000$ baht, much more than the savings",
         "r": "Use the spread or the largest cost.",
         "m": "R1",
         "rules": [
          [
           "SD of a random variable",
           "$\\sigma = \\sqrt{\\sum (x - \\mu)^2\\,P(x)}$",
           ""
          ]
         ],
         "y": "It averages the squared distances from the mean with the same weights, and the root brings back the original units."
        },
        {
         "k": "The standard deviation is twice the mean, so single months are far from average."
        }
       ],
       "ans": "A single repair of $2000$ baht can come before enough is saved"
      }
     ],
     "marks": 6
    },
    {
     "id": "s6-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A game at the school fair",
     "stem": "A player pays $20$ baht and draws one ball from a bag. A gold ball wins $100$ baht, a blue ball wins $30$ baht and a white ball wins nothing. The probabilities are $0.1$, $0.3$ and $0.6$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the distribution of the net gain $X$ of the player.",
       "sol": [
        {
         "p": "Take the price off each prize. The probabilities stay as they are."
        },
        {
         "w": "$100 - 20 = 80$, $\\; 30 - 20 = 10$, $\\; 0 - 20 = -20$",
         "r": "Subtract $20$ baht from each prize.",
         "m": "M1"
        },
        {
         "w": "$P(80) = 0.1, \\; P(10) = 0.3, \\; P(-20) = 0.6$",
         "r": "Write each gain with its probability.",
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
         "k": "The three probabilities add to $1$."
        }
       ],
       "ans": "$80$, $10$, $-20$ with probabilities $0.1$, $0.3$, $0.6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the expected net gain, and say if the game is fair.",
       "sol": [
        {
         "p": "Find the mean of $X$ and compare it with $0$."
        },
        {
         "w": "$80(0.1) + 10(0.3) + (-20)(0.6) = -1$ baht",
         "r": "Weight each gain by its probability.",
         "m": "A1",
         "rules": [
          [
           "Mean of a random variable",
           "$\\mu = \\sum x\\,P(x)$",
           ""
          ]
         ],
         "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
        },
        {
         "w": "Not fair: the player loses $1$ baht a play on average",
         "r": "Compare with an expected gain of $0$.",
         "m": "R1",
         "rules": [
          [
           "Fair game",
           "the expected net gain is $0$",
           ""
          ]
         ],
         "y": "Over many plays, wins and losses then balance out for both sides."
        },
        {
         "k": "The average prize is $10 + 9 = 19$ baht, one baht less than the price."
        }
       ],
       "ans": "$-1$ baht; not fair"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The school hopes to raise $1000$ baht with this game. About how many plays are needed? Suggest one change so that fewer plays are needed.",
       "sol": [
        {
         "p": "What the player loses, the school gains."
        },
        {
         "w": "$\\dfrac{1000}{1} = 1000$ plays",
         "r": "Divide the target by the expected gain of the school for one play.",
         "m": "A1",
         "rules": [
          [
           "Expected number",
           "$n \\times P(A)$",
           "each play earns $1$ baht on average"
          ]
         ],
         "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
        },
        {
         "w": "Raise the price, or lower a prize or its probability",
         "r": "Any change that makes the gain of the player more negative.",
         "m": "R1"
        },
        {
         "k": "At a price of $25$ baht the school gains $6$ baht a play, so about $167$ plays are enough."
        }
       ],
       "ans": "About $1000$ plays; for example, raise the price"
      }
     ],
     "marks": 6
    },
    {
     "id": "s6-p2-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Machine stops",
     "stem": "Let $X$ be the number of times that a machine stops in one day.\n\n| $x$ ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$\n| $P(x)$ ¦ $0.5$ ¦ $0.3$ ¦ $0.1$ ¦ $0.1$\n\nGive rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the mean and the standard deviation of $X$.",
       "sol": [
        {
         "p": "The standard deviation measures distance from the mean, so find the mean first."
        },
        {
         "w": "$\\mu = 0(0.5) + 1(0.3) + 2(0.1) + 3(0.1) = 0.8$",
         "r": "Multiply and add.",
         "m": "A1",
         "rules": [
          [
           "Mean of a random variable",
           "$\\mu = \\sum x\\,P(x)$",
           ""
          ]
         ],
         "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
        },
        {
         "w": "$(0-0.8)^2(0.5) + (1-0.8)^2(0.3) + (2-0.8)^2(0.1) + (3-0.8)^2(0.1)$",
         "r": "Weight the squared distances from $0.8$.",
         "m": "M1",
         "rules": [
          [
           "SD of a random variable",
           "$\\sigma = \\sqrt{\\sum (x - \\mu)^2\\,P(x)}$",
           "$\\mu = 0.8$"
          ]
         ],
         "y": "It averages the squared distances from the mean with the same weights, and the root brings back the original units."
        },
        {
         "w": "$= 0.96$",
         "r": "Add $0.32$, $0.012$, $0.144$ and $0.484$.",
         "m": "A1"
        },
        {
         "w": "$\\sigma = \\sqrt{0.96} = 0.980$ $(0.979795\\ldots)$",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "All the values are within about $2.2$ of the mean, so a spread near $1$ is reasonable."
        }
       ],
       "ans": "$\\mu = 0.8$, $\\sigma = 0.980$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A day is \"bad\" if the number of stops is more than $2$ standard deviations above the mean. Find the probability of a bad day.",
       "sol": [
        {
         "p": "Work out the limit first, then see which values of $X$ are above it."
        },
        {
         "w": "$0.8 + 2(0.979795\\ldots) = 2.76$ $(2.75959\\ldots)$",
         "r": "Go two standard deviations above the mean.",
         "m": "M1",
         "rules": [
          [
           "Value from a z-score",
           "$x = \\mu + z\\sigma$",
           "$\\mu = 0.8$, $z = 2$"
          ]
         ],
         "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
        },
        {
         "w": "$P(X > 2.76) = P(X = 3) = 0.1$",
         "r": "Only $3$ stops is above the limit.",
         "m": "A1"
        },
        {
         "k": "$2$ stops is only about $1.2$ standard deviations above the mean, so it is not bad."
        }
       ],
       "ans": "$0.1$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Interpret the standard deviation in this context.",
       "sol": [
        {
         "p": "Say how far a typical day is from the mean, with units."
        },
        {
         "w": "On a typical day, the number of stops is about $0.98$ away from the mean of $0.8$ stops",
         "r": "Name the distance, the center and the context.",
         "m": "A1",
         "rules": [
          [
           "SD of a random variable",
           "$\\sigma = \\sqrt{\\sum (x - \\mu)^2\\,P(x)}$",
           ""
          ]
         ],
         "y": "It averages the squared distances from the mean with the same weights, and the root brings back the original units."
        },
        {
         "k": "Half of the days have $0$ stops, which is $0.8$ from the mean, close to $0.98$."
        }
       ],
       "ans": "The number of stops typically differs from $0.8$ by about $0.98$"
      }
     ],
     "marks": 7
    },
    {
     "id": "s6-p2-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Phone insurance",
     "stem": "Insurance for a phone costs $900$ baht for a year. A company finds that in one year a phone needs no repair with probability $0.85$, a repair of $3000$ baht with probability $0.10$, and a repair of $8000$ baht with probability $0.05$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the expected repair cost, and the expected profit of the company from one phone.",
       "sol": [
        {
         "p": "The company receives a fixed price and pays a random cost, so find the mean cost first."
        },
        {
         "w": "$0(0.85) + 3000(0.10) + 8000(0.05)$",
         "r": "Weight each cost by its probability.",
         "m": "M1",
         "rules": [
          [
           "Mean of a random variable",
           "$\\mu = \\sum x\\,P(x)$",
           ""
          ]
         ],
         "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
        },
        {
         "w": "$= 700$ baht",
         "r": "Add $300$ and $400$.",
         "m": "A1"
        },
        {
         "w": "$900 - 700 = 200$ baht profit",
         "r": "Subtract the expected cost from the price.",
         "m": "A1"
        },
        {
         "k": "For $100$ phones the company gets $90\\,000$ baht and pays about $70\\,000$ baht."
        }
       ],
       "ans": "$700$ baht; $200$ baht profit"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The expected net gain of a buyer is negative. Give one reason why it can still be sensible to buy the insurance.",
       "sol": [
        {
         "p": "Compare what happens to one buyer in the worst case with what happens on average."
        },
        {
         "w": "The average loss is only $200$ baht, but a repair could cost $8000$ baht at once",
         "r": "Compare the small sure loss with the large possible one.",
         "m": "R1"
        },
        {
         "w": "A person who cannot pay $8000$ baht may prefer the small fixed cost",
         "r": "Link it to the buyer's situation.",
         "m": "R1",
         "rules": [
          [
           "SD of a random variable",
           "$\\sigma = \\sqrt{\\sum (x - \\mu)^2\\,P(x)}$",
           ""
          ]
         ],
         "y": "It averages the squared distances from the mean with the same weights, and the root brings back the original units."
        },
        {
         "k": "A buyer has one phone, so the long-run average does not protect them, while the company has thousands."
        }
       ],
       "ans": "It protects the buyer from a large, unlikely cost"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "The chance of the $8000$ baht repair goes up to $q$, and the chance of the $3000$ baht repair stays the same. For which $q$ does the company make no expected profit?",
       "sol": [
        {
         "p": "No expected profit means that the expected cost equals the price."
        },
        {
         "w": "$3000(0.10) + 8000q = 900$",
         "r": "Set the expected cost equal to $900$.",
         "m": "M1",
         "rules": [
          [
           "Fair game",
           "the expected net gain is $0$",
           ""
          ]
         ],
         "y": "Over many plays, wins and losses then balance out for both sides."
        },
        {
         "w": "$8000q = 600$",
         "r": "Subtract $300$.",
         "m": "M1"
        },
        {
         "w": "$q = 0.075$",
         "r": "Divide by $8000$.",
         "m": "A1"
        },
        {
         "k": "The expected cost is then $300 + 600 = 900$ baht."
        }
       ],
       "ans": "$q = 0.075$"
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
   "title": "Binomial conditions and the binomial formula",
   "skills": "6.3",
   "topic": "Binomial distributions",
   "uses": [
    1
   ],
   "goal": "Decide if a random variable is binomial, and use the formula for the probability of an exact number of successes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s6-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which random variable is binomial?",
     "opts": [
      {
       "t": "The number of rolls of a die until the first six",
       "fb": "The number of trials is not fixed.",
       "ok": false,
       "y": "Checked for success and failure but not for a fixed $n$."
      },
      {
       "t": "The number of red cards when $5$ cards are dealt from a pack without putting any back",
       "fb": "The chance changes with each card.",
       "ok": false,
       "y": "Did not notice that the draws are not independent."
      },
      {
       "t": "The total of $10$ rolls of a die",
       "fb": "This is not a count of successes.",
       "ok": false,
       "y": "Saw a fixed number of rolls but not that each roll has six results."
      },
      {
       "t": "The number of sixes in $10$ rolls of a fair die",
       "fb": "There are $10$ independent rolls with the same chance.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Test each option for all four conditions, and look for the one that fails."
      },
      {
       "w": "Six or not six; rolls are independent; $n = 10$; $p = \\dfrac16$ every time",
       "r": "Check the four conditions for the first option.",
       "rules": [
        [
         "Binomial conditions",
         "two outcomes, independent trials, a fixed number $n$, the same probability $p$ each time",
         ""
        ]
       ],
       "y": "The formula multiplies the same $p$ and $1 - p$ for each of $n$ trials, and that needs all four conditions."
      },
      {
       "k": "For the other three, the condition that fails is the fixed number, the two outcomes and the independence, in that order."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$X$ is binomial with $n = 5$ and $p = 0.3$. What is $P(X = 2)$, to 3 significant figures?",
     "opts": [
      {
       "t": "$0.9$",
       "fb": "This is far too likely.",
       "ok": false,
       "y": "Multiplied $10$ by $0.3^2$ and left out the failures."
      },
      {
       "t": "$0.309$",
       "fb": "There are $10$ orders for the two successes.",
       "ok": true
      },
      {
       "t": "$0.09$",
       "fb": "The three failures are missing.",
       "ok": false,
       "y": "Used only $0.3^2$."
      },
      {
       "t": "$0.0309$",
       "fb": "This is the chance of one order only.",
       "ok": false,
       "y": "Left out the number of ways to place the successes."
      }
     ],
     "sol": [
      {
       "p": "Exactly $2$ successes means also exactly $3$ failures, in any order."
      },
      {
       "w": "$\\dbinom52 = 10$",
       "r": "Count the orders of $2$ successes in $5$ trials.",
       "rules": [
        [
         "Combinations",
         "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
         "$n = 5$, $r = 2$"
        ]
       ],
       "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
      },
      {
       "w": "$10(0.3)^2(0.7)^3 = 0.309$ $(0.3087)$",
       "r": "Multiply the number of orders by the chance of one order.",
       "rules": [
        [
         "Binomial formula",
         "$P(X = x) = \\dbinom{n}{x}p^x(1 - p)^{n - x}$",
         "$n = 5$, $x = 2$, $p = 0.3$"
        ]
       ],
       "y": "$p^x(1 - p)^{n - x}$ is the chance of one order of successes and failures, and $\\dbinom{n}{x}$ counts the orders."
      },
      {
       "k": "The mean is $5 \\times 0.3 = 1.5$, so $2$ should be one of the most likely values."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p3-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Each spin of a wheel wins with probability $0.2$. You spin $5$ times. Which is the quickest way to find the probability of at least one win?",
     "opts": [
      {
       "t": "$5(0.2)$",
       "fb": "This gives $1$, but a win is not certain.",
       "ok": false,
       "y": "Added the chances of events that can happen together."
      },
      {
       "t": "$0.2^5$",
       "fb": "This is five wins.",
       "ok": false,
       "y": "Found \"all\" instead of \"at least one\"."
      },
      {
       "t": "$5(0.2)(0.8)^4$",
       "fb": "This is exactly one win.",
       "ok": false,
       "y": "Left out two, three, four and five wins."
      },
      {
       "t": "$1 - 0.8^5$",
       "fb": "Take away the case with no win.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "\"At least one\" covers five cases. The opposite is just one case."
      },
      {
       "w": "$P(\\text{no win}) = 0.8^5$",
       "r": "Every one of the $5$ spins must lose."
      },
      {
       "w": "$1 - 0.8^5 = 0.672$ $(0.67232)$",
       "r": "Subtract from $1$.",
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
       "k": "Adding the binomial formula for $1$ to $5$ wins gives the same number."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A box holds $10$ batteries and $4$ of them are empty. You take $3$ batteries without putting any back. Is the number of empty ones binomial?",
     "opts": [
      {
       "t": "No, because $3$ is too small",
       "fb": "Any fixed $n$ is allowed.",
       "ok": false,
       "y": "Invented a condition about the size of $n$."
      },
      {
       "t": "Yes, because each battery is empty or not empty",
       "fb": "Check the other conditions too.",
       "ok": false,
       "y": "Stopped after the condition about two outcomes."
      },
      {
       "t": "Yes, with $n = 3$ and $p = 0.4$",
       "fb": "The second draw does not always have $p = 0.4$.",
       "ok": false,
       "y": "Used the first probability for every draw."
      },
      {
       "t": "No, because the chance of an empty one changes after each draw",
       "fb": "The draws are not independent.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Follow the probability from the first draw to the second."
      },
      {
       "w": "First draw: $\\dfrac{4}{10}$",
       "r": "There are $4$ empty ones among $10$."
      },
      {
       "w": "Second draw: $\\dfrac39$ or $\\dfrac49$",
       "r": "It depends on what came first.",
       "rules": [
        [
         "Binomial conditions",
         "two outcomes, independent trials, a fixed number $n$, the same probability $p$ each time",
         ""
        ]
       ],
       "y": "The formula multiplies the same $p$ and $1 - p$ for each of $n$ trials, and that needs all four conditions."
      },
      {
       "k": "If each battery is put back before the next draw, the chance stays at $0.4$ and the variable is binomial."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p3-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "In a town, $25\\%$ of families have a dog. Six families are chosen at random. What is the probability that exactly three have a dog? Give the answer to $3$ significant figures.",
     "opts": [
      {
       "t": "$0.00659$",
       "fb": "The three families can be any of the six.",
       "ok": false,
       "y": "Forgot the factor $\\binom63$."
      },
      {
       "t": "$0.312$",
       "fb": "This is for $p = 0.5$.",
       "ok": false,
       "y": "Treated \"has a dog\" and \"has no dog\" as equally likely."
      },
      {
       "t": "$0.0156$",
       "fb": "The other three families must have no dog.",
       "ok": false,
       "y": "Used only $0.25^3$."
      },
      {
       "t": "$0.132$",
       "fb": "Use $n = 6$, $x = 3$, $p = 0.25$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "There are $6$ trials with the same chance, and we count the successes."
      },
      {
       "f": "[[binom 6 0.25 | hl 3 3 | xl $x$, number of families with a dog]]",
       "c": ""
      },
      {
       "w": "$\\dbinom63(0.25)^3(0.75)^3$",
       "r": "Put the numbers into the formula.",
       "rules": [
        [
         "Binomial formula",
         "$P(X = x) = \\dbinom{n}{x}p^x(1 - p)^{n - x}$",
         "$n = 6$, $x = 3$, $p = 0.25$"
        ]
       ],
       "y": "$p^x(1 - p)^{n - x}$ is the chance of one order of successes and failures, and $\\dbinom{n}{x}$ counts the orders."
      },
      {
       "w": "$= 20(0.015625)(0.421875) = 0.132$ $(0.131835\\ldots)$",
       "r": "Multiply the three factors."
      },
      {
       "k": "The expected number is $1.5$ families, so three is possible but not the most likely."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Growing seeds",
     "stem": "A gardener plants $4$ seeds. Each seed grows with probability $0.7$, independently of the others. Let $X$ be the number of seeds that grow. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $X$ is binomial, and state $n$ and $p$.",
       "sol": [
        {
         "p": "Go through the four conditions one at a time in this context."
        },
        {
         "w": "Each seed grows or does not; the seeds are independent; there are $4$ seeds; the chance is $0.7$ for each",
         "r": "Check all four conditions.",
         "m": "R1",
         "rules": [
          [
           "Binomial conditions",
           "two outcomes, independent trials, a fixed number $n$, the same probability $p$ each time",
           ""
          ]
         ],
         "y": "The formula multiplies the same $p$ and $1 - p$ for each of $n$ trials, and that needs all four conditions."
        },
        {
         "w": "$n = 4$, $p = 0.7$",
         "r": "State the two values.",
         "m": "A1"
        },
        {
         "k": "$X$ can be $0, 1, 2, 3$ or $4$, which is a count of successes."
        }
       ],
       "ans": "$X$ is binomial with $n = 4$, $p = 0.7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that all $4$ seeds grow.",
       "sol": [
        {
         "p": "All four must succeed, and there is only one order for that."
        },
        {
         "w": "$0.7^4$",
         "r": "Multiply the four equal probabilities.",
         "m": "M1",
         "rules": [
          [
           "Binomial formula",
           "$P(X = x) = \\dbinom{n}{x}p^x(1 - p)^{n - x}$",
           "$n = 4$, $x = 4$, $p = 0.7$"
          ]
         ],
         "y": "$p^x(1 - p)^{n - x}$ is the chance of one order of successes and failures, and $\\dbinom{n}{x}$ counts the orders."
        },
        {
         "w": "$= 0.240$ $(0.2401)$",
         "r": "Work out the power.",
         "m": "A1"
        },
        {
         "k": "It is close to a quarter, since $0.7^2$ is close to $0.5$."
        }
       ],
       "ans": "$0.240$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that exactly $3$ seeds grow.",
       "sol": [
        {
         "p": "One seed fails, and it can be any of the four."
        },
        {
         "w": "$\\dbinom43(0.7)^3(0.3)^1$",
         "r": "Put $x = 3$ into the formula.",
         "m": "M1",
         "rules": [
          [
           "Binomial formula",
           "$P(X = x) = \\dbinom{n}{x}p^x(1 - p)^{n - x}$",
           "$n = 4$, $x = 3$, $p = 0.7$"
          ]
         ],
         "y": "$p^x(1 - p)^{n - x}$ is the chance of one order of successes and failures, and $\\dbinom{n}{x}$ counts the orders."
        },
        {
         "w": "$= 0.412$ $(0.4116)$",
         "r": "Work out $4(0.343)(0.3)$.",
         "m": "A1"
        },
        {
         "k": "The mean is $2.8$ seeds, so $3$ should be the most likely number."
        }
       ],
       "ans": "$0.412$"
      }
     ],
     "marks": 6
    },
    {
     "id": "s6-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Guessing on a quiz",
     "stem": "A quiz has $5$ multiple choice questions with $4$ options each. Win guesses every answer. Let $X$ be the number of correct answers. Give rounded answers to $4$ decimal places.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $P(X = 2)$.",
       "sol": [
        {
         "p": "A guess is right with probability $\\dfrac14$, and the five guesses do not affect each other."
        },
        {
         "f": "[[binom 5 0.25 | hl 2 2 | xl $x$, number of correct answers]]",
         "c": ""
        },
        {
         "w": "$\\dbinom52(0.25)^2(0.75)^3$",
         "r": "Use the formula with two successes and three failures.",
         "m": "M1",
         "rules": [
          [
           "Binomial formula",
           "$P(X = x) = \\dbinom{n}{x}p^x(1 - p)^{n - x}$",
           "$n = 5$, $x = 2$, $p = 0.25$"
          ]
         ],
         "y": "$p^x(1 - p)^{n - x}$ is the chance of one order of successes and failures, and $\\dbinom{n}{x}$ counts the orders."
        },
        {
         "w": "$= 0.2637$ $(0.263671\\ldots)$",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "Bpd with $x = 2$, Numtrial $5$, $p = 0.25$ gives the same value."
        }
       ],
       "ans": "$0.2637$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that Win gets at least one answer right.",
       "sol": [
        {
         "p": "Only one case is unwanted: all five wrong."
        },
        {
         "w": "$1 - (0.75)^5$",
         "r": "Subtract the chance of no correct answer from $1$.",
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
         "w": "$= 0.7627$ $(0.762695\\ldots)$",
         "r": "Work out the difference.",
         "m": "A1"
        },
        {
         "k": "The answer must be greater than $0.25$, the chance with only one question."
        }
       ],
       "ans": "$0.7627$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "A friend knows some of the answers and guesses the rest. Explain why the friend's number of correct answers is not binomial.",
       "sol": [
        {
         "p": "Look for the condition that no longer holds for every question."
        },
        {
         "w": "The chance of a correct answer is not the same for each question",
         "r": "It is $1$ for the known answers and $0.25$ for the guesses.",
         "m": "R1",
         "rules": [
          [
           "Binomial conditions",
           "two outcomes, independent trials, a fixed number $n$, the same probability $p$ each time",
           ""
          ]
         ],
         "y": "The formula multiplies the same $p$ and $1 - p$ for each of $n$ trials, and that needs all four conditions."
        },
        {
         "k": "The count from the guessed questions alone would still be binomial."
        }
       ],
       "ans": "The probability is not the same for every question"
      }
     ],
     "marks": 5
    },
    {
     "id": "s6-p3-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Why the formula works",
     "stem": "Each morning a train is full with probability $0.35$, independently of other mornings. Let $X$ be the number of full trains in $3$ mornings. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "List the orders with exactly one full train, and find the probability of each order.",
       "sol": [
        {
         "p": "Write F for a full train and N for one that is not full. Move the single F through the three mornings."
        },
        {
         "w": "FNN, NFN, NNF",
         "r": "List every place for the one full train.",
         "m": "A1"
        },
        {
         "w": "Each has probability $0.35(0.65)^2 = 0.148$ $(0.147875)$",
         "r": "Multiply along each order.",
         "m": "A1",
         "rules": [
          [
           "Independent events",
           "$P(A \\cap B) = P(A) \\times P(B)$",
           "the three mornings"
          ]
         ],
         "y": "When $A$ has no effect on $B$, the same share of the cases with $A$ also have $B$."
        },
        {
         "k": "The factors are the same in each order, only in a different place."
        }
       ],
       "ans": "FNN, NFN, NNF, each $0.148$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use part (a) to find $P(X = 1)$, and show where each number is in the binomial formula.",
       "sol": [
        {
         "p": "Add the equal probabilities of the orders, then match the pieces with the formula."
        },
        {
         "w": "$3(0.147875) = 0.444$ $(0.443625)$",
         "r": "Add three equal probabilities.",
         "m": "A1"
        },
        {
         "w": "$\\dbinom31 = 3$ counts the orders, and $0.35^1(0.65)^2$ is the chance of one order",
         "r": "Match the pieces.",
         "m": "R1",
         "rules": [
          [
           "Binomial formula",
           "$P(X = x) = \\dbinom{n}{x}p^x(1 - p)^{n - x}$",
           "$n = 3$, $x = 1$, $p = 0.35$"
          ]
         ],
         "y": "$p^x(1 - p)^{n - x}$ is the chance of one order of successes and failures, and $\\dbinom{n}{x}$ counts the orders."
        },
        {
         "k": "The chances of $0$, $1$, $2$ and $3$ are $0.275$, $0.444$, $0.239$ and $0.043$, close to $1$ in all."
        }
       ],
       "ans": "$0.444$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability of exactly one full train in $5$ mornings.",
       "sol": [
        {
         "p": "Use the same idea with five places for the full train and four other mornings."
        },
        {
         "w": "$\\dbinom51(0.35)(0.65)^4$",
         "r": "Put $n = 5$ and $x = 1$ into the formula.",
         "m": "M1",
         "rules": [
          [
           "Binomial formula",
           "$P(X = x) = \\dbinom{n}{x}p^x(1 - p)^{n - x}$",
           "$n = 5$, $x = 1$, $p = 0.35$"
          ]
         ],
         "y": "$p^x(1 - p)^{n - x}$ is the chance of one order of successes and failures, and $\\dbinom{n}{x}$ counts the orders."
        },
        {
         "w": "$= 0.312$ $(0.312385\\ldots)$",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "With more mornings, one full train alone is less likely than it was with three."
        }
       ],
       "ans": "$0.312$"
      }
     ],
     "marks": 6
    },
    {
     "id": "s6-p3-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "How many tries?",
     "stem": "A claw machine in a game center gives a win with probability $0.2$ in each try, independently. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the smallest number of tries for which the probability of at least one win is $0.95$ or more.",
       "sol": [
        {
         "p": "Write \"at least one\" through its opposite, then look for the number of tries that makes \"none\" rare enough."
        },
        {
         "w": "$1 - 0.8^n \\ge 0.95$, so $0.8^n \\le 0.05$",
         "r": "Let $n$ be the number of tries.",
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
         "w": "$0.8^{13} = 0.0550$ and $0.8^{14} = 0.0440$",
         "r": "Test whole numbers on both sides of $0.05$.",
         "m": "M1"
        },
        {
         "w": "$n = 14$",
         "r": "Take the first one that works.",
         "m": "A1"
        },
        {
         "k": "With $14$ tries the probability is $0.956$, and with $13$ it is only $0.945$."
        }
       ],
       "ans": "$14$ tries"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "In another game, the probability of $4$ wins in $4$ tries is $0.0081$. Find the probability of exactly $2$ wins in $4$ tries.",
       "sol": [
        {
         "p": "Four wins in four tries depends only on $p$, so find $p$ first."
        },
        {
         "w": "$p^4 = 0.0081$, so $p = 0.3$",
         "r": "Let $p$ be the probability of a win. Take the fourth root.",
         "m": "M1",
         "rules": [
          [
           "Binomial formula",
           "$P(X = x) = \\dbinom{n}{x}p^x(1 - p)^{n - x}$",
           "$n = 4$, $x = 4$"
          ]
         ],
         "y": "$p^x(1 - p)^{n - x}$ is the chance of one order of successes and failures, and $\\dbinom{n}{x}$ counts the orders."
        },
        {
         "w": "$\\dbinom42(0.3)^2(0.7)^2$",
         "r": "Use this probability in the formula.",
         "m": "M1",
         "rules": [
          [
           "Binomial formula",
           "$P(X = x) = \\dbinom{n}{x}p^x(1 - p)^{n - x}$",
           "$n = 4$, $x = 2$, $p = 0.3$"
          ]
         ],
         "y": "$p^x(1 - p)^{n - x}$ is the chance of one order of successes and failures, and $\\dbinom{n}{x}$ counts the orders."
        },
        {
         "w": "$= 0.265$ $(0.2646)$",
         "r": "Work out $6(0.09)(0.49)$.",
         "m": "A1"
        },
        {
         "k": "$0.3^4 = 0.0081$, so the value of $p$ is right."
        }
       ],
       "ans": "$0.265$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A player says, \"I have lost $10$ times, so a win is now more likely.\" Is the player right? Explain.",
       "sol": [
        {
         "p": "Think about what independent tries mean for the next result."
        },
        {
         "w": "No, the chance of a win in the next try is still $0.2$",
         "r": "State the probability.",
         "m": "A1"
        },
        {
         "w": "The tries are independent, so earlier results have no effect",
         "r": "Give the reason.",
         "m": "R1",
         "rules": [
          [
           "Binomial conditions",
           "two outcomes, independent trials, a fixed number $n$, the same probability $p$ each time",
           ""
          ]
         ],
         "y": "The formula multiplies the same $p$ and $1 - p$ for each of $n$ trials, and that needs all four conditions."
        },
        {
         "k": "The chance of a win in the next $10$ tries is $0.893$, the same as it was at the start."
        }
       ],
       "ans": "No, it is still $0.2$"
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
   "title": "Binomial probabilities, mean and standard deviation with a calculator",
   "skills": "6.4",
   "topic": "Binomial distributions",
   "uses": [
    3
   ],
   "goal": "Use Bpd and Bcd for \"at most\", \"at least\" and \"between\", and find the mean and standard deviation of a binomial variable.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s6-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$20\\%$ of the customers of a shop pay with cash. For $50$ random customers, what are the mean and the standard deviation of the number who pay with cash? Give the answer to $3$ significant figures.",
     "opts": [
      {
       "t": "Mean $10$, standard deviation $2.83$",
       "fb": "Use $np$ and $\\sqrt{np(1 - p)}$.",
       "ok": true
      },
      {
       "t": "Mean $40$, standard deviation $2.83$",
       "fb": "This is the expected number who do not pay with cash.",
       "ok": false,
       "y": "Used $1 - p$ in place of $p$ for the mean."
      },
      {
       "t": "Mean $10$, standard deviation $8$",
       "fb": "This is the variance.",
       "ok": false,
       "y": "Left out the square root."
      },
      {
       "t": "Mean $10$, standard deviation $3.16$",
       "fb": "Use the chance of not paying with cash too.",
       "ok": false,
       "y": "Took the square root of the mean and left out $1 - p$."
      }
     ],
     "sol": [
      {
       "p": "The count is binomial, so there is a short formula for each number."
      },
      {
       "w": "$\\mu = 50(0.2) = 10$",
       "r": "Multiply the number of customers by the probability."
      },
      {
       "w": "$\\sigma = \\sqrt{50(0.2)(0.8)} = \\sqrt8 = 2.83$ $(2.82842\\ldots)$",
       "r": "Multiply by $1 - p$ as well, then take the root.",
       "rules": [
        [
         "Mean and SD of a binomial variable",
         "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
         "$n = 50$, $p = 0.2$"
        ]
       ],
       "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
      },
      {
       "k": "Most counts are within two standard deviations, from about $4$ to $16$ customers."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$X$ is binomial with $n = 20$ and $p = 0.3$. Which entry gives $P(X < 5)$?",
     "opts": [
      {
       "t": "Bcd with Lower $0$, Upper $4$",
       "fb": "The largest whole number under $5$ is $4$.",
       "ok": true
      },
      {
       "t": "Bpd with $x = 5$",
       "fb": "This gives one bar only.",
       "ok": false,
       "y": "Used the command for an exact number."
      },
      {
       "t": "Bcd with Lower $5$, Upper $20$",
       "fb": "This is the other side.",
       "ok": false,
       "y": "Shaded \"at least $5$\"."
      },
      {
       "t": "Bcd with Lower $0$, Upper $5$",
       "fb": "This includes $5$.",
       "ok": false,
       "y": "Read \"less than\" as \"at most\"."
      }
     ],
     "sol": [
      {
       "p": "Write the values that count: $0, 1, 2, 3, 4$. The first and the last are the two limits."
      },
      {
       "f": "[[binom 20 0.3 | to 13 | hl 0 4 | br $X < 5$]]",
       "c": "The bar at $5$ is not included."
      },
      {
       "w": "$P(X < 5) = P(0 \\le X \\le 4) = 0.238$ $(0.237507\\ldots)$",
       "r": "Enter Numtrial $20$ and $p = 0.3$.",
       "rules": [
        [
         "Binomial on the calculator",
         "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
         "Lower $0$, Upper $4$"
        ]
       ],
       "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
      },
      {
       "k": "With the bar at $5$ the total would be $0.416$, which is $P(X \\le 5)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$X$ is binomial with $n = 12$. Which expression is equal to $P(X \\ge 6)$?",
     "opts": [
      {
       "t": "$1 - P(X \\le 6)$",
       "fb": "This leaves out $6$.",
       "ok": false,
       "y": "Took the boundary away with the rest."
      },
      {
       "t": "$1 - P(X \\le 5)$",
       "fb": "The opposite of \"$6$ or more\" is \"$5$ or fewer\".",
       "ok": true
      },
      {
       "t": "$P(X \\le 6)$",
       "fb": "This is the other side.",
       "ok": false,
       "y": "Used \"at most\" for \"at least\"."
      },
      {
       "t": "$1 - P(X = 6)$",
       "fb": "This is everything except $6$.",
       "ok": false,
       "y": "Took away one value only."
      }
     ],
     "sol": [
      {
       "p": "Split the values from $0$ to $12$ into the part you want and the part you do not."
      },
      {
       "f": "[[binom 12 0.4 | hl 6 12 | br $X \\ge 6$]]",
       "c": "An example with $p = 0.4$. The light bars go up to $5$."
      },
      {
       "w": "$P(X \\ge 6) = 1 - P(X \\le 5)$",
       "r": "Take away $0$ to $5$ from the whole.",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the event is $X \\ge 6$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "k": "Bcd with Lower $6$ and Upper $12$ gives the same value in one step."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A company says that $80\\%$ of its customers are happy. In a random sample of $10$ customers, only $4$ are happy. If the company is right, $P(X \\le 4) = 0.00637$. What should you conclude?",
     "opts": [
      {
       "t": "The result is very unlikely if the claim is true, so there is reason to doubt the claim.",
       "fb": "Fewer than $1\\%$ of samples would be this low.",
       "ok": true
      },
      {
       "t": "$0.637\\%$ of all customers are happy.",
       "fb": "The probability is about samples.",
       "ok": false,
       "y": "Read the probability as a share of the customers."
      },
      {
       "t": "The claim is certainly false.",
       "fb": "The result is rare but possible.",
       "ok": false,
       "y": "Turned a small probability into an impossible event."
      },
      {
       "t": "The claim is true, because the sample is random.",
       "fb": "A random sample can speak against a claim.",
       "ok": false,
       "y": "Used the way of sampling as proof of the claim."
      }
     ],
     "sol": [
      {
       "p": "The probability tells how surprising the sample is if the company is right."
      },
      {
       "f": "[[binom 10 0.8 | hl 0 4 | br $P(X \\le 4)$ | xl $x$, number of happy customers]]",
       "c": "The bars from $0$ to $4$ are almost invisible."
      },
      {
       "w": "$0.00637 < 0.05$",
       "r": "Compare with the usual limit for a rare result.",
       "rules": [
        [
         "Binomial on the calculator",
         "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
         "$n = 10$, $p = 0.8$, Lower $0$, Upper $4$"
        ]
       ],
       "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
      },
      {
       "k": "The company's claim predicts $10 \\times 0.8 = 8$ happy customers, twice as many as in the sample."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p4-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "$60\\%$ of the students in a large school walk to school. $20$ students are chosen at random. What is the probability that from $10$ to $14$ of them (both included) walk to school? Give the answer to $3$ significant figures.",
     "opts": [
      {
       "t": "$0.874$",
       "fb": "This includes everything below $10$.",
       "ok": false,
       "y": "Used Lower $0$."
      },
      {
       "t": "$0.747$",
       "fb": "Use Lower $10$ and Upper $14$.",
       "ok": true
      },
      {
       "t": "$0.505$",
       "fb": "Both ends are included.",
       "ok": false,
       "y": "Used only $11$, $12$ and $13$."
      },
      {
       "t": "$0.124$",
       "fb": "This is only one bar.",
       "ok": false,
       "y": "Used Bpd for $14$ alone."
      }
     ],
     "sol": [
      {
       "p": "\"From $10$ to $14$\" gives both limits directly."
      },
      {
       "f": "[[binom 20 0.6 | from 4 | hl 10 14 | br $10 \\le X \\le 14$ | xl $x$, number who walk]]",
       "c": ""
      },
      {
       "w": "$P(10 \\le X \\le 14) = 0.747$ $(0.746879\\ldots)$",
       "r": "Use Bcd with Numtrial $20$, $p = 0.6$.",
       "rules": [
        [
         "Binomial on the calculator",
         "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
         "Lower $10$, Upper $14$"
        ]
       ],
       "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
      },
      {
       "k": "The mean is $12$, and these are the five values nearest to it."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Late buses",
     "stem": "The probability that a bus is late is $0.2$, independently of other buses. Let $X$ be the number of late buses among $15$ buses. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the mean and the standard deviation of $X$.",
       "sol": [
        {
         "p": "$X$ counts late buses, so it is binomial with $n = 15$ and $p = 0.2$."
        },
        {
         "w": "$\\mu = 15(0.2) = 3$",
         "r": "Use $np$.",
         "m": "A1"
        },
        {
         "w": "$\\sigma = \\sqrt{15(0.2)(0.8)} = 1.55$ $(1.54919\\ldots)$",
         "r": "Use $\\sqrt{np(1-p)}$.",
         "m": "A1",
         "rules": [
          [
           "Mean and SD of a binomial variable",
           "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
           "$n = 15$, $p = 0.2$"
          ]
         ],
         "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
        },
        {
         "k": "One bus in five is late, and a fifth of $15$ is $3$."
        }
       ],
       "ans": "$\\mu = 3$, $\\sigma = 1.55$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the probability that exactly $3$ buses are late.",
       "sol": [
        {
         "p": "\"Exactly\" means one bar, so use the command for a single value."
        },
        {
         "w": "$P(X = 3) = 0.250$ $(0.250138\\ldots)$",
         "r": "Use Bpd with $x = 3$, Numtrial $15$, $p = 0.2$.",
         "m": "A1",
         "rules": [
          [
           "Binomial on the calculator",
           "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
           "$x = 3$"
          ]
         ],
         "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
        },
        {
         "k": "The formula gives $\\dbinom{15}{3}(0.2)^3(0.8)^{12} = 0.250$."
        }
       ],
       "ans": "$0.250$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the probability that at most $3$ buses are late.",
       "sol": [
        {
         "p": "\"At most $3$\" means $0, 1, 2$ or $3$."
        },
        {
         "f": "[[binom 15 0.2 | to 10 | hl 0 3 | br $X \\le 3$ | xl $x$, number of late buses]]",
         "c": ""
        },
        {
         "w": "$P(0 \\le X \\le 3)$",
         "r": "Write the two limits.",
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
         "w": "$= 0.648$ $(0.648162\\ldots)$",
         "r": "Use Bcd.",
         "m": "A1"
        },
        {
         "k": "The mean, $3$, is included, so the answer must be more than a half."
        }
       ],
       "ans": "$0.648$"
      }
     ],
     "marks": 5
    },
    {
     "id": "s6-p4-f2",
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
     "id": "s6-p4-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Too many tickets",
     "stem": "A small boat has $22$ seats, but the company sells $25$ tickets, because some people do not come. Each person comes with probability $0.88$, independently. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the expected number of people who come, and the standard deviation.",
       "sol": [
        {
         "p": "The number who come is binomial with $25$ trials."
        },
        {
         "w": "$\\mu = 25(0.88) = 22$",
         "r": "Multiply the tickets by the probability.",
         "m": "A1"
        },
        {
         "w": "$\\sigma = \\sqrt{25(0.88)(0.12)} = 1.62$ $(1.62480\\ldots)$",
         "r": "Use the formula for the spread.",
         "m": "A1",
         "rules": [
          [
           "Mean and SD of a binomial variable",
           "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
           "$n = 25$, $p = 0.88$"
          ]
         ],
         "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
        },
        {
         "k": "On average $3$ of the $25$ people stay away, which is $12\\%$."
        }
       ],
       "ans": "$22$ people, $1.62$ people"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that more people come than there are seats.",
       "sol": [
        {
         "p": "There are too many people if $23$, $24$ or $25$ come."
        },
        {
         "f": "[[binom 25 0.88 | from 14 | hl 23 25 | br too many | xl $x$, number of people who come]]",
         "c": ""
        },
        {
         "w": "$P(23 \\le X \\le 25)$",
         "r": "Write the limits.",
         "m": "M1",
         "rules": [
          [
           "Binomial on the calculator",
           "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
           "Lower $23$, Upper $25$"
          ]
         ],
         "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
        },
        {
         "w": "$= 0.409$ $(0.408816\\ldots)$",
         "r": "Use Bcd with Numtrial $25$, $p = 0.88$.",
         "m": "A1"
        },
        {
         "k": "The mean equals the number of seats, so a chance somewhat under a half makes sense."
        }
       ],
       "ans": "$0.409$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Friends often travel together. Which binomial condition may fail, and why?",
       "sol": [
        {
         "p": "Ask if one person's decision tells you something about another's."
        },
        {
         "w": "Independence",
         "r": "Name the condition.",
         "m": "A1",
         "rules": [
          [
           "Binomial conditions",
           "two outcomes, independent trials, a fixed number $n$, the same probability $p$ each time",
           ""
          ]
         ],
         "y": "The formula multiplies the same $p$ and $1 - p$ for each of $n$ trials, and that needs all four conditions."
        },
        {
         "w": "If one friend stays at home, the others are more likely to stay at home too",
         "r": "Explain with the context.",
         "m": "R1"
        },
        {
         "k": "The number of tickets is still fixed and each person comes or not, so those conditions hold."
        }
       ],
       "ans": "Independence, because friends come or stay away together"
      }
     ],
     "marks": 6
    },
    {
     "id": "s6-p4-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Working back to n and p",
     "stem": "The number $X$ of students in a class who choose Spanish is modeled as binomial with mean $12$ and standard deviation $3$. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $n$ and $p$.",
       "sol": [
        {
         "p": "The mean is $np$ and the variance is $np(1 - p)$. Their quotient leaves only $1 - p$."
        },
        {
         "w": "$np = 12$ and $np(1 - p) = 9$",
         "r": "Square the standard deviation to get the variance.",
         "m": "M1",
         "rules": [
          [
           "Mean and SD of a binomial variable",
           "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
           ""
          ]
         ],
         "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
        },
        {
         "w": "$1 - p = \\dfrac{9}{12} = 0.75$",
         "r": "Divide the second equation by the first.",
         "m": "M1"
        },
        {
         "w": "$p = 0.25$",
         "r": "Subtract from $1$.",
         "m": "A1"
        },
        {
         "w": "$n = \\dfrac{12}{0.25} = 48$",
         "r": "Use $np = 12$.",
         "m": "A1"
        },
        {
         "k": "$\\sqrt{48(0.25)(0.75)} = 3$."
        }
       ],
       "ans": "$n = 48$, $p = 0.25$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that $X$ is within one standard deviation of the mean, ends included.",
       "sol": [
        {
         "p": "One standard deviation each way gives whole numbers here."
        },
        {
         "w": "$12 - 3 = 9$ and $12 + 3 = 15$",
         "r": "Find the two limits.",
         "m": "M1"
        },
        {
         "w": "$P(9 \\le X \\le 15) = 0.758$ $(0.757773\\ldots)$",
         "r": "Use Bcd with Numtrial $48$, $p = 0.25$.",
         "m": "A1",
         "rules": [
          [
           "Binomial on the calculator",
           "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
           "Lower $9$, Upper $15$"
          ]
         ],
         "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
        },
        {
         "k": "It is more than $68\\%$ because both end bars are counted in full."
        }
       ],
       "ans": "$0.758$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Another student claims that a binomial variable can have mean $5$ and standard deviation $3$. Show that this is impossible.",
       "sol": [
        {
         "p": "Repeat the division from part (a) and look at the result."
        },
        {
         "w": "$1 - p = \\dfrac{9}{5} = 1.8$",
         "r": "Divide the variance by the mean.",
         "m": "M1",
         "rules": [
          [
           "Mean and SD of a binomial variable",
           "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
           "$\\mu = 5$, $\\sigma = 3$"
          ]
         ],
         "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
        },
        {
         "w": "Impossible, because $1 - p$ is a probability and cannot be more than $1$",
         "r": "Interpret the value.",
         "m": "R1"
        },
        {
         "k": "The variance of a binomial variable is always smaller than its mean, and $9 > 5$."
        }
       ],
       "ans": "$1 - p$ would be $1.8$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "The normal approximation to a binomial distribution",
   "skills": "6.5",
   "topic": "Binomial distributions",
   "uses": [
    4
   ],
   "goal": "Check the Large Counts condition, and use a normal curve for a binomial variable with many trials.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s6-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For which binomial variable is a normal curve a good approximation?",
     "opts": [
      {
       "t": "$n = 200$, $p = 0.98$",
       "fb": "Only $4$ failures are expected.",
       "ok": false,
       "y": "Checked the successes but not the failures."
      },
      {
       "t": "$n = 15$, $p = 0.5$",
       "fb": "$7.5$ is less than $10$.",
       "ok": false,
       "y": "Relied on the symmetry of $p = 0.5$ and not on the condition."
      },
      {
       "t": "$n = 60$, $p = 0.3$",
       "fb": "$18$ successes and $42$ failures are expected.",
       "ok": true
      },
      {
       "t": "$n = 60$, $p = 0.1$",
       "fb": "Only $6$ successes are expected.",
       "ok": false,
       "y": "Looked at the size of $n$ without $p$."
      }
     ],
     "sol": [
      {
       "p": "Work out the expected number of successes and of failures for each pair."
      },
      {
       "w": "$60(0.3) = 18$ and $60(0.7) = 42$",
       "r": "Find $np$ and $n(1 - p)$ for the first option.",
       "rules": [
        [
         "Large Counts condition",
         "$np \\ge 10$ and $n(1 - p) \\ge 10$",
         "$n = 60$, $p = 0.3$"
        ]
       ],
       "y": "With enough expected successes and failures, neither end cuts the distribution off, so it looks like a normal curve."
      },
      {
       "w": "Both are at least $10$",
       "r": "Compare with the limit."
      },
      {
       "k": "In each of the other three options one of the two counts is $6$, $7.5$ or $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$X$ is binomial with $n = 225$ and $p = 0.2$. Which normal distribution approximates $X$?",
     "opts": [
      {
       "t": "Mean $180$, standard deviation $6$",
       "fb": "This is the mean number of failures.",
       "ok": false,
       "y": "Used $n(1 - p)$ for the mean."
      },
      {
       "t": "Mean $45$, standard deviation $6.71$",
       "fb": "The factor $0.8$ is missing.",
       "ok": false,
       "y": "Took $\\sqrt{np}$."
      },
      {
       "t": "Mean $45$, standard deviation $36$",
       "fb": "This is the variance.",
       "ok": false,
       "y": "Forgot the square root."
      },
      {
       "t": "Mean $45$, standard deviation $6$",
       "fb": "$\\sqrt{225(0.2)(0.8)} = 6$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The normal curve must have the same center and the same spread as the binomial variable."
      },
      {
       "w": "$\\mu = 225(0.2) = 45$",
       "r": "Find the binomial mean."
      },
      {
       "w": "$\\sigma = \\sqrt{225(0.2)(0.8)} = \\sqrt{36} = 6$",
       "r": "Find the binomial standard deviation.",
       "rules": [
        [
         "Mean and SD of a binomial variable",
         "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
         "$n = 225$, $p = 0.2$"
        ]
       ],
       "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
      },
      {
       "k": "Large Counts holds, because $45$ and $180$ are both at least $10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A student wants to use a normal curve for the number of heads in $500$ tosses of a coin. What must be checked first?",
     "opts": [
      {
       "t": "That $np$ and $n(1 - p)$ are both at least $10$",
       "fb": "This decides if the shape is close to normal.",
       "ok": true
      },
      {
       "t": "That the mean is $0$ and the standard deviation is $1$",
       "fb": "This is only for the standard normal curve.",
       "ok": false,
       "y": "Thought that every normal model must be standardized."
      },
      {
       "t": "That $n$ is greater than $30$",
       "fb": "The size of $p$ matters too.",
       "ok": false,
       "y": "Used a condition from another topic."
      },
      {
       "t": "That $p = 0.5$",
       "fb": "Other values of $p$ can work as well.",
       "ok": false,
       "y": "Believed that only a symmetric binomial variable can be approximated."
      }
     ],
     "sol": [
      {
       "p": "The shape of a binomial distribution depends on $n$ and $p$ together."
      },
      {
       "w": "$500(0.5) = 250$ and $500(0.5) = 250$",
       "r": "Find both expected counts.",
       "rules": [
        [
         "Large Counts condition",
         "$np \\ge 10$ and $n(1 - p) \\ge 10$",
         "$n = 500$, $p = 0.5$"
        ]
       ],
       "y": "With enough expected successes and failures, neither end cuts the distribution off, so it looks like a normal curve."
      },
      {
       "k": "Both are far above $10$, so the normal curve fits very well here."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph shows the binomial distribution with $n = 40$ and $p = 0.1$. Why is a normal curve not a good model here?\n\n[[binom 40 0.1 | to 14]]",
     "opts": [
      {
       "t": "The distribution is skewed to the right, because only $4$ successes are expected.",
       "fb": "$np = 4 < 10$.",
       "ok": true
      },
      {
       "t": "The distribution is skewed to the left, because $p$ is small.",
       "fb": "Look for the long tail.",
       "ok": false,
       "y": "Named the skew after the side with the high bars."
      },
      {
       "t": "The bars do not add to $1$.",
       "fb": "They do for every distribution.",
       "ok": false,
       "y": "Doubted a fact that always holds."
      },
      {
       "t": "$n = 40$ is too small for any value of $p$.",
       "fb": "With $p = 0.5$ it would work.",
       "ok": false,
       "y": "Judged by $n$ alone."
      }
     ],
     "sol": [
      {
       "p": "Compare the shape in the graph with a bell shape, then explain it with the condition."
      },
      {
       "w": "The right tail is longer, and the left side is cut off at $0$",
       "r": "Describe the shape.",
       "rules": [
        [
         "Shape of a distribution",
         "symmetric, skewed left, skewed right or uniform; the skew is named for the long tail",
         ""
        ]
       ],
       "y": "The tail shows which side has the few unusual values."
      },
      {
       "w": "$np = 40(0.1) = 4$, which is less than $10$",
       "r": "Check the condition.",
       "rules": [
        [
         "Large Counts condition",
         "$np \\ge 10$ and $n(1 - p) \\ge 10$",
         "$n = 40$, $p = 0.1$"
        ]
       ],
       "y": "With enough expected successes and failures, neither end cuts the distribution off, so it looks like a normal curve."
      },
      {
       "k": "A normal curve with mean $4$ and standard deviation $1.90$ would put some area below $0$ successes."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p5-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "$X$ is binomial with $n = 225$ and $p = 0.2$. Use a normal approximation to estimate the probability that $X$ is more than $54$. Give the answer to $3$ significant figures.",
     "opts": [
      {
       "t": "$0.0668$",
       "fb": "$z = 1.5$.",
       "ok": true
      },
      {
       "t": "$0.401$",
       "fb": "The standard deviation is $6$.",
       "ok": false,
       "y": "Used the variance, $36$, as the standard deviation."
      },
      {
       "t": "$0.0228$",
       "fb": "This is for two standard deviations.",
       "ok": false,
       "y": "Rounded the $z$-score up to $2$."
      },
      {
       "t": "$0.933$",
       "fb": "This is the area on the left.",
       "ok": false,
       "y": "Took the wrong side of $54$."
      }
     ],
     "sol": [
      {
       "p": "Replace the bars with a normal curve that has mean $45$ and standard deviation $6$."
      },
      {
       "w": "$\\mu = 45$ and $\\sigma = \\sqrt{225(0.2)(0.8)} = 6$",
       "r": "Find the parameters of the curve.",
       "rules": [
        [
         "Mean and SD of a binomial variable",
         "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
         "$n = 225$, $p = 0.2$"
        ]
       ],
       "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
      },
      {
       "f": "[[normal 45 6 | 54 oo | xl $x$]]",
       "c": ""
      },
      {
       "w": "$P(X > 54) \\approx 0.0668$ $(0.0668072\\ldots)$",
       "r": "Use Ncd from $54$ to $10^{99}$.",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "$a = 54$, no upper limit"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "k": "The exact binomial value is $0.0597$, so the estimate is close."
      }
     ],
     "marks": 1
    },
    {
     "id": "s6-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Vegetarian meals",
     "stem": "At a large conference, $30\\%$ of the guests choose the vegetarian meal. Consider $80$ random guests, and let $X$ be the number who choose it. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Check that a normal approximation can be used.",
       "sol": [
        {
         "p": "Compare both expected counts with $10$."
        },
        {
         "w": "$80(0.3) = 24$ and $80(0.7) = 56$",
         "r": "Find the expected numbers of both meals.",
         "m": "M1",
         "rules": [
          [
           "Large Counts condition",
           "$np \\ge 10$ and $n(1 - p) \\ge 10$",
           "$n = 80$, $p = 0.3$"
          ]
         ],
         "y": "With enough expected successes and failures, neither end cuts the distribution off, so it looks like a normal curve."
        },
        {
         "w": "Both are at least $10$, so it can be used",
         "r": "State the conclusion.",
         "m": "R1"
        },
        {
         "k": "The two counts add to all $80$ guests."
        }
       ],
       "ans": "Yes, $24 \\ge 10$ and $56 \\ge 10$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the mean and the standard deviation of $X$.",
       "sol": [
        {
         "p": "Use the two binomial formulas."
        },
        {
         "w": "$\\mu = 24$",
         "r": "Use $np$ from part (a).",
         "m": "A1"
        },
        {
         "w": "$\\sigma = \\sqrt{80(0.3)(0.7)} = 4.10$ $(4.09878\\ldots)$",
         "r": "Use $\\sqrt{np(1 - p)}$.",
         "m": "A1",
         "rules": [
          [
           "Mean and SD of a binomial variable",
           "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
           "$n = 80$, $p = 0.3$"
          ]
         ],
         "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
        },
        {
         "k": "$\\sqrt{16.8}$ is just above $\\sqrt{16} = 4$."
        }
       ],
       "ans": "$\\mu = 24$, $\\sigma = 4.10$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Use the normal approximation to estimate the probability that fewer than $20$ guests choose the vegetarian meal.",
       "sol": [
        {
         "p": "Shade the left tail of the normal curve with this mean and standard deviation."
        },
        {
         "f": "[[normal 24 4.09878 | -oo 20 | xl $x$, number of vegetarian meals]]",
         "c": ""
        },
        {
         "w": "$P(X < 20)$ with $\\sigma = 4.09878\\ldots$, $\\mu = 24$",
         "r": "Write the area.",
         "m": "M1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "no lower limit, $b = 20$"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "w": "$\\approx 0.165$ $(0.164556\\ldots)$",
         "r": "Use Ncd from $-10^{99}$ to $20$.",
         "m": "A1"
        },
        {
         "k": "$20$ is almost one standard deviation below the mean, where the tail is $16\\%$."
        }
       ],
       "ans": "$0.165$"
      }
     ],
     "marks": 6
    },
    {
     "id": "s6-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Broken tiles",
     "stem": "$10\\%$ of the tiles from a factory have a small fault. A builder buys $400$ tiles. Let $X$ be the number with a fault. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Explain why $X$ is approximately normal, and give its mean and standard deviation.",
       "sol": [
        {
         "p": "Check the condition first, then find the two parameters."
        },
        {
         "w": "$400(0.1) = 40 \\ge 10$ and $400(0.9) = 360 \\ge 10$",
         "r": "Check both expected counts.",
         "m": "R1",
         "rules": [
          [
           "Large Counts condition",
           "$np \\ge 10$ and $n(1 - p) \\ge 10$",
           "$n = 400$, $p = 0.1$"
          ]
         ],
         "y": "With enough expected successes and failures, neither end cuts the distribution off, so it looks like a normal curve."
        },
        {
         "w": "$\\mu = 40$",
         "r": "The mean is $np$.",
         "m": "A1"
        },
        {
         "w": "$\\sigma = \\sqrt{400(0.1)(0.9)} = 6$",
         "r": "Take the root of the variance, $36$.",
         "m": "A1",
         "rules": [
          [
           "Mean and SD of a binomial variable",
           "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
           "$n = 400$, $p = 0.1$"
          ]
         ],
         "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
        },
        {
         "k": "Three standard deviations each way, $22$ to $58$, stay well above $0$."
        }
       ],
       "ans": "Large Counts holds; $\\mu = 40$, $\\sigma = 6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use the normal approximation to estimate $P(X \\le 30)$.",
       "sol": [
        {
         "p": "$30$ is below the mean, so expect a small left tail."
        },
        {
         "f": "[[normal 40 6 | -oo 30 | xl $x$, number of faulty tiles]]",
         "c": ""
        },
        {
         "w": "$z = \\dfrac{30 - 40}{6} = -1.67$ $(-1.66666\\ldots)$",
         "r": "Find the position of $30$.",
         "m": "M1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           "$x = 30$, $\\mu = 40$, $\\sigma = 6$"
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "w": "$P(X \\le 30) \\approx 0.0478$ $(0.0477903\\ldots)$",
         "r": "Use Ncd from $-10^{99}$ to $30$ with $\\sigma = 6$, $\\mu = 40$.",
         "m": "A1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "no lower limit, $b = 30$"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "k": "The answer lies between $2.5\\%$ (two standard deviations) and $16\\%$ (one)."
        }
       ],
       "ans": "$0.0478$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Use the binomial command to find $P(X \\le 30)$, and compare.",
       "sol": [
        {
         "p": "The exact value adds all the bars from $0$ to $30$."
        },
        {
         "w": "$0.0524$ $(0.0523912\\ldots)$",
         "r": "Use Bcd with Lower $0$, Upper $30$, Numtrial $400$, $p = 0.1$.",
         "m": "A1",
         "rules": [
          [
           "Binomial on the calculator",
           "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
           "Lower $0$, Upper $30$"
          ]
         ],
         "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
        },
        {
         "w": "The approximation is less than $0.005$ too low, so it is good",
         "r": "Compare the two values.",
         "m": "R1"
        },
        {
         "k": "$0.0524 - 0.0478 = 0.0046$."
        }
       ],
       "ans": "$0.0524$; the values are close"
      }
     ],
     "marks": 7
    },
    {
     "id": "s6-p5-f3",
     "type": "frq",
     "level": "On-level",
     "title": "A claim about recycling",
     "stem": "A city says that $35\\%$ of homes recycle glass. In a random sample of $200$ homes, $80$ recycle glass. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "If the city is right, what are the mean and the standard deviation of the number of homes in the sample that recycle? Is a normal model suitable?",
       "sol": [
        {
         "p": "Use the city's $35\\%$, not the result of the sample, for $p$."
        },
        {
         "w": "$\\mu = 200(0.35) = 70$",
         "r": "Find the expected number.",
         "m": "A1"
        },
        {
         "w": "$\\sigma = \\sqrt{200(0.35)(0.65)} = 6.75$ $(6.74536\\ldots)$",
         "r": "Find the spread.",
         "m": "A1",
         "rules": [
          [
           "Mean and SD of a binomial variable",
           "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
           "$n = 200$, $p = 0.35$"
          ]
         ],
         "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
        },
        {
         "w": "Yes, since $70$ and $130$ are both at least $10$",
         "r": "Check the two counts.",
         "m": "R1",
         "rules": [
          [
           "Large Counts condition",
           "$np \\ge 10$ and $n(1 - p) \\ge 10$",
           "$n = 200$, $p = 0.35$"
          ]
         ],
         "y": "With enough expected successes and failures, neither end cuts the distribution off, so it looks like a normal curve."
        },
        {
         "k": "The counts $70$ and $130$ add to $200$ homes."
        }
       ],
       "ans": "$\\mu = 70$, $\\sigma = 6.75$; yes"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Estimate the probability of $80$ or more such homes if the city is right.",
       "sol": [
        {
         "p": "The result is above the mean, so shade the right tail."
        },
        {
         "f": "[[normal 70 6.74537 | 80 oo | xl $x$, number of homes]]",
         "c": ""
        },
        {
         "w": "$P(X \\ge 80)$ with $\\sigma = 6.74536\\ldots$, $\\mu = 70$",
         "r": "Write the area.",
         "m": "M1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "$a = 80$, no upper limit"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "w": "$\\approx 0.0691$ $(0.0691038\\ldots)$",
         "r": "Use Ncd from $80$ to $10^{99}$.",
         "m": "A1"
        },
        {
         "k": "The $z$-score is $1.48$, so the tail is smaller than $16\\%$."
        }
       ],
       "ans": "$0.0691$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Does the sample give strong evidence that more than $35\\%$ of homes recycle glass? Use a limit of $5\\%$.",
       "sol": [
        {
         "p": "Decide if the result would be rare under the city's claim."
        },
        {
         "w": "$0.0691 > 0.05$",
         "r": "Compare the probability with the limit.",
         "m": "M1"
        },
        {
         "w": "No: a result like this happens by chance in about $7\\%$ of samples, so it is not rare enough",
         "r": "Give the conclusion in context.",
         "m": "R1",
         "rules": [
          [
           "Binomial conditions",
           "two outcomes, independent trials, a fixed number $n$, the same probability $p$ each time",
           ""
          ]
         ],
         "y": "The formula multiplies the same $p$ and $1 - p$ for each of $n$ trials, and that needs all four conditions."
        },
        {
         "k": "$82$ homes, with probability $0.0377$, would have passed the limit."
        }
       ],
       "ans": "No, $0.0691 > 0.05$"
      }
     ],
     "marks": 7
    },
    {
     "id": "s6-p5-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Planning a survey",
     "stem": "$40\\%$ of the people in a town read news on paper. $X$ is the number of them in a random sample of $150$ people. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Use a normal approximation to estimate the probability that $X$ is between $50$ and $70$.",
       "sol": [
        {
         "p": "Find the parameters, then use an area that is symmetric about the mean."
        },
        {
         "w": "$\\mu = 60$ and $\\sigma = \\sqrt{150(0.4)(0.6)} = 6$",
         "r": "Work out both parameters.",
         "m": "A1",
         "rules": [
          [
           "Mean and SD of a binomial variable",
           "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
           "$n = 150$, $p = 0.4$"
          ]
         ],
         "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
        },
        {
         "f": "[[normal 60 6 | 50 70 | xl $x$, number of people]]",
         "c": ""
        },
        {
         "w": "$P(50 < X < 70)$",
         "r": "Write the area between the two numbers.",
         "m": "M1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "$a = 50$, $b = 70$"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "w": "$\\approx 0.904$ $(0.904419\\ldots)$",
         "r": "Use Ncd with $\\sigma = 6$, $\\mu = 60$.",
         "m": "A1"
        },
        {
         "k": "The ends are $1.67$ standard deviations away, between the $68\\%$ and $95\\%$ limits."
        }
       ],
       "ans": "$0.904$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The exact value of $P(50 \\le X \\le 70)$ is $0.920$. Suggest why the normal value is lower.",
       "sol": [
        {
         "p": "Think of each binomial probability as a bar of width $1$."
        },
        {
         "w": "The bars at $50$ and $70$ reach from $49.5$ to $70.5$",
         "r": "Describe the true width of the bars.",
         "m": "R1"
        },
        {
         "w": "The normal area from $50$ to $70$ cuts off half of each end bar",
         "r": "Explain the missing area.",
         "m": "R1",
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
         "k": "Ncd from $49.5$ to $70.5$ gives $0.920$."
        }
       ],
       "ans": "Half of each end bar is cut off"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "In another town only $4\\%$ of the people read news on paper. Find the smallest sample size for which the Large Counts condition holds, and the usual range of $X$ (within $2$ standard deviations) for this size.",
       "sol": [
        {
         "p": "The successes are the rare outcome here, so they decide the sample size."
        },
        {
         "w": "$0.04n \\ge 10$, so $n = 250$",
         "r": "Let $n$ be the sample size. Solve for the smallest whole number.",
         "m": "M1",
         "rules": [
          [
           "Large Counts condition",
           "$np \\ge 10$ and $n(1 - p) \\ge 10$",
           "$p = 0.04$"
          ]
         ],
         "y": "With enough expected successes and failures, neither end cuts the distribution off, so it looks like a normal curve."
        },
        {
         "w": "$\\sigma = \\sqrt{250(0.04)(0.96)} = 3.10$ $(3.09838\\ldots)$",
         "r": "Find the spread for $n = 250$.",
         "m": "A1",
         "rules": [
          [
           "Mean and SD of a binomial variable",
           "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
           "$n = 250$, $p = 0.04$"
          ]
         ],
         "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
        },
        {
         "w": "$10 \\pm 2(3.10)$: from about $4$ to $16$ people",
         "r": "Go two standard deviations each way.",
         "m": "A1",
         "rules": [
          [
           "Empirical rule",
           "for a normal distribution, about $68\\%$, $95\\%$ and $99.7\\%$ of values lie within $1$, $2$ and $3$ SDs of the mean",
           ""
          ]
         ],
         "y": "Every normal curve is a stretched and shifted copy of one shape, so these shares never change."
        },
        {
         "k": "The expected number of failures, $240$, is far above $10$."
        }
       ],
       "ans": "$n = 250$; about $4$ to $16$ people"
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
   "id": "s6-a-s-m1",
   "type": "mcq",
   "kind": "First step",
   "stem": "The table gives the distribution of $X$, the number of boats that leave a pier in an hour.\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$\n| $P(x)$ ¦ $0.25$ ¦ $c$ ¦ $2c$ ¦ $0.15$\n\nWhat is $P(X \\le 2)$?",
   "opts": [
    {
     "t": "$0.65$",
     "fb": "The second value has probability $c$, not $2c$.",
     "ok": false,
     "y": "Added $2c$ to $0.25$."
    },
    {
     "t": "$0.45$",
     "fb": "First $c = 0.2$, then add two probabilities.",
     "ok": true
    },
    {
     "t": "$0.2$",
     "fb": "This is $c$, the chance of exactly $2$.",
     "ok": false,
     "y": "Stopped after finding $c$."
    },
    {
     "t": "$0.25$",
     "fb": "$2$ is included.",
     "ok": false,
     "y": "Used \"fewer than $2$\"."
    }
   ],
   "sol": [
    {
     "p": "The probability needs $c$, and the fixed total gives it."
    },
    {
     "w": "$0.25 + c + 2c + 0.15 = 1$, so $c = 0.2$",
     "r": "Make the probabilities add to $1$.",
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
     "w": "$0.25 + 0.2 = 0.45$",
     "r": "Add the probabilities of $1$ and $2$."
    },
    {
     "k": "The other two values have $0.4 + 0.15 = 0.55$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s6-a-s-m2",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A stall owner earns $600$ baht on a dry day and loses $150$ baht on a rainy day. It rains with probability $0.4$. What is the expected profit for a day?",
   "opts": [
    {
     "t": "$300$ baht",
     "fb": "$360 - 60$.",
     "ok": true
    },
    {
     "t": "$420$ baht",
     "fb": "A loss has a negative sign.",
     "ok": false,
     "y": "Added the loss as if it were a gain."
    },
    {
     "t": "$150$ baht",
     "fb": "Check which probability goes with which day.",
     "ok": false,
     "y": "Swapped the probabilities of rain and no rain."
    },
    {
     "t": "$225$ baht",
     "fb": "The two kinds of day are not equally likely.",
     "ok": false,
     "y": "Took half of $600 - 150$."
    }
   ],
   "sol": [
    {
     "p": "Two results with their probabilities make a small distribution. Keep the sign of the loss."
    },
    {
     "w": "$600(0.6) + (-150)(0.4)$",
     "r": "Weight each result by its probability.",
     "rules": [
      [
       "Mean of a random variable",
       "$\\mu = \\sum x\\,P(x)$",
       ""
      ]
     ],
     "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
    },
    {
     "w": "$= 360 - 60 = 300$",
     "r": "Work out the products."
    },
    {
     "k": "In $10$ days: $6 \\times 600 - 4 \\times 150 = 3000$ baht, or $300$ a day."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s6-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Beam throws darts until the target is hit $3$ times. Let $X$ be the number of throws. Why is $X$ **not** binomial?",
   "opts": [
    {
     "t": "Three hits are too few.",
     "fb": "There is no such condition.",
     "ok": false,
     "y": "Mixed up the target of $3$ hits with the number of trials."
    },
    {
     "t": "Each throw has more than two outcomes.",
     "fb": "Each dart hits the target or misses it.",
     "ok": false,
     "y": "Did not reduce the results to success and failure."
    },
    {
     "t": "The number of throws is not fixed.",
     "fb": "It depends on the results.",
     "ok": true
    },
    {
     "t": "The throws cannot be independent.",
     "fb": "Nothing in the question says so.",
     "ok": false,
     "y": "Assumed a dependence that is not described."
    }
   ],
   "sol": [
    {
     "p": "Compare the situation with the four conditions and find the one that is broken."
    },
    {
     "w": "Beam stops after the third hit, which can be the 3rd throw, the 10th throw or later",
     "r": "Look at the number of trials.",
     "rules": [
      [
       "Binomial conditions",
       "two outcomes, independent trials, a fixed number $n$, the same probability $p$ each time",
       ""
      ]
     ],
     "y": "The formula multiplies the same $p$ and $1 - p$ for each of $n$ trials, and that needs all four conditions."
    },
    {
     "k": "The number of hits in exactly $10$ throws would be a binomial variable."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s6-a-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "In a city, $30\\%$ of adults ride a bicycle to work. $18$ adults are chosen at random. What is the probability that at least $8$ of them ride a bicycle to work? Give the answer to $3$ significant figures.",
   "opts": [
    {
     "t": "$0.0596$",
     "fb": "$8$ must be included.",
     "ok": false,
     "y": "Used \"more than $8$\"."
    },
    {
     "t": "$0.940$",
     "fb": "This is the chance of $8$ or fewer.",
     "ok": false,
     "y": "Used the wrong side."
    },
    {
     "t": "$0.0811$",
     "fb": "This is the chance of exactly $8$.",
     "ok": false,
     "y": "Used Bpd for one value."
    },
    {
     "t": "$0.141$",
     "fb": "Use Lower $8$ and Upper $18$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "\"At least $8$\" starts at $8$ and goes up to $18$."
    },
    {
     "f": "[[binom 18 0.3 | to 13 | hl 8 18 | br $X \\ge 8$ | xl $x$, number who ride]]",
     "c": ""
    },
    {
     "w": "$P(8 \\le X \\le 18) = 0.141$ $(0.140683\\ldots)$",
     "r": "Use Bcd with Numtrial $18$, $p = 0.3$.",
     "rules": [
      [
       "Binomial on the calculator",
       "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
       "Lower $8$, Upper $18$"
      ]
     ],
     "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
    },
    {
     "k": "The mean is $5.4$ and the standard deviation $1.94$, so $8$ is more than one standard deviation up."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s6-a-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$X$ is binomial with $p = 0.05$. What is the smallest $n$ for which a normal approximation is allowed by the Large Counts condition?",
   "opts": [
    {
     "t": "$30$",
     "fb": "This gives an expected $1.5$ successes.",
     "ok": false,
     "y": "Used a limit from another topic."
    },
    {
     "t": "$10$",
     "fb": "Multiply by $p$.",
     "ok": false,
     "y": "Used the limit itself as the sample size."
    },
    {
     "t": "$11$",
     "fb": "The successes are the rare outcome.",
     "ok": false,
     "y": "Used only $n(1 - p) \\ge 10$."
    },
    {
     "t": "$200$",
     "fb": "Then $np = 10$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Of the two expected counts, the smaller one decides. With $p = 0.05$ it is the number of successes."
    },
    {
     "w": "$0.05n \\ge 10$",
     "r": "Write the condition for the successes.",
     "rules": [
      [
       "Large Counts condition",
       "$np \\ge 10$ and $n(1 - p) \\ge 10$",
       "$p = 0.05$"
      ]
     ],
     "y": "With enough expected successes and failures, neither end cuts the distribution off, so it looks like a normal curve."
    },
    {
     "w": "$n \\ge 200$",
     "r": "Divide by $0.05$."
    },
    {
     "k": "With $n = 200$ there are $190$ expected failures, more than enough."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s6-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Broken elevators",
   "stem": "Let $X$ be the number of elevators out of order in a building on a random day.\n\n| $x$ ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$\n| $P(x)$ ¦ $0.35$ ¦ $k$ ¦ $0.20$ ¦ $0.15$\n\nGive rounded answers to $4$ decimal places.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Show that $k = 0.30$.",
     "sol": [
      {
       "p": "Use the total of the row."
      },
      {
       "w": "$k = 1 - (0.35 + 0.20 + 0.15) = 0.30$",
       "r": "Subtract the known probabilities from $1$.",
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
       "k": "Together the four probabilities make $0.35 + 0.30 + 0.20 + 0.15 = 1$."
      }
     ],
     "ans": "$k = 0.30$, as given"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the mean of $X$ and interpret it.",
     "sol": [
      {
       "p": "Weight each number of elevators, then describe the result over many days."
      },
      {
       "w": "$0(0.35) + 1(0.30) + 2(0.20) + 3(0.15)$",
       "r": "Write the sum of the products.",
       "m": "M1",
       "rules": [
        [
         "Mean of a random variable",
         "$\\mu = \\sum x\\,P(x)$",
         ""
        ]
       ],
       "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
      },
      {
       "w": "$= 1.15$",
       "r": "Add $0.30$, $0.40$ and $0.45$.",
       "m": "A1"
      },
      {
       "w": "Over many days, about $1.15$ elevators a day are out of order on average",
       "r": "Refer to the long run and the context.",
       "m": "A1"
      },
      {
       "k": "In $100$ days this makes $115$ broken elevators."
      }
     ],
     "ans": "$1.15$: the long-run average number out of order in a day"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Given that at least one elevator is out of order, find the probability that all $3$ are.",
     "sol": [
      {
       "p": "The days with no problem are ruled out, so the total becomes smaller."
      },
      {
       "w": "$\\dfrac{0.15}{1 - 0.35}$",
       "r": "Divide by the probability of at least one.",
       "m": "M1",
       "rules": [
        [
         "Conditional probability",
         "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
         "$A$: all three; $B$: at least one"
        ]
       ],
       "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
      },
      {
       "w": "$= 0.2308$ $(0.230769\\ldots)$",
       "r": "Work out $\\dfrac{0.15}{0.65}$.",
       "m": "A1"
      },
      {
       "k": "The new value is greater than $0.15$, because fewer days are left."
      }
     ],
     "ans": "$0.2308$"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s6-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A prize wheel",
   "stem": "A phone shop has a wheel. A customer pays $180$ baht to spin it and gets nothing with probability $0.6$, a cover worth $200$ baht with probability $0.3$, or headphones worth $1000$ baht with probability $0.1$. Give rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the expected value of the prize.",
     "sol": [
      {
       "p": "Weight the value of each prize by its probability."
      },
      {
       "w": "$0(0.6) + 200(0.3) + 1000(0.1)$",
       "r": "Multiply each value by its probability.",
       "m": "M1",
       "rules": [
        [
         "Mean of a random variable",
         "$\\mu = \\sum x\\,P(x)$",
         ""
        ]
       ],
       "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
      },
      {
       "w": "$= 160$ baht",
       "r": "Add $60$ and $100$.",
       "m": "A1"
      },
      {
       "k": "The large prize adds the most, although it is rare."
      }
     ],
     "ans": "$160$ baht"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the standard deviation of the value of the prize.",
     "sol": [
      {
       "p": "Average the squared distances from $160$ and take the root."
      },
      {
       "w": "$(0-160)^2(0.6) + (200-160)^2(0.3) + (1000-160)^2(0.1)$",
       "r": "Weight the squared distances.",
       "m": "M1",
       "rules": [
        [
         "SD of a random variable",
         "$\\sigma = \\sqrt{\\sum (x - \\mu)^2\\,P(x)}$",
         "$\\mu = 160$"
        ]
       ],
       "y": "It averages the squared distances from the mean with the same weights, and the root brings back the original units."
      },
      {
       "w": "$= 86\\,400$",
       "r": "Add $15\\,360$, $480$ and $70\\,560$.",
       "m": "A1"
      },
      {
       "w": "$\\sigma = 294$ $(293.938\\ldots)$ baht",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "The spread is greater than the mean, as expected when a few prizes are very large."
      }
     ],
     "ans": "$294$ baht"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Is it a good idea for a customer to spin many times? Use expected value.",
     "sol": [
      {
       "p": "Compare the expected prize with the price of a spin."
      },
      {
       "w": "No, a customer loses $180 - 160 = 20$ baht a spin on average",
       "r": "Use the expected net gain.",
       "m": "R1",
       "rules": [
        [
         "Fair game",
         "the expected net gain is $0$",
         ""
        ]
       ],
       "y": "Over many plays, wins and losses then balance out for both sides."
      },
      {
       "k": "In $50$ spins the average loss adds up to about $1000$ baht."
      }
     ],
     "ans": "No, the expected net gain is $-20$ baht"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s6-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Penalty kicks",
   "stem": "A player scores with probability $0.75$ in each penalty kick, independently. The player takes $6$ kicks. Give rounded answers to $4$ decimal places.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability of scoring exactly $5$ times.",
     "sol": [
      {
       "p": "Five goals and one miss, and the miss can come at any of the six kicks."
      },
      {
       "w": "$\\dbinom65(0.75)^5(0.25)$",
       "r": "Put $x = 5$ into the formula.",
       "m": "M1",
       "rules": [
        [
         "Binomial formula",
         "$P(X = x) = \\dbinom{n}{x}p^x(1 - p)^{n - x}$",
         "$n = 6$, $x = 5$, $p = 0.75$"
        ]
       ],
       "y": "$p^x(1 - p)^{n - x}$ is the chance of one order of successes and failures, and $\\dbinom{n}{x}$ counts the orders."
      },
      {
       "w": "$= 0.3560$ $(0.355957\\ldots)$",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "The mean is $4.5$ goals, so $5$ should be among the most likely results."
      }
     ],
     "ans": "$0.3560$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability of scoring at least $5$ times.",
     "sol": [
      {
       "p": "Only two results count, so add them."
      },
      {
       "w": "$0.355957\\ldots + 0.75^6$",
       "r": "Add the chance of six goals to the answer of part (a).",
       "m": "M1",
       "rules": [
        [
         "Addition principle",
         "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
         ""
        ]
       ],
       "y": "Separate cases share nothing, so no result is counted twice."
      },
      {
       "w": "$= 0.5339$ $(0.533935\\ldots)$",
       "r": "Add $0.177978\\ldots$",
       "m": "A1"
      },
      {
       "k": "Bcd with Lower $5$ and Upper $6$ agrees."
      }
     ],
     "ans": "$0.5339$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The coach says that the chance of a goal falls when the player gets tired. Explain what this means for your model.",
     "sol": [
      {
       "p": "Match the coach's remark with one of the conditions."
      },
      {
       "w": "The probability would not be the same for each kick",
       "r": "Name the condition that fails.",
       "m": "R1",
       "rules": [
        [
         "Binomial conditions",
         "two outcomes, independent trials, a fixed number $n$, the same probability $p$ each time",
         ""
        ]
       ],
       "y": "The formula multiplies the same $p$ and $1 - p$ for each of $n$ trials, and that needs all four conditions."
      },
      {
       "w": "The number of goals would then not be binomial, and the answers would be too high",
       "r": "Say what happens to the results.",
       "m": "R1"
      },
      {
       "k": "With a lower chance in the last kicks, five or six goals are less likely."
      }
     ],
     "ans": "The model needs the same $p$ for every kick, so it would not hold"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s6-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Wrong orders",
   "stem": "$15\\%$ of the orders at a busy restaurant have a mistake. On one evening there are $30$ orders. Assume that the orders are independent. Give rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the mean and the standard deviation of the number of orders with a mistake.",
     "sol": [
      {
       "p": "The number of mistakes is binomial with $30$ trials."
      },
      {
       "w": "$\\mu = 30(0.15) = 4.5$",
       "r": "Use $np$.",
       "m": "A1"
      },
      {
       "w": "$\\sigma = \\sqrt{30(0.15)(0.85)} = 1.96$ $(1.95576\\ldots)$",
       "r": "Use $\\sqrt{np(1 - p)}$.",
       "m": "A1",
       "rules": [
        [
         "Mean and SD of a binomial variable",
         "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
         "$n = 30$, $p = 0.15$"
        ]
       ],
       "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
      },
      {
       "k": "$\\sigma^2 = 3.825$ is $85\\%$ of the mean."
      }
     ],
     "ans": "$\\mu = 4.5$, $\\sigma = 1.96$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the probability of exactly $3$ mistakes.",
     "sol": [
      {
       "p": "One value only, so Bpd is enough."
      },
      {
       "w": "$P(X = 3) = 0.170$ $(0.170259\\ldots)$",
       "r": "Let $X$ be the number of mistakes. Use Bpd with $x = 3$, Numtrial $30$, $p = 0.15$.",
       "m": "A1",
       "rules": [
        [
         "Binomial on the calculator",
         "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
         "$x = 3$"
        ]
       ],
       "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
      },
      {
       "k": "$3$ is one of the values closest to the mean, so about one chance in six is reasonable."
      }
     ],
     "ans": "$0.170$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A meal is free when an order has a mistake. The restaurant prepared $6$ extra meals. Find the probability that these are not enough.",
     "sol": [
      {
       "p": "The meals run out when there are $7$ mistakes or more."
      },
      {
       "f": "[[binom 30 0.15 | to 14 | hl 7 30 | br $X \\ge 7$ | xl $x$, number of mistakes]]",
       "c": ""
      },
      {
       "w": "$P(X \\ge 7) = 1 - P(X \\le 6)$",
       "r": "Use the opposite event.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the event is $7$ or more mistakes"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$= 1 - 0.847419\\ldots$",
       "r": "Use Bcd with Lower $0$, Upper $6$.",
       "m": "A1",
       "rules": [
        [
         "Binomial on the calculator",
         "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
         "Lower $0$, Upper $6$"
        ]
       ],
       "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
      },
      {
       "w": "$= 0.153$ $(0.152580\\ldots)$",
       "r": "Subtract from $1$.",
       "m": "A1"
      },
      {
       "k": "$7$ is $1.28$ standard deviations above the mean, so a chance near $15\\%$ fits."
      }
     ],
     "ans": "$0.153$"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s6-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Contact lenses",
   "stem": "In a large company, $20\\%$ of the workers wear contact lenses. A random sample has $250$ workers. Give rounded answers to $4$ decimal places.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that a normal approximation is suitable for the number of workers with contact lenses.",
     "sol": [
      {
       "p": "Find the expected number with and without lenses."
      },
      {
       "w": "$250(0.2) = 50$ and $250(0.8) = 200$",
       "r": "Work out both counts.",
       "m": "M1",
       "rules": [
        [
         "Large Counts condition",
         "$np \\ge 10$ and $n(1 - p) \\ge 10$",
         "$n = 250$, $p = 0.2$"
        ]
       ],
       "y": "With enough expected successes and failures, neither end cuts the distribution off, so it looks like a normal curve."
      },
      {
       "w": "Both are at least $10$",
       "r": "Compare with the limit.",
       "m": "R1"
      },
      {
       "k": "$50 + 200 = 250$, the whole sample."
      }
     ],
     "ans": "$50 \\ge 10$ and $200 \\ge 10$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Use the normal approximation to estimate the probability that $60$ or more of them wear contact lenses.",
     "sol": [
      {
       "p": "Find both parameters of the curve, then the area on the right of $60$."
      },
      {
       "w": "$\\mu = 50$ and $\\sigma = \\sqrt{250(0.2)(0.8)} = 6.32$ $(6.32455\\ldots)$",
       "r": "Use the binomial formulas.",
       "m": "A1",
       "rules": [
        [
         "Mean and SD of a binomial variable",
         "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
         "$n = 250$, $p = 0.2$"
        ]
       ],
       "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
      },
      {
       "f": "[[normal 50 6.32456 | 60 oo | xl $x$, number of workers]]",
       "c": ""
      },
      {
       "w": "$z = \\dfrac{60 - 50}{6.32455\\ldots} = 1.58$ $(1.58113\\ldots)$",
       "r": "Find the position of $60$.",
       "m": "M1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 60$, $\\mu = 50$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "$P(X \\ge 60)$",
       "r": "Let $X$ be the number of workers with lenses. Write the area.",
       "m": "M1",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "$a = 60$, no upper limit"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "w": "$\\approx 0.0569$ $(0.0569231\\ldots)$",
       "r": "Use Ncd from $60$ to $10^{99}$.",
       "m": "A1"
      },
      {
       "k": "The exact value from Bcd is $0.0689$, about $0.01$ higher because of the wide bar at $60$."
      }
     ],
     "ans": "$0.0569$"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s6-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Choosing a job",
   "stem": "Two part-time jobs pay different amounts for a day.\n\n| Job A: pay (baht) ¦ $400$ ¦ $500$ ¦ $600$\n| Probability ¦ $0.25$ ¦ $0.5$ ¦ $0.25$\n\n| Job B: pay (baht) ¦ $200$ ¦ $500$ ¦ $1000$\n| Probability ¦ $0.4$ ¦ $0.4$ ¦ $0.2$\n\nGive rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the mean pay for each job.",
     "sol": [
      {
       "p": "Job A is symmetric, but job B needs the full sum."
      },
      {
       "w": "A: $400(0.25) + 500(0.5) + 600(0.25) = 500$ baht",
       "r": "Weight each pay by its probability.",
       "m": "A1",
       "rules": [
        [
         "Mean of a random variable",
         "$\\mu = \\sum x\\,P(x)$",
         ""
        ]
       ],
       "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
      },
      {
       "w": "B: $200(0.4) + 500(0.4) + 1000(0.2) = 480$ baht",
       "r": "Do the same for job B.",
       "m": "A1"
      },
      {
       "k": "For job A the pay is balanced around $500$ baht."
      }
     ],
     "ans": "A $500$ baht, B $480$ baht"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Find the standard deviation of the pay for each job.",
     "sol": [
      {
       "p": "Use each job's own mean for the distances."
      },
      {
       "w": "A: $(-100)^2(0.25) + 0^2(0.5) + 100^2(0.25) = 5000$",
       "r": "Find the variance for job A.",
       "m": "M1",
       "rules": [
        [
         "SD of a random variable",
         "$\\sigma = \\sqrt{\\sum (x - \\mu)^2\\,P(x)}$",
         "$\\mu = 500$"
        ]
       ],
       "y": "It averages the squared distances from the mean with the same weights, and the root brings back the original units."
      },
      {
       "w": "$\\sigma = \\sqrt{5000} = 70.7$ baht",
       "r": "Take the root.",
       "m": "A1"
      },
      {
       "w": "B: $(-280)^2(0.4) + 20^2(0.4) + 520^2(0.2) = 85\\,600$",
       "r": "Find the variance for job B.",
       "m": "M1",
       "rules": [
        [
         "SD of a random variable",
         "$\\sigma = \\sqrt{\\sum (x - \\mu)^2\\,P(x)}$",
         "$\\mu = 480$"
        ]
       ],
       "y": "It averages the squared distances from the mean with the same weights, and the root brings back the original units."
      },
      {
       "w": "$\\sigma = \\sqrt{85\\,600} = 293$ $(292.574\\ldots)$ baht",
       "r": "Take the root.",
       "m": "A1"
      },
      {
       "k": "The pay of job B reaches from $200$ to $1000$ baht, so its spread must be much greater."
      }
     ],
     "ans": "A $70.7$ baht, B $293$ baht"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Give one reason to choose job A and one reason to choose job B.",
     "sol": [
      {
       "p": "Use the center and the spread for one, and the best result for the other."
      },
      {
       "w": "A: a higher mean and more regular pay",
       "r": "Use the results of parts (a) and (b).",
       "m": "R1",
       "rules": [
        [
         "SD of a random variable",
         "$\\sigma = \\sqrt{\\sum (x - \\mu)^2\\,P(x)}$",
         ""
        ]
       ],
       "y": "It averages the squared distances from the mean with the same weights, and the root brings back the original units."
      },
      {
       "w": "B: a chance of $1000$ baht, which job A never pays",
       "r": "Use the distribution.",
       "m": "R1"
      },
      {
       "k": "On $5$ days job B pays $1000$ baht about once."
      }
     ],
     "ans": "A: higher and steadier pay; B: a $20\\%$ chance of $1000$ baht"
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
   "id": "s6-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Checking light bulbs",
   "stem": "A shop gets boxes of $10$ bulbs. Each bulb is broken with probability $0.08$, independently. The shop refuses a box if it finds $2$ or more broken bulbs. Give rounded answers to $4$ decimal places.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the probability that a box is refused.",
     "sol": [
      {
       "p": "\"Two or more\" leaves out only the cases with $0$ and $1$ broken bulbs."
      },
      {
       "w": "$P(X = 0) = 0.92^{10} = 0.434$ $(0.434388\\ldots)$",
       "r": "Let $X$ be the number of broken bulbs in a box.",
       "m": "A1",
       "rules": [
        [
         "Binomial formula",
         "$P(X = x) = \\dbinom{n}{x}p^x(1 - p)^{n - x}$",
         "$n = 10$, $x = 0$, $p = 0.08$"
        ]
       ],
       "y": "$p^x(1 - p)^{n - x}$ is the chance of one order of successes and failures, and $\\dbinom{n}{x}$ counts the orders."
      },
      {
       "w": "$P(X = 1) = 10(0.08)(0.92)^9 = 0.378$ $(0.377729\\ldots)$",
       "r": "Use the formula for one broken bulb.",
       "m": "M1",
       "rules": [
        [
         "Binomial formula",
         "$P(X = x) = \\dbinom{n}{x}p^x(1 - p)^{n - x}$",
         "$n = 10$, $x = 1$, $p = 0.08$"
        ]
       ],
       "y": "$p^x(1 - p)^{n - x}$ is the chance of one order of successes and failures, and $\\dbinom{n}{x}$ counts the orders."
      },
      {
       "w": "$1 - 0.434388\\ldots - 0.377729\\ldots = 0.1879$ $(0.187882\\ldots)$",
       "r": "Take both away from $1$.",
       "m": "A1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the event is $X \\ge 2$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "k": "Bcd with Lower $2$ and Upper $10$ gives $0.1879$."
      }
     ],
     "ans": "$0.1879$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The shop gets $25$ boxes in a month. Find the probability that at least $5$ are refused.",
     "sol": [
      {
       "p": "Each box is a new trial, and \"refused\" is the success with the probability from part (a)."
      },
      {
       "w": "$n = 25$, $p = 0.187882\\ldots$",
       "r": "Set up a second binomial variable. Here $n$ is the number of boxes and $p$ the probability of refusing one.",
       "m": "M1",
       "rules": [
        [
         "Binomial conditions",
         "two outcomes, independent trials, a fixed number $n$, the same probability $p$ each time",
         ""
        ]
       ],
       "y": "The formula multiplies the same $p$ and $1 - p$ for each of $n$ trials, and that needs all four conditions."
      },
      {
       "w": "$P(Y \\ge 5) = 0.5183$ $(0.518312\\ldots)$",
       "r": "Let $Y$ be the number of refused boxes. Use Bcd with Lower $5$, Upper $25$.",
       "m": "A1",
       "rules": [
        [
         "Binomial on the calculator",
         "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
         "Lower $5$, Upper $25$"
        ]
       ],
       "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
      },
      {
       "k": "The mean is $25 \\times 0.1879 = 4.7$ boxes, so five or more is about as likely as not."
      }
     ],
     "ans": "$0.5183$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The shop pays $40$ baht to send back a refused box. Find the expected cost for a month.",
     "sol": [
      {
       "p": "The expected number of refused boxes times the cost of one."
      },
      {
       "w": "$25(0.187882\\ldots) = 4.70$ $(4.69705\\ldots)$ boxes",
       "r": "Find the mean number.",
       "m": "M1",
       "rules": [
        [
         "Mean and SD of a binomial variable",
         "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
         "$n = 25$, $p = 0.187882\\ldots$"
        ]
       ],
       "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
      },
      {
       "w": "$4.69705\\ldots \\times 40 = 188$ baht",
       "r": "Multiply by the cost of one box.",
       "m": "A1",
       "rules": [
        [
         "Mean of a random variable",
         "$\\mu = \\sum x\\,P(x)$",
         ""
        ]
       ],
       "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
      },
      {
       "k": "Five boxes would cost $200$ baht, slightly more."
      }
     ],
     "ans": "$188$ baht"
    }
   ],
   "marks": 7,
   "pages": [
    2,
    3,
    4
   ],
   "calc": true
  },
  {
   "id": "s6-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Is the coin fair?",
   "stem": "Kai tosses a coin $300$ times and gets $130$ heads. The maker says that the chance of heads is $0.48$. Give rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Explain why the number of heads $X$ is binomial if the maker is right, and state $n$ and $p$.",
     "sol": [
      {
       "p": "Go through the conditions for tosses of one coin."
      },
      {
       "w": "Heads or not heads, independent tosses, a fixed number of tosses, the same chance each time",
       "r": "Check the four conditions.",
       "m": "R1",
       "rules": [
        [
         "Binomial conditions",
         "two outcomes, independent trials, a fixed number $n$, the same probability $p$ each time",
         ""
        ]
       ],
       "y": "The formula multiplies the same $p$ and $1 - p$ for each of $n$ trials, and that needs all four conditions."
      },
      {
       "w": "$n = 300$, $p = 0.48$",
       "r": "State the values.",
       "m": "A1"
      },
      {
       "k": "$X$ can be any whole number from $0$ to $300$."
      }
     ],
     "ans": "Binomial with $n = 300$, $p = 0.48$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the mean and the standard deviation of $X$, and check that a normal approximation is suitable.",
     "sol": [
      {
       "p": "Both expected counts are needed for the check, and one of them is the mean."
      },
      {
       "w": "$\\mu = 300(0.48) = 144$",
       "r": "Find the expected number of heads.",
       "m": "A1"
      },
      {
       "w": "$\\sigma = \\sqrt{300(0.48)(0.52)} = 8.65$ $(8.65332\\ldots)$",
       "r": "Find the spread.",
       "m": "A1",
       "rules": [
        [
         "Mean and SD of a binomial variable",
         "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
         "$n = 300$, $p = 0.48$"
        ]
       ],
       "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
      },
      {
       "w": "$144 \\ge 10$ and $156 \\ge 10$, so it is suitable",
       "r": "Check heads and tails.",
       "m": "R1",
       "rules": [
        [
         "Large Counts condition",
         "$np \\ge 10$ and $n(1 - p) \\ge 10$",
         "$n = 300$, $p = 0.48$"
        ]
       ],
       "y": "With enough expected successes and failures, neither end cuts the distribution off, so it looks like a normal curve."
      },
      {
       "k": "The mean is a little under half of $300$, which fits a chance just under $0.5$."
      }
     ],
     "ans": "$\\mu = 144$, $\\sigma = 8.65$; suitable"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Estimate the probability of $130$ or fewer heads.",
     "sol": [
      {
       "p": "The result is below the mean, so the area is on the left."
      },
      {
       "f": "[[normal 144 8.65332 | -oo 130 | xl $x$, number of heads]]",
       "c": ""
      },
      {
       "w": "$P(X \\le 130)$ with $\\sigma = 8.65332\\ldots$, $\\mu = 144$",
       "r": "Write the area.",
       "m": "M1",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "no lower limit, $b = 130$"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "w": "$\\approx 0.0528$ $(0.0528447\\ldots)$",
       "r": "Use Ncd from $-10^{99}$ to $130$.",
       "m": "A1"
      },
      {
       "k": "The exact value with Bcd is $0.0592$."
      }
     ],
     "ans": "$0.0528$"
    },
    {
     "label": "d",
     "marks": 1,
     "text": "With a limit of $5\\%$, does the result give strong evidence that the chance of heads is less than $0.48$?",
     "sol": [
      {
       "p": "A result is surprising only if its probability is under the limit."
      },
      {
       "w": "No, $0.0528 > 0.05$, so such a result can happen by chance",
       "r": "Compare and conclude.",
       "m": "R1"
      },
      {
       "k": "One head fewer would bring the estimate down to $0.0415$, under the limit, so this is a close case."
      }
     ],
     "ans": "No, but it is close"
    }
   ],
   "marks": 8,
   "pages": [
    3,
    4,
    5
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "s6-b-s-m1",
   "type": "mcq",
   "kind": "First step",
   "stem": "A random variable $X$ is $5$, $10$ or $20$. $P(X = 5) = 0.4$ and $P(X = 10) = 0.35$. What is the mean of $X$?",
   "opts": [
    {
     "t": "$11.7$",
     "fb": "The values are not equally likely.",
     "ok": false,
     "y": "Averaged $5$, $10$ and $20$."
    },
    {
     "t": "$10.5$",
     "fb": "The missing probability is $0.25$.",
     "ok": true
    },
    {
     "t": "$3.5$",
     "fb": "The probabilities already add to $1$.",
     "ok": false,
     "y": "Divided the sum of the products by $3$."
    },
    {
     "t": "$5.5$",
     "fb": "The value $20$ is missing.",
     "ok": false,
     "y": "Left out the third value, because its probability was not given."
    }
   ],
   "sol": [
    {
     "p": "The third probability is not given, but the total of all three is known."
    },
    {
     "w": "$P(X = 20) = 1 - 0.4 - 0.35 = 0.25$",
     "r": "Subtract the known probabilities from $1$.",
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
     "w": "$5(0.4) + 10(0.35) + 20(0.25) = 10.5$",
     "r": "Weight each value and add.",
     "rules": [
      [
       "Mean of a random variable",
       "$\\mu = \\sum x\\,P(x)$",
       ""
      ]
     ],
     "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
    },
    {
     "k": "The products are $2$, $3.5$ and $5$, which add to $10.5$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s6-b-s-m2",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A raffle ticket costs $30$ baht. It wins $50$ baht with probability $0.2$, $150$ baht with probability $0.1$, and otherwise nothing. What is the expected net gain of a buyer?",
   "opts": [
    {
     "t": "$5$ baht",
     "fb": "Look at the direction of the difference.",
     "ok": false,
     "y": "Gave the gain of the seller."
    },
    {
     "t": "$-30$ baht",
     "fb": "This is the most likely result.",
     "ok": false,
     "y": "Used one result and not the average."
    },
    {
     "t": "$-5$ baht",
     "fb": "The expected prize is $25$ baht.",
     "ok": true
    },
    {
     "t": "$25$ baht",
     "fb": "Take off the price.",
     "ok": false,
     "y": "Gave the expected prize."
    }
   ],
   "sol": [
    {
     "p": "Find the expected prize, then take away what everyone pays."
    },
    {
     "w": "$50(0.2) + 150(0.1) = 25$ baht",
     "r": "Weight each prize by its probability.",
     "rules": [
      [
       "Mean of a random variable",
       "$\\mu = \\sum x\\,P(x)$",
       ""
      ]
     ],
     "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
    },
    {
     "w": "$25 - 30 = -5$ baht",
     "r": "Subtract the price of the ticket."
    },
    {
     "k": "With net gains, $20(0.2) + 120(0.1) - 30(0.7) = -5$ as well."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s6-b-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which change makes this variable binomial? \"$X$ is the number of girls when $4$ students are chosen, one after another, from a group of $9$ girls and $6$ boys.\"",
   "opts": [
    {
     "t": "Choose until the second girl is found.",
     "fb": "Then the number of choices is not fixed.",
     "ok": false,
     "y": "Broke a condition that was true before."
    },
    {
     "t": "Choose $5$ students instead of $4$.",
     "fb": "The chance still changes after each choice.",
     "ok": false,
     "y": "Changed $n$, which was not the problem."
    },
    {
     "t": "Count the boys instead of the girls.",
     "fb": "The chance of a boy changes too.",
     "ok": false,
     "y": "Changed the name of a success and nothing else."
    },
    {
     "t": "Each student goes back into the group before the next choice.",
     "fb": "Then the chance of a girl is always $0.6$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the condition that fails now, then look for the change that repairs it."
    },
    {
     "w": "The first chance of a girl is $\\dfrac{9}{15}$, and the next one is $\\dfrac{8}{14}$ or $\\dfrac{9}{14}$",
     "r": "Follow the chance from one choice to the next."
    },
    {
     "w": "Putting the student back keeps it at $\\dfrac{9}{15} = 0.6$",
     "r": "Repair the condition of a constant probability.",
     "rules": [
      [
       "Binomial conditions",
       "two outcomes, independent trials, a fixed number $n$, the same probability $p$ each time",
       ""
      ]
     ],
     "y": "The formula multiplies the same $p$ and $1 - p$ for each of $n$ trials, and that needs all four conditions."
    },
    {
     "k": "With replacement, $n = 4$ and $p = 0.6$ hold for every choice."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s6-b-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A basket of $24$ eggs has been moved, and each egg is still whole with probability $0.85$, independently. What is the probability that fewer than $20$ eggs are whole? Give the answer to $3$ significant figures.",
   "opts": [
    {
     "t": "$0.495$",
     "fb": "$20$ is not fewer than $20$.",
     "ok": false,
     "y": "Included the bar at $20$."
    },
    {
     "t": "$0.713$",
     "fb": "This is for $20$ or more.",
     "ok": false,
     "y": "Used the other side."
    },
    {
     "t": "$0.209$",
     "fb": "This is the chance of exactly $20$.",
     "ok": false,
     "y": "Used one bar."
    },
    {
     "t": "$0.287$",
     "fb": "The largest number that counts is $19$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "\"Fewer than $20$\" ends at $19$."
    },
    {
     "f": "[[binom 24 0.85 | from 12 | hl 12 19 | br $X \\le 19$ | xl $x$, number of whole eggs]]",
     "c": ""
    },
    {
     "w": "$P(0 \\le X \\le 19) = 0.287$ $(0.286617\\ldots)$",
     "r": "Use Bcd with Numtrial $24$, $p = 0.85$.",
     "rules": [
      [
       "Binomial on the calculator",
       "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
       "Lower $0$, Upper $19$"
      ]
     ],
     "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
    },
    {
     "k": "The expected number is $20.4$ whole eggs, so fewer than $20$ should have a chance below a half."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s6-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Three binomial variables all have $n = 50$. For which value of $p$ does the distribution look most like a normal curve?",
   "opts": [
    {
     "t": "$p = 0.95$",
     "fb": "Only $2.5$ failures are expected.",
     "ok": false,
     "y": "Checked $np$ but not $n(1 - p)$."
    },
    {
     "t": "$p = 0.45$",
     "fb": "$22.5$ and $27.5$ are both at least $10$.",
     "ok": true
    },
    {
     "t": "All three look equally normal, because $n$ is the same.",
     "fb": "The value of $p$ changes the shape.",
     "ok": false,
     "y": "Judged the shape by $n$ only."
    },
    {
     "t": "$p = 0.05$",
     "fb": "Only $2.5$ successes are expected.",
     "ok": false,
     "y": "Chose the case with the longest right tail."
    }
   ],
   "sol": [
    {
     "p": "Compare the expected numbers of successes and failures for the three values."
    },
    {
     "w": "$50(0.45) = 22.5$ and $50(0.55) = 27.5$",
     "r": "Both counts pass the test.",
     "rules": [
      [
       "Large Counts condition",
       "$np \\ge 10$ and $n(1 - p) \\ge 10$",
       "$n = 50$, $p = 0.45$"
      ]
     ],
     "y": "With enough expected successes and failures, neither end cuts the distribution off, so it looks like a normal curve."
    },
    {
     "w": "For $p = 0.05$ and $p = 0.95$ one count is only $2.5$",
     "r": "These two are strongly skewed."
    },
    {
     "k": "The closer $p$ is to $0.5$, the more symmetric the binomial distribution becomes."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s6-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Rooms in an apartment",
   "stem": "Let $X$ be the number of rooms in a randomly chosen apartment of a building.\n\n[[bars 0.15 0.4 0.35 0.1 | 2 3 4 5 | xl $x$, number of rooms | yl Probability | vals]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that this is a probability distribution.",
     "sol": [
      {
       "p": "Two conditions must be checked: the size of each probability and their total."
      },
      {
       "w": "Each probability is between $0$ and $1$",
       "r": "Look at the four heights.",
       "m": "R1",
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
       "w": "$0.15 + 0.40 + 0.35 + 0.10 = 1$",
       "r": "Add the heights.",
       "m": "A1"
      },
      {
       "k": "The two middle bars make $0.75$ and the outer ones $0.25$."
      }
     ],
     "ans": "All are from $0$ to $1$ and the total is $1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the mean number of rooms.",
     "sol": [
      {
       "p": "The graph gives each value and its weight."
      },
      {
       "w": "$2(0.15) + 3(0.40) + 4(0.35) + 5(0.10)$",
       "r": "Multiply each number of rooms by the height of its bar.",
       "m": "M1",
       "rules": [
        [
         "Mean of a random variable",
         "$\\mu = \\sum x\\,P(x)$",
         ""
        ]
       ],
       "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
      },
      {
       "w": "$= 3.4$ rooms",
       "r": "Add $0.3$, $1.2$, $1.4$ and $0.5$.",
       "m": "A1"
      },
      {
       "k": "The balance point is between the two tallest bars, at $3$ and $4$."
      }
     ],
     "ans": "$3.4$ rooms"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The building has $80$ apartments. If the mean is exact for this building, how many rooms are there in total? How many apartments have more than $3$ rooms?",
     "sol": [
      {
       "p": "Use the mean for the total, and a probability for the number of apartments."
      },
      {
       "w": "$80 \\times 3.4 = 272$ rooms",
       "r": "Multiply the mean by the number of apartments.",
       "m": "A1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         ""
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "$80 \\times (0.35 + 0.10) = 36$ apartments",
       "r": "Multiply the probability of $4$ or $5$ rooms by $80$.",
       "m": "A1",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$n = 80$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "k": "The four groups have $12, 32, 28$ and $8$ apartments, and $28 + 8 = 36$."
      }
     ],
     "ans": "$272$ rooms; $36$ apartments"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s6-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Fishing trip",
   "stem": "A fisher spends $300$ baht on fuel for each trip. The catch is worth $0$ baht with probability $0.2$, $400$ baht with probability $0.5$, and $900$ baht with probability $0.3$. Give rounded answers to $2$ decimal places.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the expected profit for a trip.",
     "sol": [
      {
       "p": "Profit is the value of the catch minus the fuel, so find the expected value first."
      },
      {
       "w": "$0(0.2) + 400(0.5) + 900(0.3) = 470$",
       "r": "Weight the value of each catch.",
       "m": "M1",
       "rules": [
        [
         "Mean of a random variable",
         "$\\mu = \\sum x\\,P(x)$",
         ""
        ]
       ],
       "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
      },
      {
       "w": "$470 - 300 = 170$ baht",
       "r": "Subtract the cost of the fuel.",
       "m": "A1"
      },
      {
       "k": "The three profits are $-300$, $100$ and $600$, with mean $-60 + 50 + 180 = 170$."
      }
     ],
     "ans": "$170$ baht"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the standard deviation of the profit.",
     "sol": [
      {
       "p": "The fuel is the same each time, so the profit spreads as much as the value of the catch."
      },
      {
       "w": "$(0-470)^2(0.2) + (400-470)^2(0.5) + (900-470)^2(0.3)$",
       "r": "Weight the squared distances from $470$.",
       "m": "M1",
       "rules": [
        [
         "SD of a random variable",
         "$\\sigma = \\sqrt{\\sum (x - \\mu)^2\\,P(x)}$",
         "$\\mu = 470$"
        ]
       ],
       "y": "It averages the squared distances from the mean with the same weights, and the root brings back the original units."
      },
      {
       "w": "$= 102\\,100$",
       "r": "Add $44\\,180$, $2450$ and $55\\,470$.",
       "m": "A1"
      },
      {
       "w": "$\\sigma = 319.53$ $(319.530\\ldots)$ baht",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "Subtracting $300$ moves all the values together, so it does not change this result."
      }
     ],
     "ans": "$319.53$ baht"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Another place gives a sure profit of $150$ baht a trip. Why might the fisher choose it?",
     "sol": [
      {
       "p": "Compare the two means, then the two spreads."
      },
      {
       "w": "The profit is only $20$ baht lower on average, and there is no risk of losing $300$ baht",
       "r": "Weigh the small loss in the mean against the missing spread.",
       "m": "R1",
       "rules": [
        [
         "SD of a random variable",
         "$\\sigma = \\sqrt{\\sum (x - \\mu)^2\\,P(x)}$",
         ""
        ]
       ],
       "y": "It averages the squared distances from the mean with the same weights, and the root brings back the original units."
      },
      {
       "k": "At the first place, one trip in five brings a loss."
      }
     ],
     "ans": "Almost the same mean, but no risk"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s6-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Color vision",
   "stem": "In a group, each person has a rare type of color vision with probability $0.4$, independently. $7$ people are tested. Give rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that exactly $3$ have it.",
     "sol": [
      {
       "p": "Three successes and four failures in any order."
      },
      {
       "w": "$\\dbinom73(0.4)^3(0.6)^4$",
       "r": "Put $x = 3$ into the formula.",
       "m": "M1",
       "rules": [
        [
         "Binomial formula",
         "$P(X = x) = \\dbinom{n}{x}p^x(1 - p)^{n - x}$",
         "$n = 7$, $x = 3$, $p = 0.4$"
        ]
       ],
       "y": "$p^x(1 - p)^{n - x}$ is the chance of one order of successes and failures, and $\\dbinom{n}{x}$ counts the orders."
      },
      {
       "w": "$= 0.290$ $(0.290304)$",
       "r": "Work out $35(0.064)(0.1296)$.",
       "m": "A1"
      },
      {
       "k": "The mean is $2.8$ people, so $3$ is the most likely number."
      }
     ],
     "ans": "$0.290$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that at least one person has it.",
     "sol": [
      {
       "p": "The opposite is that all seven do not have it."
      },
      {
       "w": "$1 - 0.6^7$",
       "r": "Take the case \"nobody\" away from $1$.",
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
       "w": "$= 0.972$ $(0.972006\\ldots)$",
       "r": "Subtract $0.0279936$.",
       "m": "A1"
      },
      {
       "k": "With seven people and a chance of $0.4$ each, \"nobody\" is very unlikely."
      }
     ],
     "ans": "$0.972$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Four of the seven people are from one family. Color vision is inherited. Which binomial condition is in doubt, and why?",
     "sol": [
      {
       "p": "Ask if one person's result gives information about another's."
      },
      {
       "w": "Independence",
       "r": "Name the condition.",
       "m": "A1",
       "rules": [
        [
         "Binomial conditions",
         "two outcomes, independent trials, a fixed number $n$, the same probability $p$ each time",
         ""
        ]
       ],
       "y": "The formula multiplies the same $p$ and $1 - p$ for each of $n$ trials, and that needs all four conditions."
      },
      {
       "w": "If one family member has it, the others are more likely to have it",
       "r": "Give a reason from the context.",
       "m": "R1"
      },
      {
       "k": "For $7$ unrelated people, one result says nothing about the next."
      }
     ],
     "ans": "Independence, because relatives are alike"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s6-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Watching a series",
   "stem": "$70\\%$ of the students at a university watch a popular series. $40$ students are chosen at random. Give rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the mean and the standard deviation of the number of students in the sample who watch it.",
     "sol": [
      {
       "p": "The number is binomial, so use the two short formulas."
      },
      {
       "w": "$\\mu = 40(0.7) = 28$",
       "r": "Multiply the sample size by the probability.",
       "m": "A1"
      },
      {
       "w": "$\\sigma = \\sqrt{40(0.7)(0.3)} = 2.90$ $(2.89827\\ldots)$",
       "r": "Take the root of $np(1 - p)$.",
       "m": "A1",
       "rules": [
        [
         "Mean and SD of a binomial variable",
         "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
         "$n = 40$, $p = 0.7$"
        ]
       ],
       "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
      },
      {
       "k": "For those who do not watch, the mean is $12$ and the spread is the same."
      }
     ],
     "ans": "$\\mu = 28$, $\\sigma = 2.90$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that at least $32$ of them watch it.",
     "sol": [
      {
       "p": "Go from $32$ up to the whole sample."
      },
      {
       "f": "[[binom 40 0.7 | from 18 | hl 32 40 | br $X \\ge 32$ | xl $x$, number who watch]]",
       "c": ""
      },
      {
       "w": "$P(32 \\le X \\le 40)$",
       "r": "Let $X$ be the number who watch. Write the limits.",
       "m": "M1",
       "rules": [
        [
         "Binomial on the calculator",
         "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
         "Lower $32$, Upper $40$"
        ]
       ],
       "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
      },
      {
       "w": "$= 0.111$ $(0.111009\\ldots)$",
       "r": "Use Bcd with Numtrial $40$, $p = 0.7$.",
       "m": "A1"
      },
      {
       "k": "$32$ is $1.38$ standard deviations above the mean, so a chance near one in ten is right."
      }
     ],
     "ans": "$0.111$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "In a sample of $40$ students from another university, $19$ watch the series. Is it reasonable to think that $70\\%$ of the students there watch it too?",
     "sol": [
      {
       "p": "Find how far $19$ is from what the $70\\%$ predicts."
      },
      {
       "w": "$\\dfrac{19 - 28}{2.89827\\ldots} = -3.11$ $(-3.10529\\ldots)$",
       "r": "Find the $z$-score of $19$.",
       "m": "M1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 19$, $\\mu = 28$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "No: more than $3$ standard deviations below the mean is very rare if the $70\\%$ is right",
       "r": "Conclude in context.",
       "m": "R1"
      },
      {
       "k": "Bcd gives $P(X \\le 19) = 0.00240$, well below $5\\%$."
      }
     ],
     "ans": "No, $19$ is far too low"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s6-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Growing orchids",
   "stem": "A farm knows that $25\\%$ of its orchids have white flowers. It sells a random group of $320$ orchids. Give rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "State why the number of white orchids is approximately normal, and find its mean and standard deviation.",
     "sol": [
      {
       "p": "One check and two formulas are needed."
      },
      {
       "w": "$320(0.25) = 80 \\ge 10$ and $320(0.75) = 240 \\ge 10$",
       "r": "Check Large Counts.",
       "m": "R1",
       "rules": [
        [
         "Large Counts condition",
         "$np \\ge 10$ and $n(1 - p) \\ge 10$",
         "$n = 320$, $p = 0.25$"
        ]
       ],
       "y": "With enough expected successes and failures, neither end cuts the distribution off, so it looks like a normal curve."
      },
      {
       "w": "$\\mu = 80$",
       "r": "Use $np$.",
       "m": "A1"
      },
      {
       "w": "$\\sigma = \\sqrt{320(0.25)(0.75)} = 7.75$ $(7.74596\\ldots)$",
       "r": "Use the formula for the spread.",
       "m": "A1",
       "rules": [
        [
         "Mean and SD of a binomial variable",
         "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
         "$n = 320$, $p = 0.25$"
        ]
       ],
       "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
      },
      {
       "k": "$\\sigma^2 = 60$ is three quarters of the mean."
      }
     ],
     "ans": "$\\mu = 80$, $\\sigma = 7.75$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Estimate the probability that $70$ or fewer orchids are white.",
     "sol": [
      {
       "p": "$70$ is $10$ below the center, so find the left tail."
      },
      {
       "f": "[[normal 80 7.74597 | -oo 70 | xl $x$, number of white orchids]]",
       "c": ""
      },
      {
       "w": "$P(X \\le 70)$",
       "r": "Let $X$ be the number of white orchids.",
       "m": "M1",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "no lower limit, $b = 70$"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "w": "$\\approx 0.0984$ $(0.0983528\\ldots)$",
       "r": "Use Ncd with $\\sigma = 7.74596\\ldots$, $\\mu = 80$.",
       "m": "A1"
      },
      {
       "k": "The binomial command gives $0.109$, a little more."
      }
     ],
     "ans": "$0.0984$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The farm wants to promise \"at least $k$ white orchids\" and be right about $90\\%$ of the time. Use the normal approximation to find $k$.",
     "sol": [
      {
       "p": "\"At least $k$\" for $90\\%$ leaves $10\\%$ on the left of $k$."
      },
      {
       "w": "$P(X < k) = 0.1$",
       "r": "Turn the promise into an area on the left.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the event is $X \\ge k$"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$k = 70$, from $70.0731\\ldots$",
       "r": "Use InvN with area $0.1$, $\\sigma = 7.74596\\ldots$, $\\mu = 80$, and round to a whole orchid.",
       "m": "A1",
       "rules": [
        [
         "Inverse normal",
         "InvN turns an area on the left into the value at its right edge",
         ""
        ]
       ],
       "y": "Areas to the left grow steadily from $0$ to $1$, so each area belongs to exactly one value."
      },
      {
       "k": "Part (b) says that about $10\\%$ of groups have $70$ or fewer, which matches."
      }
     ],
     "ans": "$k = 70$"
    }
   ],
   "marks": 7,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s6-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A carnival game",
   "stem": "In a game you pay $p$ baht and roll a fair die. A $6$ wins $120$ baht, a $4$ or $5$ wins $30$ baht, and anything else wins nothing. Give rounded answers to $2$ decimal places.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the distribution of the prize $X$.",
     "sol": [
      {
       "p": "Group the six faces by the prize they give."
      },
      {
       "w": "Three faces win $0$, two faces win $30$, one face wins $120$",
       "r": "Count the faces for each prize.",
       "m": "M1"
      },
      {
       "w": "$P(0) = \\dfrac12, \\; P(30) = \\dfrac13, \\; P(120) = \\dfrac16$",
       "r": "Divide each count by $6$.",
       "m": "A1",
       "rules": [
        [
         "Probability",
         "$P(A) = \\dfrac{n(A)}{n(\\text{total})}$",
         ""
        ]
       ],
       "y": "When all outcomes are equally likely, the chance is the share of outcomes that count."
      },
      {
       "k": "$\\dfrac36$ and $\\dfrac26$ and $\\dfrac16$ cover the six faces."
      }
     ],
     "ans": "$0$, $30$, $120$ with probabilities $\\dfrac12$, $\\dfrac13$, $\\dfrac16$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For which price $p$ is the game fair?",
     "sol": [
      {
       "p": "A fair game gives back, on average, exactly what it costs."
      },
      {
       "w": "$0\\left(\\dfrac12\\right) + 30\\left(\\dfrac13\\right) + 120\\left(\\dfrac16\\right) = 30$",
       "r": "Find the expected prize.",
       "m": "M1",
       "rules": [
        [
         "Mean of a random variable",
         "$\\mu = \\sum x\\,P(x)$",
         ""
        ]
       ],
       "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
      },
      {
       "w": "$p = 30$ baht",
       "r": "Set the price equal to the expected prize.",
       "m": "A1",
       "rules": [
        [
         "Fair game",
         "the expected net gain is $0$",
         ""
        ]
       ],
       "y": "Over many plays, wins and losses then balance out for both sides."
      },
      {
       "k": "In six typical rolls the prizes are $30 + 30 + 120 = 180$ baht, and the price is $6 \\times 30 = 180$ baht."
      }
     ],
     "ans": "$p = 30$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the standard deviation of the prize.",
     "sol": [
      {
       "p": "Use $30$ as the center and weight the squared distances."
      },
      {
       "w": "$(0-30)^2\\left(\\dfrac12\\right) + (30-30)^2\\left(\\dfrac13\\right) + (120-30)^2\\left(\\dfrac16\\right)$",
       "r": "Write the variance.",
       "m": "M1",
       "rules": [
        [
         "SD of a random variable",
         "$\\sigma = \\sqrt{\\sum (x - \\mu)^2\\,P(x)}$",
         "$\\mu = 30$"
        ]
       ],
       "y": "It averages the squared distances from the mean with the same weights, and the root brings back the original units."
      },
      {
       "w": "$= 1800$",
       "r": "Add $450$, $0$ and $1350$.",
       "m": "A1"
      },
      {
       "w": "$\\sigma = \\sqrt{1800} = 42.43$ $(42.4264\\ldots)$ baht",
       "r": "Take the root.",
       "m": "A1"
      },
      {
       "k": "The prizes of $0$ and $120$ are far from $30$, so the spread is greater than the mean."
      }
     ],
     "ans": "$42.43$ baht"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "The owner sets the price at $35$ baht and changes the prize for a $6$. Find the prize $w$ for which the owner earns $8$ baht a play on average.",
     "sol": [
      {
       "p": "The expected prize must be $8$ baht less than the price."
      },
      {
       "w": "$30\\left(\\dfrac13\\right) + w\\left(\\dfrac16\\right) = 35 - 8$",
       "r": "Let $w$ be the new prize for a $6$.",
       "m": "M1",
       "rules": [
        [
         "Mean of a random variable",
         "$\\mu = \\sum x\\,P(x)$",
         ""
        ]
       ],
       "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
      },
      {
       "w": "$w = 102$ baht",
       "r": "Subtract $10$ from $27$, then multiply by $6$.",
       "m": "A1"
      },
      {
       "k": "$\\dfrac{102}{6} + 10 = 27$, and $35 - 27 = 8$."
      }
     ],
     "ans": "$w = 102$ baht"
    }
   ],
   "marks": 9,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "s6-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Boxes of glasses",
   "stem": "A box holds $8$ glasses. Each glass has a hand-painted flower with probability $0.6$, independently. A box is called \"special\" if it has at least $6$ such glasses. Give rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the probability that a box is special.",
     "sol": [
      {
       "p": "At least six out of eight means $6$, $7$ or $8$."
      },
      {
       "w": "$P(X \\ge 6) = P(X = 6) + P(X = 7) + P(X = 8)$",
       "r": "Let $X$ be the number of glasses with a flower.",
       "m": "M1",
       "rules": [
        [
         "Addition principle",
         "$a$ ways or $b$ ways, with no overlap, give $a + b$ ways",
         ""
        ]
       ],
       "y": "Separate cases share nothing, so no result is counted twice."
      },
      {
       "w": "$= 0.209 + 0.0896 + 0.0168$",
       "r": "Use the formula for each value, or Bpd.",
       "m": "A1",
       "rules": [
        [
         "Binomial formula",
         "$P(X = x) = \\dbinom{n}{x}p^x(1 - p)^{n - x}$",
         "$n = 8$, $p = 0.6$"
        ]
       ],
       "y": "$p^x(1 - p)^{n - x}$ is the chance of one order of successes and failures, and $\\dbinom{n}{x}$ counts the orders."
      },
      {
       "w": "$= 0.315$ $(0.315394\\ldots)$",
       "r": "Add the unrounded values.",
       "m": "A1"
      },
      {
       "k": "Bcd with Lower $6$ and Upper $8$ agrees."
      }
     ],
     "ans": "$0.315$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A shop opens $30$ boxes. Find the probability that more than $12$ are special.",
     "sol": [
      {
       "p": "Count boxes now. The chance from part (a) is the chance of success."
      },
      {
       "w": "$P(Y \\ge 13)$ with $30$ trials and probability $0.315394\\ldots$",
       "r": "Let $Y$ be the number of special boxes. \"More than $12$\" starts at $13$.",
       "m": "M1",
       "rules": [
        [
         "Binomial on the calculator",
         "Bpd gives $P(X = x)$; Bcd gives $P(\\text{Lower} \\le X \\le \\text{Upper})$",
         "Lower $13$, Upper $30$"
        ]
       ],
       "y": "Bcd adds the binomial formula for every whole number from Lower to Upper, with both ends included."
      },
      {
       "w": "$= 0.118$ $(0.117761\\ldots)$",
       "r": "Use Bcd.",
       "m": "A1"
      },
      {
       "k": "The mean is $9.46$ boxes, so $13$ or more is above average but not extreme."
      }
     ],
     "ans": "$0.118$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A special box sells for $900$ baht and another box for $500$ baht. Find the expected price of a box.",
     "sol": [
      {
       "p": "There are only two prices, with the probability from part (a) and its opposite."
      },
      {
       "w": "$900(0.315394\\ldots) + 500(0.684605\\ldots)$",
       "r": "Weight each price by its probability.",
       "m": "M1",
       "rules": [
        [
         "Mean of a random variable",
         "$\\mu = \\sum x\\,P(x)$",
         ""
        ]
       ],
       "y": "In the long run each value turns up in the fraction $P(x)$ of the trials, so the average gives it that weight."
      },
      {
       "w": "$= 626$ $(626.157\\ldots)$ baht",
       "r": "Add the products.",
       "m": "A1"
      },
      {
       "k": "A box costs $500$ baht plus an extra $400$ baht in about $31.5\\%$ of the cases, and $500 + 126 = 626$."
      }
     ],
     "ans": "$626$ baht"
    }
   ],
   "marks": 7,
   "pages": [
    2,
    3,
    4
   ],
   "calc": true
  },
  {
   "id": "s6-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "A new vaccine",
   "stem": "With an old vaccine, $15\\%$ of patients get a mild fever. $400$ patients get a new vaccine, and $44$ of them get a mild fever. Give rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "If the new vaccine is like the old one, find the mean and the standard deviation of the number of patients with a fever.",
     "sol": [
      {
       "p": "Suppose the old $15\\%$ is still true, and use the binomial formulas."
      },
      {
       "w": "$\\mu = 400(0.15) = 60$",
       "r": "Use $np$.",
       "m": "A1"
      },
      {
       "w": "$\\sigma = \\sqrt{400(0.15)(0.85)} = 7.14$ $(7.14142\\ldots)$",
       "r": "Use the formula for the spread.",
       "m": "A1",
       "rules": [
        [
         "Mean and SD of a binomial variable",
         "$\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$",
         "$n = 400$, $p = 0.15$"
        ]
       ],
       "y": "Each of the $n$ trials adds $p$ successes on average, and the spread is largest when $p$ is near $0.5$."
      },
      {
       "k": "$51$ is just over $7^2 = 49$, so the root is just over $7$."
      }
     ],
     "ans": "$\\mu = 60$, $\\sigma = 7.14$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Show that Large Counts holds.",
     "sol": [
      {
       "p": "Work out the expected numbers with and without a fever."
      },
      {
       "w": "$400(0.15) = 60 \\ge 10$ and $400(0.85) = 340 \\ge 10$",
       "r": "Compare both counts with $10$.",
       "m": "R1",
       "rules": [
        [
         "Large Counts condition",
         "$np \\ge 10$ and $n(1 - p) \\ge 10$",
         "$n = 400$, $p = 0.15$"
        ]
       ],
       "y": "With enough expected successes and failures, neither end cuts the distribution off, so it looks like a normal curve."
      },
      {
       "k": "The two counts add to the $400$ patients."
      }
     ],
     "ans": "$60$ and $340$ are both at least $10$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Estimate the probability of $44$ or fewer patients with a fever.",
     "sol": [
      {
       "p": "Look at the lower tail of the normal curve."
      },
      {
       "f": "[[normal 60 7.14143 | -oo 44 | xl $x$, patients with a fever]]",
       "c": ""
      },
      {
       "w": "$P(X \\le 44)$",
       "r": "Let $X$ be the number of patients with a fever.",
       "m": "M1",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "no lower limit, $b = 44$"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "w": "$\\approx 0.0125$ $(0.0125309\\ldots)$",
       "r": "Use Ncd with $\\sigma = 7.14142\\ldots$, $\\mu = 60$.",
       "m": "A1"
      },
      {
       "k": "$44$ is $2.24$ standard deviations below the mean, so the tail is under $2.5\\%$."
      }
     ],
     "ans": "$0.0125$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "What does this suggest about the new vaccine? What would you need to know about the patients before you trust this conclusion?",
     "sol": [
      {
       "p": "Read the small probability first, then question the binomial model."
      },
      {
       "w": "Such a low number is rare if $15\\%$ is right, so the new vaccine seems to cause fewer fevers",
       "r": "Interpret the probability.",
       "m": "R1"
      },
      {
       "w": "The patients should be like those who got the old vaccine, for example in age",
       "r": "Name something that could change $p$.",
       "m": "R1",
       "rules": [
        [
         "Binomial conditions",
         "two outcomes, independent trials, a fixed number $n$, the same probability $p$ each time",
         ""
        ]
       ],
       "y": "The formula multiplies the same $p$ and $1 - p$ for each of $n$ trials, and that needs all four conditions."
      },
      {
       "k": "The sample has $\\dfrac{44}{400} = 11\\%$ with a fever, clearly less than $15\\%$."
      }
     ],
     "ans": "It seems to cause fewer fevers, if the patients are similar"
    }
   ],
   "marks": 7,
   "pages": [
    3,
    4,
    5
   ],
   "calc": true
  }
 ]
};
