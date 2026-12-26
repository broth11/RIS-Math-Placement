window.UNITS=window.UNITS||{};
window.UNITS.g7={
 "id": "g7",
 "no": 7,
 "title": "Angles and Scale Drawings",
 "pages": [
  {
   "n": 1,
   "title": "Adjacent and vertical angles",
   "skills": "Adjacent and vertical angles",
   "topic": "Angles and scale",
   "uses": [],
   "goal": "Use angles that share a side or sit opposite each other.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g7-p1-m1",
     "type": "mcq",
     "kind": "Vertical angles",
     "stem": "Two straight lines cross as shown. Find $x$.\n\n[[geo auto | arr 0,0 2.82,1.03 | arr 0,0 -2.01,2.23 | arr 0,0 -2.82,-1.03 | arr 0,0 2.01,-2.23 | dot 0,0 | ang 0,0 2.82,1.03 -2.01,2.23 112° | ang 0,0 -2.82,-1.03 2.01,-2.23 x°]]",
     "opts": [
      {
       "t": "$248$",
       "fb": "That is what is left of a full turn.",
       "ok": false,
       "y": "Took the reflex angle."
      },
      {
       "t": "$56$",
       "fb": "The opposite angle is not split in half.",
       "ok": false,
       "y": "Halved the angle."
      },
      {
       "t": "$112$",
       "fb": "Vertical angles are equal.",
       "ok": true
      },
      {
       "t": "$68$",
       "fb": "That is the neighbouring angle.",
       "ok": false,
       "y": "Took the supplement instead."
      }
     ],
     "sol": [
      {
       "p": "The marked angles are opposite each other where two lines cross."
      },
      {
       "w": "$x = 112$",
       "r": "Set the vertical angles equal.",
       "rules": [
        [
         "Vertical angles",
         "the opposite angles at a crossing are equal",
         "the two opposite angles"
        ]
       ],
       "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
      },
      {
       "k": "Each of them sits next to the same $68^\\circ$ angle."
      }
     ],
     "marks": 1
    },
    {
     "id": "g7-p1-m2",
     "type": "mcq",
     "kind": "Meaning",
     "stem": "Which description fits **adjacent** angles?",
     "opts": [
      {
       "t": "They share a vertex and one side and do not overlap",
       "fb": "They lie next to each other.",
       "ok": true
      },
      {
       "t": "They are opposite each other where two lines cross",
       "fb": "That describes vertical angles.",
       "ok": false,
       "y": "Mixed up the two names."
      },
      {
       "t": "They add to $90^\\circ$",
       "fb": "That describes complementary angles.",
       "ok": false,
       "y": "Chose a sum instead of a position."
      },
      {
       "t": "They have equal size",
       "fb": "Neighbouring angles may differ.",
       "ok": false,
       "y": "Thought position forces equality."
      }
     ],
     "sol": [
      {
       "p": "Adjacent is about position, not size."
      },
      {
       "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 2.298,1.928 | arr 0,0 -0.261,2.989 | dot 0,0 | ang 0,0 3,0 2.298,1.928 A | ang 0,0 2.298,1.928 -0.261,2.989 B]]",
       "c": "Angles $A$ and $B$ share the corner and the middle ray."
      },
      {
       "w": "Common vertex and side, no overlap",
       "r": "Read the definition.",
       "rules": [
        [
         "Adjacent angles",
         "two angles that share a vertex and a side and do not overlap",
         "two angles side by side"
        ]
       ],
       "y": "They sit side by side."
      },
      {
       "k": "The two halves of a slice of pizza cut again are side by side."
      }
     ],
     "marks": 1
    },
    {
     "id": "g7-p1-m3",
     "type": "mcq",
     "kind": "Neighbour",
     "stem": "Two lines cross. One angle is $64^\\circ$. Find $x$.\n\n[[geo auto | arr 0,0 2.95,0.52 | arr 0,0 0.83,2.88 | arr 0,0 -2.95,-0.52 | arr 0,0 -0.83,-2.88 | dot 0,0 | ang 0,0 2.95,0.52 0.83,2.88 64° | ang 0,0 0.83,2.88 -2.95,-0.52 x°]]",
     "opts": [
      {
       "t": "$26$",
       "fb": "The line makes $180^\\circ$, not $90^\\circ$.",
       "ok": false,
       "y": "Took the complement."
      },
      {
       "t": "$116$",
       "fb": "The two angles lie on a straight line.",
       "ok": true
      },
      {
       "t": "$296$",
       "fb": "That goes all the way round.",
       "ok": false,
       "y": "Subtracted from a full turn."
      },
      {
       "t": "$64$",
       "fb": "That is the opposite angle, not the neighbour.",
       "ok": false,
       "y": "Used vertical angles."
      }
     ],
     "sol": [
      {
       "p": "The two angles share a side and their other sides form a straight line."
      },
      {
       "w": "$x = 180 - 64 = 116$",
       "r": "Subtract from a straight angle.",
       "rules": [
        [
         "Angles on a straight line",
         "angles side by side on a straight line add to $180^\\circ$",
         "$64^\\circ$ and $x^\\circ$"
        ]
       ],
       "y": "A straight line is half of a full turn of $360^\\circ$."
      },
      {
       "k": "The pair $64$ and $116$ completes a straight line."
      }
     ],
     "marks": 1
    },
    {
     "id": "g7-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find x",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Two lines cross. Find $x$.\n\n[[geo auto | arr 0,0 2.9,0.78 | arr 0,0 -1.08,2.8 | arr 0,0 -2.9,-0.78 | arr 0,0 1.08,-2.8 | dot 0,0 | ang 0,0 2.9,0.78 -1.08,2.8 96° | ang 0,0 -2.9,-0.78 1.08,-2.8 3x°]]",
       "sol": [
        {
         "p": "The angles are opposite, so they are equal."
        },
        {
         "w": "$3x = 96$",
         "r": "Set the vertical angles equal.",
         "m": "M1",
         "rules": [
          [
           "Vertical angles",
           "the opposite angles at a crossing are equal",
           "the two opposite angles"
          ]
         ],
         "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
        },
        {
         "w": "$x = 32$",
         "r": "Divide by $3$.",
         "m": "A1"
        },
        {
         "k": "$3 \\times 32$ gives back $96$."
        }
       ],
       "ans": "$x = 32$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The angles below lie on a straight line. Find $x$.\n\n[[geo auto | arr 0,0 3,0 | arr 0,0 -2.36,1.85 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 -2.36,1.85 x° | ang 0,0 -2.36,1.85 -3,0 38°]]",
       "sol": [
        {
         "p": "A straight line measures $180^\\circ$."
        },
        {
         "w": "$x + 38 = 180$",
         "r": "Add the two neighbouring angles.",
         "m": "M1",
         "rules": [
          [
           "Angles on a straight line",
           "angles side by side on a straight line add to $180^\\circ$",
           "$x^\\circ$ and $38^\\circ$"
          ]
         ],
         "y": "A straight line is half of a full turn of $360^\\circ$."
        },
        {
         "w": "$x = 142$",
         "r": "Subtract $38$.",
         "m": "A1"
        },
        {
         "k": "The sum $142 + 38$ fills the line."
        }
       ],
       "ans": "$x = 142$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g7-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Inside a right angle",
     "stem": "The diagram shows two adjacent angles that make a right angle.\n\n[[geo auto | arr 0,0 3,0 | arr 0,0 2.46,1.72 | arr 0,0 0,3 | dot 0,0 | ang 0,0 3,0 2.46,1.72 35° | ang 0,0 2.46,1.72 0,3 (2x+15)° | rt 0,0 3,0 0,3]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $x$.",
       "sol": [
        {
         "p": "The two parts add to $90^\\circ$."
        },
        {
         "w": "$35 + (2x + 15) = 90$",
         "r": "Add the adjacent parts.",
         "m": "M1"
        },
        {
         "w": "$x = 20$",
         "r": "Solve $2x + 50 = 90$.",
         "m": "A1",
         "rules": [
          [
           "Complementary angles",
           "two angles that add to $90^\\circ$",
           "$35^\\circ$ and $(2x + 15)^\\circ$"
          ]
         ],
         "y": "Together they fill a right angle."
        },
        {
         "k": "With $x = 20$ the second part is $55^\\circ$, and $35 + 55 = 90$."
        }
       ],
       "ans": "$x = 20$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What is the size of the larger part?",
       "sol": [
        {
         "p": "Put $x$ back into the expression."
        },
        {
         "w": "$2(20) + 15 = 55^\\circ$",
         "r": "Put $x = 20$ into the expression.",
         "m": "A1"
        },
        {
         "k": "It is bigger than $35^\\circ$, as the diagram shows."
        }
       ],
       "ans": "$55^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "g7-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Opposite expressions",
     "stem": "Two lines cross. Two vertical angles are marked.\n\n[[geo auto | arr 0,0 2.6,1.5 | arr 0,0 -0.1,3 | arr 0,0 -2.6,-1.5 | arr 0,0 0.1,-3 | dot 0,0 | ang 0,0 2.6,1.5 -0.1,3 (3x+8)° | ang 0,0 -2.6,-1.5 0.1,-3 (5x−28)°]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $x$ and the size of each marked angle.",
       "sol": [
        {
         "p": "Vertical angles give one equation."
        },
        {
         "w": "$3x + 8 = 5x - 28$",
         "r": "Set the angles equal.",
         "m": "M1",
         "rules": [
          [
           "Vertical angles",
           "the opposite angles at a crossing are equal",
           "$(3x + 8)^\\circ$ and $(5x - 28)^\\circ$"
          ]
         ],
         "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
        },
        {
         "w": "$x = 18$",
         "r": "Collect the terms.",
         "m": "M1"
        },
        {
         "w": "$62^\\circ$",
         "r": "Substitute into either expression.",
         "m": "A1"
        },
        {
         "k": "The other expression gives $5 \\times 18 - 28 = 62$ too."
        }
       ],
       "ans": "$x = 18$ and $62^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the other two angles at the crossing.",
       "sol": [
        {
         "p": "Each unmarked angle sits next to a marked one."
        },
        {
         "f": "[[geo auto 220 170 | arr 0,0 2.598,1.5 | arr 0,0 -0.105,2.998 | arr 0,0 -2.598,-1.5 | arr 0,0 0.105,-2.998 | dot 0,0 | ang 0,0 2.598,1.5 -0.105,2.998 62° | ang 0,0 -2.598,-1.5 0.105,-2.998 62° | ang 0,0 -0.105,2.998 -2.598,-1.5 ? | ang 0,0 0.105,-2.998 2.598,1.5 ?]]",
         "c": "Write in the angles that are known. Each other angle makes a straight line with one of them."
        },
        {
         "w": "$180 - 62 = 118$",
         "r": "Take $62$ from a straight angle.",
         "m": "M1"
        },
        {
         "w": "Both are $118^\\circ$",
         "r": "They are vertical to each other.",
         "m": "A1",
         "rules": [
          [
           "Angles on a straight line",
           "angles side by side on a straight line add to $180^\\circ$",
           "$62^\\circ$ and $118^\\circ$"
          ]
         ],
         "y": "A straight line is half of a full turn of $360^\\circ$."
        },
        {
         "k": "All four angles make $62 + 118 + 62 + 118 = 360$."
        }
       ],
       "ans": "$118^\\circ$ each"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Complementary and supplementary angles",
   "skills": "Complementary and supplementary angles",
   "topic": "Angles and scale",
   "uses": [
    1
   ],
   "goal": "Pairs that add to a right angle or to a straight line.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g7-p2-m1",
     "type": "mcq",
     "kind": "Complement",
     "stem": "What is the complement of a $37^\\circ$ angle?",
     "opts": [
      {
       "t": "$63^\\circ$",
       "fb": "Subtract carefully from $90$.",
       "ok": false,
       "y": "Slipped in the subtraction."
      },
      {
       "t": "$143^\\circ$",
       "fb": "That is the supplement.",
       "ok": false,
       "y": "Used $180^\\circ$."
      },
      {
       "t": "$37^\\circ$",
       "fb": "A complement need not be equal.",
       "ok": false,
       "y": "Copied the angle."
      },
      {
       "t": "$53^\\circ$",
       "fb": "$90 - 37 = 53$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Complementary angles add to $90^\\circ$."
      },
      {
       "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 2.396,1.805 | arr 0,0 0,3 | dot 0,0 | ang 0,0 3,0 2.396,1.805 37° | ang 0,0 2.396,1.805 0,3 ? | rt 0,0 3,0 0,3]]",
       "c": "Complementary angles fit together to make a right angle."
      },
      {
       "w": "$90 - 37 = 53$",
       "r": "Subtract from a right angle.",
       "rules": [
        [
         "Complementary angles",
         "two angles that add to $90^\\circ$",
         "$37^\\circ$ and $53^\\circ$"
        ]
       ],
       "y": "Together they fill a right angle."
      },
      {
       "k": "Together they make a square corner."
      }
     ],
     "marks": 1
    },
    {
     "id": "g7-p2-m2",
     "type": "mcq",
     "kind": "Supplement",
     "stem": "What is the supplement of a $37^\\circ$ angle?",
     "opts": [
      {
       "t": "$323^\\circ$",
       "fb": "That is what is left of a full turn.",
       "ok": false,
       "y": "Used $360^\\circ$."
      },
      {
       "t": "$153^\\circ$",
       "fb": "Check the tens.",
       "ok": false,
       "y": "Slipped in the subtraction."
      },
      {
       "t": "$53^\\circ$",
       "fb": "That is the complement.",
       "ok": false,
       "y": "Used $90^\\circ$."
      },
      {
       "t": "$143^\\circ$",
       "fb": "$180 - 37 = 143$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Supplementary angles add to $180^\\circ$."
      },
      {
       "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 2.396,1.805 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 2.396,1.805 37° | ang 0,0 2.396,1.805 -3,0 ?]]",
       "c": "Supplementary angles fit together to make a straight line."
      },
      {
       "w": "$180 - 37 = 143$",
       "r": "Subtract from a straight angle.",
       "rules": [
        [
         "Supplementary angles",
         "two angles that add to $180^\\circ$",
         "$37^\\circ$ and $143^\\circ$"
        ]
       ],
       "y": "Together they fill a straight angle."
      },
      {
       "k": "Adding $37$ back gives a straight line."
      }
     ],
     "marks": 1
    },
    {
     "id": "g7-p2-m3",
     "type": "mcq",
     "kind": "Which pair",
     "stem": "Which pair of angles is complementary?",
     "opts": [
      {
       "t": "$45^\\circ$ and $55^\\circ$",
       "fb": "The sum is $100^\\circ$.",
       "ok": false,
       "y": "Added wrongly."
      },
      {
       "t": "$90^\\circ$ and $90^\\circ$",
       "fb": "That is a supplementary pair.",
       "ok": false,
       "y": "Took each right angle for the sum."
      },
      {
       "t": "$28^\\circ$ and $62^\\circ$",
       "fb": "They add to $90^\\circ$.",
       "ok": true
      },
      {
       "t": "$28^\\circ$ and $152^\\circ$",
       "fb": "These add to $180^\\circ$.",
       "ok": false,
       "y": "Mixed up the two names."
      }
     ],
     "sol": [
      {
       "p": "Add each pair and look for $90$."
      },
      {
       "w": "$28 + 62 = 90$",
       "r": "Test the sum.",
       "rules": [
        [
         "Complementary angles",
         "two angles that add to $90^\\circ$",
         "$28^\\circ$ and $62^\\circ$"
        ]
       ],
       "y": "Together they fill a right angle."
      },
      {
       "k": "Each is less than a right angle, as a complement must be."
      }
     ],
     "marks": 1
    },
    {
     "id": "g7-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Name and find",
     "stem": "",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Are $71^\\circ$ and $109^\\circ$ complementary, supplementary or neither?",
       "sol": [
        {
         "p": "Add them."
        },
        {
         "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 0.977,2.837 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 0.977,2.837 71° | ang 0,0 0.977,2.837 -3,0 109°]]",
         "c": "The two angles make a straight line."
        },
        {
         "w": "$71 + 109 = 180$, so supplementary",
         "r": "Name the pair from the sum.",
         "m": "A1",
         "rules": [
          [
           "Supplementary angles",
           "two angles that add to $180^\\circ$",
           "$71^\\circ$ and $109^\\circ$"
          ]
         ],
         "y": "Together they fill a straight angle."
        },
        {
         "k": "A straight line could be split into these two parts."
        }
       ],
       "ans": "Supplementary"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "An angle is $5$ times its complement. Find the angle.",
       "sol": [
        {
         "p": "Let $c$ be the complement, so the angle is $5c$."
        },
        {
         "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 0.776,2.898 | arr 0,0 0,3 | dot 0,0 | ang 0,0 3,0 0.776,2.898 5c | ang 0,0 0.776,2.898 0,3 c | rt 0,0 3,0 0,3]]",
         "c": "Let $c$ be the complement. The angle is $5c$, and together they make a right angle."
        },
        {
         "w": "$c + 5c = 90$",
         "r": "Add the pair.",
         "m": "M1"
        },
        {
         "w": "$c = 15$, so the angle is $75^\\circ$",
         "r": "Solve and multiply by $5$.",
         "m": "A1",
         "rules": [
          [
           "Complementary angles",
           "two angles that add to $90^\\circ$",
           "$c^\\circ$ and $5c^\\circ$"
          ]
         ],
         "y": "Together they fill a right angle."
        },
        {
         "k": "$75$ and $15$ fit, and $75 = 5 \\times 15$."
        }
       ],
       "ans": "$75^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "g7-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A ratio of angles",
     "stem": "Two complementary angles are in the ratio $2 : 3$.",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find both angles.",
       "sol": [
        {
         "p": "The ratio gives $5$ equal parts that fill $90^\\circ$."
        },
        {
         "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 2.427,1.763 | arr 0,0 0,3 | dot 0,0 | ang 0,0 3,0 2.427,1.763 2k | ang 0,0 2.427,1.763 0,3 3k | rt 0,0 3,0 0,3]]",
         "c": "Let $k$ be one part of the ratio."
        },
        {
         "w": "$2k + 3k = 90$",
         "r": "Write the angles with $k$ for one part.",
         "m": "M1"
        },
        {
         "w": "$k = 18$",
         "r": "Divide by $5$.",
         "m": "M1"
        },
        {
         "w": "$36^\\circ$ and $54^\\circ$",
         "r": "Multiply each ratio number by $18$.",
         "m": "A1",
         "rules": [
          [
           "Complementary angles",
           "two angles that add to $90^\\circ$",
           "$2k$ and $3k$"
          ]
         ],
         "y": "Together they fill a right angle."
        },
        {
         "k": "The ratio $36 : 54$ reduces to $2 : 3$."
        }
       ],
       "ans": "$36^\\circ$, $54^\\circ$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What is the supplement of the smaller angle?",
       "sol": [
        {
         "p": "Subtract from $180^\\circ$."
        },
        {
         "w": "$180 - 36 = 144^\\circ$",
         "r": "Find the supplement.",
         "m": "A1",
         "rules": [
          [
           "Supplementary angles",
           "two angles that add to $180^\\circ$",
           "$36^\\circ$ and $144^\\circ$"
          ]
         ],
         "y": "Together they fill a straight angle."
        },
        {
         "k": "Adding $36$ and $144$ makes a straight angle."
        }
       ],
       "ans": "$144^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "g7-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two conditions",
     "stem": "The supplement of an angle is $30^\\circ$ more than twice the angle.",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the angle.",
       "sol": [
        {
         "p": "Let $a$ be the angle; its supplement is $180 - a$."
        },
        {
         "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 1.928,2.298 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 1.928,2.298 a | ang 0,0 1.928,2.298 -3,0 2a + 30]]",
         "c": "Let $a$ be the angle. The angle and its supplement make a straight line."
        },
        {
         "w": "$180 - a = 2a + 30$",
         "r": "Write the sentence as an equation.",
         "m": "M1"
        },
        {
         "w": "$150 = 3a$",
         "r": "Collect like terms.",
         "m": "M1"
        },
        {
         "w": "$a = 50$",
         "r": "Divide by $3$.",
         "m": "A1",
         "rules": [
          [
           "Supplementary angles",
           "two angles that add to $180^\\circ$",
           "$a^\\circ$ and $(180 - a)^\\circ$"
          ]
         ],
         "y": "Together they fill a straight angle."
        },
        {
         "k": "The supplement is $130$, and $2 \\times 50 + 30 = 130$."
        }
       ],
       "ans": "$50^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the complement of this angle.",
       "sol": [
        {
         "p": "Take the angle from $90$."
        },
        {
         "w": "$90 - 50$",
         "r": "Subtract from a right angle.",
         "m": "M1",
         "rules": [
          [
           "Complementary angles",
           "two angles that add to $90^\\circ$",
           "$50^\\circ$ and $40^\\circ$"
          ]
         ],
         "y": "Together they fill a right angle."
        },
        {
         "w": "$40^\\circ$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "$50$ and $40$ add to a right angle."
        }
       ],
       "ans": "$40^\\circ$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "Triangles",
   "skills": "Angle sum and classifying triangles",
   "topic": "Angles and scale",
   "uses": [
    2
   ],
   "goal": "Find a missing angle and name the triangle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g7-p3-m1",
     "type": "mcq",
     "kind": "Missing angle",
     "stem": "Find $x$.\n\n[[geo auto | poly 0,0 6,0 4.19,4.49 | ang 0,0 6,0 4.19,4.49 47° | ang 6,0 4.19,4.49 0,0 68° | ang 4.19,4.49 0,0 6,0 x°]]",
     "opts": [
      {
       "t": "$245$",
       "fb": "A triangle holds $180^\\circ$, not $360^\\circ$.",
       "ok": false,
       "y": "Used a full turn."
      },
      {
       "t": "$115$",
       "fb": "That is $47 + 68$.",
       "ok": false,
       "y": "Added without subtracting from $180$."
      },
      {
       "t": "$75$",
       "fb": "Check the subtraction.",
       "ok": false,
       "y": "Made an arithmetic slip."
      },
      {
       "t": "$65$",
       "fb": "$180 - 47 - 68 = 65$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The three angles of a triangle add to $180^\\circ$."
      },
      {
       "w": "$x = 180 - 47 - 68 = 65$",
       "r": "Take the two known angles from $180$.",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "$47^\\circ$, $68^\\circ$, $x^\\circ$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "k": "Adding the answer to the two given angles fills the triangle's $180^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g7-p3-m2",
     "type": "mcq",
     "kind": "By sides",
     "stem": "A triangle has sides $5$ cm, $5$ cm and $8$ cm. How is it named by its sides?",
     "opts": [
      {
       "t": "Right",
       "fb": "That name is about angles, and this has no right angle.",
       "ok": false,
       "y": "Named by angles instead."
      },
      {
       "t": "Equilateral",
       "fb": "All three sides would need to match.",
       "ok": false,
       "y": "Took two equal sides as three."
      },
      {
       "t": "Scalene",
       "fb": "A scalene triangle has no equal sides.",
       "ok": false,
       "y": "Ignored the pair of equal sides."
      },
      {
       "t": "Isosceles",
       "fb": "Two sides are equal.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Count the equal sides."
      },
      {
       "f": "[[geo auto 210 130 | poly 0,0 8,0 4,3 | side 8,0 0,0 8 cm | side 4,3 8,0 5 cm | side 0,0 4,3 5 cm | tick 0,0 4,3 1 | tick 8,0 4,3 1]]",
       "c": "The marks show the two equal sides."
      },
      {
       "w": "Two equal sides, so isosceles",
       "r": "Name the triangle.",
       "rules": [
        [
         "Triangle names",
         "by sides: equilateral, isosceles, scalene; by angles: acute, right, obtuse",
         "sides $5$, $5$, $8$"
        ]
       ],
       "y": "One name says how many sides match and the other says how large the biggest angle is."
      },
      {
       "k": "The check $5 + 5 > 8$ shows the triangle closes."
      }
     ],
     "marks": 1
    },
    {
     "id": "g7-p3-m3",
     "type": "mcq",
     "kind": "By angles",
     "stem": "A triangle has angles $20^\\circ$, $70^\\circ$ and $90^\\circ$. Which description fits?",
     "opts": [
      {
       "t": "Right isosceles",
       "fb": "Equal sides need equal angles.",
       "ok": false,
       "y": "Assumed two equal angles."
      },
      {
       "t": "Right scalene",
       "fb": "One right angle and three different angles.",
       "ok": true
      },
      {
       "t": "Obtuse scalene",
       "fb": "No angle is more than $90^\\circ$.",
       "ok": false,
       "y": "Took $90^\\circ$ as obtuse."
      },
      {
       "t": "Acute scalene",
       "fb": "An angle of $90^\\circ$ is not acute.",
       "ok": false,
       "y": "Missed the right angle."
      }
     ],
     "sol": [
      {
       "p": "Look at the largest angle and whether any two match."
      },
      {
       "f": "[[geo auto 210 130 | poly 0,0 8.24,0 0,3 | rt 0,0 8.24,0 0,3 | ang 8.24,0 0,3 0,0 20° | ang 0,3 0,0 8.24,0 70°]]",
       "c": ""
      },
      {
       "w": "Largest is $90$ and all differ",
       "r": "Name it.",
       "rules": [
        [
         "Triangle names",
         "by sides: equilateral, isosceles, scalene; by angles: acute, right, obtuse",
         "angles $20$, $70$, $90$"
        ]
       ],
       "y": "One name says how many sides match and the other says how large the biggest angle is."
      },
      {
       "k": "Different angles mean different side lengths."
      }
     ],
     "marks": 1
    },
    {
     "id": "g7-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "An isosceles triangle",
     "stem": "The marked angles of this isosceles triangle are equal.\n\n[[geo auto | poly 0,0 6,0 3,7.43 | ang 0,0 6,0 3,7.43 x° | ang 6,0 3,7.43 0,0 x° | ang 3,7.43 0,0 6,0 44°]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $x$.",
       "sol": [
        {
         "p": "Two equal angles share what is left after $44^\\circ$."
        },
        {
         "w": "$2x + 44 = 180$",
         "r": "Add the three angles.",
         "m": "M1"
        },
        {
         "w": "$x = 68$",
         "r": "Subtract $44$ and halve.",
         "m": "A1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "$x^\\circ$, $x^\\circ$, $44^\\circ$"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "k": "Two base angles of $68$ with the top angle make a full triangle."
        }
       ],
       "ans": "$x = 68$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Classify the triangle by its angles and sides.",
       "sol": [
        {
         "p": "All three angles are under $90^\\circ$ and two match."
        },
        {
         "w": "Acute isosceles",
         "r": "Name it.",
         "m": "A1",
         "rules": [
          [
           "Triangle names",
           "by sides: equilateral, isosceles, scalene; by angles: acute, right, obtuse",
           "angles $68$, $68$, $44$"
          ]
         ],
         "y": "One name says how many sides match and the other says how large the biggest angle is."
        },
        {
         "k": "Equal angles sit opposite equal sides."
        }
       ],
       "ans": "Acute isosceles"
      }
     ],
     "marks": 3
    },
    {
     "id": "g7-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Angles in steps",
     "stem": "A triangle has angles $a^\\circ$, $(a + 20)^\\circ$ and $(a + 40)^\\circ$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the three angles.",
       "sol": [
        {
         "p": "Add the angles and set the total to $180$."
        },
        {
         "f": "[[geo auto 240 170 | poly 0,0 7,0 2.28,3.95 | ang 7,0 2.28,3.95 0,0 a | ang 0,0 7,0 2.28,3.95 a+20 | ang 2.28,3.95 0,0 7,0 a+40]]",
         "c": "Write the angles in a triangle. They must add to $180^\\circ$."
        },
        {
         "w": "$3a + 60 = 180$",
         "r": "Combine the three angles.",
         "m": "M1"
        },
        {
         "w": "$a = 40$",
         "r": "Subtract $60$ and divide by $3$.",
         "m": "M1"
        },
        {
         "w": "$40^\\circ, 60^\\circ, 80^\\circ$",
         "r": "Add the steps back.",
         "m": "A1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "$a^\\circ$, $(a+20)^\\circ$, $(a+40)^\\circ$"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "k": "The three add to $180$."
        }
       ],
       "ans": "$40^\\circ$, $60^\\circ$, $80^\\circ$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Classify the triangle.",
       "sol": [
        {
         "p": "All angles are below $90^\\circ$ and no two match."
        },
        {
         "w": "Acute scalene",
         "r": "Name it.",
         "m": "A1",
         "rules": [
          [
           "Triangle names",
           "by sides: equilateral, isosceles, scalene; by angles: acute, right, obtuse",
           "$40$, $60$, $80$"
          ]
         ],
         "y": "One name says how many sides match and the other says how large the biggest angle is."
        },
        {
         "k": "The largest angle is $80$, short of a right angle."
        }
       ],
       "ans": "Acute scalene"
      }
     ],
     "marks": 4
    },
    {
     "id": "g7-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two possible triangles",
     "stem": "An isosceles triangle has one angle of $50^\\circ$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find all the possible sets of angles.",
       "sol": [
        {
         "p": "The $50^\\circ$ could be one of the equal angles or the odd one."
        },
        {
         "f": "[[geo auto 380 220 | poly 0,0 4,0 2.000,4.289 | tick 0,0 2.000,4.289 1 | tick 4,0 2.000,4.289 1 | ang 0,0 4,0 2.000,4.289 ? | ang 4,0 2.000,4.289 0,0 ? | ang 2.000,4.289 0,0 4,0 50° | poly 6.5,0 12.5,0 9.500,3.575 | tick 6.5,0 9.500,3.575 1 | tick 12.5,0 9.500,3.575 1 | ang 6.5,0 12.5,0 9.500,3.575 50° | ang 12.5,0 9.500,3.575 6.5,0 50° | ang 9.500,3.575 6.5,0 12.5,0 ?]]",
         "c": "The equal sides are marked. The $50^\\circ$ can be between them (left) or at the end of one (right)."
        },
        {
         "w": "If $50^\\circ$ is the odd one: $65^\\circ, 65^\\circ, 50^\\circ$",
         "r": "Share the rest equally.",
         "m": "M1"
        },
        {
         "w": "If $50^\\circ$ is one of the pair: $50^\\circ, 50^\\circ, 80^\\circ$",
         "r": "Take both from $180$.",
         "m": "M1"
        },
        {
         "w": "Two triangles",
         "r": "State both answers.",
         "m": "A1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "each set totals $180$"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "k": "Both sets have two equal angles and include $50^\\circ$."
        }
       ],
       "ans": "$(50, 65, 65)$ or $(50, 50, 80)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Why can an isosceles triangle not have two angles of $100^\\circ$?",
       "sol": [
        {
         "p": "Add the two large angles."
        },
        {
         "w": "$100 + 100 = 200$",
         "r": "Find the sum of the two.",
         "m": "M1"
        },
        {
         "w": "More than $180^\\circ$ is impossible",
         "r": "Compare with the total.",
         "m": "R1"
        },
        {
         "k": "Even one more angle would push the total higher."
        }
       ],
       "ans": "The sum already passes $180^\\circ$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Quadrilaterals",
   "skills": "Angles and names of quadrilaterals",
   "topic": "Angles and scale",
   "uses": [
    3
   ],
   "goal": "Use the four-angle total and name the shape.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g7-p4-m1",
     "type": "mcq",
     "kind": "Total",
     "stem": "What is the sum of the angles of any quadrilateral?",
     "opts": [
      {
       "t": "$180^\\circ$",
       "fb": "That is one triangle.",
       "ok": false,
       "y": "Used the triangle total."
      },
      {
       "t": "$90^\\circ$",
       "fb": "That is one right angle.",
       "ok": false,
       "y": "Took one angle for the total."
      },
      {
       "t": "$540^\\circ$",
       "fb": "That is a pentagon.",
       "ok": false,
       "y": "Added one triangle too many."
      },
      {
       "t": "$360^\\circ$",
       "fb": "A diagonal splits it into two triangles.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Split the shape into triangles."
      },
      {
       "f": "[[geo auto 210 150 | poly 0,0 6,0 7,3.6 1,4.2 | dash 0,0 7,3.6 | name 4.6,1.1 180° | name 2.5,2.7 180°]]",
       "c": "A diagonal cuts any quadrilateral into two triangles."
      },
      {
       "w": "$2 \\times 180 = 360$",
       "r": "Count the two triangles.",
       "rules": [
        [
         "Angle sum of a quadrilateral",
         "$A + B + C + D = 360^\\circ$",
         "any four-sided shape"
        ]
       ],
       "y": "One diagonal cuts the shape into two triangles, and each holds $180^\\circ$."
      },
      {
       "k": "A rectangle has four right angles, and $4 \\times 90 = 360$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g7-p4-m2",
     "type": "mcq",
     "kind": "Name",
     "stem": "Which quadrilateral has four right angles and four equal sides?",
     "opts": [
      {
       "t": "Rhombus",
       "fb": "A rhombus need not have right angles.",
       "ok": false,
       "y": "Checked only the sides."
      },
      {
       "t": "Trapezoid",
       "fb": "It has only one pair of parallel sides.",
       "ok": false,
       "y": "Picked an unrelated shape."
      },
      {
       "t": "Square",
       "fb": "It meets both conditions.",
       "ok": true
      },
      {
       "t": "Rectangle",
       "fb": "A rectangle need not have equal sides.",
       "ok": false,
       "y": "Checked only the angles."
      }
     ],
     "sol": [
      {
       "p": "Test both the angle and side conditions."
      },
      {
       "f": "[[geo auto 140 140 | poly 0,0 4,0 4,4 0,4 | rt 0,0 4,0 0,4 | rt 4,0 4,4 0,0 | rt 4,4 0,4 4,0 | rt 0,4 0,0 4,4 | tick 0,0 4,0 1 | tick 4,0 4,4 1 | tick 4,4 0,4 1 | tick 0,4 0,0 1]]",
       "c": ""
      },
      {
       "w": "Square",
       "r": "It is the only one with both.",
       "rules": [
        [
         "Quadrilateral names",
         "parallelogram: two pairs of parallel sides; trapezoid: one pair; rhombus: four equal sides; rectangle: four right angles; square: both",
         "four right angles and four equal sides"
        ]
       ],
       "y": "Each name adds a condition, so one shape can carry several names."
      },
      {
       "k": "A square is also a rectangle and a rhombus."
      }
     ],
     "marks": 1
    },
    {
     "id": "g7-p4-m3",
     "type": "mcq",
     "kind": "Parallelogram",
     "stem": "A parallelogram has one angle of $65^\\circ$. What is the size of a neighbouring angle?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$115^\\circ$",
       "fb": "Neighbouring angles of a parallelogram add to $180^\\circ$.",
       "ok": true
      },
      {
       "t": "$65^\\circ$",
       "fb": "Opposite angles are equal, neighbours are not.",
       "ok": false,
       "y": "Used the opposite angle."
      },
      {
       "t": "$295^\\circ$",
       "fb": "That goes round a full turn.",
       "ok": false,
       "y": "Used $360$."
      },
      {
       "t": "$25^\\circ$",
       "fb": "The pair makes a straight angle, not a right angle.",
       "ok": false,
       "y": "Took the complement."
      }
     ],
     "sol": [
      {
       "p": "Parallel sides make the angles next to each other supplementary."
      },
      {
       "f": "[[geo auto 280 150 | poly 0,0 5,0 6.17,2.5 1.17,2.5 | para 0,0 5,0 | para 1.17,2.5 6.17,2.5 | ang 0,0 5,0 1.17,2.5 65° | ang 5,0 6.17,2.5 0,0 ?]]",
       "c": "The two angles are inside a pair of parallel sides, so together they make $180^\\circ$."
      },
      {
       "w": "$180 - 65 = 115$",
       "r": "Subtract from $180$.",
       "rules": [
        [
         "Supplementary angles",
         "two angles that add to $180^\\circ$",
         "neighbours in a parallelogram"
        ]
       ],
       "y": "Together they fill a straight angle."
      },
      {
       "k": "The four angles $65, 115, 65, 115$ make $360$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g7-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "The fourth angle",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $x$.\n\n[[geo auto | poly 0,0 6,0 6.33,3.72 0.28,3.19 | ang 0,0 6,0 0.28,3.19 85° | ang 6,0 6.33,3.72 0,0 95° | ang 6.33,3.72 0.28,3.19 6,0 x° | ang 0.28,3.19 0,0 6.33,3.72 100°]]",
       "sol": [
        {
         "p": "The four angles add to $360^\\circ$."
        },
        {
         "w": "$x = 360 - 85 - 95 - 100$",
         "r": "Take the three from the total.",
         "m": "M1",
         "rules": [
          [
           "Angle sum of a quadrilateral",
           "$A + B + C + D = 360^\\circ$",
           "$85$, $95$, $x$, $100$"
          ]
         ],
         "y": "One diagonal cuts the shape into two triangles, and each holds $180^\\circ$."
        },
        {
         "w": "$x = 80$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "All four angles, with $80$ included, close up to $360^\\circ$."
        }
       ],
       "ans": "$x = 80$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What is a quadrilateral with four equal sides and no right angle called?",
       "sol": [
        {
         "p": "Think of a square pushed over."
        },
        {
         "w": "A rhombus",
         "r": "Name it.",
         "m": "A1",
         "rules": [
          [
           "Quadrilateral names",
           "parallelogram: two pairs of parallel sides; trapezoid: one pair; rhombus: four equal sides; rectangle: four right angles; square: both",
           "four equal sides"
          ]
         ],
         "y": "Each name adds a condition, so one shape can carry several names."
        },
        {
         "k": "A diamond playing-card shape is one."
        }
       ],
       "ans": "Rhombus"
      }
     ],
     "marks": 3
    },
    {
     "id": "g7-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A trapezoid",
     "stem": "The top and bottom sides of this trapezoid are parallel.\n\n[[geo auto | poly 0,0 7,0 5,2.85 0.93,2.85 | ang 0,0 7,0 0.93,2.85 72° | ang 7,0 5,2.85 0,0 55° | ang 5,2.85 0.93,2.85 7,0 x° | ang 0.93,2.85 0,0 5,2.85 y°]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $x$ and $y$.",
       "sol": [
        {
         "p": "Each slanted side joins two angles that add to $180^\\circ$."
        },
        {
         "w": "$x = 180 - 55 = 125$",
         "r": "Use the right-hand side.",
         "m": "M1"
        },
        {
         "w": "$y = 180 - 72 = 108$",
         "r": "Use the left-hand side.",
         "m": "M1"
        },
        {
         "w": "Both found",
         "r": "State the pair.",
         "m": "A1",
         "rules": [
          [
           "Supplementary angles",
           "two angles that add to $180^\\circ$",
           "angles on the same slanted side"
          ]
         ],
         "y": "Together they fill a straight angle."
        },
        {
         "k": "The total $72 + 55 + 125 + 108$ is $360$."
        }
       ],
       "ans": "$x = 125$, $y = 108$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Which side pairs are parallel?",
       "sol": [
        {
         "p": "A trapezoid has one pair."
        },
        {
         "w": "Only the top and bottom",
         "r": "Name the parallel pair.",
         "m": "A1",
         "rules": [
          [
           "Quadrilateral names",
           "parallelogram: two pairs of parallel sides; trapezoid: one pair; rhombus: four equal sides; rectangle: four right angles; square: both",
           "exactly one pair of parallel sides"
          ]
         ],
         "y": "Each name adds a condition, so one shape can carry several names."
        },
        {
         "k": "The slanted sides lean towards each other."
        }
       ],
       "ans": "The top and bottom"
      }
     ],
     "marks": 4
    },
    {
     "id": "g7-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Algebraic angles",
     "stem": "A quadrilateral has angles $k$, $2k$, $3k - 10$ and $k + 20$ degrees.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the four angles.",
       "sol": [
        {
         "p": "All four add to $360$."
        },
        {
         "f": "[[geo auto 240 180 | poly 0,0 7,0 5,3.46 1.6,5.6 | name 1.3,0.9 k | name 5.7,0.6 2k | name 4.2,3 3k − 10 | name 2.2,4.3 k + 20]]",
         "c": "Label the four angles. They must add to $360^\\circ$. Not to scale."
        },
        {
         "w": "$7k + 10 = 360$",
         "r": "Combine like terms.",
         "m": "M1"
        },
        {
         "w": "$k = 50$",
         "r": "Subtract $10$ and divide by $7$.",
         "m": "M1"
        },
        {
         "w": "$50^\\circ, 100^\\circ, 140^\\circ, 70^\\circ$",
         "r": "Put $k$ back.",
         "m": "A1",
         "rules": [
          [
           "Angle sum of a quadrilateral",
           "$A + B + C + D = 360^\\circ$",
           "the four expressions"
          ]
         ],
         "y": "One diagonal cuts the shape into two triangles, and each holds $180^\\circ$."
        },
        {
         "k": "Adding the four sizes returns a complete turn of $360^\\circ$."
        }
       ],
       "ans": "$50^\\circ$, $100^\\circ$, $140^\\circ$, $70^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Could this be a parallelogram? Explain.",
       "sol": [
        {
         "p": "Opposite angles of a parallelogram are equal in pairs."
        },
        {
         "w": "No two pairs match",
         "r": "Compare the angles.",
         "m": "M1"
        },
        {
         "w": "So it is not a parallelogram",
         "r": "Give the conclusion.",
         "m": "R1",
         "rules": [
          [
           "Quadrilateral names",
           "parallelogram: two pairs of parallel sides; trapezoid: one pair; rhombus: four equal sides; rectangle: four right angles; square: both",
           "a parallelogram has two pairs of equal angles"
          ]
         ],
         "y": "Each name adds a condition, so one shape can carry several names."
        },
        {
         "k": "The four sizes are all different."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Scale drawings",
   "skills": "Scale drawings and scale factors",
   "topic": "Angles and scale",
   "uses": [
    3
   ],
   "goal": "Use a scale to move between a drawing and real life.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g7-p5-m1",
     "type": "mcq",
     "kind": "Map",
     "stem": "On a map, $1$ cm stands for $5$ km. Two places are $7$ cm apart on the map. How far apart are they?",
     "opts": [
      {
       "t": "$1.4$ km",
       "fb": "Each centimeter stands for more than one kilometer.",
       "ok": false,
       "y": "Divided instead of multiplying."
      },
      {
       "t": "$12$ km",
       "fb": "A scale multiplies.",
       "ok": false,
       "y": "Added the two numbers."
      },
      {
       "t": "$7$ km",
       "fb": "The scale changes the number.",
       "ok": false,
       "y": "Ignored the scale."
      },
      {
       "t": "$35$ km",
       "fb": "$7 \\times 5 = 35$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Each centimeter is worth $5$ km."
      },
      {
       "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 1.714,-0.18 1.714,0.18 | seg 1.714,1.02 1.714,1.38 | name 1.714,1.9 1 | name 1.714,-0.7 5 | seg 3.429,-0.18 3.429,0.18 | seg 3.429,1.02 3.429,1.38 | seg 5.143,-0.18 5.143,0.18 | seg 5.143,1.02 5.143,1.38 | seg 6.857,-0.18 6.857,0.18 | seg 6.857,1.02 6.857,1.38 | seg 8.571,-0.18 8.571,0.18 | seg 8.571,1.02 8.571,1.38 | seg 10.286,-0.18 10.286,0.18 | seg 10.286,1.02 10.286,1.38 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 7 | name 12,-0.7 ? | name -2.03,1.2 map (cm) | name -2.03,0 real (km)]]",
       "c": ""
      },
      {
       "w": "$7 \\times 5 = 35$",
       "r": "Multiply.",
       "rules": [
        [
         "Scale",
         "$\\text{drawing} : \\text{actual}$, the same factor for every length; areas change by the factor squared",
         "$1$ cm to $5$ km"
        ]
       ],
       "y": "A scale drawing keeps the shape, so every length is multiplied by one number, and an area uses two lengths."
      },
      {
       "k": "Halfway, $3.5$ cm stands for $17.5$ km."
      }
     ],
     "marks": 1
    },
    {
     "id": "g7-p5-m2",
     "type": "mcq",
     "kind": "Model",
     "stem": "A model has scale $1 : 50$ and is $12$ cm long. How long is the real object?",
     "hint": "units",
     "opts": [
      {
       "t": "$600$ m",
       "fb": "Change centimeters to meters.",
       "ok": false,
       "y": "Kept the number and changed the unit."
      },
      {
       "t": "$6$ m",
       "fb": "$12 \\times 50 = 600$ cm.",
       "ok": true
      },
      {
       "t": "$62$ cm",
       "fb": "A scale multiplies.",
       "ok": false,
       "y": "Added $50$."
      },
      {
       "t": "$0.24$ cm",
       "fb": "The real object is larger than the model.",
       "ok": false,
       "y": "Divided by $50$."
      }
     ],
     "sol": [
      {
       "p": "Multiply the model length by $50$, then change units."
      },
      {
       "w": "$12 \\times 50 = 600$ cm $= 6$ m",
       "r": "Multiply and convert.",
       "rules": [
        [
         "Scale",
         "$\\text{drawing} : \\text{actual}$, the same factor for every length; areas change by the factor squared",
         "$1 : 50$"
        ]
       ],
       "y": "A scale drawing keeps the shape, so every length is multiplied by one number, and an area uses two lengths."
      },
      {
       "k": "A $6$ m object shrunk fifty times is $12$ cm."
      }
     ],
     "marks": 1
    },
    {
     "id": "g7-p5-m3",
     "type": "mcq",
     "kind": "Area",
     "stem": "A drawing is enlarged so that every length is $3$ times as long. How many times as large is the area?",
     "opts": [
      {
       "t": "$6$",
       "fb": "The two factors multiply.",
       "ok": false,
       "y": "Added $3$ and $3$."
      },
      {
       "t": "$3$",
       "fb": "That is the change in length.",
       "ok": false,
       "y": "Scaled area like a length."
      },
      {
       "t": "$27$",
       "fb": "That is for volume.",
       "ok": false,
       "y": "Used the cube."
      },
      {
       "t": "$9$",
       "fb": "Both directions triple.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Area uses two lengths."
      },
      {
       "f": "[[geo auto 190 150 | poly -3,0 -1,0 -1,2 -3,2 | part 0,0 2,0 2,2 0,2 | poly 0,2 2,2 2,4 0,4 | poly 0,4 2,4 2,6 0,6 | poly 2,0 4,0 4,2 2,2 | poly 2,2 4,2 4,4 2,4 | poly 2,4 4,4 4,6 2,6 | poly 4,0 6,0 6,2 4,2 | poly 4,2 6,2 6,4 4,4 | poly 4,4 6,4 6,6 4,6]]",
       "c": "Three rows of three small squares fill the enlarged square."
      },
      {
       "w": "$3 \\times 3 = 9$",
       "r": "Multiply the two length factors.",
       "rules": [
        [
         "Scale",
         "$\\text{drawing} : \\text{actual}$, the same factor for every length; areas change by the factor squared",
         "length factor $3$, so area factor $3^2$"
        ]
       ],
       "y": "A scale drawing keeps the shape, so every length is multiplied by one number, and an area uses two lengths."
      },
      {
       "k": "A $1 \\times 1$ square becomes $3 \\times 3$, holding nine unit squares."
      }
     ],
     "marks": 1
    },
    {
     "id": "g7-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A room plan",
     "stem": "The plan of a room uses $1$ cm to $2$ m.\n\n[[geo auto | poly 0,0 4.5,0 4.5,3 0,3 | side 0,0 4.5,0 4.5 cm | side 4.5,0 4.5,3 3 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the real length and width.",
       "sol": [
        {
         "p": "Multiply each drawing length by $2$."
        },
        {
         "w": "$4.5 \\times 2 = 9$ m",
         "r": "Convert the length.",
         "m": "M1"
        },
        {
         "w": "$3 \\times 2 = 6$ m",
         "r": "Convert the width.",
         "m": "A1",
         "rules": [
          [
           "Scale",
           "$\\text{drawing} : \\text{actual}$, the same factor for every length; areas change by the factor squared",
           "$1$ cm to $2$ m"
          ]
         ],
         "y": "A scale drawing keeps the shape, so every length is multiplied by one number, and an area uses two lengths."
        },
        {
         "k": "The real room keeps the same shape, three to two."
        }
       ],
       "ans": "$9$ m by $6$ m"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the real floor area.",
       "sol": [
        {
         "p": "Multiply the real sides."
        },
        {
         "f": "[[geo auto 210 150 | poly 0,0 9,0 9,6 0,6 | side 9,0 0,0 9 m | side 9,6 9,0 6 m]]",
         "c": "The real room."
        },
        {
         "w": "$9 \\times 6 = 54$ m²",
         "r": "Find the area.",
         "m": "A1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$l = 9$, $w = 6$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "k": "The drawing area $13.5$ cm² times $4$ gives $54$."
        }
       ],
       "ans": "$54$ m²"
      }
     ],
     "marks": 3
    },
    {
     "id": "g7-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Three towns",
     "stem": "Two towns that are $18$ km apart are $6$ cm apart on a map.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the scale of the map.",
       "sol": [
        {
         "p": "Divide the real distance by the map distance."
        },
        {
         "w": "$18 \\div 6 = 3$",
         "r": "Find the kilometers for one centimeter.",
         "m": "M1"
        },
        {
         "w": "$1$ cm to $3$ km",
         "r": "Write the scale.",
         "m": "A1",
         "rules": [
          [
           "Scale",
           "$\\text{drawing} : \\text{actual}$, the same factor for every length; areas change by the factor squared",
           "$6$ cm stands for $18$ km"
          ]
         ],
         "y": "A scale drawing keeps the shape, so every length is multiplied by one number, and an area uses two lengths."
        },
        {
         "k": "Six centimeters at $3$ km each gives $18$ km."
        }
       ],
       "ans": "$1$ cm : $3$ km"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A third town is $10.5$ km away. How far apart are they on the map?",
       "sol": [
        {
         "p": "Divide the real distance by $3$."
        },
        {
         "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 2,-0.18 2,0.18 | seg 2,1.02 2,1.38 | name 2,1.9 1 | name 2,-0.7 3 | seg 7,-0.18 7,0.18 | seg 7,1.02 7,1.38 | name 7,1.9 ? | name 7,-0.7 10.5 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 6 | name 12,-0.7 18 | name -2.03,1.2 map (cm) | name -2.03,0 real (km)]]",
         "c": ""
        },
        {
         "w": "$10.5 \\div 3$",
         "r": "Change kilometers into centimeters.",
         "m": "M1"
        },
        {
         "w": "$3.5$ cm",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Scale",
           "$\\text{drawing} : \\text{actual}$, the same factor for every length; areas change by the factor squared",
           "$1$ cm to $3$ km"
          ]
         ],
         "y": "A scale drawing keeps the shape, so every length is multiplied by one number, and an area uses two lengths."
        },
        {
         "k": "Scaling $3.5$ cm back up gives the $10.5$ km again."
        }
       ],
       "ans": "$3.5$ cm"
      }
     ],
     "marks": 4
    },
    {
     "id": "g7-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A garden drawing",
     "stem": "A rectangular garden is drawn $8$ cm by $5$ cm using $1$ cm to $1.5$ m.",
     "hint": "units",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Fencing costs $\\$7$ per meter. Find the cost of fencing the whole garden.",
       "sol": [
        {
         "p": "Find the real sides, then the perimeter, then the cost."
        },
        {
         "w": "$8 \\times 1.5 = 12$ m and $5 \\times 1.5 = 7.5$ m",
         "r": "Convert both sides.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 220 150 | poly 0,0 12,0 12,7.5 0,7.5 | side 12,0 0,0 12 m | side 12,7.5 12,0 7.5 m | side 0,7.5 12,7.5 12 m | side 0,0 0,7.5 7.5 m]]",
         "c": "The real garden. The fence goes around all four sides."
        },
        {
         "w": "$2(12 + 7.5) = 39$ m",
         "r": "Find the perimeter.",
         "m": "M1",
         "rules": [
          [
           "Perimeter of a rectangle",
           "$P = 2(l + w)$",
           "$l = 12$, $w = 7.5$"
          ]
         ],
         "y": "Going once round the rectangle passes two lengths and two widths."
        },
        {
         "w": "$39 \\times 7 = \\$273$",
         "r": "Multiply by the price.",
         "m": "A1"
        },
        {
         "k": "The drawing perimeter is $26$ cm, and $26 \\times 1.5 = 39$."
        }
       ],
       "ans": "$\\$273$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many times as large is the real area as the drawing area?",
       "sol": [
        {
         "p": "Every length grows by the same factor, counting in the same unit."
        },
        {
         "w": "$1.5$ m $= 150$ cm, a length factor of $150$",
         "r": "Write the scale in one unit.",
         "m": "M1"
        },
        {
         "w": "$150^2 = 22\\,500$",
         "r": "Square the length factor.",
         "m": "A1",
         "rules": [
          [
           "Scale",
           "$\\text{drawing} : \\text{actual}$, the same factor for every length; areas change by the factor squared",
           "area factor is the length factor squared"
          ]
         ],
         "y": "A scale drawing keeps the shape, so every length is multiplied by one number, and an area uses two lengths."
        },
        {
         "k": "$90$ m² is $900\\,000$ cm², and $40 \\times 22\\,500$ is the same."
        }
       ],
       "ans": "$22\\,500$"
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
   "id": "g7-a-s-m1",
   "type": "mcq",
   "kind": "Vertical",
   "stem": "Two lines cross. What is $x$?\n\n[[geo auto | arr 0,0 2.85,0.93 | arr 0,0 1.68,2.49 | arr 0,0 -2.85,-0.93 | arr 0,0 -1.68,-2.49 | dot 0,0 | ang 0,0 2.85,0.93 1.68,2.49 38° | ang 0,0 -2.85,-0.93 -1.68,-2.49 x°]]",
   "opts": [
    {
     "t": "$38$",
     "fb": "Opposite angles are equal.",
     "ok": true
    },
    {
     "t": "$142$",
     "fb": "That is the neighbouring angle.",
     "ok": false,
     "y": "Used the supplement."
    },
    {
     "t": "$322$",
     "fb": "That is a reflex angle.",
     "ok": false,
     "y": "Used a full turn."
    },
    {
     "t": "$52$",
     "fb": "The pair is not complementary.",
     "ok": false,
     "y": "Took the complement."
    }
   ],
   "sol": [
    {
     "p": "The marked angle and $x$ are opposite each other."
    },
    {
     "w": "$x = 38$",
     "r": "Set them equal.",
     "rules": [
      [
       "Vertical angles",
       "the opposite angles at a crossing are equal",
       "the two opposite angles"
      ]
     ],
     "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
    },
    {
     "k": "Both sit beside an angle of $142^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g7-a-s-m2",
   "type": "mcq",
   "kind": "Supplement",
   "stem": "What is the supplement of a $126^\\circ$ angle?",
   "opts": [
    {
     "t": "$234^\\circ$",
     "fb": "That is what remains of a full turn.",
     "ok": false,
     "y": "Used $360$."
    },
    {
     "t": "$126^\\circ$",
     "fb": "A supplement need not be equal.",
     "ok": false,
     "y": "Copied the angle."
    },
    {
     "t": "$36^\\circ$",
     "fb": "A supplement uses $180$.",
     "ok": false,
     "y": "Subtracted from $162$."
    },
    {
     "t": "$54^\\circ$",
     "fb": "$180 - 126 = 54$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Supplementary angles add to $180^\\circ$."
    },
    {
     "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 -1.763,2.427 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 -1.763,2.427 126° | ang 0,0 -1.763,2.427 -3,0 ?]]",
     "c": "Supplementary angles make a straight line."
    },
    {
     "w": "$180 - 126 = 54$",
     "r": "Subtract.",
     "rules": [
      [
       "Supplementary angles",
       "two angles that add to $180^\\circ$",
       "$126^\\circ$ and $54^\\circ$"
      ]
     ],
     "y": "Together they fill a straight angle."
    },
    {
     "k": "Together they make a straight line."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g7-a-s-m3",
   "type": "mcq",
   "kind": "Triangle",
   "stem": "A right triangle has one angle of $27^\\circ$. What is the third angle?",
   "opts": [
    {
     "t": "$63^\\circ$",
     "fb": "$180 - 90 - 27 = 63$.",
     "ok": true
    },
    {
     "t": "$117^\\circ$",
     "fb": "That adds $90$ and $27$.",
     "ok": false,
     "y": "Added without subtracting."
    },
    {
     "t": "$153^\\circ$",
     "fb": "The right angle also counts.",
     "ok": false,
     "y": "Ignored the right angle."
    },
    {
     "t": "$73^\\circ$",
     "fb": "Check the subtraction.",
     "ok": false,
     "y": "Slipped."
    }
   ],
   "sol": [
    {
     "p": "A right angle is one of the three."
    },
    {
     "f": "[[geo auto 220 130 | poly 0,0 7,0 7,3.57 | rt 7,0 0,0 7,3.57 | ang 0,0 7,0 7,3.57 27° | ang 7,3.57 0,0 7,0 ?]]",
     "c": "The three angles add to $180^\\circ$."
    },
    {
     "w": "$180 - 90 - 27 = 63$",
     "r": "Take both known angles from $180$.",
     "rules": [
      [
       "Angle sum of a triangle",
       "$A + B + C = 180^\\circ$",
       "$90$, $27$, $x$"
      ]
     ],
     "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
    },
    {
     "k": "With the right angle and $27$, a third angle of $63$ completes the triangle."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g7-a-s-m4",
   "type": "mcq",
   "kind": "Fourth angle",
   "stem": "Three angles of a quadrilateral are $110^\\circ$, $70^\\circ$ and $110^\\circ$. What is the fourth?",
   "opts": [
    {
     "t": "$70^\\circ$",
     "fb": "The total is $360^\\circ$.",
     "ok": true
    },
    {
     "t": "$250^\\circ$",
     "fb": "Subtract from $360$.",
     "ok": false,
     "y": "Took $360 - 110$."
    },
    {
     "t": "$110^\\circ$",
     "fb": "That would give more than $360$.",
     "ok": false,
     "y": "Copied a repeated angle."
    },
    {
     "t": "$90^\\circ$",
     "fb": "Not every quadrilateral has a right angle.",
     "ok": false,
     "y": "Assumed a rectangle."
    }
   ],
   "sol": [
    {
     "p": "Take the three from the four-angle total."
    },
    {
     "f": "[[geo auto 230 140 | poly 0,0 6,0 7.09,3 1.09,3 | ang 0,0 6,0 1.09,3 70° | ang 6,0 7.09,3 0,0 110° | ang 7.09,3 1.09,3 6,0 ? | ang 1.09,3 0,0 7.09,3 110°]]",
     "c": "The four angles add to $360^\\circ$."
    },
    {
     "w": "$360 - 110 - 70 - 110 = 70$",
     "r": "Subtract.",
     "rules": [
      [
       "Angle sum of a quadrilateral",
       "$A + B + C + D = 360^\\circ$",
       "$110, 70, 110, x$"
      ]
     ],
     "y": "One diagonal cuts the shape into two triangles, and each holds $180^\\circ$."
    },
    {
     "k": "The angles come in two equal pairs."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g7-a-s-m5",
   "type": "mcq",
   "kind": "Scale",
   "stem": "A model car has scale $1 : 24$ and is $18$ cm long. How long is the real car?",
   "hint": "units",
   "opts": [
    {
     "t": "$42$ cm",
     "fb": "A scale multiplies.",
     "ok": false,
     "y": "Added $24$."
    },
    {
     "t": "$4.32$ m",
     "fb": "$18 \\times 24 = 432$ cm.",
     "ok": true
    },
    {
     "t": "$0.75$ cm",
     "fb": "The real car is bigger.",
     "ok": false,
     "y": "Divided by $24$."
    },
    {
     "t": "$43.2$ m",
     "fb": "Change $432$ cm to meters carefully.",
     "ok": false,
     "y": "Divided by $10$ instead of $100$."
    }
   ],
   "sol": [
    {
     "p": "Multiply by $24$ and convert."
    },
    {
     "w": "$18 \\times 24 = 432$ cm",
     "r": "Multiply, then change to meters.",
     "rules": [
      [
       "Scale",
       "$\\text{drawing} : \\text{actual}$, the same factor for every length; areas change by the factor squared",
       "$1 : 24$"
      ]
     ],
     "y": "A scale drawing keeps the shape, so every length is multiplied by one number, and an area uses two lengths."
    },
    {
     "k": "$4.32$ m shrunk by $24$ is $18$ cm."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "g7-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Three angles on a line",
   "stem": "The angles below lie side by side on a straight line.\n\n[[geo auto | arr 0,0 3,0 | arr 0,0 2.12,2.12 | arr 0,0 -2.12,2.12 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 2.12,2.12 x° | ang 0,0 2.12,2.12 -2.12,2.12 2x° | ang 0,0 -2.12,2.12 -3,0 45°]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "The three angles fill a straight angle."
      },
      {
       "w": "$x + 2x + 45 = 180$",
       "r": "Add the angles.",
       "m": "M1"
      },
      {
       "w": "$x = 45$",
       "r": "Solve $3x = 135$.",
       "m": "A1",
       "rules": [
        [
         "Angles on a straight line",
         "angles side by side on a straight line add to $180^\\circ$",
         "$x$, $2x$, $45$"
        ]
       ],
       "y": "A straight line is half of a full turn of $360^\\circ$."
      },
      {
       "k": "The three sizes $45$, $90$ and $45$ make a straight line."
      }
     ],
     "ans": "$x = 45$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What is the size of the angle marked $2x$?",
     "sol": [
      {
       "p": "Double the value of $x$."
      },
      {
       "w": "$90^\\circ$",
       "r": "Substitute $x = 45$.",
       "m": "A1"
      },
      {
       "k": "It is a right angle."
      }
     ],
     "ans": "$90^\\circ$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g7-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A complementary pair",
   "stem": "The angles $(x + 12)^\\circ$ and $(2x)^\\circ$ are complementary.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "Complementary angles add to $90$."
      },
      {
       "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 2.364,1.847 | arr 0,0 0,3 | dot 0,0 | ang 0,0 3,0 2.364,1.847 x+12 | ang 0,0 2.364,1.847 0,3 2x | rt 0,0 3,0 0,3]]",
       "c": "Complementary angles make a right angle."
      },
      {
       "w": "$(x + 12) + 2x = 90$",
       "r": "Set up the equation.",
       "m": "M1"
      },
      {
       "w": "$x = 26$",
       "r": "Solve $3x = 78$.",
       "m": "A1",
       "rules": [
        [
         "Complementary angles",
         "two angles that add to $90^\\circ$",
         "$(x+12)$ and $2x$"
        ]
       ],
       "y": "Together they fill a right angle."
      },
      {
       "k": "Once found, the two angles make exactly a quarter turn."
      }
     ],
     "ans": "$x = 26$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find both angles.",
     "sol": [
      {
       "p": "Substitute into each."
      },
      {
       "w": "$26 + 12 = 38$",
       "r": "First angle.",
       "m": "M1"
      },
      {
       "w": "$38^\\circ$ and $52^\\circ$",
       "r": "Second angle is $2 \\times 26$.",
       "m": "A1"
      },
      {
       "k": "The two values fill a right angle."
      }
     ],
     "ans": "$38^\\circ$, $52^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g7-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A triangle with algebra",
   "stem": "A triangle has angles $(2x)^\\circ$, $(3x)^\\circ$ and $80^\\circ$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "The angles of a triangle add to $180$."
      },
      {
       "f": "[[geo auto 240 180 | poly 0,0 7,0 2.28,3.95 | ang 7,0 2.28,3.95 0,0 2x | ang 0,0 7,0 2.28,3.95 3x | ang 2.28,3.95 0,0 7,0 80°]]",
       "c": "The three angles add to $180^\\circ$."
      },
      {
       "w": "$2x + 3x + 80 = 180$",
       "r": "Write the sum.",
       "m": "M1"
      },
      {
       "w": "$x = 20$",
       "r": "Solve $5x = 100$.",
       "m": "A1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "$2x$, $3x$, $80$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "k": "Substituting gives angles of $40$, $60$ and $80$, a true triangle."
      }
     ],
     "ans": "$x = 20$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Classify the triangle by its angles and sides.",
     "sol": [
      {
       "p": "Compare the three sizes."
      },
      {
       "w": "$40^\\circ, 60^\\circ, 80^\\circ$",
       "r": "Find the angles.",
       "m": "M1"
      },
      {
       "w": "Acute scalene",
       "r": "All below $90$ and all different.",
       "m": "A1",
       "rules": [
        [
         "Triangle names",
         "by sides: equilateral, isosceles, scalene; by angles: acute, right, obtuse",
         "$40$, $60$, $80$"
        ]
       ],
       "y": "One name says how many sides match and the other says how large the biggest angle is."
      },
      {
       "k": "The biggest is under a right angle."
      }
     ],
     "ans": "Acute scalene"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g7-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Two right angles",
   "stem": "A quadrilateral has two right angles, as shown.\n\n[[geo auto | poly 0,0 5,0 5,6.5 0,3 | ang 0,0 5,0 0,3 90° | ang 5,0 5,6.5 0,0 90° | ang 5,6.5 0,3 5,0 x° | ang 0,3 0,0 5,6.5 125°]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "The four angles total $360$."
      },
      {
       "w": "$x = 360 - 90 - 90 - 125$",
       "r": "Take the known angles from the total.",
       "m": "M1"
      },
      {
       "w": "$x = 55$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Angle sum of a quadrilateral",
         "$A + B + C + D = 360^\\circ$",
         "$90$, $90$, $x$, $125$"
        ]
       ],
       "y": "One diagonal cuts the shape into two triangles, and each holds $180^\\circ$."
      },
      {
       "k": "With $55$ in place, the corners of the shape make a full turn."
      }
     ],
     "ans": "$x = 55$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What kind of quadrilateral is it? Give the reason.",
     "sol": [
      {
       "p": "The two right angles sit at the ends of one side."
      },
      {
       "w": "A trapezoid",
       "r": "Name the shape.",
       "m": "A1"
      },
      {
       "w": "Both right angles make one pair of sides parallel",
       "r": "Give the reason.",
       "m": "R1",
       "rules": [
        [
         "Quadrilateral names",
         "parallelogram: two pairs of parallel sides; trapezoid: one pair; rhombus: four equal sides; rectangle: four right angles; square: both",
         "one pair of parallel sides"
        ]
       ],
       "y": "Each name adds a condition, so one shape can carry several names."
      },
      {
       "k": "The other two angles are not equal, so the second pair is not parallel."
      }
     ],
     "ans": "Trapezoid"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g7-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A blueprint",
   "stem": "A blueprint uses $1$ cm to $0.8$ m.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "A wall is $12$ cm long on the blueprint. Find its real length.",
     "sol": [
      {
       "p": "Multiply by the meters for one centimeter."
      },
      {
       "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 1,-0.18 1,0.18 | seg 1,1.02 1,1.38 | name 1,1.9 1 | name 1,-0.7 0.8 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 12 | name 12,-0.7 ? | name -2.03,1.2 plan (cm) | name -2.03,0 real (m)]]",
       "c": ""
      },
      {
       "w": "$12 \\times 0.8$",
       "r": "Set up the product.",
       "m": "M1",
       "rules": [
        [
         "Scale",
         "$\\text{drawing} : \\text{actual}$, the same factor for every length; areas change by the factor squared",
         "$1$ cm to $0.8$ m"
        ]
       ],
       "y": "A scale drawing keeps the shape, so every length is multiplied by one number, and an area uses two lengths."
      },
      {
       "w": "$9.6$ m",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Ten centimeters would be $8$ m and two more add $1.6$ m."
      }
     ],
     "ans": "$9.6$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A door is $1.2$ m wide. How wide is it on the blueprint?",
     "sol": [
      {
       "p": "Divide the real size by $0.8$."
      },
      {
       "w": "$1.2 \\div 0.8$",
       "r": "Set up the division.",
       "m": "M1"
      },
      {
       "w": "$1.5$ cm",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Scale",
         "$\\text{drawing} : \\text{actual}$, the same factor for every length; areas change by the factor squared",
         "$1$ cm to $0.8$ m"
        ]
       ],
       "y": "A scale drawing keeps the shape, so every length is multiplied by one number, and an area uses two lengths."
      },
      {
       "k": "Drawing $1.5$ cm and scaling up returns the door width."
      }
     ],
     "ans": "$1.5$ cm"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "g7-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Crossing lines",
   "stem": "Two lines cross. The angles $(4x)^\\circ$ and $(x + 30)^\\circ$ are next to each other.\n\n[[geo auto | arr 0,0 3,0 | arr 0,0 -1.5,2.6 | arr 0,0 -3,0 | arr 0,0 1.5,-2.6 | dot 0,0 | ang 0,0 3,0 -1.5,2.6 4x° | ang 0,0 -1.5,2.6 -3,0 (x+30)°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $x$ and the two angles.",
     "sol": [
      {
       "p": "Neighbouring angles on a line add to $180$."
      },
      {
       "w": "$4x + x + 30 = 180$",
       "r": "Add the pair.",
       "m": "M1"
      },
      {
       "w": "$x = 30$",
       "r": "Solve $5x = 150$.",
       "m": "M1"
      },
      {
       "w": "$120^\\circ$ and $60^\\circ$",
       "r": "Put $x = 30$ into both expressions.",
       "m": "A1",
       "rules": [
        [
         "Angles on a straight line",
         "angles side by side on a straight line add to $180^\\circ$",
         "$4x$ and $x + 30$"
        ]
       ],
       "y": "A straight line is half of a full turn of $360^\\circ$."
      },
      {
       "k": "The two neighbours lie along one straight line."
      }
     ],
     "ans": "$x = 30$; $120^\\circ$, $60^\\circ$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What are the other two angles at the crossing?",
     "sol": [
      {
       "p": "Opposite angles match."
      },
      {
       "w": "$120^\\circ$ and $60^\\circ$",
       "r": "Use the vertical angles.",
       "m": "A1",
       "rules": [
        [
         "Vertical angles",
         "the opposite angles at a crossing are equal",
         "each angle has an equal partner opposite"
        ]
       ],
       "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
      },
      {
       "k": "The four angles total $360$."
      }
     ],
     "ans": "$120^\\circ$ and $60^\\circ$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A triangle has one angle equal to the smaller angle above and another of $75^\\circ$. Find its third angle.",
     "sol": [
      {
       "p": "The smaller angle is $60$."
      },
      {
       "w": "$180 - 60 - 75$",
       "r": "Take both from $180$.",
       "m": "M1"
      },
      {
       "w": "$45^\\circ$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "$60$, $75$, $x$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "k": "This triangle's corners, with $45$, make the required total."
      }
     ],
     "ans": "$45^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "g7-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A triangular park",
   "stem": "A drawing of a triangular park has angles $90^\\circ$ and $55^\\circ$. The two sides at the right angle are $6$ cm and $8$ cm, and the scale is $1$ cm to $2$ m.\n\n[[geo auto | poly 0,0 8,0 0,6 | rt 0,0 8,0 0,6 | side 0,0 8,0 8 cm | side 0,6 0,0 6 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "What is the third angle of the real park?",
     "sol": [
      {
       "p": "A scale drawing keeps every angle."
      },
      {
       "w": "$180 - 90 - 55 = 35^\\circ$",
       "r": "Use the triangle total.",
       "m": "A1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "$90$, $55$, $x$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "k": "The other two angles add to a right angle."
      }
     ],
     "ans": "$35^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the real lengths of the two sides at the right angle.",
     "sol": [
      {
       "p": "Multiply by $2$."
      },
      {
       "f": "[[geo auto 210 160 | poly 0,0 16,0 0,12 | rt 0,0 16,0 0,12 | side 16,0 0,0 ? | side 0,0 0,12 ?]]",
       "c": "Every centimeter on the drawing is $2$ m in the park."
      },
      {
       "w": "$6 \\times 2 = 12$ m",
       "r": "Convert the shorter side.",
       "m": "M1"
      },
      {
       "w": "$12$ m and $16$ m",
       "r": "Convert the longer side.",
       "m": "A1",
       "rules": [
        [
         "Scale",
         "$\\text{drawing} : \\text{actual}$, the same factor for every length; areas change by the factor squared",
         "$1$ cm to $2$ m"
        ]
       ],
       "y": "A scale drawing keeps the shape, so every length is multiplied by one number, and an area uses two lengths."
      },
      {
       "k": "The ratio stays $3 : 4$."
      }
     ],
     "ans": "$12$ m, $16$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the real area of the park.",
     "sol": [
      {
       "p": "The two sides at the right angle are a base and height."
      },
      {
       "w": "$\\dfrac12 \\times 16 \\times 12$",
       "r": "Use the area formula.",
       "m": "M1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 16$, $h = 12$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "$96$ m²",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "The drawing area $24$ cm² times $4$ gives $96$."
      }
     ],
     "ans": "$96$ m²"
    }
   ],
   "marks": 5,
   "pages": [
    3,
    5
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "g7-b-s-m1",
   "type": "mcq",
   "kind": "Equal pair",
   "stem": "Two vertical angles add to $140^\\circ$. How big is each?",
   "opts": [
    {
     "t": "$40^\\circ$",
     "fb": "That takes $140$ from $180$.",
     "ok": false,
     "y": "Used the supplement."
    },
    {
     "t": "$20^\\circ$",
     "fb": "That takes $140$ from $160$.",
     "ok": false,
     "y": "Guessed a difference."
    },
    {
     "t": "$70^\\circ$",
     "fb": "They are equal, so halve the sum.",
     "ok": true
    },
    {
     "t": "$140^\\circ$",
     "fb": "The $140$ is the total of both.",
     "ok": false,
     "y": "Read the sum as one angle."
    }
   ],
   "sol": [
    {
     "p": "Vertical angles have the same size."
    },
    {
     "f": "[[geo auto 220 170 | arr 0,0 2.819,1.026 | arr 0,0 0,3 | arr 0,0 -2.819,-1.026 | arr 0,0 0,-3 | dot 0,0 | ang 0,0 2.819,1.026 0,3 ? | ang 0,0 -2.819,-1.026 0,-3 ?]]",
     "c": "Vertical angles are equal, so share the total in two."
    },
    {
     "w": "$140 \\div 2 = 70$",
     "r": "Share the sum.",
     "rules": [
      [
       "Vertical angles",
       "the opposite angles at a crossing are equal",
       "two equal angles"
      ]
     ],
     "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
    },
    {
     "k": "Two equal angles of $70$ rebuild the stated total."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g7-b-s-m2",
   "type": "mcq",
   "kind": "No complement",
   "stem": "Which angle has no complement?",
   "opts": [
    {
     "t": "$1^\\circ$",
     "fb": "Its complement is $89^\\circ$.",
     "ok": false,
     "y": "Took a tiny angle as having none."
    },
    {
     "t": "$89^\\circ$",
     "fb": "Its complement is $1^\\circ$.",
     "ok": false,
     "y": "Missed that a small complement counts."
    },
    {
     "t": "$95^\\circ$",
     "fb": "It is already larger than $90^\\circ$.",
     "ok": true
    },
    {
     "t": "$45^\\circ$",
     "fb": "Its complement is also $45^\\circ$.",
     "ok": false,
     "y": "Thought the two cannot be equal."
    }
   ],
   "sol": [
    {
     "p": "A complement must be positive."
    },
    {
     "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 0,3 | arr 0,0 -0.261,2.989 | dot 0,0 | ang 0,0 3,0 -0.261,2.989 95° | rt 0,0 3,0 0,3]]",
     "c": "An angle of $95^\\circ$ is already past the right angle."
    },
    {
     "w": "$90 - 95$ is negative",
     "r": "Test each angle against $90$.",
     "rules": [
      [
       "Complementary angles",
       "two angles that add to $90^\\circ$",
       "the sum must be $90$"
      ]
     ],
     "y": "Together they fill a right angle."
    },
    {
     "k": "No positive angle added to $95$ gives $90$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g7-b-s-m3",
   "type": "mcq",
   "kind": "Triangle name",
   "stem": "A triangle has two angles of $35^\\circ$. Which name fits?",
   "opts": [
    {
     "t": "Right isosceles",
     "fb": "The third angle is not $90^\\circ$.",
     "ok": false,
     "y": "Assumed a right angle."
    },
    {
     "t": "Obtuse scalene",
     "fb": "Two equal angles give two equal sides.",
     "ok": false,
     "y": "Missed the equal angles."
    },
    {
     "t": "Obtuse isosceles",
     "fb": "The third angle is $110^\\circ$.",
     "ok": true
    },
    {
     "t": "Acute isosceles",
     "fb": "The third angle is over $90^\\circ$.",
     "ok": false,
     "y": "Did not find the third angle."
    }
   ],
   "sol": [
    {
     "p": "Find the third angle first."
    },
    {
     "f": "[[geo auto 230 120 | poly 0,0 8,0 4,2.8 | ang 0,0 8,0 4,2.8 35° | ang 8,0 4,2.8 0,0 35° | ang 4,2.8 0,0 8,0 ?]]",
     "c": ""
    },
    {
     "w": "$180 - 35 - 35 = 110$",
     "r": "Then name it.",
     "rules": [
      [
       "Triangle names",
       "by sides: equilateral, isosceles, scalene; by angles: acute, right, obtuse",
       "$35$, $35$, $110$"
      ]
     ],
     "y": "One name says how many sides match and the other says how large the biggest angle is."
    },
    {
     "k": "Two equal angles mean two equal sides."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g7-b-s-m4",
   "type": "mcq",
   "kind": "Missing angle",
   "stem": "A quadrilateral has angles $72^\\circ$, $72^\\circ$, $108^\\circ$ and $x^\\circ$. What is $x$?",
   "opts": [
    {
     "t": "$108$",
     "fb": "$360 - 252 = 108$.",
     "ok": true
    },
    {
     "t": "$252$",
     "fb": "That is the sum of the known angles.",
     "ok": false,
     "y": "Stopped before subtracting."
    },
    {
     "t": "$18$",
     "fb": "The total is $360$, not $270$.",
     "ok": false,
     "y": "Used the wrong total."
    },
    {
     "t": "$72$",
     "fb": "Then the total would be $324$.",
     "ok": false,
     "y": "Matched the repeated angle."
    }
   ],
   "sol": [
    {
     "p": "The total of the four is $360$."
    },
    {
     "f": "[[geo auto 220 150 | poly 0,0 7,0 6,3.08 1,3.08 | ang 0,0 7,0 1,3.08 72° | ang 7,0 6,3.08 0,0 72° | ang 6,3.08 1,3.08 7,0 108° | ang 1,3.08 0,0 6,3.08 x°]]",
     "c": "The four angles add to $360^\\circ$."
    },
    {
     "w": "$x = 360 - 252 = 108$",
     "r": "Subtract the known total.",
     "rules": [
      [
       "Angle sum of a quadrilateral",
       "$A + B + C + D = 360^\\circ$",
       "$72, 72, 108, x$"
      ]
     ],
     "y": "One diagonal cuts the shape into two triangles, and each holds $180^\\circ$."
    },
    {
     "k": "The angles form two matching pairs."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g7-b-s-m5",
   "type": "mcq",
   "kind": "Another scale",
   "stem": "On a plan, $4$ cm stands for $10$ m. What does $14$ cm stand for?",
   "opts": [
    {
     "t": "$35$ m",
     "fb": "Each centimeter is $2.5$ m.",
     "ok": true
    },
    {
     "t": "$56$ m",
     "fb": "Divide before multiplying.",
     "ok": false,
     "y": "Multiplied $14$ by $4$."
    },
    {
     "t": "$20$ m",
     "fb": "Ratios multiply, they do not add.",
     "ok": false,
     "y": "Added $10$ to $14 - 4$."
    },
    {
     "t": "$5.6$ m",
     "fb": "The real length grows.",
     "ok": false,
     "y": "Flipped the scale."
    }
   ],
   "sol": [
    {
     "p": "Find what one centimeter stands for."
    },
    {
     "f": "[[geo auto 340 110 | arr 0,0 12.7,0 | arr 0,1.2 12.7,1.2 | seg 0,-0.18 0,0.18 | seg 0,1.02 0,1.38 | name 0,1.9 0 | name 0,-0.7 0 | seg 3.429,-0.18 3.429,0.18 | seg 3.429,1.02 3.429,1.38 | name 3.429,1.9 4 | name 3.429,-0.7 10 | seg 12,-0.18 12,0.18 | seg 12,1.02 12,1.38 | name 12,1.9 14 | name 12,-0.7 ? | name -2.03,1.2 plan (cm) | name -2.03,0 real (m)]]",
     "c": ""
    },
    {
     "w": "$10 \\div 4 = 2.5$, and $14 \\times 2.5 = 35$",
     "r": "Scale up.",
     "rules": [
      [
       "Scale",
       "$\\text{drawing} : \\text{actual}$, the same factor for every length; areas change by the factor squared",
       "$4$ cm to $10$ m"
      ]
     ],
     "y": "A scale drawing keeps the shape, so every length is multiplied by one number, and an area uses two lengths."
    },
    {
     "k": "$14$ is three and a half times $4$, and $35$ is three and a half times $10$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "g7-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A straight angle split",
   "stem": "A straight angle is split into two parts, and one is $46^\\circ$ more than the other.\n\n[[geo auto | arr 0,0 3,0 | arr 0,0 1.17,2.76 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 1.17,2.76 a° | ang 0,0 1.17,2.76 -3,0 (a+46)°]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find both angles.",
     "sol": [
      {
       "p": "Let $a$ be the smaller angle."
      },
      {
       "w": "$a + (a + 46) = 180$",
       "r": "Add the parts.",
       "m": "M1"
      },
      {
       "w": "$67^\\circ$ and $113^\\circ$",
       "r": "Solve $2a = 134$.",
       "m": "A1",
       "rules": [
        [
         "Angles on a straight line",
         "angles side by side on a straight line add to $180^\\circ$",
         "$a$ and $a + 46$"
        ]
       ],
       "y": "A straight line is half of a full turn of $360^\\circ$."
      },
      {
       "k": "The two answers differ by $46$, just as described."
      }
     ],
     "ans": "$67^\\circ$, $113^\\circ$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What is the complement of the smaller angle?",
     "sol": [
      {
       "p": "Take it from a right angle."
      },
      {
       "w": "$90 - 67 = 23^\\circ$",
       "r": "Subtract.",
       "m": "A1",
       "rules": [
        [
         "Complementary angles",
         "two angles that add to $90^\\circ$",
         "$67$ and $23$"
        ]
       ],
       "y": "Together they fill a right angle."
      },
      {
       "k": "Adding $23$ to the smaller angle gives a right angle."
      }
     ],
     "ans": "$23^\\circ$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g7-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Three times as large",
   "stem": "The supplement of an angle is $3$ times its complement.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the angle.",
     "sol": [
      {
       "p": "Let $a$ be the angle and write both partners."
      },
      {
       "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 2.121,2.121 | arr 0,0 0,3 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 2.121,2.121 a | rt 0,0 3,0 0,3 | name 0.7,1.9 90 − a | name -1.5,1.2 90°]]",
       "c": "Let $a$ be the angle. Its complement reaches the right angle and its supplement reaches the straight line."
      },
      {
       "w": "$180 - a = 3(90 - a)$",
       "r": "Write the equation.",
       "m": "M1"
      },
      {
       "w": "$180 - a = 270 - 3a$",
       "r": "Expand the bracket.",
       "m": "M1"
      },
      {
       "w": "$a = 45$",
       "r": "Solve $2a = 90$.",
       "m": "A1",
       "rules": [
        [
         "Supplementary angles",
         "two angles that add to $180^\\circ$",
         "$a$ and $180 - a$"
        ]
       ],
       "y": "Together they fill a straight angle."
      },
      {
       "k": "The complement is $45$ and the supplement is $135$."
      }
     ],
     "ans": "$45^\\circ$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Name the supplement as acute, right or obtuse.",
     "sol": [
      {
       "p": "Compare it with $90$."
      },
      {
       "w": "$135^\\circ$ is obtuse",
       "r": "Name it.",
       "m": "A1"
      },
      {
       "k": "It sits between $90$ and $180$."
      }
     ],
     "ans": "Obtuse"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g7-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Equal base angles",
   "stem": "The two base angles of this triangle are equal.\n\n[[geo auto | poly 0,0 9,0 4.5,14.72 | ang 0,0 9,0 4.5,14.72 (2x+5)° | ang 4.5,14.72 0,0 9,0 x°]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "The two base angles are $2x + 5$ each."
      },
      {
       "w": "$2(2x + 5) + x = 180$",
       "r": "Add the three angles.",
       "m": "M1"
      },
      {
       "w": "$x = 34$",
       "r": "Solve $5x = 170$.",
       "m": "A1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "$2x+5$ twice and $x$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "k": "Two copies of $73$ and one of $34$ fit a triangle."
      }
     ],
     "ans": "$x = 34$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the size of each base angle and classify the triangle by its angles.",
     "sol": [
      {
       "p": "Substitute and compare with $90$."
      },
      {
       "w": "$2(34) + 5 = 73^\\circ$",
       "r": "Find the base angle.",
       "m": "M1"
      },
      {
       "w": "Acute",
       "r": "All three angles are under $90$.",
       "m": "A1",
       "rules": [
        [
         "Triangle names",
         "by sides: equilateral, isosceles, scalene; by angles: acute, right, obtuse",
         "$73$, $73$, $34$"
        ]
       ],
       "y": "One name says how many sides match and the other says how large the biggest angle is."
      },
      {
       "k": "The largest is $73$."
      }
     ],
     "ans": "$73^\\circ$, acute"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g7-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A parallelogram",
   "stem": "Two neighbouring angles of a parallelogram are $k^\\circ$ and $(k + 40)^\\circ$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $k$.",
     "sol": [
      {
       "p": "Neighbours add to $180$."
      },
      {
       "f": "[[geo auto 300 170 | poly 0,0 5,0 5.91,2.5 0.91,2.5 | ang 0,0 5,0 0.91,2.5 k° | ang 5,0 5.91,2.5 0,0 (k + 40)°]]",
       "c": "The two angles share a side."
      },
      {
       "w": "$k + k + 40 = 180$",
       "r": "Set up the equation.",
       "m": "M1"
      },
      {
       "w": "$k = 70$",
       "r": "Solve $2k = 140$.",
       "m": "A1",
       "rules": [
        [
         "Supplementary angles",
         "two angles that add to $180^\\circ$",
         "neighbours in a parallelogram"
        ]
       ],
       "y": "Together they fill a straight angle."
      },
      {
       "k": "The neighbours $70$ and $110$ form a straight angle."
      }
     ],
     "ans": "$k = 70$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "List all four angles.",
     "sol": [
      {
       "p": "Opposite angles are equal."
      },
      {
       "f": "[[geo auto 300 170 | poly 0,0 5,0 5.91,2.5 0.91,2.5 | ang 0,0 5,0 0.91,2.5 70° | ang 5,0 5.91,2.5 0,0 110° | ang 5.91,2.5 0.91,2.5 5,0 70° | ang 0.91,2.5 0,0 5.91,2.5 110°]]",
       "c": "Equal angles are at opposite corners."
      },
      {
       "w": "$70^\\circ$ and $110^\\circ$",
       "r": "Use the neighbour pair.",
       "m": "M1"
      },
      {
       "w": "$70^\\circ, 110^\\circ, 70^\\circ, 110^\\circ$",
       "r": "Repeat for the opposite corners.",
       "m": "A1",
       "rules": [
        [
         "Quadrilateral names",
         "parallelogram: two pairs of parallel sides; trapezoid: one pair; rhombus: four equal sides; rectangle: four right angles; square: both",
         "a parallelogram has equal opposite angles"
        ]
       ],
       "y": "Each name adds a condition, so one shape can carry several names."
      },
      {
       "k": "The four make $360$."
      }
     ],
     "ans": "$70, 110, 70, 110$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g7-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "An enlarged photo",
   "stem": "A photo measures $9$ cm by $6$ cm and is enlarged with a scale factor of $5$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the perimeter of the enlarged photo.",
     "sol": [
      {
       "p": "Every length is multiplied by $5$."
      },
      {
       "f": "[[geo auto 240 160 | poly 0,0 9,0 9,6 0,6 | side 9,0 0,0 9 cm | side 9,6 9,0 6 cm | poly 22,0 49,0 49,18 22,18 | side 49,0 22,0 9 × 5 | side 49,18 49,0 6 × 5 | name 35,9 Not to scale]]",
       "c": ""
      },
      {
       "w": "$45$ cm by $30$ cm",
       "r": "Enlarge both sides.",
       "m": "M1"
      },
      {
       "w": "$150$ cm",
       "r": "Find the perimeter.",
       "m": "A1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$l = 45$, $w = 30$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "k": "The small perimeter $30$ times $5$ is $150$."
      }
     ],
     "ans": "$150$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area of the enlarged photo.",
     "sol": [
      {
       "p": "Area grows by the factor squared."
      },
      {
       "w": "$45 \\times 30$",
       "r": "Multiply the new sides.",
       "m": "M1"
      },
      {
       "w": "$1350$ cm²",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = 45$, $w = 30$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "k": "$54$ cm² times $25$ is $1350$."
      }
     ],
     "ans": "$1350$ cm²"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "g7-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A crossing and a shape",
   "stem": "Two lines cross. A pair of vertical angles is $(2x + 10)^\\circ$ and $(3x - 15)^\\circ$.\n\n[[geo auto | arr 0,0 2.82,1.03 | arr 0,0 0.52,2.95 | arr 0,0 -2.82,-1.03 | arr 0,0 -0.52,-2.95 | dot 0,0 | ang 0,0 2.82,1.03 0.52,2.95 (2x+10)° | ang 0,0 -2.82,-1.03 -0.52,-2.95 (3x−15)°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $x$ and the size of the marked angles.",
     "sol": [
      {
       "p": "Vertical angles are equal."
      },
      {
       "w": "$2x + 10 = 3x - 15$",
       "r": "Set them equal.",
       "m": "M1"
      },
      {
       "w": "$x = 25$",
       "r": "Take $2x$ from both sides and add $15$.",
       "m": "M1"
      },
      {
       "w": "$60^\\circ$",
       "r": "Put $x = 25$ into one expression.",
       "m": "A1",
       "rules": [
        [
         "Vertical angles",
         "the opposite angles at a crossing are equal",
         "$2x + 10$ and $3x - 15$"
        ]
       ],
       "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
      },
      {
       "k": "Both expressions give $60$."
      }
     ],
     "ans": "$x = 25$, $60^\\circ$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the other angle at the crossing.",
     "sol": [
      {
       "p": "It sits on a straight line with the marked one."
      },
      {
       "f": "[[geo auto 220 170 | arr 0,0 2.819,1.026 | arr 0,0 0.521,2.954 | arr 0,0 -2.819,-1.026 | arr 0,0 -0.521,-2.954 | dot 0,0 | ang 0,0 2.819,1.026 0.521,2.954 60° | ang 0,0 -2.819,-1.026 -0.521,-2.954 60° | ang 0,0 0.521,2.954 -2.819,-1.026 ?]]",
       "c": "The angle marked ? makes a straight line with a $60^\\circ$ angle."
      },
      {
       "w": "$120^\\circ$",
       "r": "Take $60$ from $180$.",
       "m": "A1",
       "rules": [
        [
         "Angles on a straight line",
         "angles side by side on a straight line add to $180^\\circ$",
         "$60$ and the unknown"
        ]
       ],
       "y": "A straight line is half of a full turn of $360^\\circ$."
      },
      {
       "k": "The marked $60$ and its neighbour $120$ fill the line."
      }
     ],
     "ans": "$120^\\circ$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A quadrilateral has angles of $120^\\circ$, $60^\\circ$, $90^\\circ$ and $y^\\circ$. Find $y$.",
     "sol": [
      {
       "p": "The four angles total $360$."
      },
      {
       "w": "$y = 360 - 120 - 60 - 90$",
       "r": "Take the three from $360$.",
       "m": "M1"
      },
      {
       "w": "$y = 90$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Angle sum of a quadrilateral",
         "$A + B + C + D = 360^\\circ$",
         "$120$, $60$, $90$, $y$"
        ]
       ],
       "y": "One diagonal cuts the shape into two triangles, and each holds $180^\\circ$."
      },
      {
       "k": "Going round the four corners, the sizes total a full turn."
      }
     ],
     "ans": "$y = 90$"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "g7-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A map triangle",
   "stem": "Three towns form a triangle on a map with a scale of $1 : 25\\,000$. Two of the angles are $45^\\circ$ and $75^\\circ$, and one side is $4$ cm long.",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Find the third angle.",
     "sol": [
      {
       "p": "The map keeps the angles."
      },
      {
       "f": "[[geo auto 220 170 | poly 0,0 7,0 5.53,5.53 | ang 0,0 7,0 5.53,5.53 45° | ang 7,0 5.53,5.53 0,0 75° | ang 5.53,5.53 0,0 7,0 ?]]",
       "c": ""
      },
      {
       "w": "$180 - 45 - 75 = 60^\\circ$",
       "r": "Subtract.",
       "m": "A1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "$45$, $75$, $x$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "k": "The three map angles $45$, $75$ and $60$ fill a triangle."
      }
     ],
     "ans": "$60^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the real length of the $4$ cm side in kilometers.",
     "sol": [
      {
       "p": "Multiply by $25\\,000$ and convert."
      },
      {
       "w": "$4 \\times 25\\,000 = 100\\,000$ cm",
       "r": "Apply the scale.",
       "m": "M1"
      },
      {
       "w": "$1$ km",
       "r": "Change units.",
       "m": "A1",
       "rules": [
        [
         "Scale",
         "$\\text{drawing} : \\text{actual}$, the same factor for every length; areas change by the factor squared",
         "$1 : 25\\,000$"
        ]
       ],
       "y": "A scale drawing keeps the shape, so every length is multiplied by one number, and an area uses two lengths."
      },
      {
       "k": "$100\\,000$ cm is $1000$ m."
      }
     ],
     "ans": "$1$ km"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A walker goes $1$ km at $4$ km per hour. How many minutes is that?",
     "sol": [
      {
       "p": "Divide distance by speed, then use minutes."
      },
      {
       "w": "$\\dfrac14$ hour",
       "r": "Divide $1$ by $4$.",
       "m": "M1"
      },
      {
       "w": "$15$ minutes",
       "r": "Multiply by $60$.",
       "m": "A1"
      },
      {
       "k": "Four such walks take one hour."
      }
     ],
     "ans": "$15$ minutes"
    }
   ],
   "marks": 5,
   "pages": [
    3,
    5
   ],
   "calc": true
  }
 ]
};
