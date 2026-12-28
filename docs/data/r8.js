window.UNITS=window.UNITS||{};
window.UNITS.r8={
 "id": "r8",
 "no": 8,
 "title": "Univariate Statistics",
 "pages": [
  {
   "n": 1,
   "title": "Types of data and column graphs",
   "skills": "7.33",
   "topic": "Describing data",
   "uses": [],
   "goal": "Sort variables by type and use a column graph for discrete data.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r8-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which variable is continuous?",
     "opts": [
      {
       "t": "The time a student takes to finish a race",
       "fb": "Time is measured, and it can take any value in an interval.",
       "ok": true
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
       "t": "A shoe size, such as $7$, $7\\tfrac12$ or $8$",
       "fb": "Fractions are allowed, but there are gaps between the possible values.",
       "ok": false,
       "y": "Half sizes are still a fixed list with jumps between them."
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
     "id": "r8-p1-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A height is recorded as \"$172$ cm, to the nearest cm\". What does this tell you about the variable?",
     "opts": [
      {
       "t": "The height is exactly $172$ cm",
       "fb": "Rounded values stand for an interval.",
       "ok": false,
       "y": "Took a rounded record as the true value."
      },
      {
       "t": "Height is neither one",
       "fb": "It is measured, so it is continuous.",
       "ok": false,
       "y": "Ruled out both kinds, although every numerical measurement is one of them."
      },
      {
       "t": "Height is discrete, because $172$ is a whole number",
       "fb": "Look at the quantity, not at how it was rounded.",
       "ok": false,
       "y": "Judged the type from how the number was written down."
      },
      {
       "t": "Height is continuous, and rounding made the recorded value look discrete",
       "fb": "The real height is anywhere from $171.5$ to $172.5$ cm.",
       "ok": true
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
     "id": "r8-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says, \"A phone number is quantitative data, because it is made of digits.\" What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong. All numbers are quantitative data.",
       "fb": "Ask if the number counts or measures something.",
       "ok": false,
       "y": "Decided from the digits only."
      },
      {
       "t": "A phone number is too long to be data.",
       "fb": "The length does not matter.",
       "ok": false,
       "y": "Used a reason that is not a rule."
      },
      {
       "t": "A phone number is continuous.",
       "fb": "Continuous data come from measuring.",
       "ok": false,
       "y": "Mixed up two types."
      },
      {
       "t": "A phone number is a label. It does not count or measure anything.",
       "fb": "Adding or averaging phone numbers has no meaning, so the data are qualitative.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Ask what the number tells you. Quantitative data count or measure something."
      },
      {
       "w": "The mean of two phone numbers has no meaning",
       "r": "Test it with a calculation.",
       "rules": [
        [
         "Types of data",
         "qualitative: categories or labels; quantitative: counts or measurements",
         "a label, not a count or a measurement"
        ]
       ],
       "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
      },
      {
       "k": "House numbers and ID numbers are labels in the same way."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p1-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "You ask $40$ families how many bicycles they own. The answers are $0$, $1$, $2$, $3$ and $4$. Which display fits these data?",
     "opts": [
      {
       "t": "A histogram with bars that touch",
       "fb": "Touching bars show continuous data in intervals.",
       "ok": false,
       "y": "Mixed up the two graphs."
      },
      {
       "t": "A cumulative frequency graph",
       "fb": "That is most useful for grouped, continuous data.",
       "ok": false,
       "y": "Chose a display for continuous data."
      },
      {
       "t": "A scatter plot",
       "fb": "A scatter plot needs two quantities for each family.",
       "ok": false,
       "y": "Chose a graph for two variables."
      },
      {
       "t": "A column graph with gaps between the columns",
       "fb": "The number of bicycles is discrete, so the columns stand apart.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Decide first if the data are discrete or continuous."
      },
      {
       "w": "A number of bicycles is counted, so it is discrete",
       "r": "No value between $1$ and $2$ is possible.",
       "rules": [
        [
         "Discrete or continuous",
         "separate values only: discrete; every value in an interval: continuous",
         "$0, 1, 2, 3, 4$ only"
        ]
       ],
       "y": "Ask whether a value halfway between two inputs would make sense."
      },
      {
       "f": "[[bars 7 14 11 5 3 | 0 1 2 3 4 | xl Bicycles | yl Families]]",
       "c": "Each column stands for one value."
      },
      {
       "k": "All $40$ families are in this example: $7 + 14 + 11 + 5 + 3 = 40$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p1-f1",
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
     "id": "r8-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Pets",
     "stem": "A class records the number of pets in $25$ homes.\n\n[[bars 6 9 5 3 2 | 0 1 2 3 4 | xl Pets | yl Homes | vals]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write down the mode.",
       "sol": [
        {
         "p": "The mode belongs to the tallest column."
        },
        {
         "w": "$1$ pet",
         "r": "Read the value under the column, not its height.",
         "m": "A1",
         "rules": [
          [
           "Mode",
           "the value that appears most often",
           "the column with frequency $9$"
          ]
         ],
         "y": "It names the most common result, and there can be none or several."
        },
        {
         "k": "No other column is as tall as $9$."
        }
       ],
       "ans": "$1$ pet"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many homes have at least $2$ pets?",
       "sol": [
        {
         "p": "\"At least $2$\" means $2$, $3$ or $4$."
        },
        {
         "w": "$5 + 3 + 2$",
         "r": "Add the three columns on the right.",
         "m": "M1",
         "rules": [
          [
           "Relative frequency",
           "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
           "first find the part, then the total"
          ]
         ],
         "y": "Counting per $100$ puts groups of different sizes on equal terms."
        },
        {
         "w": "$10$ homes",
         "r": "Work out the sum.",
         "m": "A1"
        },
        {
         "k": "The other homes are $6 + 9 = 15$, and $25 - 15 = 10$."
        }
       ],
       "ans": "$10$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "What percent of the homes have no pets?",
       "sol": [
        {
         "p": "Divide the number of homes with $0$ pets by all the homes."
        },
        {
         "w": "$\\dfrac{6}{25}$",
         "r": "$6$ of the $25$ homes.",
         "m": "M1",
         "rules": [
          [
           "Relative frequency",
           "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
           "part $6$, total $25$"
          ]
         ],
         "y": "Counting per $100$ puts groups of different sizes on equal terms."
        },
        {
         "w": "$24\\%$",
         "r": "Multiply by $100$.",
         "m": "A1"
        },
        {
         "k": "With $100$ homes in place of $25$, all counts are four times as large: $6 \\times 4 = 24$."
        }
       ],
       "ans": "$24\\%$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r8-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Planning a survey",
     "stem": "A student asks $20$ people two questions: \"How many cups of water did you drink today?\" and \"How long did you sleep last night?\" The answers to the first question are\n$$3, \\; 5, \\; 4, \\; 4, \\; 6, \\; 2, \\; 5, \\; 4, \\; 3, \\; 4, \\; 7, \\; 5, \\; 4, \\; 3, \\; 6, \\; 5, \\; 4, \\; 2, \\; 5, \\; 4$$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Make a frequency table for the first question and draw a column graph.",
       "sol": [
        {
         "p": "Go through the list once with tally marks. Then check the total."
        },
        {
         "w": "frequencies $2, 3, 7, 5, 2, 1$ for $2, 3, 4, 5, 6, 7$ cups",
         "r": "Count each value.",
         "m": "A1",
         "rules": [
          [
           "Frequency table",
           "each value, or interval, with the number of times it appears",
           "each value with the number of times it appears"
          ]
         ],
         "y": "It shortens a long list, and the frequencies add to the number of values."
        },
        {
         "w": "$2 + 3 + 7 + 5 + 2 + 1 = 20$",
         "r": "The total must be the number of people.",
         "m": "A1"
        },
        {
         "w": "[[bars 2 3 7 5 2 1 | 2 3 4 5 6 7 | xl Cups of water | yl People]]",
         "r": "Leave gaps, because the data are discrete.",
         "m": "A1"
        },
        {
         "k": "The most common answer in the list is $4$, and the column for $4$ is the tallest."
        }
       ],
       "ans": "Frequencies $2, 3, 7, 5, 2, 1$ for $2$ to $7$ cups"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which type of data does the second question give? Which graph would you use for it?",
       "sol": [
        {
         "p": "Time is measured, not counted."
        },
        {
         "w": "Quantitative and continuous",
         "r": "Any value in an interval is possible.",
         "m": "A1",
         "rules": [
          [
           "Discrete or continuous",
           "separate values only: discrete; every value in an interval: continuous",
           "time takes every value in an interval"
          ]
         ],
         "y": "Ask whether a value halfway between two inputs would make sense."
        },
        {
         "w": "A histogram",
         "r": "Group the times in equal intervals, with bars that touch.",
         "m": "A1"
        },
        {
         "k": "Two people can sleep $7.4$ h and $7.45$ h, so there is no list of separate values."
        }
       ],
       "ans": "Continuous; a histogram"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Write a third question that gives qualitative data.",
       "sol": [
        {
         "p": "The answer must be a category, not a count or a measurement."
        },
        {
         "w": "For example, \"What is your favorite drink?\"",
         "r": "Any question answered with a word or label.",
         "m": "A1",
         "rules": [
          [
           "Types of data",
           "qualitative: categories or labels; quantitative: counts or measurements",
           "the answers are categories"
          ]
         ],
         "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
        },
        {
         "k": "The answers cannot be added or averaged."
        }
       ],
       "ans": "For example, \"What is your favorite drink?\""
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Mean, median, mode and missing values",
   "skills": "7.01, 7.02, 7.24, 7.25",
   "topic": "Center",
   "uses": [],
   "goal": "Find the measures of center and the range, and use them to find a missing value.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r8-p2-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Find the median of $14, \\; 9, \\; 21, \\; 6, \\; 17, \\; 10$.",
     "opts": [
      {
       "t": "$10$",
       "fb": "There are two middle values.",
       "ok": false,
       "y": "Took only the lower of the two."
      },
      {
       "t": "$12.8$",
       "fb": "This is the mean.",
       "ok": false,
       "y": "Found the mean in place of the median."
      },
      {
       "t": "$13.5$",
       "fb": "This is halfway between $21$ and $6$, the middle of the unordered list.",
       "ok": false,
       "y": "Forgot to put the values in order."
      },
      {
       "t": "$12$",
       "fb": "Halfway between $10$ and $14$ in the ordered list.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Put the values in order first. With $6$ values there are two in the middle."
      },
      {
       "w": "$6, \\; 9, \\; 10, \\; 14, \\; 17, \\; 21$",
       "r": "Write the values in order."
      },
      {
       "w": "$\\dfrac{10 + 14}{2} = 12$",
       "r": "Take the point halfway between the 3rd and 4th values.",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         ""
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "Three values are below $12$ and three are above."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p2-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "The mean of $8$ numbers is $15$. One number, $22$, is removed. How do you start to find the new mean?",
     "opts": [
      {
       "t": "Subtract: $15 - 22$",
       "fb": "A mean and a value cannot be combined in this way.",
       "ok": false,
       "y": "Took the value away from the mean."
      },
      {
       "t": "Find the median of the $8$ numbers",
       "fb": "The numbers are not known.",
       "ok": false,
       "y": "Changed to another measure."
      },
      {
       "t": "Find the total: $8 \\times 15$",
       "fb": "The total changes by exactly $22$.",
       "ok": true
      },
      {
       "t": "Divide: $15 \\div 7$",
       "fb": "The total must be found first.",
       "ok": false,
       "y": "Divided the mean by the new number of values."
      }
     ],
     "sol": [
      {
       "p": "You do not know the single numbers, but the mean and the number of values give their total."
      },
      {
       "w": "$8 \\times 15 = 120$",
       "r": "Multiply back to get the total.",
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
       "w": "$\\dfrac{120 - 22}{7} = 14$",
       "r": "Remove $22$ and divide by $7$."
      },
      {
       "k": "The number that left was above the mean, so the mean has to go down."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p2-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "There are $15$ values in order. Which one is the median?",
     "opts": [
      {
       "t": "$7.5$",
       "fb": "This is not a position of a value.",
       "ok": false,
       "y": "Used $\\dfrac{n}{2}$ for a small list."
      },
      {
       "t": "The $7$th value",
       "fb": "Then there are $6$ values below and $8$ above.",
       "ok": false,
       "y": "Divided $15$ by $2$ and rounded down."
      },
      {
       "t": "The $8$th value",
       "fb": "There are $7$ values on each side of it.",
       "ok": true
      },
      {
       "t": "The mean of the $7$th and $8$th values",
       "fb": "This is for an even number of values.",
       "ok": false,
       "y": "Used the rule for even $n$."
      }
     ],
     "sol": [
      {
       "p": "The median has as many values below it as above it."
      },
      {
       "w": "$\\dfrac{15 + 1}{2} = 8$",
       "r": "Find the middle position.",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "$n = 15$"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "Positions $1$ to $7$ are below and $9$ to $15$ are above: $7$ on each side."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The values $4, \\; 6, \\; k, \\; 11$ are in order. Their median is $7$. What is $k$?",
     "opts": [
      {
       "t": "$8$",
       "fb": "The median is halfway between $6$ and $k$.",
       "ok": true
      },
      {
       "t": "$9$",
       "fb": "That makes the median $7.5$.",
       "ok": false,
       "y": "Used the middle of the whole range."
      },
      {
       "t": "$7$",
       "fb": "The median of four values need not be one of them.",
       "ok": false,
       "y": "Used the median as the missing value."
      },
      {
       "t": "$1$",
       "fb": "Double the median and then subtract $6$.",
       "ok": false,
       "y": "Subtracted $6$ from $7$."
      }
     ],
     "sol": [
      {
       "p": "With four values, the median is the mean of the two in the middle."
      },
      {
       "w": "$\\dfrac{6 + k}{2} = 7$",
       "r": "Write the median with the unknown.",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "halfway between $6$ and $k$"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "w": "$6 + k = 14$, so $k = 8$",
       "r": "Multiply by $2$, then subtract $6$."
      },
      {
       "k": "$4, 6, 8, 11$ is in order, and halfway between $6$ and $8$ is $7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Goals in training",
     "stem": "In seven training games a player scores $1, \\; 4, \\; 2, \\; 6, \\; 3, \\; 2, \\; 3$ goals.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the mean.",
       "sol": [
        {
         "p": "Share the total number of goals equally among the seven games."
        },
        {
         "w": "$\\dfrac{1 + 4 + 2 + 6 + 3 + 2 + 3}{7} = \\dfrac{21}{7}$",
         "r": "Add the goals and divide by the number of games.",
         "m": "M1",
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
         "w": "$= 3$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "The distances below the mean, $2 + 1 + 1 = 4$, equal the distances above it, $1 + 3 = 4$."
        }
       ],
       "ans": "$3$ goals"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the median.",
       "sol": [
        {
         "p": "Order the values and take the middle one, the 4th of $7$."
        },
        {
         "w": "$1, \\; 2, \\; 2, \\; 3, \\; 3, \\; 4, \\; 6$",
         "r": "Write them in order.",
         "m": "M1"
        },
        {
         "w": "$3$",
         "r": "Take the 4th value.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           ""
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "k": "Three values are on each side of the 4th one."
        }
       ],
       "ans": "$3$ goals"
      }
     ],
     "marks": 4
    },
    {
     "id": "r8-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A missing score",
     "stem": "Six students take a quiz. Five of the scores are $13, \\; 17, \\; 9, \\; 15, \\; 16$. The mean of all six scores is $13$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the sixth score.",
       "sol": [
        {
         "p": "The mean and the number of students give the total of all six scores."
        },
        {
         "w": "$6 \\times 13 = 78$",
         "r": "Find the total.",
         "m": "M1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "total $= 13 \\times 6$"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "w": "$78 - (13 + 17 + 9 + 15 + 16) = 78 - 70 = 8$",
         "r": "Take away the scores you know.",
         "m": "A1"
        },
        {
         "k": "The five known scores have mean $14$, so the sixth must be low to bring the mean down to $13$."
        }
       ],
       "ans": "$8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the median and the range of the six scores.",
       "sol": [
        {
         "p": "Put the scores in order first."
        },
        {
         "w": "$8, 9, 13, 15, 16, 17$: median $\\dfrac{13 + 15}{2} = 14$",
         "r": "Six values, so use the two in the middle.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           "third and fourth values"
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "w": "range $= 17 - 8 = 9$",
         "r": "Largest minus smallest.",
         "m": "A1",
         "rules": [
          [
           "Range",
           "largest value $-$ smallest value",
           "$17$ and $8$"
          ]
         ],
         "y": "It is the whole width covered by the data."
        },
        {
         "k": "Three scores are below $14$ and three are above."
        }
       ],
       "ans": "Median $14$, range $9$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r8-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Building a data set",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Five whole numbers have median $8$, mean $9$ and largest value $15$. The smallest value is $5$, and it appears once. Find the other two numbers if all five are different.",
       "sol": [
        {
         "p": "Write the ordered list with letters for the unknown numbers, then use the total."
        },
        {
         "w": "$5, \\; a, \\; 8, \\; b, \\; 15$",
         "r": "Let $a$ and $b$ be the 2nd and 4th numbers.",
         "m": "M1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           ""
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "w": "$5 + a + 8 + b + 15 = 45$, so $a + b = 17$",
         "r": "The total is $5 \\times 9$.",
         "m": "M1",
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
         "w": "$a = 6$, $b = 11$ or $a = 7$, $b = 10$",
         "r": "$a$ must be $6$ or $7$, and $b$ must be from $9$ to $14$.",
         "m": "A1"
        },
        {
         "k": "$5 + 6 + 8 + 11 + 15 = 45$ and $5 + 7 + 8 + 10 + 15 = 45$."
        }
       ],
       "ans": "$6$ and $11$, or $7$ and $10$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The largest value, $15$, is changed to $40$. Without the other numbers, find the new median and the new mean.",
       "sol": [
        {
         "p": "The middle place does not move, but the total grows."
        },
        {
         "w": "The median stays $8$",
         "r": "The 3rd value is the same.",
         "m": "A1",
         "rules": [
          [
           "Resistant measure",
           "the median and the IQR hardly change with an extreme value; the mean, SD and range do",
           ""
          ]
         ],
         "y": "Only the order of the middle values counts for the median and the IQR, not how far away the ends are."
        },
        {
         "w": "$\\dfrac{45 + 25}{5} = 14$",
         "r": "The total grows by $40 - 15 = 25$.",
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
         "k": "The mean rises by $\\dfrac{25}{5} = 5$, from $9$ to $14$."
        }
       ],
       "ans": "Median $8$, mean $14$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Describe data for which the mean is smaller than the median, and give an example with five values.",
       "sol": [
        {
         "p": "The mean follows the tail, so put the tail on the low side."
        },
        {
         "w": "Data that are skewed left, with a few very small values",
         "r": "Describe the shape.",
         "m": "A1",
         "rules": [
          [
           "Mean and shape",
           "the mean is pulled toward the long tail; in a symmetric distribution mean and median are about equal",
           ""
          ]
         ],
         "y": "Far values add a lot to the total but count as only one value for the median."
        },
        {
         "w": "For example $1, \\; 8, \\; 9, \\; 9, \\; 10$: median $9$, mean $7.4$",
         "r": "Give and check an example.",
         "m": "A1"
        },
        {
         "k": "Four of the five values are above the mean, because $1$ pulls it down."
        }
       ],
       "ans": "Skewed left, for example $1, 8, 9, 9, 10$"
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
   "title": "Outliers and the best measure of center",
   "skills": "7.03, 7.04, 7.05, 7.16",
   "topic": "Center",
   "uses": [
    2
   ],
   "goal": "See an outlier, say what it does to the mean, median and mode, and choose the best measure.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r8-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A few houses in a small town are extremely expensive. How do the mean and the median price compare?",
     "opts": [
      {
       "t": "Nothing can be said without the prices.",
       "fb": "The shape already gives the order.",
       "ok": false,
       "y": "Did not use the shape."
      },
      {
       "t": "The mean is greater than the median.",
       "fb": "The very high prices pull the mean up.",
       "ok": true
      },
      {
       "t": "They are equal.",
       "fb": "This happens for symmetric data.",
       "ok": false,
       "y": "Used the rule for a symmetric distribution."
      },
      {
       "t": "The median is greater than the mean.",
       "fb": "The tail is on the high side.",
       "ok": false,
       "y": "Reversed the effect of the tail."
      }
     ],
     "sol": [
      {
       "p": "Think about which measure uses the actual size of the highest prices."
      },
      {
       "w": "The mean adds up all prices, the median only looks at the middle one",
       "r": "Compare how they are found.",
       "rules": [
        [
         "Mean and shape",
         "the mean is pulled toward the long tail; in a symmetric distribution mean and median are about equal",
         ""
        ]
       ],
       "y": "Far values add a lot to the total but count as only one value for the median."
      },
      {
       "k": "Prices $2$, $2$, $3$, $4$, $29$ (in million baht) have median $3$ and mean $8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p3-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A company says, \"The average pay is $62$ thousand baht a month.\" The median pay is $34$ thousand baht. What do these numbers suggest?",
     "opts": [
      {
       "t": "Half of the staff earn more than $62$ thousand baht.",
       "fb": "Half earn more than the median, $34$ thousand.",
       "ok": false,
       "y": "Read the mean as the middle."
      },
      {
       "t": "Most people earn about $62$ thousand baht.",
       "fb": "At least half earn $34$ thousand or less.",
       "ok": false,
       "y": "Took the mean as the typical value."
      },
      {
       "t": "A few people earn much more than most of the others.",
       "fb": "The mean is far above the median.",
       "ok": true
      },
      {
       "t": "One of the numbers must be wrong.",
       "fb": "Mean and median can be very different.",
       "ok": false,
       "y": "Expected the two to agree."
      }
     ],
     "sol": [
      {
       "p": "Compare the two measures. A big gap tells you about the shape."
      },
      {
       "w": "$62 > 34$, so the distribution is skewed right",
       "r": "Use the order of mean and median.",
       "rules": [
        [
         "Mean and shape",
         "the mean is pulled toward the long tail; in a symmetric distribution mean and median are about equal",
         ""
        ]
       ],
       "y": "Far values add a lot to the total but count as only one value for the median."
      },
      {
       "k": "Eight people at $30$, one at $50$ and a director at $330$ would have the median $30$ and the mean $62$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p3-m3",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The dotplot shows the number of apps that $9$ students opened in an hour.\n\n[[dotplot 0 16 2 | 3 4x2 5x2 6x2 7 14 | xl Apps opened]]\n\nThe student with $14$ made a mistake, and the value should be $8$. How do the mean and median change?",
     "opts": [
      {
       "t": "Both fall.",
       "fb": "The 5th value is still $5$.",
       "ok": false,
       "y": "Thought that every change moves the median."
      },
      {
       "t": "The mean stays the same and the median falls.",
       "fb": "The total falls by $6$.",
       "ok": false,
       "y": "Swapped the two measures."
      },
      {
       "t": "The mean falls and the median stays the same.",
       "fb": "Only the total changes, not the middle value.",
       "ok": true
      },
      {
       "t": "Neither changes.",
       "fb": "The total is part of the mean.",
       "ok": false,
       "y": "Thought that one value cannot matter."
      }
     ],
     "sol": [
      {
       "p": "Follow the change through each measure: the total for the mean and the middle position for the median."
      },
      {
       "w": "Mean: from $\\dfrac{54}{9} = 6$ to $\\dfrac{48}{9} = 5.33$",
       "r": "The total falls by $6$.",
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
       "w": "Median: the 5th value is $5$ before and after",
       "r": "The order in the middle is unchanged.",
       "rules": [
        [
         "Resistant measure",
         "the median and the IQR hardly change with an extreme value; the mean, SD and range do",
         ""
        ]
       ],
       "y": "Only the order of the middle values counts for the median and the IQR, not how far away the ends are."
      },
      {
       "k": "$8$ is still the largest value, so the first eight values keep their places."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p3-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want the most useful single number for the size of T-shirt to order for a team. Which measure do you use?",
     "opts": [
      {
       "t": "The mode",
       "fb": "The most common size fits the most people.",
       "ok": true
      },
      {
       "t": "The mean",
       "fb": "The mean may be a size that does not exist.",
       "ok": false,
       "y": "Used the mean for every question."
      },
      {
       "t": "The median",
       "fb": "The middle size is not always the most common one.",
       "ok": false,
       "y": "Chose the middle in place of the most common."
      },
      {
       "t": "The range",
       "fb": "The range measures spread, not a typical value.",
       "ok": false,
       "y": "Mixed up spread and center."
      }
     ],
     "sol": [
      {
       "p": "Think about what the number is for. Here you need the size that most people wear."
      },
      {
       "w": "The most common size is the mode",
       "r": "Shirts come only in fixed sizes.",
       "rules": [
        [
         "Mode",
         "the value that appears most often",
         "the size that appears most often"
        ]
       ],
       "y": "It names the most common result, and there can be none or several."
      },
      {
       "k": "For sizes S, M, M, M, L, XL the mode is M, a real size that fits three people."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One long phone call",
     "stem": "The lengths of eight phone calls, in minutes, are $4, \\; 6, \\; 3, \\; 5, \\; 6, \\; 4, \\; 6, \\; 46$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Which value is an outlier?",
       "sol": [
        {
         "p": "Look for a value far from all the others."
        },
        {
         "w": "$46$",
         "r": "The other calls are from $3$ to $6$ minutes.",
         "m": "A1",
         "rules": [
          [
           "Outlier",
           "a point that lies far from the pattern of the others",
           "far from the rest of the data"
          ]
         ],
         "y": "One unusual point can be spotted only by comparing it with where the rest lie."
        },
        {
         "k": "The gap from $6$ to $46$ is $40$, much more than the $3$ minutes between the other values."
        }
       ],
       "ans": "$46$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the mean and the median.",
       "sol": [
        {
         "p": "Add for the mean. Put the values in order for the median."
        },
        {
         "w": "mean $= \\dfrac{80}{8} = 10$ minutes",
         "r": "The sum is $80$.",
         "m": "A1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "sum $80$, $8$ values"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "w": "$3, 4, 4, 5, 6, 6, 6, 46$",
         "r": "Write the values in order.",
         "m": "M1"
        },
        {
         "w": "median $= \\dfrac{5 + 6}{2} = 5.5$ minutes",
         "r": "Take the fourth and fifth values.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           "halfway between $5$ and $6$"
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "k": "Seven of the eight calls are shorter than the mean, which shows how far one value pulled it."
        }
       ],
       "ans": "Mean $10$ minutes, median $5.5$ minutes"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Which one describes a typical call better?",
       "sol": [
        {
         "p": "Compare both numbers with the list."
        },
        {
         "w": "The median, because the outlier makes the mean too large",
         "r": "Only one call is longer than $10$ minutes.",
         "m": "R1",
         "rules": [
          [
           "Resistant measure",
           "the median and the IQR hardly change with an extreme value; the mean, SD and range do",
           "the median hardly changes with an outlier"
          ]
         ],
         "y": "Only the order of the middle values counts for the median and the IQR, not how far away the ends are."
        },
        {
         "k": "Most calls are between $3$ and $6$ minutes, and $5.5$ is in that range."
        }
       ],
       "ans": "The median, $5.5$ minutes"
      }
     ],
     "marks": 5
    },
    {
     "id": "r8-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Pocket money",
     "stem": "Ten students write down their weekly pocket money in baht.\n\n| Student ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$ ¦ $6$ ¦ $7$ ¦ $8$ ¦ $9$ ¦ $10$\n| Money ¦ $200$ ¦ $250$ ¦ $250$ ¦ $300$ ¦ $300$ ¦ $320$ ¦ $350$ ¦ $380$ ¦ $400$ ¦ $1500$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the mean and the median.",
       "sol": [
        {
         "p": "The values are already in order. With ten values, the median is halfway between the 5th and the 6th."
        },
        {
         "w": "$\\bar{x} = \\dfrac{4250}{10} = 425$",
         "r": "Divide the total by $10$.",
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
         "w": "$\\dfrac{300 + 320}{2} = 310$",
         "r": "Take the middle of the 5th and 6th values.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           ""
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "k": "The mean is pulled above nine of the ten values, a sign of an extreme value."
        }
       ],
       "ans": "Mean $425$ baht, median $310$ baht"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which measure describes a typical student better? Explain.",
       "sol": [
        {
         "p": "Ask if one value has too much influence."
        },
        {
         "w": "The median",
         "r": "Choose the measure.",
         "m": "A1"
        },
        {
         "w": "The value $1500$ pulls the mean up to $425$, more than nine of the ten students get",
         "r": "Give the reason with numbers.",
         "m": "R1",
         "rules": [
          [
           "Resistant measure",
           "the median and the IQR hardly change with an extreme value; the mean, SD and range do",
           ""
          ]
         ],
         "y": "Only the order of the middle values counts for the median and the IQR, not how far away the ends are."
        },
        {
         "k": "Without the last student the mean would be about $306$ baht, close to the median."
        }
       ],
       "ans": "The median, because $1500$ is an outlier that raises the mean"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "An eleventh student joins, and the mean becomes $410$ baht. How much does this student get?",
       "sol": [
        {
         "p": "Compare the new total with the old one."
        },
        {
         "w": "$11 \\times 410 = 4510$",
         "r": "Find the new total.",
         "m": "M1",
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
         "w": "$4510 - 4250 = 260$",
         "r": "Subtract the old total.",
         "m": "A1"
        },
        {
         "k": "$260$ is less than $425$, and the mean did go down."
        }
       ],
       "ans": "$260$ baht"
      }
     ],
     "marks": 6
    },
    {
     "id": "r8-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Three numbers in an advertisement",
     "stem": "The monthly pay of the $9$ workers in a small company, in thousand baht, is\n$$18, \\; 18, \\; 18, \\; 21, \\; 24, \\; 26, \\; 27, \\; 30, \\; 142$$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the mean, the median and the mode.",
       "sol": [
        {
         "p": "The list is in order. Find each measure from its meaning."
        },
        {
         "w": "mean $= \\dfrac{324}{9} = 36$",
         "r": "Add the values and divide by $9$.",
         "m": "A1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "sum $324$, $9$ values"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "w": "median $= 24$",
         "r": "The fifth of nine values.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           "four values on each side"
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "w": "mode $= 18$",
         "r": "It appears three times.",
         "m": "A1",
         "rules": [
          [
           "Mode",
           "the value that appears most often",
           "most frequent value"
          ]
         ],
         "y": "It names the most common result, and there can be none or several."
        },
        {
         "k": "The order mode, median, mean is usual for data with a long tail on the right."
        }
       ],
       "ans": "Mean $36$, median $24$, mode $18$ (thousand baht)"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The company writes, \"Our average pay is $36$ thousand baht.\" Is this true? Is it fair?",
       "sol": [
        {
         "p": "Compare $36$ with the pay of each worker."
        },
        {
         "w": "It is true, because the mean is $36$",
         "r": "The word \"average\" can mean the mean.",
         "m": "A1"
        },
        {
         "w": "It is not fair: eight of the nine workers earn less than $36$",
         "r": "One very high value pulls the mean up.",
         "m": "R1",
         "rules": [
          [
           "Mean and shape",
           "the mean is pulled toward the long tail; in a symmetric distribution mean and median are about equal",
           "the mean moves toward the outlier $142$"
          ]
         ],
         "y": "Far values add a lot to the total but count as only one value for the median."
        },
        {
         "k": "Without the outlier the mean is $\\dfrac{182}{8} = 22.75$, close to the median."
        }
       ],
       "ans": "True, but not fair, because eight of the nine workers earn less"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The highest pay changes from $142$ to $160$. Which of the three measures change? Find their new values.",
       "sol": [
        {
         "p": "Only the largest value moves. Ask what each measure uses."
        },
        {
         "w": "The median and the mode stay $24$ and $18$",
         "r": "The order and the most common value do not change.",
         "m": "A1",
         "rules": [
          [
           "Resistant measure",
           "the median and the IQR hardly change with an extreme value; the mean, SD and range do",
           "only the largest value moves"
          ]
         ],
         "y": "Only the order of the middle values counts for the median and the IQR, not how far away the ends are."
        },
        {
         "w": "The mean becomes $36 + \\dfrac{18}{9} = 38$",
         "r": "The total goes up by $18$.",
         "m": "A1"
        },
        {
         "k": "The new total is $342$, and $342 \\div 9 = 38$."
        }
       ],
       "ans": "Only the mean, to $38$ thousand baht"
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
   "title": "Range and standard deviation",
   "skills": "7.06, 7.07, 7.14, 7.26",
   "topic": "Spread",
   "uses": [
    2
   ],
   "goal": "Find the standard deviation with a table or a calculator, and use it to compare how spread out data are.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r8-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two machines fill bottles. For both, the mean volume is $500$ ml. The standard deviation is $2$ ml for Machine A and $9$ ml for Machine B. What does this say?",
     "opts": [
      {
       "t": "Machine A always fills between $498$ and $502$ ml.",
       "fb": "Some values lie farther away than one standard deviation.",
       "ok": false,
       "y": "Took the standard deviation as a limit."
      },
      {
       "t": "Machine B is broken $9\\%$ of the time.",
       "fb": "$9$ is in milliliters.",
       "ok": false,
       "y": "Read the standard deviation as a percent."
      },
      {
       "t": "Machine B fills more on average.",
       "fb": "The means are equal.",
       "ok": false,
       "y": "Read a larger standard deviation as a larger center."
      },
      {
       "t": "Volumes from Machine B are typically farther from $500$ ml.",
       "fb": "The standard deviation is a typical distance from the mean.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The centers agree, so compare the second number: a typical distance from the mean."
      },
      {
       "f": "[[density 470 530 10 | n 500 3 A | n 500 9 B | noticks | xl Volume]]",
       "c": "The curve for the greater standard deviation is wider and lower."
      },
      {
       "w": "$9 > 2$, so values from Machine B are typically farther from $500$ ml",
       "r": "Compare the typical distances.",
       "rules": [
        [
         "Sample standard deviation",
         "$s_x = \\sqrt{\\dfrac{\\sum(x - \\bar{x})^2}{n - 1}}$",
         ""
        ]
       ],
       "y": "It is a typical distance from the mean: square the distances, average them, and take the root to return to the units."
      },
      {
       "k": "A buyer who wants every bottle close to $500$ ml should choose Machine A."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p4-m2",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which set of values has the greatest standard deviation? No calculation is needed.",
     "opts": [
      {
       "t": "$4, \\; 4, \\; 5, \\; 5, \\; 6, \\; 6$",
       "fb": "All values are close to $5$.",
       "ok": false,
       "y": "Looked at the pattern, not at the distances."
      },
      {
       "t": "$1, \\; 1, \\; 1, \\; 9, \\; 9, \\; 9$",
       "fb": "Every value is $4$ away from the mean, $5$.",
       "ok": true
      },
      {
       "t": "$5, \\; 5, \\; 5, \\; 5, \\; 5, \\; 5$",
       "fb": "There is no spread at all.",
       "ok": false,
       "y": "Mixed up equal values with a large spread."
      },
      {
       "t": "$1, \\; 3, \\; 5, \\; 5, \\; 7, \\; 9$",
       "fb": "Two values are at the mean.",
       "ok": false,
       "y": "Chose the set with the most different values."
      }
     ],
     "sol": [
      {
       "p": "All four sets have mean $5$. The standard deviation measures how far the values are from it."
      },
      {
       "w": "Distances for the first set: $4, 4, 4, 4, 4, 4$",
       "r": "Find how far each value is from $5$.",
       "rules": [
        [
         "Sample standard deviation",
         "$s_x = \\sqrt{\\dfrac{\\sum(x - \\bar{x})^2}{n - 1}}$",
         ""
        ]
       ],
       "y": "It is a typical distance from the mean: square the distances, average them, and take the root to return to the units."
      },
      {
       "k": "The set $1, 3, 5, 5, 7, 9$ has the same range, $8$, but its distances are only $4, 2, 0, 0, 2, 4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p4-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does the standard deviation measure?",
     "opts": [
      {
       "t": "The width of the middle half of the data",
       "fb": "That is the interquartile range.",
       "ok": false,
       "y": "Mixed up standard deviation and IQR."
      },
      {
       "t": "The difference between the largest and smallest values",
       "fb": "That is the range.",
       "ok": false,
       "y": "Mixed up standard deviation and range."
      },
      {
       "t": "The middle value of the data",
       "fb": "That is the median.",
       "ok": false,
       "y": "Mixed up spread and center."
      },
      {
       "t": "A typical distance of the values from the mean",
       "fb": "A small value means that the data are close to the mean.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Match each description with its name."
      },
      {
       "w": "range: largest minus smallest; IQR: middle half; standard deviation: distance from the mean",
       "r": "Compare the three measures of spread.",
       "rules": [
        [
         "Standard deviation",
         "$\\sigma = \\sqrt{\\dfrac{\\sum (x - \\bar{x})^2}{n}}$",
         "uses $x - \\bar{x}$ for every value"
        ]
       ],
       "y": "Square the distances from the mean, average them, and take the root to return to the units of the data."
      },
      {
       "k": "If all the values are equal, every distance from the mean is $0$, and so is the standard deviation."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p4-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A calculator shows $\\bar{x} = 24.5$, $\\sigma_x = 3.2$, $s_x = 3.4$ and $n = 9$ for a data set. All $9$ values that matter are in the list. What is the standard deviation of this data set?",
     "opts": [
      {
       "t": "$3.4$",
       "fb": "$s_x$ is for a sample that stands for a larger group.",
       "ok": false,
       "y": "Read the wrong line of the screen."
      },
      {
       "t": "$3.2$",
       "fb": "$\\sigma_x$ is for a complete set of data.",
       "ok": true
      },
      {
       "t": "$9$",
       "fb": "This is the number of values.",
       "ok": false,
       "y": "Read $n$."
      },
      {
       "t": "$24.5$",
       "fb": "This is the mean.",
       "ok": false,
       "y": "Read the first line of the screen."
      }
     ],
     "sol": [
      {
       "p": "The list holds the whole data set, so use the symbol $\\sigma_x$."
      },
      {
       "w": "$\\sigma_x = 3.2$",
       "r": "Find the line with $\\sigma$ on the screen.",
       "rules": [
        [
         "Standard deviation",
         "$\\sigma = \\sqrt{\\dfrac{\\sum (x - \\bar{x})^2}{n}}$",
         "$\\sigma$ divides by $n$, the number of values"
        ]
       ],
       "y": "Square the distances from the mean, average them, and take the root to return to the units of the data."
      },
      {
       "k": "$\\sigma_x$ is always a little smaller than $s_x$, and $3.2 < 3.4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Standard deviation with a table",
     "stem": "The number of books on five shelves is $4, \\; 6, \\; 8, \\; 10, \\; 12$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the mean.",
       "sol": [
        {
         "p": "Add the values and divide by how many there are."
        },
        {
         "w": "$\\bar{x} = \\dfrac{40}{5} = 8$",
         "r": "The sum is $40$.",
         "m": "A1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "sum $40$, $5$ values"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "k": "The values are the same distance apart, so the mean is the middle one."
        }
       ],
       "ans": "$8$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Copy and complete the table, then find the standard deviation to $3$ significant figures.\n\n| $x$ ¦ $4$ ¦ $6$ ¦ $8$ ¦ $10$ ¦ $12$\n| $x - \\bar{x}$ ¦ $-4$ ¦ ? ¦ ? ¦ ? ¦ ?\n| $(x - \\bar{x})^2$ ¦ $16$ ¦ ? ¦ ? ¦ ? ¦ ?",
       "sol": [
        {
         "p": "Work across the table row by row. Then find the mean of the last row and take the square root."
        },
        {
         "w": "$x - \\bar{x}$: $-4, -2, 0, 2, 4$",
         "r": "Subtract $8$ from each value.",
         "m": "A1"
        },
        {
         "w": "$(x - \\bar{x})^2$: $16, 4, 0, 4, 16$, with sum $40$",
         "r": "Squares are never negative.",
         "m": "M1"
        },
        {
         "w": "$\\sigma = \\sqrt{\\dfrac{40}{5}} = \\sqrt8 = 2.83$",
         "r": "Divide by the number of values, then take the root.",
         "m": "A1",
         "rules": [
          [
           "Standard deviation",
           "$\\sigma = \\sqrt{\\dfrac{\\sum (x - \\bar{x})^2}{n}}$",
           "sum of squares $40$, $n = 5$"
          ]
         ],
         "y": "Square the distances from the mean, average them, and take the root to return to the units of the data."
        },
        {
         "k": "The distances from the mean are $4, 2, 0, 2, 4$, and $2.83$ is a typical size for them."
        }
       ],
       "ans": "$\\sigma = 2.83$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r8-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two machines",
     "stem": "Two machines cut pieces of rope. Five pieces from each machine have these lengths, in centimeters.\n\n| Machine A ¦ $52$ ¦ $55$ ¦ $55$ ¦ $58$ ¦ $60$\n| Machine B ¦ $31$ ¦ $46$ ¦ $55$ ¦ $62$ ¦ $86$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Use a calculator to find the mean and the standard deviation $\\sigma$ for each machine. Round to $3$ significant figures.",
       "sol": [
        {
         "p": "Enter each row as its own list and read $\\bar{x}$ and $\\sigma_x$."
        },
        {
         "w": "Machine A: $\\bar{x} = 56$, $\\sigma = 2.76$",
         "r": "Use the one-variable statistics screen.",
         "m": "A1",
         "rules": [
          [
           "Statistics from the calculator",
           "Statistics menu: list, CALC, 1VAR gives $\\bar{x}$, $s_x$, Q1, Med, Q3",
           "$\\bar{x}$ and $\\sigma_x$ for each list"
          ]
         ],
         "y": "It uses every value in the list, so there is no long working to go wrong."
        },
        {
         "w": "Machine B: $\\bar{x} = 56$",
         "r": "The sum is $280$ for both.",
         "m": "A1"
        },
        {
         "w": "Machine B: $\\sigma = 18.2$",
         "r": "Read the line with $\\sigma$.",
         "m": "A1"
        },
        {
         "k": "The ranges are $8$ cm and $55$ cm, so machine B must have the larger standard deviation."
        }
       ],
       "ans": "A: mean $56$, $\\sigma = 2.76$. B: mean $56$, $\\sigma = 18.2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The pieces should all be about $56$ cm long. Which machine is better? Explain with the numbers.",
       "sol": [
        {
         "p": "The means are equal, so compare the spread."
        },
        {
         "w": "Machine A",
         "r": "Its pieces are close to $56$ cm.",
         "m": "A1",
         "rules": [
          [
           "Standard deviation",
           "$\\sigma = \\sqrt{\\dfrac{\\sum (x - \\bar{x})^2}{n}}$",
           "a smaller $\\sigma$ means values closer to the mean"
          ]
         ],
         "y": "Square the distances from the mean, average them, and take the root to return to the units of the data."
        },
        {
         "w": "Both means are $56$ cm, but $2.76$ is much less than $18.2$",
         "r": "Say what both numbers show.",
         "m": "R1"
        },
        {
         "k": "The worst piece from A misses by $4$ cm, and the worst from B by $30$ cm."
        }
       ],
       "ans": "Machine A, because its standard deviation is much smaller"
      }
     ],
     "marks": 5
    },
    {
     "id": "r8-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Moving the values",
     "stem": "Four values are $5, \\; 5, \\; 9, \\; 9$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the standard deviation without a calculator.",
       "sol": [
        {
         "p": "Find the mean first. All four distances are the same here."
        },
        {
         "w": "$\\bar{x} = 7$, and every value is $2$ away from it",
         "r": "The sum is $28$.",
         "m": "M1"
        },
        {
         "w": "$\\sigma = \\sqrt{\\dfrac{4 + 4 + 4 + 4}{4}} = 2$",
         "r": "Every squared distance is $4$.",
         "m": "A1",
         "rules": [
          [
           "Standard deviation",
           "$\\sigma = \\sqrt{\\dfrac{\\sum (x - \\bar{x})^2}{n}}$",
           "sum of squares $16$, $n = 4$"
          ]
         ],
         "y": "Square the distances from the mean, average them, and take the root to return to the units of the data."
        },
        {
         "k": "When all the distances are equal, the standard deviation is that distance."
        }
       ],
       "ans": "$2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Two more values, $7$ and $7$, are added. Without a calculation, say what happens to the mean and to the standard deviation.",
       "sol": [
        {
         "p": "The new values are equal to the mean."
        },
        {
         "w": "The mean stays $7$",
         "r": "Values equal to the mean do not move it.",
         "m": "A1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "$(28 + 14) \\div 6 = 7$"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "w": "The standard deviation gets smaller",
         "r": "The new values are at a distance $0$ from the mean.",
         "m": "R1",
         "rules": [
          [
           "Standard deviation",
           "$\\sigma = \\sqrt{\\dfrac{\\sum (x - \\bar{x})^2}{n}}$",
           "two more squared distances, both $0$"
          ]
         ],
         "y": "Square the distances from the mean, average them, and take the root to return to the units of the data."
        },
        {
         "k": "With all six values, $\\sigma = \\sqrt{\\dfrac{16}{6}} = 1.63$, which is less than $2$."
        }
       ],
       "ans": "The mean stays $7$; the standard deviation gets smaller"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find four values with mean $7$ and standard deviation $5$.",
       "sol": [
        {
         "p": "Copy the idea of (a): put every value at the distance $5$ from the mean."
        },
        {
         "w": "$7 - 5 = 2$ and $7 + 5 = 12$",
         "r": "Go $5$ each way from the mean.",
         "m": "M1",
         "rules": [
          [
           "Standard deviation",
           "$\\sigma = \\sqrt{\\dfrac{\\sum (x - \\bar{x})^2}{n}}$",
           "all distances equal to $5$"
          ]
         ],
         "y": "Square the distances from the mean, average them, and take the root to return to the units of the data."
        },
        {
         "w": "$2, 2, 12, 12$",
         "r": "Use each number twice to keep the mean at $7$.",
         "m": "A1"
        },
        {
         "k": "The mean is $\\dfrac{28}{4} = 7$, and $\\sigma = \\sqrt{\\dfrac{4 \\times 25}{4}} = 5$."
        }
       ],
       "ans": "$2, 2, 12, 12$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Quartiles, IQR and the outlier rule",
   "skills": "7.11, 7.12, 7.23, 7.27",
   "topic": "Spread",
   "uses": [
    2
   ],
   "goal": "Find quartiles and the interquartile range, and test for outliers.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r8-p5-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The ordered data are $3, \\; 5, \\; 6, \\; 8, \\; 9, \\; 12, \\; 14, \\; 15, \\; 40$. Find the interquartile range.",
     "opts": [
      {
       "t": "$9.5$",
       "fb": "The median itself is left out of both halves.",
       "ok": false,
       "y": "Used the 3rd and 7th values with a wrong split."
      },
      {
       "t": "$14.5$",
       "fb": "$Q_1$ must be subtracted.",
       "ok": false,
       "y": "Stopped after finding $Q_3$."
      },
      {
       "t": "$9$",
       "fb": "$Q_1 = 5.5$ and $Q_3 = 14.5$.",
       "ok": true
      },
      {
       "t": "$37$",
       "fb": "This is the distance between the largest and smallest values.",
       "ok": false,
       "y": "Found the range."
      }
     ],
     "sol": [
      {
       "p": "The median is the 5th value. Leave it out, then find the middle of the four values on each side."
      },
      {
       "w": "$Q_1 = \\dfrac{5 + 6}{2} = 5.5$ and $Q_3 = \\dfrac{14 + 15}{2} = 14.5$",
       "r": "Find the median of each half.",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         ""
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "w": "$14.5 - 5.5 = 9$",
       "r": "Subtract the quartiles.",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "$Q_1 = 5.5$, $Q_3 = 14.5$"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "k": "Two values are below $5.5$ and two above $14.5$, so five of the nine lie inside the middle part."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A data set has $Q_1 = 30$ and $Q_3 = 42$. Which value is an outlier by the $1.5 \\times \\text{IQR}$ rule?",
     "opts": [
      {
       "t": "$45$",
       "fb": "Values just outside the box are not outliers.",
       "ok": false,
       "y": "Took everything above $Q_3$ as an outlier."
      },
      {
       "t": "$57$",
       "fb": "This is below $60$.",
       "ok": false,
       "y": "Used $1.5 \\times \\text{IQR}$ from the median."
      },
      {
       "t": "$62$",
       "fb": "The upper limit is $42 + 18 = 60$.",
       "ok": true
      },
      {
       "t": "$14$",
       "fb": "The lower limit is $30 - 18 = 12$.",
       "ok": false,
       "y": "Used only the IQR, not $1.5$ times the IQR."
      }
     ],
     "sol": [
      {
       "p": "Find both limits first, then compare each value with them."
      },
      {
       "w": "$1.5 \\times (42 - 30) = 18$",
       "r": "Multiply the IQR by $1.5$."
      },
      {
       "w": "$30 - 18 = 12$ and $42 + 18 = 60$",
       "r": "Go down from $Q_1$ and up from $Q_3$.",
       "rules": [
        [
         "1.5 times IQR rule",
         "outlier if below $Q_1 - 1.5\\,\\text{IQR}$ or above $Q_3 + 1.5\\,\\text{IQR}$",
         "$Q_1 = 30$, $Q_3 = 42$"
        ]
       ],
       "y": "It measures how far a value is from the middle half, in units of that half's width."
      },
      {
       "k": "$62$ is $20$ above $Q_3$, more than the $18$ that the rule allows."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You have $15$ values in the order in which they were measured. You want the five-number summary. What do you do first?",
     "opts": [
      {
       "t": "Put the values in order from smallest to largest",
       "fb": "Every quartile depends on the order.",
       "ok": true
      },
      {
       "t": "Find the mean",
       "fb": "The mean is not one of the five numbers.",
       "ok": false,
       "y": "Used a different kind of summary."
      },
      {
       "t": "Take the 8th value in the list",
       "fb": "This is the median only if the list is in order.",
       "ok": false,
       "y": "Skipped the ordering."
      },
      {
       "t": "Divide the range by $4$",
       "fb": "The quartiles split the values, not the distance.",
       "ok": false,
       "y": "Cut the scale into equal parts."
      }
     ],
     "sol": [
      {
       "p": "The five numbers are positions in the data, and positions make sense only in an ordered list."
      },
      {
       "w": "Order, then median, then the median of each half",
       "r": "Follow this list of steps.",
       "rules": [
        [
         "Five-number summary",
         "smallest, lower quartile, median, upper quartile, largest",
         ""
        ]
       ],
       "y": "The three cuts split the ordered data into four parts with about a quarter in each."
      },
      {
       "k": "In the list $9, 1, 5$ the middle number is $1$, but the median is $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Playing time",
     "stem": "The playing times of $11$ songs, in tenths of a minute, are\n\n$31, \\; 34, \\; 35, \\; 38, \\; 40, \\; 41, \\; 43, \\; 46, \\; 48, \\; 52, \\; 55$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $Q_1$, $Q_3$ and the interquartile range.",
       "sol": [
        {
         "p": "The median is the 6th value, $41$. Find the middle of the five values on each side."
        },
        {
         "w": "$Q_1 = 35$ and $Q_3 = 48$",
         "r": "Take the 3rd value of each half.",
         "m": "M1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           ""
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "w": "$\\text{IQR} = 48 - 35 = 13$",
         "r": "Subtract.",
         "m": "A1",
         "rules": [
          [
           "Interquartile range",
           "$\\text{IQR} = Q_3 - Q_1$",
           "$Q_1 = 35$, $Q_3 = 48$"
          ]
         ],
         "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
        },
        {
         "k": "From $35$ to $48$ there are seven of the eleven songs, a little more than half, with both ends counted."
        }
       ],
       "ans": "$Q_1 = 35$, $Q_3 = 48$, $\\text{IQR} = 13$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Interpret the IQR in context.",
       "sol": [
        {
         "p": "The IQR is the width of one part of the data. Say which part."
        },
        {
         "w": "The middle half of the songs have playing times within $13$ tenths of a minute of each other",
         "r": "Name the part and the unit.",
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
         "k": "All the songs together cover $24$ tenths, so the middle half covers a little more than half of the range."
        }
       ],
       "ans": "The middle half of the playing times covers $13$ tenths of a minute"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The longest song is replaced by one of $120$ tenths. Without a calculator, say how the range, the IQR and the standard deviation change.",
       "sol": [
        {
         "p": "Ask which measures use the largest value."
        },
        {
         "w": "The IQR stays $13$, because the quartiles do not move",
         "r": "Check the resistant measure.",
         "m": "A1",
         "rules": [
          [
           "Resistant measure",
           "the median and the IQR hardly change with an extreme value; the mean, SD and range do",
           ""
          ]
         ],
         "y": "Only the order of the middle values counts for the median and the IQR, not how far away the ends are."
        },
        {
         "w": "The range rises to $120 - 31 = 89$, and the standard deviation also increases",
         "r": "These use the largest value.",
         "m": "A1"
        },
        {
         "k": "The new song is still the largest value, so every other song keeps its place in the order."
        }
       ],
       "ans": "IQR unchanged; range rises to $89$; standard deviation increases"
      }
     ],
     "marks": 5
    },
    {
     "id": "r8-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Repair jobs",
     "stem": "A mechanic writes down how long $11$ repair jobs took, in hours.\n\n$3, \\; 4, \\; 4, \\; 5, \\; 6, \\; 6, \\; 7, \\; 8, \\; 8, \\; 9, \\; 20$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the median and the quartiles.",
       "sol": [
        {
         "p": "The 6th value is the median. The quartiles are the 3rd value of each half."
        },
        {
         "w": "Median $6$",
         "r": "Take the 6th value.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           ""
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "w": "$Q_1 = 4$ and $Q_3 = 8$",
         "r": "Take the middle of the five values on each side.",
         "m": "A1",
         "rules": [
          [
           "Five-number summary",
           "smallest, lower quartile, median, upper quartile, largest",
           ""
          ]
         ],
         "y": "The three cuts split the ordered data into four parts with about a quarter in each."
        },
        {
         "k": "Counting in from both ends, $Q_1$ is the 3rd value and $Q_3$ is the 3rd from the end."
        }
       ],
       "ans": "Median $6$, $Q_1 = 4$, $Q_3 = 8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that $20$ is an outlier.",
       "sol": [
        {
         "p": "Find the upper limit and compare it with $20$."
        },
        {
         "w": "$Q_3 + 1.5 \\times \\text{IQR} = 8 + 1.5(4) = 14$",
         "r": "Work out the limit.",
         "m": "M1",
         "rules": [
          [
           "1.5 times IQR rule",
           "outlier if below $Q_1 - 1.5\\,\\text{IQR}$ or above $Q_3 + 1.5\\,\\text{IQR}$",
           "$Q_3 = 8$, $\\text{IQR} = 4$"
          ]
         ],
         "y": "It measures how far a value is from the middle half, in units of that half's width."
        },
        {
         "w": "$20 > 14$, so $20$ is an outlier",
         "r": "Compare.",
         "m": "A1"
        },
        {
         "k": "The next largest value, $9$, is well below the limit."
        }
       ],
       "ans": "$20 > 14$, so it is an outlier"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Draw a boxplot that shows the outlier.",
       "sol": [
        {
         "p": "The whisker stops at the last value that is not an outlier, and the outlier gets its own dot."
        },
        {
         "w": "Right whisker to $9$, dot at $20$",
         "r": "$9$ is the largest value up to the limit of $14$.",
         "m": "M1",
         "rules": [
          [
           "Boxplot",
           "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
           ""
          ]
         ],
         "y": "It draws the five-number summary, so each part holds about a quarter of the data."
        },
        {
         "w": "[[boxplot 0 22 2 | 3 4 6 8 9 | Jobs | out 20 | xl Time (hours)]]",
         "r": "Draw the box from $4$ to $8$ with a line at $6$.",
         "m": "A1"
        },
        {
         "k": "The whisker must not go to $14$, because no job took $14$ hours."
        }
       ],
       "ans": "Box $4$ to $8$, line at $6$, whiskers to $3$ and $9$, dot at $20$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r8-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A missing value",
     "stem": "Nine homes on a street use these amounts of electricity in a month, in units, in order:\n\n$120, \\; 135, \\; 140, \\; 150, \\; 155, \\; 160, \\; 170, \\; 185, \\; k$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $Q_1$ and $Q_3$.",
       "sol": [
        {
         "p": "The median is the 5th value. Each quartile is halfway between two values, and neither uses $k$."
        },
        {
         "w": "$Q_1 = \\dfrac{135 + 140}{2} = 137.5$",
         "r": "Use the 2nd and 3rd values.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           ""
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "w": "$Q_3 = \\dfrac{170 + 185}{2} = 177.5$",
         "r": "Use the 7th and 8th values.",
         "m": "A1",
         "rules": [
          [
           "Five-number summary",
           "smallest, lower quartile, median, upper quartile, largest",
           ""
          ]
         ],
         "y": "The three cuts split the ordered data into four parts with about a quarter in each."
        },
        {
         "k": "The IQR is $40$ units, and it stays the same whatever $k$ is."
        }
       ],
       "ans": "$Q_1 = 137.5$, $Q_3 = 177.5$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the whole numbers $k$ for which the last home is an outlier.",
       "sol": [
        {
         "p": "An outlier on the high side must be greater than the upper limit."
        },
        {
         "w": "$177.5 + 1.5(177.5 - 137.5)$",
         "r": "Set up the limit.",
         "m": "M1",
         "rules": [
          [
           "1.5 times IQR rule",
           "outlier if below $Q_1 - 1.5\\,\\text{IQR}$ or above $Q_3 + 1.5\\,\\text{IQR}$",
           "$Q_1 = 137.5$, $Q_3 = 177.5$"
          ]
         ],
         "y": "It measures how far a value is from the middle half, in units of that half's width."
        },
        {
         "w": "$= 237.5$",
         "r": "Work out $177.5 + 60$.",
         "m": "A1"
        },
        {
         "w": "$k \\ge 238$",
         "r": "Take the whole numbers above the limit.",
         "m": "A1"
        },
        {
         "k": "$k = 237$ is not an outlier, since $237 < 237.5$."
        }
       ],
       "ans": "$k \\ge 238$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The real value is $k = 310$. The home has a family of $9$ people, and all the others have $2$ to $4$. Should the value be deleted before finding the typical use? Explain.",
       "sol": [
        {
         "p": "An outlier may be correct. Ask if it belongs to the group that you want to describe, and use a measure that can handle it."
        },
        {
         "w": "No, the value is correct and the home belongs to the street",
         "r": "Do not delete a real value.",
         "m": "R1"
        },
        {
         "w": "Use the median, $155$ units, which the outlier does not affect",
         "r": "Choose a resistant measure.",
         "m": "A1",
         "rules": [
          [
           "Resistant measure",
           "the median and the IQR hardly change with an extreme value; the mean, SD and range do",
           ""
          ]
         ],
         "y": "Only the order of the middle values counts for the median and the IQR, not how far away the ends are."
        },
        {
         "k": "The mean would be $\\dfrac{1525}{9} = 169.4$ units, more than six of the nine homes use."
        }
       ],
       "ans": "No, it is a real value; use the median, $155$ units"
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
   "title": "Box plots",
   "skills": "7.10, 7.13, 7.36, 7.37",
   "topic": "Spread",
   "uses": [
    5
   ],
   "goal": "Draw box plots and compare two groups on one scale.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r8-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The boxplot shows the lengths of $80$ phone calls.\n\n[[boxplot 0 36 4 | 2 6 10 18 32 | Calls | xl Length (min)]]\n\nAbout how many of the calls were between $10$ and $18$ minutes long?",
     "opts": [
      {
       "t": "$20$",
       "fb": "From the median to $Q_3$ there is about a quarter of the data.",
       "ok": true
      },
      {
       "t": "$25$",
       "fb": "It is $25\\%$, not $25$ calls.",
       "ok": false,
       "y": "Read the percent as a count."
      },
      {
       "t": "$8$",
       "fb": "This is the width of that part of the box.",
       "ok": false,
       "y": "Read a distance as a number of calls."
      },
      {
       "t": "$40$",
       "fb": "Half of the calls are in the whole box, from $6$ to $18$.",
       "ok": false,
       "y": "Used the whole box."
      }
     ],
     "sol": [
      {
       "p": "The five numbers cut the data into four parts with the same number of calls."
      },
      {
       "w": "$\\dfrac14 \\times 80 = 20$",
       "r": "Take a quarter of the calls.",
       "rules": [
        [
         "Boxplot",
         "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
         ""
        ]
       ],
       "y": "It draws the five-number summary, so each part holds about a quarter of the data."
      },
      {
       "k": "The part from $6$ to $10$ also holds about $20$ calls although it is only half as wide. The calls there lie closer together."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p6-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The boxplots show the battery life of two phone models.\n\n[[boxplot 6 22 2 | 8 11 12 14 17 | Model X | 9 13 15 18 21 | Model Y | xl Battery life (hours)]]\n\nWhich statement is supported?",
     "opts": [
      {
       "t": "Model X has greater variability.",
       "fb": "Its box and its range are narrower.",
       "ok": false,
       "y": "Compared the variability the wrong way around."
      },
      {
       "t": "More phones of Model Y were tested.",
       "fb": "A boxplot does not show the number of values.",
       "ok": false,
       "y": "Took a longer box as more data."
      },
      {
       "t": "Every Model Y phone lasts longer than every Model X phone.",
       "fb": "The boxplots overlap.",
       "ok": false,
       "y": "Read a higher median as a rule for every phone."
      },
      {
       "t": "At least half of the Model Y phones last longer than about three quarters of the Model X phones.",
       "fb": "The median of Y, $15$, is above $Q_3$ of X, $14$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare the median of one plot with a quartile of the other. Read both values from the scale."
      },
      {
       "w": "Median of Y: $15$ hours. $Q_3$ of X: $14$ hours",
       "r": "Read the two lines.",
       "rules": [
        [
         "Boxplot",
         "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
         ""
        ]
       ],
       "y": "It draws the five-number summary, so each part holds about a quarter of the data."
      },
      {
       "k": "The IQR is $3$ hours for Model X and $5$ hours for Model Y."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p6-m3",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which boxplot belongs to a distribution that is skewed left?\n\n[[boxplot 0 20 2 | 2 10 14 16 18 | P | 1 3 5 9 17 | Q | 2 7 10 13 18 | R]]",
     "opts": [
      {
       "t": "R",
       "fb": "The two sides match.",
       "ok": false,
       "y": "Took a symmetric plot as skewed."
      },
      {
       "t": "None, because a boxplot does not show the shape",
       "fb": "The lengths of the parts show the skew.",
       "ok": false,
       "y": "Thought that only a histogram shows the shape."
      },
      {
       "t": "P",
       "fb": "The left whisker and the left part of the box are longer.",
       "ok": true
      },
      {
       "t": "Q",
       "fb": "The long parts are on the right.",
       "ok": false,
       "y": "Named the skew after the side with most of the data."
      }
     ],
     "sol": [
      {
       "p": "The data are thin where a part of the boxplot is long. For a left skew, the long parts are on the left."
      },
      {
       "w": "P: the parts are $8$, $4$, $2$, $2$ wide",
       "r": "Read the widths from left to right.",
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
       "k": "For Q the widths are $2$, $2$, $4$, $8$, the mirror image of P."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p6-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A box plot has a short left whisker and a long right whisker. A student says, \"There are more values in the right whisker.\" What is wrong?",
     "opts": [
      {
       "t": "Each whisker holds about a quarter of the data. A long whisker means the values are more spread out.",
       "fb": "Length shows spread, not the number of values.",
       "ok": true
      },
      {
       "t": "The right whisker holds fewer values.",
       "fb": "Both whiskers hold about the same number.",
       "ok": false,
       "y": "Reversed the wrong idea."
      },
      {
       "t": "Nothing is wrong.",
       "fb": "The length does not count values.",
       "ok": false,
       "y": "Read length as a number of values."
      },
      {
       "t": "The whiskers hold no data.",
       "fb": "The lowest and highest quarters are there.",
       "ok": false,
       "y": "Counted only the values in the box."
      }
     ],
     "sol": [
      {
       "p": "Think about how the five numbers split the data."
      },
      {
       "w": "Each of the four parts holds about $25\\%$ of the data",
       "r": "Look at the two whiskers and the two parts of the box.",
       "rules": [
        [
         "Boxplot",
         "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
         "$Q_1$, the median and $Q_3$ cut the data into quarters"
        ]
       ],
       "y": "It draws the five-number summary, so each part holds about a quarter of the data."
      },
      {
       "f": "[[boxplot 0 30 5 | 2 5 9 14 28 | xl Example]]",
       "c": ""
      },
      {
       "k": "In the example, a quarter of the data is between $2$ and $5$ and a quarter is between $14$ and $28$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Typing test",
     "stem": "The number of words that $10$ students type in a minute, in order, is\n\n$38, \\; 41, \\; 44, \\; 45, \\; 47, \\; 48, \\; 50, \\; 52, \\; 55, \\; 60$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the five-number summary.",
       "sol": [
        {
         "p": "With ten values, the median is halfway between the 5th and 6th. Each half has five values."
        },
        {
         "w": "Smallest $38$, largest $60$, median $\\dfrac{47 + 48}{2} = 47.5$",
         "r": "Read the ends and find the middle.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           ""
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "w": "$Q_1 = 44$",
         "r": "Let $Q_1$ be the lower quartile, the middle of the lower five values.",
         "m": "A1"
        },
        {
         "w": "$Q_3 = 52$",
         "r": "Let $Q_3$ be the upper quartile, the middle of the upper five values.",
         "m": "A1",
         "rules": [
          [
           "Five-number summary",
           "smallest, lower quartile, median, upper quartile, largest",
           ""
          ]
         ],
         "y": "The three cuts split the ordered data into four parts with about a quarter in each."
        },
        {
         "k": "The calculator gives the same numbers with CALC, 1VAR."
        }
       ],
       "ans": "$38, \\; 44, \\; 47.5, \\; 52, \\; 60$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Draw a boxplot. There are no outliers.",
       "sol": [
        {
         "p": "Put the five numbers above a scale that covers all of them."
        },
        {
         "w": "Box from $44$ to $52$, line at $47.5$, whiskers to $38$ and $60$",
         "r": "Mark the five numbers.",
         "m": "M1"
        },
        {
         "w": "[[boxplot 36 62 2 | 38 44 47.5 52 60 | Students | xl Words in a minute]]",
         "r": "Draw it above a number line with a title.",
         "m": "A1",
         "rules": [
          [
           "Boxplot",
           "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
           ""
          ]
         ],
         "y": "It draws the five-number summary, so each part holds about a quarter of the data."
        },
        {
         "k": "The box is $8$ words wide, the IQR."
        }
       ],
       "ans": "Box $44$ to $52$ with a line at $47.5$, whiskers to $38$ and $60$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r8-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Eggs from two farms",
     "stem": "The boxplots show the mass of eggs from two farms, in grams.\n\n[[boxplot 40 80 5 | 52 55 58 61 63 | Farm A | 45 50 59 68 73 | Farm B | xl Mass (g)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Compare the centers.",
       "sol": [
        {
         "p": "Read the line inside each box, then use a comparing word and the context."
        },
        {
         "w": "Farm A: $58$ g, Farm B: $59$ g",
         "r": "Read the medians.",
         "m": "M1",
         "rules": [
          [
           "Boxplot",
           "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
           ""
          ]
         ],
         "y": "It draws the five-number summary, so each part holds about a quarter of the data."
        },
        {
         "w": "The typical mass is slightly greater for Farm B",
         "r": "Compare in context.",
         "m": "A1"
        },
        {
         "k": "The two lines are almost one above the other in the graph."
        }
       ],
       "ans": "Farm B has a slightly greater median, $59$ g compared with $58$ g"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Compare the variability.",
       "sol": [
        {
         "p": "Compare the widths of the boxes, the IQRs."
        },
        {
         "w": "Farm A: $61 - 55 = 6$ g, Farm B: $68 - 50 = 18$ g",
         "r": "Find the IQRs.",
         "m": "M1",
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
         "w": "The masses vary much more for Farm B",
         "r": "Compare in context.",
         "m": "A1"
        },
        {
         "k": "The ranges, $11$ g and $28$ g, point the same way."
        }
       ],
       "ans": "Farm B varies more: IQR $18$ g compared with $6$ g"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A restaurant wants eggs of about the same size, near $58$ g. Which farm is better? Explain.",
       "sol": [
        {
         "p": "Both centers fit, so the variability decides."
        },
        {
         "w": "Farm A",
         "r": "Choose the farm with less variability.",
         "m": "A1"
        },
        {
         "w": "The middle half of its eggs is between $55$ and $61$ g, but for Farm B between $50$ and $68$ g",
         "r": "Use values from the plots.",
         "m": "R1",
         "rules": [
          [
           "Comparing two dotplots",
           "shape, center, variability and unusual values, with comparing words",
           ""
          ]
         ],
         "y": "A list of facts about each group is not a comparison; words such as \"greater than\" are."
        },
        {
         "k": "A quarter of the eggs from Farm B have a mass of $50$ g or less. None of the eggs from Farm A do."
        }
       ],
       "ans": "Farm A, because its masses vary much less"
      }
     ],
     "marks": 6
    },
    {
     "id": "r8-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two routes to school",
     "stem": "Mali records the time for the trip to school, in minutes, on $8$ days for each of two routes.\n\n| Route 1 ¦ $14$ ¦ $15$ ¦ $17$ ¦ $18$ ¦ $18$ ¦ $19$ ¦ $20$ ¦ $23$\n| Route 2 ¦ $9$ ¦ $11$ ¦ $13$ ¦ $15$ ¦ $17$ ¦ $21$ ¦ $25$ ¦ $31$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the five-number summary for each route.",
       "sol": [
        {
         "p": "The values are in order. Split each list in two halves of four values."
        },
        {
         "w": "Route 1: $14, \\; 16, \\; 18, \\; 19.5, \\; 23$",
         "r": "$Q_1$ is halfway between $15$ and $17$.",
         "m": "A1",
         "rules": [
          [
           "Five-number summary",
           "smallest, lower quartile, median, upper quartile, largest",
           "smallest, $Q_1$, median, $Q_3$, largest"
          ]
         ],
         "y": "The three cuts split the ordered data into four parts with about a quarter in each."
        },
        {
         "w": "Route 2: median $\\dfrac{15 + 17}{2} = 16$, $Q_1 = 12$, $Q_3 = 23$",
         "r": "Do the same for the second list.",
         "m": "M1"
        },
        {
         "w": "Route 2: $9, \\; 12, \\; 16, \\; 23, \\; 31$",
         "r": "Write the five numbers in order.",
         "m": "A1"
        },
        {
         "k": "Each quarter of each list holds two values."
        }
       ],
       "ans": "Route 1: $14, 16, 18, 19.5, 23$. Route 2: $9, 12, 16, 23, 31$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Draw both box plots on one scale.",
       "sol": [
        {
         "p": "Choose a scale that fits the smallest and the largest of all the values."
        },
        {
         "w": "A scale from $5$ to $35$ fits both",
         "r": "The values go from $9$ to $31$.",
         "m": "M1",
         "rules": [
          [
           "Boxplot",
           "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
           "one box for each route, with no outliers"
          ]
         ],
         "y": "It draws the five-number summary, so each part holds about a quarter of the data."
        },
        {
         "w": "[[boxplot 5 35 5 | 14 16 18 19.5 23 | Route 1 | 9 12 16 23 31 | Route 2 | xl Time (min)]]",
         "r": "Draw one plot above the other.",
         "m": "A1"
        },
        {
         "k": "For Route 2, $Q_3 + 1.5(11) = 39.5$ is more than $31$, so no point is drawn as an outlier."
        }
       ],
       "ans": "Box plots of the two summaries on one scale"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "School starts in $22$ minutes. Which route should Mali take today, and why? Which route is usually faster?",
       "sol": [
        {
         "p": "Compare the medians for \"usually\", and the parts above $22$ minutes for being on time."
        },
        {
         "w": "Route 2 is usually faster: its median is $16$, and Route 1 has $18$",
         "r": "Compare the centers.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           "half of the trips are shorter"
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "w": "Take Route 1: more than three quarters of its trips take less than $22$ minutes",
         "r": "$Q_3 = 19.5 < 22$.",
         "m": "A1"
        },
        {
         "w": "More than a quarter of the trips on Route 2 take more than $22$ minutes",
         "r": "$Q_3 = 23 > 22$.",
         "m": "R1"
        },
        {
         "k": "From the lists, $7$ of $8$ trips on Route 1 and $6$ of $8$ on Route 2 take less than $22$ minutes."
        }
       ],
       "ans": "Route 2 is usually faster, but Route 1 is safer today because its times vary less"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Adding to or multiplying every value",
   "skills": "7.08, 7.09, 7.29",
   "topic": "Spread",
   "uses": [
    2,
    4
   ],
   "goal": "Say how the center and the spread change when every value is changed in the same way.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r8-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A shop raises the price of every item by $20$ baht. Which statistics of the prices change?",
     "opts": [
      {
       "t": "The range and the standard deviation, but not the mean or the median",
       "fb": "The prices are higher now.",
       "ok": false,
       "y": "Swapped the effect on center and on spread."
      },
      {
       "t": "All of them",
       "fb": "Think about the gaps between the prices.",
       "ok": false,
       "y": "Assumed that any change in the values changes the spread."
      },
      {
       "t": "The mean and the median, but not the range or the standard deviation",
       "fb": "All prices slide up together.",
       "ok": true
      },
      {
       "t": "None of them, because every price changes equally",
       "fb": "A typical price is now higher.",
       "ok": false,
       "y": "Saw that the gaps stay the same and applied it to the center too."
      }
     ],
     "sol": [
      {
       "p": "Picture the dotplot of prices sliding to the right without changing its shape."
      },
      {
       "f": "[[dotplot 40 140 10 | 50 60x3 70x2 90 | Before | 70 80x3 90x2 110 | After | xl Price (baht)]]",
       "c": "An example: every dot moves $20$ to the right."
      },
      {
       "w": "The center moves up by $20$",
       "r": "Every value, so also every average, is $20$ higher.",
       "rules": [
        [
         "Adding a constant",
         "center and position measures change by $c$; range, IQR and SD do not change",
         "$c = 20$"
        ]
       ],
       "y": "Every value slides the same distance, so the gaps between values stay the same."
      },
      {
       "w": "The gaps between the prices are the same",
       "r": "So measures of spread keep their value."
      },
      {
       "k": "The range before is $90 - 50 = 40$ and after is $110 - 70 = 40$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The times in a race have range $14$ minutes. The clock was started late, so $3$ minutes are added to every time. What is the range of the corrected times?",
     "opts": [
      {
       "t": "$17$ minutes",
       "fb": "Both ends of the range move.",
       "ok": false,
       "y": "Added the correction to the spread."
      },
      {
       "t": "$14$ minutes",
       "fb": "The longest and the shortest time both grow by $3$.",
       "ok": true
      },
      {
       "t": "$11$ minutes",
       "fb": "Nothing is taken away.",
       "ok": false,
       "y": "Subtracted the correction from the spread."
      },
      {
       "t": "$20$ minutes",
       "fb": "The two changes do not add up.",
       "ok": false,
       "y": "Added $3$ for each end instead of letting them cancel."
      }
     ],
     "sol": [
      {
       "p": "Write the range as a difference and see what the extra $3$ does to it."
      },
      {
       "w": "$(\\text{max} + 3) - (\\text{min} + 3) = \\text{max} - \\text{min}$",
       "r": "Add $3$ to both ends, then subtract.",
       "rules": [
        [
         "Adding a constant",
         "center and position measures change by $c$; range, IQR and SD do not change",
         "$c = 3$"
        ]
       ],
       "y": "Every value slides the same distance, so the gaps between values stay the same."
      },
      {
       "w": "$= 14$",
       "r": "The two threes cancel."
      },
      {
       "k": "Times from $20$ to $34$ become $23$ to $37$, which are still $14$ apart."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p7-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Every price in a shop is cut in half. What happens to the mean and the standard deviation of the prices?",
     "opts": [
      {
       "t": "The mean is halved and the standard deviation stays the same.",
       "fb": "The gaps between the prices get smaller too.",
       "ok": false,
       "y": "Used the rule for adding a number."
      },
      {
       "t": "The mean stays the same and the standard deviation is halved.",
       "fb": "The center moves with the values.",
       "ok": false,
       "y": "Swapped the two measures."
      },
      {
       "t": "Both are cut in half.",
       "fb": "The prices and the gaps between them are all halved.",
       "ok": true
      },
      {
       "t": "Both stay the same.",
       "fb": "The values are now smaller.",
       "ok": false,
       "y": "Thought that a change to every value has no effect."
      }
     ],
     "sol": [
      {
       "p": "Try it with two prices, such as $100$ and $300$."
      },
      {
       "w": "$100, 300 \\to 50, 150$: mean $200 \\to 100$ and gap $200 \\to 100$",
       "r": "Halve each price.",
       "rules": [
        [
         "Multiplying by a constant",
         "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
         "the constant is $\\dfrac12$"
        ]
       ],
       "y": "Every value and every gap between values is stretched by the same factor."
      },
      {
       "k": "The standard deviation of $100, 300$ is $100$, and of $50, 150$ it is $50$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A teacher doubles every quiz score and then adds $10$. The range was $12$. What is the new range?",
     "opts": [
      {
       "t": "$24$",
       "fb": "Doubling changes the gap between scores; adding does not.",
       "ok": true
      },
      {
       "t": "$22$",
       "fb": "The $10$ does not change the range, but the doubling does.",
       "ok": false,
       "y": "Added $10$ and did not double."
      },
      {
       "t": "$34$",
       "fb": "The $10$ is added to both ends, so it cancels.",
       "ok": false,
       "y": "Added $10$ to the range."
      },
      {
       "t": "$12$",
       "fb": "Doubling makes the gap twice as big.",
       "ok": false,
       "y": "Used only the rule for adding."
      }
     ],
     "sol": [
      {
       "p": "Follow the smallest and the largest score."
      },
      {
       "w": "$2 \\times 12 = 24$",
       "r": "Double the gap.",
       "rules": [
        [
         "Multiplying by a constant",
         "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
         "the range is multiplied by $2$"
        ]
       ],
       "y": "Every value and every gap between values is stretched by the same factor."
      },
      {
       "w": "$24$ stays $24$",
       "r": "Both ends move up by $10$.",
       "rules": [
        [
         "Adding a constant",
         "center and position measures change by $c$; range, IQR and SD do not change",
         "the range does not change"
        ]
       ],
       "y": "Every value slides the same distance, so the gaps between values stay the same."
      },
      {
       "k": "Take scores from $3$ to $15$. They become $16$ and $40$, and $40 - 16 = 24$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Bonus marks",
     "stem": "A quiz has mean $13$, median $14$, standard deviation $2.5$ and interquartile range $4$. One question was unfair, so the teacher adds $3$ marks to every score.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the new mean and the new median.",
       "sol": [
        {
         "p": "Both measure the center, so they move with the scores."
        },
        {
         "w": "Mean: $13 + 3 = 16$",
         "r": "Add the bonus to the mean.",
         "m": "A1",
         "rules": [
          [
           "Adding a constant",
           "center and position measures change by $c$; range, IQR and SD do not change",
           "$c = 3$"
          ]
         ],
         "y": "Every value slides the same distance, so the gaps between values stay the same."
        },
        {
         "w": "Median: $14 + 3 = 17$",
         "r": "Add the bonus to the median.",
         "m": "A1"
        },
        {
         "k": "The median was $1$ mark above the mean, and it still is."
        }
       ],
       "ans": "Mean $16$, median $17$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the new standard deviation and the new interquartile range. Explain why.",
       "sol": [
        {
         "p": "Spread is about distances between scores, so ask if the bonus changed any distance."
        },
        {
         "w": "Standard deviation $2.5$ and interquartile range $4$",
         "r": "Keep both values.",
         "m": "A1",
         "rules": [
          [
           "Adding a constant",
           "center and position measures change by $c$; range, IQR and SD do not change",
           "$c = 3$"
          ]
         ],
         "y": "Every value slides the same distance, so the gaps between values stay the same."
        },
        {
         "w": "Every score moves up by the same amount, so the distances between scores do not change",
         "r": "Give the reason.",
         "m": "R1"
        },
        {
         "k": "The quartiles both rise by $3$, and their difference is still $4$."
        }
       ],
       "ans": "$2.5$ and $4$, both unchanged"
      }
     ],
     "marks": 4
    },
    {
     "id": "r8-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Taxi fares",
     "stem": "A taxi company charges $35$ baht plus $6.5$ baht for each kilometer. Yesterday's trips had mean distance $8$ km, standard deviation $3$ km, shortest distance $2$ km and longest distance $15$ km. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write a formula for the fare $F$ of a trip of $d$ kilometers.",
       "sol": [
        {
         "p": "Separate the part that is fixed from the part that grows with the distance."
        },
        {
         "w": "$F = 35 + 6.5d$",
         "r": "Add the fixed charge and $6.5$ for each kilometer.",
         "m": "A1"
        },
        {
         "k": "A trip of $2$ km costs $35 + 13 = 48$ baht."
        }
       ],
       "ans": "$F = 35 + 6.5d$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the mean and the standard deviation of the fares.",
       "sol": [
        {
         "p": "The fare is a stretch by $6.5$ and a slide by $35$. The slide matters for only one of the two."
        },
        {
         "w": "Mean: $35 + 6.5(8)$",
         "r": "Put the mean distance into the formula.",
         "m": "M1",
         "rules": [
          [
           "Linear change of data",
           "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
           "$a = 35$, $b = 6.5$, $\\bar{x} = 8$"
          ]
         ],
         "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
        },
        {
         "w": "$= 87$ baht",
         "r": "Work out $35 + 52$.",
         "m": "A1"
        },
        {
         "w": "Standard deviation: $6.5(3) = 19.5$ baht",
         "r": "Multiply only, because a fixed charge does not spread the fares.",
         "m": "A1",
         "rules": [
          [
           "Linear change of data",
           "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
           "$b = 6.5$, $s_x = 3$"
          ]
         ],
         "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
        },
        {
         "k": "A trip one standard deviation above the mean is $11$ km and costs $106.5$ baht, which is $87 + 19.5$."
        }
       ],
       "ans": "Mean $87$ baht, standard deviation $19.5$ baht"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the range of the fares.",
       "sol": [
        {
         "p": "The range is a distance between two fares, so the fixed charge will cancel."
        },
        {
         "w": "$15 - 2 = 13$ km",
         "r": "Find the range of the distances.",
         "m": "M1",
         "rules": [
          [
           "Range",
           "largest value $-$ smallest value",
           ""
          ]
         ],
         "y": "It is the whole width covered by the data."
        },
        {
         "w": "$6.5 \\times 13 = 84.5$ baht",
         "r": "Stretch it by the price for each kilometer.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a constant",
           "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
           "the constant is $6.5$"
          ]
         ],
         "y": "Every value and every gap between values is stretched by the same factor."
        },
        {
         "k": "The fares themselves give $132.5 - 48 = 84.5$."
        }
       ],
       "ans": "$84.5$ baht"
      }
     ],
     "marks": 6
    },
    {
     "id": "r8-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Going back to the old values",
     "stem": "A factory changes every worker's daily pay from $x$ to $1.2x + 50$ baht. The new pay has mean $650$ baht, median $626$ baht and standard deviation $72$ baht.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the mean of the old pay.",
       "sol": [
        {
         "p": "The mean changes in the same way as each value. Work backward."
        },
        {
         "w": "$1.2\\bar{x} + 50 = 650$",
         "r": "The mean follows the same rule as the values.",
         "m": "M1",
         "rules": [
          [
           "Linear change of data",
           "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
           "multiply by $1.2$, then add $50$"
          ]
         ],
         "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
        },
        {
         "w": "$\\bar{x} = \\dfrac{600}{1.2} = 500$ baht",
         "r": "Subtract $50$, then divide by $1.2$.",
         "m": "A1"
        },
        {
         "k": "Going forward, $1.2(500) + 50 = 650$."
        }
       ],
       "ans": "$500$ baht"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the median and the standard deviation of the old pay.",
       "sol": [
        {
         "p": "The median uses both steps in reverse. The standard deviation uses only the multiplying."
        },
        {
         "w": "median: $\\dfrac{626 - 50}{1.2} = 480$ baht",
         "r": "Subtract, then divide.",
         "m": "A1",
         "rules": [
          [
           "Adding a constant",
           "center and position measures change by $c$; range, IQR and SD do not change",
           "moves the median, not the standard deviation"
          ]
         ],
         "y": "Every value slides the same distance, so the gaps between values stay the same."
        },
        {
         "w": "$\\sigma = \\dfrac{72}{1.2} = 60$ baht",
         "r": "Adding $50$ did not change the spread.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a constant",
           "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
           "the standard deviation was multiplied by $1.2$"
          ]
         ],
         "y": "Every value and every gap between values is stretched by the same factor."
        },
        {
         "k": "Go forward again: $1.2(480) + 50 = 626$ and $1.2(60) = 72$."
        }
       ],
       "ans": "Median $480$ baht, standard deviation $60$ baht"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Two workers earned $90$ baht different amounts before the change. What is the difference now?",
       "sol": [
        {
         "p": "A difference between two values is a gap, like the range."
        },
        {
         "w": "$1.2 \\times 90$",
         "r": "The $50$ baht is added to both, so it cancels.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a constant",
           "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
           "every gap is multiplied by $1.2$"
          ]
         ],
         "y": "Every value and every gap between values is stretched by the same factor."
        },
        {
         "w": "$108$ baht",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "Take $400$ and $490$: they become $530$ and $638$, and $638 - 530 = 108$."
        }
       ],
       "ans": "$108$ baht"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Histograms and shape",
   "skills": "7.15, 7.34",
   "topic": "Grouped data",
   "uses": [
    2
   ],
   "goal": "Read and draw histograms, name the shape and say what it does to the mean.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r8-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How is a histogram different from a bar graph?",
     "opts": [
      {
       "t": "A histogram shows categories, so its bars have gaps.",
       "fb": "This describes a bar graph.",
       "ok": false,
       "y": "Swapped the two graphs."
      },
      {
       "t": "A histogram always has bars of the same height.",
       "fb": "The heights show how many values are in each interval.",
       "ok": false,
       "y": "Mixed up equal widths with equal heights."
      },
      {
       "t": "A histogram shows intervals of a number scale, so its bars touch.",
       "fb": "The scale continues from bar to bar.",
       "ok": true
      },
      {
       "t": "A histogram shows every single value.",
       "fb": "The values are grouped, so single values are lost.",
       "ok": false,
       "y": "Mixed it up with a dotplot."
      }
     ],
     "sol": [
      {
       "p": "Look at the axis under the bars: does it have names or a number scale?"
      },
      {
       "w": "Number scale with equal intervals: the bars touch",
       "r": "Think of what lies between two bars.",
       "rules": [
        [
         "Histogram",
         "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
         ""
        ]
       ],
       "y": "Grouping shows the shape of large data sets at the cost of the single values."
      },
      {
       "k": "You could reorder the bars of a bar graph, but intervals such as $10$ to $20$ and $20$ to $30$ have a fixed order."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p8-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The histogram shows the ages of the $30$ members of a choir. Each interval includes its left endpoint. In which bar is a person of exactly $30$?\n\n[[bars hist 4 9 8 6 3 | 10 20 30 40 50 60 | xl Age (years) | yl Members | vals]]",
     "opts": [
      {
       "t": "The bar from $30$ to $40$",
       "fb": "The left endpoint belongs to the bar.",
       "ok": true
      },
      {
       "t": "Both bars that meet at $30$",
       "fb": "Then one person would be counted twice.",
       "ok": false,
       "y": "Counted the value in both bars."
      },
      {
       "t": "The bar from $20$ to $30$",
       "fb": "This bar holds ages from $20$ to just under $30$.",
       "ok": false,
       "y": "Included the right endpoint."
      },
      {
       "t": "Neither bar",
       "fb": "Every member must be counted once.",
       "ok": false,
       "y": "Left out a value on the edge."
      }
     ],
     "sol": [
      {
       "p": "Read the rule for the edges. It says which end is included."
      },
      {
       "w": "$30 \\le \\text{age} < 40$",
       "r": "Write the interval as an inequality.",
       "rules": [
        [
         "Left endpoint of a bar",
         "a value on the edge belongs to the bar on its right",
         ""
        ]
       ],
       "y": "Each value must be counted once, so one of the two bars has to take it."
      },
      {
       "k": "The bars add to $4 + 9 + 8 + 6 + 3 = 30$, so each member is in exactly one bar."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p8-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The histogram shows the time that $50$ people spent in a museum.\n\n[[bars hist 2 4 8 15 21 | 0 20 40 60 80 100 | xl Time (min) | yl People | vals]]\n\nWhat can you conclude?",
     "opts": [
      {
       "t": "The times are skewed right.",
       "fb": "The long tail is on the left.",
       "ok": false,
       "y": "Named the side of the tall bars."
      },
      {
       "t": "The longest visit lasted exactly $100$ minutes.",
       "fb": "The bar shows only that some visits were from $80$ to under $100$.",
       "ok": false,
       "y": "Read the end of the bar as a value."
      },
      {
       "t": "More than half of the people stayed for at least $60$ minutes.",
       "fb": "$15 + 21 = 36$ of $50$.",
       "ok": true
      },
      {
       "t": "$21$ people stayed for exactly $80$ minutes.",
       "fb": "They stayed from $80$ to under $100$ minutes.",
       "ok": false,
       "y": "Read an interval as one value."
      }
     ],
     "sol": [
      {
       "p": "Use only what a histogram shows: counts in intervals and the overall shape."
      },
      {
       "w": "$\\dfrac{36}{50} = 72\\%$",
       "r": "Add the last two bars and divide by all the people.",
       "rules": [
        [
         "Relative frequency",
         "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
         ""
        ]
       ],
       "y": "Counting per $100$ puts groups of different sizes on equal terms."
      },
      {
       "k": "The other bars hold $2 + 4 + 8 = 14$ people, less than half."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p8-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The histogram shows the ages of the visitors to a museum on one day. How do the mean and the median compare?\n\n[[bars hist 14 11 7 4 2 1 | 0 10 20 30 40 50 60 | xl Age (years) | yl Visitors]]",
     "opts": [
      {
       "t": "The mean is less than the median.",
       "fb": "That happens when the long tail is on the left.",
       "ok": false,
       "y": "Looked at the tall bars, not at the tail."
      },
      {
       "t": "They are equal.",
       "fb": "They are about equal only when the shape is symmetric.",
       "ok": false,
       "y": "Did not use the shape."
      },
      {
       "t": "The mean is greater than the median.",
       "fb": "The long tail on the right pulls the mean up.",
       "ok": true
      },
      {
       "t": "You cannot tell from a graph.",
       "fb": "The shape shows which one is greater.",
       "ok": false,
       "y": "Thought that exact values are needed."
      }
     ],
     "sol": [
      {
       "p": "Find the side with the long tail."
      },
      {
       "w": "The tail is on the right, so the shape is skewed right",
       "r": "The few large values are there.",
       "rules": [
        [
         "Mean and shape",
         "the mean is pulled toward the long tail; in a symmetric distribution mean and median are about equal",
         "skewed right: mean greater than median"
        ]
       ],
       "y": "Far values add a lot to the total but count as only one value for the median."
      },
      {
       "k": "The median is in the $10$ to $20$ interval, and a few ages of $40$ to $60$ add a lot to the total."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Waiting for the elevator",
     "stem": "The histogram shows how long $40$ people waited for an elevator. Each interval includes its left endpoint.\n\n[[bars hist 14 12 7 4 2 1 | 0 20 40 60 80 100 120 | xl Waiting time (s) | yl People | vals]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many people waited for less than $40$ seconds, and what percent is this?",
       "sol": [
        {
         "p": "\"Less than $40$\" covers the first two bars."
        },
        {
         "w": "$14 + 12 = 26$",
         "r": "Add the two bars.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{26}{40} = 65\\%$",
         "r": "Divide by the number of people.",
         "m": "A1",
         "rules": [
          [
           "Relative frequency",
           "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
           ""
          ]
         ],
         "y": "Counting per $100$ puts groups of different sizes on equal terms."
        },
        {
         "k": "The other four bars hold $14$ people, and $14$ of $40$ is $35\\%$."
        }
       ],
       "ans": "$26$ people, $65\\%$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Describe the shape.",
       "sol": [
        {
         "p": "Find the side where the bars get lower and lower."
        },
        {
         "w": "Skewed right",
         "r": "The tail goes to the long waiting times.",
         "m": "A1",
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
         "k": "The tallest bar is the first one, and each bar after it is lower."
        }
       ],
       "ans": "Skewed right"
      }
     ],
     "marks": 3
    },
    {
     "id": "r8-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Rain in May",
     "stem": "The table shows the rain in $25$ towns in May, in millimeters.\n\n| Rain ¦ $100$ to $<150$ ¦ $150$ to $<200$ ¦ $200$ to $<250$ ¦ $250$ to $<300$\n| Towns ¦ $4$ ¦ $9$ ¦ $10$ ¦ $2$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Draw a histogram.",
       "sol": [
        {
         "p": "The intervals are equal, so the heights are the counts. The bars touch."
        },
        {
         "w": "Heights: $4$, $9$, $10$, $2$",
         "r": "Take the heights from the table.",
         "m": "M1"
        },
        {
         "w": "[[bars hist 4 9 10 2 | 100 150 200 250 300 | xl Rain (mm) | yl Towns | vals]]",
         "r": "Mark the ends of the intervals on the axis.",
         "m": "A1",
         "rules": [
          [
           "Histogram",
           "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
           ""
          ]
         ],
         "y": "Grouping shows the shape of large data sets at the cost of the single values."
        },
        {
         "k": "$4 + 9 + 10 + 2 = 25$ towns."
        }
       ],
       "ans": "Four touching bars of height $4$, $9$, $10$, $2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In which interval is the median?",
       "sol": [
        {
         "p": "With $25$ towns, the median is the 13th value. Count through the bars."
        },
        {
         "w": "The first two bars hold $4 + 9 = 13$ towns",
         "r": "Add from the left until you reach the 13th.",
         "m": "M1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           ""
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "w": "$150$ to $<200$ mm",
         "r": "The 13th town is the last one in the second bar.",
         "m": "A1"
        },
        {
         "k": "There are $12$ towns below the 13th and $12$ above it."
        }
       ],
       "ans": "$150$ to $<200$ mm"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "A person says that the largest value is $300$ mm. Explain the mistake.",
       "sol": [
        {
         "p": "Ask what the last bar really says."
        },
        {
         "w": "The last bar only shows that $2$ towns had from $250$ to less than $300$ mm",
         "r": "The single values are lost in the groups.",
         "m": "R1",
         "rules": [
          [
           "Histogram",
           "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
           ""
          ]
         ],
         "y": "Grouping shows the shape of large data sets at the cost of the single values."
        },
        {
         "k": "The two values could be $255$ and $261$, for example."
        }
       ],
       "ans": "The largest value is somewhere from $250$ to under $300$ mm, but unknown"
      }
     ],
     "marks": 5
    },
    {
     "id": "r8-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "The same data, two histograms",
     "stem": "A teacher draws two histograms of the same $24$ test scores.\n\n[[bars hist 6 12 6 | 40 60 80 100 | xl Score, Graph 1 | yl Students | vals]]\n\n[[bars hist 5 1 2 10 1 5 | 40 50 60 70 80 90 100 | xl Score, Graph 2 | yl Students | vals]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that the two graphs can come from the same data.",
       "sol": [
        {
         "p": "Each wide interval of Graph 1 is made of two intervals of Graph 2. Compare the counts."
        },
        {
         "w": "$5 + 1 = 6$, $2 + 10 = 12$, $1 + 5 = 6$",
         "r": "Add the bars of Graph 2 in pairs.",
         "m": "M1",
         "rules": [
          [
           "Histogram",
           "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
           ""
          ]
         ],
         "y": "Grouping shows the shape of large data sets at the cost of the single values."
        },
        {
         "w": "These are the three bars of Graph 1",
         "r": "Compare.",
         "m": "A1"
        },
        {
         "k": "Both graphs have $24$ students in all."
        }
       ],
       "ans": "The pairs $5 + 1$, $2 + 10$, $1 + 5$ give $6$, $12$, $6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What does Graph 2 show that Graph 1 hides?",
       "sol": [
        {
         "p": "Look for peaks and low places that exist in only one of the graphs."
        },
        {
         "w": "Three separate groups of students, near $45$, $75$ and $95$",
         "r": "Count the peaks.",
         "m": "A1"
        },
        {
         "w": "Graph 1 looks like one symmetric group",
         "r": "Say what the wide intervals do.",
         "m": "R1",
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
         "k": "The bars from $50$ to $60$ and from $80$ to $90$ have only one student each."
        }
       ],
       "ans": "Three groups, near $45$, $75$ and $95$; Graph 1 looks like a single peak"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "What would happen with intervals of width $1$, and what does this say about choosing intervals?",
       "sol": [
        {
         "p": "Go to the extreme: $60$ very narrow bars for only $24$ students."
        },
        {
         "w": "Most bars would have a height of $0$ or $1$, so no shape could be seen",
         "r": "Describe the graph.",
         "m": "A1"
        },
        {
         "w": "The intervals should be narrow enough to show peaks, but wide enough to hold several values",
         "r": "Say what a good choice does.",
         "m": "R1",
         "rules": [
          [
           "Histogram",
           "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
           ""
          ]
         ],
         "y": "Grouping shows the shape of large data sets at the cost of the single values."
        },
        {
         "k": "With one bar from $40$ to $100$, the opposite extreme, the graph would show only the number $24$."
        }
       ],
       "ans": "Many tiny bars with no clear shape; choose a width between the extremes"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 9,
   "title": "Frequency tables",
   "skills": "7.17, 7.18, 7.21, 7.22, 7.30",
   "topic": "Grouped data",
   "uses": [
    2,
    4
   ],
   "goal": "Find the mean, median, mode and standard deviation from a frequency table.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r8-p9-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "The table shows the number of goals in $20$ matches. How do you start to find the mean?\n\n| Goals ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$\n| Matches ¦ $5$ ¦ $8$ ¦ $4$ ¦ $3$",
     "opts": [
      {
       "t": "Add the frequencies and divide by $4$",
       "fb": "This gives the mean number of matches in a column.",
       "ok": false,
       "y": "Averaged the frequencies."
      },
      {
       "t": "Multiply each number of goals by its frequency",
       "fb": "This gives the total number of goals.",
       "ok": true
      },
      {
       "t": "Divide each frequency by its number of goals",
       "fb": "You cannot divide by $0$ goals, and this gives no total.",
       "ok": false,
       "y": "Divided in place of multiplying."
      },
      {
       "t": "Add $0 + 1 + 2 + 3$ and divide by $4$",
       "fb": "This ignores how often each value happened.",
       "ok": false,
       "y": "Averaged the values only."
      }
     ],
     "sol": [
      {
       "p": "The mean needs the total number of goals in all $20$ matches."
      },
      {
       "w": "$0(5) + 1(8) + 2(4) + 3(3) = 25$",
       "r": "Each product is the goals from one column.",
       "rules": [
        [
         "Mean from a frequency table",
         "$\\bar{x} = \\dfrac{\\sum fx}{\\sum f}$",
         "$\\sum fx = 25$, $\\sum f = 20$"
        ]
       ],
       "y": "A value $x$ that appears $f$ times adds $f \\times x$ to the total, and the frequencies count all the values."
      },
      {
       "w": "$\\dfrac{25}{20} = 1.25$",
       "r": "Divide by the number of matches."
      },
      {
       "k": "The mean is between $0$ and $3$, and near the most common value, $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p9-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The table shows the number of people in $30$ cars. A student says that the median is $3$, \"because $3$ is the middle number of the row\". What is the median?\n\n| People ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| Cars ¦ $17$ ¦ $6$ ¦ $4$ ¦ $2$ ¦ $1$",
     "opts": [
      {
       "t": "$3$",
       "fb": "The cars are not shared equally between the columns.",
       "ok": false,
       "y": "Used the middle column."
      },
      {
       "t": "$1$",
       "fb": "The $15$th and $16$th cars both have $1$ person.",
       "ok": true
      },
      {
       "t": "$15.5$",
       "fb": "This is the position of the median, not its value.",
       "ok": false,
       "y": "Gave the position."
      },
      {
       "t": "$4$",
       "fb": "This is a frequency.",
       "ok": false,
       "y": "Read the second row."
      }
     ],
     "sol": [
      {
       "p": "Find the middle position among the $30$ cars, then count along the frequencies."
      },
      {
       "w": "The middle is between the $15$th and $16$th cars",
       "r": "There are $30$ cars.",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "halfway between the two middle values"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "w": "The first $17$ cars all have $1$ person",
       "r": "So both middle cars have $1$ person."
      },
      {
       "k": "More than half of the cars, $17$ of $30$, are in the first column."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p9-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How do you enter this table in the statistics menu of a calculator?\n\n| Price (baht) ¦ $20$ ¦ $25$ ¦ $30$\n| Number sold ¦ $42$ ¦ $35$ ¦ $18$",
     "opts": [
      {
       "t": "Numbers sold in List 1 and prices in List 2 as the frequency",
       "fb": "This finds the mean number sold.",
       "ok": false,
       "y": "Swapped the two lists."
      },
      {
       "t": "Prices in List 1, numbers sold in List 2, and leave the frequency at $1$",
       "fb": "Then each price counts only once.",
       "ok": false,
       "y": "Forgot the frequency setting."
      },
      {
       "t": "Prices in List 1, numbers sold in List 2, and set the frequency to List 2",
       "fb": "The calculator then uses each price as often as it was sold.",
       "ok": true
      },
      {
       "t": "All six numbers in List 1",
       "fb": "Prices and numbers sold are different things.",
       "ok": false,
       "y": "Mixed the two rows."
      }
     ],
     "sol": [
      {
       "p": "Decide which row holds the data values and which row counts them."
      },
      {
       "w": "data: price; frequency: number sold",
       "r": "The mean should be a price.",
       "rules": [
        [
         "Statistics from the calculator",
         "Statistics menu: list, CALC, 1VAR gives $\\bar{x}$, $s_x$, Q1, Med, Q3",
         "set the frequency to the list with the counts"
        ]
       ],
       "y": "It uses every value in the list, so there is no long working to go wrong."
      },
      {
       "k": "The screen should show $n = 42 + 35 + 18 = 95$, not $n = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p9-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a frequency table, the number of children in a family has mean $1.8$. What does this mean?",
     "opts": [
      {
       "t": "Half of the families have fewer than $1.8$ children.",
       "fb": "The middle of the data is the median.",
       "ok": false,
       "y": "Mixed up mean and median."
      },
      {
       "t": "All the children, shared equally among the families, would give $1.8$ for each family.",
       "fb": "The mean does not have to be a possible value.",
       "ok": true
      },
      {
       "t": "Most families have $1.8$ children.",
       "fb": "The most common value is the mode.",
       "ok": false,
       "y": "Mixed up mean and mode."
      },
      {
       "t": "There is a mistake, because no family has $1.8$ children.",
       "fb": "A mean can be a decimal even when the data are whole numbers.",
       "ok": false,
       "y": "Thought the mean must be a data value."
      }
     ],
     "sol": [
      {
       "p": "Use the meaning of the mean: equal shares."
      },
      {
       "w": "$10$ families with mean $1.8$ have $18$ children altogether",
       "r": "Multiply the mean by the number of families.",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "$\\dfrac{18}{10} = 1.8$"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "k": "For example, eight families with $2$ children and two with $1$ child have $18$ children."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Letters in a mailbox",
     "stem": "The table shows the number of letters that arrive on $25$ days.\n\n| Letters ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| Days ¦ $3$ ¦ $7$ ¦ $9$ ¦ $4$ ¦ $2$",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write down the mode.",
       "sol": [
        {
         "p": "Look for the largest frequency."
        },
        {
         "w": "$3$ letters",
         "r": "Its frequency, $9$, is the largest.",
         "m": "A1",
         "rules": [
          [
           "Mode",
           "the value that appears most often",
           "the value, not the frequency"
          ]
         ],
         "y": "It names the most common result, and there can be none or several."
        },
        {
         "k": "$9$ is a number of days, so it is not the answer."
        }
       ],
       "ans": "$3$ letters"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the median.",
       "sol": [
        {
         "p": "There are $25$ days, so find the middle day and count along."
        },
        {
         "w": "The median is the $13$th value",
         "r": "$\\dfrac{25 + 1}{2} = 13$.",
         "m": "M1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           "$12$ values on each side"
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "w": "$3 + 7 = 10$ and $10 + 9 = 19$, so the median is $3$ letters",
         "r": "The $11$th to $19$th values are all $3$.",
         "m": "A1"
        },
        {
         "k": "Only $10$ days have fewer than $3$ letters and only $6$ days have more."
        }
       ],
       "ans": "$3$ letters"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the mean.",
       "sol": [
        {
         "p": "Find the total number of letters, then divide by the number of days."
        },
        {
         "w": "$1(3) + 2(7) + 3(9) + 4(4) + 5(2) = 70$",
         "r": "Multiply down each column and add.",
         "m": "M1",
         "rules": [
          [
           "Mean from a frequency table",
           "$\\bar{x} = \\dfrac{\\sum fx}{\\sum f}$",
           "$\\sum fx = 70$, $\\sum f = 25$"
          ]
         ],
         "y": "A value $x$ that appears $f$ times adds $f \\times x$ to the total, and the frequencies count all the values."
        },
        {
         "w": "$\\dfrac{70}{25} = 2.8$ letters",
         "r": "Divide the total by the number of values.",
         "m": "A1"
        },
        {
         "k": "$2.8$ is close to the median $3$."
        }
       ],
       "ans": "$2.8$ letters"
      }
     ],
     "marks": 5
    },
    {
     "id": "r8-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Bus passengers with bags",
     "stem": "A driver counts the bags that each of $40$ passengers carries.\n\n| Bags ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| Passengers ¦ $4$ ¦ $9$ ¦ $12$ ¦ $8$ ¦ $5$ ¦ $2$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Use a calculator to find the mean, the median and the standard deviation $\\sigma$. Round to $3$ significant figures.",
       "sol": [
        {
         "p": "Put the bags in List 1 and the passengers in List 2, and use List 2 as the frequency."
        },
        {
         "w": "$\\bar{x} = 2.175 \\approx 2.18$",
         "r": "Check that the screen shows $n = 40$.",
         "m": "A1",
         "rules": [
          [
           "Statistics from the calculator",
           "Statistics menu: list, CALC, 1VAR gives $\\bar{x}$, $s_x$, Q1, Med, Q3",
           "data in List 1, frequency in List 2"
          ]
         ],
         "y": "It uses every value in the list, so there is no long working to go wrong."
        },
        {
         "w": "median $= 2$",
         "r": "Read Med on the same screen.",
         "m": "A1"
        },
        {
         "w": "$\\sigma = 1.32$",
         "r": "Read $\\sigma_x$, not $s_x$.",
         "m": "A1"
        },
        {
         "k": "By hand, the total is $0 + 9 + 24 + 24 + 20 + 10 = 87$ bags, and $87 \\div 40 = 2.175$."
        }
       ],
       "ans": "Mean $2.18$, median $2$, $\\sigma = 1.32$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What percent of the passengers carry more bags than the mean?",
       "sol": [
        {
         "p": "More than $2.18$ bags means $3$ or more."
        },
        {
         "w": "$8 + 5 + 2 = 15$ passengers",
         "r": "Add the last three frequencies.",
         "m": "M1",
         "rules": [
          [
           "Relative frequency",
           "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
           "part $15$, total $40$"
          ]
         ],
         "y": "Counting per $100$ puts groups of different sizes on equal terms."
        },
        {
         "w": "$\\dfrac{15}{40} = 37.5\\%$",
         "r": "Divide by all the passengers.",
         "m": "A1"
        },
        {
         "k": "The other $25$ passengers are $62.5\\%$, and $37.5 + 62.5 = 100$."
        }
       ],
       "ans": "$37.5\\%$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r8-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An unknown frequency",
     "stem": "The table shows the number of phone calls that $n$ people made in a day.\n\n| Calls ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| People ¦ $6$ ¦ $k$ ¦ $8$ ¦ $5$ ¦ $3$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the total number of people and the total number of calls in terms of $k$.",
       "sol": [
        {
         "p": "Add the frequencies for the people. Multiply each value by its frequency for the calls."
        },
        {
         "w": "people: $6 + k + 8 + 5 + 3 = k + 22$",
         "r": "Add the second row.",
         "m": "A1"
        },
        {
         "w": "calls: $6 + 2k + 24 + 20 + 15 = 2k + 65$",
         "r": "Multiply down each column and add.",
         "m": "A1",
         "rules": [
          [
           "Mean from a frequency table",
           "$\\bar{x} = \\dfrac{\\sum fx}{\\sum f}$",
           "$\\sum f = k + 22$ and $\\sum fx = 2k + 65$"
          ]
         ],
         "y": "A value $x$ that appears $f$ times adds $f \\times x$ to the total, and the frequencies count all the values."
        },
        {
         "k": "If $k = 0$ there are $22$ people and $65$ calls, the totals of the other four columns."
        }
       ],
       "ans": "$k + 22$ people and $2k + 65$ calls"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The mean is $2.6$ calls. Find $k$.",
       "sol": [
        {
         "p": "Use the two totals from (a) in the formula for the mean."
        },
        {
         "w": "$\\dfrac{2k + 65}{k + 22} = 2.6$",
         "r": "Total calls divided by total people.",
         "m": "M1",
         "rules": [
          [
           "Mean from a frequency table",
           "$\\bar{x} = \\dfrac{\\sum fx}{\\sum f}$",
           "mean $2.6$"
          ]
         ],
         "y": "A value $x$ that appears $f$ times adds $f \\times x$ to the total, and the frequencies count all the values."
        },
        {
         "w": "$2k + 65 = 2.6k + 57.2$",
         "r": "Multiply both sides by $k + 22$.",
         "m": "M1"
        },
        {
         "w": "$7.8 = 0.6k$, so $k = 13$",
         "r": "Collect like terms.",
         "m": "A1"
        },
        {
         "k": "With $k = 13$ there are $35$ people and $91$ calls, and $91 \\div 35 = 2.6$."
        }
       ],
       "ans": "$k = 13$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the median number of calls.",
       "sol": [
        {
         "p": "Use $k = 13$ and find the middle of the people."
        },
        {
         "w": "There are $35$ people, so the median is the $18$th value",
         "r": "$\\dfrac{35 + 1}{2} = 18$.",
         "m": "M1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           "$17$ values on each side"
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "w": "$6 + 13 = 19$, so the $18$th value is $2$ calls",
         "r": "The $7$th to $19$th values are $2$.",
         "m": "A1"
        },
        {
         "k": "$16$ people made more than $2$ calls, which is less than half of $35$."
        }
       ],
       "ans": "$2$ calls"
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
   "title": "Grouped data",
   "skills": "7.19, 7.28, 7.31, 7.35",
   "topic": "Grouped data",
   "uses": [
    8,
    9
   ],
   "goal": "Estimate the mean and the standard deviation from grouped data with mid-interval values.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r8-p10-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why is the mean of grouped data only an estimate?",
     "opts": [
      {
       "t": "The groups have different frequencies.",
       "fb": "That does not make the mean inexact.",
       "ok": false,
       "y": "Used a reason that is not relevant."
      },
      {
       "t": "The exact values are not known, so the middle of each interval is used for them.",
       "fb": "The real values can be anywhere in the interval.",
       "ok": true
      },
      {
       "t": "The frequencies are estimates.",
       "fb": "The frequencies are exact counts.",
       "ok": false,
       "y": "Mixed up values and frequencies."
      },
      {
       "t": "The calculator rounds the answer.",
       "fb": "Even an unrounded answer is only an estimate here.",
       "ok": false,
       "y": "Thought about rounding."
      }
     ],
     "sol": [
      {
       "p": "Think about what is lost when values are put in groups."
      },
      {
       "w": "\"$10 \\leq x < 20$, frequency $6$\" does not tell the six values",
       "r": "Only the interval is known.",
       "rules": [
        [
         "Mid-interval value",
         "$\\dfrac{\\text{lower end} + \\text{upper end}}{2}$",
         "$\\dfrac{10 + 20}{2} = 15$ stands for each of the six values"
        ]
       ],
       "y": "The values in a group are not known, and the middle is the fairest number to stand for all of them."
      },
      {
       "k": "If the six values are all near $10$, or all near $20$, the real mean is different from the estimate."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p10-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "The times for a task are grouped as $30 \\leq t < 40$, $40 \\leq t < 50$ and $50 \\leq t < 60$ minutes. Which numbers do you enter in List 1 to estimate the mean?",
     "opts": [
      {
       "t": "$40, 50, 60$",
       "fb": "These are the upper ends, so the mean comes out too large.",
       "ok": false,
       "y": "Used the upper ends."
      },
      {
       "t": "$10, 10, 10$",
       "fb": "These are the widths.",
       "ok": false,
       "y": "Used the width of each interval."
      },
      {
       "t": "$35, 45, 55$",
       "fb": "Use the middle of each interval.",
       "ok": true
      },
      {
       "t": "$30, 40, 50$",
       "fb": "These are the lower ends, so the mean comes out too small.",
       "ok": false,
       "y": "Used the lower ends."
      }
     ],
     "sol": [
      {
       "p": "One number must stand for all the values in an interval."
      },
      {
       "w": "$\\dfrac{30 + 40}{2} = 35$, then $45$ and $55$",
       "r": "Average the two ends.",
       "rules": [
        [
         "Mid-interval value",
         "$\\dfrac{\\text{lower end} + \\text{upper end}}{2}$",
         "ends $30$ and $40$"
        ]
       ],
       "y": "The values in a group are not known, and the middle is the fairest number to stand for all of them."
      },
      {
       "k": "$35$ is $5$ away from both ends of its interval."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p10-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "| Mass (kg) ¦ $0 \\leq m < 4$ ¦ $4 \\leq m < 8$ ¦ $8 \\leq m < 12$\n| Parcels ¦ $5$ ¦ $9$ ¦ $6$\n\nA student writes: mean $= \\dfrac{2(5) + 6(9) + 10(6)}{3} = 41.3$ kg. What is the mistake?",
     "opts": [
      {
       "t": "The total should be divided by $20$ parcels, not by $3$ intervals.",
       "fb": "The mean is about $6.2$ kg.",
       "ok": true
      },
      {
       "t": "The products should be subtracted.",
       "fb": "The products give the total mass, so add them.",
       "ok": false,
       "y": "Did not see the products as a total."
      },
      {
       "t": "The mid-interval values are wrong.",
       "fb": "$2$, $6$ and $10$ are correct.",
       "ok": false,
       "y": "Looked for the mistake in the wrong place."
      },
      {
       "t": "There is no mistake.",
       "fb": "No parcel is heavier than $12$ kg, so $41.3$ is impossible.",
       "ok": false,
       "y": "Did not test if the answer makes sense."
      }
     ],
     "sol": [
      {
       "p": "Ask how many parcels share the total mass."
      },
      {
       "w": "$5 + 9 + 6 = 20$ parcels",
       "r": "Add the frequencies.",
       "rules": [
        [
         "Mean from a frequency table",
         "$\\bar{x} = \\dfrac{\\sum fx}{\\sum f}$",
         "$\\sum fx = 124$, $\\sum f = 20$"
        ]
       ],
       "y": "A value $x$ that appears $f$ times adds $f \\times x$ to the total, and the frequencies count all the values."
      },
      {
       "w": "$\\dfrac{124}{20} = 6.2$ kg",
       "r": "Divide by the number of parcels."
      },
      {
       "k": "$6.2$ kg is inside the middle interval, where most of the parcels are."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p10-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Grouped data for $50$ people have frequencies $8, \\; 13, \\; 17, \\; 12$ in the intervals $0$ to $5$, $5$ to $10$, $10$ to $15$ and $15$ to $20$. Which interval contains the median?",
     "opts": [
      {
       "t": "$0$ to $5$",
       "fb": "Only $8$ values are there.",
       "ok": false,
       "y": "Started with the smallest interval."
      },
      {
       "t": "$5$ to $10$",
       "fb": "Only $21$ values are below $10$.",
       "ok": false,
       "y": "Took the interval in the middle of the scale."
      },
      {
       "t": "$10$ to $15$",
       "fb": "The $25$th and $26$th values are there.",
       "ok": true
      },
      {
       "t": "$15$ to $20$",
       "fb": "The first $38$ values are below $15$.",
       "ok": false,
       "y": "Counted from the wrong end."
      }
     ],
     "sol": [
      {
       "p": "Add the frequencies until you pass the middle position."
      },
      {
       "w": "$8 + 13 = 21$ and $21 + 17 = 38$",
       "r": "Running totals.",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "the $25$th and $26$th of $50$ values"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "w": "$21 < 25$ and $26 \\leq 38$",
       "r": "Both middle values are in the third interval."
      },
      {
       "k": "The third interval also has the largest frequency, which is common for the median interval."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Waiting for a table",
     "stem": "The table shows the time that $50$ guests waited for a table at a restaurant.\n\n| Time (min) ¦ $0 \\leq t < 10$ ¦ $10 \\leq t < 20$ ¦ $20 \\leq t < 30$ ¦ $30 \\leq t < 40$ ¦ $40 \\leq t < 50$\n| Guests ¦ $6$ ¦ $14$ ¦ $18$ ¦ $8$ ¦ $4$",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write down the modal class.",
       "sol": [
        {
         "p": "The modal class is the interval with the largest frequency."
        },
        {
         "w": "$20 \\leq t < 30$",
         "r": "Its frequency is $18$.",
         "m": "A1",
         "rules": [
          [
           "Mode",
           "the value that appears most often",
           "for grouped data, give the interval"
          ]
         ],
         "y": "It names the most common result, and there can be none or several."
        },
        {
         "k": "No other interval has more than $14$ guests."
        }
       ],
       "ans": "$20 \\leq t < 30$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Estimate the mean waiting time.",
       "sol": [
        {
         "p": "Use the middle of each interval as the time for all its guests."
        },
        {
         "w": "mid-interval values $5, 15, 25, 35, 45$",
         "r": "Average the ends of each interval.",
         "m": "A1",
         "rules": [
          [
           "Mid-interval value",
           "$\\dfrac{\\text{lower end} + \\text{upper end}}{2}$",
           "first interval: $\\dfrac{0 + 10}{2} = 5$"
          ]
         ],
         "y": "The values in a group are not known, and the middle is the fairest number to stand for all of them."
        },
        {
         "w": "$5(6) + 15(14) + 25(18) + 35(8) + 45(4) = 1150$",
         "r": "Multiply by the frequencies and add.",
         "m": "M1",
         "rules": [
          [
           "Mean from a frequency table",
           "$\\bar{x} = \\dfrac{\\sum fx}{\\sum f}$",
           "$\\sum fx = 1150$, $\\sum f = 50$"
          ]
         ],
         "y": "A value $x$ that appears $f$ times adds $f \\times x$ to the total, and the frequencies count all the values."
        },
        {
         "w": "$\\dfrac{1150}{50} = 23$ minutes",
         "r": "Divide by the number of guests.",
         "m": "A1"
        },
        {
         "k": "$23$ is in the interval with the most guests, near the middle of the data."
        }
       ],
       "ans": "$23$ minutes"
      }
     ],
     "marks": 4
    },
    {
     "id": "r8-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Masses of mangoes",
     "stem": "A farmer weighs $50$ mangoes.\n\n[[bars hist 4 10 16 14 6 | 200 250 300 350 400 450 | xl Mass (g) | yl Mangoes | vals]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write down the mid-interval values, and the frequency for each.",
       "sol": [
        {
         "p": "Read the ends of each bar on the axis, and its height."
        },
        {
         "w": "$225, 275, 325, 375, 425$",
         "r": "Halfway between the ends.",
         "m": "A1",
         "rules": [
          [
           "Mid-interval value",
           "$\\dfrac{\\text{lower end} + \\text{upper end}}{2}$",
           "first bar: $\\dfrac{200 + 250}{2}$"
          ]
         ],
         "y": "The values in a group are not known, and the middle is the fairest number to stand for all of them."
        },
        {
         "w": "frequencies $4, 10, 16, 14, 6$",
         "r": "Read the heights.",
         "m": "A1",
         "rules": [
          [
           "Histogram",
           "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
           "bar height is the number of mangoes"
          ]
         ],
         "y": "Grouping shows the shape of large data sets at the cost of the single values."
        },
        {
         "k": "The frequencies add to $50$, the number of mangoes."
        }
       ],
       "ans": "$225, 275, 325, 375, 425$ with frequencies $4, 10, 16, 14, 6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use a calculator to estimate the mean and the standard deviation $\\sigma$, to $3$ significant figures.",
       "sol": [
        {
         "p": "Enter the two lists and use the second one as the frequency."
        },
        {
         "w": "$\\bar{x} = 333$ g",
         "r": "Read $\\bar{x}$.",
         "m": "A1",
         "rules": [
          [
           "Statistics from the calculator",
           "Statistics menu: list, CALC, 1VAR gives $\\bar{x}$, $s_x$, Q1, Med, Q3",
           "List 1: mid-interval values, List 2: frequencies"
          ]
         ],
         "y": "It uses every value in the list, so there is no long working to go wrong."
        },
        {
         "w": "$\\sigma = 56.0$ g",
         "r": "Read $\\sigma_x$.",
         "m": "A1"
        },
        {
         "k": "The histogram is roughly symmetric around the $300$ to $350$ interval, and $333$ is inside it."
        }
       ],
       "ans": "Mean $333$ g, $\\sigma = 56.0$ g"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A shop buys mangoes only if they weigh at least $350$ g. What percent of these mangoes can be sold to the shop?",
       "sol": [
        {
         "p": "Add the bars from $350$ g on."
        },
        {
         "w": "$14 + 6 = 20$ mangoes",
         "r": "The last two bars.",
         "m": "M1",
         "rules": [
          [
           "Relative frequency",
           "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
           "part $20$, total $50$"
          ]
         ],
         "y": "Counting per $100$ puts groups of different sizes on equal terms."
        },
        {
         "w": "$\\dfrac{20}{50} = 40\\%$",
         "r": "Divide by the total.",
         "m": "A1"
        },
        {
         "k": "$30$ mangoes are lighter than $350$ g, which is $60\\%$."
        }
       ],
       "ans": "$40\\%$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r8-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A target for the mean",
     "stem": "The table shows the distances that $30$ people swam in a week. One frequency is not known.\n\n| Distance (km) ¦ $0 \\leq d < 2$ ¦ $2 \\leq d < 4$ ¦ $4 \\leq d < 6$ ¦ $6 \\leq d < 8$\n| People ¦ $5$ ¦ $a$ ¦ $b$ ¦ $4$",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Show that $a + b = 21$.",
       "sol": [
        {
         "p": "The four frequencies add to the number of people."
        },
        {
         "w": "$5 + a + b + 4 = 30$, so $a + b = 21$",
         "r": "Subtract $9$ from both sides.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "the same change on both sides"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "k": "The four groups together have $5 + 21 + 4 = 30$ people."
        }
       ],
       "ans": "$a + b = 21$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "An estimate of the mean is $3.8$ km. Find $a$ and $b$.",
       "sol": [
        {
         "p": "The mean gives a second equation. Use mid-interval values."
        },
        {
         "w": "$1(5) + 3a + 5b + 7(4) = 3.8 \\times 30 = 114$",
         "r": "Total distance, written in two ways.",
         "m": "M1",
         "rules": [
          [
           "Mean from a frequency table",
           "$\\bar{x} = \\dfrac{\\sum fx}{\\sum f}$",
           "mean $3.8$, $\\sum f = 30$"
          ]
         ],
         "y": "A value $x$ that appears $f$ times adds $f \\times x$ to the total, and the frequencies count all the values."
        },
        {
         "w": "$3a + 5b = 81$",
         "r": "Subtract $33$.",
         "m": "A1"
        },
        {
         "w": "$3a + 5(21 - a) = 81$",
         "r": "Put $b = 21 - a$ in the equation.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$b = 21 - a$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$a = 12$ and $b = 9$",
         "r": "$105 - 2a = 81$.",
         "m": "A1"
        },
        {
         "k": "$5 + 36 + 45 + 28 = 114$, and $114 \\div 30 = 3.8$."
        }
       ],
       "ans": "$a = 12$, $b = 9$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "In fact every person swam a distance close to the lower end of the interval. Is the real mean greater or less than $3.8$ km? Explain.",
       "sol": [
        {
         "p": "Compare the real values with the mid-interval values."
        },
        {
         "w": "Less than $3.8$ km",
         "r": "State the answer.",
         "m": "A1"
        },
        {
         "w": "The real distances are smaller than the middle values used in the estimate",
         "r": "So the real total is smaller.",
         "m": "R1",
         "rules": [
          [
           "Mid-interval value",
           "$\\dfrac{\\text{lower end} + \\text{upper end}}{2}$",
           "assumes that the values are spread evenly in the interval"
          ]
         ],
         "y": "The values in a group are not known, and the middle is the fairest number to stand for all of them."
        },
        {
         "k": "If everyone were exactly at the lower end, the mean would be $1$ km less, $2.8$ km."
        }
       ],
       "ans": "Less, because the real values are below the middle of each interval"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 11,
   "title": "Cumulative frequency",
   "skills": "7.20, 7.32, 7.38, 7.41",
   "topic": "Grouped data",
   "uses": [
    5,
    10
   ],
   "goal": "Make a cumulative frequency table and graph, and read the median, the quartiles and other values from it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r8-p11-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "In a table of the ages of club members, the cumulative frequency for $20 \\leq a < 30$ is $34$. What does it mean?",
     "opts": [
      {
       "t": "$34$ members are older than $20$.",
       "fb": "The count starts from the youngest member.",
       "ok": false,
       "y": "Counted from the other end."
      },
      {
       "t": "$34$ members are younger than $30$.",
       "fb": "Cumulative frequency counts everyone up to the end of the interval.",
       "ok": true
      },
      {
       "t": "$34\\%$ of the members are younger than $30$.",
       "fb": "It is a number of members, not a percent.",
       "ok": false,
       "y": "Read a count as a percent."
      },
      {
       "t": "$34$ members are from $20$ to $30$ years old.",
       "fb": "That is the frequency of the interval.",
       "ok": false,
       "y": "Mixed up frequency and cumulative frequency."
      }
     ],
     "sol": [
      {
       "p": "Cumulative means \"added up so far\"."
      },
      {
       "w": "It is the sum of all the frequencies up to age $30$",
       "r": "Add this interval and all the ones before it.",
       "rules": [
        [
         "Cumulative frequency",
         "the running total of the frequencies, plotted at the upper end of each interval",
         "running total up to the upper end, $30$"
        ]
       ],
       "y": "At the upper end you are sure that every value in the interval has been counted."
      },
      {
       "k": "If the first two intervals hold $21$ members, the interval itself holds $34 - 21 = 13$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p11-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A cumulative frequency graph shows the masses of $60$ parcels. How do you find the median mass?",
     "opts": [
      {
       "t": "Find the middle of the horizontal axis",
       "fb": "The middle of the scale is not the middle of the parcels.",
       "ok": false,
       "y": "Used the middle of the axis."
      },
      {
       "t": "Go across from $60$ on the vertical axis",
       "fb": "That gives the greatest mass.",
       "ok": false,
       "y": "Used the total."
      },
      {
       "t": "Go up from $30$ on the horizontal axis to the graph, then across",
       "fb": "The horizontal axis shows mass.",
       "ok": false,
       "y": "Started on the wrong axis."
      },
      {
       "t": "Go across from $30$ on the vertical axis to the graph, then down",
       "fb": "Half of $60$ parcels is $30$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The median has half of the parcels below it."
      },
      {
       "w": "$\\dfrac{60}{2} = 30$",
       "r": "Find half of the total.",
       "rules": [
        [
         "Quartiles from a cumulative frequency graph",
         "read across at $\\dfrac{n}{4}$, $\\dfrac{n}{2}$ and $\\dfrac{3n}{4}$, then down",
         "$n = 60$: median at $30$"
        ]
       ],
       "y": "The vertical axis counts the values in order, so these heights mark a quarter, a half and three quarters of them."
      },
      {
       "w": "Read the mass where the graph has height $30$",
       "r": "From the vertical axis to the horizontal axis."
      },
      {
       "k": "The lower quartile is read in the same way at $15$ and the upper quartile at $45$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p11-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The table shows how long $24$ batteries lasted. A student plots the first point at $(15, 5)$. Where should it be?\n\n| Life (h) ¦ $10 \\leq x < 20$ ¦ $20 \\leq x < 30$ ¦ $30 \\leq x < 40$\n| Batteries ¦ $5$ ¦ $11$ ¦ $8$",
     "opts": [
      {
       "t": "$(20, 5)$",
       "fb": "All $5$ batteries are certain to be counted only at the end of the interval.",
       "ok": true
      },
      {
       "t": "$(10, 5)$",
       "fb": "At $10$ hours no battery has been counted.",
       "ok": false,
       "y": "Used the lower end."
      },
      {
       "t": "$(5, 20)$",
       "fb": "The horizontal axis shows the time.",
       "ok": false,
       "y": "Swapped the coordinates."
      },
      {
       "t": "$(15, 5)$",
       "fb": "The middle is for the mean, not for this graph.",
       "ok": false,
       "y": "Used the mid-interval value."
      }
     ],
     "sol": [
      {
       "p": "Ask at which time you are sure that all $5$ batteries are included."
      },
      {
       "w": "Fewer than $20$ hours: $5$ batteries",
       "r": "Use the upper end of the interval.",
       "rules": [
        [
         "Cumulative frequency",
         "the running total of the frequencies, plotted at the upper end of each interval",
         "plot the running total at the upper end"
        ]
       ],
       "y": "At the upper end you are sure that every value in the interval has been counted."
      },
      {
       "k": "The next point is $(30, 16)$, because $5 + 11 = 16$ batteries lasted less than $30$ hours."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p11-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph shows the test scores of $80$ students. About how many scored more than $60$?\n\n[[plot 0 105 0 88 | seg 0,0 20,6 nn | seg 20,6 40,22 nn | seg 40,22 60,56 nn | seg 60,56 80,74 nn | seg 80,74 100,80 nn | dots 0,0 20,6 40,22 60,56 80,74 100,80 | grid | step 20 8 | xl Score | yl Students]]",
     "opts": [
      {
       "t": "$56$",
       "fb": "This is the number up to $60$.",
       "ok": false,
       "y": "Gave the number below, not above."
      },
      {
       "t": "$80$",
       "fb": "This is the number of all the students.",
       "ok": false,
       "y": "Read the top of the graph."
      },
      {
       "t": "$18$",
       "fb": "This is the number between $60$ and $80$.",
       "ok": false,
       "y": "Stopped at the next point."
      },
      {
       "t": "$24$",
       "fb": "The graph shows $56$ students with $60$ or less, and $80 - 56 = 24$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The graph counts students up to a score. Subtract from the total for \"more than\"."
      },
      {
       "w": "up to $60$: $56$ students",
       "r": "Read the height at $60$.",
       "rules": [
        [
         "Cumulative frequency",
         "the running total of the frequencies, plotted at the upper end of each interval",
         "total $80$"
        ]
       ],
       "y": "At the upper end you are sure that every value in the interval has been counted."
      },
      {
       "w": "$80 - 56 = 24$",
       "r": "Subtract from the total."
      },
      {
       "k": "$24$ is $18$ students from $60$ to $80$ and $6$ from $80$ to $100$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r8-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Time on homework",
     "stem": "The table shows the time that $40$ students spent on homework.\n\n| Time (min) ¦ $0 \\leq t < 20$ ¦ $20 \\leq t < 40$ ¦ $40 \\leq t < 60$ ¦ $60 \\leq t < 80$ ¦ $80 \\leq t < 100$\n| Students ¦ $4$ ¦ $10$ ¦ $14$ ¦ $8$ ¦ $4$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Make a cumulative frequency table.",
       "sol": [
        {
         "p": "Keep a running total, and write it with the upper end of each interval."
        },
        {
         "w": "$4$, then $4 + 10 = 14$",
         "r": "Add each new frequency to the total so far.",
         "m": "M1",
         "rules": [
          [
           "Cumulative frequency",
           "the running total of the frequencies, plotted at the upper end of each interval",
           "upper ends $20, 40, 60, 80, 100$"
          ]
         ],
         "y": "At the upper end you are sure that every value in the interval has been counted."
        },
        {
         "w": "$4, 14, 28, 36, 40$",
         "r": "The last number is the number of students.",
         "m": "A1"
        },
        {
         "k": "The last total is $40$, which agrees with the question."
        }
       ],
       "ans": "$4, 14, 28, 36, 40$ for less than $20, 40, 60, 80, 100$ minutes"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Draw a cumulative frequency graph.",
       "sol": [
        {
         "p": "Plot each total at the upper end of its interval, and start at $0$."
        },
        {
         "w": "$(0, 0)$, $(20, 4)$, $(40, 14)$, $(60, 28)$, $(80, 36)$, $(100, 40)$",
         "r": "Nobody has a time less than $0$.",
         "m": "A1",
         "rules": [
          [
           "Cumulative frequency",
           "the running total of the frequencies, plotted at the upper end of each interval",
           "running total at the upper end"
          ]
         ],
         "y": "At the upper end you are sure that every value in the interval has been counted."
        },
        {
         "w": "[[plot 0 105 0 44 | seg 0,0 20,4 nn | seg 20,4 40,14 nn | seg 40,14 60,28 nn | seg 60,28 80,36 nn | seg 80,36 100,40 nn | dots 0,0 20,4 40,14 60,28 80,36 100,40 | step 20 4 | xl Time (min) | yl Students]]",
         "r": "Join the points. A smooth curve is also correct.",
         "m": "A1"
        },
        {
         "k": "The graph never goes down, because a running total cannot fall."
        }
       ],
       "ans": "Points $(0, 0)$ to $(100, 40)$, joined"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "How many students spent at least $60$ minutes?",
       "sol": [
        {
         "p": "The graph gives the number with less than $60$ minutes."
        },
        {
         "w": "$40 - 28 = 12$",
         "r": "Subtract from the total.",
         "m": "A1",
         "rules": [
          [
           "Cumulative frequency",
           "the running total of the frequencies, plotted at the upper end of each interval",
           "$28$ students below $60$ minutes"
          ]
         ],
         "y": "At the upper end you are sure that every value in the interval has been counted."
        },
        {
         "k": "The last two frequencies are $8 + 4 = 12$."
        }
       ],
       "ans": "$12$ students"
      }
     ],
     "marks": 5
    },
    {
     "id": "r8-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Lengths of fish",
     "stem": "The graph shows the lengths of $120$ fish.\n\n[[plot 0 53 0 132 | seg 10,0 20,18 nn | seg 20,18 30,66 nn | seg 30,66 40,102 nn | seg 40,102 50,120 nn | dots 10,0 20,18 30,66 40,102 50,120 | step 5 12 | xl Length (cm) | yl Fish]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "How many fish are shorter than $20$ cm?",
       "sol": [
        {
         "p": "Go up from $20$ on the length axis, then across."
        },
        {
         "w": "$18$",
         "r": "Read the height of the point.",
         "m": "A1",
         "rules": [
          [
           "Cumulative frequency",
           "the running total of the frequencies, plotted at the upper end of each interval",
           "number below $20$ cm"
          ]
         ],
         "y": "At the upper end you are sure that every value in the interval has been counted."
        },
        {
         "k": "The vertical scale goes up in steps of $12$, and $18$ is halfway between $12$ and $24$."
        }
       ],
       "ans": "$18$ fish"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Estimate the median, the quartiles $Q_1$ and $Q_3$, and the interquartile range.",
       "sol": [
        {
         "p": "Find a quarter, a half and three quarters of $120$. Read across and down."
        },
        {
         "f": "[[plot 0 53 0 132 | seg 10,0 20,18 nn | seg 20,18 30,66 nn | seg 30,66 40,102 nn | seg 40,102 50,120 nn | arr 0,60 28.75,60 | arr 28.75,60 28.75,0 | arr 0,30 22.5,30 | arr 22.5,30 22.5,0 | arr 0,90 36.67,90 | arr 36.67,90 36.67,0 | step 5 12 | xl Length (cm) | yl Fish]]",
         "c": "Read at $30$, $60$ and $90$ fish."
        },
        {
         "w": "median $\\approx 29$ cm",
         "r": "At $60$ fish.",
         "m": "A1",
         "rules": [
          [
           "Quartiles from a cumulative frequency graph",
           "read across at $\\dfrac{n}{4}$, $\\dfrac{n}{2}$ and $\\dfrac{3n}{4}$, then down",
           "$n = 120$: read at $30$, $60$ and $90$"
          ]
         ],
         "y": "The vertical axis counts the values in order, so these heights mark a quarter, a half and three quarters of them."
        },
        {
         "w": "$Q_1 \\approx 22.5$ cm and $Q_3 \\approx 36.5$ cm",
         "r": "At $30$ and $90$ fish.",
         "m": "M1"
        },
        {
         "w": "IQR $\\approx 36.5 - 22.5 = 14$ cm",
         "r": "Subtract.",
         "m": "A1",
         "rules": [
          [
           "Interquartile range",
           "$\\text{IQR} = Q_3 - Q_1$",
           "$Q_1 = 22.5$, $Q_3 = 36.5$"
          ]
         ],
         "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
        },
        {
         "k": "The median is between the two quartiles, and half of the fish are between $22.5$ and $36.5$ cm."
        }
       ],
       "ans": "Median about $29$ cm, $Q_1$ about $22.5$ cm, $Q_3$ about $36.5$ cm, IQR about $14$ cm"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The longest $10\\%$ of the fish are sold to a restaurant. Estimate the shortest length that is sold.",
       "sol": [
        {
         "p": "If $10\\%$ are longer, then $90\\%$ are shorter."
        },
        {
         "w": "$0.9 \\times 120 = 108$",
         "r": "Read the graph at $108$ fish.",
         "m": "M1",
         "rules": [
          [
           "Percent as a decimal",
           "$p\\% = \\dfrac{p}{100}$",
           "$90\\% = 0.9$"
          ]
         ],
         "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
        },
        {
         "w": "About $43$ cm",
         "r": "Go across from $108$ and down.",
         "m": "A1"
        },
        {
         "k": "$12$ fish are longer, and $108 + 12 = 120$."
        }
       ],
       "ans": "About $43$ cm"
      }
     ],
     "marks": 6
    },
    {
     "id": "r8-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From the graph back to the table",
     "stem": "The cumulative frequencies for the ages of $80$ people at a concert are shown.\n\n| Age less than ¦ $20$ ¦ $30$ ¦ $40$ ¦ $50$ ¦ $60$\n| Cumulative frequency ¦ $12$ ¦ $40$ ¦ $62$ ¦ $74$ ¦ $80$\n\nNobody is younger than $10$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the frequency of each interval: $10$ to $20$, $20$ to $30$, $30$ to $40$, $40$ to $50$ and $50$ to $60$.",
       "sol": [
        {
         "p": "Undo the running total: subtract each number from the next one."
        },
        {
         "w": "$12$, then $40 - 12 = 28$",
         "r": "The first number stays as it is.",
         "m": "M1",
         "rules": [
          [
           "Cumulative frequency",
           "the running total of the frequencies, plotted at the upper end of each interval",
           "running total, so differences give the frequencies"
          ]
         ],
         "y": "At the upper end you are sure that every value in the interval has been counted."
        },
        {
         "w": "$12, 28, 22, 12, 6$",
         "r": "Do the same for the rest.",
         "m": "A1"
        },
        {
         "k": "$12 + 28 + 22 + 12 + 6 = 80$ people."
        }
       ],
       "ans": "$12, 28, 22, 12, 6$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Estimate the mean age.",
       "sol": [
        {
         "p": "Use mid-interval values with the frequencies from (a)."
        },
        {
         "w": "$15, 25, 35, 45, 55$",
         "r": "Middle of each interval.",
         "m": "A1",
         "rules": [
          [
           "Mid-interval value",
           "$\\dfrac{\\text{lower end} + \\text{upper end}}{2}$",
           "$\\dfrac{10 + 20}{2} = 15$"
          ]
         ],
         "y": "The values in a group are not known, and the middle is the fairest number to stand for all of them."
        },
        {
         "w": "$15(12) + 25(28) + 35(22) + 45(12) + 55(6) = 2520$",
         "r": "Multiply and add.",
         "m": "M1",
         "rules": [
          [
           "Mean from a frequency table",
           "$\\bar{x} = \\dfrac{\\sum fx}{\\sum f}$",
           "$\\sum fx = 2520$, $\\sum f = 80$"
          ]
         ],
         "y": "A value $x$ that appears $f$ times adds $f \\times x$ to the total, and the frequencies count all the values."
        },
        {
         "w": "$\\dfrac{2520}{80} = 31.5$ years",
         "r": "Divide by $80$.",
         "m": "A1"
        },
        {
         "k": "More than half of the people are from $20$ to $40$, so a mean near $30$ makes sense."
        }
       ],
       "ans": "$31.5$ years"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Write down the median. Is the mean greater or less than the median, and what does this say about the shape?",
       "sol": [
        {
         "p": "The median is where the cumulative frequency is half of $80$."
        },
        {
         "w": "median $= 30$ years",
         "r": "The cumulative frequency is $40$ at age $30$.",
         "m": "A1",
         "rules": [
          [
           "Quartiles from a cumulative frequency graph",
           "read across at $\\dfrac{n}{4}$, $\\dfrac{n}{2}$ and $\\dfrac{3n}{4}$, then down",
           "$n = 80$: median at $40$"
          ]
         ],
         "y": "The vertical axis counts the values in order, so these heights mark a quarter, a half and three quarters of them."
        },
        {
         "w": "The mean, $31.5$, is greater",
         "r": "Compare the two.",
         "m": "A1"
        },
        {
         "w": "The distribution is skewed right",
         "r": "There is a tail of older people.",
         "m": "R1",
         "rules": [
          [
           "Mean and shape",
           "the mean is pulled toward the long tail; in a symmetric distribution mean and median are about equal",
           "mean greater than median: tail on the right"
          ]
         ],
         "y": "Far values add a lot to the total but count as only one value for the median."
        },
        {
         "k": "The frequencies $12, 28, 22, 12, 6$ have their peak on the left and fall slowly to the right."
        }
       ],
       "ans": "Median $30$; the mean is greater, so the shape is skewed right"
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
   "id": "r8-a-s-m1",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which of these gives qualitative data?",
   "opts": [
    {
     "t": "The color of each car in a car park",
     "fb": "A color is a category, not a number that counts or measures.",
     "ok": true
    },
    {
     "t": "The mass of each car",
     "fb": "This is measured, so it is quantitative and continuous.",
     "ok": false,
     "y": "Mixed up measurements and categories."
    },
    {
     "t": "The age of each car in years",
     "fb": "Age is a measurement of time.",
     "ok": false,
     "y": "Thought that whole numbers are labels."
    },
    {
     "t": "The number of doors on each car",
     "fb": "This is counted, so it is quantitative and discrete.",
     "ok": false,
     "y": "Mixed up counts and categories."
    }
   ],
   "sol": [
    {
     "p": "Look for the variable whose answers are words, not amounts."
    },
    {
     "w": "\"Red\", \"white\" and \"blue\" are categories",
     "r": "They cannot be added.",
     "rules": [
      [
       "Types of data",
       "qualitative: categories or labels; quantitative: counts or measurements",
       "qualitative: categories"
      ]
     ],
     "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
    },
    {
     "k": "The other three answers are amounts, so a mean makes sense for them."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "The mean of five numbers is $12$. Four of them are $9, \\; 10, \\; 14, \\; 15$. What do you find first to get the fifth number?",
   "opts": [
    {
     "t": "$5 \\times 12 = 60$",
     "fb": "The total of all five numbers comes from the mean.",
     "ok": true
    },
    {
     "t": "$4 \\times 12 = 48$",
     "fb": "The mean is for five numbers.",
     "ok": false,
     "y": "Used the number of known values."
    },
    {
     "t": "$12 - 9 = 3$",
     "fb": "One difference does not give the missing number.",
     "ok": false,
     "y": "Compared the mean with one value."
    },
    {
     "t": "$\\dfrac{9 + 10 + 14 + 15}{4}$",
     "fb": "The mean of four numbers does not use the $12$.",
     "ok": false,
     "y": "Averaged only the known numbers."
    }
   ],
   "sol": [
    {
     "p": "Turn the mean into a total. Then take away what you know."
    },
    {
     "w": "$5 \\times 12 = 60$",
     "r": "Number of values times the mean.",
     "rules": [
      [
       "Mean",
       "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
       "total $= 12 \\times 5$"
      ]
     ],
     "y": "The mean is the share each value would get if the total were split equally."
    },
    {
     "w": "$60 - 48 = 12$",
     "r": "The fifth number is $12$."
    },
    {
     "k": "$9 + 10 + 14 + 15 + 12 = 60$, and $60 \\div 5 = 12$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The mean and the median time in a race are both $48$ minutes. One slow runner's time is changed from $70$ to $95$ minutes. What happens?",
   "opts": [
    {
     "t": "Both increase.",
     "fb": "The middle position has not changed.",
     "ok": false,
     "y": "Moved the median with the mean."
    },
    {
     "t": "The mean increases and the median stays the same.",
     "fb": "The runner is still one of the slowest.",
     "ok": true
    },
    {
     "t": "Both stay the same.",
     "fb": "The total changes by $25$ minutes.",
     "ok": false,
     "y": "Thought that one value cannot change the mean."
    },
    {
     "t": "The mean stays the same and the median increases.",
     "fb": "The total of the times grows.",
     "ok": false,
     "y": "Swapped the two measures."
    }
   ],
   "sol": [
    {
     "p": "Follow the change: does the total grow, and does the order in the middle change?"
    },
    {
     "w": "The total grows by $25$, so the mean grows",
     "r": "Look at the total.",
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
     "w": "$70$ and $95$ are both above the median, so the middle is the same",
     "r": "Look at the order.",
     "rules": [
      [
       "Resistant measure",
       "the median and the IQR hardly change with an extreme value; the mean, SD and range do",
       ""
      ]
     ],
     "y": "Only the order of the middle values counts for the median and the IQR, not how far away the ends are."
    },
    {
     "k": "The times $46, 48, 50$ and $46, 48, 75$ both have median $48$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Two classes took the same test. Both have mean $70$. The standard deviations are $4$ in Class 1 and $15$ in Class 2. What is the best conclusion?",
   "opts": [
    {
     "t": "Class 2 did better on the test.",
     "fb": "The means are equal.",
     "ok": false,
     "y": "Took a larger standard deviation as a better result."
    },
    {
     "t": "Scores in Class 1 are closer together, so the students are at a more similar level.",
     "fb": "A small standard deviation means small distances from the mean.",
     "ok": true
    },
    {
     "t": "Class 2 has more students.",
     "fb": "The standard deviation does not count students.",
     "ok": false,
     "y": "Mixed up spread and size."
    },
    {
     "t": "Every student in Class 1 has a score from $66$ to $74$.",
     "fb": "Some scores are more than one standard deviation away.",
     "ok": false,
     "y": "Took the standard deviation as a strict limit."
    }
   ],
   "sol": [
    {
     "p": "Translate each standard deviation into words: a typical distance from $70$."
    },
    {
     "w": "Class 1: about $4$ points, Class 2: about $15$ points",
     "r": "Compare the distances.",
     "rules": [
      [
       "Sample standard deviation",
       "$s_x = \\sqrt{\\dfrac{\\sum(x - \\bar{x})^2}{n - 1}}$",
       ""
      ]
     ],
     "y": "It is a typical distance from the mean: square the distances, average them, and take the root to return to the units."
    },
    {
     "k": "The best and the weakest student are probably both in Class 2."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-m5",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A data set has the five-number summary $11, \\; 25, \\; 31, \\; 37, \\; 58$. How many of these five numbers are outliers by the $1.5 \\times \\text{IQR}$ rule?",
   "opts": [
    {
     "t": "Two, $11$ and $58$",
     "fb": "$11$ is above the lower limit, $7$.",
     "ok": false,
     "y": "Took both ends as outliers."
    },
    {
     "t": "None",
     "fb": "$58$ is above the upper limit, $55$.",
     "ok": false,
     "y": "Used $2 \\times \\text{IQR}$ or did not check the upper side."
    },
    {
     "t": "One, $11$",
     "fb": "Check both limits.",
     "ok": false,
     "y": "Mixed up the two sides."
    },
    {
     "t": "One, $58$",
     "fb": "The limits are $7$ and $55$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the IQR, then both limits, and compare the two ends with them."
    },
    {
     "w": "$\\text{IQR} = 37 - 25 = 12$ and $1.5 \\times 12 = 18$",
     "r": "Find how far the limits are from the box.",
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
     "w": "$25 - 18 = 7$ and $37 + 18 = 55$",
     "r": "Work out the limits.",
     "rules": [
      [
       "1.5 times IQR rule",
       "outlier if below $Q_1 - 1.5\\,\\text{IQR}$ or above $Q_3 + 1.5\\,\\text{IQR}$",
       "$Q_1 = 25$, $Q_3 = 37$"
      ]
     ],
     "y": "It measures how far a value is from the middle half, in units of that half's width."
    },
    {
     "k": "$58$ is $21$ above the box, and $11$ is only $14$ below it. The rule allows $18$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The box plots show the marks of two classes.\n\n[[boxplot 0 50 10 | 8 20 26 38 48 | Class P | 14 24 30 34 42 | Class Q | xl Marks]]\n\nWhich class is more consistent?",
   "opts": [
    {
     "t": "Class P, because its box is wider",
     "fb": "A wide box means more spread.",
     "ok": false,
     "y": "Reversed the meaning of the width."
    },
    {
     "t": "They are equally consistent",
     "fb": "The interquartile ranges are $18$ and $10$.",
     "ok": false,
     "y": "Did not compare the widths."
    },
    {
     "t": "Class P, because it has the highest mark",
     "fb": "One high mark does not show consistency.",
     "ok": false,
     "y": "Looked only at the largest value."
    },
    {
     "t": "Class Q, because its box and its range are narrower",
     "fb": "A smaller spread means more similar marks.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Consistent means a small spread. Compare the IQR and the range."
    },
    {
     "w": "P: IQR $= 38 - 20 = 18$; Q: IQR $= 34 - 24 = 10$",
     "r": "Subtract the quartiles.",
     "rules": [
      [
       "Interquartile range",
       "$\\text{IQR} = Q_3 - Q_1$",
       "$Q_3 - Q_1$ for each class"
      ]
     ],
     "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
    },
    {
     "k": "The ranges agree: $40$ for P and $28$ for Q."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "The daily pay of the workers in a shop has mean $450$ baht and standard deviation $60$ baht. Everyone's pay is raised by $5\\%$ and then by another $25$ baht. What is the new standard deviation?",
   "opts": [
    {
     "t": "$60$ baht",
     "fb": "A percent raise gives more to those who earn more.",
     "ok": false,
     "y": "Assumed that a raise never changes the spread."
    },
    {
     "t": "$88$ baht",
     "fb": "The $25$ baht is the same for everyone.",
     "ok": false,
     "y": "Added the fixed raise to the spread."
    },
    {
     "t": "$63$ baht",
     "fb": "Only the $5\\%$ spreads the pay out.",
     "ok": true
    },
    {
     "t": "$85$ baht",
     "fb": "The $5\\%$ matters and the $25$ baht does not.",
     "ok": false,
     "y": "Used only the part that has no effect."
    }
   ],
   "sol": [
    {
     "p": "A raise of $5\\%$ multiplies by $1.05$. Check each part of the raise for its effect on distances."
    },
    {
     "w": "$1.05 \\times 60 = 63$",
     "r": "Multiply the spread and leave out the fixed amount.",
     "rules": [
      [
       "Linear change of data",
       "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
       "$a = 25$, $b = 1.05$, $s_x = 60$"
      ]
     ],
     "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
    },
    {
     "k": "Workers on $400$ and $460$ baht move to $445$ and $508$ baht, and the gap of $60$ becomes $63$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A histogram shows the masses of $60$ parcels with intervals of $2$ kg. The bar from $4$ to $6$ kg has a height of $15$. What does this mean?",
   "opts": [
    {
     "t": "$15$ parcels have a mass of exactly $5$ kg.",
     "fb": "The bar stands for a whole interval.",
     "ok": false,
     "y": "Used the middle of the bar as the only value."
    },
    {
     "t": "$15$ parcels have a mass from $4$ kg to less than $6$ kg.",
     "fb": "The height is the count in the interval.",
     "ok": true
    },
    {
     "t": "$15\\%$ of the parcels are in this interval.",
     "fb": "$15$ of $60$ is $25\\%$.",
     "ok": false,
     "y": "Read a count as a percent."
    },
    {
     "t": "The parcels in this interval have a total mass of $15$ kg.",
     "fb": "The height counts parcels.",
     "ok": false,
     "y": "Read the height as a mass."
    }
   ],
   "sol": [
    {
     "p": "Say what each axis stands for: masses go across, and the number of parcels goes up."
    },
    {
     "w": "$4 \\le \\text{mass} < 6$: $15$ parcels",
     "r": "Join the interval and the height.",
     "rules": [
      [
       "Histogram",
       "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
       ""
      ]
     ],
     "y": "Grouping shows the shape of large data sets at the cost of the single values."
    },
    {
     "k": "As a relative frequency the bar would have the height $\\dfrac{15}{60} = 25\\%$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-m9",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "| Rooms ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| Homes ¦ $6$ ¦ $10$ ¦ $3$ ¦ $1$\n\nA student says that the mean number of rooms is $\\dfrac{2 + 3 + 4 + 5}{4} = 3.5$. What is the mean?",
   "opts": [
    {
     "t": "$3.5$",
     "fb": "This does not use the number of homes.",
     "ok": false,
     "y": "Averaged the values only."
    },
    {
     "t": "$14.75$",
     "fb": "Divide by $20$ homes, not by $4$ columns.",
     "ok": false,
     "y": "Divided the total by the number of columns."
    },
    {
     "t": "$2.95$",
     "fb": "There are $59$ rooms in $20$ homes.",
     "ok": true
    },
    {
     "t": "$5$",
     "fb": "This is the mean of the frequencies.",
     "ok": false,
     "y": "Averaged the second row."
    }
   ],
   "sol": [
    {
     "p": "Find all the rooms, then share them among all the homes."
    },
    {
     "w": "$2(6) + 3(10) + 4(3) + 5(1) = 59$",
     "r": "Multiply down and add.",
     "rules": [
      [
       "Mean from a frequency table",
       "$\\bar{x} = \\dfrac{\\sum fx}{\\sum f}$",
       "$\\sum fx = 59$, $\\sum f = 20$"
      ]
     ],
     "y": "A value $x$ that appears $f$ times adds $f \\times x$ to the total, and the frequencies count all the values."
    },
    {
     "w": "$\\dfrac{59}{20} = 2.95$",
     "r": "Divide the total by the number of values."
    },
    {
     "k": "Most homes have $2$ or $3$ rooms, so a mean just below $3$ makes sense."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-m10",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which number stands for the values in the interval $12 \\leq x < 20$ when you estimate a mean?",
   "opts": [
    {
     "t": "$8$",
     "fb": "This is the width of the interval.",
     "ok": false,
     "y": "Subtracted the ends."
    },
    {
     "t": "$20$",
     "fb": "This is the upper end, used for cumulative frequency.",
     "ok": false,
     "y": "Mixed up two methods."
    },
    {
     "t": "$4$",
     "fb": "This is half of the width.",
     "ok": false,
     "y": "Forgot to add it to the lower end."
    },
    {
     "t": "$16$",
     "fb": "It is halfway between $12$ and $20$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the middle of the interval."
    },
    {
     "w": "$\\dfrac{12 + 20}{2} = 16$",
     "r": "Average the two ends.",
     "rules": [
      [
       "Mid-interval value",
       "$\\dfrac{\\text{lower end} + \\text{upper end}}{2}$",
       "ends $12$ and $20$"
      ]
     ],
     "y": "The values in a group are not known, and the middle is the fairest number to stand for all of them."
    },
    {
     "k": "$16$ is $4$ more than $12$ and $4$ less than $20$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-m11",
   "type": "mcq",
   "kind": "Definition",
   "stem": "A cumulative frequency graph for $200$ people is drawn. At which height do you read the upper quartile?",
   "opts": [
    {
     "t": "$100$",
     "fb": "This height gives the median.",
     "ok": false,
     "y": "Used half of the total."
    },
    {
     "t": "$75$",
     "fb": "The scale shows people, not percents.",
     "ok": false,
     "y": "Read $75\\%$ as $75$ people."
    },
    {
     "t": "$50$",
     "fb": "This height gives the lower quartile.",
     "ok": false,
     "y": "Mixed up the quartiles."
    },
    {
     "t": "$150$",
     "fb": "Three quarters of $200$ people are below the upper quartile.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The upper quartile has three quarters of the data below it."
    },
    {
     "w": "$\\dfrac34 \\times 200 = 150$",
     "r": "Find three quarters of the total.",
     "rules": [
      [
       "Quartiles from a cumulative frequency graph",
       "read across at $\\dfrac{n}{4}$, $\\dfrac{n}{2}$ and $\\dfrac{3n}{4}$, then down",
       "$n = 200$"
      ]
     ],
     "y": "The vertical axis counts the values in order, so these heights mark a quarter, a half and three quarters of them."
    },
    {
     "k": "A quarter of the people, $50$, are above it, and $150 + 50 = 200$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A bakery",
   "stem": "A bakery writes down three things about each order: the number of loaves, the mass of the parcel, and how the customer pays.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "State the type of each variable: qualitative, discrete or continuous.",
     "sol": [
      {
       "p": "Ask first if it is a number that counts or measures. Then ask which of the two."
      },
      {
       "w": "number of loaves: discrete",
       "r": "It is counted.",
       "m": "A1",
       "rules": [
        [
         "Discrete or continuous",
         "separate values only: discrete; every value in an interval: continuous",
         "counted: discrete; measured: continuous"
        ]
       ],
       "y": "Ask whether a value halfway between two inputs would make sense."
      },
      {
       "w": "mass: continuous",
       "r": "It is measured.",
       "m": "A1"
      },
      {
       "w": "way of paying: qualitative",
       "r": "\"Cash\" or \"card\" is a category.",
       "m": "A1",
       "rules": [
        [
         "Types of data",
         "qualitative: categories or labels; quantitative: counts or measurements",
         "categories"
        ]
       ],
       "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
      },
      {
       "k": "You can find a mean number of loaves and a mean mass, but not a mean way of paying."
      }
     ],
     "ans": "Discrete; continuous; qualitative"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The numbers of loaves in $12$ orders are $1, 2, 1, 3, 1, 2, 2, 1, 4, 1, 2, 3$. Draw a column graph.",
     "sol": [
      {
       "p": "Count how often each number appears before you draw."
      },
      {
       "w": "frequencies $5, 4, 2, 1$ for $1, 2, 3, 4$ loaves",
       "r": "Their total is $12$.",
       "m": "M1",
       "rules": [
        [
         "Frequency table",
         "each value, or interval, with the number of times it appears",
         "each value and its count"
        ]
       ],
       "y": "It shortens a long list, and the frequencies add to the number of values."
      },
      {
       "w": "[[bars 5 4 2 1 | 1 2 3 4 | xl Loaves | yl Orders]]",
       "r": "Gaps between the columns show discrete data.",
       "m": "A1"
      },
      {
       "k": "The tallest column is at $1$, the most common number in the list."
      }
     ],
     "ans": "Columns of height $5, 4, 2, 1$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-f2",
   "type": "frq",
   "level": "Advanced",
   "title": "Changing the group",
   "stem": "A class of $25$ students has a mean mass of $54$ kg and a median mass of $52$ kg.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "What do the two values suggest about the shape?",
     "sol": [
      {
       "p": "Compare the mean with the median."
      },
      {
       "w": "Slightly skewed right, because the mean is greater than the median",
       "r": "Use the order of the two.",
       "m": "R1",
       "rules": [
        [
         "Mean and shape",
         "the mean is pulled toward the long tail; in a symmetric distribution mean and median are about equal",
         ""
        ]
       ],
       "y": "Far values add a lot to the total but count as only one value for the median."
      },
      {
       "k": "A few heavier students would raise the mean but not the median."
      }
     ],
     "ans": "Slightly skewed right"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Five new students join, and the mean becomes $55$ kg. Find the mean mass of the five new students.",
     "sol": [
      {
       "p": "Work with totals: the new total minus the old total belongs to the five."
      },
      {
       "w": "$25 \\times 54 = 1350$ and $30 \\times 55 = 1650$",
       "r": "Find both totals.",
       "m": "M1",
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
       "w": "$1650 - 1350 = 300$",
       "r": "Subtract.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{300}{5} = 60$",
       "r": "Share among the five.",
       "m": "A1"
      },
      {
       "k": "Five people who are $6$ kg above $54$ add $30$ kg, which raises the mean of $30$ people by $1$ kg."
      }
     ],
     "ans": "$60$ kg"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The masses of the five new students are $44$, $48$, $52$, $70$ and $86$ kg. Can the median of the whole group still be $52$ kg? Explain.",
     "sol": [
      {
       "p": "Count how many new students are on each side of $52$."
      },
      {
       "w": "Two are below $52$, two above, and one is exactly $52$",
       "r": "Compare each value with $52$.",
       "m": "M1"
      },
      {
       "w": "Yes, equal numbers were added on both sides, so the middle can stay at $52$",
       "r": "Say what this does to the middle.",
       "m": "R1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         ""
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "The five masses add to $300$ kg, which agrees with (b)."
      }
     ],
     "ans": "Yes, because two values were added below, two above and one at $52$"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Delivery fees",
   "stem": "An online shop charges these fees, in baht, for nine orders: $40, \\; 35, \\; 40, \\; 45, \\; 40, \\; 30, \\; 35, \\; 40, \\; 235$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the mean and the median.",
     "sol": [
      {
       "p": "Add all the fees for the mean. Order them for the median."
      },
      {
       "w": "mean $= \\dfrac{540}{9} = 60$ baht",
       "r": "The sum is $540$.",
       "m": "A1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "sum $540$, $9$ values"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "$30, 35, 35, 40, 40, 40, 40, 45, 235$: median $40$ baht",
       "r": "The fifth value.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "four values on each side"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "Eight of the nine fees are below the mean, which shows the pull of $235$."
      }
     ],
     "ans": "Mean $60$ baht, median $40$ baht"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The $235$ baht was for sending an order to another country. It is removed. Find the new mean and median.",
     "sol": [
      {
       "p": "Take $235$ away from the total and count the values again."
      },
      {
       "w": "mean $= \\dfrac{305}{8} = 38.125 \\approx 38.1$ baht",
       "r": "$540 - 235 = 305$, for $8$ orders.",
       "m": "A1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "sum $305$, $8$ values"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "median $= 40$ baht",
       "r": "The fourth and fifth values are both $40$.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "halfway between two equal values"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "Without the outlier the mean is close to the median."
      }
     ],
     "ans": "Mean $38.1$ baht, median $40$ baht"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Which measure is better for a typical fee when all nine orders are used? Why?",
     "sol": [
      {
       "p": "Look at which number moved in (b)."
      },
      {
       "w": "The median, because the outlier does not change it",
       "r": "The mean moved from $60$ to $38.1$.",
       "m": "R1",
       "rules": [
        [
         "Resistant measure",
         "the median and the IQR hardly change with an extreme value; the mean, SD and range do",
         "the median stayed at $40$"
        ]
       ],
       "y": "Only the order of the middle values counts for the median and the IQR, not how far away the ends are."
      },
      {
       "k": "No fee in the list is close to $60$, but four fees are exactly $40$."
      }
     ],
     "ans": "The median, because it is not affected by the outlier"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Two runners",
   "stem": "Two runners train for a race. Their times for the same distance on six days, in minutes, are shown.\n\n| Dao ¦ $20$ ¦ $22$ ¦ $25$ ¦ $25$ ¦ $28$ ¦ $30$\n| Ken ¦ $24$ ¦ $25$ ¦ $25$ ¦ $25$ ¦ $25$ ¦ $26$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the mean for each runner.",
     "sol": [
      {
       "p": "Add each row and divide by $6$."
      },
      {
       "w": "Dao: $\\dfrac{150}{6} = 25$ minutes",
       "r": "The sum is $150$.",
       "m": "A1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "$6$ values each"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "Ken: $\\dfrac{150}{6} = 25$ minutes",
       "r": "The sum is also $150$.",
       "m": "A1"
      },
      {
       "k": "Both lists are balanced around $25$."
      }
     ],
     "ans": "$25$ minutes for both"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Use a calculator to find the standard deviation $\\sigma$ for each runner. What do the two values tell you?",
     "sol": [
      {
       "p": "Read $\\sigma_x$ for each list, then say what the difference means for the runners."
      },
      {
       "w": "Dao: $\\sigma = 3.37$ minutes",
       "r": "Round to $3$ significant figures.",
       "m": "A1",
       "rules": [
        [
         "Statistics from the calculator",
         "Statistics menu: list, CALC, 1VAR gives $\\bar{x}$, $s_x$, Q1, Med, Q3",
         "read $\\sigma_x$"
        ]
       ],
       "y": "It uses every value in the list, so there is no long working to go wrong."
      },
      {
       "w": "Ken: $\\sigma = 0.577$ minutes",
       "r": "The values are very close together.",
       "m": "A1"
      },
      {
       "w": "Ken's times are more consistent, although the mean times are equal",
       "r": "A smaller $\\sigma$ means times closer to $25$.",
       "m": "R1",
       "rules": [
        [
         "Standard deviation",
         "$\\sigma = \\sqrt{\\dfrac{\\sum (x - \\bar{x})^2}{n}}$",
         "typical distance from $25$ minutes"
        ]
       ],
       "y": "Square the distances from the mean, average them, and take the root to return to the units of the data."
      },
      {
       "k": "The ranges are $10$ minutes for Dao and $2$ minutes for Ken, which agree."
      }
     ],
     "ans": "Dao $3.37$, Ken $0.577$: Ken is more consistent"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Waiting at a clinic",
   "stem": "$12$ patients wait at a clinic. Their times, in minutes and in order, are\n\n$8, \\; 11, \\; 12, \\; 14, \\; 15, \\; 17, \\; 18, \\; 20, \\; 21, \\; 23, \\; 26, \\; 41$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the five-number summary.",
     "sol": [
      {
       "p": "Twelve values split into two halves of six. All three cuts fall between two values."
      },
      {
       "w": "Smallest $8$, largest $41$, median $\\dfrac{17 + 18}{2} = 17.5$",
       "r": "Use the 6th and 7th values.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         ""
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "w": "$Q_1 = \\dfrac{12 + 14}{2} = 13$",
       "r": "Let $Q_1$ be the lower quartile, the middle of the lower six values.",
       "m": "A1"
      },
      {
       "w": "$Q_3 = \\dfrac{21 + 23}{2} = 22$",
       "r": "Let $Q_3$ be the upper quartile, the middle of the upper six values.",
       "m": "A1",
       "rules": [
        [
         "Five-number summary",
         "smallest, lower quartile, median, upper quartile, largest",
         ""
        ]
       ],
       "y": "The three cuts split the ordered data into four parts with about a quarter in each."
      },
      {
       "k": "Each of the four parts has three patients."
      }
     ],
     "ans": "$8, \\; 13, \\; 17.5, \\; 22, \\; 41$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Test for outliers.",
     "sol": [
      {
       "p": "Find both limits, then look at the smallest and the largest value."
      },
      {
       "w": "$1.5 \\times (22 - 13) = 13.5$",
       "r": "Multiply the IQR by $1.5$.",
       "m": "M1",
       "rules": [
        [
         "1.5 times IQR rule",
         "outlier if below $Q_1 - 1.5\\,\\text{IQR}$ or above $Q_3 + 1.5\\,\\text{IQR}$",
         "$Q_1 = 13$, $Q_3 = 22$"
        ]
       ],
       "y": "It measures how far a value is from the middle half, in units of that half's width."
      },
      {
       "w": "$13 - 13.5 = -0.5$ and $22 + 13.5 = 35.5$",
       "r": "Find the limits.",
       "m": "A1"
      },
      {
       "w": "$41 > 35.5$, so $41$ is an outlier, and there is none on the low side",
       "r": "Compare.",
       "m": "A1"
      },
      {
       "k": "The value before it, $26$, is inside the limits."
      }
     ],
     "ans": "$41$ is the only outlier"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Draw a boxplot.",
     "sol": [
      {
       "p": "Stop the right whisker at the last value inside the limits."
      },
      {
       "w": "Whiskers to $8$ and $26$, dot at $41$",
       "r": "Do not draw the whisker to $35.5$.",
       "m": "M1"
      },
      {
       "w": "[[boxplot 0 44 4 | 8 13 17.5 22 26 | Patients | out 41 | xl Waiting time (min)]]",
       "r": "Draw the box from $13$ to $22$ with a line at $17.5$.",
       "m": "A1",
       "rules": [
        [
         "Boxplot",
         "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
         ""
        ]
       ],
       "y": "It draws the five-number summary, so each part holds about a quarter of the data."
      },
      {
       "k": "The box is $9$ minutes wide, and the dot stands $15$ minutes to the right of the whisker."
      }
     ],
     "ans": "Box $13$ to $22$, line at $17.5$, whiskers to $8$ and $26$, dot at $41$"
    }
   ],
   "marks": 8,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Queues at two shops",
   "stem": "The box plots show the time that customers wait in two shops.\n\n[[boxplot 0 20 2 | 2 5 9 12 18 | Shop A | 4 6 7 9 13 | Shop B | xl Time (min)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the interquartile range for each shop.",
     "sol": [
      {
       "p": "Read the two ends of each box."
      },
      {
       "w": "Shop A: $12 - 5 = 7$ minutes",
       "r": "$Q_1 = 5$ and $Q_3 = 12$.",
       "m": "A1",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "width of the box"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "w": "Shop B: $9 - 6 = 3$ minutes",
       "r": "$Q_1 = 6$ and $Q_3 = 9$.",
       "m": "A1"
      },
      {
       "k": "The box for A looks more than twice as wide as the box for B."
      }
     ],
     "ans": "$7$ minutes and $3$ minutes"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "About what percent of the customers in Shop A wait more than $12$ minutes?",
     "sol": [
      {
       "p": "$12$ is the upper quartile of Shop A."
      },
      {
       "w": "About $25\\%$",
       "r": "A quarter of the data is above $Q_3$.",
       "m": "A1",
       "rules": [
        [
         "Boxplot",
         "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
         "each part holds about a quarter"
        ]
       ],
       "y": "It draws the five-number summary, so each part holds about a quarter of the data."
      },
      {
       "k": "The other three parts, up to $12$ minutes, hold about $75\\%$."
      }
     ],
     "ans": "About $25\\%$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Compare the two shops. Use one measure of center and one of spread.",
     "sol": [
      {
       "p": "Write one sentence about the medians and one about the spread, in context."
      },
      {
       "w": "Shop B usually has shorter waits: median $7$ minutes against $9$",
       "r": "Compare the centers.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "line inside the box"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "w": "The waits in Shop B vary less: IQR $3$ against $7$ minutes",
       "r": "Compare the spread.",
       "m": "A1"
      },
      {
       "k": "The longest wait is also shorter in Shop B, $13$ minutes against $18$."
      }
     ],
     "ans": "Shop B has a smaller median and a smaller IQR: shorter and more similar waits"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A correction to the data",
   "stem": "The heights of the plants in an experiment have mean $32$ cm, median $30$ cm, range $24$ cm and standard deviation $6$ cm. The ruler was placed wrongly, so $2$ cm must be added to every height.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the corrected mean and median.",
     "sol": [
      {
       "p": "Every plant is $2$ cm taller than written, so the center moves by $2$ cm."
      },
      {
       "w": "mean $34$ cm",
       "r": "$32 + 2$",
       "m": "A1",
       "rules": [
        [
         "Adding a constant",
         "center and position measures change by $c$; range, IQR and SD do not change",
         "add $2$ to each measure of center"
        ]
       ],
       "y": "Every value slides the same distance, so the gaps between values stay the same."
      },
      {
       "w": "median $32$ cm",
       "r": "$30 + 2$",
       "m": "A1"
      },
      {
       "k": "The mean is still $2$ cm greater than the median."
      }
     ],
     "ans": "Mean $34$ cm, median $32$ cm"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the corrected range and standard deviation.",
     "sol": [
      {
       "p": "Ask if the gaps between the heights change."
      },
      {
       "w": "range $24$ cm and standard deviation $6$ cm",
       "r": "They stay the same.",
       "m": "A1",
       "rules": [
        [
         "Adding a constant",
         "center and position measures change by $c$; range, IQR and SD do not change",
         "no effect on the spread"
        ]
       ],
       "y": "Every value slides the same distance, so the gaps between values stay the same."
      },
      {
       "k": "The tallest and the shortest plant both gain $2$ cm, so their difference is still $24$ cm."
      }
     ],
     "ans": "Range $24$ cm, standard deviation $6$ cm"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The corrected heights are changed to millimeters. Find the new mean and standard deviation.",
     "sol": [
      {
       "p": "One centimeter is $10$ mm, so every value is multiplied by $10$."
      },
      {
       "w": "mean $34 \\times 10 = 340$ mm",
       "r": "Multiply the center.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a constant",
         "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
         "the constant is $10$"
        ]
       ],
       "y": "Every value and every gap between values is stretched by the same factor."
      },
      {
       "w": "standard deviation $6 \\times 10 = 60$ mm",
       "r": "Multiply the spread as well.",
       "m": "A1"
      },
      {
       "k": "These are the same lengths in a smaller unit, so the numbers must be larger."
      }
     ],
     "ans": "Mean $340$ mm, standard deviation $60$ mm"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Length of films",
   "stem": "The histogram shows the length of $50$ films. Each interval includes its left endpoint.\n\n[[bars hist 3 11 18 12 4 2 | 80 90 100 110 120 130 140 | xl Length (min) | yl Films | vals]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What percent of the films are at least $2$ hours long?",
     "sol": [
      {
       "p": "Change $2$ hours into minutes, then add the bars from there on."
      },
      {
       "w": "$2$ hours is $120$ minutes, and $4 + 2 = 6$ films",
       "r": "Add the last two bars.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{6}{50} = 12\\%$",
       "r": "Divide by the number of films.",
       "m": "A1",
       "rules": [
        [
         "Relative frequency",
         "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
         ""
        ]
       ],
       "y": "Counting per $100$ puts groups of different sizes on equal terms."
      },
      {
       "k": "$44$ films are shorter, and $\\dfrac{44}{50} = 88\\%$."
      }
     ],
     "ans": "$12\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the interval that contains the median.",
     "sol": [
      {
       "p": "With $50$ films, the median is between the 25th and 26th values."
      },
      {
       "w": "The first two bars hold $14$ films, and the first three hold $32$",
       "r": "Count from the left.",
       "m": "M1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         ""
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "w": "$100$ to $<110$ minutes",
       "r": "Both the 25th and the 26th film are in this bar.",
       "m": "A1"
      },
      {
       "k": "$18$ films lie above this interval and $14$ below it, fewer than $25$ on each side."
      }
     ],
     "ans": "$100$ to $<110$ minutes"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Another cinema shows $20$ films, and $30\\%$ of them are at least $2$ hours long. Which graph would you draw to compare the two cinemas, and why?",
     "sol": [
      {
       "p": "Think about the different numbers of films."
      },
      {
       "w": "Relative frequency histograms with the same intervals",
       "r": "Name the graph.",
       "m": "A1",
       "rules": [
        [
         "Relative frequency histogram",
         "$\\text{relative frequency} = \\dfrac{\\text{count in the interval}}{\\text{number of values}}$",
         ""
        ]
       ],
       "y": "Percents make groups of different sizes comparable."
      },
      {
       "w": "The groups have different sizes, $50$ and $20$",
       "r": "Give the reason.",
       "m": "R1"
      },
      {
       "k": "Both cinemas have $6$ such films, but the shares are $12\\%$ and $30\\%$."
      }
     ],
     "ans": "Relative frequency histograms, because the groups have different sizes"
    }
   ],
   "marks": 6,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Eggs in a nest",
   "stem": "The table shows the number of eggs in $24$ nests.\n\n| Eggs ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| Nests ¦ $2$ ¦ $6$ ¦ $9$ ¦ $5$ ¦ $2$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the mean number of eggs. Round to $3$ significant figures.",
     "sol": [
      {
       "p": "Find the total number of eggs, then divide by the number of nests."
      },
      {
       "w": "$1(2) + 2(6) + 3(9) + 4(5) + 5(2) = 71$",
       "r": "Multiply down and add.",
       "m": "M1",
       "rules": [
        [
         "Mean from a frequency table",
         "$\\bar{x} = \\dfrac{\\sum fx}{\\sum f}$",
         "$\\sum fx = 71$, $\\sum f = 24$"
        ]
       ],
       "y": "A value $x$ that appears $f$ times adds $f \\times x$ to the total, and the frequencies count all the values."
      },
      {
       "w": "$\\dfrac{71}{24} = 2.96$",
       "r": "Divide the total by the number of values.",
       "m": "A1"
      },
      {
       "k": "The table is almost symmetric around $3$, so a mean near $3$ makes sense."
      }
     ],
     "ans": "$2.96$ eggs"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the median and the mode.",
     "sol": [
      {
       "p": "The median is between the $12$th and $13$th nests."
      },
      {
       "w": "$2 + 6 = 8$ and $8 + 9 = 17$, so the median is $3$",
       "r": "The $9$th to $17$th nests have $3$ eggs.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "$12$th and $13$th of $24$ values"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "w": "mode $= 3$",
       "r": "The largest frequency is $9$.",
       "m": "A1",
       "rules": [
        [
         "Mode",
         "the value that appears most often",
         "value with frequency $9$"
        ]
       ],
       "y": "It names the most common result, and there can be none or several."
      },
      {
       "k": "The mean, the median and the mode are all close to $3$."
      }
     ],
     "ans": "Median $3$, mode $3$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "What percent of the nests have fewer than $3$ eggs?",
     "sol": [
      {
       "p": "Count the nests with $1$ or $2$ eggs."
      },
      {
       "w": "$\\dfrac{2 + 6}{24} = 33.3\\%$",
       "r": "Divide by all the nests.",
       "m": "A1",
       "rules": [
        [
         "Relative frequency",
         "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
         "part $8$, total $24$"
        ]
       ],
       "y": "Counting per $100$ puts groups of different sizes on equal terms."
      },
      {
       "k": "$8$ is a third of $24$."
      }
     ],
     "ans": "$33.3\\%$"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Speeds on a road",
   "stem": "The speeds of $50$ cars are measured.\n\n| Speed (km/h) ¦ $40 \\leq v < 50$ ¦ $50 \\leq v < 60$ ¦ $60 \\leq v < 70$ ¦ $70 \\leq v < 80$ ¦ $80 \\leq v < 90$\n| Cars ¦ $4$ ¦ $10$ ¦ $16$ ¦ $14$ ¦ $6$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Estimate the mean speed.",
     "sol": [
      {
       "p": "Use the middle of each interval with its frequency."
      },
      {
       "w": "$45, 55, 65, 75, 85$",
       "r": "Mid-interval values.",
       "m": "A1",
       "rules": [
        [
         "Mid-interval value",
         "$\\dfrac{\\text{lower end} + \\text{upper end}}{2}$",
         "$\\dfrac{40 + 50}{2} = 45$"
        ]
       ],
       "y": "The values in a group are not known, and the middle is the fairest number to stand for all of them."
      },
      {
       "w": "$45(4) + 55(10) + 65(16)$ $+ \\; 75(14) + 85(6) = 3330$",
       "r": "Multiply by the frequencies and add.",
       "m": "M1",
       "rules": [
        [
         "Mean from a frequency table",
         "$\\bar{x} = \\dfrac{\\sum fx}{\\sum f}$",
         "$\\sum fx = 3330$, $\\sum f = 50$"
        ]
       ],
       "y": "A value $x$ that appears $f$ times adds $f \\times x$ to the total, and the frequencies count all the values."
      },
      {
       "w": "$\\dfrac{3330}{50} = 66.6$ km/h",
       "r": "Divide by the number of cars.",
       "m": "A1"
      },
      {
       "k": "$66.6$ is in the interval with the most cars."
      }
     ],
     "ans": "$66.6$ km/h"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Use a calculator to estimate the standard deviation $\\sigma$.",
     "sol": [
      {
       "p": "Keep the same two lists and read $\\sigma_x$."
      },
      {
       "w": "$\\sigma = 11.2$ km/h",
       "r": "Set the frequency to List 2.",
       "m": "A1",
       "rules": [
        [
         "Statistics from the calculator",
         "Statistics menu: list, CALC, 1VAR gives $\\bar{x}$, $s_x$, Q1, Med, Q3",
         "mid-interval values with frequencies"
        ]
       ],
       "y": "It uses every value in the list, so there is no long working to go wrong."
      },
      {
       "k": "Most speeds are within about $11$ km/h of the mean, from $55$ to $78$."
      }
     ],
     "ans": "$11.2$ km/h"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Why are these answers estimates?",
     "sol": [
      {
       "p": "Think about what the table does not tell you."
      },
      {
       "w": "The exact speeds are not known, only the intervals",
       "r": "The middle values are used in their place.",
       "m": "R1",
       "rules": [
        [
         "Mid-interval value",
         "$\\dfrac{\\text{lower end} + \\text{upper end}}{2}$",
         "stands for all the values in the interval"
        ]
       ],
       "y": "The values in a group are not known, and the middle is the fairest number to stand for all of them."
      },
      {
       "k": "The four cars in the first interval could have any speeds from $40$ to $50$."
      }
     ],
     "ans": "Because the exact speeds are not known"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Time to finish a puzzle",
   "stem": "The graph shows the times of $60$ people who finished a puzzle.\n\n[[plot 0 53 0 66 | seg 0,0 10,6 nn | seg 10,6 20,24 nn | seg 20,24 30,48 nn | seg 30,48 40,57 nn | seg 40,57 50,60 nn | dots 0,0 10,6 20,24 30,48 40,57 50,60 | step 5 6 | xl Time (min) | yl People]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many people needed more than $30$ minutes?",
     "sol": [
      {
       "p": "Read the number up to $30$ minutes, then subtract from the total."
      },
      {
       "w": "$48$ people needed $30$ minutes or less",
       "r": "Go up from $30$, then across.",
       "m": "M1",
       "rules": [
        [
         "Cumulative frequency",
         "the running total of the frequencies, plotted at the upper end of each interval",
         "number of people up to a time"
        ]
       ],
       "y": "At the upper end you are sure that every value in the interval has been counted."
      },
      {
       "w": "$60 - 48 = 12$",
       "r": "Subtract from the total.",
       "m": "A1"
      },
      {
       "k": "The two last pieces add $9$ and $3$ people, and $9 + 3 = 12$."
      }
     ],
     "ans": "$12$ people"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Estimate the median, the quartiles $Q_1$ and $Q_3$, and the interquartile range.",
     "sol": [
      {
       "p": "Read across at a quarter, a half and three quarters of the $60$ people."
      },
      {
       "f": "[[plot 0 53 0 66 | seg 0,0 10,6 nn | seg 10,6 20,24 nn | seg 20,24 30,48 nn | seg 30,48 40,57 nn | seg 40,57 50,60 nn | arr 0,15 15,15 | arr 15,15 15,0 | arr 0,30 22.5,30 | arr 22.5,30 22.5,0 | arr 0,45 28.75,45 | arr 28.75,45 28.75,0 | step 5 6 | xl Time (min) | yl People]]",
       "c": ""
      },
      {
       "w": "median $\\approx 22.5$ minutes",
       "r": "At $30$ people.",
       "m": "A1",
       "rules": [
        [
         "Quartiles from a cumulative frequency graph",
         "read across at $\\dfrac{n}{4}$, $\\dfrac{n}{2}$ and $\\dfrac{3n}{4}$, then down",
         "$n = 60$"
        ]
       ],
       "y": "The vertical axis counts the values in order, so these heights mark a quarter, a half and three quarters of them."
      },
      {
       "w": "$Q_1 \\approx 15$ and $Q_3 \\approx 29$ minutes",
       "r": "At $15$ and $45$ people.",
       "m": "M1"
      },
      {
       "w": "IQR $\\approx 14$ minutes",
       "r": "Subtract the quartiles.",
       "m": "A1",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "$Q_1 = 15$, $Q_3 = 29$"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "k": "The graph is steepest between $20$ and $30$ minutes, and the median is there."
      }
     ],
     "ans": "Median about $22.5$ minutes, $Q_1$ about $15$, $Q_3$ about $29$, IQR about $14$ minutes"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "Ice cream sales",
   "stem": "A small stall writes down how many ice creams it sells on eight days:\n$$24, \\; 30, \\; 27, \\; 30, \\; 25, \\; 29, \\; 33, \\; 90$$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the mean and the median.",
     "sol": [
      {
       "p": "Add for the mean, and put the values in order for the median."
      },
      {
       "w": "mean $= \\dfrac{288}{8} = 36$",
       "r": "Add the values and divide.",
       "m": "A1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "sum $288$, $8$ values"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "$24, 25, 27, 29, 30, 30, 33, 90$: median $\\dfrac{29 + 30}{2} = 29.5$",
       "r": "Two values in the middle.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "fourth and fifth values"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "Seven of the eight values are below the mean, because of the $90$."
      }
     ],
     "ans": "Mean $36$, median $29.5$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "On the day with $90$ sales there was a festival. Which measure describes a normal day better?",
     "sol": [
      {
       "p": "Compare both numbers with the seven other days."
      },
      {
       "w": "The median, $29.5$",
       "r": "The outlier makes the mean too large.",
       "m": "R1",
       "rules": [
        [
         "Resistant measure",
         "the median and the IQR hardly change with an extreme value; the mean, SD and range do",
         "the outlier is $90$"
        ]
       ],
       "y": "Only the order of the middle values counts for the median and the IQR, not how far away the ends are."
      },
      {
       "k": "The seven normal days are from $24$ to $33$, and $36$ is outside that range."
      }
     ],
     "ans": "The median"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The festival day is removed. Find the new mean, and the standard deviation $\\sigma$ of the seven other days, to $3$ significant figures.",
     "sol": [
      {
       "p": "The total goes down by $90$ and there are $7$ days left."
      },
      {
       "w": "mean $= \\dfrac{198}{7} = 28.3$",
       "r": "$288 - 90 = 198$.",
       "m": "A1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "sum $198$, $7$ values"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "$\\sigma = 2.91$",
       "r": "Enter the seven values and read $\\sigma_x$.",
       "m": "A1",
       "rules": [
        [
         "Statistics from the calculator",
         "Statistics menu: list, CALC, 1VAR gives $\\bar{x}$, $s_x$, Q1, Med, Q3",
         "read $\\sigma_x$"
        ]
       ],
       "y": "It uses every value in the list, so there is no long working to go wrong."
      },
      {
       "k": "With the festival day $\\sigma$ is about $20.6$, so one value made the spread seven times as large."
      }
     ],
     "ans": "Mean $28.3$, $\\sigma = 2.91$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "On a ninth day the mean of the seven normal days and this new day is $29$. How many ice creams were sold on the new day?",
     "sol": [
      {
       "p": "The new mean is for $8$ days. Find the new total."
      },
      {
       "w": "$8 \\times 29 = 232$",
       "r": "Total for the eight days.",
       "m": "M1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "total $= 29 \\times 8$"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "$232 - 198 = 34$",
       "r": "Take away the total of the seven days.",
       "m": "A1"
      },
      {
       "k": "$34$ is above the old mean, so it raises the mean, as it should."
      }
     ],
     "ans": "$34$"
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
   "id": "r8-a-s-f13",
   "type": "frq",
   "level": "Multistage",
   "title": "Temperatures in an office",
   "stem": "The temperature in an office is measured on $11$ days, in degrees Celsius. In order, the values are\n$$18, \\; 20, \\; 21, \\; 21, \\; 22, \\; 23, \\; 23, \\; 24, \\; 25, \\; 26, \\; 34$$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the median, the quartiles and the interquartile range.",
     "sol": [
      {
       "p": "There are $11$ values, so the $6$th is the median. Each half then has five values."
      },
      {
       "w": "median $= 23$",
       "r": "The sixth value.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "five values on each side"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "w": "$Q_1 = 21$ and $Q_3 = 25$",
       "r": "The middle of each half.",
       "m": "A1"
      },
      {
       "w": "IQR $= 25 - 21 = 4$",
       "r": "Subtract.",
       "m": "A1",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "$Q_1 = 21$, $Q_3 = 25$"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "k": "Two values are below the first $21$ and two are above $25$ in the list."
      }
     ],
     "ans": "Median $23$, $Q_1 = 21$, $Q_3 = 25$, IQR $4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Show that $34$ is an outlier.",
     "sol": [
      {
       "p": "Find the upper limit for values that are not outliers."
      },
      {
       "w": "$25 + 1.5(4) = 31$",
       "r": "Upper limit.",
       "m": "M1",
       "rules": [
        [
         "1.5 times IQR rule",
         "outlier if below $Q_1 - 1.5\\,\\text{IQR}$ or above $Q_3 + 1.5\\,\\text{IQR}$",
         "$Q_3 = 25$, IQR $= 4$"
        ]
       ],
       "y": "It measures how far a value is from the middle half, in units of that half's width."
      },
      {
       "w": "$34 > 31$, so $34$ is an outlier",
       "r": "Compare.",
       "m": "A1"
      },
      {
       "k": "The lower limit is $21 - 6 = 15$, so no value is an outlier on the left."
      }
     ],
     "ans": "$34 > 31$, so it is an outlier"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Draw a box plot.",
     "sol": [
      {
       "p": "The right whisker ends at the largest value that is not an outlier."
      },
      {
       "w": "The whiskers end at $18$ and $26$",
       "r": "$26$ is the largest value below the limit $31$.",
       "m": "M1",
       "rules": [
        [
         "Boxplot",
         "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
         "box $21$ to $25$, line at $23$"
        ]
       ],
       "y": "It draws the five-number summary, so each part holds about a quarter of the data."
      },
      {
       "w": "[[boxplot 16 36 2 | 18 21 23 25 26 | Office | out 34 | xl Temperature (degrees C)]]",
       "r": "Show $34$ as a separate point.",
       "m": "A1"
      },
      {
       "k": "Every one of the $11$ values lies on the plot between $18$ and $26$, or at the point $34$."
      }
     ],
     "ans": "Box $21$ to $25$ with a line at $23$, whiskers to $18$ and $26$, point at $34$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "The temperatures are changed to Fahrenheit with $F = 1.8C + 32$. Find the median and the interquartile range in Fahrenheit. Is $34^\\circ$C still an outlier?",
     "sol": [
      {
       "p": "The median uses the whole formula. The IQR is a gap, so only the $1.8$ matters."
      },
      {
       "w": "median $= 1.8(23) + 32 = 73.4$",
       "r": "Change the value.",
       "m": "A1",
       "rules": [
        [
         "Linear change of data",
         "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
         "multiply by $1.8$, then add $32$"
        ]
       ],
       "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
      },
      {
       "w": "IQR $= 1.8(4) = 7.2$",
       "r": "The $32$ does not change a gap.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a constant",
         "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
         "spread times $1.8$"
        ]
       ],
       "y": "Every value and every gap between values is stretched by the same factor."
      },
      {
       "w": "Yes: every value and the limit change in the same way",
       "r": "$34$ is still above the limit.",
       "m": "R1"
      },
      {
       "k": "$34^\\circ$C is $93.2^\\circ$F, and the limit is $77 + 1.5(7.2) = 87.8^\\circ$F."
      }
     ],
     "ans": "Median $73.4^\\circ$F, IQR $7.2^\\circ$F; yes, still an outlier"
    }
   ],
   "marks": 10,
   "pages": [
    5,
    6,
    7
   ],
   "calc": true
  },
  {
   "id": "r8-a-s-f14",
   "type": "frq",
   "level": "Multistage",
   "title": "Journeys to work",
   "stem": "The table shows the journey times of $80$ workers.\n\n| Time (min) ¦ $0 \\leq t < 15$ ¦ $15 \\leq t < 30$ ¦ $30 \\leq t < 45$ ¦ $45 \\leq t < 60$ ¦ $60 \\leq t < 75$\n| Workers ¦ $16$ ¦ $28$ ¦ $20$ ¦ $12$ ¦ $4$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Draw a histogram and name the shape.",
     "sol": [
      {
       "p": "The intervals have equal widths, so each bar height is the frequency."
      },
      {
       "w": "[[bars hist 16 28 20 12 4 | 0 15 30 45 60 75 | xl Time (min) | yl Workers | vals]]",
       "r": "Bars touch, because time is continuous.",
       "m": "A1",
       "rules": [
        [
         "Histogram",
         "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
         "equal intervals of $15$ minutes"
        ]
       ],
       "y": "Grouping shows the shape of large data sets at the cost of the single values."
      },
      {
       "w": "Skewed right",
       "r": "The tail is on the side of the long times.",
       "m": "A1",
       "rules": [
        [
         "Shape of a distribution",
         "symmetric, skewed left, skewed right or uniform; the skew is named for the long tail",
         "named for the long tail"
        ]
       ],
       "y": "The tail shows which side has the few unusual values."
      },
      {
       "k": "The frequencies rise quickly to $28$ and then fall slowly: $20, 12, 4$."
      }
     ],
     "ans": "Bars of height $16, 28, 20, 12, 4$; skewed right"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Estimate the mean journey time.",
     "sol": [
      {
       "p": "Use the middle of each interval."
      },
      {
       "w": "$7.5, 22.5, 37.5, 52.5, 67.5$",
       "r": "Mid-interval values.",
       "m": "A1",
       "rules": [
        [
         "Mid-interval value",
         "$\\dfrac{\\text{lower end} + \\text{upper end}}{2}$",
         "$\\dfrac{0 + 15}{2} = 7.5$"
        ]
       ],
       "y": "The values in a group are not known, and the middle is the fairest number to stand for all of them."
      },
      {
       "w": "$7.5(16) + 22.5(28) + 37.5(20) + 52.5(12) + 67.5(4) = 2400$",
       "r": "Multiply and add.",
       "m": "M1",
       "rules": [
        [
         "Mean from a frequency table",
         "$\\bar{x} = \\dfrac{\\sum fx}{\\sum f}$",
         "$\\sum fx = 2400$, $\\sum f = 80$"
        ]
       ],
       "y": "A value $x$ that appears $f$ times adds $f \\times x$ to the total, and the frequencies count all the values."
      },
      {
       "w": "$\\dfrac{2400}{80} = 30$ minutes",
       "r": "Divide the total by the number of values.",
       "m": "A1"
      },
      {
       "k": "$30$ minutes is near the middle of the taller bars."
      }
     ],
     "ans": "$30$ minutes"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Draw a cumulative frequency graph.",
     "sol": [
      {
       "p": "Find the running totals and plot them at the upper ends."
      },
      {
       "w": "$16, 44, 64, 76, 80$",
       "r": "Add each frequency to the total so far.",
       "m": "M1",
       "rules": [
        [
         "Cumulative frequency",
         "the running total of the frequencies, plotted at the upper end of each interval",
         "upper ends $15, 30, 45, 60, 75$"
        ]
       ],
       "y": "At the upper end you are sure that every value in the interval has been counted."
      },
      {
       "w": "$(0, 0)$, $(15, 16)$, $(30, 44)$, $(45, 64)$, $(60, 76)$, $(75, 80)$",
       "r": "Pair each total with its upper end.",
       "m": "A1"
      },
      {
       "w": "[[plot 0 80 0 88 | seg 0,0 15,16 nn | seg 15,16 30,44 nn | seg 30,44 45,64 nn | seg 45,64 60,76 nn | seg 60,76 75,80 nn | dots 0,0 15,16 30,44 45,64 60,76 75,80 | step 15 8 | xl Time (min) | yl Workers]]",
       "r": "Join the points.",
       "m": "A1"
      },
      {
       "k": "The last point is at $80$ workers, the total."
      }
     ],
     "ans": "Points $(15, 16)$, $(30, 44)$, $(45, 64)$, $(60, 76)$, $(75, 80)$, joined from $(0, 0)$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Estimate the median. Explain why it is less than the mean.",
     "sol": [
      {
       "p": "Read the graph at half of $80$ workers, and use the shape from (a)."
      },
      {
       "w": "median $\\approx 28$ minutes",
       "r": "Go across from $40$ workers and down.",
       "m": "A1",
       "rules": [
        [
         "Quartiles from a cumulative frequency graph",
         "read across at $\\dfrac{n}{4}$, $\\dfrac{n}{2}$ and $\\dfrac{3n}{4}$, then down",
         "$n = 80$: median at $40$"
        ]
       ],
       "y": "The vertical axis counts the values in order, so these heights mark a quarter, a half and three quarters of them."
      },
      {
       "w": "The long times in the right tail pull the mean up",
       "r": "The shape is skewed right.",
       "m": "R1",
       "rules": [
        [
         "Mean and shape",
         "the mean is pulled toward the long tail; in a symmetric distribution mean and median are about equal",
         "mean above the median"
        ]
       ],
       "y": "Far values add a lot to the total but count as only one value for the median."
      },
      {
       "k": "$44$ workers need less than $30$ minutes, just over half, so the median is just below $30$."
      }
     ],
     "ans": "About $28$ minutes; the tail of long journeys raises the mean"
    }
   ],
   "marks": 10,
   "pages": [
    8,
    10,
    11
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "r8-b-s-m1",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which variable is quantitative and discrete?",
   "opts": [
    {
     "t": "The app used to send a message",
     "fb": "This is a category, so it is qualitative.",
     "ok": false,
     "y": "Mixed up numbers and labels."
    },
    {
     "t": "The number of messages sent in a day",
     "fb": "It is counted: $0, 1, 2, \\ldots$",
     "ok": true
    },
    {
     "t": "The length of a message in seconds",
     "fb": "This is measured, so it is continuous.",
     "ok": false,
     "y": "Mixed up counted and measured."
    },
    {
     "t": "The mass of a phone",
     "fb": "This is measured, so it is continuous.",
     "ok": false,
     "y": "Mixed up counted and measured."
    }
   ],
   "sol": [
    {
     "p": "\"Quantitative\" needs an amount. \"Discrete\" needs separate values."
    },
    {
     "w": "A number of messages is counted",
     "r": "There is no value between $4$ and $5$ messages.",
     "rules": [
      [
       "Discrete or continuous",
       "separate values only: discrete; every value in an interval: continuous",
       "$0, 1, 2, 3, \\ldots$ only"
      ]
     ],
     "y": "Ask whether a value halfway between two inputs would make sense."
    },
    {
     "k": "A length or a mass can be a value such as $4.37$, but a number of messages cannot."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "The mean mass of $4$ boxes is $11$ kg. A fifth box with mass $16$ kg is added. How do you start to find the new mean?",
   "opts": [
    {
     "t": "Find $16 - 11$",
     "fb": "The difference is useful later, but it does not give a total.",
     "ok": false,
     "y": "Compared the values only."
    },
    {
     "t": "Find $\\dfrac{11 + 16}{2}$",
     "fb": "The four boxes together weigh more than one box.",
     "ok": false,
     "y": "Averaged the mean and the new value."
    },
    {
     "t": "Find the total mass of the four boxes, $4 \\times 11$",
     "fb": "The new mean needs the new total.",
     "ok": true
    },
    {
     "t": "Find $\\dfrac{11 + 16}{5}$",
     "fb": "$11$ is the mean of the four boxes, not their total.",
     "ok": false,
     "y": "Used the mean as the total."
    }
   ],
   "sol": [
    {
     "p": "The mean is total divided by number. Find each part again."
    },
    {
     "w": "$4 \\times 11 = 44$ kg",
     "r": "Total for four boxes.",
     "rules": [
      [
       "Mean",
       "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
       "total $= 11 \\times 4$"
      ]
     ],
     "y": "The mean is the share each value would get if the total were split equally."
    },
    {
     "w": "$\\dfrac{44 + 16}{5} = 12$ kg",
     "r": "Add the new box and divide by $5$."
    },
    {
     "k": "The new box is heavier than the old mean, so the mean goes up, from $11$ to $12$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A distribution is symmetric with no outliers. What do you know about its mean and median?",
   "opts": [
    {
     "t": "They are both $0$.",
     "fb": "The center can be any number.",
     "ok": false,
     "y": "Mixed it up with the sum of the distances from the mean."
    },
    {
     "t": "They are about equal.",
     "fb": "Both lie at the line of symmetry.",
     "ok": true
    },
    {
     "t": "The mean is clearly greater.",
     "fb": "This is typical for a right skew.",
     "ok": false,
     "y": "Used the rule for a tail on the right."
    },
    {
     "t": "The median is clearly greater.",
     "fb": "This is typical for a left skew.",
     "ok": false,
     "y": "Used the rule for a tail on the left."
    }
   ],
   "sol": [
    {
     "p": "Fold the graph at its center. Ask where the balance point and the middle value are."
    },
    {
     "w": "Each value on one side has a partner on the other",
     "r": "Both measures end up at the fold.",
     "rules": [
      [
       "Mean and shape",
       "the mean is pulled toward the long tail; in a symmetric distribution mean and median are about equal",
       ""
      ]
     ],
     "y": "Far values add a lot to the total but count as only one value for the median."
    },
    {
     "k": "For $2, 5, 6, 7, 10$ the mean is $6$ and the median is $6$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Two brands of lamp have the same mean life, $900$ hours. The standard deviations are $15$ hours for brand F and $80$ hours for brand G. A hotel wants to change all its lamps at the same time. Which brand is better?",
   "opts": [
    {
     "t": "Both are equal, because the means are equal",
     "fb": "The spread is very different.",
     "ok": false,
     "y": "Looked only at the mean."
    },
    {
     "t": "Brand G, because its standard deviation is larger",
     "fb": "A larger value means that some lamps stop much earlier.",
     "ok": false,
     "y": "Thought that larger is better."
    },
    {
     "t": "Brand F, because its lamps last nearly the same time",
     "fb": "A small standard deviation means the lives are close to $900$ hours.",
     "ok": true
    },
    {
     "t": "Brand G, because its lamps last longer",
     "fb": "The mean life is the same.",
     "ok": false,
     "y": "Mixed up center and spread."
    }
   ],
   "sol": [
    {
     "p": "The means are equal, so the spread decides."
    },
    {
     "w": "$15 < 80$",
     "r": "The lives of brand F are closer to $900$ hours.",
     "rules": [
      [
       "Standard deviation",
       "$\\sigma = \\sqrt{\\dfrac{\\sum (x - \\bar{x})^2}{n}}$",
       "a typical distance from $900$ hours"
      ]
     ],
     "y": "Square the distances from the mean, average them, and take the root to return to the units of the data."
    },
    {
     "k": "With brand G, many lamps would stop near $820$ hours, far from the planned time."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Find the lower quartile, $Q_1$, of $5, \\; 7, \\; 8, \\; 10, \\; 13, \\; 15, \\; 16, \\; 20$.",
   "opts": [
    {
     "t": "$7$",
     "fb": "The lower half has four values, so use two of them.",
     "ok": false,
     "y": "Took the second value."
    },
    {
     "t": "$8$",
     "fb": "Use both middle values of the lower half.",
     "ok": false,
     "y": "Took the third value."
    },
    {
     "t": "$7.5$",
     "fb": "The lower half is $5, 7, 8, 10$, and its median is halfway between $7$ and $8$.",
     "ok": true
    },
    {
     "t": "$11.5$",
     "fb": "This is the median of all eight values.",
     "ok": false,
     "y": "Gave the median."
    }
   ],
   "sol": [
    {
     "p": "Split the ordered list in two halves. Find the median of the lower half."
    },
    {
     "w": "lower half: $5, 7, 8, 10$",
     "r": "Four of the eight values.",
     "rules": [
      [
       "Median",
       "the middle value of the ordered data, or halfway between the two middle values",
       "halfway between the second and third values"
      ]
     ],
     "y": "Half the values lie on each side, so one extreme value barely moves it."
    },
    {
     "w": "$Q_1 = \\dfrac{7 + 8}{2} = 7.5$",
     "r": "Average the two middle values."
    },
    {
     "k": "Two of the eight values, a quarter, are below $7.5$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which boxplot shows the data $4, \\; 7, \\; 8, \\; 10, \\; 11, \\; 13, \\; 14, \\; 16, \\; 29$ correctly?\n\n[[boxplot 0 32 4 | 4 7.5 11 15 16 | P | out 29 | 4 7.5 11 15 29 | Q | 4 7.5 11 15 26.25 | R | out 29 | 4 8 11 14 16 | S | out 29]]",
   "opts": [
    {
     "t": "S",
     "fb": "The quartiles are $7.5$ and $15$.",
     "ok": false,
     "y": "Counted the median in both halves."
    },
    {
     "t": "Q",
     "fb": "$29$ is above the limit of $26.25$.",
     "ok": false,
     "y": "Did not test for outliers."
    },
    {
     "t": "R",
     "fb": "No value of $26.25$ exists in the data.",
     "ok": false,
     "y": "Drew the whisker to the limit and not to a data value."
    },
    {
     "t": "P",
     "fb": "The whisker stops at $16$, and $29$ is an outlier.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the quartiles, then the upper limit, and then the last value inside it."
    },
    {
     "w": "$Q_1 = \\dfrac{7 + 8}{2} = 7.5$, $Q_3 = \\dfrac{14 + 16}{2} = 15$",
     "r": "Leave out the median, $11$, and use the four values on each side.",
     "rules": [
      [
       "Five-number summary",
       "smallest, lower quartile, median, upper quartile, largest",
       ""
      ]
     ],
     "y": "The three cuts split the ordered data into four parts with about a quarter in each."
    },
    {
     "w": "$15 + 1.5(7.5) = 26.25$",
     "r": "Find the upper limit.",
     "rules": [
      [
       "1.5 times IQR rule",
       "outlier if below $Q_1 - 1.5\\,\\text{IQR}$ or above $Q_3 + 1.5\\,\\text{IQR}$",
       "$Q_3 = 15$, $\\text{IQR} = 7.5$"
      ]
     ],
     "y": "It measures how far a value is from the middle half, in units of that half's width."
    },
    {
     "w": "$29$ is an outlier, and the whisker goes to $16$",
     "r": "Take the largest value inside the limit."
    },
    {
     "k": "$16 < 26.25 < 29$, so exactly one value is outside."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A recipe book gives baking temperatures in Fahrenheit, with standard deviation $27^\\circ$F. To change to Celsius, use $C = \\dfrac59(F - 32)$. What is the standard deviation in Celsius?",
   "opts": [
    {
     "t": "$48.6^\\circ$C",
     "fb": "This goes from Celsius to Fahrenheit.",
     "ok": false,
     "y": "Multiplied by $\\dfrac95$ instead of $\\dfrac59$."
    },
    {
     "t": "$27^\\circ$C",
     "fb": "The size of a degree is different.",
     "ok": false,
     "y": "Assumed that a change of units leaves the spread alone."
    },
    {
     "t": "$-2.8^\\circ$C",
     "fb": "A spread is never negative.",
     "ok": false,
     "y": "Put the standard deviation into the formula for a temperature."
    },
    {
     "t": "$15^\\circ$C",
     "fb": "Multiply by $\\dfrac59$ only.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Subtracting $32$ slides every temperature. Only the factor in front changes the distances."
    },
    {
     "w": "$\\dfrac59 \\times 27 = 15$",
     "r": "Multiply the spread by the factor.",
     "rules": [
      [
       "Linear change of data",
       "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
       "$b = \\dfrac59$, $s_x = 27$"
      ]
     ],
     "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
    },
    {
     "k": "$350^\\circ$F and $377^\\circ$F are about $176.7^\\circ$C and $191.7^\\circ$C, which are $15$ apart."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-m8",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "The histogram shows the number of points in $40$ basketball games.\n\n[[bars hist 3 6 13 12 4 2 | 50 60 70 80 90 100 110 | xl Points | yl Games | vals]]\n\nWhich statement can be checked from the histogram?",
   "opts": [
    {
     "t": "In $18$ games there were at least $80$ points.",
     "fb": "$12 + 4 + 2 = 18$.",
     "ok": true
    },
    {
     "t": "The highest number of points was $110$.",
     "fb": "It was from $100$ to under $110$.",
     "ok": false,
     "y": "Read the end of the scale as a value."
    },
    {
     "t": "In exactly $3$ games there were $55$ points.",
     "fb": "The bar covers from $50$ to under $60$.",
     "ok": false,
     "y": "Used the middle of the bar as a value."
    },
    {
     "t": "The median number of points was exactly $75$.",
     "fb": "Only the interval of the median can be found.",
     "ok": false,
     "y": "Took the middle of a bar as the median."
    }
   ],
   "sol": [
    {
     "p": "Single values are lost in a histogram. A claim can be checked only if it uses the edges of the intervals."
    },
    {
     "w": "At least $80$: the last three bars",
     "r": "$80$ is an edge.",
     "rules": [
      [
       "Histogram",
       "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
       ""
      ]
     ],
     "y": "Grouping shows the shape of large data sets at the cost of the single values."
    },
    {
     "w": "$12 + 4 + 2 = 18$",
     "r": "Add the counts."
    },
    {
     "k": "The other games are $3 + 6 + 13 = 22$, and $22 + 18 = 40$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "In a frequency table, the frequencies are $4, \\; 9, \\; 11, \\; 6$ for the values $1, \\; 2, \\; 3, \\; 4$. How many values are in the data set?",
   "opts": [
    {
     "t": "$79$",
     "fb": "This is the total of all the values.",
     "ok": false,
     "y": "Found $\\sum fx$ in place of $\\sum f$."
    },
    {
     "t": "$4$",
     "fb": "This is the number of different values.",
     "ok": false,
     "y": "Counted the columns."
    },
    {
     "t": "$10$",
     "fb": "This is the sum of the different values.",
     "ok": false,
     "y": "Added the wrong row."
    },
    {
     "t": "$30$",
     "fb": "Add the frequencies.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The frequency tells how often each value appears."
    },
    {
     "w": "$4 + 9 + 11 + 6 = 30$",
     "r": "Add the counts.",
     "rules": [
      [
       "Frequency table",
       "each value, or interval, with the number of times it appears",
       "each value and its count"
      ]
     ],
     "y": "It shortens a long list, and the frequencies add to the number of values."
    },
    {
     "k": "Written out, the list would have four $1$s, nine $2$s, eleven $3$s and six $4$s."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-m10",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student estimates the mean of grouped data and uses the upper end of each interval in place of the middle. How does this change the answer?",
   "opts": [
    {
     "t": "It is the same.",
     "fb": "Every product in the total changes.",
     "ok": false,
     "y": "Thought that the choice has no effect."
    },
    {
     "t": "It is too small.",
     "fb": "That happens with the lower ends.",
     "ok": false,
     "y": "Reversed the effect."
    },
    {
     "t": "It is exact.",
     "fb": "The exact values are still not known.",
     "ok": false,
     "y": "Thought that the ends are real data."
    },
    {
     "t": "It is too large.",
     "fb": "Every value used is greater than the middle of its interval.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Compare the upper end of an interval with its middle."
    },
    {
     "w": "For $10 \\leq x < 20$ the student uses $20$ in place of $15$",
     "r": "$20$ is $5$ too large.",
     "rules": [
      [
       "Mid-interval value",
       "$\\dfrac{\\text{lower end} + \\text{upper end}}{2}$",
       "$\\dfrac{10 + 20}{2} = 15$"
      ]
     ],
     "y": "The values in a group are not known, and the middle is the fairest number to stand for all of them."
    },
    {
     "k": "If every interval has width $10$, the estimate is $5$ too large."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-m11",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The cumulative frequencies for five intervals are $6, \\; 19, \\; 40, \\; 52, \\; 60$. Which interval contains the median?",
   "opts": [
    {
     "t": "The fourth",
     "fb": "The first $40$ values come before it.",
     "ok": false,
     "y": "Counted from the top."
    },
    {
     "t": "The second",
     "fb": "Only $19$ values are in the first two intervals.",
     "ok": false,
     "y": "Used half of $40$."
    },
    {
     "t": "The fifth",
     "fb": "It holds only the last $8$ values.",
     "ok": false,
     "y": "Chose the total."
    },
    {
     "t": "The third",
     "fb": "The $30$th and $31$st values are after the first $19$ and among the first $40$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The last number is the total. Find where half of it is reached."
    },
    {
     "w": "total $60$, half $= 30$",
     "r": "The last cumulative frequency is the number of values.",
     "rules": [
      [
       "Cumulative frequency",
       "the running total of the frequencies, plotted at the upper end of each interval",
       "running total"
      ]
     ],
     "y": "At the upper end you are sure that every value in the interval has been counted."
    },
    {
     "w": "$19 < 30 \\leq 40$",
     "r": "The third interval."
    },
    {
     "k": "The third interval holds $40 - 19 = 21$ values, the $20$th to the $40$th."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Messages",
   "stem": "The column graph shows the number of messages that $20$ students sent in one hour.\n\n[[bars 3 6 5 4 2 | 0 1 2 3 4 | xl Messages | yl Students | vals]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the mode, and the number of students who sent fewer than $2$ messages.",
     "sol": [
      {
       "p": "The mode is the value with the tallest column. \"Fewer than $2$\" means $0$ or $1$."
      },
      {
       "w": "mode $= 1$ message",
       "r": "The column of height $6$.",
       "m": "A1",
       "rules": [
        [
         "Mode",
         "the value that appears most often",
         "value under the tallest column"
        ]
       ],
       "y": "It names the most common result, and there can be none or several."
      },
      {
       "w": "$3 + 6 = 9$ students",
       "r": "Add the first two columns.",
       "m": "A1"
      },
      {
       "k": "The other students are $5 + 4 + 2 = 11$, and $9 + 11 = 20$."
      }
     ],
     "ans": "Mode $1$; $9$ students"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What percent of the students sent exactly $3$ messages?",
     "sol": [
      {
       "p": "Divide the height of the column for $3$ by the total."
      },
      {
       "w": "$\\dfrac{4}{20} = 20\\%$",
       "r": "$4$ of the $20$ students.",
       "m": "A1",
       "rules": [
        [
         "Relative frequency",
         "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
         "part $4$, total $20$"
        ]
       ],
       "y": "Counting per $100$ puts groups of different sizes on equal terms."
      },
      {
       "k": "$20\\%$ is one fifth, and $20 \\div 5 = 4$."
      }
     ],
     "ans": "$20\\%$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The teacher also asks how many minutes each student was online. Is this variable discrete or continuous? Which graph shows it best?",
     "sol": [
      {
       "p": "Decide if the time is counted or measured."
      },
      {
       "w": "Continuous",
       "r": "Time is measured.",
       "m": "A1",
       "rules": [
        [
         "Discrete or continuous",
         "separate values only: discrete; every value in an interval: continuous",
         "measured, so continuous"
        ]
       ],
       "y": "Ask whether a value halfway between two inputs would make sense."
      },
      {
       "w": "A histogram, with touching bars",
       "r": "Group the times in intervals.",
       "m": "A1"
      },
      {
       "k": "Even if students write whole minutes, the real time can be any value."
      }
     ],
     "ans": "Continuous; a histogram"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Two unknown numbers",
   "stem": "Five numbers in order are $3, \\; a, \\; 9, \\; 12, \\; b$. Their range is $13$ and their mean is $9$.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write down the median.",
     "sol": [
      {
       "p": "The numbers are in order already."
      },
      {
       "w": "$9$",
       "r": "The third of five numbers.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "two numbers on each side"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "$3$ and $a$ are below it, and $12$ and $b$ are above it."
      }
     ],
     "ans": "$9$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find $b$.",
     "sol": [
      {
       "p": "The range uses the smallest and the largest number."
      },
      {
       "w": "$b - 3 = 13$, so $b = 16$",
       "r": "Add $3$ to both sides.",
       "m": "A1",
       "rules": [
        [
         "Range",
         "largest value $-$ smallest value",
         "largest $b$, smallest $3$"
        ]
       ],
       "y": "It is the whole width covered by the data."
      },
      {
       "k": "$16$ is greater than $12$, so the order is right."
      }
     ],
     "ans": "$b = 16$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find $a$.",
     "sol": [
      {
       "p": "Use the mean to get the total of all five numbers."
      },
      {
       "w": "$3 + a + 9 + 12 + 16 = 5 \\times 9 = 45$",
       "r": "The total in two ways.",
       "m": "M1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "total $= 9 \\times 5$"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "$a + 40 = 45$, so $a = 5$",
       "r": "Subtract $40$.",
       "m": "A1"
      },
      {
       "k": "$5$ is between $3$ and $9$, as the order needs."
      }
     ],
     "ans": "$a = 5$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Rain on ten days",
   "stem": "The rain on ten days, in millimeters, was\n\n$0, \\; 12, \\; 0, \\; 3, \\; 5, \\; 0, \\; 48, \\; 7, \\; 2, \\; 13$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the mean and the median.",
     "sol": [
      {
       "p": "Add all ten values for the mean. Put them in order for the median."
      },
      {
       "w": "$\\bar{x} = \\dfrac{90}{10} = 9$",
       "r": "Divide the total by $10$, days with $0$ included.",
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
       "w": "$0, 0, 0, 2, 3, 5, 7, 12, 13, 48$",
       "r": "Order the values.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{3 + 5}{2} = 4$",
       "r": "Take the middle of the 5th and 6th.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         ""
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "Seven of the ten days had less rain than the mean."
      }
     ],
     "ans": "Mean $9$ mm, median $4$ mm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A farmer wants to know how much water falls on the field in ten such days. Which measure helps, and how much water is it?",
     "sol": [
      {
       "p": "Ask which measure is linked with the total."
      },
      {
       "w": "The mean, because mean times number of days gives the total",
       "r": "Choose the measure.",
       "m": "R1",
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
       "w": "$10 \\times 9 = 90$ mm",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "The median would give $10 \\times 4 = 40$ mm and miss the day with heavy rain."
      }
     ],
     "ans": "The mean: $90$ mm"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "A visitor asks how much rain falls on a typical day. Which measure do you give?",
     "sol": [
      {
       "p": "One day with $48$ mm is not typical."
      },
      {
       "w": "The median, $4$ mm",
       "r": "Use the measure that ignores the extreme day.",
       "m": "A1",
       "rules": [
        [
         "Resistant measure",
         "the median and the IQR hardly change with an extreme value; the mean, SD and range do",
         ""
        ]
       ],
       "y": "Only the order of the middle values counts for the median and the IQR, not how far away the ends are."
      },
      {
       "k": "The values $2$, $3$, $5$ and $7$ mm on four of the days are all close to $4$ mm."
      }
     ],
     "ans": "The median, $4$ mm"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Standard deviation by hand",
   "stem": "Six students read these numbers of pages in a break: $2, \\; 4, \\; 9, \\; 9, \\; 14, \\; 16$.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Show that the mean is $9$.",
     "sol": [
      {
       "p": "Add the values and divide by $6$."
      },
      {
       "w": "$\\bar{x} = \\dfrac{54}{6} = 9$",
       "r": "The sum is $54$.",
       "m": "A1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "sum $54$, $6$ values"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "k": "The distances below the mean, $7 + 5$, equal the distances above it, $5 + 7$."
      }
     ],
     "ans": "$\\bar{x} = 9$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the standard deviation with a table. Give your answer to $3$ significant figures.",
     "sol": [
      {
       "p": "Find each distance from $9$, square it, then average the squares and take the root."
      },
      {
       "w": "$x - \\bar{x}$: $-7, -5, 0, 0, 5, 7$",
       "r": "Subtract the mean from each value.",
       "m": "M1"
      },
      {
       "w": "squares: $49, 25, 0, 0, 25, 49$, with sum $148$",
       "r": "Square each distance and add.",
       "m": "M1"
      },
      {
       "w": "$\\sigma = \\sqrt{\\dfrac{148}{6}} = 4.97$",
       "r": "Divide by $6$, then take the square root.",
       "m": "A1",
       "rules": [
        [
         "Standard deviation",
         "$\\sigma = \\sqrt{\\dfrac{\\sum (x - \\bar{x})^2}{n}}$",
         "sum of squares $148$, $n = 6$"
        ]
       ],
       "y": "Square the distances from the mean, average them, and take the root to return to the units of the data."
      },
      {
       "k": "The distances are $0$, $5$ or $7$, so a typical distance near $5$ makes sense."
      }
     ],
     "ans": "$\\sigma = 4.97$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Another group has the same mean and $\\sigma = 1.2$. What does this say?",
     "sol": [
      {
       "p": "Compare the two standard deviations."
      },
      {
       "w": "The students in that group read more similar numbers of pages",
       "r": "Their values are closer to $9$.",
       "m": "R1",
       "rules": [
        [
         "Standard deviation",
         "$\\sigma = \\sqrt{\\dfrac{\\sum (x - \\bar{x})^2}{n}}$",
         "a smaller value means less spread"
        ]
       ],
       "y": "Square the distances from the mean, average them, and take the root to return to the units of the data."
      },
      {
       "k": "$1.2$ is about a quarter of $4.97$."
      }
     ],
     "ans": "Their numbers of pages are closer together"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Test for an outlier",
   "stem": "The numbers of visitors to a small museum on $12$ days, in order, are\n$$8, \\; 9, \\; 11, \\; 12, \\; 12, \\; 13, \\; 15, \\; 16, \\; 17, \\; 19, \\; 20, \\; 34$$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the median, the quartiles and the interquartile range.",
     "sol": [
      {
       "p": "Split the $12$ values in two halves of six."
      },
      {
       "w": "median $= \\dfrac{13 + 15}{2} = 14$",
       "r": "The sixth and seventh values.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "$12$ values"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "w": "$Q_1 = \\dfrac{11 + 12}{2} = 11.5$ and $Q_3 = \\dfrac{17 + 19}{2} = 18$",
       "r": "Medians of the halves.",
       "m": "A1"
      },
      {
       "w": "IQR $= 18 - 11.5 = 6.5$",
       "r": "Subtract.",
       "m": "A1",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "$Q_1 = 11.5$, $Q_3 = 18$"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "k": "Three values are below $11.5$, three are above $18$, and six are between."
      }
     ],
     "ans": "Median $14$, $Q_1 = 11.5$, $Q_3 = 18$, IQR $6.5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is $34$ an outlier? Show your test.",
     "sol": [
      {
       "p": "Compare $34$ with the upper limit."
      },
      {
       "w": "$18 + 1.5(6.5) = 27.75$",
       "r": "Upper limit.",
       "m": "M1",
       "rules": [
        [
         "1.5 times IQR rule",
         "outlier if below $Q_1 - 1.5\\,\\text{IQR}$ or above $Q_3 + 1.5\\,\\text{IQR}$",
         "$Q_3 = 18$, IQR $= 6.5$"
        ]
       ],
       "y": "It measures how far a value is from the middle half, in units of that half's width."
      },
      {
       "w": "$34 > 27.75$, so yes",
       "r": "It is above the limit.",
       "m": "A1"
      },
      {
       "k": "The next largest value, $20$, is below the limit, so $34$ is the only outlier on the right."
      }
     ],
     "ans": "Yes: $34 > 27.75$"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Two delivery apps",
   "stem": "The table shows the five-number summaries of delivery times for two apps, in minutes.\n\n| ¦ Smallest ¦ $Q_1$ ¦ Median ¦ $Q_3$ ¦ Largest\n| App E ¦ $12$ ¦ $20$ ¦ $26$ ¦ $32$ ¦ $45$\n| App F ¦ $18$ ¦ $23$ ¦ $25$ ¦ $27$ ¦ $36$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that App E has no outliers and that App F has at least one.",
     "sol": [
      {
       "p": "Find the limits for each app and compare them with the smallest and largest values."
      },
      {
       "w": "App E: $20 - 18 = 2$ and $32 + 18 = 50$, and all times are inside",
       "r": "$1.5 \\times 12 = 18$.",
       "m": "M1",
       "rules": [
        [
         "1.5 times IQR rule",
         "outlier if below $Q_1 - 1.5\\,\\text{IQR}$ or above $Q_3 + 1.5\\,\\text{IQR}$",
         "$Q_1 = 20$, $Q_3 = 32$"
        ]
       ],
       "y": "It measures how far a value is from the middle half, in units of that half's width."
      },
      {
       "w": "App F: $23 - 6 = 17$ and $27 + 6 = 33$",
       "r": "$1.5 \\times 4 = 6$.",
       "m": "M1",
       "rules": [
        [
         "1.5 times IQR rule",
         "outlier if below $Q_1 - 1.5\\,\\text{IQR}$ or above $Q_3 + 1.5\\,\\text{IQR}$",
         "$Q_1 = 23$, $Q_3 = 27$"
        ]
       ],
       "y": "It measures how far a value is from the middle half, in units of that half's width."
      },
      {
       "w": "$36 > 33$, so App F has an outlier",
       "r": "Compare the largest time.",
       "m": "A1"
      },
      {
       "k": "The smallest time of App F, $18$, is above $17$, so there is none on the low side."
      }
     ],
     "ans": "App E: limits $2$ and $50$, none outside; App F: $36 > 33$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "App F has only one outlier, and the next largest time is $31$ minutes. Draw both boxplots on one scale.",
     "sol": [
      {
       "p": "Use one scale from $10$ to $50$. The right whisker of App F stops at $31$."
      },
      {
       "w": "Whiskers of App F: $18$ and $31$, dot at $36$",
       "r": "Do not join the outlier.",
       "m": "M1"
      },
      {
       "w": "[[boxplot 8 48 4 | 12 20 26 32 45 | App E | 18 23 25 27 31 | App F | out 36 | xl Delivery time (min)]]",
       "r": "Draw both boxes above one scale.",
       "m": "A1",
       "rules": [
        [
         "Boxplot",
         "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
         ""
        ]
       ],
       "y": "It draws the five-number summary, so each part holds about a quarter of the data."
      },
      {
       "k": "The box of App E is $12$ minutes wide, three times the width of the other."
      }
     ],
     "ans": "App E: whiskers $12$ and $45$; App F: whiskers $18$ and $31$, dot at $36$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Which app would you use if you must plan the time of your meal? Compare the two apps.",
     "sol": [
      {
       "p": "Planning needs regular times, so look at the variability as well as the center."
      },
      {
       "w": "The medians are almost equal, $26$ and $25$ minutes",
       "r": "Compare the centers.",
       "m": "A1"
      },
      {
       "w": "App F, because its times vary much less: IQR $4$ compared with $12$ minutes",
       "r": "Compare the variability.",
       "m": "R1",
       "rules": [
        [
         "Comparing two dotplots",
         "shape, center, variability and unusual values, with comparing words",
         ""
        ]
       ],
       "y": "A list of facts about each group is not a comparison; words such as \"greater than\" are."
      },
      {
       "k": "About three quarters of App F's deliveries take $27$ minutes or less."
      }
     ],
     "ans": "App F: similar median, but much less variability"
    }
   ],
   "marks": 7,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Rent",
   "stem": "The monthly rents of some offices have mean $18$, median $16$, standard deviation $5$ and interquartile range $7$, all in thousand baht. Next year every rent goes up by $10\\%$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the new mean and the new median.",
     "sol": [
      {
       "p": "An increase of $10\\%$ multiplies every rent by $1.1$."
      },
      {
       "w": "mean $18 \\times 1.1 = 19.8$",
       "r": "Multiply the center.",
       "m": "A1",
       "rules": [
        [
         "Percent increase",
         "$\\dfrac{\\text{new} - \\text{old}}{\\text{old}} \\times 100$",
         "$10\\%$ more is a factor $1.1$"
        ]
       ],
       "y": "A change means more or less depending on the size it started from."
      },
      {
       "w": "median $16 \\times 1.1 = 17.6$",
       "r": "Use the same factor.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a constant",
         "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
         "the constant is $1.1$"
        ]
       ],
       "y": "Every value and every gap between values is stretched by the same factor."
      },
      {
       "k": "$10\\%$ of $18$ is $1.8$, and $18 + 1.8 = 19.8$."
      }
     ],
     "ans": "Mean $19.8$, median $17.6$ (thousand baht)"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the new standard deviation and the new interquartile range.",
     "sol": [
      {
       "p": "Multiplying also stretches the gaps between the rents."
      },
      {
       "w": "standard deviation $5 \\times 1.1 = 5.5$",
       "r": "Multiply the spread.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a constant",
         "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
         "spread times $1.1$"
        ]
       ],
       "y": "Every value and every gap between values is stretched by the same factor."
      },
      {
       "w": "interquartile range $7 \\times 1.1 = 7.7$",
       "r": "Multiply again.",
       "m": "A1"
      },
      {
       "k": "Expensive offices go up by more baht than cheap ones, so the spread must grow."
      }
     ],
     "ans": "Standard deviation $5.5$, IQR $7.7$ (thousand baht)"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "In place of $10\\%$, every rent goes up by $2$ thousand baht. Which of the four measures change, and what are they now?",
     "sol": [
      {
       "p": "Adding the same number moves every rent by the same distance."
      },
      {
       "w": "mean $20$ and median $18$",
       "r": "Add $2$ to the center.",
       "m": "A1",
       "rules": [
        [
         "Adding a constant",
         "center and position measures change by $c$; range, IQR and SD do not change",
         "add $2$"
        ]
       ],
       "y": "Every value slides the same distance, so the gaps between values stay the same."
      },
      {
       "w": "The standard deviation $5$ and the interquartile range $7$ do not change",
       "r": "The gaps stay the same.",
       "m": "A1"
      },
      {
       "k": "Two rents of $10$ and $15$ become $12$ and $17$, still $5$ apart."
      }
     ],
     "ans": "Mean $20$ and median $18$ change; the other two stay $5$ and $7$"
    }
   ],
   "marks": 6,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Two age groups at a gym",
   "stem": "The histograms show how many minutes people spend at a gym, for $60$ people under $30$ and $40$ people of $30$ or older.\n\n[[bars hist 5 10 25 35 20 5 | 0 20 40 60 80 100 120 | xl Time (min), under 30 | yl Percent | vals]]\n\n[[bars hist 10 30 35 15 10 0 | 0 20 40 60 80 100 120 | xl Time (min), 30 or older | yl Percent | vals]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many people in each group stay for at least $80$ minutes?",
     "sol": [
      {
       "p": "Add the percents from $80$ minutes on and take them of the right group size."
      },
      {
       "w": "Under $30$: $25\\%$ of $60 = 15$",
       "r": "Use $20\\% + 5\\%$.",
       "m": "A1",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         ""
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "w": "$30$ or older: $10\\%$ of $40 = 4$",
       "r": "Use $10\\% + 0\\%$.",
       "m": "A1"
      },
      {
       "k": "The first group is larger and also has more long visits, so $15$ should be well above $4$."
      }
     ],
     "ans": "$15$ and $4$ people"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "In which interval is the median of each group?",
     "sol": [
      {
       "p": "Add the percents from the left until you pass $50\\%$."
      },
      {
       "w": "Under $30$: $5 + 10 + 25 = 40$, then $75$, so $60$ to $<80$ minutes",
       "r": "The 50% point is in the fourth bar.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         ""
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "w": "$30$ or older: $10 + 30 = 40$, then $75$, so $40$ to $<60$ minutes",
       "r": "The 50% point is in the third bar.",
       "m": "A1"
      },
      {
       "k": "In both groups the median is in the tallest bar."
      }
     ],
     "ans": "$60$ to $<80$ minutes and $40$ to $<60$ minutes"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Compare the centers in context, and explain why percents make the comparison easier.",
     "sol": [
      {
       "p": "Use the intervals from (b) and a comparing word."
      },
      {
       "w": "People under $30$ typically stay longer than people of $30$ or older",
       "r": "Compare the centers.",
       "m": "A1",
       "rules": [
        [
         "Comparing two dotplots",
         "shape, center, variability and unusual values, with comparing words",
         ""
        ]
       ],
       "y": "A list of facts about each group is not a comparison; words such as \"greater than\" are."
      },
      {
       "w": "The groups have different sizes, and percents put them on the same scale",
       "r": "Give the reason.",
       "m": "R1",
       "rules": [
        [
         "Relative frequency histogram",
         "$\\text{relative frequency} = \\dfrac{\\text{count in the interval}}{\\text{number of values}}$",
         ""
        ]
       ],
       "y": "Percents make groups of different sizes comparable."
      },
      {
       "k": "With counts, the bars of the smaller group would be lower only because it has fewer people."
      }
     ],
     "ans": "The under $30$ group typically stays longer; the groups have $60$ and $40$ people"
    }
   ],
   "marks": 6,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Late trains",
   "stem": "A station writes down how many trains are late each day for $30$ days.\n\n| Late trains ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$\n| Days ¦ $7$ ¦ $10$ ¦ $8$ ¦ $4$ ¦ $1$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the mean number of late trains in a day.",
     "sol": [
      {
       "p": "Find the total number of late trains, then share it among $30$ days."
      },
      {
       "w": "$0(7) + 1(10) + 2(8) + 3(4) + 4(1) = 42$",
       "r": "Multiply down and add.",
       "m": "M1",
       "rules": [
        [
         "Mean from a frequency table",
         "$\\bar{x} = \\dfrac{\\sum fx}{\\sum f}$",
         "$\\sum fx = 42$, $\\sum f = 30$"
        ]
       ],
       "y": "A value $x$ that appears $f$ times adds $f \\times x$ to the total, and the frequencies count all the values."
      },
      {
       "w": "$\\dfrac{42}{30} = 1.4$",
       "r": "Divide the total by the number of values.",
       "m": "A1"
      },
      {
       "k": "Most days have $0$, $1$ or $2$ late trains, so $1.4$ makes sense."
      }
     ],
     "ans": "$1.4$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the standard deviation $\\sigma$ with a calculator.",
     "sol": [
      {
       "p": "Use the days as the frequency list."
      },
      {
       "w": "$\\sigma = 1.08$",
       "r": "Read $\\sigma_x$, with $n = 30$.",
       "m": "A1",
       "rules": [
        [
         "Statistics from the calculator",
         "Statistics menu: list, CALC, 1VAR gives $\\bar{x}$, $s_x$, Q1, Med, Q3",
         "data in List 1, frequency in List 2"
        ]
       ],
       "y": "It uses every value in the list, so there is no long working to go wrong."
      },
      {
       "k": "The values go from $0$ to $4$, so a typical distance of about $1$ from the mean is reasonable."
      }
     ],
     "ans": "$1.08$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the median.",
     "sol": [
      {
       "p": "Find the $15$th and $16$th days by counting along the frequencies."
      },
      {
       "w": "$7$ days have $0$, and $7 + 10 = 17$ days have $0$ or $1$",
       "r": "Running total.",
       "m": "M1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "$15$th and $16$th of $30$ values"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "w": "Both middle values are $1$, so the median is $1$",
       "r": "$8$th to $17$th values.",
       "m": "A1"
      },
      {
       "k": "$13$ days have more than $1$ late train, which is less than half of $30$."
      }
     ],
     "ans": "$1$"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Heights of trees",
   "stem": "The histogram shows the heights of $50$ young trees.\n\n[[bars hist 5 12 18 10 5 | 0 8 16 24 32 40 | xl Height (cm) | yl Trees | vals]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Estimate the mean height.",
     "sol": [
      {
       "p": "Each bar has a middle value and a frequency. Use them as in a frequency table."
      },
      {
       "w": "$4, 12, 20, 28, 36$",
       "r": "Mid-interval values.",
       "m": "A1",
       "rules": [
        [
         "Mid-interval value",
         "$\\dfrac{\\text{lower end} + \\text{upper end}}{2}$",
         "$\\dfrac{0 + 8}{2} = 4$"
        ]
       ],
       "y": "The values in a group are not known, and the middle is the fairest number to stand for all of them."
      },
      {
       "w": "$4(5) + 12(12) + 20(18) + 28(10) + 36(5) = 984$",
       "r": "Multiply and add.",
       "m": "M1",
       "rules": [
        [
         "Mean from a frequency table",
         "$\\bar{x} = \\dfrac{\\sum fx}{\\sum f}$",
         "$\\sum fx = 984$, $\\sum f = 50$"
        ]
       ],
       "y": "A value $x$ that appears $f$ times adds $f \\times x$ to the total, and the frequencies count all the values."
      },
      {
       "w": "$\\dfrac{984}{50} = 19.7$ cm",
       "r": "Divide and round.",
       "m": "A1"
      },
      {
       "k": "The histogram is roughly symmetric around the $16$ to $24$ bar, and $19.7$ is inside it."
      }
     ],
     "ans": "$19.7$ cm"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "In which interval is the median?",
     "sol": [
      {
       "p": "Count the trees from the left until you pass $25$."
      },
      {
       "w": "$5 + 12 = 17$ and $17 + 18 = 35$, so $16$ to $24$ cm",
       "r": "The $25$th and $26$th trees are there.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "$25$th and $26$th of $50$ values"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "$15$ trees are taller than $24$ cm, less than half."
      }
     ],
     "ans": "$16$ to $24$ cm"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Could the tallest tree be $33$ cm? Could the mean be exactly $19.7$ cm? Explain.",
     "sol": [
      {
       "p": "Think about what the histogram tells you, and what it hides."
      },
      {
       "w": "Yes: the last bar has heights from $32$ to $40$ cm, and $33$ is in it",
       "r": "The exact values are hidden.",
       "m": "R1",
       "rules": [
        [
         "Histogram",
         "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
         "gives a count for each interval, not the single values"
        ]
       ],
       "y": "Grouping shows the shape of large data sets at the cost of the single values."
      },
      {
       "w": "Possibly, but it is not certain, because $19.7$ is only an estimate",
       "r": "It uses middle values.",
       "m": "R1",
       "rules": [
        [
         "Mid-interval value",
         "$\\dfrac{\\text{lower end} + \\text{upper end}}{2}$",
         "stands for heights that are not known"
        ]
       ],
       "y": "The values in a group are not known, and the middle is the fairest number to stand for all of them."
      },
      {
       "k": "If every tree were at the lower end of its interval, the mean would be $4$ cm less."
      }
     ],
     "ans": "Yes, both are possible, because the exact heights are not known"
    }
   ],
   "marks": 6,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Points in a game",
   "stem": "The table shows the points of $100$ players.\n\n| Points ¦ $0 \\leq p < 20$ ¦ $20 \\leq p < 40$ ¦ $40 \\leq p < 60$ ¦ $60 \\leq p < 80$ ¦ $80 \\leq p < 100$\n| Players ¦ $10$ ¦ $25$ ¦ $35$ ¦ $20$ ¦ $10$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Make a cumulative frequency table and draw the graph.",
     "sol": [
      {
       "p": "Add the frequencies one after another and plot each total at the upper end."
      },
      {
       "w": "$10, 35, 70, 90, 100$",
       "r": "Running totals.",
       "m": "A1",
       "rules": [
        [
         "Cumulative frequency",
         "the running total of the frequencies, plotted at the upper end of each interval",
         "upper ends $20, 40, 60, 80, 100$"
        ]
       ],
       "y": "At the upper end you are sure that every value in the interval has been counted."
      },
      {
       "w": "$(20, 10)$, $(40, 35)$, $(60, 70)$, $(80, 90)$, $(100, 100)$, from $(0, 0)$",
       "r": "Pair the totals with the upper ends.",
       "m": "M1"
      },
      {
       "w": "[[plot 0 105 0 110 | seg 0,0 20,10 nn | seg 20,10 40,35 nn | seg 40,35 60,70 nn | seg 60,70 80,90 nn | seg 80,90 100,100 nn | dots 0,0 20,10 40,35 60,70 80,90 100,100 | step 20 10 | xl Points | yl Players]]",
       "r": "Join the points.",
       "m": "A1"
      },
      {
       "k": "The last total is $100$, the number of players."
      }
     ],
     "ans": "Totals $10, 35, 70, 90, 100$, plotted at $20, 40, 60, 80, 100$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Use the graph to estimate the median and the upper quartile, $Q_3$.",
     "sol": [
      {
       "p": "Read across at $50$ and at $75$ players."
      },
      {
       "w": "median $\\approx 49$ points",
       "r": "At $50$ players.",
       "m": "A1",
       "rules": [
        [
         "Quartiles from a cumulative frequency graph",
         "read across at $\\dfrac{n}{4}$, $\\dfrac{n}{2}$ and $\\dfrac{3n}{4}$, then down",
         "$n = 100$: read at $50$ and $75$"
        ]
       ],
       "y": "The vertical axis counts the values in order, so these heights mark a quarter, a half and three quarters of them."
      },
      {
       "w": "$Q_3 \\approx 65$ points",
       "r": "At $75$ players.",
       "m": "A1"
      },
      {
       "k": "$70$ players have fewer than $60$ points, so $Q_3$ must be a little more than $60$."
      }
     ],
     "ans": "Median about $49$, $Q_3$ about $65$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The best $15\\%$ of the players go to the next round. Estimate the points they need.",
     "sol": [
      {
       "p": "If $15\\%$ are above, $85\\%$ are below."
      },
      {
       "w": "Read the graph at $85$ players",
       "r": "$85\\%$ of $100$ is $85$.",
       "m": "M1",
       "rules": [
        [
         "Percent as a decimal",
         "$p\\% = \\dfrac{p}{100}$",
         "$85\\% = 0.85$"
        ]
       ],
       "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
      },
      {
       "w": "About $75$ points",
       "r": "Go across from $85$ and down.",
       "m": "A1"
      },
      {
       "k": "$90$ players have fewer than $80$ points, so the limit must be below $80$."
      }
     ],
     "ans": "About $75$ points"
    }
   ],
   "marks": 7,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "Seven parcels",
   "stem": "Seven parcels have masses, in kilograms, of $3, \\; 5, \\; 5, \\; 6, \\; 8, \\; 9, \\; m$. The mean is $8$ kg.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $m$.",
     "sol": [
      {
       "p": "Find the total mass from the mean."
      },
      {
       "w": "$7 \\times 8 = 56$",
       "r": "Total of the seven parcels.",
       "m": "M1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "total $= 8 \\times 7$"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "$m = 56 - 36 = 20$",
       "r": "The six known masses add to $36$.",
       "m": "A1"
      },
      {
       "k": "$20$ is much more than $8$, because five of the six other masses are not more than $8$."
      }
     ],
     "ans": "$m = 20$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the median and the mode.",
     "sol": [
      {
       "p": "The masses are in order, with $20$ at the end."
      },
      {
       "w": "median $= 6$ kg",
       "r": "The fourth of seven.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "three values on each side"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "w": "mode $= 5$ kg",
       "r": "It appears twice.",
       "m": "A1",
       "rules": [
        [
         "Mode",
         "the value that appears most often",
         "most frequent value"
        ]
       ],
       "y": "It names the most common result, and there can be none or several."
      },
      {
       "k": "Both are less than the mean, as the outlier on the right suggests."
      }
     ],
     "ans": "Median $6$ kg, mode $5$ kg"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The parcel of $m$ kg is sent and removed from the list. Find the new mean and the new median.",
     "sol": [
      {
       "p": "Now there are six values with a smaller total."
      },
      {
       "w": "mean $= \\dfrac{36}{6} = 6$ kg",
       "r": "The total is $36$.",
       "m": "A1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "sum $36$, $6$ values"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "w": "median $= \\dfrac{5 + 6}{2} = 5.5$ kg",
       "r": "Third and fourth values.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "halfway between $5$ and $6$"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "The mean fell by $2$ kg but the median by only $0.5$ kg, because the median is resistant."
      }
     ],
     "ans": "Mean $6$ kg, median $5.5$ kg"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Without a calculation, does the standard deviation go up or down when the parcel is removed? Then find $\\sigma$ for the six parcels.",
     "sol": [
      {
       "p": "The removed value is far from the mean."
      },
      {
       "w": "It goes down, because the value farthest from the mean is gone",
       "r": "The rest are closer together.",
       "m": "R1",
       "rules": [
        [
         "Standard deviation",
         "$\\sigma = \\sqrt{\\dfrac{\\sum (x - \\bar{x})^2}{n}}$",
         "typical distance from the mean"
        ]
       ],
       "y": "Square the distances from the mean, average them, and take the root to return to the units of the data."
      },
      {
       "w": "$\\sigma = \\sqrt{\\dfrac{9 + 1 + 1 + 0 + 4 + 9}{6}} = 2$ kg",
       "r": "Squared distances from $6$.",
       "m": "A1"
      },
      {
       "k": "The calculator shows $\\sigma_x = 2$ for the list $3, 5, 5, 6, 8, 9$."
      }
     ],
     "ans": "It goes down; $\\sigma = 2$ kg"
    }
   ],
   "marks": 8,
   "pages": [
    2,
    3,
    4
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-f13",
   "type": "frq",
   "level": "Multistage",
   "title": "Marks on a language test",
   "stem": "The box plot shows the marks of $80$ students on a test out of $50$.\n\n[[boxplot 0 50 5 | 8 20 26 32 46 | Marks]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down the median and find the interquartile range.",
     "sol": [
      {
       "p": "Read the line in the box and the ends of the box."
      },
      {
       "w": "median $= 26$",
       "r": "Line inside the box.",
       "m": "A1",
       "rules": [
        [
         "Boxplot",
         "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
         "$Q_1 = 20$, median $26$, $Q_3 = 32$"
        ]
       ],
       "y": "It draws the five-number summary, so each part holds about a quarter of the data."
      },
      {
       "w": "IQR $= 32 - 20 = 12$",
       "r": "Width of the box.",
       "m": "A1",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "$Q_3 - Q_1$"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "k": "The median is in the middle of the box, $6$ marks from each end."
      }
     ],
     "ans": "Median $26$, IQR $12$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "About how many students have a mark of more than $32$?",
     "sol": [
      {
       "p": "$32$ is the upper quartile, so a quarter of the students are above it."
      },
      {
       "w": "$25\\%$ of $80$",
       "r": "Above $Q_3$.",
       "m": "M1",
       "rules": [
        [
         "Boxplot",
         "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
         "each part holds about a quarter"
        ]
       ],
       "y": "It draws the five-number summary, so each part holds about a quarter of the data."
      },
      {
       "w": "about $20$ students",
       "r": "Multiply by $0.25$.",
       "m": "A1"
      },
      {
       "k": "The other three quarters are about $60$ students, and $60 + 20 = 80$."
      }
     ],
     "ans": "About $20$ students"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Show that the largest mark is not an outlier.",
     "sol": [
      {
       "p": "Compare it with the upper limit."
      },
      {
       "w": "$32 + 1.5(12) = 50$",
       "r": "Upper limit.",
       "m": "M1",
       "rules": [
        [
         "1.5 times IQR rule",
         "outlier if below $Q_1 - 1.5\\,\\text{IQR}$ or above $Q_3 + 1.5\\,\\text{IQR}$",
         "$Q_3 = 32$, IQR $= 12$"
        ]
       ],
       "y": "It measures how far a value is from the middle half, in units of that half's width."
      },
      {
       "w": "$46 < 50$, so $46$ is not an outlier",
       "r": "It is inside the limit.",
       "m": "A1"
      },
      {
       "k": "The smallest mark is not an outlier either, because the lower limit is $20 - 18 = 2$."
      }
     ],
     "ans": "$46 < 50$, so it is not an outlier"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "The marks are doubled to make them out of $100$. Draw the new box plot and give the new interquartile range.",
     "sol": [
      {
       "p": "Every one of the five numbers is multiplied by $2$."
      },
      {
       "w": "[[boxplot 0 100 10 | 16 40 52 64 92 | New marks]]",
       "r": "Double each of the five numbers.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a constant",
         "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
         "the constant is $2$"
        ]
       ],
       "y": "Every value and every gap between values is stretched by the same factor."
      },
      {
       "w": "IQR $= 64 - 40 = 24$",
       "r": "Twice the old one.",
       "m": "A1"
      },
      {
       "k": "$2 \\times 12 = 24$ gives the same result."
      }
     ],
     "ans": "Five numbers $16, 40, 52, 64, 92$; IQR $24$"
    }
   ],
   "marks": 8,
   "pages": [
    5,
    6,
    7
   ],
   "calc": true
  },
  {
   "id": "r8-b-s-f14",
   "type": "frq",
   "level": "Multistage",
   "title": "Water used by homes",
   "stem": "A town records the water used in one week by $100$ homes.\n\n| Water (m³) ¦ $0 \\leq w < 2$ ¦ $2 \\leq w < 4$ ¦ $4 \\leq w < 6$ ¦ $6 \\leq w < 8$ ¦ $8 \\leq w < 10$\n| Homes ¦ $12$ ¦ $30$ ¦ $k$ ¦ $16$ ¦ $6$",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Find $k$.",
     "sol": [
      {
       "p": "The frequencies add to the number of homes."
      },
      {
       "w": "$k = 100 - (12 + 30 + 16 + 6) = 36$",
       "r": "Subtract the known frequencies.",
       "m": "A1",
       "rules": [
        [
         "Frequency table",
         "each value, or interval, with the number of times it appears",
         "the total is $100$"
        ]
       ],
       "y": "It shortens a long list, and the frequencies add to the number of values."
      },
      {
       "k": "$12 + 30 + 36 + 16 + 6 = 100$."
      }
     ],
     "ans": "$k = 36$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Estimate the mean and the standard deviation $\\sigma$.",
     "sol": [
      {
       "p": "Put the mid-interval values and the frequencies in two lists."
      },
      {
       "w": "$1, 3, 5, 7, 9$ with $12, 30, 36, 16, 6$",
       "r": "Set the frequency to the second list.",
       "m": "M1",
       "rules": [
        [
         "Mid-interval value",
         "$\\dfrac{\\text{lower end} + \\text{upper end}}{2}$",
         "$\\dfrac{0 + 2}{2} = 1$"
        ]
       ],
       "y": "The values in a group are not known, and the middle is the fairest number to stand for all of them."
      },
      {
       "w": "$\\bar{x} = 4.48$ m³",
       "r": "The total is $448$ m³.",
       "m": "A1",
       "rules": [
        [
         "Statistics from the calculator",
         "Statistics menu: list, CALC, 1VAR gives $\\bar{x}$, $s_x$, Q1, Med, Q3",
         "$\\bar{x}$ and $\\sigma_x$"
        ]
       ],
       "y": "It uses every value in the list, so there is no long working to go wrong."
      },
      {
       "w": "$\\sigma = 2.11$ m³",
       "r": "Round to $3$ significant figures.",
       "m": "A1"
      },
      {
       "k": "By hand, $12 + 90 + 180 + 112 + 54 = 448$, and $448 \\div 100 = 4.48$."
      }
     ],
     "ans": "Mean $4.48$ m³, $\\sigma = 2.11$ m³"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the cumulative frequencies and estimate the median from a graph.",
     "sol": [
      {
       "p": "Keep a running total, plot it at the upper ends, and read across at $50$."
      },
      {
       "w": "$12, 42, 78, 94, 100$",
       "r": "Running totals.",
       "m": "A1",
       "rules": [
        [
         "Cumulative frequency",
         "the running total of the frequencies, plotted at the upper end of each interval",
         "upper ends $2, 4, 6, 8, 10$"
        ]
       ],
       "y": "At the upper end you are sure that every value in the interval has been counted."
      },
      {
       "w": "[[plot 0 10.5 0 110 | seg 0,0 2,12 nn | seg 2,12 4,42 nn | seg 4,42 6,78 nn | seg 6,78 8,94 nn | seg 8,94 10,100 nn | dots 0,0 2,12 4,42 6,78 8,94 10,100 | arr 0,50 4.44,50 | arr 4.44,50 4.44,0 | step 1 10 | xl Water (m³) | yl Homes]]",
       "r": "Go across from $50$ homes.",
       "m": "M1"
      },
      {
       "w": "median $\\approx 4.4$ m³",
       "r": "Read the value below.",
       "m": "A1",
       "rules": [
        [
         "Quartiles from a cumulative frequency graph",
         "read across at $\\dfrac{n}{4}$, $\\dfrac{n}{2}$ and $\\dfrac{3n}{4}$, then down",
         "$n = 100$: median at $50$"
        ]
       ],
       "y": "The vertical axis counts the values in order, so these heights mark a quarter, a half and three quarters of them."
      },
      {
       "k": "The median is close to the mean, $4.48$, so the shape is nearly symmetric."
      }
     ],
     "ans": "Totals $12, 42, 78, 94, 100$; median about $4.4$ m³"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Homes that use $8$ m³ or more pay extra. What percent of the homes pay extra? Is a home with $8$ m³ far from the mean?",
     "sol": [
      {
       "p": "Count the last interval, then measure the distance in standard deviations."
      },
      {
       "w": "$6$ of $100$ homes, $6\\%$",
       "r": "$100 - 94 = 6$.",
       "m": "A1",
       "rules": [
        [
         "Relative frequency",
         "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
         "part $6$, total $100$"
        ]
       ],
       "y": "Counting per $100$ puts groups of different sizes on equal terms."
      },
      {
       "w": "Yes: $8 - 4.48 = 3.52$ m³, more than one and a half standard deviations",
       "r": "Compare with $\\sigma$.",
       "m": "R1",
       "rules": [
        [
         "Standard deviation",
         "$\\sigma = \\sqrt{\\dfrac{\\sum (x - \\bar{x})^2}{n}}$",
         "typical distance from the mean"
        ]
       ],
       "y": "Square the distances from the mean, average them, and take the root to return to the units of the data."
      },
      {
       "k": "Only a few homes are that far to the right, which agrees with $6\\%$."
      }
     ],
     "ans": "$6\\%$; yes, it is more than $1.5$ standard deviations above the mean"
    }
   ],
   "marks": 9,
   "pages": [
    9,
    10,
    11
   ],
   "calc": true
  }
 ]
};
