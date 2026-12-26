window.UNITS=window.UNITS||{};
window.UNITS.g1={
 "id": "g1",
 "no": 1,
 "title": "Integers",
 "pages": [
  {
   "n": 1,
   "title": "Integers and absolute value",
   "skills": "Integers with absolute value",
   "topic": "Integers",
   "uses": [],
   "goal": "Compare integers and find how far a number is from zero.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g1-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is $|-9|$?",
     "opts": [
      {
       "t": "$\\dfrac19$",
       "fb": "The bars do not turn a number upside down.",
       "ok": false,
       "y": "Mixed up absolute value with a reciprocal."
      },
      {
       "t": "$9$",
       "fb": "$-9$ is nine steps from $0$.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "That is the point the distance is measured from.",
       "ok": false,
       "y": "Gave the starting point of the distance."
      },
      {
       "t": "$-9$",
       "fb": "A distance cannot be negative.",
       "ok": false,
       "y": "Kept the sign, as if the bars did nothing."
      }
     ],
     "sol": [
      {
       "p": "The bars ask how far $-9$ is from $0$, whichever side it is on."
      },
      {
       "f": "[[geo -11 4 -1.6 2.4 | seg -10,0 3,0 | dot -9,0 | dot 0,0 | tag -9,0 s -9 | tag 0,0 s 0 | dim -9,0.6 0,0.6 9]]",
       "c": "Count the steps from $0$."
      },
      {
       "w": "$|-9| = 9$",
       "r": "Read the distance.",
       "rules": [
        [
         "Absolute value",
         "$|a|$ is the distance of $a$ from $0$ on a number line",
         "$a = -9$"
        ]
       ],
       "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
      },
      {
       "k": "Nine steps to the right of $-9$ lands on $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g1-p1-m2",
     "type": "mcq",
     "kind": "Ordering",
     "stem": "Which list is in order from least to greatest?",
     "opts": [
      {
       "t": "$2,\\; 0,\\; -3,\\; -8$",
       "fb": "That is greatest to least.",
       "ok": false,
       "y": "Read the order in the wrong direction."
      },
      {
       "t": "$-8,\\; -3,\\; 0,\\; 2$",
       "fb": "Further left on the number line means smaller.",
       "ok": true
      },
      {
       "t": "$-3,\\; -8,\\; 0,\\; 2$",
       "fb": "$-8$ is below $-3$.",
       "ok": false,
       "y": "Ordered the negative numbers by size, ignoring the sign."
      },
      {
       "t": "$0,\\; 2,\\; -3,\\; -8$",
       "fb": "Negative numbers are less than $0$.",
       "ok": false,
       "y": "Put zero and the positives first."
      }
     ],
     "sol": [
      {
       "p": "Think of the four numbers on a number line and read them from left to right."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | seg 1,-0.15 1,0.15 | seg 2,-0.15 2,0.15 | seg 3,-0.15 3,0.15 | seg 4,-0.15 4,0.15 | seg 5,-0.15 5,0.15 | seg 6,-0.15 6,0.15 | seg 7,-0.15 7,0.15 | seg 8,-0.15 8,0.15 | seg 9,-0.15 9,0.15 | seg 10,-0.15 10,0.15 | seg 11,-0.15 11,0.15 | seg 12,-0.15 12,0.15 | dot 1,0 | name 1,0.7 −8 | dot 6,0 | name 6,0.7 −3 | dot 9,0 | name 9,0.7 0 | dot 11,0 | name 11,0.7 2]]",
       "c": "Numbers get greater from left to right."
      },
      {
       "w": "$-8 < -3 < 0 < 2$",
       "r": "Place the numbers from left to right."
      },
      {
       "k": "Each step along the list moves to the right: $5$, then $3$, then $2$ units."
      }
     ],
     "marks": 1
    },
    {
     "id": "g1-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which statement is true?",
     "opts": [
      {
       "t": "$-7 > 4$",
       "fb": "A negative number is below a positive one.",
       "ok": false,
       "y": "Compared the sizes and ignored the signs."
      },
      {
       "t": "$|-7| > |4|$",
       "fb": "The distances are $7$ and $4$.",
       "ok": true
      },
      {
       "t": "$|4| = -4$",
       "fb": "$4$ is four steps from $0$.",
       "ok": false,
       "y": "Thought the bars always change the sign."
      },
      {
       "t": "$|-7| < 0$",
       "fb": "A distance is never negative.",
       "ok": false,
       "y": "Thought the absolute value keeps the minus sign."
      }
     ],
     "sol": [
      {
       "p": "Work out every absolute value first, then compare ordinary numbers."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −8 | seg 0.923,-0.15 0.923,0.15 | name 0.923,-0.65 −7 | seg 1.846,-0.15 1.846,0.15 | name 1.846,-0.65 −6 | seg 2.769,-0.15 2.769,0.15 | name 2.769,-0.65 −5 | seg 3.692,-0.15 3.692,0.15 | name 3.692,-0.65 −4 | seg 4.615,-0.15 4.615,0.15 | name 4.615,-0.65 −3 | seg 5.538,-0.15 5.538,0.15 | name 5.538,-0.65 −2 | seg 6.462,-0.15 6.462,0.15 | name 6.462,-0.65 −1 | seg 7.385,-0.15 7.385,0.15 | name 7.385,-0.65 0 | seg 8.308,-0.15 8.308,0.15 | name 8.308,-0.65 1 | seg 9.231,-0.15 9.231,0.15 | name 9.231,-0.65 2 | seg 10.154,-0.15 10.154,0.15 | name 10.154,-0.65 3 | seg 11.077,-0.15 11.077,0.15 | name 11.077,-0.65 4 | seg 12,-0.15 12,0.15 | name 12,-0.65 5 | arr 7.385,0.75 0.923,0.75 | name 4.154,1.25 7 | dot 0.923,0 | dot 11.077,0 | arr 7.385,0.75 11.077,0.75 | name 9.231,1.25 4]]",
       "c": "Compare the two distances from zero."
      },
      {
       "w": "$|-7| = 7$ and $|4| = 4$",
       "r": "Find both distances from $0$.",
       "rules": [
        [
         "Absolute value",
         "$|a|$ is the distance of $a$ from $0$ on a number line",
         "$a = -7$, then $a = 4$"
        ]
       ],
       "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
      },
      {
       "w": "$7 > 4$",
       "r": "Compare the two distances."
      },
      {
       "k": "Without the bars the order turns round, since $-7 < 4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g1-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Order and measure",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Order these numbers from least to greatest: $5,\\; -6,\\; 1,\\; -2$.",
       "sol": [
        {
         "p": "The negative numbers come first, and the one furthest from zero is the smallest of them."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | seg 0.923,-0.15 0.923,0.15 | seg 1.846,-0.15 1.846,0.15 | seg 2.769,-0.15 2.769,0.15 | seg 3.692,-0.15 3.692,0.15 | seg 4.615,-0.15 4.615,0.15 | seg 5.538,-0.15 5.538,0.15 | seg 6.462,-0.15 6.462,0.15 | name 6.462,-0.65 0 | seg 7.385,-0.15 7.385,0.15 | seg 8.308,-0.15 8.308,0.15 | seg 9.231,-0.15 9.231,0.15 | seg 10.154,-0.15 10.154,0.15 | seg 11.077,-0.15 11.077,0.15 | seg 12,-0.15 12,0.15 | dot 0.923,0 | name 0.923,0.7 −6 | dot 4.615,0 | name 4.615,0.7 −2 | dot 7.385,0 | name 7.385,0.7 1 | dot 11.077,0 | name 11.077,0.7 5]]",
         "c": "Mark the numbers and read from left to right."
        },
        {
         "w": "$-6 < -2$",
         "r": "Compare the two negative numbers first.",
         "m": "M1"
        },
        {
         "w": "$-6,\\; -2,\\; 1,\\; 5$",
         "r": "Add the positive numbers after them.",
         "m": "A1"
        },
        {
         "k": "On a thermometer, $-6$ is the coldest and $5$ the warmest."
        }
       ],
       "ans": "$-6,\\; -2,\\; 1,\\; 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which of the four numbers is closest to $0$? Which is furthest from $0$?",
       "sol": [
        {
         "p": "Closeness to zero is measured by absolute value, so the signs do not matter here."
        },
        {
         "w": "$|5| = 5,\\; |-6| = 6,\\; |1| = 1,\\; |-2| = 2$",
         "r": "Find each distance from $0$.",
         "m": "M1",
         "rules": [
          [
           "Absolute value",
           "$|a|$ is the distance of $a$ from $0$ on a number line",
           "each of the four numbers in turn"
          ]
         ],
         "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
        },
        {
         "w": "Closest $1$, furthest $-6$",
         "r": "Pick the smallest and largest distance.",
         "m": "A1"
        },
        {
         "k": "The furthest number here is also the smallest number, because it lies far to the left."
        }
       ],
       "ans": "Closest $1$, furthest $-6$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Write the opposite of $-6$.",
       "sol": [
        {
         "p": "The opposite sits the same distance from zero on the other side."
        },
        {
         "w": "$6$",
         "r": "Change the sign.",
         "m": "A1"
        },
        {
         "k": "Adding the two gives $-6 + 6 = 0$."
        }
       ],
       "ans": "$6$"
      }
     ],
     "marks": 5
    },
    {
     "id": "g1-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Above and below ground",
     "stem": "A root reaches $12$ cm below ground level. A worm is $7$ cm below ground level. A bee is $9$ cm above the ground.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write each position as an integer.",
       "sol": [
        {
         "p": "Ground level is zero, so below it is negative and above it is positive."
        },
        {
         "w": "Root $-12$, worm $-7$",
         "r": "Use a negative sign for each position below the ground.",
         "m": "M1"
        },
        {
         "w": "Bee $+9$",
         "r": "Use a positive number above the ground.",
         "m": "A1"
        },
        {
         "k": "The two underground things share a sign, and the bee has the other."
        }
       ],
       "ans": "Root $-12$, worm $-7$, bee $9$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Which is higher, the root's tip or the worm?",
       "sol": [
        {
         "p": "Higher means greater, not further from the surface."
        },
        {
         "f": "[[geo auto 190 190 | seg 0,-6.4 0,4.9 | dash -1.5,0 1.5,0 | tag -1.5,0 w ground 0 | dot 0,4.5 | tag 0,4.5 e bee 9 | dot 0,-3.5 | tag 0,-3.5 e worm −7 | dot 0,-6 | tag 0,-6 e root −12]]",
         "c": "Higher on this scale means greater."
        },
        {
         "w": "The worm, because $-7 > -12$",
         "r": "Compare the two integers.",
         "m": "A1"
        },
        {
         "k": "The worm has $5$ fewer centimeters of soil above it."
        }
       ],
       "ans": "The worm"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Which of the three is furthest from ground level? Explain.",
       "sol": [
        {
         "p": "Distance from the ground ignores direction, so compare absolute values."
        },
        {
         "w": "$|-12| = 12,\\; |-7| = 7,\\; |9| = 9$",
         "r": "Find each distance from $0$.",
         "m": "M1",
         "rules": [
          [
           "Absolute value",
           "$|a|$ is the distance of $a$ from $0$ on a number line",
           "the three positions"
          ]
         ],
         "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
        },
        {
         "w": "The root's tip, since $12$ is the greatest distance",
         "r": "State which and why.",
         "m": "R1"
        },
        {
         "k": "The bee is in the air, yet $9$ cm is still less than $12$ cm."
        }
       ],
       "ans": "The root's tip"
      }
     ],
     "marks": 5
    },
    {
     "id": "g1-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two hidden numbers",
     "stem": "An integer $p$ has $|p| = 8$. An integer $q$ is $3$ units from $p$ on a number line.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the two possible values of $p$.",
       "sol": [
        {
         "p": "Two points are the same distance from zero, one on each side."
        },
        {
         "w": "$p = 8$",
         "r": "Count $8$ units to the right of $0$.",
         "m": "M1"
        },
        {
         "w": "$p = -8$",
         "r": "Count $8$ units to the left of $0$.",
         "m": "A1"
        },
        {
         "k": "Both values give $|p| = 8$."
        }
       ],
       "ans": "$p = -8$ or $p = 8$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the smallest possible value of $q$ and the largest possible value of $|q|$.",
       "sol": [
        {
         "p": "Each value of $p$ has a neighbor on both sides, so list all four places before choosing."
        },
        {
         "f": "[[geo auto 340 80 | seg -13,0 13,0 | dot 0,0 | dot -8,0 | dot 8,0 | tag 0,0 s 0 | tag -8,0 s -8 | tag 8,0 s 8 | tag -11,0 n -11 | tag -5,0 n -5 | tag 5,0 n 5 | tag 11,0 n 11 | dot -11,0 | dot -5,0 | dot 5,0 | dot 11,0]]",
         "c": "Step $3$ units each way from both values of $p$."
        },
        {
         "w": "$q = -11,\\; -5,\\; 5$ or $11$",
         "r": "List the four possible positions.",
         "m": "M1"
        },
        {
         "w": "Smallest $q$ is $-11$",
         "r": "Take the position furthest left.",
         "m": "A1"
        },
        {
         "w": "Largest $|q|$ is $11$",
         "r": "Take the greatest distance from $0$.",
         "m": "A1"
        },
        {
         "k": "The picture is the same on both sides of $0$, so the furthest points are $11$ units away."
        }
       ],
       "ans": "Smallest $q = -11$, largest $|q| = 11$"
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
   "title": "Adding integers",
   "skills": "Adding integers",
   "topic": "Integers",
   "uses": [
    1
   ],
   "goal": "Add integers by their signs and sizes, and use zero pairs.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g1-p2-m1",
     "type": "mcq",
     "kind": "Same sign",
     "stem": "What is $-7 + (-5)$?",
     "opts": [
      {
       "t": "$-12$",
       "fb": "Two moves to the left, $7$ and then $5$.",
       "ok": true
      },
      {
       "t": "$12$",
       "fb": "Both numbers are negative, so the sum is negative.",
       "ok": false,
       "y": "Added the sizes and lost the sign."
      },
      {
       "t": "$-2$",
       "fb": "The signs are the same, so the sizes add.",
       "ok": false,
       "y": "Subtracted the sizes, which is the rule for different signs."
      },
      {
       "t": "$35$",
       "fb": "This is a sum, not a product.",
       "ok": false,
       "y": "Multiplied the numbers."
      }
     ],
     "sol": [
      {
       "p": "Both numbers have the same sign, so the sizes add and the sign stays."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | seg 0.857,-0.15 0.857,0.15 | name 0.857,-0.65 −12 | seg 1.714,-0.15 1.714,0.15 | seg 2.571,-0.15 2.571,0.15 | seg 3.429,-0.15 3.429,0.15 | seg 4.286,-0.15 4.286,0.15 | seg 5.143,-0.15 5.143,0.15 | name 5.143,-0.65 −7 | seg 6,-0.15 6,0.15 | seg 6.857,-0.15 6.857,0.15 | seg 7.714,-0.15 7.714,0.15 | seg 8.571,-0.15 8.571,0.15 | seg 9.429,-0.15 9.429,0.15 | seg 10.286,-0.15 10.286,0.15 | seg 11.143,-0.15 11.143,0.15 | name 11.143,-0.65 0 | seg 12,-0.15 12,0.15 | arr 11.143,0.75 5.143,0.75 | name 8.143,1.25 −7 | arr 5.143,1.9 0.857,1.9 | name 3,2.4 −5 | dash 5.143,0.75 5.143,1.9]]",
       "c": "Both arrows go left, so the lengths add."
      },
      {
       "w": "$-7 + (-5) = -12$",
       "r": "Add $7$ and $5$, and keep the negative sign.",
       "rules": [
        [
         "Adding with the same sign",
         "add the two sizes and keep the sign",
         "sizes $7$ and $5$, both negative"
        ]
       ],
       "y": "Two moves in the same direction on a number line add up."
      },
      {
       "k": "A debt of $7$ baht and another of $5$ baht make a debt of $12$ baht."
      }
     ],
     "marks": 1
    },
    {
     "id": "g1-p2-m2",
     "type": "mcq",
     "kind": "Different signs",
     "stem": "What is $-11 + 4$?",
     "opts": [
      {
       "t": "$-15$",
       "fb": "The signs differ, so the sizes subtract.",
       "ok": false,
       "y": "Added the sizes as if both were negative."
      },
      {
       "t": "$-7$",
       "fb": "The negative part is larger by $7$.",
       "ok": true
      },
      {
       "t": "$7$",
       "fb": "The larger size is negative.",
       "ok": false,
       "y": "Subtracted correctly and dropped the sign of the larger number."
      },
      {
       "t": "$15$",
       "fb": "The answer must lie between $-11$ and $0$.",
       "ok": false,
       "y": "Added the sizes and lost the sign."
      }
     ],
     "sol": [
      {
       "p": "The signs differ, so find how much larger one size is and give it that number's sign."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | seg 0.923,-0.15 0.923,0.15 | name 0.923,-0.65 −11 | seg 1.846,-0.15 1.846,0.15 | seg 2.769,-0.15 2.769,0.15 | seg 3.692,-0.15 3.692,0.15 | seg 4.615,-0.15 4.615,0.15 | name 4.615,-0.65 −7 | seg 5.538,-0.15 5.538,0.15 | seg 6.462,-0.15 6.462,0.15 | seg 7.385,-0.15 7.385,0.15 | seg 8.308,-0.15 8.308,0.15 | seg 9.231,-0.15 9.231,0.15 | seg 10.154,-0.15 10.154,0.15 | seg 11.077,-0.15 11.077,0.15 | name 11.077,-0.65 0 | seg 12,-0.15 12,0.15 | arr 11.077,0.75 0.923,0.75 | name 6,1.25 −11 | arr 0.923,1.9 4.615,1.9 | name 2.769,2.4 +4 | dash 0.923,0.75 0.923,1.9]]",
       "c": "Go left $11$, then come back $4$."
      },
      {
       "w": "$11 - 4 = 7$",
       "r": "Subtract the smaller size from the larger.",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "sizes $11$ and $4$"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "w": "$-11 + 4 = -7$",
       "r": "Give the result the sign of $-11$."
      },
      {
       "k": "Starting at $-11$ and moving $4$ right stops at $-7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g1-p2-m3",
     "type": "mcq",
     "kind": "Zero pairs",
     "stem": "Which number makes this true: $-6 + \\square = 0$?",
     "opts": [
      {
       "t": "$-6$",
       "fb": "That gives $-12$.",
       "ok": false,
       "y": "Repeated the number instead of taking its opposite."
      },
      {
       "t": "$0$",
       "fb": "That leaves $-6$.",
       "ok": false,
       "y": "Chose the number that changes nothing."
      },
      {
       "t": "$6$",
       "fb": "A number and its opposite add to zero.",
       "ok": true
      },
      {
       "t": "$\\dfrac16$",
       "fb": "The sum would be about $-5.8$.",
       "ok": false,
       "y": "Used the reciprocal, which belongs to multiplying."
      }
     ],
     "sol": [
      {
       "p": "A total of zero means the second number cancels the first one exactly."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −7 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 −6 | seg 3,-0.15 3,0.15 | name 3,-0.65 −5 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 −4 | seg 6,-0.15 6,0.15 | name 6,-0.65 −3 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 −2 | seg 9,-0.15 9,0.15 | name 9,-0.65 −1 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 0 | seg 12,-0.15 12,0.15 | name 12,-0.65 1 | arr 10.5,0.75 1.5,0.75 | name 6,1.25 −6 | arr 1.5,1.9 10.5,1.9 | name 6,2.4 ? | dash 1.5,0.75 1.5,1.9]]",
       "c": "The second arrow must bring you back to zero."
      },
      {
       "w": "$-6 + 6 = 0$",
       "r": "Add the opposite of $-6$.",
       "rules": [
        [
         "Opposites",
         "$a + (-a) = 0$",
         "$a = -6$"
        ]
       ],
       "y": "Moving $a$ steps one way and then $a$ steps back ends where you began."
      },
      {
       "k": "Six red counters and six yellow counters make six zero pairs."
      }
     ],
     "marks": 1
    },
    {
     "id": "g1-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Three sums",
     "stem": "Find each sum.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$-8 + (-6)$",
       "sol": [
        {
         "p": "The two signs match."
        },
        {
         "w": "$-14$",
         "r": "Add the sizes and keep the negative sign.",
         "m": "A1",
         "rules": [
          [
           "Adding with the same sign",
           "add the two sizes and keep the sign",
           "sizes $8$ and $6$"
          ]
         ],
         "y": "Two moves in the same direction on a number line add up."
        },
        {
         "k": "Fourteen steps to the left of $0$."
        }
       ],
       "ans": "$-14$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$15 + (-6)$",
       "sol": [
        {
         "p": "The signs differ and the positive number is larger."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −1 | seg 0.706,-0.15 0.706,0.15 | name 0.706,-0.65 0 | seg 1.412,-0.15 1.412,0.15 | name 1.412,-0.65 1 | seg 2.118,-0.15 2.118,0.15 | name 2.118,-0.65 2 | seg 2.824,-0.15 2.824,0.15 | name 2.824,-0.65 3 | seg 3.529,-0.15 3.529,0.15 | name 3.529,-0.65 4 | seg 4.235,-0.15 4.235,0.15 | name 4.235,-0.65 5 | seg 4.941,-0.15 4.941,0.15 | name 4.941,-0.65 6 | seg 5.647,-0.15 5.647,0.15 | name 5.647,-0.65 7 | seg 6.353,-0.15 6.353,0.15 | name 6.353,-0.65 8 | seg 7.059,-0.15 7.059,0.15 | name 7.059,-0.65 9 | seg 7.765,-0.15 7.765,0.15 | name 7.765,-0.65 10 | seg 8.471,-0.15 8.471,0.15 | name 8.471,-0.65 11 | seg 9.176,-0.15 9.176,0.15 | name 9.176,-0.65 12 | seg 9.882,-0.15 9.882,0.15 | name 9.882,-0.65 13 | seg 10.588,-0.15 10.588,0.15 | name 10.588,-0.65 14 | seg 11.294,-0.15 11.294,0.15 | name 11.294,-0.65 15 | seg 12,-0.15 12,0.15 | name 12,-0.65 16 | arr 0.706,0.75 11.294,0.75 | name 6,1.25 15 | arr 11.294,1.9 7.059,1.9 | name 9.176,2.4 −6 | dash 11.294,0.75 11.294,1.9]]",
         "c": "Go right $15$, then left $6$."
        },
        {
         "w": "$9$",
         "r": "Take $6$ from $15$ and keep the positive sign.",
         "m": "A1",
         "rules": [
          [
           "Adding with different signs",
           "subtract the smaller size from the larger, and keep the sign of the larger",
           "sizes $15$ and $6$"
          ]
         ],
         "y": "The two moves go opposite ways, so part of the longer one is undone."
        },
        {
         "k": "Adding $6$ back to $9$ gives $15$."
        }
       ],
       "ans": "$9$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$-8 + 13 + (-7)$",
       "sol": [
        {
         "p": "Three numbers can be added in any order, so group the two negatives together."
        },
        {
         "w": "$-8 + (-7) = -15$",
         "r": "Add the two negative numbers first.",
         "m": "M1",
         "rules": [
          [
           "Adding with the same sign",
           "add the two sizes and keep the sign",
           "sizes $8$ and $7$"
          ]
         ],
         "y": "Two moves in the same direction on a number line add up."
        },
        {
         "w": "$-15 + 13 = -2$",
         "r": "Add the positive number.",
         "m": "A1",
         "rules": [
          [
           "Adding with different signs",
           "subtract the smaller size from the larger, and keep the sign of the larger",
           "sizes $15$ and $13$"
          ]
         ],
         "y": "The two moves go opposite ways, so part of the longer one is undone."
        },
        {
         "k": "Left to right also works: $-8 + 13 = 5$, then $5 - 7 = -2$."
        }
       ],
       "ans": "$-2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g1-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A hiker's climb",
     "stem": "A hiker starts at an elevation of $-65$ meters. She climbs $40$ meters, then climbs another $52$ meters.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find her elevation after the first climb.",
       "sol": [
        {
         "p": "A climb is a positive change, added to where she starts."
        },
        {
         "f": "[[geo auto 190 190 | seg 0,-6.4 0,0.4 | dash -1.5,0 1.5,0 | tag -1.5,0 w sea level | dot 0,-6 | tag 0,-6 e start −65 m | dot 0,-2.308 | tag 0,-2.308 e ? | arr -0.7,-6 -0.7,-2.308 | tag -0.7,-4.154 w +40]]",
         "c": "The climb of $40$ m does not reach sea level."
        },
        {
         "w": "$-65 + 40$",
         "r": "Add the climb to the starting elevation.",
         "m": "M1"
        },
        {
         "w": "$-25$ m",
         "r": "Take $40$ from $65$ and keep the negative sign.",
         "m": "A1",
         "rules": [
          [
           "Adding with different signs",
           "subtract the smaller size from the larger, and keep the sign of the larger",
           "sizes $65$ and $40$"
          ]
         ],
         "y": "The two moves go opposite ways, so part of the longer one is undone."
        },
        {
         "k": "She is still $25$ m below sea level, which is less deep than before."
        }
       ],
       "ans": "$-25$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find her final elevation and say whether she is above or below sea level.",
       "sol": [
        {
         "p": "The second climb starts from the answer to part (a)."
        },
        {
         "f": "[[geo auto 190 190 | seg 0,-5.956 0,6.4 | dash -1.5,0 1.5,0 | tag -1.5,0 w sea level | dot 0,-5.556 | tag 0,-5.556 e −25 m | dot 0,6 | tag 0,6 e ? | arr -0.7,-5.556 -0.7,6 | tag -0.7,3 w +52]]",
         "c": "The second climb goes past sea level."
        },
        {
         "w": "$-25 + 52 = 27$",
         "r": "Add the second climb.",
         "m": "M1",
         "rules": [
          [
           "Adding with different signs",
           "subtract the smaller size from the larger, and keep the sign of the larger",
           "sizes $52$ and $25$"
          ]
         ],
         "y": "The two moves go opposite ways, so part of the longer one is undone."
        },
        {
         "w": "$27$ m, above sea level",
         "r": "Read the sign of the result.",
         "m": "A1"
        },
        {
         "k": "Both climbs together are $92$ m, and $-65 + 92 = 27$."
        }
       ],
       "ans": "$27$ m, above sea level"
      }
     ],
     "marks": 4
    },
    {
     "id": "g1-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A magic sum",
     "stem": "In this square every row, column and diagonal has the same sum.\n\n| $1$ ¦ $a$ ¦ $-1$\n| $-2$ ¦ $b$ ¦ $2$\n| $c$ ¦ $d$ ¦ $-1$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the magic sum, and then $a$.",
       "sol": [
        {
         "p": "One line of the square is already complete enough to fix the sum: look for three known numbers."
        },
        {
         "w": "$-1 + 2 + (-1) = 0$",
         "r": "Add the third column, which is complete.",
         "m": "M1"
        },
        {
         "w": "$1 + a + (-1) = 0$, so $a = 0$",
         "r": "Make the top row add to the magic sum.",
         "m": "A1",
         "rules": [
          [
           "Opposites",
           "$a + (-a) = 0$",
           "$1$ and $-1$"
          ]
         ],
         "y": "Moving $a$ steps one way and then $a$ steps back ends where you began."
        },
        {
         "k": "The top row is then $1 + 0 - 1 = 0$."
        }
       ],
       "ans": "Sum $0$, $a = 0$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $b$, $c$ and $d$.",
       "sol": [
        {
         "p": "Use one line at a time, always choosing a line with only one unknown."
        },
        {
         "w": "$-2 + b + 2 = 0$, so $b = 0$",
         "r": "Use the middle row.",
         "m": "M1"
        },
        {
         "w": "$1 + (-2) + c = 0$, so $c = 1$",
         "r": "Use the first column.",
         "m": "A1"
        },
        {
         "w": "$1 + d + (-1) = 0$, so $d = 0$",
         "r": "Use the bottom row.",
         "m": "A1",
         "rules": [
          [
           "Opposites",
           "$a + (-a) = 0$",
           "pairs in each line"
          ]
         ],
         "y": "Moving $a$ steps one way and then $a$ steps back ends where you began."
        },
        {
         "k": "The diagonal $-1 + b + c = -1 + 0 + 1 = 0$ as well."
        }
       ],
       "ans": "$b = 0$, $c = 1$, $d = 0$"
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
   "title": "Subtracting integers",
   "skills": "Subtracting integers",
   "topic": "Integers",
   "uses": [
    2
   ],
   "goal": "Turn a subtraction into adding the opposite.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g1-p3-m1",
     "type": "mcq",
     "kind": "Rewrite",
     "stem": "Which is equal to $4 - 9$?",
     "opts": [
      {
       "t": "$4 + (-9)$",
       "fb": "Subtracting $9$ is adding $-9$.",
       "ok": true
      },
      {
       "t": "$-4 + 9$",
       "fb": "That moves the sign to the wrong number.",
       "ok": false,
       "y": "Changed the sign of the first number."
      },
      {
       "t": "$9 - 4$",
       "fb": "The order of a subtraction matters.",
       "ok": false,
       "y": "Swapped the two numbers."
      },
      {
       "t": "$4 + 9$",
       "fb": "The sign of $9$ has to change.",
       "ok": false,
       "y": "Changed the operation and kept the number."
      }
     ],
     "sol": [
      {
       "p": "Rewrite the subtraction by changing two things: the operation and the sign of the second number."
      },
      {
       "w": "$4 - 9 = 4 + (-9)$",
       "r": "Add the opposite of $9$.",
       "rules": [
        [
         "Subtracting a number",
         "$a - b = a + (-b)$",
         "$a = 4$, $b = 9$"
        ]
       ],
       "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
      },
      {
       "k": "Both sides are $-5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g1-p3-m2",
     "type": "mcq",
     "kind": "Two negatives",
     "stem": "What is $-5 - (-12)$?",
     "opts": [
      {
       "t": "$-17$",
       "fb": "Subtracting a negative adds.",
       "ok": false,
       "y": "Added $-12$ instead of its opposite."
      },
      {
       "t": "$-7$",
       "fb": "The larger size is now positive.",
       "ok": false,
       "y": "Gave the result the sign of the first number."
      },
      {
       "t": "$7$",
       "fb": "$-5 + 12 = 7$.",
       "ok": true
      },
      {
       "t": "$17$",
       "fb": "The first number is still negative.",
       "ok": false,
       "y": "Changed the signs of both numbers."
      }
     ],
     "sol": [
      {
       "p": "Taking away a negative number is the same as adding a positive one."
      },
      {
       "w": "$-5 - (-12) = -5 + 12$",
       "r": "Add the opposite of $-12$.",
       "rules": [
        [
         "Subtracting a number",
         "$a - b = a + (-b)$",
         "$a = -5$, $b = -12$"
        ]
       ],
       "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −6 | seg 0.857,-0.15 0.857,0.15 | name 0.857,-0.65 −5 | seg 1.714,-0.15 1.714,0.15 | name 1.714,-0.65 −4 | seg 2.571,-0.15 2.571,0.15 | name 2.571,-0.65 −3 | seg 3.429,-0.15 3.429,0.15 | name 3.429,-0.65 −2 | seg 4.286,-0.15 4.286,0.15 | name 4.286,-0.65 −1 | seg 5.143,-0.15 5.143,0.15 | name 5.143,-0.65 0 | seg 6,-0.15 6,0.15 | name 6,-0.65 1 | seg 6.857,-0.15 6.857,0.15 | name 6.857,-0.65 2 | seg 7.714,-0.15 7.714,0.15 | name 7.714,-0.65 3 | seg 8.571,-0.15 8.571,0.15 | name 8.571,-0.65 4 | seg 9.429,-0.15 9.429,0.15 | name 9.429,-0.65 5 | seg 10.286,-0.15 10.286,0.15 | name 10.286,-0.65 6 | seg 11.143,-0.15 11.143,0.15 | name 11.143,-0.65 7 | seg 12,-0.15 12,0.15 | name 12,-0.65 8 | arr 5.143,0.75 0.857,0.75 | name 3,1.25 −5 | arr 0.857,1.9 11.143,1.9 | name 6,2.4 +12 | dash 0.857,0.75 0.857,1.9]]",
       "c": "Subtracting $-12$ is the same as moving $12$ to the right."
      },
      {
       "w": "$7$",
       "r": "Subtract the sizes and keep the sign of $12$.",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "sizes $12$ and $5$"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "k": "Check by adding back: $7 + (-12) = -5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g1-p3-m3",
     "type": "mcq",
     "kind": "Meaning",
     "stem": "The temperature is $-3^\\circ$C at night and $8^\\circ$C at noon. Which expression gives the rise?",
     "opts": [
      {
       "t": "$-3 - 8$",
       "fb": "That gives a negative change.",
       "ok": false,
       "y": "Subtracted in the wrong order."
      },
      {
       "t": "$8 - 3$",
       "fb": "The night value is below zero.",
       "ok": false,
       "y": "Dropped the negative sign of the night temperature."
      },
      {
       "t": "$-3 + 8$",
       "fb": "That adds the two temperatures.",
       "ok": false,
       "y": "Found a sum instead of a difference."
      },
      {
       "t": "$8 - (-3)$",
       "fb": "Later value minus earlier value.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A rise is a change: where it ends, minus where it started."
      },
      {
       "f": "[[geo auto 170 170 | seg 0,-1.7 0,3.6 | dash -0.8,0 0.8,0 | tag -0.8,0 w 0 | dot 0,-1.2 | tag 0,-1.2 e night −3 °C | dot 0,3.2 | tag 0,3.2 e noon 8 °C | arr -0.4,-1.2 -0.4,3.1 | tag -0.4,1.6 w rise]]",
       "c": "The rise is the distance from $-3$ up to $8$."
      },
      {
       "w": "Rise $= 8 - (-3)$",
       "r": "Subtract the old temperature from the new one.",
       "rules": [
        [
         "Change",
         "$\\text{change} = \\text{new} - \\text{old}$",
         "new $8$, old $-3$"
        ]
       ],
       "y": "The change is what must be added to the old value to reach the new one."
      },
      {
       "k": "It is $3$ degrees up to zero and $8$ more to noon, $11$ in all."
      }
     ],
     "marks": 1
    },
    {
     "id": "g1-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Three differences",
     "stem": "Find each difference.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$6 - 14$",
       "sol": [
        {
         "p": "More is taken away than there is."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −9 | seg 0.75,-0.15 0.75,0.15 | name 0.75,-0.65 −8 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 −7 | seg 2.25,-0.15 2.25,0.15 | name 2.25,-0.65 −6 | seg 3,-0.15 3,0.15 | name 3,-0.65 −5 | seg 3.75,-0.15 3.75,0.15 | name 3.75,-0.65 −4 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 −3 | seg 5.25,-0.15 5.25,0.15 | name 5.25,-0.65 −2 | seg 6,-0.15 6,0.15 | name 6,-0.65 −1 | seg 6.75,-0.15 6.75,0.15 | name 6.75,-0.65 0 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 1 | seg 8.25,-0.15 8.25,0.15 | name 8.25,-0.65 2 | seg 9,-0.15 9,0.15 | name 9,-0.65 3 | seg 9.75,-0.15 9.75,0.15 | name 9.75,-0.65 4 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 5 | seg 11.25,-0.15 11.25,0.15 | name 11.25,-0.65 6 | seg 12,-0.15 12,0.15 | name 12,-0.65 7 | arr 6.75,0.75 11.25,0.75 | name 9,1.25 6 | arr 11.25,1.9 0.75,1.9 | name 6,2.4 −14 | dash 11.25,0.75 11.25,1.9]]",
         "c": "Subtracting $14$ goes $14$ to the left and past zero."
        },
        {
         "w": "$6 + (-14) = -8$",
         "r": "Add the opposite of $14$.",
         "m": "A1",
         "rules": [
          [
           "Subtracting a number",
           "$a - b = a + (-b)$",
           "$a = 6$, $b = 14$"
          ]
         ],
         "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
        },
        {
         "k": "Put the $14$ back: $-8$ rises by $14$ to reach $6$."
        }
       ],
       "ans": "$-8$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$-10 - 7$",
       "sol": [
        {
         "p": "Both moves go to the left."
        },
        {
         "w": "$-10 + (-7) = -17$",
         "r": "Add the opposite of $7$.",
         "m": "A1",
         "rules": [
          [
           "Subtracting a number",
           "$a - b = a + (-b)$",
           "$a = -10$, $b = 7$"
          ]
         ],
         "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
        },
        {
         "k": "Going $7$ to the right from $-17$ returns to $-10$."
        }
       ],
       "ans": "$-17$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$-4 - (-4) - 9$",
       "sol": [
        {
         "p": "Work from left to right, and notice that the first pair cancels."
        },
        {
         "w": "$-4 + 4 - 9$",
         "r": "Rewrite the first subtraction as an addition.",
         "m": "M1",
         "rules": [
          [
           "Subtracting a number",
           "$a - b = a + (-b)$",
           "$a = -4$, $b = -4$"
          ]
         ],
         "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
        },
        {
         "w": "$-9$",
         "r": "Use the zero pair, then take away $9$.",
         "m": "A1",
         "rules": [
          [
           "Opposites",
           "$a + (-a) = 0$",
           "$a = -4$"
          ]
         ],
         "y": "Moving $a$ steps one way and then $a$ steps back ends where you began."
        },
        {
         "k": "A number minus itself is $0$, leaving $0 - 9$."
        }
       ],
       "ans": "$-9$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g1-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Along the coast",
     "stem": "The table shows the height of four places compared with sea level.\n\n| Place ¦ Lighthouse ¦ Beach ¦ Sea cave ¦ Reef\n| Height (m) ¦ $31$ ¦ $3$ ¦ $-8$ ¦ $-17$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How far apart in height are the highest and lowest places?",
       "sol": [
        {
         "p": "The gap in height is the highest value minus the lowest."
        },
        {
         "f": "[[geo auto 190 190 | seg 0,-3.69 0,6.4 | dash -1.5,0 1.5,0 | tag -1.5,0 w sea level | dot 0,6 | tag 0,6 e lighthouse 31 m | dot 0,0.581 | tag 0,0.581 e beach 3 m | dot 0,-1.548 | tag 0,-1.548 e sea cave −8 m | dot 0,-3.29 | tag 0,-3.29 e reef −17 m | arr -0.7,-3.29 -0.7,6 | tag -0.7,1.355 w ?]]",
         "c": "The gap is made of the part below sea level and the part above it."
        },
        {
         "w": "$31 - (-17)$",
         "r": "Subtract the lowest height from the highest.",
         "m": "M1"
        },
        {
         "w": "$48$ m",
         "r": "Add the opposite of $-17$.",
         "m": "A1",
         "rules": [
          [
           "Subtracting a number",
           "$a - b = a + (-b)$",
           "$a = 31$, $b = -17$"
          ]
         ],
         "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
        },
        {
         "k": "From the reef up to sea level is $17$ m and on up to the lighthouse is $31$ m."
        }
       ],
       "ans": "$48$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the change in height going from the lighthouse to the sea cave.",
       "sol": [
        {
         "p": "A change is the finishing value minus the starting value, so its sign shows the direction."
        },
        {
         "f": "[[geo auto 190 190 | seg 0,-1.948 0,6.4 | dash -1.5,0 1.5,0 | tag -1.5,0 w sea level | dot 0,6 | tag 0,6 e lighthouse 31 m | dot 0,-1.548 | tag 0,-1.548 e sea cave −8 m | arr -0.7,6 -0.7,-1.548 | tag -0.7,2.226 w ?]]",
         "c": "The arrow points down, so the change is negative."
        },
        {
         "w": "$-8 - 31$",
         "r": "Take the starting height from the finishing height.",
         "m": "M1",
         "rules": [
          [
           "Change",
           "$\\text{change} = \\text{new} - \\text{old}$",
           "new $-8$, old $31$"
          ]
         ],
         "y": "The change is what must be added to the old value to reach the new one."
        },
        {
         "w": "$-39$ m",
         "r": "Add the two negative amounts.",
         "m": "A1"
        },
        {
         "k": "A negative answer fits, because the sea cave is lower than the lighthouse."
        }
       ],
       "ans": "$-39$ m"
      }
     ],
     "marks": 4
    },
    {
     "id": "g1-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A diver and a bird",
     "stem": "A bird is $18$ m above sea level. A diver is $25$ m below the bird.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the elevation of the diver.",
       "sol": [
        {
         "p": "Going down from the bird is a subtraction from its elevation."
        },
        {
         "f": "[[geo auto 260 230 | dash -3,0 5,0 | name -4.6,-0.2 sea level | dot 0,3.6 | dot 0,-1.4 | name -1.6,-1.6 diver ? | name -1.6,3.4 bird 18 | arr 0,3.6 0,-1.4 | name 1.2,0.9000000000000001 25 m]]",
         "c": "Measure from the bird, not from the sea. $25$ m down passes sea level."
        },
        {
         "w": "$18 - 25$",
         "r": "Take the distance down from the bird's elevation.",
         "m": "M1"
        },
        {
         "w": "$-7$ m",
         "r": "Add the opposite of $25$.",
         "m": "A1",
         "rules": [
          [
           "Subtracting a number",
           "$a - b = a + (-b)$",
           "$a = 18$, $b = 25$"
          ]
         ],
         "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
        },
        {
         "k": "From $-7$ m up to $18$ m is $25$ m."
        }
       ],
       "ans": "$-7$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The diver goes down a further $15$ m, and the bird drops $11$ m. Find the new vertical distance between them.",
       "sol": [
        {
         "p": "Move each one separately, then take the lower elevation from the higher one."
        },
        {
         "f": "[[geo auto 260 230 | dash -3,0 5,0 | name -4.6,-0.2 sea level | dot 0,3.6 | name -1.6,3.4 bird 18 | dot 0,-1.4 | name -1.6,-1.5999999999999999 diver −7 | arr 0,3.6 0,1.4 | name 1.2,2.3 11 m | arr 0,-1.4 0,-4.4 | name 1.2,-3.1000000000000005 15 m]]",
         "c": "Both of them move down, each by its own amount."
        },
        {
         "w": "$-7 - 15 = -22$ and $18 - 11 = 7$",
         "r": "Find both new elevations.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 260 230 | dash -3,0 5,0 | name -4.6,-0.2 sea level | dot 0,1.4 | name -1.6,1.2 bird 7 | dot 0,-4.4 | name -1.6,-4.6000000000000005 diver −22 | arr 1.2,0.0 1.2,1.4 | name 2.4,0.49999999999999994 7 | arr 1.2,0.0 1.2,-4.4 | name 2.4,-2.4000000000000004 22]]",
         "c": "They are on opposite sides of sea level, so the two distances add."
        },
        {
         "w": "$7 - (-22)$",
         "r": "Subtract the diver's elevation from the bird's.",
         "m": "M1",
         "rules": [
          [
           "Subtracting a number",
           "$a - b = a + (-b)$",
           "$a = 7$, $b = -22$"
          ]
         ],
         "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
        },
        {
         "w": "$29$ m",
         "r": "Add $22$ to $7$.",
         "m": "A1"
        },
        {
         "k": "The gap started at $25$ m, grew by $15$ m and shrank by $11$ m: $29$ m."
        }
       ],
       "ans": "$29$ m"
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
   "title": "Multiplying and dividing integers",
   "skills": "Multiplying integers; dividing integers",
   "topic": "Integers",
   "uses": [
    3
   ],
   "goal": "Find the sign first, then multiply or divide the sizes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g1-p4-m1",
     "type": "mcq",
     "kind": "Sign",
     "stem": "What is $(-6)(-7)$?",
     "opts": [
      {
       "t": "$42$",
       "fb": "Two negative factors give a positive product.",
       "ok": true
      },
      {
       "t": "$-13$",
       "fb": "The brackets side by side mean multiply.",
       "ok": false,
       "y": "Added the two numbers."
      },
      {
       "t": "$13$",
       "fb": "This is a product.",
       "ok": false,
       "y": "Added the sizes and made the result positive."
      },
      {
       "t": "$-42$",
       "fb": "The signs match.",
       "ok": false,
       "y": "Kept a negative sign although both factors are negative."
      }
     ],
     "sol": [
      {
       "p": "Settle the sign first: the two factors have the same sign."
      },
      {
       "w": "$(-6)(-7) = 42$",
       "r": "Multiply $6$ by $7$ and make the product positive.",
       "rules": [
        [
         "Signs in a product",
         "same signs give a positive product, different signs a negative one",
         "both factors negative"
        ]
       ],
       "y": "$3 \\times (-4)$ is three moves of $-4$, and turning the sign of a factor turns the product."
      },
      {
       "k": "$(-6)(7) = -42$, so changing one sign back turns the answer."
      }
     ],
     "marks": 1
    },
    {
     "id": "g1-p4-m2",
     "type": "mcq",
     "kind": "Zero",
     "stem": "Which division has no answer?",
     "opts": [
      {
       "t": "$8 \\div 0$",
       "fb": "No number times $0$ gives $8$.",
       "ok": true
      },
      {
       "t": "$-8 \\div (-1)$",
       "fb": "This equals $8$.",
       "ok": false,
       "y": "Thought two negatives cannot be divided."
      },
      {
       "t": "$-8 \\div 8$",
       "fb": "This equals $-1$.",
       "ok": false,
       "y": "Thought a negative number cannot be divided."
      },
      {
       "t": "$0 \\div 8$",
       "fb": "This equals $0$.",
       "ok": false,
       "y": "Thought a zero anywhere makes a division impossible."
      }
     ],
     "sol": [
      {
       "p": "A division asks for the number that multiplies back. Test each one that way."
      },
      {
       "w": "$0 \\times \\square = 8$ is impossible",
       "r": "Ask what would multiply by $0$ to give $8$."
      },
      {
       "k": "$0 \\div 8 = 0$ works, because $8 \\times 0 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g1-p4-m3",
     "type": "mcq",
     "kind": "Powers",
     "stem": "What is $(-2)^3$?",
     "opts": [
      {
       "t": "$-6$",
       "fb": "A power is repeated multiplying.",
       "ok": false,
       "y": "Multiplied the base by the exponent."
      },
      {
       "t": "$6$",
       "fb": "A power is repeated multiplying.",
       "ok": false,
       "y": "Multiplied the sizes of base and exponent."
      },
      {
       "t": "$8$",
       "fb": "There are three negative factors.",
       "ok": false,
       "y": "Treated an odd number of negatives as positive."
      },
      {
       "t": "$-8$",
       "fb": "$(-2)(-2)(-2) = 4 \\times (-2)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Write the power as repeated multiplication and count the negative factors."
      },
      {
       "w": "$(-2)(-2)(-2) = -8$",
       "r": "Multiply two factors at a time.",
       "rules": [
        [
         "Sign of a product",
         "a product is negative when it has an odd number of negative factors",
         "three negative factors"
        ]
       ],
       "y": "Each pair of negative factors makes a positive."
      },
      {
       "k": "The square $(-2)^2 = 4$ is positive, and one more factor of $-2$ flips it."
      }
     ],
     "marks": 1
    },
    {
     "id": "g1-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Products and quotients",
     "stem": "Find each value.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$-9 \\times 8$",
       "sol": [
        {
         "p": "The factors have different signs."
        },
        {
         "w": "$-72$",
         "r": "Multiply $9$ by $8$ and make the product negative.",
         "m": "A1",
         "rules": [
          [
           "Signs in a product",
           "same signs give a positive product, different signs a negative one",
           "one factor negative"
          ]
         ],
         "y": "$3 \\times (-4)$ is three moves of $-4$, and turning the sign of a factor turns the product."
        },
        {
         "k": "It is eight debts of $9$."
        }
       ],
       "ans": "$-72$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$-56 \\div (-7)$",
       "sol": [
        {
         "p": "The two numbers have the same sign."
        },
        {
         "w": "$8$",
         "r": "Divide $56$ by $7$ and make the quotient positive.",
         "m": "A1",
         "rules": [
          [
           "Signs in a quotient",
           "same signs give a positive quotient, different signs a negative one",
           "both numbers negative"
          ]
         ],
         "y": "Division undoes multiplication, so the signs follow the same pattern."
        },
        {
         "k": "Multiplying back, $8 \\times (-7) = -56$."
        }
       ],
       "ans": "$8$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$(-3)(4)(-5)$",
       "sol": [
        {
         "p": "Multiply two factors at a time and fix the sign at each step."
        },
        {
         "w": "$(-3)(4) = -12$",
         "r": "Multiply the first two factors.",
         "m": "M1",
         "rules": [
          [
           "Signs in a product",
           "same signs give a positive product, different signs a negative one",
           "signs differ"
          ]
         ],
         "y": "$3 \\times (-4)$ is three moves of $-4$, and turning the sign of a factor turns the product."
        },
        {
         "w": "$(-12)(-5) = 60$",
         "r": "Multiply by the third factor.",
         "m": "A1",
         "rules": [
          [
           "Signs in a product",
           "same signs give a positive product, different signs a negative one",
           "signs match"
          ]
         ],
         "y": "$3 \\times (-4)$ is three moves of $-4$, and turning the sign of a factor turns the product."
        },
        {
         "k": "Two negative factors in all, so the result should be positive."
        }
       ],
       "ans": "$60$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g1-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A falling balloon",
     "stem": "A weather balloon changes height by $-840$ m in $6$ minutes, at a steady rate.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the change in height each minute.",
       "sol": [
        {
         "p": "A steady change is shared equally among the minutes."
        },
        {
         "w": "$\\dfrac{-840}{6}$",
         "r": "Divide the total change by the number of minutes.",
         "m": "M1"
        },
        {
         "w": "$-140$ m each minute",
         "r": "Give the quotient a negative sign.",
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
         "k": "Six drops of $140$ m make $840$ m."
        }
       ],
       "ans": "$-140$ m per minute"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The balloon starts at $2000$ m. Find its height after $11$ minutes.",
       "sol": [
        {
         "p": "Multiply the rate by the time to get the total change, then add it to the start."
        },
        {
         "f": "[[plot -0.5 12.5 -200 2300 | step 2 500 | fn 2000-140*x ; 0 11 | pt 0,2000 ne (0, 2000) | pt 11,460 n (11, ?) | xl time (min) | yl height (m)]]",
         "c": "The height falls by the same amount each minute."
        },
        {
         "w": "$2000 + 11 \\times (-140)$",
         "r": "Add eleven minutes of change to the starting height.",
         "m": "M1",
         "rules": [
          [
           "Signs in a product",
           "same signs give a positive product, different signs a negative one",
           "one factor negative"
          ]
         ],
         "y": "$3 \\times (-4)$ is three moves of $-4$, and turning the sign of a factor turns the product."
        },
        {
         "w": "$2000 + (-1540) = 460$ m",
         "r": "Work out the product, then the sum.",
         "m": "A1"
        },
        {
         "k": "From $460$ m, adding $1540$ m goes back to the start."
        }
       ],
       "ans": "$460$ m"
      }
     ],
     "marks": 4
    },
    {
     "id": "g1-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Order of operations",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Evaluate $\\dfrac{(-4)^2 - 3(-8)}{-10}$.",
       "sol": [
        {
         "p": "The fraction bar groups the whole top, so finish the top before dividing."
        },
        {
         "w": "$(-4)^2 = 16$ and $3(-8) = -24$",
         "r": "Work out the power and the product first.",
         "m": "M1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           "power and product before the subtraction"
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "w": "$16 - (-24) = 40$",
         "r": "Subtract on the top.",
         "m": "M1",
         "rules": [
          [
           "Subtracting a number",
           "$a - b = a + (-b)$",
           "$a = 16$, $b = -24$"
          ]
         ],
         "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
        },
        {
         "w": "$\\dfrac{40}{-10} = -4$",
         "r": "Divide by the bottom.",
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
         "k": "Multiplying back, $-4 \\times (-10) = 40$."
        }
       ],
       "ans": "$-4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Two integers have a product of $-24$ and a sum of $2$. Find them.",
       "sol": [
        {
         "p": "A negative product means the signs differ, so list factor pairs of $24$ and give one a minus sign."
        },
        {
         "w": "$(-4)(6) = -24$",
         "r": "Try the factor pairs of $24$ with one sign negative.",
         "m": "M1"
        },
        {
         "w": "$-4 + 6 = 2$, so the integers are $-4$ and $6$",
         "r": "Test the sum.",
         "m": "A1",
         "rules": [
          [
           "Signs in a product",
           "same signs give a positive product, different signs a negative one",
           "one factor negative"
          ]
         ],
         "y": "$3 \\times (-4)$ is three moves of $-4$, and turning the sign of a factor turns the product."
        },
        {
         "k": "The other choice, $4$ and $-6$, has a sum of $-2$."
        }
       ],
       "ans": "$-4$ and $6$"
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
   "id": "g1-a-s-m1",
   "type": "mcq",
   "kind": "Absolute value",
   "stem": "Which number has an absolute value of $15$ and is less than $0$?",
   "opts": [
    {
     "t": "$-\\dfrac{1}{15}$",
     "fb": "Its absolute value is $\\dfrac{1}{15}$.",
     "ok": false,
     "y": "Read absolute value as reciprocal."
    },
    {
     "t": "$-15$",
     "fb": "It is $15$ units left of $0$.",
     "ok": true
    },
    {
     "t": "$0$",
     "fb": "Its absolute value is $0$.",
     "ok": false,
     "y": "Picked the boundary and not a negative number."
    },
    {
     "t": "$15$",
     "fb": "That number is greater than $0$.",
     "ok": false,
     "y": "Met the distance condition only."
    }
   ],
   "sol": [
    {
     "p": "Two conditions: a distance of $15$ from zero, and a position on the negative side."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | seg 1,-0.15 1,0.15 | name 1,-0.65 −15 | seg 2,-0.15 2,0.15 | seg 3,-0.15 3,0.15 | seg 4,-0.15 4,0.15 | seg 5,-0.15 5,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 0 | seg 7,-0.15 7,0.15 | seg 8,-0.15 8,0.15 | seg 9,-0.15 9,0.15 | seg 10,-0.15 10,0.15 | seg 11,-0.15 11,0.15 | name 11,-0.65 15 | seg 12,-0.15 12,0.15 | arr 6,0.75 1,0.75 | name 3.5,1.25 15 | dot 1,0]]",
     "c": "Two numbers are $15$ from zero. The one less than $0$ is on the left."
    },
    {
     "w": "$|-15| = 15$ and $-15 < 0$",
     "r": "Test the negative number at that distance.",
     "rules": [
      [
       "Absolute value",
       "$|a|$ is the distance of $a$ from $0$ on a number line",
       "$a = -15$"
      ]
     ],
     "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
    },
    {
     "k": "No other number meets both conditions, since only $15$ and $-15$ are $15$ from zero."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g1-a-s-m2",
   "type": "mcq",
   "kind": "Sum",
   "stem": "What is $-16 + 9$?",
   "opts": [
    {
     "t": "$-25$",
     "fb": "The signs differ.",
     "ok": false,
     "y": "Added the sizes."
    },
    {
     "t": "$25$",
     "fb": "The sum must be below $9$.",
     "ok": false,
     "y": "Added the sizes and made them positive."
    },
    {
     "t": "$7$",
     "fb": "The larger size is negative.",
     "ok": false,
     "y": "Lost the sign of the larger number."
    },
    {
     "t": "$-7$",
     "fb": "The negative size is larger by $7$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "One number is negative and one positive, and the negative one is larger in size."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | seg 0.667,-0.15 0.667,0.15 | name 0.667,-0.65 −16 | seg 1.333,-0.15 1.333,0.15 | seg 2,-0.15 2,0.15 | seg 2.667,-0.15 2.667,0.15 | seg 3.333,-0.15 3.333,0.15 | seg 4,-0.15 4,0.15 | seg 4.667,-0.15 4.667,0.15 | seg 5.333,-0.15 5.333,0.15 | seg 6,-0.15 6,0.15 | seg 6.667,-0.15 6.667,0.15 | name 6.667,-0.65 −7 | seg 7.333,-0.15 7.333,0.15 | seg 8,-0.15 8,0.15 | seg 8.667,-0.15 8.667,0.15 | seg 9.333,-0.15 9.333,0.15 | seg 10,-0.15 10,0.15 | seg 10.667,-0.15 10.667,0.15 | seg 11.333,-0.15 11.333,0.15 | name 11.333,-0.65 0 | seg 12,-0.15 12,0.15 | arr 11.333,0.75 0.667,0.75 | name 6,1.25 −16 | arr 0.667,1.9 6.667,1.9 | name 3.667,2.4 +9 | dash 0.667,0.75 0.667,1.9]]",
     "c": "Go left $16$, then right $9$."
    },
    {
     "w": "$16 - 9 = 7$, so the sum is $-7$",
     "r": "Subtract the sizes and keep the sign of $-16$.",
     "rules": [
      [
       "Adding with different signs",
       "subtract the smaller size from the larger, and keep the sign of the larger",
       "sizes $16$ and $9$"
      ]
     ],
     "y": "The two moves go opposite ways, so part of the longer one is undone."
    },
    {
     "k": "Adding $16$ to $-7$ gives back $9$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g1-a-s-m3",
   "type": "mcq",
   "kind": "Difference",
   "stem": "What is $-13 - (-8)$?",
   "opts": [
    {
     "t": "$-21$",
     "fb": "Taking away a negative adds.",
     "ok": false,
     "y": "Added $-8$."
    },
    {
     "t": "$21$",
     "fb": "The first number stays negative.",
     "ok": false,
     "y": "Made both numbers positive and added."
    },
    {
     "t": "$-5$",
     "fb": "$-13 + 8 = -5$.",
     "ok": true
    },
    {
     "t": "$5$",
     "fb": "The first number is larger in size.",
     "ok": false,
     "y": "Subtracted $-13$ from $-8$."
    }
   ],
   "sol": [
    {
     "p": "Change the subtraction into adding the opposite, then use the rule for different signs."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | seg 0.8,-0.15 0.8,0.15 | name 0.8,-0.65 −13 | seg 1.6,-0.15 1.6,0.15 | seg 2.4,-0.15 2.4,0.15 | seg 3.2,-0.15 3.2,0.15 | seg 4,-0.15 4,0.15 | seg 4.8,-0.15 4.8,0.15 | seg 5.6,-0.15 5.6,0.15 | seg 6.4,-0.15 6.4,0.15 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 −5 | seg 8,-0.15 8,0.15 | seg 8.8,-0.15 8.8,0.15 | seg 9.6,-0.15 9.6,0.15 | seg 10.4,-0.15 10.4,0.15 | seg 11.2,-0.15 11.2,0.15 | name 11.2,-0.65 0 | seg 12,-0.15 12,0.15 | arr 11.2,0.75 0.8,0.75 | name 6,1.25 −13 | arr 0.8,1.9 7.2,1.9 | name 4,2.4 +8 | dash 0.8,0.75 0.8,1.9]]",
     "c": "Subtracting $-8$ is the same as moving $8$ to the right."
    },
    {
     "w": "$-13 + 8 = -5$",
     "r": "Add the opposite of $-8$.",
     "rules": [
      [
       "Subtracting a number",
       "$a - b = a + (-b)$",
       "$a = -13$, $b = -8$"
      ]
     ],
     "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
    },
    {
     "k": "Counting up from $-13$ by $8$ lands on $-5$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g1-a-s-m4",
   "type": "mcq",
   "kind": "Product",
   "stem": "Which expression has a negative value?",
   "opts": [
    {
     "t": "$(-2)(-3)(-4)$",
     "fb": "Three negative factors.",
     "ok": true
    },
    {
     "t": "$(-5)(-6)$",
     "fb": "An even number of negative factors.",
     "ok": false,
     "y": "Thought any negative factor makes a negative product."
    },
    {
     "t": "$(-7)^2$",
     "fb": "A square is positive.",
     "ok": false,
     "y": "Read the square as keeping the sign of the base."
    },
    {
     "t": "$-18 \\div (-3)$",
     "fb": "Matching signs give a positive quotient.",
     "ok": false,
     "y": "Kept a negative sign when dividing two negatives."
    }
   ],
   "sol": [
    {
     "p": "Count the negative factors in each choice. Only an odd count gives a negative value."
    },
    {
     "w": "$(-2)(-3)(-4) = -24$",
     "r": "Multiply in order to confirm the sign.",
     "rules": [
      [
       "Sign of a product",
       "a product is negative when it has an odd number of negative factors",
       "three negative factors"
      ]
     ],
     "y": "Each pair of negative factors makes a positive."
    },
    {
     "k": "The other three values are $30$, $6$ and $49$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g1-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Below and above",
   "stem": "The elevations of four places are: a lake $-35$ m, a hill $28$ m, a cave $-41$ m and a village $6$ m.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Order the places from lowest to highest.",
     "sol": [
      {
       "p": "Lower means further left on a number line, so the larger negative size comes first."
      },
      {
       "f": "[[geo auto 190 190 | seg 0,-6.4 0,4.498 | dash -1.5,0 1.5,0 | tag -1.5,0 w sea level | dot 0,4.098 | tag 0,4.098 e hill 28 m | dot 0,0.878 | tag 0,0.878 e village 6 m | dot 0,-5.122 | tag 0,-5.122 e lake −35 m | dot 0,-6 | tag 0,-6 e cave −41 m]]",
       "c": "Read the scale from the bottom up."
      },
      {
       "w": "$-41 < -35 < 6 < 28$",
       "r": "Compare the negative elevations first.",
       "m": "M1"
      },
      {
       "w": "Cave, lake, village, hill",
       "r": "Name the places in that order.",
       "m": "A1"
      },
      {
       "k": "The two places below sea level come before the two above it."
      }
     ],
     "ans": "Cave, lake, village, hill"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which place is closest to sea level, and which is furthest from it?",
     "sol": [
      {
       "p": "Closest and furthest are about distance, so drop the signs."
      },
      {
       "w": "$|-35| = 35,\\; |28| = 28,\\; |-41| = 41,\\; |6| = 6$",
       "r": "Find each distance from $0$.",
       "m": "M1",
       "rules": [
        [
         "Absolute value",
         "$|a|$ is the distance of $a$ from $0$ on a number line",
         "the four elevations"
        ]
       ],
       "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
      },
      {
       "w": "Closest the village, furthest the cave",
       "r": "Compare the four distances.",
       "m": "A1"
      },
      {
       "k": "The hill is higher than the village but further from sea level."
      }
     ],
     "ans": "Village closest, cave furthest"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g1-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Bank account",
   "stem": "An account holds $\\$45$. Then these happen in order: a withdrawal of $\\$60$, a deposit of $\\$25$ and a withdrawal of $\\$18$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the balance after all three.",
     "sol": [
      {
       "p": "Money in is positive and money out is negative, so the balance is one sum of signed numbers."
      },
      {
       "w": "$45 + (-60) + 25 + (-18)$",
       "r": "Write each transaction as an integer.",
       "m": "M1"
      },
      {
       "w": "$70 + (-78)$",
       "r": "Group the deposits and the withdrawals.",
       "m": "M1",
       "rules": [
        [
         "Adding with the same sign",
         "add the two sizes and keep the sign",
         "$45$ with $25$, and $-60$ with $-18$"
        ]
       ],
       "y": "Two moves in the same direction on a number line add up."
      },
      {
       "w": "$-\\$8$",
       "r": "Combine the two totals.",
       "m": "A1",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "sizes $78$ and $70$"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "k": "Step by step: $-15$, then $10$, then $-8$."
      }
     ],
     "ans": "$-\\$8$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What deposit brings the balance to $0$?",
     "sol": [
      {
       "p": "Zero needs the opposite of the balance."
      },
      {
       "w": "$\\$8$",
       "r": "Choose the opposite of $-8$.",
       "m": "A1",
       "rules": [
        [
         "Opposites",
         "$a + (-a) = 0$",
         "$a = -8$"
        ]
       ],
       "y": "Moving $a$ steps one way and then $a$ steps back ends where you began."
      },
      {
       "k": "The deposit exactly fills the $\\$8$ shortfall."
      }
     ],
     "ans": "$\\$8$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g1-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Mine lift",
   "stem": "A lift in a mine is at $-174$ m, measured from ground level. It rises to $-48$ m.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How far did it rise?",
     "sol": [
      {
       "p": "The change is the new position minus the old one."
      },
      {
       "f": "[[geo auto 190 190 | seg 0,-6.4 0,0.4 | dash -1.5,0 1.5,0 | tag -1.5,0 w ground 0 | dot 0,-1.655 | tag 0,-1.655 e −48 m | dot 0,-6 | tag 0,-6 e −174 m | arr -0.7,-6 -0.7,-1.655 | tag -0.7,-3.828 w rise ?]]",
       "c": "The rise is the end minus the start."
      },
      {
       "w": "$-48 - (-174)$",
       "r": "Subtract the starting position from the new one.",
       "m": "M1",
       "rules": [
        [
         "Change",
         "$\\text{change} = \\text{new} - \\text{old}$",
         "new $-48$, old $-174$"
        ]
       ],
       "y": "The change is what must be added to the old value to reach the new one."
      },
      {
       "w": "$126$ m",
       "r": "Add $174$ to $-48$.",
       "m": "A1"
      },
      {
       "k": "Climbing $126$ m from $-174$ m first reaches $-100$ m after $74$ m, then has $52$ m more."
      }
     ],
     "ans": "$126$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "It then goes down $96$ m. Find its new position.",
     "sol": [
      {
       "p": "Going down is taken away from the current position."
      },
      {
       "f": "[[geo auto 190 190 | seg 0,-6.4 0,0.4 | dash -1.5,0 1.5,0 | tag -1.5,0 w ground 0 | dot 0,-2 | tag 0,-2 e −48 m | dot 0,-6 | tag 0,-6 e ? | arr -0.7,-2 -0.7,-6 | tag -0.7,-4 w −96]]",
       "c": "Going down is a negative change."
      },
      {
       "w": "$-48 - 96$",
       "r": "Take the descent from the position.",
       "m": "M1"
      },
      {
       "w": "$-144$ m",
       "r": "Add the two negative amounts.",
       "m": "A1",
       "rules": [
        [
         "Subtracting a number",
         "$a - b = a + (-b)$",
         "$a = -48$, $b = 96$"
        ]
       ],
       "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
      },
      {
       "k": "The lift finishes $30$ m above where it began."
      }
     ],
     "ans": "$-144$ m"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g1-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Cooling",
   "stem": "A freezer starts at $14^\\circ$C. Its temperature changes by $-4^\\circ$C each hour.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the temperature after $6$ hours.",
     "sol": [
      {
       "p": "Six equal changes make one product, added to the starting temperature."
      },
      {
       "w": "$14 + 6 \\times (-4)$",
       "r": "Add six hourly changes to the start.",
       "m": "M1",
       "rules": [
        [
         "Signs in a product",
         "same signs give a positive product, different signs a negative one",
         "one factor negative"
        ]
       ],
       "y": "$3 \\times (-4)$ is three moves of $-4$, and turning the sign of a factor turns the product."
      },
      {
       "w": "$-10^\\circ$C",
       "r": "Add $14$ and $-24$.",
       "m": "A1"
      },
      {
       "k": "Counting down in fours: $10, 6, 2, -2, -6, -10$."
      }
     ],
     "ans": "$-10^\\circ$C"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "After how many hours from the start is it $-18^\\circ$C?",
     "sol": [
      {
       "p": "Find the total change needed, then see how many hourly changes make it."
      },
      {
       "w": "$-18 - 14 = -32$",
       "r": "Find the total change.",
       "m": "M1",
       "rules": [
        [
         "Change",
         "$\\text{change} = \\text{new} - \\text{old}$",
         "new $-18$, old $14$"
        ]
       ],
       "y": "The change is what must be added to the old value to reach the new one."
      },
      {
       "w": "$-32 \\div (-4) = 8$ hours",
       "r": "Divide by the change each hour.",
       "m": "A1",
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
       "k": "Eight hours of cooling is a drop of $32$ degrees from $14$."
      }
     ],
     "ans": "$8$ hours"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g1-a-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "A week of temperatures",
   "stem": "The noon temperatures, in $^\\circ$C, on five days are $-7,\\; 3,\\; -2,\\; -9,\\; 5$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the range.",
     "sol": [
      {
       "p": "Pick the greatest and least values first, then find the gap."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −10 | seg 0.75,-0.15 0.75,0.15 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 −8 | seg 2.25,-0.15 2.25,0.15 | seg 3,-0.15 3,0.15 | name 3,-0.65 −6 | seg 3.75,-0.15 3.75,0.15 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 −4 | seg 5.25,-0.15 5.25,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 −2 | seg 6.75,-0.15 6.75,0.15 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 0 | seg 8.25,-0.15 8.25,0.15 | seg 9,-0.15 9,0.15 | name 9,-0.65 2 | seg 9.75,-0.15 9.75,0.15 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 4 | seg 11.25,-0.15 11.25,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 6 | arr 0.75,0.75 11.25,0.75 | name 6,1.25 range | dot 2.25,0 | dot 9.75,0 | dot 6,0 | dot 0.75,0 | dot 11.25,0]]",
       "c": "The range is the distance from the lowest to the highest."
      },
      {
       "w": "$5 - (-9)$",
       "r": "Subtract the lowest from the highest.",
       "m": "M1",
       "rules": [
        [
         "Subtracting a number",
         "$a - b = a + (-b)$",
         "$a = 5$, $b = -9$"
        ]
       ],
       "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
      },
      {
       "w": "$14^\\circ$C",
       "r": "Add $9$ to $5$.",
       "m": "A1"
      },
      {
       "k": "Nine degrees up to zero and five more."
      }
     ],
     "ans": "$14^\\circ$C"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the mean temperature.",
     "sol": [
      {
       "p": "The mean shares the total equally among the five days."
      },
      {
       "w": "$-7 + 3 + (-2) + (-9) + 5 = -10$",
       "r": "Add the five temperatures.",
       "m": "M1",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "negatives total $-18$, positives $8$"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "w": "$\\dfrac{-10}{5}$",
       "r": "Divide the total by the number of days.",
       "m": "M1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "five values"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "$-2^\\circ$C",
       "r": "Work out the quotient.",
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
       "k": "Differences from $-2$ are $-5, 5, 0, -7, 7$, which cancel."
      }
     ],
     "ans": "$-2^\\circ$C"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "On the sixth day the temperature makes the six-day mean equal to $-1^\\circ$C. Find it.",
     "sol": [
      {
       "p": "A mean fixes the total: six days with mean $-1$."
      },
      {
       "w": "$6 \\times (-1) = -6$",
       "r": "Find the total needed for six days.",
       "m": "M1",
       "rules": [
        [
         "Signs in a product",
         "same signs give a positive product, different signs a negative one",
         "one factor negative"
        ]
       ],
       "y": "$3 \\times (-4)$ is three moves of $-4$, and turning the sign of a factor turns the product."
      },
      {
       "w": "$-6 - (-10) = 4^\\circ$C",
       "r": "Take away the total of the first five days.",
       "m": "A1",
       "rules": [
        [
         "Subtracting a number",
         "$a - b = a + (-b)$",
         "$a = -6$, $b = -10$"
        ]
       ],
       "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
      },
      {
       "k": "$-10 + 4 = -6$, and $-6 \\div 6 = -1$."
      }
     ],
     "ans": "$4^\\circ$C"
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
   "id": "g1-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A quiz game",
   "stem": "In a quiz each right answer scores $5$ points, each wrong answer scores $-3$ points and a blank scores $0$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Nara has $7$ right, $4$ wrong and $1$ blank. Find Nara's score.",
     "sol": [
      {
       "p": "Multiply each kind of answer by its points and add the parts."
      },
      {
       "w": "$7 \\times 5 + 4 \\times (-3)$",
       "r": "Multiply each count by its points.",
       "m": "M1",
       "rules": [
        [
         "Signs in a product",
         "same signs give a positive product, different signs a negative one",
         "one factor negative"
        ]
       ],
       "y": "$3 \\times (-4)$ is three moves of $-4$, and turning the sign of a factor turns the product."
      },
      {
       "w": "$23$",
       "r": "Add $35$ and $-12$.",
       "m": "A1",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "sizes $35$ and $12$"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "k": "$35$ points won and $12$ lost."
      }
     ],
     "ans": "$23$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Ben has $3$ right answers and no blanks, and his score is $-9$. How many wrong answers does he have?",
     "sol": [
      {
       "p": "Take the points from right answers out of the score. What is left comes only from wrong answers."
      },
      {
       "w": "$3 \\times 5 = 15$",
       "r": "Find the points from right answers.",
       "m": "M1"
      },
      {
       "w": "$-9 - 15 = -24$",
       "r": "Subtract them from the score.",
       "m": "M1",
       "rules": [
        [
         "Subtracting a number",
         "$a - b = a + (-b)$",
         "$a = -9$, $b = 15$"
        ]
       ],
       "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
      },
      {
       "w": "$-24 \\div (-3) = 8$",
       "r": "Divide by the points for one wrong answer.",
       "m": "A1",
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
       "k": "Fifteen points won against $24$ lost leaves a shortfall of $9$."
      }
     ],
     "ans": "$8$"
    }
   ],
   "marks": 5,
   "pages": [
    2,
    3,
    4
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "g1-b-s-m1",
   "type": "mcq",
   "kind": "Comparing",
   "stem": "Four divers are at these depths: $-12$ m, $-4$ m, $-21$ m and $-9$ m. Which diver is closest to the surface?",
   "opts": [
    {
     "t": "The diver at $-12$ m",
     "fb": "One diver is nearer to $0$.",
     "ok": false,
     "y": "Read the list and stopped early."
    },
    {
     "t": "The diver at $-4$ m",
     "fb": "$|-4| = 4$ is the smallest distance from the surface.",
     "ok": true
    },
    {
     "t": "The diver at $-21$ m",
     "fb": "That diver is the deepest.",
     "ok": false,
     "y": "Took the largest size as the highest."
    },
    {
     "t": "The diver at $-9$ m",
     "fb": "One diver is nearer to $0$.",
     "ok": false,
     "y": "Did not compare all four depths."
    }
   ],
   "sol": [
    {
     "p": "The surface is $0$, so look for the depth with the smallest distance from zero."
    },
    {
     "f": "[[geo auto 170 200 | seg 0,-6.4 0,0.4 | dash -1.5,0 1.5,0 | tag -1.5,0 w surface 0 | dot 0,-1.143 | tag 0,-1.143 e −4 m | dot 0,-2.571 | tag 0,-2.571 e −9 m | dot 0,-3.429 | tag 0,-3.429 e −12 m | dot 0,-6 | tag 0,-6 e −21 m]]",
     "c": "The smallest absolute value is nearest the surface."
    },
    {
     "w": "$|-4| < |-9| < |-12| < |-21|$",
     "r": "Compare the distances from $0$.",
     "rules": [
      [
       "Absolute value",
       "$|a|$ is the distance of $a$ from $0$ on a number line",
       "the four depths"
      ]
     ],
     "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
    },
    {
     "k": "As integers, $-4$ is also the greatest of the four."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g1-b-s-m2",
   "type": "mcq",
   "kind": "Zero pairs",
   "stem": "A counter model shows $5$ positive and $8$ negative counters. Which sum does it show, and what is its value?",
   "opts": [
    {
     "t": "$5 + (-8) = -3$",
     "fb": "Five zero pairs cancel and three negatives remain.",
     "ok": true
    },
    {
     "t": "$5 + 8 = 13$",
     "fb": "Eight of the counters are negative.",
     "ok": false,
     "y": "Counted all counters as positive."
    },
    {
     "t": "$-5 + 8 = 3$",
     "fb": "The positive counters are the five.",
     "ok": false,
     "y": "Swapped which color is negative."
    },
    {
     "t": "$-5 + (-8) = -13$",
     "fb": "Five of the counters are positive.",
     "ok": false,
     "y": "Counted all counters as negative."
    }
   ],
   "sol": [
    {
     "p": "One positive and one negative counter make zero, so pair them and see what is left."
    },
    {
     "w": "$5 + (-8) = -3$",
     "r": "Remove five zero pairs.",
     "rules": [
      [
       "Opposites",
       "$a + (-a) = 0$",
       "each pair"
      ]
     ],
     "y": "Moving $a$ steps one way and then $a$ steps back ends where you began."
    },
    {
     "k": "Three negative counters are left over, and $8 - 5 = 3$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g1-b-s-m3",
   "type": "mcq",
   "kind": "Missing number",
   "stem": "What number goes in the box: $7 - \\square = 12$?",
   "opts": [
    {
     "t": "$19$",
     "fb": "$7 - 19 = -12$.",
     "ok": false,
     "y": "Added the two numbers shown."
    },
    {
     "t": "$-19$",
     "fb": "$7 - (-19) = 26$.",
     "ok": false,
     "y": "Added the sizes and attached a negative sign."
    },
    {
     "t": "$-5$",
     "fb": "$7 - (-5) = 12$.",
     "ok": true
    },
    {
     "t": "$5$",
     "fb": "$7 - 5 = 2$.",
     "ok": false,
     "y": "Ignored that the result is larger than $7$."
    }
   ],
   "sol": [
    {
     "p": "The result is bigger than the start, so the number taken away must be negative."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −1 | seg 0.857,-0.15 0.857,0.15 | name 0.857,-0.65 0 | seg 1.714,-0.15 1.714,0.15 | name 1.714,-0.65 1 | seg 2.571,-0.15 2.571,0.15 | name 2.571,-0.65 2 | seg 3.429,-0.15 3.429,0.15 | name 3.429,-0.65 3 | seg 4.286,-0.15 4.286,0.15 | name 4.286,-0.65 4 | seg 5.143,-0.15 5.143,0.15 | name 5.143,-0.65 5 | seg 6,-0.15 6,0.15 | name 6,-0.65 6 | seg 6.857,-0.15 6.857,0.15 | name 6.857,-0.65 7 | seg 7.714,-0.15 7.714,0.15 | name 7.714,-0.65 8 | seg 8.571,-0.15 8.571,0.15 | name 8.571,-0.65 9 | seg 9.429,-0.15 9.429,0.15 | name 9.429,-0.65 10 | seg 10.286,-0.15 10.286,0.15 | name 10.286,-0.65 11 | seg 11.143,-0.15 11.143,0.15 | name 11.143,-0.65 12 | seg 12,-0.15 12,0.15 | name 12,-0.65 13 | arr 6.857,0.75 11.143,0.75 | name 9,1.25 +5 | dot 6.857,0 | dot 11.143,0]]",
     "c": "To get from $7$ to $12$ you go up. Subtracting a negative number does that."
    },
    {
     "w": "$7 - (-5) = 7 + 5 = 12$",
     "r": "Test a negative number in the box.",
     "rules": [
      [
       "Subtracting a number",
       "$a - b = a + (-b)$",
       "$a = 7$, $b = -5$"
      ]
     ],
     "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
    },
    {
     "k": "The gap from $12$ back to $7$ is $5$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g1-b-s-m4",
   "type": "mcq",
   "kind": "Quotient",
   "stem": "The product of $-6$ and a number is $54$. What is the number?",
   "opts": [
    {
     "t": "$-324$",
     "fb": "Undo multiplying by dividing.",
     "ok": false,
     "y": "Multiplied the two numbers."
    },
    {
     "t": "$-9$",
     "fb": "$-6 \\times (-9) = 54$.",
     "ok": true
    },
    {
     "t": "$9$",
     "fb": "$-6 \\times 9 = -54$.",
     "ok": false,
     "y": "Forgot the sign needed for a positive product."
    },
    {
     "t": "$60$",
     "fb": "A product is undone by dividing.",
     "ok": false,
     "y": "Added $6$ to $54$."
    }
   ],
   "sol": [
    {
     "p": "Undo the multiplication with a division, then check the sign."
    },
    {
     "w": "$54 \\div (-6) = -9$",
     "r": "Divide the product by the known factor.",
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
     "k": "A negative times a negative gives the positive $54$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g1-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Golf scores",
   "stem": "In golf the lowest score wins. Four players score $3$, $-5$, $0$ and $-2$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "List the scores from the winner to the last place.",
     "sol": [
      {
       "p": "Winning means lowest, so order from least to greatest."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −6 | seg 1.2,-0.15 1.2,0.15 | name 1.2,-0.65 −5 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 −4 | seg 3.6,-0.15 3.6,0.15 | name 3.6,-0.65 −3 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 −2 | seg 6,-0.15 6,0.15 | name 6,-0.65 −1 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 0 | seg 8.4,-0.15 8.4,0.15 | name 8.4,-0.65 1 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 2 | seg 10.8,-0.15 10.8,0.15 | name 10.8,-0.65 3 | seg 12,-0.15 12,0.15 | name 12,-0.65 4 | dot 1.2,0 | dot 4.8,0 | dot 7.2,0 | dot 10.8,0]]",
       "c": "The winner is farthest to the left."
      },
      {
       "w": "$-5 < -2 < 0 < 3$",
       "r": "Compare the four integers.",
       "m": "M1"
      },
      {
       "w": "$-5,\\; -2,\\; 0,\\; 3$",
       "r": "Write them with the winner first.",
       "m": "A1"
      },
      {
       "k": "The only positive score comes last."
      }
     ],
     "ans": "$-5,\\; -2,\\; 0,\\; 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A fifth player's score has the same absolute value as the winner's, but is not the winning score. Where does that player finish?",
     "sol": [
      {
       "p": "Find the other number at the same distance from zero, then place it in the list."
      },
      {
       "w": "$|-5| = 5$, so the score is $5$",
       "r": "Take the opposite of the winning score.",
       "m": "M1",
       "rules": [
        [
         "Absolute value",
         "$|a|$ is the distance of $a$ from $0$ on a number line",
         "$a = -5$"
        ]
       ],
       "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
      },
      {
       "w": "Last, since $5 > 3$",
       "r": "Compare it with the largest score so far.",
       "m": "A1"
      },
      {
       "k": "Five is further right on the number line than any of the four scores."
      }
     ],
     "ans": "Last place"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "g1-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Elevator",
   "stem": "An elevator starts at floor $-2$. It goes up $9$ floors, down $12$ floors and then up $3$ floors.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "On which floor does it end?",
     "sol": [
      {
       "p": "Up is positive and down is negative, so add the moves to the starting floor."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −6 | seg 0.857,-0.15 0.857,0.15 | name 0.857,-0.65 −5 | seg 1.714,-0.15 1.714,0.15 | name 1.714,-0.65 −4 | seg 2.571,-0.15 2.571,0.15 | name 2.571,-0.65 −3 | seg 3.429,-0.15 3.429,0.15 | name 3.429,-0.65 −2 | seg 4.286,-0.15 4.286,0.15 | name 4.286,-0.65 −1 | seg 5.143,-0.15 5.143,0.15 | name 5.143,-0.65 0 | seg 6,-0.15 6,0.15 | name 6,-0.65 1 | seg 6.857,-0.15 6.857,0.15 | name 6.857,-0.65 2 | seg 7.714,-0.15 7.714,0.15 | name 7.714,-0.65 3 | seg 8.571,-0.15 8.571,0.15 | name 8.571,-0.65 4 | seg 9.429,-0.15 9.429,0.15 | name 9.429,-0.65 5 | seg 10.286,-0.15 10.286,0.15 | name 10.286,-0.65 6 | seg 11.143,-0.15 11.143,0.15 | name 11.143,-0.65 7 | seg 12,-0.15 12,0.15 | name 12,-0.65 8 | arr 3.429,0.75 11.143,0.75 | name 7.286,1.25 +9 | arr 11.143,1.9 0.857,1.9 | name 6,2.4 −12 | dash 11.143,0.75 11.143,1.9 | arr 0.857,3.05 3.429,3.05 | name 2.143,3.55 +3 | dash 0.857,1.9 0.857,3.05 | dot 3.429,0]]",
       "c": "Each move starts where the last one ended."
      },
      {
       "w": "$-2 + 9 + (-12) + 3$",
       "r": "Write each move as an integer.",
       "m": "M1",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "work from left to right"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "w": "Floor $-2$",
       "r": "Add in order: $7$, then $-5$, then $-2$.",
       "m": "A1"
      },
      {
       "k": "The three moves cancel, because $9 + 3 = 12$."
      }
     ],
     "ans": "Floor $-2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many floors does it travel in all?",
     "sol": [
      {
       "p": "Distance travelled ignores direction, so add the sizes of the moves."
      },
      {
       "w": "$|9| + |-12| + |3|$",
       "r": "Add the size of every move.",
       "m": "M1",
       "rules": [
        [
         "Absolute value",
         "$|a|$ is the distance of $a$ from $0$ on a number line",
         "each move"
        ]
       ],
       "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
      },
      {
       "w": "$24$ floors",
       "r": "Work out the sum.",
       "m": "A1"
      },
      {
       "k": "It travels far but finishes where it began."
      }
     ],
     "ans": "$24$ floors"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "g1-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Time line",
   "stem": "A scholar was born in the year $-63$ and another in the year $-4$. Treat the years as integers on a number line.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many years apart were they born?",
     "sol": [
      {
       "p": "The gap is the later year minus the earlier year."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −70 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 −60 | seg 3,-0.15 3,0.15 | name 3,-0.65 −50 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 −40 | seg 6,-0.15 6,0.15 | name 6,-0.65 −30 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 −20 | seg 9,-0.15 9,0.15 | name 9,-0.65 −10 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 0 | seg 12,-0.15 12,0.15 | name 12,-0.65 10 | arr 1.05,0.75 9.9,0.75 | name 5.475,1.25 ? | dot 1.05,0 | name 1.05,-1.4 −63 | dot 9.9,0 | name 9.9,-1.4 −4]]",
       "c": "The gap is the later year minus the earlier year."
      },
      {
       "w": "$-4 - (-63)$",
       "r": "Subtract the earlier year from the later one.",
       "m": "M1"
      },
      {
       "w": "$59$ years",
       "r": "Add $63$ to $-4$.",
       "m": "A1",
       "rules": [
        [
         "Subtracting a number",
         "$a - b = a + (-b)$",
         "$a = -4$, $b = -63$"
        ]
       ],
       "y": "Taking away $b$ lands in the same place as adding its opposite: $5 - 8$ and $5 + (-8)$ are both $-3$."
      },
      {
       "k": "$-63 + 59 = -4$."
      }
     ],
     "ans": "$59$ years"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A third person was born $71$ years after the year $-63$. Find that year.",
     "sol": [
      {
       "p": "Later years are to the right, so add."
      },
      {
       "w": "$-63 + 71$",
       "r": "Add the gap to the first year.",
       "m": "M1"
      },
      {
       "w": "Year $8$",
       "r": "Subtract the sizes and keep the positive sign.",
       "m": "A1",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "sizes $71$ and $63$"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "k": "$8 - (-63) = 71$."
      }
     ],
     "ans": "Year $8$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "g1-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Sharing a loss",
   "stem": "A club of $8$ members loses $\\$96$ on a sale and shares the loss equally.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the change for each member as an integer.",
     "sol": [
      {
       "p": "A loss is a negative change, divided by the number of members."
      },
      {
       "w": "$\\dfrac{-96}{8}$",
       "r": "Divide the total change by $8$.",
       "m": "M1",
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
       "w": "$-\\$12$",
       "r": "Work out the quotient.",
       "m": "A1"
      },
      {
       "k": "Eight changes of $-12$ make $-96$."
      }
     ],
     "ans": "$-\\$12$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Each member then earns $\\$5$ on each of $3$ more sales. Find one member's overall change.",
     "sol": [
      {
       "p": "Add the three gains to the member's share of the loss."
      },
      {
       "w": "$-12 + 3 \\times 5$",
       "r": "Add three gains to the loss.",
       "m": "M1",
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
       "w": "$\\$3$",
       "r": "Add $-12$ and $15$.",
       "m": "A1"
      },
      {
       "k": "The gains of $15$ more than cover the loss of $12$."
      }
     ],
     "ans": "$\\$3$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "g1-b-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "A pattern of products",
   "stem": "Look at the pattern $1,\\; -3,\\; 9,\\; -27,\\; \\ldots$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the next two terms.",
     "sol": [
      {
       "p": "Compare each term with the one before it to see what it was multiplied by."
      },
      {
       "w": "$-3 \\div 1 = -3$",
       "r": "Divide a term by the one before it.",
       "m": "M1",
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
       "w": "$81,\\; -243$",
       "r": "Multiply by $-3$ twice.",
       "m": "A1",
       "rules": [
        [
         "Signs in a product",
         "same signs give a positive product, different signs a negative one",
         "each new factor is negative"
        ]
       ],
       "y": "$3 \\times (-4)$ is three moves of $-4$, and turning the sign of a factor turns the product."
      },
      {
       "k": "The signs keep alternating."
      }
     ],
     "ans": "$81,\\; -243$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the sum of the first six terms.",
     "sol": [
      {
       "p": "Add in pairs: each pair has one positive and one negative term."
      },
      {
       "w": "$(1 - 3) + (9 - 27) + (81 - 243)$",
       "r": "Group the six terms in pairs.",
       "m": "M1"
      },
      {
       "w": "$-2 + (-18) + (-162)$",
       "r": "Work out each pair.",
       "m": "M1",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "one pair at a time"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "w": "$-182$",
       "r": "Add the three negative numbers.",
       "m": "A1",
       "rules": [
        [
         "Adding with the same sign",
         "add the two sizes and keep the sign",
         "three negatives"
        ]
       ],
       "y": "Two moves in the same direction on a number line add up."
      },
      {
       "k": "Positives total $91$ and negatives total $-273$, and $91 - 273 = -182$."
      }
     ],
     "ans": "$-182$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Is the tenth term positive or negative? Explain.",
     "sol": [
      {
       "p": "The sign depends on how many factors of $-3$ a term has."
      },
      {
       "w": "The tenth term is $(-3)^9$",
       "r": "Count the multiplications after the first term.",
       "m": "M1",
       "rules": [
        [
         "Sign of a product",
         "a product is negative when it has an odd number of negative factors",
         "nine negative factors"
        ]
       ],
       "y": "Each pair of negative factors makes a positive."
      },
      {
       "w": "Negative, because $9$ is odd",
       "r": "Give the sign with its reason.",
       "m": "R1"
      },
      {
       "k": "Every even-numbered term in the list, such as the second and fourth, is negative."
      }
     ],
     "ans": "Negative"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    2,
    4
   ],
   "calc": false
  },
  {
   "id": "g1-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Frozen food",
   "stem": "Food at $-18^\\circ$C is taken out of a freezer and warms by $3^\\circ$C every $10$ minutes.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its temperature after $40$ minutes.",
     "sol": [
      {
       "p": "Count how many ten minute periods there are, then add that many rises."
      },
      {
       "w": "$-18 + 4 \\times 3$",
       "r": "Add four rises to the starting temperature.",
       "m": "M1",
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
       "w": "$-6^\\circ$C",
       "r": "Add $-18$ and $12$.",
       "m": "A1",
       "rules": [
        [
         "Adding with different signs",
         "subtract the smaller size from the larger, and keep the sign of the larger",
         "sizes $18$ and $12$"
        ]
       ],
       "y": "The two moves go opposite ways, so part of the longer one is undone."
      },
      {
       "k": "Rising in threes: $-15, -12, -9, -6$."
      }
     ],
     "ans": "$-6^\\circ$C"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How many minutes does it take to reach $3^\\circ$C?",
     "sol": [
      {
       "p": "Find the total rise needed, then turn it into periods and periods into minutes."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −18 | seg 1.714,-0.15 1.714,0.15 | name 1.714,-0.65 −15 | seg 3.429,-0.15 3.429,0.15 | name 3.429,-0.65 −12 | seg 5.143,-0.15 5.143,0.15 | name 5.143,-0.65 −9 | seg 6.857,-0.15 6.857,0.15 | name 6.857,-0.65 −6 | seg 8.571,-0.15 8.571,0.15 | name 8.571,-0.65 −3 | seg 10.286,-0.15 10.286,0.15 | name 10.286,-0.65 0 | seg 12,-0.15 12,0.15 | name 12,-0.65 3 | arr 0,0.75 1.714,0.75 | name 0.857,1.25 +3 | arr 1.714,0.75 3.429,0.75 | name 2.571,1.25 +3 | dash 1.714,0 1.714,0.75 | arr 3.429,0.75 5.143,0.75 | name 4.286,1.25 +3 | dash 3.429,0 3.429,0.75 | arr 5.143,0.75 6.857,0.75 | name 6,1.25 +3 | dash 5.143,0 5.143,0.75 | arr 6.857,0.75 8.571,0.75 | name 7.714,1.25 +3 | dash 6.857,0 6.857,0.75 | arr 8.571,0.75 10.286,0.75 | name 9.429,1.25 +3 | dash 8.571,0 8.571,0.75 | arr 10.286,0.75 12,0.75 | name 11.143,1.25 +3 | dash 10.286,0 10.286,0.75]]",
       "c": "Each jump is one period of $10$ minutes."
      },
      {
       "w": "$3 - (-18) = 21$",
       "r": "Find the total rise needed.",
       "m": "M1",
       "rules": [
        [
         "Change",
         "$\\text{change} = \\text{new} - \\text{old}$",
         "new $3$, old $-18$"
        ]
       ],
       "y": "The change is what must be added to the old value to reach the new one."
      },
      {
       "w": "$21 \\div 3 = 7$ periods",
       "r": "Divide by the rise in one period.",
       "m": "M1"
      },
      {
       "w": "$70$ minutes",
       "r": "Multiply the periods by $10$.",
       "m": "A1"
      },
      {
       "k": "After $70$ minutes: $-18 + 7 \\times 3 = 3$."
      }
     ],
     "ans": "$70$ minutes"
    }
   ],
   "marks": 5,
   "pages": [
    2,
    3,
    4
   ],
   "calc": false
  }
 ]
};
