window.UNITS=window.UNITS||{};
window.UNITS.d10={
 "id": "d10",
 "no": 10,
 "title": "Data Displays",
 "pages": [
  {
   "n": 1,
   "title": "Stem-and-leaf plots",
   "skills": "Making and reading stem-and-leaf plots",
   "topic": "Data displays",
   "uses": [],
   "goal": "The stem holds the leading digits and each leaf is the last digit of one value.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d10-p1-m1",
     "type": "mcq",
     "kind": "Reading",
     "stem": "Stem $3$ with leaf $8$ stands for which value?\n\n| Stem ¦ Leaf\n| $2$ ¦ $3\\;\\; 5$\n| $3$ ¦ $1\\;\\; 4\\;\\; 4\\;\\; 8$\n| $4$ ¦ $2\\;\\; 7$\n| $5$ ¦ $0$\n\nKey: $2 \\mid 3$ means $23$.",
     "opts": [
      {
       "t": "$3.8$",
       "fb": "The key shows tens and ones.",
       "ok": false,
       "y": "Misread the key."
      },
      {
       "t": "$11$",
       "fb": "The digits are placed, not added.",
       "ok": false,
       "y": "Added the digits."
      },
      {
       "t": "$38$",
       "fb": "Three tens and eight ones.",
       "ok": true
      },
      {
       "t": "$83$",
       "fb": "The stem is the tens digit.",
       "ok": false,
       "y": "Swapped stem and leaf."
      }
     ],
     "sol": [
      {
       "p": "Use the key to join the stem and the leaf."
      },
      {
       "w": "$3$ tens and $8$ ones make $38$",
       "r": "The key sets the pattern.",
       "rules": [
        [
         "Stem-and-leaf plot",
         "each value is split into a stem, its leading digits, and a leaf, its last digit",
         "stem $3$, leaf $8$"
        ]
       ],
       "y": "Every value stays visible while the rows show where the data bunches."
      },
      {
       "k": "The key $2 \\mid 3 = 23$ reads the same way."
      }
     ],
     "marks": 1
    },
    {
     "id": "d10-p1-m2",
     "type": "mcq",
     "kind": "Count",
     "stem": "How many values does the plot show?\n\n| Stem ¦ Leaf\n| $2$ ¦ $3\\;\\; 5$\n| $3$ ¦ $1\\;\\; 4\\;\\; 4\\;\\; 8$\n| $4$ ¦ $2\\;\\; 7$\n| $5$ ¦ $0$\n\nKey: $2 \\mid 3$ means $23$.",
     "opts": [
      {
       "t": "$13$",
       "fb": "Stems are not values of their own.",
       "ok": false,
       "y": "Counted stems and leaves."
      },
      {
       "t": "$9$",
       "fb": "There is one leaf for each value.",
       "ok": true
      },
      {
       "t": "$4$",
       "fb": "That counts the rows.",
       "ok": false,
       "y": "Counted stems."
      },
      {
       "t": "$6$",
       "fb": "Repeated leaves count each time.",
       "ok": false,
       "y": "Skipped repeats."
      }
     ],
     "sol": [
      {
       "p": "Count the leaves."
      },
      {
       "w": "$2 + 4 + 2 + 1 = 9$",
       "r": "Leaves row by row.",
       "rules": [
        [
         "Stem-and-leaf plot",
         "each value is split into a stem, its leading digits, and a leaf, its last digit",
         "one leaf each"
        ]
       ],
       "y": "Every value stays visible while the rows show where the data bunches."
      },
      {
       "k": "Two, four, two and one leaves give nine."
      }
     ],
     "marks": 1
    },
    {
     "id": "d10-p1-m3",
     "type": "mcq",
     "kind": "Greatest",
     "stem": "What is the greatest value?\n\n| Stem ¦ Leaf\n| $2$ ¦ $3\\;\\; 5$\n| $3$ ¦ $1\\;\\; 4\\;\\; 4\\;\\; 8$\n| $4$ ¦ $2\\;\\; 7$\n| $5$ ¦ $0$\n\nKey: $2 \\mid 3$ means $23$.",
     "opts": [
      {
       "t": "$50$",
       "fb": "The last stem with its last leaf.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "That is only the stem.",
       "ok": false,
       "y": "Read the stem alone."
      },
      {
       "t": "$47$",
       "fb": "The next stem holds a bigger number.",
       "ok": false,
       "y": "Stopped a row early."
      },
      {
       "t": "$38$",
       "fb": "That is the row with the most leaves.",
       "ok": false,
       "y": "Chose the longest row."
      }
     ],
     "sol": [
      {
       "p": "Look at the bottom stem and its largest leaf."
      },
      {
       "w": "$5 \\mid 0$ is $50$",
       "r": "Largest stem, largest leaf.",
       "rules": [
        [
         "Stem-and-leaf plot",
         "each value is split into a stem, its leading digits, and a leaf, its last digit",
         "last row"
        ]
       ],
       "y": "Every value stays visible while the rows show where the data bunches."
      },
      {
       "k": "Every other stem is smaller than $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d10-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Using a plot",
     "stem": "The plot shows the ages of some visitors.\n\n| Stem ¦ Leaf\n| $2$ ¦ $3\\;\\; 5$\n| $3$ ¦ $1\\;\\; 4\\;\\; 4\\;\\; 8$\n| $4$ ¦ $2\\;\\; 7$\n| $5$ ¦ $0$\n\nKey: $2 \\mid 3$ means $23$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "List the values in the stem $3$ row.",
       "sol": [
        {
         "p": "Join $3$ to each leaf."
        },
        {
         "w": "$31, 34, 34, 38$",
         "r": "Each leaf gives one value.",
         "m": "A1",
         "rules": [
          [
           "Stem-and-leaf plot",
           "each value is split into a stem, its leading digits, and a leaf, its last digit",
           "row $3$"
          ]
         ],
         "y": "Every value stays visible while the rows show where the data bunches."
        },
        {
         "k": "Four leaves give four ages."
        }
       ],
       "ans": "$31, 34, 34, 38$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the mode.",
       "sol": [
        {
         "p": "A repeated leaf in one row is a repeated value."
        },
        {
         "w": "$34$",
         "r": "The leaf $4$ appears twice in row $3$.",
         "m": "A1",
         "rules": [
          [
           "Mode",
           "the value that appears most often",
           "repeated leaf"
          ]
         ],
         "y": "It names the most common result, and there can be none or several."
        },
        {
         "k": "No other value is listed twice."
        }
       ],
       "ans": "$34$"
      }
     ],
     "marks": 2
    },
    {
     "id": "d10-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Making a plot",
     "stem": "The pulse rates of eight students are $61, 74, 58, 66, 72, 69, 58$ and $80$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Make a stem-and-leaf plot.",
       "sol": [
        {
         "p": "Order the values, then split each into tens and ones."
        },
        {
         "w": "$58, 58, 61, 66, 69, 72, 74, 80$",
         "r": "Order first.",
         "m": "M1"
        },
        {
         "w": "[[geo auto | seg 1,-3.5 1,1.5 | seg -1,0.5 4.5,0.5 | name 0,1 Stem | name 2.5,1 Leaf | name 0,0 5 | name 1.8,0 8 | name 2.7,0 8 | name 0,-1 6 | name 1.8,-1 1 | name 2.7,-1 6 | name 3.6,-1 9 | name 0,-2 7 | name 1.8,-2 2 | name 2.7,-2 4 | name 0,-3 8 | name 1.8,-3 0]]",
         "r": "Stems are tens and leaves are ones.",
         "m": "A1",
         "rules": [
          [
           "Stem-and-leaf plot",
           "each value is split into a stem, its leading digits, and a leaf, its last digit",
           "ordered leaves"
          ]
         ],
         "y": "Every value stays visible while the rows show where the data bunches."
        },
        {
         "k": "Eight leaves match eight students."
        }
       ],
       "ans": "Plot with stems $5$ to $8$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the range.",
       "sol": [
        {
         "p": "Largest minus smallest."
        },
        {
         "w": "$80 - 58 = 22$",
         "r": "First and last leaves.",
         "m": "A1",
         "rules": [
          [
           "Range",
           "largest value $-$ smallest value",
           "$80$ and $58$"
          ]
         ],
         "y": "It is the whole width covered by the data."
        },
        {
         "k": "Adding $22$ to $58$ gives $80$."
        }
       ],
       "ans": "$22$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d10-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Journey times",
     "stem": "The plot shows journey times in minutes.\n\n| Stem ¦ Leaf\n| $1$ ¦ $2\\;\\; 5\\;\\; 8$\n| $2$ ¦ $1\\;\\; 4\\;\\; 4\\;\\; 9$\n| $3$ ¦ $3\\;\\; 6\\;\\; 7$\n\nKey: $1 \\mid 2$ means $12$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the median and the range.",
       "sol": [
        {
         "p": "Count in from both ends of the leaves."
        },
        {
         "w": "$\\dfrac{24 + 24}{2} = 24$",
         "r": "Fifth and sixth of ten values.",
         "m": "A1"
        },
        {
         "w": "$37 - 12 = 25$",
         "r": "Last leaf less first.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           "ten values"
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "k": "Four values lie below $24$ and four above the middle pair."
        }
       ],
       "ans": "median $24$, range $25$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How many journeys took more than $25$ minutes?",
       "sol": [
        {
         "p": "Count the leaves above $25$."
        },
        {
         "w": "$29, 33, 36, 37$, so $4$ journeys",
         "r": "Values past $25$.",
         "m": "A1",
         "rules": [
          [
           "Stem-and-leaf plot",
           "each value is split into a stem, its leading digits, and a leaf, its last digit",
           "count above"
          ]
         ],
         "y": "Every value stays visible while the rows show where the data bunches."
        },
        {
         "k": "The other six are $24$ or less."
        }
       ],
       "ans": "$4$"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Histograms",
   "skills": "Making and reading histograms",
   "topic": "Data displays",
   "uses": [],
   "goal": "A histogram groups values into equal intervals. Each interval here includes its left end but not its right end, and the bars touch.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d10-p2-m1",
     "type": "mcq",
     "kind": "Height",
     "stem": "How many students took from $10$ up to $20$ minutes?\n\n[[bars hist 3 7 5 2 | 0 10 20 30 40 | xl Minutes | yl Students]]",
     "opts": [
      {
       "t": "$7$",
       "fb": "The bar from $10$ to $20$ has height $7$.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "That is the first interval.",
       "ok": false,
       "y": "Read the wrong bar."
      },
      {
       "t": "$10$",
       "fb": "That is the width of an interval.",
       "ok": false,
       "y": "Read the axis instead."
      },
      {
       "t": "$5$",
       "fb": "That is the next interval.",
       "ok": false,
       "y": "Read one bar late."
      }
     ],
     "sol": [
      {
       "p": "Find the interval, then read its height."
      },
      {
       "f": "[[bars hist 3 7 5 2 | 0 10 20 30 40 | xl Minutes | yl Students | hl 2 | vals]]",
       "c": "Read the height of the bar from $10$ to $20$."
      },
      {
       "w": "$7$ students",
       "r": "The top of the second bar.",
       "rules": [
        [
         "Histogram",
         "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
         "second bar"
        ]
       ],
       "y": "Grouping shows the shape of large data sets at the cost of the single values."
      },
      {
       "k": "The bar is the tallest on the graph."
      }
     ],
     "marks": 1
    },
    {
     "id": "d10-p2-m2",
     "type": "mcq",
     "kind": "Total",
     "stem": "How many students are shown altogether?\n\n[[bars hist 3 7 5 2 | 0 10 20 30 40 | xl Minutes | yl Students]]",
     "opts": [
      {
       "t": "$4$",
       "fb": "That counts the bars.",
       "ok": false,
       "y": "Counted bars."
      },
      {
       "t": "$17$",
       "fb": "Add the four heights.",
       "ok": true
      },
      {
       "t": "$7$",
       "fb": "That is only one bar.",
       "ok": false,
       "y": "Read the tallest."
      },
      {
       "t": "$40$",
       "fb": "That is the last value on the axis.",
       "ok": false,
       "y": "Read the axis."
      }
     ],
     "sol": [
      {
       "p": "Every student is in exactly one bar."
      },
      {
       "w": "$3 + 7 + 5 + 2 = 17$",
       "r": "Sum of the bar heights.",
       "rules": [
        [
         "Histogram",
         "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
         "add the bars"
        ]
       ],
       "y": "Grouping shows the shape of large data sets at the cost of the single values."
      },
      {
       "k": "Pairs give $10 + 7 = 17$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d10-p2-m3",
     "type": "mcq",
     "kind": "Fewest",
     "stem": "Which interval has the fewest students?\n\n[[bars hist 3 7 5 2 | 0 10 20 30 40 | xl Minutes | yl Students]]",
     "opts": [
      {
       "t": "$30$ to $40$",
       "fb": "Its bar is the shortest.",
       "ok": true
      },
      {
       "t": "$0$ to $10$",
       "fb": "It has three students.",
       "ok": false,
       "y": "Took the first bar."
      },
      {
       "t": "$20$ to $30$",
       "fb": "It has five students.",
       "ok": false,
       "y": "Took a middle bar."
      },
      {
       "t": "$10$ to $20$",
       "fb": "It has the most.",
       "ok": false,
       "y": "Chose the tallest."
      }
     ],
     "sol": [
      {
       "p": "Look for the shortest bar."
      },
      {
       "w": "Height $2$ is the lowest",
       "r": "The last bar.",
       "rules": [
        [
         "Histogram",
         "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
         "shortest bar"
        ]
       ],
       "y": "Grouping shows the shape of large data sets at the cost of the single values."
      },
      {
       "k": "All other bars are three or more."
      }
     ],
     "marks": 1
    },
    {
     "id": "d10-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Books read",
     "stem": "The histogram shows the number of books read by a group.\n\n[[bars hist 4 6 9 5 | 0 5 10 15 20 | xl Books | yl People]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Which interval has the most people?",
       "sol": [
        {
         "p": "Find the tallest bar."
        },
        {
         "w": "$10$ to $15$ books",
         "r": "Height $9$.",
         "m": "A1",
         "rules": [
          [
           "Histogram",
           "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
           "tallest bar"
          ]
         ],
         "y": "Grouping shows the shape of large data sets at the cost of the single values."
        },
        {
         "k": "No other bar reaches $9$."
        }
       ],
       "ans": "$10$ to $15$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How many people read fewer than $10$ books?",
       "sol": [
        {
         "p": "Add the bars below $10$."
        },
        {
         "f": "[[bars hist 4 6 9 5 | 0 5 10 15 20 | xl Books | yl People | hl 1,2 | vals]]",
         "c": "Fewer than $10$ means the first two bars."
        },
        {
         "w": "$4 + 6 = 10$",
         "r": "The first two bars.",
         "m": "A1",
         "rules": [
          [
           "Histogram",
           "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
           "add below $10$"
          ]
         ],
         "y": "Grouping shows the shape of large data sets at the cost of the single values."
        },
        {
         "k": "Out of $24$ people, $14$ are in the other bars."
        }
       ],
       "ans": "$10$"
      }
     ],
     "marks": 2
    },
    {
     "id": "d10-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Grouping data",
     "stem": "The ages of twelve members are $3, 8, 12, 14, 15, 19, 21, 22, 27, 28, 33, 36$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Count the members in the intervals $0$ to $10$, $10$ to $20$, $20$ to $30$ and $30$ to $40$.",
       "sol": [
        {
         "p": "Sort each age into one interval."
        },
        {
         "w": "$2, 4, 4, 2$",
         "r": "Tally each age once.",
         "m": "M1"
        },
        {
         "w": "$2$ are under $10$, $4$ from $10$ to $20$, $4$ from $20$ to $30$ and $2$ from $30$ to $40$",
         "r": "The frequency counts.",
         "m": "A1",
         "rules": [
          [
           "Histogram",
           "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
           "equal intervals"
          ]
         ],
         "y": "Grouping shows the shape of large data sets at the cost of the single values."
        },
        {
         "k": "The counts add to all $12$ members."
        }
       ],
       "ans": "$2, 4, 4, 2$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Draw the histogram.",
       "sol": [
        {
         "p": "Use the counts as bar heights with no gaps."
        },
        {
         "w": "[[bars hist 2 4 4 2 | 0 10 20 30 40 | xl Age | yl Members]]",
         "r": "Bars touch because the intervals join.",
         "m": "A1",
         "rules": [
          [
           "Histogram",
           "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
           "bars touch"
          ]
         ],
         "y": "Grouping shows the shape of large data sets at the cost of the single values."
        },
        {
         "k": "The heights match the table."
        }
       ],
       "ans": "Histogram with heights $2, 4, 4, 2$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d10-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Heights",
     "stem": "The histogram shows the heights of some seedlings in mm.\n\n[[bars hist 6 9 4 1 | 40 50 60 70 80 | xl Height (mm) | yl Seedlings]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What percent of the seedlings are shorter than $60$ mm?",
       "sol": [
        {
         "p": "Find the total, then the share below $60$."
        },
        {
         "f": "[[bars hist 6 9 4 1 | 40 50 60 70 80 | xl Height (mm) | yl Seedlings | hl 1,2 | vals]]",
         "c": "The two bars below $60$ mm are the ones to add."
        },
        {
         "w": "$6 + 9 = 15$ out of $20$",
         "r": "First two bars over all bars.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{15}{20} = 75\\%$",
         "r": "Change to hundredths.",
         "m": "A1",
         "rules": [
          [
           "Histogram",
           "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
           "share below $60$"
          ]
         ],
         "y": "Grouping shows the shape of large data sets at the cost of the single values."
        },
        {
         "k": "The other $5$ seedlings are $25\\%$."
        }
       ],
       "ans": "$75\\%$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Can you tell the height of the tallest seedling? Explain.",
       "sol": [
        {
         "p": "A histogram shows groups, not single values."
        },
        {
         "w": "No, only that it is from $70$ up to $80$ mm",
         "r": "Individual values are not kept.",
         "m": "R1",
         "rules": [
          [
           "Histogram",
           "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
           "grouped values"
          ]
         ],
         "y": "Grouping shows the shape of large data sets at the cost of the single values."
        },
        {
         "k": "Any value in that interval would give the same graph."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "Shapes of distributions",
   "skills": "Symmetric, skewed and uniform shapes",
   "topic": "Data displays",
   "uses": [],
   "goal": "The tail points the way a distribution is skewed.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d10-p3-m1",
     "type": "mcq",
     "kind": "Right tail",
     "stem": "What is the shape of this distribution?\n\n[[bars hist 8 6 3 1 | 0 10 20 30 40 | xl Value | yl Frequency]]",
     "opts": [
      {
       "t": "Skewed right",
       "fb": "The bars tail off toward larger values.",
       "ok": true
      },
      {
       "t": "Skewed left",
       "fb": "The tail here points to the right.",
       "ok": false,
       "y": "Named the tall side."
      },
      {
       "t": "Symmetric",
       "fb": "The two halves do not match.",
       "ok": false,
       "y": "Saw balance."
      },
      {
       "t": "Uniform",
       "fb": "The bar heights differ.",
       "ok": false,
       "y": "Saw equal bars."
      }
     ],
     "sol": [
      {
       "p": "Find the long tail of short bars."
      },
      {
       "w": "The tail stretches to the right",
       "r": "Tall bars sit on the left.",
       "rules": [
        [
         "Shape of a distribution",
         "symmetric, skewed left, skewed right or uniform; the skew is named for the long tail",
         "tail right"
        ]
       ],
       "y": "The tail shows which side has the few unusual values."
      },
      {
       "k": "Folding it in the middle does not match the sides."
      }
     ],
     "marks": 1
    },
    {
     "id": "d10-p3-m2",
     "type": "mcq",
     "kind": "Balanced",
     "stem": "Which word describes this shape?\n\n[[bars hist 2 5 7 5 2 | 0 10 20 30 40 50 | xl Value | yl Frequency]]",
     "opts": [
      {
       "t": "Skewed left",
       "fb": "Neither tail is longer.",
       "ok": false,
       "y": "Saw a tail."
      },
      {
       "t": "Skewed right",
       "fb": "Neither tail is longer on this side.",
       "ok": false,
       "y": "Saw a tail on the right."
      },
      {
       "t": "Uniform",
       "fb": "The heights are not all equal.",
       "ok": false,
       "y": "Read peaked as flat."
      },
      {
       "t": "Symmetric",
       "fb": "The left and right halves mirror each other.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare the two halves."
      },
      {
       "w": "Heights $2, 5, 7, 5, 2$ read the same both ways",
       "r": "A mirror image.",
       "rules": [
        [
         "Shape of a distribution",
         "symmetric, skewed left, skewed right or uniform; the skew is named for the long tail",
         "mirror halves"
        ]
       ],
       "y": "The tail shows which side has the few unusual values."
      },
      {
       "k": "Reversing the list of heights changes nothing."
      }
     ],
     "marks": 1
    },
    {
     "id": "d10-p3-m3",
     "type": "mcq",
     "kind": "Best centre",
     "stem": "Which measure of centre is usually best for a skewed data set?",
     "opts": [
      {
       "t": "Range",
       "fb": "The range measures spread.",
       "ok": false,
       "y": "Chose a spread."
      },
      {
       "t": "Median",
       "fb": "A long tail barely moves it.",
       "ok": true
      },
      {
       "t": "Mode only",
       "fb": "The mode can sit at the edge.",
       "ok": false,
       "y": "Chose the mode."
      },
      {
       "t": "Mean",
       "fb": "A long tail drags it.",
       "ok": false,
       "y": "Chose the mean."
      }
     ],
     "sol": [
      {
       "p": "Think about which centre the tail does not drag."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.2,-0.15 1.2,0.15 | name 1.2,-0.65 2 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 4 | seg 3.6,-0.15 3.6,0.15 | name 3.6,-0.65 6 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 8 | seg 6,-0.15 6,0.15 | name 6,-0.65 10 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 12 | seg 8.4,-0.15 8.4,0.15 | name 8.4,-0.65 14 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 16 | seg 10.8,-0.15 10.8,0.15 | name 10.8,-0.65 18 | seg 12,-0.15 12,0.15 | name 12,-0.65 20 | dot 0.6,0 | dot 1.2,0 | dot 1.8,0 | dot 3,0 | dot 11.4,0 | dot 1.8,0 | name 1.8,0.7 median | dot 3.6,0 | name 3.6,1.4 mean]]",
       "c": "A long tail pulls the mean. The median stays with most of the data."
      },
      {
       "w": "The median depends on order, not size",
       "r": "Extreme values hardly move it.",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "skewed data"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "The mean moves toward the tail and the median stays nearer the bulk."
      }
     ],
     "marks": 1
    },
    {
     "id": "d10-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Describing",
     "stem": "The histogram shows quiz results.\n\n[[bars hist 1 3 6 8 | 0 10 20 30 40 | xl Value | yl Frequency]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Describe the shape.",
       "sol": [
        {
         "p": "Look at where the short bars are."
        },
        {
         "w": "Skewed left",
         "r": "The tail is toward small values.",
         "m": "A1",
         "rules": [
          [
           "Shape of a distribution",
           "symmetric, skewed left, skewed right or uniform; the skew is named for the long tail",
           "tail left"
          ]
         ],
         "y": "The tail shows which side has the few unusual values."
        },
        {
         "k": "The tall bars are at the high end."
        }
       ],
       "ans": "Skewed left"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Do most results lie in the lower or higher values?",
       "sol": [
        {
         "p": "Find the tall bars."
        },
        {
         "w": "Higher",
         "r": "The two tallest bars are on the right.",
         "m": "A1",
         "rules": [
          [
           "Histogram",
           "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
           "where bars are tall"
          ]
         ],
         "y": "Grouping shows the shape of large data sets at the cost of the single values."
        },
        {
         "k": "The bars at $20$ and above hold $14$ of $18$."
        }
       ],
       "ans": "Higher"
      }
     ],
     "marks": 2
    },
    {
     "id": "d10-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A flat shape",
     "stem": "The histogram shows the hours of arrival at a clinic.\n\n[[bars hist 5 5 5 5 | 8 10 12 14 16 | xl Hour | yl Patients]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Name the shape.",
       "sol": [
        {
         "p": "Compare the bar heights."
        },
        {
         "w": "Uniform",
         "r": "All four bars are level.",
         "m": "A1",
         "rules": [
          [
           "Shape of a distribution",
           "symmetric, skewed left, skewed right or uniform; the skew is named for the long tail",
           "equal bars"
          ]
         ],
         "y": "The tail shows which side has the few unusual values."
        },
        {
         "k": "No interval stands out."
        }
       ],
       "ans": "Uniform"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What does this say about arrivals, and how many patients are there?",
       "sol": [
        {
         "p": "Read what equal bars mean."
        },
        {
         "w": "Arrivals are spread evenly over the day",
         "r": "Each two hour block has the same number.",
         "m": "R1"
        },
        {
         "w": "$4 \\times 5 = 20$ patients",
         "r": "Four bars of five.",
         "m": "A1",
         "rules": [
          [
           "Histogram",
           "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
           "count patients"
          ]
         ],
         "y": "Grouping shows the shape of large data sets at the cost of the single values."
        },
        {
         "k": "Adding $5$ four times gives $20$."
        }
       ],
       "ans": "Even arrivals, $20$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d10-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Salaries",
     "stem": "The histogram shows salaries in thousands of dollars at a firm.\n\n[[bars hist 9 6 3 1 1 | 20 40 60 80 100 120 | xl Salary (thousands) | yl Staff]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Describe the shape.",
       "sol": [
        {
         "p": "Find the long tail."
        },
        {
         "w": "Skewed right",
         "r": "A few high salaries stretch the tail.",
         "m": "A1",
         "rules": [
          [
           "Shape of a distribution",
           "symmetric, skewed left, skewed right or uniform; the skew is named for the long tail",
           "salaries"
          ]
         ],
         "y": "The tail shows which side has the few unusual values."
        },
        {
         "k": "Most staff are in the first two bars."
        }
       ],
       "ans": "Skewed right"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which is likely larger, the mean or the median? Which describes a typical salary better?",
       "sol": [
        {
         "p": "Think about what the tail does."
        },
        {
         "w": "The mean is larger",
         "r": "The high salaries pull it up.",
         "m": "R1"
        },
        {
         "w": "The median describes a typical salary better",
         "r": "It is not dragged by the tail.",
         "m": "R1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           "against the mean"
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "k": "Half the staff earn less than the median, whatever the top salary is."
        }
       ],
       "ans": "mean larger; median"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Box-and-whisker plots",
   "skills": "Five-number summaries and box plots",
   "topic": "Data displays",
   "uses": [],
   "goal": "A box plot shows the smallest value, the lower quartile, the median, the upper quartile and the largest value.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d10-p4-m1",
     "type": "mcq",
     "kind": "Median",
     "stem": "What is the median of the data in this box plot?\n\n[[boxplot 0 30 5 | 4 9 14 20 27 | xl Time (min)]]",
     "opts": [
      {
       "t": "$20$",
       "fb": "That is where the box ends.",
       "ok": false,
       "y": "Read the upper quartile."
      },
      {
       "t": "$15.5$",
       "fb": "The middle of the whiskers is not the median.",
       "ok": false,
       "y": "Averaged the ends."
      },
      {
       "t": "$9$",
       "fb": "That is where the box starts.",
       "ok": false,
       "y": "Read the lower quartile."
      },
      {
       "t": "$14$",
       "fb": "The line inside the box.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find the line inside the box."
      },
      {
       "w": "The line in the box is at $14$",
       "r": "It marks the median.",
       "rules": [
        [
         "Five-number summary",
         "smallest, lower quartile, median, upper quartile, largest",
         "median line"
        ]
       ],
       "y": "The three cuts split the ordered data into four parts with about a quarter in each."
      },
      {
       "k": "Half the values lie on each side of that line."
      }
     ],
     "marks": 1
    },
    {
     "id": "d10-p4-m2",
     "type": "mcq",
     "kind": "IQR",
     "stem": "What is the interquartile range?\n\n[[boxplot 0 30 5 | 4 9 14 20 27 | xl Time (min)]]",
     "opts": [
      {
       "t": "$29$",
       "fb": "Subtract the quartiles.",
       "ok": false,
       "y": "Added them."
      },
      {
       "t": "$11$",
       "fb": "$20 - 9$.",
       "ok": true
      },
      {
       "t": "$23$",
       "fb": "That is end to end.",
       "ok": false,
       "y": "Found the range."
      },
      {
       "t": "$14$",
       "fb": "That is the median.",
       "ok": false,
       "y": "Read the middle line."
      }
     ],
     "sol": [
      {
       "p": "The box runs from the lower to the upper quartile."
      },
      {
       "f": "[[geo auto 340 120 | seg 0,0 12,0 | part 3.6,1.4 8,1.4 8,2.6 3.6,2.6 | seg 1.6,2 3.6,2 | seg 8,2 10.8,2 | bold 5.6,1.4 5.6,2.6 | seg 1.6,1.7 1.6,2.3 | seg 10.8,1.7 10.8,2.3 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 2,-0.15 2,0.15 | name 2,-0.65 5 | seg 4,-0.15 4,0.15 | name 4,-0.65 10 | seg 6,-0.15 6,0.15 | name 6,-0.65 15 | seg 8,-0.15 8,0.15 | name 8,-0.65 20 | seg 10,-0.15 10,0.15 | name 10,-0.65 25 | seg 12,-0.15 12,0.15 | name 12,-0.65 30 | name 3.6,3.1 Q1 | name 8,3.1 Q3 | arr 5.8,0.95 3.6,0.95 | arr 5.8,0.95 8,0.95 | name 5.8,0.45 IQR]]",
       "c": "The interquartile range is the length of the box."
      },
      {
       "w": "$20 - 9 = 11$",
       "r": "The width of the box.",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "box width"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "k": "The box stretches $11$ units on the scale."
      }
     ],
     "marks": 1
    },
    {
     "id": "d10-p4-m3",
     "type": "mcq",
     "kind": "Quarter",
     "stem": "About what fraction of the data is greater than $20$?\n\n[[boxplot 0 30 5 | 4 9 14 20 27 | xl Time (min)]]",
     "opts": [
      {
       "t": "$\\dfrac13$",
       "fb": "A box plot cuts into quarters.",
       "ok": false,
       "y": "Split into thirds."
      },
      {
       "t": "$\\dfrac34$",
       "fb": "That is the share below $20$.",
       "ok": false,
       "y": "Flipped the share."
      },
      {
       "t": "$\\dfrac14$",
       "fb": "$20$ is the upper quartile.",
       "ok": true
      },
      {
       "t": "$\\dfrac12$",
       "fb": "That is the share above the median.",
       "ok": false,
       "y": "Used the median."
      }
     ],
     "sol": [
      {
       "p": "Each part of a box plot holds about a quarter of the data."
      },
      {
       "f": "[[geo auto 340 120 | seg 0,0 12,0 | poly 3.6,1.4 8,1.4 8,2.6 3.6,2.6 | seg 1.6,2 3.6,2 | seg 8,2 10.8,2 | bold 5.6,1.4 5.6,2.6 | seg 1.6,1.7 1.6,2.3 | seg 10.8,1.7 10.8,2.3 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 2,-0.15 2,0.15 | name 2,-0.65 5 | seg 4,-0.15 4,0.15 | name 4,-0.65 10 | seg 6,-0.15 6,0.15 | name 6,-0.65 15 | seg 8,-0.15 8,0.15 | name 8,-0.65 20 | seg 10,-0.15 10,0.15 | name 10,-0.65 25 | seg 12,-0.15 12,0.15 | name 12,-0.65 30 | name 2.6,3.1 1/4 | name 4.6,3.1 1/4 | name 6.8,3.1 1/4 | name 9.4,3.1 1/4]]",
       "c": "The five values cut the data into four quarters."
      },
      {
       "w": "The right whisker holds about $\\dfrac14$",
       "r": "Values above the upper quartile.",
       "rules": [
        [
         "Five-number summary",
         "smallest, lower quartile, median, upper quartile, largest",
         "quarters"
        ]
       ],
       "y": "The three cuts split the ordered data into four parts with about a quarter in each."
      },
      {
       "k": "The other three parts hold the remaining three quarters."
      }
     ],
     "marks": 1
    },
    {
     "id": "d10-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Reading a box plot",
     "stem": "The box plot shows test times.\n\n[[boxplot 0 40 5 | 8 15 22 28 35 | xl Seconds]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the range.",
       "sol": [
        {
         "p": "Largest minus smallest."
        },
        {
         "f": "[[geo auto 340 120 | seg 0,0 12,0 | poly 4.5,1.4 8.4,1.4 8.4,2.6 4.5,2.6 | seg 2.4,2 4.5,2 | seg 8.4,2 10.5,2 | bold 6.6,1.4 6.6,2.6 | seg 2.4,1.7 2.4,2.3 | seg 10.5,1.7 10.5,2.3 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 5 | seg 3,-0.15 3,0.15 | name 3,-0.65 10 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 15 | seg 6,-0.15 6,0.15 | name 6,-0.65 20 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 25 | seg 9,-0.15 9,0.15 | name 9,-0.65 30 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 35 | seg 12,-0.15 12,0.15 | name 12,-0.65 40 | arr 6.45,0.95 2.4,0.95 | arr 6.45,0.95 10.5,0.95 | name 6.45,0.45 range]]",
         "c": "The range is the whole length, from end to end."
        },
        {
         "w": "$35 - 8 = 27$",
         "r": "The ends of the whiskers.",
         "m": "A1",
         "rules": [
          [
           "Range",
           "largest value $-$ smallest value",
           "whisker ends"
          ]
         ],
         "y": "It is the whole width covered by the data."
        },
        {
         "k": "Eight plus $27$ is $35$."
        }
       ],
       "ans": "$27$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the lower and upper quartiles and the interquartile range.",
       "sol": [
        {
         "p": "Read the ends of the box."
        },
        {
         "f": "[[geo auto 340 120 | seg 0,0 12,0 | part 4.5,1.4 8.4,1.4 8.4,2.6 4.5,2.6 | seg 2.4,2 4.5,2 | seg 8.4,2 10.5,2 | bold 6.6,1.4 6.6,2.6 | seg 2.4,1.7 2.4,2.3 | seg 10.5,1.7 10.5,2.3 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 5 | seg 3,-0.15 3,0.15 | name 3,-0.65 10 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 15 | seg 6,-0.15 6,0.15 | name 6,-0.65 20 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 25 | seg 9,-0.15 9,0.15 | name 9,-0.65 30 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 35 | seg 12,-0.15 12,0.15 | name 12,-0.65 40 | name 4.5,3.1 Q1 | name 8.4,3.1 Q3 | arr 6.45,0.95 4.5,0.95 | arr 6.45,0.95 8.4,0.95 | name 6.45,0.45 IQR]]",
         "c": "The quartiles are the two ends of the box."
        },
        {
         "w": "$Q_1 = 15$, $Q_3 = 28$",
         "r": "Let $Q_1$ and $Q_3$ be the box ends.",
         "m": "A1"
        },
        {
         "w": "$28 - 15 = 13$",
         "r": "Subtract them.",
         "m": "A1",
         "rules": [
          [
           "Interquartile range",
           "$\\text{IQR} = Q_3 - Q_1$",
           "box ends"
          ]
         ],
         "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
        },
        {
         "k": "The box is about half as wide as the whole plot."
        }
       ],
       "ans": "$15$, $28$, $13$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d10-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Drawing a box plot",
     "stem": "Nine plants have heights $5, 7, 8, 10, 13, 15, 16, 19$ and $22$ cm.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the five-number summary.",
       "sol": [
        {
         "p": "Median first, then the middle of each half."
        },
        {
         "w": "Median $13$, lower half $5, 7, 8, 10$ and upper half $15, 16, 19, 22$",
         "r": "Split around the fifth value.",
         "m": "M1"
        },
        {
         "w": "$5, 7.5, 13, 17.5, 22$",
         "r": "Ends, quartiles and median.",
         "m": "A1",
         "rules": [
          [
           "Five-number summary",
           "smallest, lower quartile, median, upper quartile, largest",
           "nine values"
          ]
         ],
         "y": "The three cuts split the ordered data into four parts with about a quarter in each."
        },
        {
         "k": "The quartiles are halfway between $7$ and $8$, and between $16$ and $19$."
        }
       ],
       "ans": "$5, 7.5, 13, 17.5, 22$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Draw the box plot.",
       "sol": [
        {
         "p": "Mark the five numbers on a scale."
        },
        {
         "w": "[[boxplot 0 25 5 | 5 7.5 13 17.5 22 | xl Height (cm)]]",
         "r": "Box from quartile to quartile.",
         "m": "A1",
         "rules": [
          [
           "Five-number summary",
           "smallest, lower quartile, median, upper quartile, largest",
           "plot"
          ]
         ],
         "y": "The three cuts split the ordered data into four parts with about a quarter in each."
        },
        {
         "k": "The box holds the middle half of the plants."
        }
       ],
       "ans": "Box plot as shown"
      }
     ],
     "marks": 3
    },
    {
     "id": "d10-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Comparing classes",
     "stem": "The box plots show scores for two classes.\n\n[[boxplot 0 35 5 | 10 14 18 22 30 | xl Class A score]]\n\n[[boxplot 0 35 5 | 12 17 19 21 24 | xl Class B score]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Compare the medians and the interquartile ranges.",
       "sol": [
        {
         "p": "Read each plot, then compare."
        },
        {
         "w": "Medians $18$ and $19$, so B is higher",
         "r": "The lines in the boxes.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 340 120 | seg 0,0 12,0 | part 4.8,1.4 7.543,1.4 7.543,2.6 4.8,2.6 | seg 3.429,2 4.8,2 | seg 7.543,2 10.286,2 | bold 6.171,1.4 6.171,2.6 | seg 3.429,1.7 3.429,2.3 | seg 10.286,1.7 10.286,2.3 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.714,-0.15 1.714,0.15 | name 1.714,-0.65 5 | seg 3.429,-0.15 3.429,0.15 | name 3.429,-0.65 10 | seg 5.143,-0.15 5.143,0.15 | name 5.143,-0.65 15 | seg 6.857,-0.15 6.857,0.15 | name 6.857,-0.65 20 | seg 8.571,-0.15 8.571,0.15 | name 8.571,-0.65 25 | seg 10.286,-0.15 10.286,0.15 | name 10.286,-0.65 30 | seg 12,-0.15 12,0.15 | name 12,-0.65 35 | arr 6.171,0.95 4.8,0.95 | arr 6.171,0.95 7.543,0.95 | name 6.171,0.45 8 | name -1.2,2 A | name -1.2,5.5 B | part 5.829,4.9 7.2,4.9 7.2,6.1 5.829,6.1 | seg 4.114,5.5 5.829,5.5 | seg 7.2,5.5 8.229,5.5 | bold 6.514,4.9 6.514,6.1 | name 6.514,4.3 4]]",
         "c": "The length of each box is the interquartile range."
        },
        {
         "w": "IQRs $22 - 14 = 8$ and $21 - 17 = 4$, so A is wider",
         "r": "The widths of the boxes.",
         "m": "A1",
         "rules": [
          [
           "Interquartile range",
           "$\\text{IQR} = Q_3 - Q_1$",
           "two classes"
          ]
         ],
         "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
        },
        {
         "k": "B's box is half the width of A's."
        }
       ],
       "ans": "B higher median; A larger IQR"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Which class is more consistent? Explain.",
       "sol": [
        {
         "p": "Spread decides consistency."
        },
        {
         "w": "Class B, since its scores are closer together",
         "r": "Smaller IQR and range.",
         "m": "R1",
         "rules": [
          [
           "Range",
           "largest value $-$ smallest value",
           "B is narrower"
          ]
         ],
         "y": "It is the whole width covered by the data."
        },
        {
         "k": "B's range is $12$ against A's $20$."
        }
       ],
       "ans": "B"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "d10-a-s-m1",
   "type": "mcq",
   "kind": "Stem plot",
   "stem": "What is the mode of the data?\n\n| Stem ¦ Leaf\n| $4$ ¦ $1\\;\\; 3\\;\\; 3$\n| $5$ ¦ $2\\;\\; 5\\;\\; 8$\n| $6$ ¦ $0\\;\\; 7$\n\nKey: $4 \\mid 1$ means $41$.",
   "opts": [
    {
     "t": "$3$",
     "fb": "The leaf needs its stem.",
     "ok": false,
     "y": "Gave a leaf."
    },
    {
     "t": "$55$",
     "fb": "It appears once.",
     "ok": false,
     "y": "Chose a middle value."
    },
    {
     "t": "$43$",
     "fb": "Two leaves of $3$ in row $4$.",
     "ok": true
    },
    {
     "t": "$4$",
     "fb": "That is a stem.",
     "ok": false,
     "y": "Gave a stem."
    }
   ],
   "sol": [
    {
     "p": "Find a leaf that repeats within a row."
    },
    {
     "w": "Row $4$ has $3$ twice",
     "r": "So $43$ appears twice.",
     "rules": [
      [
       "Mode",
       "the value that appears most often",
       "repeated leaf"
      ]
     ],
     "y": "It names the most common result, and there can be none or several."
    },
    {
     "k": "Every other value is listed once."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d10-a-s-m2",
   "type": "mcq",
   "kind": "Histogram",
   "stem": "How many people waited less than $20$ minutes?\n\n[[bars hist 5 8 4 3 | 0 10 20 30 40 | xl Minutes | yl People]]",
   "opts": [
    {
     "t": "$17$",
     "fb": "That reaches past $20$.",
     "ok": false,
     "y": "Added three bars."
    },
    {
     "t": "$13$",
     "fb": "The first two bars, $5 + 8$.",
     "ok": true
    },
    {
     "t": "$8$",
     "fb": "Both bars below $20$ count.",
     "ok": false,
     "y": "Read one bar."
    },
    {
     "t": "$7$",
     "fb": "That is the last two bars.",
     "ok": false,
     "y": "Counted above $20$."
    }
   ],
   "sol": [
    {
     "p": "Add every bar to the left of $20$."
    },
    {
     "f": "[[bars hist 5 8 4 3 | 0 10 20 30 40 | xl Minutes | yl People | hl 1,2 | vals]]",
     "c": "Less than $20$ minutes means the first two bars."
    },
    {
     "w": "$5 + 8 = 13$",
     "r": "Two bars lie below $20$.",
     "rules": [
      [
       "Histogram",
       "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
       "add bars"
      ]
     ],
     "y": "Grouping shows the shape of large data sets at the cost of the single values."
    },
    {
     "k": "The bars above $20$ hold $7$ of the $20$ people."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d10-a-s-m3",
   "type": "mcq",
   "kind": "Shape",
   "stem": "What is the shape?\n\n[[bars hist 1 2 5 7 9 | 0 2 4 6 8 10 | xl Value | yl Frequency]]",
   "opts": [
    {
     "t": "Skewed left",
     "fb": "The tail is on the small side.",
     "ok": true
    },
    {
     "t": "Symmetric",
     "fb": "The halves differ.",
     "ok": false,
     "y": "Saw balance."
    },
    {
     "t": "Uniform",
     "fb": "The heights climb.",
     "ok": false,
     "y": "Saw flatness."
    },
    {
     "t": "Skewed right",
     "fb": "The tail is on the other side.",
     "ok": false,
     "y": "Chose the tall side."
    }
   ],
   "sol": [
    {
     "p": "Look for the side with the short bars."
    },
    {
     "w": "Short bars on the left form the tail",
     "r": "Heights climb to the right.",
     "rules": [
      [
       "Shape of a distribution",
       "symmetric, skewed left, skewed right or uniform; the skew is named for the long tail",
       "rising bars"
      ]
     ],
     "y": "The tail shows which side has the few unusual values."
    },
    {
     "k": "A mirrored copy would not match."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d10-a-s-m4",
   "type": "mcq",
   "kind": "Box",
   "stem": "What is the range?\n\n[[boxplot 0 50 5 | 12 20 27 35 46 | xl Value]]",
   "opts": [
    {
     "t": "$27$",
     "fb": "That is the median.",
     "ok": false,
     "y": "Read the middle line."
    },
    {
     "t": "$15$",
     "fb": "That is the box width.",
     "ok": false,
     "y": "Gave the IQR."
    },
    {
     "t": "$34$",
     "fb": "$46 - 12$.",
     "ok": true
    },
    {
     "t": "$46$",
     "fb": "Take away the smallest.",
     "ok": false,
     "y": "Gave the maximum."
    }
   ],
   "sol": [
    {
     "p": "Subtract the left end from the right end."
    },
    {
     "f": "[[geo auto 340 120 | seg 0,0 12,0 | poly 4.8,1.4 8.4,1.4 8.4,2.6 4.8,2.6 | seg 2.88,2 4.8,2 | seg 8.4,2 11.04,2 | bold 6.48,1.4 6.48,2.6 | seg 2.88,1.7 2.88,2.3 | seg 11.04,1.7 11.04,2.3 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.2,-0.15 1.2,0.15 | name 1.2,-0.65 5 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 10 | seg 3.6,-0.15 3.6,0.15 | name 3.6,-0.65 15 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 20 | seg 6,-0.15 6,0.15 | name 6,-0.65 25 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 30 | seg 8.4,-0.15 8.4,0.15 | name 8.4,-0.65 35 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 40 | seg 10.8,-0.15 10.8,0.15 | name 10.8,-0.65 45 | seg 12,-0.15 12,0.15 | name 12,-0.65 50 | arr 6.96,0.95 2.88,0.95 | arr 6.96,0.95 11.04,0.95 | name 6.96,0.45 range]]",
     "c": "The range is the whole length, from end to end."
    },
    {
     "w": "$46 - 12 = 34$",
     "r": "Whisker tip to whisker tip.",
     "rules": [
      [
       "Range",
       "largest value $-$ smallest value",
       "box plot ends"
      ]
     ],
     "y": "It is the whole width covered by the data."
    },
    {
     "k": "Twelve plus $34$ is $46$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d10-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Times",
   "stem": "Times in seconds are shown.\n\n| Stem ¦ Leaf\n| $1$ ¦ $6\\;\\; 9$\n| $2$ ¦ $2\\;\\; 2\\;\\; 7$\n| $3$ ¦ $1\\;\\; 5$\n\nKey: $1 \\mid 6$ means $16$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the median, mode and range.",
     "sol": [
      {
       "p": "Read the ordered leaves."
      },
      {
       "w": "Median $22$",
       "r": "The fourth of seven.",
       "m": "A1"
      },
      {
       "w": "Mode $22$",
       "r": "Two leaves of $2$ in row $2$.",
       "m": "A1"
      },
      {
       "w": "$35 - 16 = 19$",
       "r": "Ends of the plot.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "mode and range"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "Three values are on each side of the fourth."
      }
     ],
     "ans": "$22$, $22$, $19$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d10-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Distances",
   "stem": "The histogram shows distances walked in km.\n\n[[bars hist 2 6 7 5 | 0 2 4 6 8 | xl Distance (km) | yl Walkers]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many walkers are shown, and what fraction walked $4$ km or more?",
     "sol": [
      {
       "p": "Add all bars, then the right two."
      },
      {
       "w": "$2 + 6 + 7 + 5 = 20$",
       "r": "Total of the bars.",
       "m": "M1"
      },
      {
       "f": "[[bars hist 2 6 7 5 | 0 2 4 6 8 | xl Distance (km) | yl Walkers | hl 3,4 | vals]]",
       "c": "Four kilometers or more means the last two bars."
      },
      {
       "w": "$\\dfrac{12}{20} = \\dfrac35$",
       "r": "Bars from $4$ upward.",
       "m": "A1",
       "rules": [
        [
         "Histogram",
         "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
         "fraction upward"
        ]
       ],
       "y": "Grouping shows the shape of large data sets at the cost of the single values."
      },
      {
       "k": "The bars below $4$ hold the other $\\dfrac25$."
      }
     ],
     "ans": "$20$, $\\dfrac35$"
    }
   ],
   "marks": 2,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d10-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Shapes",
   "stem": "The histogram shows ages at a film.\n\n[[bars hist 2 4 7 4 2 | 10 20 30 40 50 60 | xl Age | yl Viewers]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe the shape and name the tallest interval.",
     "sol": [
      {
       "p": "Compare both sides of the middle."
      },
      {
       "w": "Symmetric",
       "r": "The sides mirror.",
       "m": "A1"
      },
      {
       "w": "$30$ to $40$ is tallest",
       "r": "Height $7$.",
       "m": "A1",
       "rules": [
        [
         "Shape of a distribution",
         "symmetric, skewed left, skewed right or uniform; the skew is named for the long tail",
         "film ages"
        ]
       ],
       "y": "The tail shows which side has the few unusual values."
      },
      {
       "k": "The counts read $2, 4, 7, 4, 2$ either way."
      }
     ],
     "ans": "Symmetric, $30$ to $40$"
    }
   ],
   "marks": 2,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d10-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A summary",
   "stem": "The data is $3, 5, 6, 9, 11, 14, 18, 20$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the five-number summary.",
     "sol": [
      {
       "p": "Median, then each half."
      },
      {
       "w": "Median $\\dfrac{9 + 11}{2} = 10$",
       "r": "Middle pair.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 340 100 | plain 0,0 1.5,0 1.5,1.2 0,1.2 | name 0.75,0.6 3 | part 1.5,0 3,0 3,1.2 1.5,1.2 | name 2.25,0.6 5 | part 3,0 4.5,0 4.5,1.2 3,1.2 | name 3.75,0.6 6 | part 4.5,0 6,0 6,1.2 4.5,1.2 | name 5.25,0.6 9 | part 6,0 7.5,0 7.5,1.2 6,1.2 | name 6.75,0.6 11 | part 7.5,0 9,0 9,1.2 7.5,1.2 | name 8.25,0.6 14 | part 9,0 10.5,0 10.5,1.2 9,1.2 | name 9.75,0.6 18 | plain 10.5,0 12,0 12,1.2 10.5,1.2 | name 11.25,0.6 20 | arr 3,-1.1 3,-0.1 | name 3,-1.65 Q1 | arr 6,-1.1 6,-0.1 | name 6,-1.65 median | arr 9,-1.1 9,-0.1 | name 9,-1.65 Q3]]",
       "c": "The median splits the data into two halves of four. Let $Q_1$ and $Q_3$ be the lower and upper quartiles, the middles of the halves."
      },
      {
       "w": "$Q_1 = 5.5$, $Q_3 = 16$",
       "r": "Let $Q_1$ and $Q_3$ be the middles of the halves.",
       "m": "M1"
      },
      {
       "w": "$3, 5.5, 10, 16, 20$",
       "r": "Smallest to largest.",
       "m": "A1",
       "rules": [
        [
         "Five-number summary",
         "smallest, lower quartile, median, upper quartile, largest",
         "eight values"
        ]
       ],
       "y": "The three cuts split the ordered data into four parts with about a quarter in each."
      },
      {
       "k": "The quartiles are middles of $3,5,6,9$ and $11,14,18,20$."
      }
     ],
     "ans": "$3, 5.5, 10, 16, 20$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d10-a-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "Commute",
   "stem": "Ten commute times in minutes are $7, 12, 15, 18, 21, 24, 24, 29, 33, 38$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Count the times in $0$ to $10$, $10$ to $20$, $20$ to $30$ and $30$ to $40$.",
     "sol": [
      {
       "p": "Place each time in one interval."
      },
      {
       "w": "$1, 3, 4, 2$",
       "r": "One interval per value.",
       "m": "M1"
      },
      {
       "w": "These add to $10$",
       "r": "Every time is used once.",
       "m": "A1",
       "rules": [
        [
         "Histogram",
         "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
         "equal intervals"
        ]
       ],
       "y": "Grouping shows the shape of large data sets at the cost of the single values."
      },
      {
       "k": "The intervals cover $7$ to $38$."
      }
     ],
     "ans": "$1, 3, 4, 2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Draw the histogram.",
     "sol": [
      {
       "p": "Heights are the counts."
      },
      {
       "w": "[[bars hist 1 3 4 2 | 0 10 20 30 40 | xl Minutes | yl Times]]",
       "r": "Four touching bars.",
       "m": "M1"
      },
      {
       "w": "The tallest interval is $20$ to $30$",
       "r": "Read the graph back.",
       "m": "A1",
       "rules": [
        [
         "Histogram",
         "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
         "bars touch"
        ]
       ],
       "y": "Grouping shows the shape of large data sets at the cost of the single values."
      },
      {
       "k": "The tallest bar is at $20$ to $30$."
      }
     ],
     "ans": "Histogram of $1, 3, 4, 2$"
    }
   ],
   "marks": 4,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "d10-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Two sports",
   "stem": "The box plots show scores.\n\n[[boxplot 0 30 5 | 5 8 12 20 28 | xl Darts score]]\n\n[[boxplot 0 30 5 | 8 11 13 15 18 | xl Bowls score]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Which has the larger median and which the larger IQR?",
     "sol": [
      {
       "p": "Compare the lines and box widths."
      },
      {
       "w": "Bowls median $13$ is above darts $12$",
       "r": "Middle lines.",
       "m": "A1"
      },
      {
       "w": "Darts IQR $12$ is above bowls $4$",
       "r": "Box widths.",
       "m": "A1",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "two sports"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "k": "Darts has the wider box."
      }
     ],
     "ans": "bowls median; darts IQR"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Describe the darts shape.",
     "sol": [
      {
       "p": "Compare the two sides of the box."
      },
      {
       "w": "The right side is longer than the left",
       "r": "From the median, $28 - 12 = 16$ and $12 - 5 = 7$.",
       "m": "M1"
      },
      {
       "w": "Skewed right",
       "r": "The tail points to high scores.",
       "m": "A1",
       "rules": [
        [
         "Shape of a distribution",
         "symmetric, skewed left, skewed right or uniform; the skew is named for the long tail",
         "from a box plot"
        ]
       ],
       "y": "The tail shows which side has the few unusual values."
      },
      {
       "k": "The top quarter is stretched more than the bottom."
      }
     ],
     "ans": "Skewed right"
    }
   ],
   "marks": 4,
   "pages": [
    3,
    4
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "d10-b-s-m1",
   "type": "mcq",
   "kind": "Stem plot",
   "stem": "What is the range?\n\n| Stem ¦ Leaf\n| $1$ ¦ $4\\;\\; 8$\n| $2$ ¦ $1\\;\\; 3\\;\\; 3$\n| $3$ ¦ $0\\;\\; 1$\n\nKey: $1 \\mid 4$ means $14$.",
   "opts": [
    {
     "t": "$31$",
     "fb": "Take away the smallest.",
     "ok": false,
     "y": "Gave the maximum."
    },
    {
     "t": "$17$",
     "fb": "$31 - 14$.",
     "ok": true
    },
    {
     "t": "$2$",
     "fb": "That counts stems apart.",
     "ok": false,
     "y": "Subtracted stems."
    },
    {
     "t": "$45$",
     "fb": "A range is a difference.",
     "ok": false,
     "y": "Added."
    }
   ],
   "sol": [
    {
     "p": "Find the first and last values in the plot."
    },
    {
     "w": "$31 - 14 = 17$",
     "r": "Ends of the leaves.",
     "rules": [
      [
       "Range",
       "largest value $-$ smallest value",
       "plot ends"
      ]
     ],
     "y": "It is the whole width covered by the data."
    },
    {
     "k": "Adding $17$ to $14$ gives $31$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d10-b-s-m2",
   "type": "mcq",
   "kind": "Intervals",
   "stem": "Which interval holds the most values?\n\n[[bars hist 4 3 8 6 | 50 60 70 80 90 | xl Score | yl Students]]",
   "opts": [
    {
     "t": "$50$ to $60$",
     "fb": "It has four.",
     "ok": false,
     "y": "Chose the first."
    },
    {
     "t": "$60$ to $70$",
     "fb": "It has the fewest.",
     "ok": false,
     "y": "Chose the shortest."
    },
    {
     "t": "$80$ to $90$",
     "fb": "It has six.",
     "ok": false,
     "y": "Chose the second tallest."
    },
    {
     "t": "$70$ to $80$",
     "fb": "Its bar is tallest.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Compare the bar heights."
    },
    {
     "w": "The bar of $8$ is highest",
     "r": "It starts at $70$.",
     "rules": [
      [
       "Histogram",
       "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
       "tallest bar"
      ]
     ],
     "y": "Grouping shows the shape of large data sets at the cost of the single values."
    },
    {
     "k": "No other bar passes $6$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d10-b-s-m3",
   "type": "mcq",
   "kind": "Tail",
   "stem": "A distribution has a long tail toward small values. How is it described?",
   "opts": [
    {
     "t": "Uniform",
     "fb": "A tail is not flat.",
     "ok": false,
     "y": "Ignored the tail."
    },
    {
     "t": "Skewed right",
     "fb": "The tail is on the other side.",
     "ok": false,
     "y": "Named the tall side."
    },
    {
     "t": "Skewed left",
     "fb": "The tail names the skew.",
     "ok": true
    },
    {
     "t": "Symmetric",
     "fb": "One tail is longer.",
     "ok": false,
     "y": "Ignored the difference."
    }
   ],
   "sol": [
    {
     "p": "Name the direction of the tail."
    },
    {
     "f": "[[bars hist 1 1 3 6 9 | 0 10 20 30 40 50 | xl Value | yl Frequency | hl 1,2]]",
     "c": "The tail is the long low part, here on the left."
    },
    {
     "w": "Small values are on the left",
     "r": "So the skew is left.",
     "rules": [
      [
       "Shape of a distribution",
       "symmetric, skewed left, skewed right or uniform; the skew is named for the long tail",
       "tail direction"
      ]
     ],
     "y": "The tail shows which side has the few unusual values."
    },
    {
     "k": "Symmetric shapes have two matching tails."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d10-b-s-m4",
   "type": "mcq",
   "kind": "Quarters",
   "stem": "About what percent of the data lies between $16$ and $30$?\n\n[[boxplot 0 40 5 | 8 16 21 30 37 | xl Value]]",
   "opts": [
    {
     "t": "$14\\%$",
     "fb": "That is the width, not a share.",
     "ok": false,
     "y": "Gave the width."
    },
    {
     "t": "$75\\%$",
     "fb": "It stops at the upper quartile.",
     "ok": false,
     "y": "Counted to the end."
    },
    {
     "t": "$25\\%$",
     "fb": "That is one quarter.",
     "ok": false,
     "y": "Used one section."
    },
    {
     "t": "$50\\%$",
     "fb": "It runs from quartile to quartile.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "See which parts of the plot lie between the two numbers."
    },
    {
     "f": "[[geo auto 340 120 | seg 0,0 12,0 | part 4.8,1.4 9,1.4 9,2.6 4.8,2.6 | seg 2.4,2 4.8,2 | seg 9,2 11.1,2 | bold 6.3,1.4 6.3,2.6 | seg 2.4,1.7 2.4,2.3 | seg 11.1,1.7 11.1,2.3 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 5 | seg 3,-0.15 3,0.15 | name 3,-0.65 10 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 15 | seg 6,-0.15 6,0.15 | name 6,-0.65 20 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 25 | seg 9,-0.15 9,0.15 | name 9,-0.65 30 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 35 | seg 12,-0.15 12,0.15 | name 12,-0.65 40 | name 4.8,3.1 Q1 | name 9,3.1 Q3 | arr 6.9,0.95 4.8,0.95 | arr 6.9,0.95 9,0.95 | name 6.9,0.45 middle half]]",
     "c": "The box runs from $16$ to $30$."
    },
    {
     "w": "The box holds the middle $50\\%$",
     "r": "$16$ and $30$ are the quartiles.",
     "rules": [
      [
       "Five-number summary",
       "smallest, lower quartile, median, upper quartile, largest",
       "box holds half"
      ]
     ],
     "y": "The three cuts split the ordered data into four parts with about a quarter in each."
    },
    {
     "k": "One quarter lies below $16$ and one above $30$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d10-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Making a plot",
   "stem": "The scores are $34, 27, 45, 27, 39, 41, 22$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Make a stem-and-leaf plot and give the median.",
     "sol": [
      {
       "p": "Order the scores first."
      },
      {
       "w": "$22, 27, 27, 34, 39, 41, 45$",
       "r": "Order the list.",
       "m": "M1"
      },
      {
       "w": "[[geo auto | seg 1,-2.5 1,1.5 | seg -1,0.5 4.5,0.5 | name 0,1 Stem | name 2.5,1 Leaf | name 0,0 2 | name 1.8,0 2 | name 2.7,0 7 | name 3.6,0 7 | name 0,-1 3 | name 1.8,-1 4 | name 2.7,-1 9 | name 0,-2 4 | name 1.8,-2 1 | name 2.7,-2 5]]",
       "r": "Stems $2$ to $4$.",
       "m": "A1"
      },
      {
       "w": "Median $34$",
       "r": "The fourth leaf.",
       "m": "A1",
       "rules": [
        [
         "Stem-and-leaf plot",
         "each value is split into a stem, its leading digits, and a leaf, its last digit",
         "and median"
        ]
       ],
       "y": "Every value stays visible while the rows show where the data bunches."
      },
      {
       "k": "Seven leaves match seven scores."
      }
     ],
     "ans": "median $34$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d10-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Heights of boys",
   "stem": "The data is shown.\n\n[[bars hist 3 9 6 2 | 140 150 160 170 180 | xl Height (cm) | yl Students]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What percent are at least $160$ cm?",
     "sol": [
      {
       "p": "Add the right bars over the total."
      },
      {
       "f": "[[bars hist 3 9 6 2 | 140 150 160 170 180 | xl Height (cm) | yl Students | hl 3,4 | vals]]",
       "c": "At least $160$ cm means the last two bars."
      },
      {
       "w": "$6 + 2 = 8$ out of $20$",
       "r": "Bars from $160$.",
       "m": "M1"
      },
      {
       "w": "$40\\%$",
       "r": "Change $\\dfrac{8}{20}$ into a percent.",
       "m": "A1",
       "rules": [
        [
         "Histogram",
         "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
         "percent upward"
        ]
       ],
       "y": "Grouping shows the shape of large data sets at the cost of the single values."
      },
      {
       "k": "The bars below $160$ hold $60\\%$."
      }
     ],
     "ans": "$40\\%$"
    }
   ],
   "marks": 2,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d10-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Compare shapes",
   "stem": "Set P has bar heights $6, 6, 6$ and set Q has $2, 9, 2$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe each shape.",
     "sol": [
      {
       "p": "Compare the heights within each set."
      },
      {
       "w": "P is uniform",
       "r": "All equal.",
       "m": "A1"
      },
      {
       "w": "Q is symmetric with a central peak",
       "r": "Middle bar is highest.",
       "m": "A1",
       "rules": [
        [
         "Shape of a distribution",
         "symmetric, skewed left, skewed right or uniform; the skew is named for the long tail",
         "two sets"
        ]
       ],
       "y": "The tail shows which side has the few unusual values."
      },
      {
       "k": "Both sets read the same from either end."
      }
     ],
     "ans": "uniform; symmetric"
    }
   ],
   "marks": 2,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d10-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "From the summary",
   "stem": "A data set has smallest $2$, lower quartile $6$, median $9$, upper quartile $14$ and largest $19$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Draw a box plot and give the IQR.",
     "sol": [
      {
       "p": "Mark the five numbers, then subtract the quartiles."
      },
      {
       "w": "[[boxplot 0 20 2 | 2 6 9 14 19 | xl Value]]",
       "r": "Box from $6$ to $14$ with a line at $9$.",
       "m": "M1"
      },
      {
       "w": "$14 - 6$",
       "r": "Upper less lower quartile.",
       "m": "M1"
      },
      {
       "w": "$8$",
       "r": "The interquartile range.",
       "m": "A1",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "from a summary"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "k": "The box is $8$ units wide on the scale."
      }
     ],
     "ans": "$8$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d10-b-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "Reading marks",
   "stem": "Marks are shown in a stem plot.\n\n| Stem ¦ Leaf\n| $5$ ¦ $2\\;\\; 5$\n| $6$ ¦ $1\\;\\; 4\\;\\; 8$\n| $7$ ¦ $3\\;\\; 9$\n| $8$ ¦ $6$\n\nKey: $5 \\mid 2$ means $52$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Count the marks in $50$ to $60$, $60$ to $70$, $70$ to $80$ and $80$ to $90$.",
     "sol": [
      {
       "p": "Each stem is one interval."
      },
      {
       "w": "$2, 3, 2, 1$",
       "r": "Leaves in each row.",
       "m": "M1"
      },
      {
       "w": "These add to $8$",
       "r": "All marks used.",
       "m": "A1",
       "rules": [
        [
         "Stem-and-leaf plot",
         "each value is split into a stem, its leading digits, and a leaf, its last digit",
         "rows as intervals"
        ]
       ],
       "y": "Every value stays visible while the rows show where the data bunches."
      },
      {
       "k": "There are eight leaves."
      }
     ],
     "ans": "$2, 3, 2, 1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Draw the histogram and name the tallest interval.",
     "sol": [
      {
       "p": "Use the row counts as heights."
      },
      {
       "w": "[[bars hist 2 3 2 1 | 50 60 70 80 90 | xl Mark | yl Students]]",
       "r": "Turning the plot on its side gives the same shape.",
       "m": "M1"
      },
      {
       "w": "$60$ to $70$",
       "r": "The row with three leaves.",
       "m": "A1",
       "rules": [
        [
         "Histogram",
         "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
         "from a stem plot"
        ]
       ],
       "y": "Grouping shows the shape of large data sets at the cost of the single values."
      },
      {
       "k": "The tallest bar matches the longest row."
      }
     ],
     "ans": "$60$ to $70$"
    }
   ],
   "marks": 4,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "d10-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A race",
   "stem": "Race times in seconds are $12, 13, 14, 14, 15, 17, 24$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the five-number summary.",
     "sol": [
      {
       "p": "Order, median, then quartiles."
      },
      {
       "w": "Median $14$",
       "r": "Fourth of seven.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 310 100 | plain 0,0 1.5,0 1.5,1.2 0,1.2 | name 0.75,0.6 12 | part 1.5,0 3,0 3,1.2 1.5,1.2 | name 2.25,0.6 13 | plain 3,0 4.5,0 4.5,1.2 3,1.2 | name 3.75,0.6 14 | part 4.5,0 6,0 6,1.2 4.5,1.2 | name 5.25,0.6 14 | plain 6,0 7.5,0 7.5,1.2 6,1.2 | name 6.75,0.6 15 | part 7.5,0 9,0 9,1.2 7.5,1.2 | name 8.25,0.6 17 | plain 9,0 10.5,0 10.5,1.2 9,1.2 | name 9.75,0.6 24 | arr 2.25,-1.1 2.25,-0.1 | name 2.25,-1.65 Q1 | arr 5.25,-1.1 5.25,-0.1 | name 5.25,-1.65 median | arr 8.25,-1.1 8.25,-0.1 | name 8.25,-1.65 Q3]]",
       "c": "The median splits the data. Let $Q_1$ and $Q_3$ be the lower and upper quartiles, the middles of the two halves."
      },
      {
       "w": "$Q_1 = 13$, $Q_3 = 17$",
       "r": "Let $Q_1$ and $Q_3$ be the middles of each half.",
       "m": "M1"
      },
      {
       "w": "$12, 13, 14, 17, 24$",
       "r": "The five values.",
       "m": "A1",
       "rules": [
        [
         "Five-number summary",
         "smallest, lower quartile, median, upper quartile, largest",
         "seven values"
        ]
       ],
       "y": "The three cuts split the ordered data into four parts with about a quarter in each."
      },
      {
       "k": "Three values are below $14$ and three above."
      }
     ],
     "ans": "$12,13,14,17,24$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Which way is the data skewed?",
     "sol": [
      {
       "p": "Compare the two tails."
      },
      {
       "f": "[[geo auto 340 120 | seg 0,0 12,0 | poly 2.25,1.4 5.25,1.4 5.25,2.6 2.25,2.6 | seg 1.5,2 2.25,2 | seg 5.25,2 10.5,2 | bold 3,1.4 3,2.6 | seg 1.5,1.7 1.5,2.3 | seg 10.5,1.7 10.5,2.3 | seg 0,-0.15 0,0.15 | name 0,-0.65 10 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 12 | seg 3,-0.15 3,0.15 | name 3,-0.65 14 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 16 | seg 6,-0.15 6,0.15 | name 6,-0.65 18 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 20 | seg 9,-0.15 9,0.15 | name 9,-0.65 22 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 24 | seg 12,-0.15 12,0.15 | name 12,-0.65 26]]",
       "c": "The right side is much longer than the left."
      },
      {
       "w": "Right, since $24$ stretches far above",
       "r": "Longer upper tail.",
       "m": "A1",
       "rules": [
        [
         "Shape of a distribution",
         "symmetric, skewed left, skewed right or uniform; the skew is named for the long tail",
         "from values"
        ]
       ],
       "y": "The tail shows which side has the few unusual values."
      },
      {
       "k": "The upper whisker is $7$ long and the lower only $1$."
      }
     ],
     "ans": "Right"
    }
   ],
   "marks": 4,
   "pages": [
    3,
    4
   ],
   "calc": true
  }
 ]
};
