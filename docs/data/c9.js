window.UNITS=window.UNITS||{};
window.UNITS.c9={
 "id": "c9",
 "no": 9,
 "title": "Statistics",
 "pages": [
  {
   "n": 1,
   "title": "Types of data",
   "skills": "10.13",
   "topic": "Describing data",
   "uses": [],
   "goal": "Decide if data are quantitative (counts or measurements) or qualitative (categories or labels).",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c9-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which question gives quantitative data?",
     "opts": [
      {
       "t": "How many minutes did you sleep last night?",
       "fb": "The answer is a measurement.",
       "ok": true
      },
      {
       "t": "Which sport do you like best?",
       "fb": "The answer is a name.",
       "ok": false,
       "y": "Took a category for a number."
      },
      {
       "t": "Do you have a brother?",
       "fb": "The answer is \"yes\" or \"no\".",
       "ok": false,
       "y": "Thought that counting the \"yes\" answers makes each answer a number."
      },
      {
       "t": "What color is your school bag?",
       "fb": "The answer is a color.",
       "ok": false,
       "y": "Took a category for a number."
      }
     ],
     "sol": [
      {
       "p": "Think of the answer from one person. A count or a measurement is quantitative. A name or a label is qualitative."
      },
      {
       "w": "\"$450$ minutes\" is a measurement",
       "r": "You can find the mean of such answers.",
       "rules": [
        [
         "Types of data",
         "qualitative: categories or labels; quantitative: counts or measurements",
         ""
        ]
       ],
       "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
      },
      {
       "k": "The answers to the other three questions are words, and words have no mean."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says, \"A phone number is quantitative data, because it is made of digits.\" What is wrong?",
     "opts": [
      {
       "t": "A phone number is a label. It does not count or measure anything.",
       "fb": "Adding or averaging phone numbers has no meaning, so the data are qualitative.",
       "ok": true
      },
      {
       "t": "Nothing is wrong. All numbers are quantitative data.",
       "fb": "Ask if the number counts or measures something.",
       "ok": false,
       "y": "Decided from the digits only."
      },
      {
       "t": "A phone number is continuous.",
       "fb": "Continuous data come from measuring.",
       "ok": false,
       "y": "Mixed up two types."
      },
      {
       "t": "A phone number is too long to be data.",
       "fb": "The length does not matter.",
       "ok": false,
       "y": "Used a reason that is not a rule."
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
     "id": "c9-p1-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A student asks $30$ classmates for their favorite fruit. Which of these can the student find?",
     "opts": [
      {
       "t": "The median",
       "fb": "Fruit has no order from small to large.",
       "ok": false,
       "y": "Forgot that the median needs ordered values."
      },
      {
       "t": "The mode",
       "fb": "It is the fruit named most often.",
       "ok": true
      },
      {
       "t": "The range",
       "fb": "You cannot subtract two fruits.",
       "ok": false,
       "y": "Tried to use a measure that needs numbers."
      },
      {
       "t": "The mean",
       "fb": "You cannot add names of fruit.",
       "ok": false,
       "y": "Tried to use a measure that needs numbers."
      }
     ],
     "sol": [
      {
       "p": "Decide the type of the data first. The answers are names, so the data are qualitative."
      },
      {
       "w": "Count each fruit and pick the most common one",
       "r": "This needs no adding and no order.",
       "rules": [
        [
         "Mode",
         "the value that appears most often",
         ""
        ]
       ],
       "y": "It names the most common result, and there can be none or several."
      },
      {
       "k": "If $12$ classmates say mango and no other fruit has more, the mode is mango. No other measure on the list makes sense here."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Sort the data",
     "stem": "Say whether the data are quantitative or qualitative. Give a reason.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "The number of books in each student's bag.",
       "sol": [
        {
         "p": "Think of one answer, such as \"$4$\". Is it a count, or a label?"
        },
        {
         "w": "A number of books is a count",
         "r": "You can add these numbers and find a mean.",
         "m": "R1",
         "rules": [
          [
           "Types of data",
           "qualitative: categories or labels; quantitative: counts or measurements",
           "a count of books"
          ]
         ],
         "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
        },
        {
         "w": "Quantitative",
         "r": "Counts are quantitative.",
         "m": "A1"
        },
        {
         "k": "\"The mean number of books is $3.5$\" makes sense."
        }
       ],
       "ans": "Quantitative"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The language that each student speaks at home.",
       "sol": [
        {
         "p": "Think of one answer, such as \"Thai\"."
        },
        {
         "w": "A language is a name, not a number",
         "r": "It puts the student in a group.",
         "m": "R1",
         "rules": [
          [
           "Types of data",
           "qualitative: categories or labels; quantitative: counts or measurements",
           "names of languages"
          ]
         ],
         "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
        },
        {
         "w": "Qualitative",
         "r": "Categories are qualitative.",
         "m": "A1"
        },
        {
         "k": "There is no \"mean language\", so the data are not quantitative."
        }
       ],
       "ans": "Qualitative"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The room number of each class.",
       "sol": [
        {
         "p": "The answers are digits. Ask if they count or measure something."
        },
        {
         "w": "Room $214$ is only the name of a room",
         "r": "Adding two room numbers has no meaning.",
         "m": "R1",
         "rules": [
          [
           "Types of data",
           "qualitative: categories or labels; quantitative: counts or measurements",
           "numbers used as labels"
          ]
         ],
         "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
        },
        {
         "w": "Qualitative",
         "r": "A label is qualitative, also when it is written with digits.",
         "m": "A1"
        },
        {
         "k": "Room $214$ is not \"twice as much\" as Room $107$."
        }
       ],
       "ans": "Qualitative"
      }
     ],
     "marks": 6
    },
    {
     "id": "c9-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A shop survey",
     "stem": "A shoe shop writes down four things about each sale: the price, the color, the shoe size and the brand.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Which of the four are qualitative?",
       "sol": [
        {
         "p": "Look for the answers that are words or labels."
        },
        {
         "w": "Color",
         "r": "One answer could be \"black\", a category.",
         "m": "A1",
         "rules": [
          [
           "Types of data",
           "qualitative: categories or labels; quantitative: counts or measurements",
           "a category"
          ]
         ],
         "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
        },
        {
         "w": "Brand",
         "r": "The answer is the name of a company.",
         "m": "A1",
         "rules": [
          [
           "Types of data",
           "qualitative: categories or labels; quantitative: counts or measurements",
           "a category"
          ]
         ],
         "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
        },
        {
         "k": "Price and shoe size can be put in order from small to large and subtracted, so they are not on this list."
        }
       ],
       "ans": "The color and the brand"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The shop wants one typical value for the color and one for the price. Name a measure for each.",
       "sol": [
        {
         "p": "Colors cannot be added or put in order. Prices can."
        },
        {
         "w": "Color: the mode",
         "r": "Name the color that is sold most often.",
         "m": "A1",
         "rules": [
          [
           "Mode",
           "the value that appears most often",
           "the most common color"
          ]
         ],
         "y": "It names the most common result, and there can be none or several."
        },
        {
         "w": "Price: the median or the mean",
         "r": "Prices are numbers, so both can be found.",
         "m": "A1",
         "rules": [
          [
           "Types of data",
           "qualitative: categories or labels; quantitative: counts or measurements",
           "prices are measurements"
          ]
         ],
         "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
        },
        {
         "k": "\"Most sales are black shoes, and the median price is $1800$ baht\" is a sensible sentence."
        }
       ],
       "ans": "Color: the mode. Price: the median (or the mean)"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "The shop wants a graph of the prices, with intervals of $500$ baht. Which graph is this, a bar graph or a histogram?",
       "sol": [
        {
         "p": "Intervals of numbers sit side by side on a number line."
        },
        {
         "w": "A histogram",
         "r": "The prices are quantitative and are grouped in intervals.",
         "m": "A1",
         "rules": [
          [
           "Histogram",
           "equal intervals on the axis, bar heights give the number of values in each, and the bars touch",
           "intervals of $500$ baht"
          ]
         ],
         "y": "Grouping shows the shape of large data sets at the cost of the single values."
        },
        {
         "k": "A bar graph would fit the colors: one separate bar for each color."
        }
       ],
       "ans": "A histogram"
      }
     ],
     "marks": 5
    },
    {
     "id": "c9-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Plan a survey",
     "stem": "Nok wants to find out how students at her school use their phones.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write one question that gives quantitative data and one that gives qualitative data.",
       "sol": [
        {
         "p": "For the first one, ask for a count or a time. For the second one, ask for a choice."
        },
        {
         "w": "\"How many hours did you use your phone yesterday?\"",
         "r": "The answer is a number of hours.",
         "m": "A1",
         "rules": [
          [
           "Types of data",
           "qualitative: categories or labels; quantitative: counts or measurements",
           "a measurement"
          ]
         ],
         "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
        },
        {
         "w": "\"Which app do you use most?\"",
         "r": "The answer is the name of an app.",
         "m": "A1",
         "rules": [
          [
           "Types of data",
           "qualitative: categories or labels; quantitative: counts or measurements",
           "a category"
          ]
         ],
         "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
        },
        {
         "k": "Hours can be added, and names of apps cannot. The two questions give different types of data."
        }
       ],
       "ans": "For example: \"How many hours did you use your phone yesterday?\" and \"Which app do you use most?\""
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Nok codes the answers as $1$ = games, $2$ = videos, $3$ = messages. She writes, \"The mean is $1.9$, so the typical student is close to videos.\" What is wrong?",
       "sol": [
        {
         "p": "Ask what the numbers $1$, $2$ and $3$ stand for."
        },
        {
         "w": "The numbers are labels for categories",
         "r": "The data are still qualitative.",
         "m": "R1",
         "rules": [
          [
           "Types of data",
           "qualitative: categories or labels; quantitative: counts or measurements",
           "codes are labels"
          ]
         ],
         "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
        },
        {
         "w": "A mean of labels has no meaning. She should give the mode",
         "r": "With other codes the mean would change, but the students would not.",
         "m": "A1",
         "rules": [
          [
           "Mode",
           "the value that appears most often",
           "the most common choice"
          ]
         ],
         "y": "It names the most common result, and there can be none or several."
        },
        {
         "k": "With games and messages swapped, the mean becomes $4 - 1.9 = 2.1$, although nobody changed an answer."
        }
       ],
       "ans": "The numbers are labels, so the mean has no meaning; use the mode"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$18$ of the $45$ students in the survey say \"games\". What percent is this?",
       "sol": [
        {
         "p": "Qualitative data are often described with percents. Divide the part by the whole group."
        },
        {
         "w": "$\\dfrac{18}{45} \\times 100$",
         "r": "$18$ of all $45$ students.",
         "m": "M1",
         "rules": [
          [
           "Relative frequency",
           "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
           "part $18$, group total $45$"
          ]
         ],
         "y": "Counting per $100$ puts groups of different sizes on equal terms."
        },
        {
         "w": "$= 40\\%$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "$10\\%$ of $45$ is $4.5$, and $4 \\times 4.5 = 18$."
        }
       ],
       "ans": "$40\\%$"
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
   "title": "Measures of center",
   "skills": "10.1, 10.8",
   "topic": "Describing data",
   "uses": [
    1
   ],
   "goal": "Find the mean, the median and the mode, and choose the one that describes the data best.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c9-p2-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Find the median of $14, \\; 9, \\; 21, \\; 6, \\; 17, \\; 10$.",
     "opts": [
      {
       "t": "$13.5$",
       "fb": "This is halfway between $21$ and $6$, the middle of the unordered list.",
       "ok": false,
       "y": "Forgot to put the values in order."
      },
      {
       "t": "$12.8$",
       "fb": "This is the mean.",
       "ok": false,
       "y": "Found the mean in place of the median."
      },
      {
       "t": "$12$",
       "fb": "Halfway between $10$ and $14$ in the ordered list.",
       "ok": true
      },
      {
       "t": "$10$",
       "fb": "There are two middle values.",
       "ok": false,
       "y": "Took only the lower of the two."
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
     "id": "c9-p2-m2",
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
       "t": "The median is greater than the mean.",
       "fb": "The tail is on the high side.",
       "ok": false,
       "y": "Reversed the effect of the tail."
      },
      {
       "t": "They are equal.",
       "fb": "This happens for symmetric data.",
       "ok": false,
       "y": "Used the rule for a symmetric distribution."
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
     "id": "c9-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want the most useful single number for the size of T-shirt to order for a team. Which measure do you use?",
     "opts": [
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
      },
      {
       "t": "The mean",
       "fb": "The mean may be a size that does not exist.",
       "ok": false,
       "y": "Used the mean for every question."
      },
      {
       "t": "The mode",
       "fb": "The most common size fits the most people.",
       "ok": true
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
     "id": "c9-p2-f1",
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
     "id": "c9-p2-f2",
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
     "id": "c9-p2-f3",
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
   "n": 3,
   "title": "Range and standard deviation",
   "skills": "10.2",
   "topic": "Describing data",
   "uses": [
    2
   ],
   "goal": "Describe how spread out the data are, with the range and with the standard deviation from a calculator.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c9-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two machines fill bottles. For both, the mean volume is $500$ ml. The standard deviation is $2$ ml for Machine A and $9$ ml for Machine B. What does this say?",
     "opts": [
      {
       "t": "Volumes from Machine B are typically farther from $500$ ml.",
       "fb": "The standard deviation is a typical distance from the mean.",
       "ok": true
      },
      {
       "t": "Machine B fills more on average.",
       "fb": "The means are equal.",
       "ok": false,
       "y": "Read a larger standard deviation as a larger center."
      },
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
     "id": "c9-p3-m2",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which set of values has the greatest standard deviation? No calculation is needed.",
     "opts": [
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
      },
      {
       "t": "$4, \\; 4, \\; 5, \\; 5, \\; 6, \\; 6$",
       "fb": "All values are close to $5$.",
       "ok": false,
       "y": "Looked at the pattern, not at the distances."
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
     "id": "c9-p3-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does the standard deviation measure?",
     "opts": [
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
      },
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
     "id": "c9-p3-f1",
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
     "id": "c9-p3-f2",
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
     "id": "c9-p3-f3",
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
   "n": 4,
   "title": "Changing every value",
   "skills": "10.3",
   "topic": "Describing data",
   "uses": [
    2,
    3
   ],
   "goal": "Say what happens to the center and the spread when every value goes up by the same amount or is multiplied by the same number.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c9-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A shop raises the price of every item by $20$ baht. Which statistics of the prices change?",
     "opts": [
      {
       "t": "None of them, because every price changes equally",
       "fb": "A typical price is now higher.",
       "ok": false,
       "y": "Saw that the gaps stay the same and applied it to the center too."
      },
      {
       "t": "All of them",
       "fb": "Think about the gaps between the prices.",
       "ok": false,
       "y": "Assumed that any change in the values changes the spread."
      },
      {
       "t": "The range and the standard deviation, but not the mean or the median",
       "fb": "The prices are higher now.",
       "ok": false,
       "y": "Swapped the effect on center and on spread."
      },
      {
       "t": "The mean and the median, but not the range or the standard deviation",
       "fb": "All prices slide up together.",
       "ok": true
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
     "id": "c9-p4-m2",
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
      },
      {
       "t": "$14$ minutes",
       "fb": "The longest and the shortest time both grow by $3$.",
       "ok": true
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
     "id": "c9-p4-m3",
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
       "t": "Both stay the same.",
       "fb": "The values are now smaller.",
       "ok": false,
       "y": "Thought that a change to every value has no effect."
      },
      {
       "t": "Both are cut in half.",
       "fb": "The prices and the gaps between them are all halved.",
       "ok": true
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
     "id": "c9-p4-f1",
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
     "id": "c9-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two changes to the prices",
     "stem": "The prices in a snack shop have mean $40$ baht, median $35$ baht, range $60$ baht and standard deviation $15$ baht.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "On Monday every price is doubled. Find the new mean and the new range.",
       "sol": [
        {
         "p": "Every value is multiplied by $2$, so the center and all the gaps are multiplied by $2$ too."
        },
        {
         "w": "mean $= 2 \\times 40 = 80$ baht",
         "r": "The center is multiplied.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a constant",
           "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
           "constant $2$, mean $40$"
          ]
         ],
         "y": "Every value and every gap between values is stretched by the same factor."
        },
        {
         "w": "range $= 2 \\times 60 = 120$ baht",
         "r": "The gap between the lowest and the highest price is multiplied.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a constant",
           "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
           "constant $2$, range $60$"
          ]
         ],
         "y": "Every value and every gap between values is stretched by the same factor."
        },
        {
         "k": "Take the prices $10$ and $70$, with gap $60$. Doubled they are $20$ and $140$, with gap $120$."
        }
       ],
       "ans": "Mean $80$ baht, range $120$ baht"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Another shop has the same four values at the start. It adds $5$ baht to every price. Find its new median and its new standard deviation.",
       "sol": [
        {
         "p": "Adding moves every value by the same amount. The gaps stay the same."
        },
        {
         "w": "median $= 35 + 5 = 40$ baht",
         "r": "The center moves up by $5$.",
         "m": "A1",
         "rules": [
          [
           "Adding a constant",
           "center and position measures change by $c$; range, IQR and SD do not change",
           "constant $5$, median $35$"
          ]
         ],
         "y": "Every value slides the same distance, so the gaps between values stay the same."
        },
        {
         "w": "standard deviation $= 15$ baht",
         "r": "The distances from the mean do not change.",
         "m": "A1",
         "rules": [
          [
           "Adding a constant",
           "center and position measures change by $c$; range, IQR and SD do not change",
           "the spread stays the same"
          ]
         ],
         "y": "Every value slides the same distance, so the gaps between values stay the same."
        },
        {
         "k": "The prices $20, 35, 50$ become $25, 40, 55$. The gaps are still $15$."
        }
       ],
       "ans": "Median $40$ baht, standard deviation $15$ baht"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "In which shop did the prices become more spread out?",
       "sol": [
        {
         "p": "Compare the measures of spread before and after the change."
        },
        {
         "w": "The first shop, where the prices were doubled",
         "r": "Its range went from $60$ to $120$ baht. In the second shop it stayed at $60$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a constant",
           "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
           "the spread grows with the constant"
          ]
         ],
         "y": "Every value and every gap between values is stretched by the same factor."
        },
        {
         "k": "The standard deviation in the first shop is now $30$ baht, twice as large as in the second shop."
        }
       ],
       "ans": "The first shop"
      }
     ],
     "marks": 5
    },
    {
     "id": "c9-p4-f3",
     "type": "frq",
     "level": "Advanced",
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
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Making box plots",
   "skills": "10.4",
   "topic": "Displays of data",
   "uses": [
    2
   ],
   "goal": "Find the five-number summary, then draw the box plot.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c9-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "You have $15$ values in the order in which they were measured. You want the five-number summary. What do you do first?",
     "opts": [
      {
       "t": "Take the 8th value in the list",
       "fb": "This is the median only if the list is in order.",
       "ok": false,
       "y": "Skipped the ordering."
      },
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
     "id": "c9-p5-m2",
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
       "t": "$9$",
       "fb": "$Q_1 = 5.5$ and $Q_3 = 14.5$.",
       "ok": true
      },
      {
       "t": "$14.5$",
       "fb": "$Q_1$ must be subtracted.",
       "ok": false,
       "y": "Stopped after finding $Q_3$."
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
     "id": "c9-p5-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which five numbers do you need to draw a box plot?",
     "opts": [
      {
       "t": "The five smallest values",
       "fb": "The plot must show all of the data, up to the largest value.",
       "ok": false,
       "y": "Took \"five numbers\" as the first five."
      },
      {
       "t": "The mean, the median, the mode, the range and the number of values",
       "fb": "The mean, the mode and the number of values are not shown on a box plot.",
       "ok": false,
       "y": "Mixed up the five-number summary with a list of all measures."
      },
      {
       "t": "The smallest value, $Q_1$, the median, $Q_3$ and the largest value",
       "fb": "They give the ends of the whiskers, the ends of the box and the line inside it.",
       "ok": true
      },
      {
       "t": "$Q_1$, the mean, $Q_3$, the range and the standard deviation",
       "fb": "The line in the box is the median, not the mean.",
       "ok": false,
       "y": "Mixed up the mean and the median."
      }
     ],
     "sol": [
      {
       "p": "Think of the parts of the picture: two whisker ends, two box ends and one line."
      },
      {
       "w": "Smallest $2$, $Q_1 = 6$, median $9$, $Q_3 = 13$, largest $18$",
       "r": "An example of the five numbers.",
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
       "f": "[[boxplot 0 20 2 | 2 6 9 13 18 | xl Value]]",
       "c": "Each number gives one vertical mark."
      },
      {
       "k": "The picture has exactly five vertical marks, one for each number."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p5-f1",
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
     "id": "c9-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Basketball points",
     "stem": "A player scores these points in $11$ games.\n$$12, \\; 7, \\; 15, \\; 9, \\; 21, \\; 12, \\; 4, \\; 17, \\; 10, \\; 14, \\; 8$$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the five-number summary.",
       "sol": [
        {
         "p": "Put the values in order first. With $11$ values, the median is the $6$th value."
        },
        {
         "w": "$4, 7, 8, 9, 10, 12, 12, 14, 15, 17, 21$",
         "r": "Write the values from smallest to largest.",
         "m": "M1"
        },
        {
         "w": "median $= 12$",
         "r": "There are five values on each side of the $6$th value.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           "$6$th of $11$ values"
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "w": "$4, \\; 8, \\; 12, \\; 15, \\; 21$",
         "r": "$Q_1$ is the middle of the lower five values, and $Q_3$ is the middle of the upper five.",
         "m": "A1",
         "rules": [
          [
           "Quartiles",
           "$Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half; leave out the middle value when $n$ is odd",
           "lower half $4, 7, 8, 9, 10$; upper half $12, 14, 15, 17, 21$"
          ]
         ],
         "y": "The median cuts the ordered data in two, and each half is cut in two again."
        },
        {
         "k": "Two values are below $Q_1$, two are between $Q_1$ and the median, two are between the median and $Q_3$, and two are above $Q_3$."
        }
       ],
       "ans": "$4, \\; 8, \\; 12, \\; 15, \\; 21$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Draw a box plot. There are no outliers.",
       "sol": [
        {
         "p": "Choose a scale that fits all the values. Then draw the box, the line and the whiskers."
        },
        {
         "w": "box from $8$ to $15$ with a line at $12$",
         "r": "The box goes from $Q_1$ to $Q_3$.",
         "m": "M1",
         "rules": [
          [
           "Boxplot",
           "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
           "$Q_1 = 8$, median $12$, $Q_3 = 15$"
          ]
         ],
         "y": "It draws the five-number summary, so each part holds about a quarter of the data."
        },
        {
         "w": "[[boxplot 0 24 2 | 4 8 12 15 21 | xl Points]]",
         "r": "Draw the whiskers to $4$ and $21$.",
         "m": "A1"
        },
        {
         "k": "The box covers $15 - 8 = 7$ points, and the whole plot covers $21 - 4 = 17$ points."
        }
       ],
       "ans": "Box $8$ to $15$ with a line at $12$, whiskers to $4$ and $21$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c9-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the hidden values",
     "stem": "Seven whole numbers in order are $5, \\; a, \\; 11, \\; b, \\; 17, \\; 20, \\; c$. The box plot shows them.\n\n[[boxplot 0 28 4 | 5 8 14 20 26 | xl Value]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $a$, $b$ and $c$.",
       "sol": [
        {
         "p": "Match each unknown with one of the five numbers of the plot. With $7$ values, the $2$nd, $4$th and $6$th values are $Q_1$, the median and $Q_3$."
        },
        {
         "w": "$a = 8$",
         "r": "The $2$nd value is $Q_1$, the left end of the box.",
         "m": "A1",
         "rules": [
          [
           "Quartiles",
           "$Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half; leave out the middle value when $n$ is odd",
           "lower half $5, a, 11$"
          ]
         ],
         "y": "The median cuts the ordered data in two, and each half is cut in two again."
        },
        {
         "w": "$b = 14$",
         "r": "The $4$th value is the median, the line in the box.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           "$4$th of $7$ values"
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "w": "$c = 26$",
         "r": "The last value is the end of the right whisker.",
         "m": "A1",
         "rules": [
          [
           "Five-number summary",
           "smallest, lower quartile, median, upper quartile, largest",
           "largest value $26$"
          ]
         ],
         "y": "The three cuts split the ordered data into four parts with about a quarter in each."
        },
        {
         "k": "The list $5, 8, 11, 14, 17, 20, 26$ is in order, and its $6$th value is $20$, the right end of the box."
        }
       ],
       "ans": "$a = 8$, $b = 14$, $c = 26$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the range and the interquartile range.",
       "sol": [
        {
         "p": "The range is the width of the whole plot. The interquartile range is the width of the box."
        },
        {
         "w": "range $= 26 - 5 = 21$",
         "r": "Largest minus smallest.",
         "m": "A1",
         "rules": [
          [
           "Range",
           "largest value $-$ smallest value",
           "$26$ and $5$"
          ]
         ],
         "y": "It is the whole width covered by the data."
        },
        {
         "w": "interquartile range $= 20 - 8 = 12$",
         "r": "Right end of the box minus left end.",
         "m": "A1",
         "rules": [
          [
           "Interquartile range",
           "$\\text{IQR} = Q_3 - Q_1$",
           "$Q_1 = 8$, $Q_3 = 20$"
          ]
         ],
         "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
        },
        {
         "k": "The box is a part of the plot, so $12$ must be less than $21$, and it is."
        }
       ],
       "ans": "Range $21$, interquartile range $12$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The $17$ is changed to $15$. How does the box plot change? Explain.",
       "sol": [
        {
         "p": "Ask which of the five numbers uses this value."
        },
        {
         "w": "The $5$th value is still between the median $14$ and $Q_3 = 20$",
         "r": "The order of the list stays the same.",
         "m": "R1",
         "rules": [
          [
           "Five-number summary",
           "smallest, lower quartile, median, upper quartile, largest",
           "it uses the $1$st, $2$nd, $4$th, $6$th and $7$th values"
          ]
         ],
         "y": "The three cuts split the ordered data into four parts with about a quarter in each."
        },
        {
         "w": "The box plot does not change",
         "r": "None of the five numbers changes.",
         "m": "A1"
        },
        {
         "k": "The new list $5, 8, 11, 14, 15, 20, 26$ gives $5, 8, 14, 20, 26$ again."
        }
       ],
       "ans": "It does not change"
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
   "title": "Reading and comparing box plots",
   "skills": "10.5, 10.6",
   "topic": "Displays of data",
   "uses": [
    5
   ],
   "goal": "Read the five numbers and the quarters from a box plot, and compare two groups with their centers and spreads.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c9-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The boxplot shows the lengths of $80$ phone calls.\n\n[[boxplot 0 36 4 | 2 6 10 18 32 | Calls | xl Length (min)]]\n\nAbout how many of the calls were between $10$ and $18$ minutes long?",
     "opts": [
      {
       "t": "$40$",
       "fb": "Half of the calls are in the whole box, from $6$ to $18$.",
       "ok": false,
       "y": "Used the whole box."
      },
      {
       "t": "$8$",
       "fb": "This is the width of that part of the box.",
       "ok": false,
       "y": "Read a distance as a number of calls."
      },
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
     "id": "c9-p6-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The boxplots show the battery life of two phone models.\n\n[[boxplot 6 22 2 | 8 11 12 14 17 | Model X | 9 13 15 18 21 | Model Y | xl Battery life (hours)]]\n\nWhich statement is supported?",
     "opts": [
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
      },
      {
       "t": "More phones of Model Y were tested.",
       "fb": "A boxplot does not show the number of values.",
       "ok": false,
       "y": "Took a longer box as more data."
      },
      {
       "t": "Model X has greater variability.",
       "fb": "Its box and its range are narrower.",
       "ok": false,
       "y": "Compared the variability the wrong way around."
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
     "id": "c9-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A box plot has a short left whisker and a long right whisker. A student says, \"There are more values in the right whisker.\" What is wrong?",
     "opts": [
      {
       "t": "The right whisker holds fewer values.",
       "fb": "Both whiskers hold about the same number.",
       "ok": false,
       "y": "Reversed the wrong idea."
      },
      {
       "t": "Each whisker holds about a quarter of the data. A long whisker means the values are more spread out.",
       "fb": "Length shows spread, not the number of values.",
       "ok": true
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
     "id": "c9-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Time on homework",
     "stem": "The box plot shows the time that $60$ students spent on homework one evening.\n\n[[boxplot 0 110 10 | 10 30 45 65 100 | xl Time (min)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write down the median, and find the interquartile range.",
       "sol": [
        {
         "p": "The line in the box is the median. The interquartile range is the width of the box."
        },
        {
         "w": "median $= 45$ minutes",
         "r": "Read the line inside the box.",
         "m": "A1",
         "rules": [
          [
           "Boxplot",
           "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
           "the line in the box"
          ]
         ],
         "y": "It draws the five-number summary, so each part holds about a quarter of the data."
        },
        {
         "w": "interquartile range $= 65 - 30 = 35$ minutes",
         "r": "Subtract the two ends of the box.",
         "m": "A1",
         "rules": [
          [
           "Interquartile range",
           "$\\text{IQR} = Q_3 - Q_1$",
           "$Q_1 = 30$, $Q_3 = 65$"
          ]
         ],
         "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
        },
        {
         "k": "The median lies between the two ends of the box, $30$ and $65$, as it must."
        }
       ],
       "ans": "Median $45$ minutes, interquartile range $35$ minutes"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What percent of the students spent less than $30$ minutes? About how many students is this?",
       "sol": [
        {
         "p": "Each whisker and each part of the box holds about a quarter of the values. $30$ is the left end of the box."
        },
        {
         "w": "about $25\\%$",
         "r": "The left whisker, from $10$ to $30$, holds a quarter of the values.",
         "m": "A1",
         "rules": [
          [
           "Five-number summary",
           "smallest, lower quartile, median, upper quartile, largest",
           "below $Q_1 = 30$"
          ]
         ],
         "y": "The three cuts split the ordered data into four parts with about a quarter in each."
        },
        {
         "w": "$0.25 \\times 60 = 15$ students",
         "r": "Take $25\\%$ of $60$.",
         "m": "A1"
        },
        {
         "k": "The four parts have about $15$ students each, and $4 \\times 15 = 60$."
        }
       ],
       "ans": "About $25\\%$, or about $15$ students"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "What percent of the students spent more than $45$ minutes?",
       "sol": [
        {
         "p": "$45$ is the median, so half of the values are on each side."
        },
        {
         "w": "about $50\\%$",
         "r": "The right part of the box and the right whisker, $25\\%$ each.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           "$45$ minutes"
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "k": "The other half of the students, $50\\%$, spent less than $45$ minutes. The two halves make $100\\%$."
        }
       ],
       "ans": "About $50\\%$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c9-p6-f2",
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
     "id": "c9-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "What must be true",
     "stem": "The box plot shows the ages of the $40$ members of a choir. All the ages are different.\n\n[[boxplot 0 70 10 | 10 24 30 42 60 | Choir | xl Age (years)]]\n\nSay if each statement must be true, must be false, or if you cannot tell. Give a reason.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "\"$10$ members are older than $42$.\"",
       "sol": [
        {
         "p": "$42$ is the upper quartile. Think about the part of the data above it."
        },
        {
         "w": "About $25\\%$ of the values are above $Q_3$, and $25\\%$ of $40$ is $10$",
         "r": "Each part holds a quarter.",
         "m": "M1",
         "rules": [
          [
           "Boxplot",
           "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
           "$Q_3 = 42$, $40$ members"
          ]
         ],
         "y": "It draws the five-number summary, so each part holds about a quarter of the data."
        },
        {
         "w": "It must be true",
         "r": "$42$ is halfway between the $30$th and the $31$st age.",
         "m": "A1"
        },
        {
         "k": "The $40$ ages split into $10$, $10$, $10$ and $10$, because no two ages are equal."
        }
       ],
       "ans": "Must be true"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "\"More members are between $42$ and $60$ than between $24$ and $30$.\"",
       "sol": [
        {
         "p": "Compare how much of the data is in each part, not how long the part looks."
        },
        {
         "w": "Both parts hold a quarter of the members",
         "r": "$10$ in each.",
         "m": "M1",
         "rules": [
          [
           "Boxplot",
           "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
           "$24$ to $30$ and $42$ to $60$"
          ]
         ],
         "y": "It draws the five-number summary, so each part holds about a quarter of the data."
        },
        {
         "w": "It must be false",
         "r": "The longer part is only more spread out.",
         "m": "A1"
        },
        {
         "k": "The lengths are $18$ and $6$ years, but the numbers of members are equal."
        }
       ],
       "ans": "Must be false"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "\"The mean age is $30$.\"",
       "sol": [
        {
         "p": "Which measures can you read from a box plot? The mean is not one of them."
        },
        {
         "w": "$30$ is the median",
         "r": "The line inside the box.",
         "m": "M1",
         "rules": [
          [
           "Five-number summary",
           "smallest, lower quartile, median, upper quartile, largest",
           "minimum, $Q_1$, median, $Q_3$, maximum"
          ]
         ],
         "y": "The three cuts split the ordered data into four parts with about a quarter in each."
        },
        {
         "w": "You cannot tell",
         "r": "The mean needs all the ages.",
         "m": "A1"
        },
        {
         "k": "The right side is more spread out, so the mean is probably more than $30$, but the plot does not prove it."
        }
       ],
       "ans": "Cannot tell"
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
   "title": "Histograms, dot plots and shape",
   "skills": "10.7, 10.9",
   "topic": "Displays of data",
   "uses": [
    2
   ],
   "goal": "Read a histogram or a dot plot, name its shape, and compare two distributions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c9-p7-m1",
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
       "t": "A histogram shows every single value.",
       "fb": "The values are grouped, so single values are lost.",
       "ok": false,
       "y": "Mixed it up with a dotplot."
      },
      {
       "t": "A histogram shows intervals of a number scale, so its bars touch.",
       "fb": "The scale continues from bar to bar.",
       "ok": true
      },
      {
       "t": "A histogram always has bars of the same height.",
       "fb": "The heights show how many values are in each interval.",
       "ok": false,
       "y": "Mixed up equal widths with equal heights."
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
     "id": "c9-p7-m2",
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
       "t": "You cannot tell from a graph.",
       "fb": "The shape shows which one is greater.",
       "ok": false,
       "y": "Thought that exact values are needed."
      },
      {
       "t": "The mean is greater than the median.",
       "fb": "The long tail on the right pulls the mean up.",
       "ok": true
      },
      {
       "t": "They are equal.",
       "fb": "They are about equal only when the shape is symmetric.",
       "ok": false,
       "y": "Did not use the shape."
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
     "id": "c9-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The dotplot shows the time that $16$ customers waited for a table.\n\n[[dotplot 0 16 2 | 1x3 2x4 3x3 4x2 5 7 10 15 | xl Waiting time (min)]]\n\nWhat is the shape of the distribution?",
     "opts": [
      {
       "t": "Skewed left",
       "fb": "Name the side with the tail, not the side with the peak.",
       "ok": false,
       "y": "Named the side where most dots are."
      },
      {
       "t": "Skewed right",
       "fb": "The long tail is on the right.",
       "ok": true
      },
      {
       "t": "Uniform",
       "fb": "The columns have different heights.",
       "ok": false,
       "y": "Mixed up the shapes."
      },
      {
       "t": "Roughly symmetric",
       "fb": "The two sides do not match.",
       "ok": false,
       "y": "Did not see the long tail."
      }
     ],
     "sol": [
      {
       "p": "Find where most of the dots are, then see on which side the values stretch out far."
      },
      {
       "w": "Most dots are between $1$ and $4$, and the tail goes up to $15$",
       "r": "Look for the long tail.",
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
       "k": "From the tallest column at $2$, the values reach only $1$ to the left but $13$ to the right."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p7-f1",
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
     "id": "c9-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Morning and evening trains",
     "stem": "The dotplots show how many minutes late $20$ trains were, $10$ in the morning and $10$ in the evening.\n\n[[dotplot 0 12 1 | 0 1x3 2x3 3x2 4 | Morning | 1 3 4x2 5 6x2 8 9 11 | Evening | xl Minutes late]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Compare the centers of the two distributions.",
       "sol": [
        {
         "p": "Find the median of each group of $10$, halfway between the 5th and 6th dots."
        },
        {
         "w": "Morning: $2$ minutes, evening: $5.5$ minutes",
         "r": "Count in from the left.",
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
         "w": "The typical delay is greater in the evening than in the morning",
         "r": "Compare in context.",
         "m": "A1"
        },
        {
         "k": "Only one morning train was $4$ or more minutes late, but $8$ evening trains were."
        }
       ],
       "ans": "The median delay is greater in the evening ($5.5$ min) than in the morning ($2$ min)"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Compare the variability.",
       "sol": [
        {
         "p": "See how far the dots stretch in each graph."
        },
        {
         "w": "Morning: from $0$ to $4$, evening: from $1$ to $11$",
         "r": "Find the range, $4$ and $10$ minutes.",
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
         "w": "The delays vary more in the evening",
         "r": "Compare in context.",
         "m": "A1"
        },
        {
         "k": "The evening dots are spread over the whole scale while the morning dots form a tight group."
        }
       ],
       "ans": "The delays vary more in the evening (range $10$ min) than in the morning (range $4$ min)"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Which trains would you choose if you must not be more than $5$ minutes late? Give a reason from the graph.",
       "sol": [
        {
         "p": "Count the trains that would fail in each group."
        },
        {
         "w": "Morning, because none of the $10$ trains was more than $5$ minutes late, but $5$ evening trains were",
         "r": "Use the counts.",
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
         "k": "The evening trains over $5$ minutes are at $6$, $6$, $8$, $9$ and $11$."
        }
       ],
       "ans": "Morning trains: $0$ of $10$ were over $5$ minutes late, compared with $5$ of $10$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c9-p7-f3",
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
   "n": 8,
   "title": "Two-way tables",
   "skills": "10.10, 10.11",
   "topic": "Two variables",
   "uses": [
    1
   ],
   "goal": "Complete a two-way table, and find the marginal frequencies: the totals at the end of each row and column.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c9-p8-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "A two-way table shows which of $60$ people have a car and which have a bike. $25$ have a car, $32$ have a bike and $9$ have both. How do you find the number with a car but no bike?",
     "opts": [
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
      },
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
     "id": "c9-p8-m2",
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
      },
      {
       "t": "$29$",
       "fb": "The $6$ people who play both were counted two times.",
       "ok": true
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
     "id": "c9-p8-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The table shows how $70$ people drink their coffee.\n\n| ¦ Sugar ¦ No sugar ¦ Total\n| Milk ¦ $26$ ¦ $16$ ¦ $42$\n| No milk ¦ $9$ ¦ $19$ ¦ $28$\n| Total ¦ $35$ ¦ $35$ ¦ $70$\n\nWhich number is a marginal frequency?",
     "opts": [
      {
       "t": "$9$",
       "fb": "This is one cell inside the table.",
       "ok": false,
       "y": "Mixed up a cell with a total."
      },
      {
       "t": "$42$",
       "fb": "It is the total of the first row.",
       "ok": true
      },
      {
       "t": "$26$",
       "fb": "This is a joint frequency: people with milk **and** sugar.",
       "ok": false,
       "y": "Mixed up a cell with a total."
      },
      {
       "t": "$19$",
       "fb": "This is a joint frequency: no milk **and** no sugar.",
       "ok": false,
       "y": "Mixed up a cell with a total."
      }
     ],
     "sol": [
      {
       "p": "\"Marginal\" comes from \"margin\", the edge of the table. Look for the totals."
      },
      {
       "w": "$26 + 16 = 42$",
       "r": "Everyone who takes milk, with or without sugar.",
       "rules": [
        [
         "Two-way table totals",
         "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
         "$26$ and $16$"
        ]
       ],
       "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
      },
      {
       "k": "The two row totals add to the grand total: $42 + 28 = 70$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p8-f1",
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
     "id": "c9-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A trip vote",
     "stem": "A school asks $150$ students which trip they want, the beach or the mountains. There are $84$ students in Grade 9 and the rest are in Grade 10. $50$ of the Grade 9 students want the beach. In total, $88$ students want the beach.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Make a two-way table with totals.",
       "sol": [
        {
         "p": "Put the four given numbers in the table first. Then fill each row and column with a subtraction."
        },
        {
         "w": "Grade 9, mountains: $84 - 50 = 34$",
         "r": "Use the total of Grade 9.",
         "m": "M1",
         "rules": [
          [
           "Two-way table totals",
           "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
           "row total $84$, cell $50$"
          ]
         ],
         "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
        },
        {
         "w": "Grade 10: $150 - 84 = 66$ in total",
         "r": "Use the grand total.",
         "m": "M1",
         "rules": [
          [
           "Two-way table totals",
           "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
           "grand total $150$, row total $84$"
          ]
         ],
         "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
        },
        {
         "w": "Grade 10, beach: $88 - 50 = 38$",
         "r": "Use the total of the beach column.",
         "m": "A1",
         "rules": [
          [
           "Two-way table totals",
           "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
           "column total $88$, cell $50$"
          ]
         ],
         "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
        },
        {
         "w": "Grade 10, mountains: $66 - 38 = 28$; mountains in total: $150 - 88 = 62$",
         "r": "Fill the last two cells.",
         "m": "A1",
         "rules": [
          [
           "Two-way table totals",
           "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
           "row total $66$, column total $88$"
          ]
         ],
         "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
        },
        {
         "f": "| ¦ Beach ¦ Mountains ¦ Total\n| Grade 9 ¦ $50$ ¦ $34$ ¦ $84$\n| Grade 10 ¦ $38$ ¦ $28$ ¦ $66$\n| Total ¦ $88$ ¦ $62$ ¦ $150$",
         "c": ""
        },
        {
         "k": "The mountains column gives the same total: $34 + 28 = 62$."
        }
       ],
       "ans": "Grade 9: $50, 34, 84$. Grade 10: $38, 28, 66$. Total: $88, 62, 150$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write down the marginal frequency for the mountains.",
       "sol": [
        {
         "p": "Marginal frequencies are the totals at the edge of the table."
        },
        {
         "w": "$62$",
         "r": "Read the total of the mountains column.",
         "m": "A1",
         "rules": [
          [
           "Two-way table totals",
           "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
           "$34 + 28$"
          ]
         ],
         "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
        },
        {
         "k": "$62$ and $88$ are the two column totals, and they add to $150$."
        }
       ],
       "ans": "$62$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "How many students are in Grade 10 **and** want the beach?",
       "sol": [
        {
         "p": "\"And\" means one cell inside the table."
        },
        {
         "w": "$38$",
         "r": "Read the cell in the Grade 10 row and the beach column.",
         "m": "A1",
         "rules": [
          [
           "Two-way table totals",
           "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
           "$88 - 50$"
          ]
         ],
         "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
        },
        {
         "k": "With the Grade 9 students, $50 + 38$ gives the beach total $88$."
        }
       ],
       "ans": "$38$ students"
      }
     ],
     "marks": 6
    },
    {
     "id": "c9-p8-f3",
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
   "n": 9,
   "title": "Relative and conditional frequencies",
   "skills": "10.12",
   "topic": "Two variables",
   "uses": [
    8
   ],
   "goal": "Change the counts in a two-way table to percents of the whole group, or of one row or column.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c9-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A two-way table shows year level and lunch choice for all students in a school. Which question asks for a conditional relative frequency?",
     "opts": [
      {
       "t": "What percent of the students bring lunch from home?",
       "fb": "The year level is not used.",
       "ok": false,
       "y": "Chose a percent from the margin of the table."
      },
      {
       "t": "What percent of the students are in Grade 12 and bring lunch from home?",
       "fb": "Everyone in the school is counted.",
       "ok": false,
       "y": "Took \"and\" as a condition."
      },
      {
       "t": "How many Grade 12 students bring lunch from home?",
       "fb": "This asks for a count.",
       "ok": false,
       "y": "Chose a frequency, not a relative frequency."
      },
      {
       "t": "What percent of the Grade 12 students bring lunch from home?",
       "fb": "Only one group, Grade 12, is counted.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Look at the group that each percent is \"of\". A condition cuts the whole school down to one row or one column."
      },
      {
       "w": "\"Of the Grade 12 students\" makes Grade 12 the only group in the denominator",
       "r": "Find the group after the word \"of\".",
       "rules": [
        [
         "Conditional relative frequency",
         "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
         ""
        ]
       ],
       "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
      },
      {
       "k": "In the first two questions the same students are on top of the fraction, but the denominators are different."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p9-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The table shows how $200$ students travel to school.\n\n| ¦ School bus ¦ Other ¦ Total\n| Grade 9 ¦ $54$ ¦ $66$ ¦ $120$\n| Grade 11 ¦ $28$ ¦ $52$ ¦ $80$\n| Total ¦ $82$ ¦ $118$ ¦ $200$\n\nWhat percent of the Grade 11 students take the school bus?",
     "opts": [
      {
       "t": "$14\\%$",
       "fb": "This is a percent of all $200$ students.",
       "ok": false,
       "y": "Divided by the grand total."
      },
      {
       "t": "$34.1\\%$",
       "fb": "This is the percent of bus students who are in Grade 11.",
       "ok": false,
       "y": "Divided by the column total, so the condition was turned around."
      },
      {
       "t": "$35\\%$",
       "fb": "Use the $80$ students in Grade 11.",
       "ok": true
      },
      {
       "t": "$41\\%$",
       "fb": "This is for all students.",
       "ok": false,
       "y": "Used the total for the bus instead of one row."
      }
     ],
     "sol": [
      {
       "p": "The words \"of the Grade 11 students\" choose the row, and that row's total is the denominator."
      },
      {
       "w": "$\\dfrac{28}{80} = 0.35 = 35\\%$",
       "r": "Divide the bus students in Grade 11 by all of Grade 11.",
       "rules": [
        [
         "Conditional relative frequency",
         "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
         "$28$ out of $80$"
        ]
       ],
       "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
      },
      {
       "k": "The other $52$ students make $65\\%$, and $35\\% + 65\\% = 100\\%$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p9-m3",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The table shows the results of $250$ customers' visits to a phone shop.\n\n| ¦ Bought ¦ Did not buy\n| Weekday ¦ $48$ ¦ $72$\n| Weekend ¦ $78$ ¦ $52$\n\nWhich value is the joint relative frequency of a weekend visit and buying?",
     "opts": [
      {
       "t": "$0.619$",
       "fb": "This is the share of buyers who came on a weekend.",
       "ok": false,
       "y": "Divided by the total of the \"Bought\" column."
      },
      {
       "t": "$0.312$",
       "fb": "$78$ of all $250$ visits.",
       "ok": true
      },
      {
       "t": "$0.6$",
       "fb": "This is the share of weekend visits that led to buying.",
       "ok": false,
       "y": "Found the conditional relative frequency."
      },
      {
       "t": "$0.52$",
       "fb": "This is the share of all visits that were on a weekend.",
       "ok": false,
       "y": "Used the row total, a marginal relative frequency."
      }
     ],
     "sol": [
      {
       "p": "\"Joint\" means that both descriptions hold, measured out of everyone in the table."
      },
      {
       "w": "$\\dfrac{78}{250} = 0.312$",
       "r": "Divide the weekend and bought cell by the grand total.",
       "rules": [
        [
         "Joint relative frequency",
         "$\\dfrac{\\text{one cell}}{\\text{grand total}}$",
         "$78$ out of $250$"
        ]
       ],
       "y": "Both descriptions must be true, and everyone in the table could have been chosen."
      },
      {
       "k": "The four cells give $0.192$, $0.288$, $0.312$ and $0.208$, which add to $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Sports and music",
     "stem": "A school asks $150$ students about two clubs.\n\n| ¦ Music club ¦ No music club ¦ Total\n| Sports team ¦ $18$ ¦ $42$ ¦ $60$\n| No sports team ¦ $36$ ¦ $54$ ¦ $90$\n| Total ¦ $54$ ¦ $96$ ¦ $150$\n\nGive each answer as a percent.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "What percent of the students are in the music club?",
       "sol": [
        {
         "p": "This question is about all students and only one variable, so it needs a total from the margin."
        },
        {
         "w": "$\\dfrac{54}{150} = 36\\%$",
         "r": "Divide the music column total by the grand total.",
         "m": "A1",
         "rules": [
          [
           "Marginal relative frequency",
           "$\\dfrac{\\text{row or column total}}{\\text{grand total}}$",
           "$54$ out of $150$"
          ]
         ],
         "y": "It uses only the margins of the table, so the other variable is ignored."
        },
        {
         "k": "A third of $150$ is $50$, so a little more than $33\\%$ is right."
        }
       ],
       "ans": "$36\\%$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What percent of the students are on a sports team and in the music club?",
       "sol": [
        {
         "p": "Both facts must be true, and the percent is of all students."
        },
        {
         "w": "$\\dfrac{18}{150} = 12\\%$",
         "r": "Use the cell where the row and the column meet.",
         "m": "A1",
         "rules": [
          [
           "Joint relative frequency",
           "$\\dfrac{\\text{one cell}}{\\text{grand total}}$",
           "$18$ out of $150$"
          ]
         ],
         "y": "Both descriptions must be true, and everyone in the table could have been chosen."
        },
        {
         "k": "This must be smaller than the $36\\%$ for the whole music club, and it is."
        }
       ],
       "ans": "$12\\%$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "What percent of the students on a sports team are in the music club?",
       "sol": [
        {
         "p": "Now only the $60$ students on a sports team count."
        },
        {
         "w": "$\\dfrac{18}{60}$",
         "r": "Put the row total on the bottom.",
         "m": "M1",
         "rules": [
          [
           "Conditional relative frequency",
           "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
           "$18$ out of $60$"
          ]
         ],
         "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
        },
        {
         "w": "$= 30\\%$",
         "r": "Change to a percent.",
         "m": "A1"
        },
        {
         "k": "The other $42$ of the $60$ are $70\\%$ of the team players."
        }
       ],
       "ans": "$30\\%$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c9-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Glasses and gaming",
     "stem": "In a group of $240$ students, $96$ wear glasses. Of the students with glasses, $60$ play video games every day. Of the students without glasses, $54$ play every day.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Complete the two-way table.\n\n| ¦ Plays every day ¦ Does not ¦ Total\n| Glasses ¦ ¦ ¦\n| No glasses ¦ ¦ ¦\n| Total ¦ ¦ ¦ $240$",
       "sol": [
        {
         "p": "Write in the numbers from the text first. Every other cell then comes from a subtraction or an addition."
        },
        {
         "w": "No glasses: $240 - 96 = 144$",
         "r": "Find the second row total.",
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
         "w": "$96 - 60 = 36$ and $144 - 54 = 90$",
         "r": "Fill in the students who do not play every day.",
         "m": "M1"
        },
        {
         "w": "Columns: $60 + 54 = 114$ and $36 + 90 = 126$",
         "r": "Add down each column.",
         "m": "A1"
        },
        {
         "f": "| ¦ Plays every day ¦ Does not ¦ Total\n| Glasses ¦ $60$ ¦ $36$ ¦ $96$\n| No glasses ¦ $54$ ¦ $90$ ¦ $144$\n| Total ¦ $114$ ¦ $126$ ¦ $240$",
         "c": ""
        },
        {
         "k": "The column totals agree with the grand total: $114 + 126 = 240$."
        }
       ],
       "ans": "Glasses $60, 36$; no glasses $54, 90$; totals $114, 126$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Compare the percent of daily players among students with and without glasses.",
       "sol": [
        {
         "p": "The two groups have different sizes, so change each count into a percent of its own row."
        },
        {
         "w": "$\\dfrac{60}{96} = 62.5\\%$",
         "r": "Find the percent for students with glasses.",
         "m": "M1",
         "rules": [
          [
           "Conditional relative frequency",
           "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
           "$60$ out of $96$, then $54$ out of $144$"
          ]
         ],
         "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
        },
        {
         "w": "$\\dfrac{54}{144} = 37.5\\%$",
         "r": "Do the same for students without glasses.",
         "m": "A1"
        },
        {
         "w": "A greater percent of the students with glasses play every day, $62.5\\%$ compared with $37.5\\%$",
         "r": "Compare the groups in context.",
         "m": "A1"
        },
        {
         "k": "For the whole group it is $\\dfrac{114}{240} = 47.5\\%$, which lies between the two."
        }
       ],
       "ans": "$62.5\\%$ with glasses, greater than $37.5\\%$ without"
      }
     ],
     "marks": 6
    },
    {
     "id": "c9-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Streaming and age",
     "stem": "A company asks $400$ customers which kind of show they watch most. Give rounded answers to $1$ decimal place, as percents.\n\n| ¦ Drama ¦ Comedy ¦ Sport ¦ Total\n| Under $30$ ¦ $64$ ¦ $72$ ¦ $44$ ¦ $180$\n| $30$ or older ¦ $96$ ¦ $48$ ¦ $76$ ¦ $220$\n| Total ¦ $160$ ¦ $120$ ¦ $120$ ¦ $400$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the conditional relative frequency of sport, given that the customer is under $30$.",
       "sol": [
        {
         "p": "\"Given under $30$\" limits the count to the first row."
        },
        {
         "w": "$\\dfrac{44}{180}$",
         "r": "Divide the sport cell by the total of the row.",
         "m": "M1",
         "rules": [
          [
           "Conditional relative frequency",
           "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
           "$44$ out of $180$"
          ]
         ],
         "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
        },
        {
         "w": "$= 24.4\\%$ $(24.44\\ldots)$",
         "r": "Round to $1$ decimal place.",
         "m": "A1"
        },
        {
         "k": "A quarter of $180$ is $45$, so the answer should be just under $25\\%$."
        }
       ],
       "ans": "$24.4\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the conditional relative frequency of being under $30$, given that the customer watches sport most.",
       "sol": [
        {
         "p": "The condition is now sport, so use the sport column."
        },
        {
         "w": "$\\dfrac{44}{120}$",
         "r": "Divide the same cell by the total of its column.",
         "m": "M1",
         "rules": [
          [
           "Conditional relative frequency",
           "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
           "$44$ out of $120$"
          ]
         ],
         "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
        },
        {
         "w": "$= 36.7\\%$ $(36.66\\ldots)$",
         "r": "Round to $1$ decimal place.",
         "m": "A1"
        },
        {
         "k": "The other $76$ of the $120$ make $63.3\\%$, and the two percents fill $100\\%$."
        }
       ],
       "ans": "$36.7\\%$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Explain why the answers to (a) and (b) are different although the same $44$ customers are counted.",
       "sol": [
        {
         "p": "Compare the denominators of the two fractions."
        },
        {
         "w": "(a) is a percent of the $180$ customers under $30$, and (b) is a percent of the $120$ customers who watch sport most",
         "r": "Name the group in each.",
         "m": "R1",
         "rules": [
          [
           "Conditional relative frequency",
           "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
           ""
          ]
         ],
         "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
        },
        {
         "k": "Turned around, $24.4\\%$ of $180$ and $36.7\\%$ of $120$ are both $44$ customers."
        }
       ],
       "ans": "The percents are of different groups"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 10,
   "title": "Scatter plots and correlation",
   "skills": "N8",
   "topic": "Two variables",
   "uses": [],
   "goal": "Describe the direction and the strength of a pattern, and read $r$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c9-p10-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The scatterplot shows the age and the price of some used laptops.\n\n[[scatter 0 7 1 0 32 8 | dots 0.5,28 1,26 1.5,24 2,23 2.5,20 3,18 3.5,17 4,14 5,11 6,8 | xl Age (years) | yl Price (thousand baht)]]\n\nWhich description is best?",
     "opts": [
      {
       "t": "A strong, positive, linear relationship: newer laptops cost more.",
       "fb": "Read the points from left to right.",
       "ok": false,
       "y": "Mixed up the direction of the pattern with the word \"more\"."
      },
      {
       "t": "No relationship, because no two laptops have the same price.",
       "fb": "A pattern does not need repeated values.",
       "ok": false,
       "y": "Looked for equal values, not for a trend."
      },
      {
       "t": "A strong, negative, linear relationship: older laptops tend to have lower prices.",
       "fb": "The points fall close to one straight line.",
       "ok": true
      },
      {
       "t": "A weak relationship, because the points go down.",
       "fb": "Direction and strength are different things.",
       "ok": false,
       "y": "Took a negative direction as a weak link."
      }
     ],
     "sol": [
      {
       "p": "Go through direction, form and strength one at a time, reading the points from left to right."
      },
      {
       "w": "The points go down, along a line, with little scatter",
       "r": "Decide on direction, form and strength.",
       "rules": [
        [
         "Describing a scatterplot",
         "direction, form, strength and unusual features, in context",
         ""
        ]
       ],
       "y": "Together these say what a person who cannot see the graph needs to know."
      },
      {
       "w": "Older laptops tend to have lower prices",
       "r": "Say what this means for the two variables."
      },
      {
       "k": "From $1$ to $5$ years the price drops by $15$ thousand baht, far more than the small distances between the points and a line."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p10-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For $30$ towns, the correlation between distance from the sea and average rainfall is $r = -0.91$. What does this mean?",
     "opts": [
      {
       "t": "The relationship is weak, because $r$ is negative.",
       "fb": "Strength depends on the distance from $0$.",
       "ok": false,
       "y": "Read a negative value as \"little\"."
      },
      {
       "t": "Towns farther from the sea tend to have less rain, and the points are close to a line.",
       "fb": "The sign gives the direction and the size gives the strength.",
       "ok": true
      },
      {
       "t": "$91\\%$ of the towns have less rain than average.",
       "fb": "$r$ is not a percent of anything.",
       "ok": false,
       "y": "Read $r$ as a percent."
      },
      {
       "t": "Each extra kilometer lowers the rainfall by $0.91$ mm.",
       "fb": "That would be a slope.",
       "ok": false,
       "y": "Took the correlation as a slope."
      }
     ],
     "sol": [
      {
       "p": "Read the two parts of $r$ separately: first the sign, then the distance from $0$."
      },
      {
       "w": "Negative: more distance goes with less rain",
       "r": "Use the sign for the direction."
      },
      {
       "w": "$0.91$ is close to $1$: strong and linear",
       "r": "Use the size for the strength.",
       "rules": [
        [
         "Correlation coefficient",
         "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
         ""
        ]
       ],
       "y": "It measures how closely the points gather around one straight line."
      },
      {
       "k": "A value of $-0.1$ would have the same direction, but the points would be spread all over the graph."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p10-m3",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Match the graphs with the correlations $0.77$, $-0.39$ and $-0.997$.\n\n[[scatter 0 10 2 0 10 2 | dots 1,9 2,7.8 3,7.4 4,6 5,5.2 6,4.5 7,3.1 8,2.4 9,1.2 | xl Graph P]]\n\n[[scatter 0 10 2 0 10 2 | dots 1,6 2,8 3,3.5 4,7 5,4.5 6,7 7,3 8,6 9,4 | xl Graph Q]]\n\n[[scatter 0 10 2 0 10 2 | dots 1,3 2,2 3,4.5 4,3 5,6 6,4 7,7.5 8,5 9,7 | xl Graph R]]",
     "opts": [
      {
       "t": "P: $-0.997$, Q: $-0.39$, R: $0.77$",
       "fb": "P is almost a line, and R is the only one that rises.",
       "ok": true
      },
      {
       "t": "P: $-0.997$, Q: $0.77$, R: $-0.39$",
       "fb": "Q drifts down and R goes up.",
       "ok": false,
       "y": "Checked only the strongest graph."
      },
      {
       "t": "P: $0.77$, Q: $-0.39$, R: $-0.997$",
       "fb": "P falls from left to right.",
       "ok": false,
       "y": "Mixed up the direction of P and R."
      },
      {
       "t": "P: $-0.39$, Q: $-0.997$, R: $0.77$",
       "fb": "P is much closer to a line than Q.",
       "ok": false,
       "y": "Took the largest scatter for the largest value."
      }
     ],
     "sol": [
      {
       "p": "The sign settles the direction, so begin with the only positive value. Then compare how close the other two are to a line."
      },
      {
       "w": "R rises: $0.77$",
       "r": "Use the positive value."
      },
      {
       "w": "P is almost on a line: $-0.997$. Q is spread out: $-0.39$",
       "r": "Use the strength.",
       "rules": [
        [
         "Correlation coefficient",
         "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
         ""
        ]
       ],
       "y": "It measures how closely the points gather around one straight line."
      },
      {
       "k": "For Q, the line of best fit would drop only about $2$ units from left to right while the points jump up and down by $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Room temperature and sleep",
     "stem": "For $8$ nights, a student records the bedroom temperature and the hours of sleep. The correlation is $r = -0.983$.\n\n[[scatter 16 32 2 5 9 1 | dots 18,8.4 20,8.1 21,7.9 23,7.9 25,7.2 27,6.9 28,6.6 30,6.1 | xl Temperature (degrees C) | yl Sleep (hours)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Interpret the value of $r$ in this context.",
       "sol": [
        {
         "p": "A full answer names direction, strength and form, and uses both variables."
        },
        {
         "w": "There is a strong, negative, linear relationship between room temperature and hours of sleep",
         "r": "Read the size and the sign of $r$.",
         "m": "A1",
         "rules": [
          [
           "Correlation coefficient",
           "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
           ""
          ]
         ],
         "y": "It measures how closely the points gather around one straight line."
        },
        {
         "w": "On warmer nights the student tends to sleep less",
         "r": "Say it in plain words.",
         "m": "A1"
        },
        {
         "k": "The graph agrees: the points fall from left to right and are close to a line."
        }
       ],
       "ans": "Strong, negative and linear: warmer nights go with less sleep"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "The temperatures are changed to degrees Fahrenheit. What is $r$ now?",
       "sol": [
        {
         "p": "Ask if $r$ depends on the units of $x$."
        },
        {
         "w": "$r = -0.983$, as before",
         "r": "A change of units moves all the points in step.",
         "m": "A1",
         "rules": [
          [
           "Properties of r",
           "$r$ has no units and stays the same when $x$ and $y$ swap or change units",
           ""
          ]
         ],
         "y": "It is built from $z$-scores, and a $z$-score has no units and treats both variables alike."
        },
        {
         "k": "With a new scale on the $x$-axis, the picture looks the same."
        }
       ],
       "ans": "$-0.983$"
      }
     ],
     "marks": 3
    },
    {
     "id": "c9-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Coffee shop and rain",
     "stem": "A coffee shop records the rain and the number of cold drinks sold on $6$ days.\n\n| Rain (mm) ¦ $0$ ¦ $4$ ¦ $8$ ¦ $12$ ¦ $20$ ¦ $24$\n| Cold drinks ¦ $95$ ¦ $88$ ¦ $74$ ¦ $70$ ¦ $52$ ¦ $43$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Draw a scatterplot of the data, with rain on the $x$-axis.",
       "sol": [
        {
         "p": "Rain explains the sales, so it goes across. Each day is one point."
        },
        {
         "w": "Plot $(0, 95)$, $(4, 88)$, $(8, 74)$, $(12, 70)$, $(20, 52)$, $(24, 43)$",
         "r": "Use one column of the table for each point.",
         "m": "M1"
        },
        {
         "w": "[[scatter 0 28 4 0 120 20 | dots 0,95 4,88 8,74 12,70 20,52 24,43 | xl Rain (mm) | yl Cold drinks]]",
         "r": "Label both axes, with units.",
         "m": "A1",
         "rules": [
          [
           "Describing a scatterplot",
           "direction, form, strength and unusual features, in context",
           ""
          ]
         ],
         "y": "Together these say what a person who cannot see the graph needs to know."
        },
        {
         "k": "There are $6$ days and $6$ points."
        }
       ],
       "ans": "Six points from $(0, 95)$ down to $(24, 43)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe the direction and what it means in this context.",
       "sol": [
        {
         "p": "Read the points from left to right, then name both variables."
        },
        {
         "w": "The direction is negative",
         "r": "The points go down.",
         "m": "A1"
        },
        {
         "w": "On days with more rain, the shop tends to sell fewer cold drinks",
         "r": "Put it into context, with \"tends to\".",
         "m": "A1",
         "rules": [
          [
           "Association",
           "positive: $y$ tends to rise as $x$ rises; negative: $y$ tends to fall",
           ""
          ]
         ],
         "y": "Reading the cloud of points from left to right shows which way the second quantity drifts."
        },
        {
         "k": "The driest day has the most sales and the wettest day the fewest."
        }
       ],
       "ans": "Negative: more rain goes with fewer cold drinks"
      }
     ],
     "marks": 4
    },
    {
     "id": "c9-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "What the outlier does",
     "stem": "The scatterplot shows the area of $8$ apartments and the monthly electricity bill.\n\n[[scatter 0 140 20 0 5 1 | dots 30,1.1 45,1.4 55,1.9 60,1.8 75,2.4 90,2.7 110,3.3 | open 50,4.4 | xl Area (square meters) | yl Bill (thousand baht)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Describe the pattern of the filled points, in context.",
       "sol": [
        {
         "p": "Leave the open point out, then name direction, form and strength."
        },
        {
         "w": "Strong, positive and linear",
         "r": "Describe the filled points.",
         "m": "A1"
        },
        {
         "w": "Larger apartments tend to have higher electricity bills",
         "r": "Use the names of the variables.",
         "m": "A1",
         "rules": [
          [
           "Describing a scatterplot",
           "direction, form, strength and unusual features, in context",
           ""
          ]
         ],
         "y": "Together these say what a person who cannot see the graph needs to know."
        },
        {
         "k": "Going from $30$ to $110$ square meters, the bill grows from $1.1$ to $3.3$ thousand baht."
        }
       ],
       "ans": "Strong, positive, linear: larger area goes with a higher bill"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Explain why the open point is unusual, although an area of $50$ and a bill of $4.4$ thousand baht are both possible values.",
       "sol": [
        {
         "p": "Compare the point with apartments of about the same size."
        },
        {
         "w": "Apartments of about $50$ square meters have bills near $1.6$ thousand baht",
         "r": "Read what the pattern suggests.",
         "m": "M1",
         "rules": [
          [
           "Outlier",
           "a point that lies far from the pattern of the others",
           ""
          ]
         ],
         "y": "One unusual point can be spotted only by comparing it with where the rest lie."
        },
        {
         "w": "This bill is almost $3$ times as large, so the point is far above the pattern",
         "r": "Compare the actual value with the pattern.",
         "m": "A1"
        },
        {
         "k": "$1.6 \\times 3 = 4.8$, a bit more than $4.4$."
        }
       ],
       "ans": "Its bill is far above the pattern for apartments of that size"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Give one possible reason for the open point, and say what you would do with it before studying the data further.",
       "sol": [
        {
         "p": "An unusual point may be a mistake or a real case. Find out before you decide."
        },
        {
         "w": "The apartment may have many machines, such as old air conditioners, running all day",
         "r": "Suggest a reason that fits a very high bill.",
         "m": "R1"
        },
        {
         "w": "Check that the value was recorded correctly",
         "r": "Look for a mistake first.",
         "m": "A1"
        },
        {
         "w": "If it is correct, keep it and report it, or give the results with and without it",
         "r": "Do not delete a real value in silence.",
         "m": "A1",
         "rules": [
          [
           "Outlier",
           "a point that lies far from the pattern of the others",
           ""
          ]
         ],
         "y": "One unusual point can be spotted only by comparing it with where the rest lie."
        },
        {
         "k": "If the true bill were $1.4$ and typed wrongly as $4.4$, the point would move into the pattern."
        }
       ],
       "ans": "For example, heavy use of air conditioning; check the value, and keep it if it is correct"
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
   "title": "Line of best fit and predictions",
   "skills": "N9",
   "topic": "Two variables",
   "uses": [
    10
   ],
   "goal": "Find the line with technology, say what it means, and predict with it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c9-p11-m1",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A stall records the temperature and the number of iced teas sold.\n\n| Temperature ($^\\circ$C) ¦ $26$ ¦ $28$ ¦ $30$ ¦ $31$ ¦ $33$ ¦ $35$\n| Iced teas ¦ $52$ ¦ $60$ ¦ $71$ ¦ $74$ ¦ $85$ ¦ $90$\n\nWhich is the least-squares line that predicts sales from temperature?",
     "opts": [
      {
       "t": "$\\hat{y} = -62.0x + 4.39$",
       "fb": "The sales rise with temperature.",
       "ok": false,
       "y": "Swapped slope and intercept."
      },
      {
       "t": "$\\hat{y} = 0.226x + 14.3$",
       "fb": "This line predicts temperature from sales.",
       "ok": false,
       "y": "Entered the lists the wrong way around."
      },
      {
       "t": "$\\hat{y} = 0.995x + 72$",
       "fb": "$0.995$ is the correlation.",
       "ok": false,
       "y": "Used $r$ as the slope."
      },
      {
       "t": "$\\hat{y} = 4.39x - 62.0$",
       "fb": "The slope is positive and the line passes close to all the points.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Enter temperature as $x$ and sales as $y$, then read the slope and the intercept in the right places."
      },
      {
       "w": "Slope $4.39252\\ldots$, intercept $-61.9719\\ldots$",
       "r": "Use CALC, REG, X, ax+b.",
       "rules": [
        [
         "Line from the calculator",
         "Statistics menu: lists, then CALC, REG, X, ax+b; \"a\" is the slope and \"b\" the intercept",
         ""
        ]
       ],
       "y": "It works out the least-squares line from every point in the lists, so nothing is read by eye."
      },
      {
       "f": "[[scatter 24 36 2 40 100 20 | dots 26,52 28,60 30,71 31,74 33,85 35,90 | line 4.3925,-61.972 | xl Temperature (degrees C) | yl Iced teas]]",
       "c": "The line follows the points."
      },
      {
       "k": "At $30$ degrees the line gives $4.39(30) - 62.0 = 69.7$, close to the $71$ in the table."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p11-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The regression line for the mass of a puppy is predicted mass $= 1.2 + 0.45(\\text{age})$, with mass in kilograms and age in weeks. What does $0.45$ mean?",
     "opts": [
      {
       "t": "The predicted mass increases by $0.45$ kg for each extra week of age.",
       "fb": "The slope is a change per unit of $x$.",
       "ok": true
      },
      {
       "t": "A newborn puppy is predicted to have a mass of $0.45$ kg.",
       "fb": "That is the intercept, $1.2$ kg.",
       "ok": false,
       "y": "Swapped slope and intercept."
      },
      {
       "t": "Every puppy gains exactly $0.45$ kg each week.",
       "fb": "The line gives predictions, not facts about each puppy.",
       "ok": false,
       "y": "Left out the word \"predicted\"."
      },
      {
       "t": "The correlation between age and mass is $0.45$.",
       "fb": "The slope has units and $r$ does not.",
       "ok": false,
       "y": "Took the slope as the correlation."
      }
     ],
     "sol": [
      {
       "p": "$0.45$ multiplies the age, so ask what happens to the prediction when the age goes up by $1$."
      },
      {
       "w": "$0.45$ kg for each week",
       "r": "Read the units of the slope: units of $y$ per unit of $x$.",
       "rules": [
        [
         "Slope of a regression line",
         "the predicted change in $y$ for each increase of $1$ in $x$",
         "$b = 0.45$"
        ]
       ],
       "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
      },
      {
       "k": "At $4$ weeks the prediction is $3$ kg and at $5$ weeks it is $3.45$ kg, a change of $0.45$ kg."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p11-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A line is fitted to the heights of children from $2$ to $10$ years old: predicted height $= 77 + 6.2(\\text{age})$, in centimeters. It gives $201$ cm for a person of $20$. What should you conclude?",
     "opts": [
      {
       "t": "The line is wrong for children too.",
       "fb": "It may be very good between $2$ and $10$ years.",
       "ok": false,
       "y": "Threw away the model because of a bad use of it."
      },
      {
       "t": "The prediction cannot be trusted, because $20$ is far outside the ages in the data.",
       "fb": "Children stop growing, so the pattern changes.",
       "ok": true
      },
      {
       "t": "People of $20$ are about $201$ cm tall.",
       "fb": "This is far above a usual adult height.",
       "ok": false,
       "y": "Used the line without checking the range."
      },
      {
       "t": "The arithmetic must be wrong.",
       "fb": "$77 + 6.2(20) = 201$.",
       "ok": false,
       "y": "Looked for a mistake in the calculation instead of in the use."
      }
     ],
     "sol": [
      {
       "p": "Compare the $x$-value with the range of the data before you believe a prediction."
      },
      {
       "w": "$20$ is not between $2$ and $10$",
       "r": "Check the range of $x$.",
       "rules": [
        [
         "Line of fit predictions",
         "trust them inside the range of the data; far outside it the trend may change",
         ""
        ]
       ],
       "y": "The line is built only from what was measured, so beyond that nothing supports it."
      },
      {
       "k": "By the same line a person of $50$ would be $387$ cm tall, which is impossible."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Study time",
     "stem": "Six students' study hours $x$ and test scores $y$ are shown.\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$ ¦ $6$\n| $y$ ¦ $52$ ¦ $57$ ¦ $65$ ¦ $68$ ¦ $74$ ¦ $79$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the line of best fit, to 3 significant figures.",
       "sol": [
        {
         "p": "The calculator fits a line once the two lists are entered."
        },
        {
         "w": "In STAT, enter List 1 and List 2, then CALC, REG, X, ax+b",
         "r": "Run linear regression.",
         "m": "M1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           "the model is a straight line"
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "w": "$y = 5.40x + 46.9$",
         "r": "Round the coefficients.",
         "m": "A1"
        },
        {
         "k": "At the middle $x = 3.5$ the line gives $65.8$, close to the mean score $65.8$."
        }
       ],
       "ans": "$y = 5.40x + 46.9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State $r$ and describe the relationship.",
       "sol": [
        {
         "p": "The same regression screen reports the correlation."
        },
        {
         "w": "$r = 0.996$",
         "r": "Read $r$ from the output.",
         "m": "A1",
         "rules": [
          [
           "Correlation coefficient",
           "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
           "$r = 0.996$"
          ]
         ],
         "y": "It measures how closely the points gather around one straight line."
        },
        {
         "w": "A very strong positive linear relationship",
         "r": "Interpret the sign and size.",
         "m": "A1",
         "rules": [
          [
           "Association",
           "positive: $y$ tends to rise as $x$ rises; negative: $y$ tends to fall",
           "$y$ rises with $x$"
          ]
         ],
         "y": "Reading the cloud of points from left to right shows which way the second quantity drifts."
        },
        {
         "k": "The plotted points rise almost in a straight line."
        }
       ],
       "ans": "$r = 0.996$, very strong and positive"
      }
     ],
     "marks": 4
    },
    {
     "id": "c9-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Drinks and heat",
     "stem": "The table shows the temperature $x$ in °C and the number $y$ of cold drinks sold.\n\n| $x$ ¦ $20$ ¦ $23$ ¦ $25$ ¦ $28$ ¦ $31$ ¦ $34$\n| $y$ ¦ $41$ ¦ $52$ ¦ $60$ ¦ $69$ ¦ $83$ ¦ $94$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the line of best fit, to 3 significant figures.",
       "sol": [
        {
         "p": "Enter the two lists and ask for a linear model."
        },
        {
         "w": "Run linear regression on the two lists",
         "r": "Use STAT, CALC, REG, X.",
         "m": "M1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           "a constant change for each degree"
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "w": "$y = 3.79x - 35.1$",
         "r": "Record the coefficients.",
         "m": "A1"
        },
        {
         "k": "The slope means about $3.8$ more drinks for each extra degree."
        }
       ],
       "ans": "$y = 3.79x - 35.1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Estimate the sales at $27$ °C and say whether this is interpolation.",
       "sol": [
        {
         "p": "Substitute into the model and compare the input with the data."
        },
        {
         "w": "$3.79(27) - 35.1 = 67.2$, so about $67$ drinks",
         "r": "Substitute $x = 27$.",
         "m": "A1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "on the line of fit"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "Interpolation, since $27$ is between $20$ and $34$",
         "r": "State why.",
         "m": "R1",
         "rules": [
          [
           "Interpolation and extrapolation",
           "inside the data range: interpolation. Outside: extrapolation",
           "inside the data range"
          ]
         ],
         "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
        },
        {
         "k": "The value lies between the sales at $25$ and $28$ °C."
        }
       ],
       "ans": "About $67$ drinks; interpolation"
      }
     ],
     "marks": 4
    },
    {
     "id": "c9-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Deliveries by bicycle",
     "stem": "A shop delivers food by bicycle. The table shows the distance $x$ in kilometers and the time $y$ in minutes for $6$ deliveries.\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $4$ ¦ $5$ ¦ $7$ ¦ $9$\n| $y$ ¦ $9$ ¦ $12$ ¦ $19$ ¦ $21$ ¦ $29$ ¦ $34$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the regression line of $y$ on $x$, with both numbers to $3$ significant figures.",
       "sol": [
        {
         "p": "Enter the distances in List 1 and the times in List 2, then use linear regression."
        },
        {
         "w": "[[scatter 0 10 1 0 40 10 | dots 1,9 2,12 4,19 5,21 7,29 9,34 | line 3.184,5.809 | xl Distance (km) | yl Time (min)]]",
         "r": "The points are close to a line, so a linear model is suitable.",
         "m": "M1",
         "rules": [
          [
           "Line from the calculator",
           "Statistics menu: lists, then CALC, REG, X, ax+b; \"a\" is the slope and \"b\" the intercept",
           "$a = 3.1838\\ldots$ is the slope, $b = 5.8088\\ldots$ the intercept"
          ]
         ],
         "y": "It works out the least-squares line from every point in the lists, so nothing is read by eye."
        },
        {
         "w": "$y = 3.18x + 5.81$",
         "r": "Round only when you write the answer.",
         "m": "A1"
        },
        {
         "k": "At $x = 5$ the line gives $21.7$, close to the $21$ in the table."
        }
       ],
       "ans": "$y = 3.18x + 5.81$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Explain what the slope and the intercept mean here.",
       "sol": [
        {
         "p": "The slope goes with the distance. The intercept is the time for $0$ km."
        },
        {
         "w": "Slope: each extra kilometer adds about $3.18$ minutes",
         "r": "Use the units minutes per kilometer.",
         "m": "A1",
         "rules": [
          [
           "Slope of a regression line",
           "the predicted change in $y$ for each increase of $1$ in $x$",
           "$3.18$ minutes for each kilometer"
          ]
         ],
         "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
        },
        {
         "w": "Intercept: a delivery of $0$ km would take about $5.81$ minutes",
         "r": "Put $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Intercept of a regression line",
           "the predicted $y$ when $x = 0$",
           "$5.81$ minutes at $x = 0$"
          ]
         ],
         "y": "The term $bx$ is $0$ there, so only $a$ is left."
        },
        {
         "w": "This can be the time to collect the food and find the customer",
         "r": "Say if the number makes sense here.",
         "m": "R1"
        },
        {
         "k": "A $1$ km delivery took $9$ minutes, and $5.81 + 3.18 = 8.99$."
        }
       ],
       "ans": "Slope: about $3.18$ min for each extra km. Intercept: about $5.81$ min that does not depend on the distance"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Predict the time for $6$ km and for $30$ km. Which prediction do you trust more, and why?",
       "sol": [
        {
         "p": "Use the unrounded line for both, then compare each distance with the data."
        },
        {
         "w": "$6$ km: $24.9$ minutes",
         "r": "$3.1838\\ldots(6) + 5.8088\\ldots$",
         "m": "A1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           "use the regression equation stored in the calculator"
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "w": "$30$ km: $101$ minutes",
         "r": "$3.1838\\ldots(30) + 5.8088\\ldots$",
         "m": "A1"
        },
        {
         "w": "Trust $6$ km more: it is inside the data, from $1$ to $9$ km, and $30$ km is far outside",
         "r": "A long ride may be slower, because the rider gets tired.",
         "m": "R1",
         "rules": [
          [
           "Interpolation and extrapolation",
           "inside the data range: interpolation. Outside: extrapolation",
           "the data range is $1$ to $9$ km"
          ]
         ],
         "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
        },
        {
         "k": "$24.9$ is between the times for $5$ km and $7$ km, $21$ and $29$ minutes."
        }
       ],
       "ans": "$24.9$ min and $101$ min; $6$ km is more reliable because it is an interpolation"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 12,
   "title": "Residuals",
   "skills": "N9",
   "topic": "Two variables",
   "uses": [
    11
   ],
   "goal": "Compare a real value with the value that the line predicts.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c9-p12-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A regression line gives $\\hat{y} = 20 + 3x$. One of the data points is $(8, 41)$. What is its residual?",
     "opts": [
      {
       "t": "$-3$",
       "fb": "Actual minus predicted is $41 - 44$.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "Check the order of the subtraction.",
       "ok": false,
       "y": "Subtracted actual from predicted."
      },
      {
       "t": "$41$",
       "fb": "This is the actual value.",
       "ok": false,
       "y": "Gave $y$ in place of the gap to the line."
      },
      {
       "t": "$44$",
       "fb": "This is the predicted value.",
       "ok": false,
       "y": "Stopped after the prediction."
      }
     ],
     "sol": [
      {
       "p": "A residual compares the real $y$ with the line's $y$ at the same $x$. Find the prediction first."
      },
      {
       "w": "$\\hat{y} = 20 + 3(8) = 44$",
       "r": "Put $x = 8$ into the line.",
       "rules": [
        [
         "Least-squares line",
         "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
         "$a = 20$, $b = 3$, $x = 8$"
        ]
       ],
       "y": "It balances the misses of all the points at once, so no other line misses by less overall."
      },
      {
       "w": "$41 - 44 = -3$",
       "r": "Take actual minus predicted.",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "actual $41$, predicted $44$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "f": "[[scatter 0 12 2 0 60 10 | line 3,20 | dots 8,41 | res 8,41 3,20 $-3$ | xl $x$ | yl $y$]]",
       "c": "The point is $3$ below the line."
      },
      {
       "k": "A point below the line must have a negative residual."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p12-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graph shows a line of best fit and four data points. Which point has a positive residual?\n\n[[plot 0 10 0 10 | grid | step 1 1 | line 0.5,3 | pt 2,2.5 s A | pt 4,7 n B | pt 6,6 se C | pt 8,5 s D]]",
     "opts": [
      {
       "t": "$B$",
       "fb": "It is above the line, so the real value is larger than the prediction.",
       "ok": true
      },
      {
       "t": "$A$",
       "fb": "It is below the line.",
       "ok": false,
       "y": "Mixed up above and below."
      },
      {
       "t": "$C$",
       "fb": "It is on the line, so its residual is $0$.",
       "ok": false,
       "y": "Took a positive $y$-value for a positive residual."
      },
      {
       "t": "$D$",
       "fb": "It is below the line, although it is far to the right.",
       "ok": false,
       "y": "Looked at $x$ in place of the height."
      }
     ],
     "sol": [
      {
       "p": "A residual compares the point with the line at the same $x$. Look for the point above the line."
      },
      {
       "w": "At $x = 4$ the line has height $0.5(4) + 3 = 5$",
       "r": "Find the prediction under $B$.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 4$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$7 - 5 = 2$",
       "r": "Subtract the prediction from the real value.",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "real value $7$, predicted value $5$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "For $A$ it is $2.5 - 4 = -1.5$, for $C$ it is $0$ and for $D$ it is $5 - 7 = -2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p12-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A line of best fit is $y = 2.4x + 15$. You want the residual of the point $(10, 36)$. What do you do first?",
     "opts": [
      {
       "t": "Find $36 - 10$",
       "fb": "The residual compares two $y$-values, not $y$ with $x$.",
       "ok": false,
       "y": "Subtracted the coordinates."
      },
      {
       "t": "Find $2.4(10) + 15$",
       "fb": "This is the predicted value.",
       "ok": true
      },
      {
       "t": "Find $36 - 15$",
       "fb": "The intercept is the prediction only at $x = 0$.",
       "ok": false,
       "y": "Used the intercept as the prediction."
      },
      {
       "t": "Solve $2.4x + 15 = 36$",
       "fb": "This finds an $x$-value.",
       "ok": false,
       "y": "Put the $y$-value into the line."
      }
     ],
     "sol": [
      {
       "p": "A residual needs the real value and the predicted value. The real one is given."
      },
      {
       "w": "$2.4(10) + 15 = 39$",
       "r": "Put $x = 10$ into the line.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 10$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$36 - 39 = -3$",
       "r": "Subtract the prediction from the real value.",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "real value $36$, predicted value $39$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "The residual is negative, so the point is below the line, and $36$ is less than $39$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Battery level",
     "stem": "The regression line for the battery of a phone is predicted level $= 98 - 7.5(\\text{hours})$, where the level is a percent.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Predict the battery level after $6$ hours of use.",
       "sol": [
        {
         "p": "Put the number of hours into the line."
        },
        {
         "w": "$98 - 7.5(6)$",
         "r": "Replace the hours by $6$.",
         "m": "M1",
         "rules": [
          [
           "Least-squares line",
           "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
           "$a = 98$, $b = -7.5$, $x = 6$"
          ]
         ],
         "y": "It balances the misses of all the points at once, so no other line misses by less overall."
        },
        {
         "w": "$= 53$",
         "r": "Work out $98 - 45$.",
         "m": "A1"
        },
        {
         "k": "$6$ hours lose $45$ points, a little less than half of the battery."
        }
       ],
       "ans": "$53\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "After $6$ hours the real level is $56\\%$. Find the residual and say what it means.",
       "sol": [
        {
         "p": "Compare the real level with the prediction from part (a), in the order actual minus predicted."
        },
        {
         "w": "$56 - 53 = 3$",
         "r": "Subtract the prediction.",
         "m": "A1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "actual $56$, predicted $53$"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "The battery has $3$ percentage points more than the line predicts",
         "r": "The sign is positive, so the real value is above the line.",
         "m": "A1"
        },
        {
         "k": "Adding the residual to the prediction gives back the real level: $53 + 3 = 56$."
        }
       ],
       "ans": "$3$: the real level is $3$ points higher than predicted"
      }
     ],
     "marks": 4
    },
    {
     "id": "c9-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Study cards",
     "stem": "The line of best fit $y = 6x + 40$ predicts a quiz score from the number of hours of study, $x$. The table shows three students.\n\n| Student ¦ Ann ¦ Boss ¦ Chai |\n| Hours ¦ $3$ ¦ $5$ ¦ $8$ |\n| Score ¦ $62$ ¦ $64$ ¦ $88$ |",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the residual for each student.",
       "sol": [
        {
         "p": "For each student, find the score that the line predicts. Then subtract it from the real score."
        },
        {
         "w": "Predictions: $6(3) + 40 = 58$, $\\; 6(5) + 40 = 70$, $\\; 6(8) + 40 = 88$",
         "r": "Put each number of hours into the line.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x = 3$, $5$ and $8$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "Ann: $62 - 58 = 4$",
         "r": "Real minus predicted.",
         "m": "A1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "real value $62$, predicted value $58$"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "Boss: $64 - 70 = -6$",
         "r": "Real minus predicted.",
         "m": "A1"
        },
        {
         "w": "Chai: $88 - 88 = 0$",
         "r": "Real minus predicted.",
         "m": "A1"
        },
        {
         "k": "Add each residual to its prediction: $58 + 4$, $70 - 6$ and $88 + 0$ give the scores in the table."
        }
       ],
       "ans": "Ann $4$, Boss $-6$, Chai $0$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Who did better than the line predicted? How would that point look on the graph?",
       "sol": [
        {
         "p": "The sign of a residual tells you which side of the line the point is on."
        },
        {
         "w": "Ann, because $4$ is positive",
         "r": "Look for a positive residual.",
         "m": "A1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "real value larger than the predicted value"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "The point is $4$ units above the line",
         "r": "The residual is a vertical distance.",
         "m": "R1"
        },
        {
         "k": "Boss has a negative residual, so that point is below the line, and Chai's point is on it."
        }
       ],
       "ans": "Ann; the point is $4$ units above the line"
      }
     ],
     "marks": 6
    },
    {
     "id": "c9-p12-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A missing measurement",
     "stem": "A line of best fit for the length of a snake is $y = 1.5x + 22$, where $x$ is its age in months and $y$ is its length in centimeters.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A snake of age $12$ months has a residual of $-2.5$ cm. Find its real length.",
       "sol": [
        {
         "p": "Work backwards. The real length is the prediction with the residual added."
        },
        {
         "w": "$1.5(12) + 22 = 40$",
         "r": "Find the predicted length.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x = 12$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$40 + (-2.5) = 37.5$ cm",
         "r": "Add the residual to the prediction.",
         "m": "A1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "real value $=$ predicted value $+$ residual"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "k": "$37.5 - 40 = -2.5$, which is the residual that was given."
        }
       ],
       "ans": "$37.5$ cm"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A snake that is $49$ cm long has a residual of $3$ cm. Find its age.",
       "sol": [
        {
         "p": "Find the predicted length first. Then use the line to get the age."
        },
        {
         "w": "The predicted length is $49 - 3 = 46$",
         "r": "Subtract the residual from the real length.",
         "m": "M1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "real value $49$, residual $3$"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "$1.5x + 22 = 46$",
         "r": "Set the line equal to the prediction.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{24}{1.5} = 16$ months",
         "r": "Subtract $22$, then divide by $1.5$.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           ""
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "k": "$1.5(16) + 22 = 46$, and $49$ is $3$ more than that."
        }
       ],
       "ans": "$16$ months"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 13,
   "title": "Hypotheses and p-values",
   "skills": "N10",
   "topic": "Testing a claim",
   "uses": [
    2
   ],
   "goal": "Write the null and alternative hypotheses, and use a p-value to decide.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c9-p13-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A label says that the mean mass of a bag of rice is $5$ kg. A shop thinks that the bags are lighter. Which is the null hypothesis?",
     "opts": [
      {
       "t": "The mean mass is $5$ kg",
       "fb": "The null hypothesis is the claim, with an equals sign.",
       "ok": true
      },
      {
       "t": "The mean mass is less than $5$ kg",
       "fb": "This is what the shop suspects.",
       "ok": false,
       "y": "Chose the alternative hypothesis."
      },
      {
       "t": "The shop's own sample has a mean of $5$ kg",
       "fb": "A hypothesis is about all the bags, not about a sample.",
       "ok": false,
       "y": "Mixed up the population and the sample."
      },
      {
       "t": "The mean mass is not $5$ kg",
       "fb": "This is also an alternative hypothesis, for a test in both directions.",
       "ok": false,
       "y": "Took \"null\" to mean that the claim is false."
      }
     ],
     "sol": [
      {
       "p": "Find the claim with an equals sign in it. The test starts by taking that claim as true."
      },
      {
       "w": "$H_0$: mean $= 5$ kg",
       "r": "Write the claim on the label.",
       "rules": [
        [
         "Null hypothesis",
         "$H_0$: the value that is claimed, with an equals sign",
         "the claimed value is $5$ kg"
        ]
       ],
       "y": "A test needs one exact value to start from, so that it can say which results are usual."
      },
      {
       "w": "$H_a$: mean $< 5$ kg",
       "r": "\"Lighter\" means less than.",
       "rules": [
        [
         "Alternative hypothesis",
         "$H_a$: the value is less than, greater than, or not equal to the claim",
         "the shop thinks less than"
        ]
       ],
       "y": "It states what you suspect, so its sign comes from the words of the question."
      },
      {
       "k": "Only one of the two can be true, and together they cover the shop's question."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p13-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A test of the null hypothesis, $H_0$, has a p-value of $0.02$. The significance level is $0.05$. What do you decide?",
     "opts": [
      {
       "t": "You cannot decide without the sample mean",
       "fb": "The p-value already uses the sample.",
       "ok": false,
       "y": "Did not see that the p-value sums up the data."
      },
      {
       "t": "Do not reject $H_0$, because $0.02$ is small",
       "fb": "A small p-value is evidence against $H_0$.",
       "ok": false,
       "y": "Thought that a small p-value means little evidence."
      },
      {
       "t": "$H_0$ is true with probability $0.02$",
       "fb": "The p-value is about the data, and it is worked out as if $H_0$ were true.",
       "ok": false,
       "y": "Read the p-value as the chance that $H_0$ is true."
      },
      {
       "t": "Reject $H_0$",
       "fb": "$0.02 < 0.05$, so the data would be surprising if $H_0$ were true.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare the p-value with the significance level. Nothing else is needed."
      },
      {
       "w": "$0.02 < 0.05$",
       "r": "The p-value is below the significance level.",
       "rules": [
        [
         "Decision from a p-value",
         "p-value $< \\alpha$: reject $H_0$; otherwise do not reject $H_0$",
         "p-value $0.02$, $\\alpha = 0.05$"
        ]
       ],
       "y": "The significance level $\\alpha$ is how unlikely a result must be before you stop believing the claim."
      },
      {
       "w": "Reject $H_0$",
       "r": "There is enough evidence for the alternative hypothesis."
      },
      {
       "k": "A result like this comes up about $2$ times in $100$ if $H_0$ is true, and that is rarer than $5$ in $100$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p13-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A test gives a p-value of $0.31$. A student writes, \"This proves that the null hypothesis, $H_0$, is true.\" What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "A test never proves $H_0$.",
       "ok": false,
       "y": "Took missing evidence as proof."
      },
      {
       "t": "$0.31$ means that $H_0$ is true with probability $31\\%$",
       "fb": "The p-value is not the chance that a hypothesis is true.",
       "ok": false,
       "y": "Turned the meaning of the p-value around."
      },
      {
       "t": "The student should reject $H_0$",
       "fb": "$0.31$ is greater than the usual levels, such as $0.05$.",
       "ok": false,
       "y": "Used the rule the wrong way round."
      },
      {
       "t": "A large p-value only means that there is not enough evidence against $H_0$",
       "fb": "The claim may still be false.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Ask what a p-value can show. It can give evidence against $H_0$, but never proof for it."
      },
      {
       "w": "$0.31 > 0.05$",
       "r": "Results like this are common when $H_0$ is true.",
       "rules": [
        [
         "p-value",
         "the probability of a result at least this far from the claim, if $H_0$ is true",
         "a result this far from the claim is not surprising"
        ]
       ],
       "y": "A small p-value means that the result would be surprising if the claim were true."
      },
      {
       "w": "Do not reject $H_0$",
       "r": "This is not the same as proving it.",
       "rules": [
        [
         "Decision from a p-value",
         "p-value $< \\alpha$: reject $H_0$; otherwise do not reject $H_0$",
         "p-value $0.31$, $\\alpha = 0.05$"
        ]
       ],
       "y": "The significance level $\\alpha$ is how unlikely a result must be before you stop believing the claim."
      },
      {
       "k": "In court, \"not guilty\" does not prove that a person is innocent. It means that there was not enough evidence."
      }
     ],
     "marks": 1
    },
    {
     "id": "c9-p13-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Delivery time",
     "stem": "A shop's website says that its mean delivery time is $3$ days. Some customers think that it takes longer.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the null and alternative hypotheses.",
       "sol": [
        {
         "p": "The website's claim has an exact value, so the test starts there. The customers' idea gives the other hypothesis."
        },
        {
         "w": "$H_0$: the mean delivery time is $3$ days",
         "r": "Use the claim, with \"equals\".",
         "m": "A1",
         "rules": [
          [
           "Null hypothesis",
           "$H_0$: the value that is claimed, with an equals sign",
           "the claimed value is $3$ days"
          ]
         ],
         "y": "A test needs one exact value to start from, so that it can say which results are usual."
        },
        {
         "w": "$H_a$: the mean delivery time is more than $3$ days",
         "r": "\"Takes longer\" means greater than.",
         "m": "A1",
         "rules": [
          [
           "Alternative hypothesis",
           "$H_a$: the value is less than, greater than, or not equal to the claim",
           "the customers think greater than"
          ]
         ],
         "y": "It states what you suspect, so its sign comes from the words of the question."
        },
        {
         "k": "Both statements are about all the deliveries, not only the ones in a sample."
        }
       ],
       "ans": "$H_0$: mean $= 3$ days; $\\; H_a$: mean $> 3$ days"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A test on a random sample gives a p-value of $0.01$. Use a significance level of $0.05$ to decide.",
       "sol": [
        {
         "p": "Compare the p-value with $0.05$, then say what this means for deliveries."
        },
        {
         "w": "$0.01 < 0.05$, so reject $H_0$",
         "r": "The p-value is below the significance level.",
         "m": "M1",
         "rules": [
          [
           "Decision from a p-value",
           "p-value $< \\alpha$: reject $H_0$; otherwise do not reject $H_0$",
           "p-value $0.01$, $\\alpha = 0.05$"
          ]
         ],
         "y": "The significance level $\\alpha$ is how unlikely a result must be before you stop believing the claim."
        },
        {
         "w": "There is evidence that the mean delivery time is more than $3$ days",
         "r": "Write the decision in context.",
         "m": "A1"
        },
        {
         "k": "If the claim were true, a sample this slow would come up only about $1$ time in $100$."
        }
       ],
       "ans": "Reject $H_0$: there is evidence that deliveries take longer than $3$ days on average"
      }
     ],
     "marks": 4
    },
    {
     "id": "c9-p13-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A study app",
     "stem": "The mean score on a yearly test is $72$. This year a random sample of $40$ students used a new study app, and their mean score was $75$. A teacher tests whether the app raises the mean score. The p-value is $0.08$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the hypotheses.",
       "sol": [
        {
         "p": "\"No change\" is the null hypothesis. The word \"raises\" gives the direction of the alternative."
        },
        {
         "w": "$H_0$: the mean score with the app is $72$",
         "r": "Start from no change.",
         "m": "A1",
         "rules": [
          [
           "Null hypothesis",
           "$H_0$: the value that is claimed, with an equals sign",
           "the value without the app is $72$"
          ]
         ],
         "y": "A test needs one exact value to start from, so that it can say which results are usual."
        },
        {
         "w": "$H_a$: the mean score with the app is greater than $72$",
         "r": "\"Raises\" means greater than.",
         "m": "A1",
         "rules": [
          [
           "Alternative hypothesis",
           "$H_a$: the value is less than, greater than, or not equal to the claim",
           "greater than"
          ]
         ],
         "y": "It states what you suspect, so its sign comes from the words of the question."
        },
        {
         "k": "The sample mean $75$ is not in either hypothesis. It is the evidence, not the claim."
        }
       ],
       "ans": "$H_0$: mean $= 72$; $\\; H_a$: mean $> 72$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What does the p-value of $0.08$ mean here?",
       "sol": [
        {
         "p": "A p-value is a probability that starts with \"if $H_0$ is true\". Put the numbers of this situation into that sentence."
        },
        {
         "w": "Suppose that the app makes no difference",
         "r": "Start from $H_0$.",
         "m": "M1"
        },
        {
         "w": "Then a sample of $40$ has a mean of $75$ or more about $8\\%$ of the time",
         "r": "Say how often chance alone gives a result like this one.",
         "m": "A1",
         "rules": [
          [
           "p-value",
           "the probability of a result at least this far from the claim, if $H_0$ is true",
           "a mean of $75$ or more, if the true mean is $72$"
          ]
         ],
         "y": "A small p-value means that the result would be surprising if the claim were true."
        },
        {
         "k": "It does not say that the app has an $8\\%$ chance of working. It is about the sample."
        }
       ],
       "ans": "If the app makes no difference, a mean of $75$ or more happens about $8\\%$ of the time"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Use a significance level of $0.05$ to decide. Write your conclusion in context.",
       "sol": [
        {
         "p": "Compare $0.08$ with $0.05$. Be careful with the words when you do not reject."
        },
        {
         "w": "$0.08 > 0.05$, so do not reject $H_0$",
         "r": "The p-value is above the significance level.",
         "m": "M1",
         "rules": [
          [
           "Decision from a p-value",
           "p-value $< \\alpha$: reject $H_0$; otherwise do not reject $H_0$",
           "p-value $0.08$, $\\alpha = 0.05$"
          ]
         ],
         "y": "The significance level $\\alpha$ is how unlikely a result must be before you stop believing the claim."
        },
        {
         "w": "There is not enough evidence that the app raises the mean score",
         "r": "Do not write that the app has no effect.",
         "m": "A1"
        },
        {
         "k": "With a level of $0.10$ the decision would change, so the level must be chosen before the test."
        }
       ],
       "ans": "Do not reject $H_0$: there is not enough evidence that the app raises the mean score"
      }
     ],
     "marks": 6
    },
    {
     "id": "c9-p13-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Is the spinner fair?",
     "stem": "Pim says that a spinner lands on red with probability $0.25$. Nok thinks that it lands on red more often. In $40$ spins it lands on red $16$ times.\n\nNok uses a computer to simulate $40$ spins of a fair spinner, $200$ times. In $6$ of the $200$ trials, red comes up $16$ times or more.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the hypotheses.",
       "sol": [
        {
         "p": "Pim's claim has an exact value. Nok's idea gives the direction."
        },
        {
         "w": "$H_0$: the probability of red is $0.25$",
         "r": "Use Pim's claim.",
         "m": "A1",
         "rules": [
          [
           "Null hypothesis",
           "$H_0$: the value that is claimed, with an equals sign",
           "the claimed value is $0.25$"
          ]
         ],
         "y": "A test needs one exact value to start from, so that it can say which results are usual."
        },
        {
         "w": "$H_a$: the probability of red is greater than $0.25$",
         "r": "\"More often\" means greater than.",
         "m": "A1",
         "rules": [
          [
           "Alternative hypothesis",
           "$H_a$: the value is less than, greater than, or not equal to the claim",
           "greater than"
          ]
         ],
         "y": "It states what you suspect, so its sign comes from the words of the question."
        },
        {
         "k": "The sample gives $\\dfrac{16}{40} = 0.4$, which is above $0.25$, so Nok has a reason to ask."
        }
       ],
       "ans": "$H_0$: $P(\\text{red}) = 0.25$; $\\; H_a$: $P(\\text{red}) > 0.25$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use the simulation to estimate the p-value.",
       "sol": [
        {
         "p": "The simulation shows what a fair spinner does. Count how often it gives a result at least as far from the claim as Nok's."
        },
        {
         "w": "$\\dfrac{6}{200}$",
         "r": "Divide the trials with $16$ or more reds by all the trials.",
         "m": "M1",
         "rules": [
          [
           "Estimate from trials",
           "$P(A) \\approx \\dfrac{\\text{trials with } A}{\\text{all trials}}$",
           "$6$ of $200$ trials"
          ]
         ],
         "y": "The proportion in many trials is close to the long-run proportion."
        },
        {
         "w": "$= 0.03$",
         "r": "Write it as a decimal.",
         "m": "A1",
         "rules": [
          [
           "p-value",
           "the probability of a result at least this far from the claim, if $H_0$ is true",
           "$16$ or more reds, if the spinner is fair"
          ]
         ],
         "y": "A small p-value means that the result would be surprising if the claim were true."
        },
        {
         "k": "A fair spinner gives about $40 \\times 0.25 = 10$ reds, so $16$ or more should be rare."
        }
       ],
       "ans": "About $0.03$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "What do you decide at a significance level of $0.05$? What do you decide at $0.01$?",
       "sol": [
        {
         "p": "Use the same p-value with each level. The evidence stays the same, but the standard is stricter."
        },
        {
         "w": "$0.03 < 0.05$: reject $H_0$",
         "r": "There is enough evidence that red is too common.",
         "m": "A1"
        },
        {
         "w": "$0.03 > 0.01$: do not reject $H_0$",
         "r": "At this stricter level, the evidence is not enough.",
         "m": "A1",
         "rules": [
          [
           "Decision from a p-value",
           "p-value $< \\alpha$: reject $H_0$; otherwise do not reject $H_0$",
           "p-value $0.03$ with $\\alpha = 0.05$ and $\\alpha = 0.01$"
          ]
         ],
         "y": "The significance level $\\alpha$ is how unlikely a result must be before you stop believing the claim."
        },
        {
         "k": "A smaller level always makes it harder to reject, and that is what happens here."
        }
       ],
       "ans": "Reject $H_0$ at $0.05$; do not reject it at $0.01$"
      },
      {
       "label": "d",
       "marks": 1,
       "text": "Pim says, \"So there is a $3\\%$ chance that my spinner is fair.\" Is Pim right?",
       "sol": [
        {
         "p": "Look at what the $3\\%$ counted: trials of a spinner that is already fair."
        },
        {
         "w": "No: a fair spinner gives $16$ or more reds about $3\\%$ of the time",
         "r": "The $3\\%$ describes the results, not the spinner.",
         "m": "R1",
         "rules": [
          [
           "p-value",
           "the probability of a result at least this far from the claim, if $H_0$ is true",
           "it is worked out as if $H_0$ were true"
          ]
         ],
         "y": "A small p-value means that the result would be surprising if the claim were true."
        },
        {
         "k": "The computer used only a fair spinner, so it cannot say how likely a fair spinner is."
        }
       ],
       "ans": "No, the $3\\%$ is the chance of such a result from a fair spinner"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "c9-a-s-m1",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A coach writes down four things about each player. Which one is qualitative?",
   "opts": [
    {
     "t": "The number of goals this season",
     "fb": "A number of goals is a count.",
     "ok": false,
     "y": "Did not look for the category."
    },
    {
     "t": "The height in centimeters",
     "fb": "A height is a measurement.",
     "ok": false,
     "y": "Did not look for the category."
    },
    {
     "t": "The time for a $100$ m run",
     "fb": "A time is a measurement.",
     "ok": false,
     "y": "Did not look for the category."
    },
    {
     "t": "The position in the team",
     "fb": "\"Goalkeeper\" is a category.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Think of one answer for each list item. Qualitative data are names or labels."
    },
    {
     "w": "Position: \"goalkeeper\", \"defender\" and so on",
     "r": "These are categories, not amounts.",
     "rules": [
      [
       "Types of data",
       "qualitative: categories or labels; quantitative: counts or measurements",
       ""
      ]
     ],
     "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
    },
    {
     "k": "You can find a mean height, a mean number of goals and a mean time, but not a mean position."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-m2",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The mean and the median time in a race are both $48$ minutes. One slow runner's time is changed from $70$ to $95$ minutes. What happens?",
   "opts": [
    {
     "t": "Both stay the same.",
     "fb": "The total changes by $25$ minutes.",
     "ok": false,
     "y": "Thought that one value cannot change the mean."
    },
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
    2
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Two classes took the same test. Both have mean $70$. The standard deviations are $4$ in Class 1 and $15$ in Class 2. What is the best conclusion?",
   "opts": [
    {
     "t": "Scores in Class 1 are closer together, so the students are at a more similar level.",
     "fb": "A small standard deviation means small distances from the mean.",
     "ok": true
    },
    {
     "t": "Every student in Class 1 has a score from $66$ to $74$.",
     "fb": "Some scores are more than one standard deviation away.",
     "ok": false,
     "y": "Took the standard deviation as a strict limit."
    },
    {
     "t": "Class 2 has more students.",
     "fb": "The standard deviation does not count students.",
     "ok": false,
     "y": "Mixed up spread and size."
    },
    {
     "t": "Class 2 did better on the test.",
     "fb": "The means are equal.",
     "ok": false,
     "y": "Took a larger standard deviation as a better result."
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
    3
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "The daily pay of the workers in a shop has mean $450$ baht and standard deviation $60$ baht. Everyone's pay is raised by $5\\%$ and then by another $25$ baht. What is the new standard deviation?",
   "opts": [
    {
     "t": "$85$ baht",
     "fb": "The $5\\%$ matters and the $25$ baht does not.",
     "ok": false,
     "y": "Used only the part that has no effect."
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
     "t": "$60$ baht",
     "fb": "A percent raise gives more to those who earn more.",
     "ok": false,
     "y": "Assumed that a raise never changes the spread."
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
    4
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-m5",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "Which box plot shows the data $3, \\; 5, \\; 6, \\; 8, \\; 9, \\; 12, \\; 16$?\n\n[[boxplot 0 18 2 | 3 5 8 12 16 | P | 3 6 8 9 16 | Q | 3 5 8.5 12 16 | R | 5 6 8 9 12 | S]]",
   "opts": [
    {
     "t": "S",
     "fb": "The whiskers must reach the smallest and the largest value.",
     "ok": false,
     "y": "Left out the smallest and the largest value."
    },
    {
     "t": "R",
     "fb": "With $7$ values the median is one of the values, the $4$th.",
     "ok": false,
     "y": "Found a number halfway between two values."
    },
    {
     "t": "P",
     "fb": "The five-number summary is $3, 5, 8, 12, 16$.",
     "ok": true
    },
    {
     "t": "Q",
     "fb": "The quartiles are the middle values of the lower three and the upper three numbers.",
     "ok": false,
     "y": "Took the values next to the median as the quartiles."
    }
   ],
   "sol": [
    {
     "p": "The seven values are in order. Find the median first, then the middle of each half."
    },
    {
     "w": "median $= 8$",
     "r": "The $4$th of the $7$ values.",
     "rules": [
      [
       "Median",
       "the middle value of the ordered data, or halfway between the two middle values",
       "$7$ values"
      ]
     ],
     "y": "Half the values lie on each side, so one extreme value barely moves it."
    },
    {
     "w": "$Q_1 = 5$ and $Q_3 = 12$",
     "r": "The middle of $3, 5, 6$ and the middle of $9, 12, 16$.",
     "rules": [
      [
       "Quartiles",
       "$Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half; leave out the middle value when $n$ is odd",
       "leave out the median"
      ]
     ],
     "y": "The median cuts the ordered data in two, and each half is cut in two again."
    },
    {
     "k": "The whiskers end at $3$ and $16$. Only P and Q have these ends and a line at $8$, and only P has the box from $5$ to $12$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The box plots show the marks of two classes.\n\n[[boxplot 0 50 10 | 8 20 26 38 48 | Class P | 14 24 30 34 42 | Class Q | xl Marks]]\n\nWhich class is more consistent?",
   "opts": [
    {
     "t": "Class P, because it has the highest mark",
     "fb": "One high mark does not show consistency.",
     "ok": false,
     "y": "Looked only at the largest value."
    },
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
   "id": "c9-a-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A histogram shows the masses of $60$ parcels with intervals of $2$ kg. The bar from $4$ to $6$ kg has a height of $15$. What does this mean?",
   "opts": [
    {
     "t": "$15$ parcels have a mass from $4$ kg to less than $6$ kg.",
     "fb": "The height is the count in the interval.",
     "ok": true
    },
    {
     "t": "$15$ parcels have a mass of exactly $5$ kg.",
     "fb": "The bar stands for a whole interval.",
     "ok": false,
     "y": "Used the middle of the bar as the only value."
    },
    {
     "t": "The parcels in this interval have a total mass of $15$ kg.",
     "fb": "The height counts parcels.",
     "ok": false,
     "y": "Read the height as a mass."
    },
    {
     "t": "$15\\%$ of the parcels are in this interval.",
     "fb": "$15$ of $60$ is $25\\%$.",
     "ok": false,
     "y": "Read a count as a percent."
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
    7
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-m8",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "The table shows $75$ books.\n\n| ¦ English ¦ Thai ¦ Total\n| Novel ¦ $18$ ¦ $27$ ¦ $45$\n| Other ¦ $12$ ¦ $18$ ¦ $30$\n| Total ¦ $30$ ¦ $45$ ¦ $75$\n\nOne book is chosen at random. What is $P(\\text{novel} \\cup \\text{English})$?",
   "opts": [
    {
     "t": "$\\dfrac{75}{75}$",
     "fb": "The $18$ English novels are counted twice here.",
     "ok": false,
     "y": "Added the two totals."
    },
    {
     "t": "$\\dfrac{39}{75}$",
     "fb": "The English novels belong to \"or\" as well.",
     "ok": false,
     "y": "Left out the overlap."
    },
    {
     "t": "$\\dfrac{18}{75}$",
     "fb": "This is \"novel and English\".",
     "ok": false,
     "y": "Found the overlap only."
    },
    {
     "t": "$\\dfrac{57}{75}$",
     "fb": "Add the three cells that are a novel, in English or both.",
     "ok": true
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
    8
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-m9",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A dentist asks $160$ patients if they floss and if they had a problem this year.\n\n| ¦ Problem ¦ No problem ¦ Total\n| Flosses ¦ $16$ ¦ $64$ ¦ $80$\n| Does not floss ¦ $32$ ¦ $48$ ¦ $80$\n| Total ¦ $48$ ¦ $112$ ¦ $160$\n\nWhat percent of the patients with a problem floss?",
   "opts": [
    {
     "t": "$10\\%$",
     "fb": "This is the percent of all patients.",
     "ok": false,
     "y": "Divided by the grand total."
    },
    {
     "t": "$33.3\\%$",
     "fb": "$16$ of the $48$ patients with a problem.",
     "ok": true
    },
    {
     "t": "$20\\%$",
     "fb": "This is the percent of flossers with a problem.",
     "ok": false,
     "y": "Turned the condition around."
    },
    {
     "t": "$30\\%$",
     "fb": "This is the percent of patients with a problem.",
     "ok": false,
     "y": "Used a total in place of a cell."
    }
   ],
   "sol": [
    {
     "p": "The words after \"of the\" name the group: patients with a problem. Use that column only."
    },
    {
     "w": "$\\dfrac{16}{48} = 33.3\\%$",
     "r": "Divide the cell by the column total.",
     "rules": [
      [
       "Conditional relative frequency",
       "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
       "$16$ out of $48$"
      ]
     ],
     "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
    },
    {
     "k": "The other $32$ of the $48$ are two thirds, so $16$ must be one third."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-m10",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The scatterplot shows $9$ days at a farm: hours of sun and kilograms of fruit dried.\n\n[[scatter 0 12 2 0 60 10 | dots 1,6 2,13 3,14 4,22 5,24 6,33 7,34 8,43 9,45 | xl Sun (hours) | yl Dried fruit (kg)]]\n\nWhich description is best?",
   "opts": [
    {
     "t": "Strong, negative and linear",
     "fb": "The points rise from left to right.",
     "ok": false,
     "y": "Mixed up the direction."
    },
    {
     "t": "Strong, positive and linear",
     "fb": "The points rise close to a line.",
     "ok": true
    },
    {
     "t": "Strong, positive and curved",
     "fb": "The rise is about the same everywhere.",
     "ok": false,
     "y": "Took small ups and downs as a curve."
    },
    {
     "t": "Weak, positive and linear",
     "fb": "The points are close to a line.",
     "ok": false,
     "y": "Judged the strength by the direction."
    }
   ],
   "sol": [
    {
     "p": "Name the direction, the form and the strength, one after the other."
    },
    {
     "w": "Rising, along a line, with little scatter",
     "r": "Read the points from left to right.",
     "rules": [
      [
       "Describing a scatterplot",
       "direction, form, strength and unusual features, in context",
       ""
      ]
     ],
     "y": "Together these say what a person who cannot see the graph needs to know."
    },
    {
     "k": "From $1$ to $5$ hours the fruit grows by $18$ kg, and from $5$ to $9$ hours by $21$ kg, almost the same."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-m11",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A line that predicts the monthly water bill $y$, in baht, from the number of people $x$ in a home is $\\hat{y} = 85 + 62x$. Which statement is right?",
   "opts": [
    {
     "t": "A home with $1$ person has a predicted bill of $62$ baht.",
     "fb": "It is $85 + 62 = 147$ baht.",
     "ok": false,
     "y": "Left out the intercept."
    },
    {
     "t": "$62\\%$ of the homes have a bill above $85$ baht.",
     "fb": "The line says nothing about percents of homes.",
     "ok": false,
     "y": "Read the slope as a percent."
    },
    {
     "t": "Each extra person raises the predicted bill by $62$ baht.",
     "fb": "The slope is the change for $1$ more person.",
     "ok": true
    },
    {
     "t": "Each extra person raises the predicted bill by $85$ baht.",
     "fb": "$85$ is the prediction for $0$ people.",
     "ok": false,
     "y": "Swapped slope and intercept."
    }
   ],
   "sol": [
    {
     "p": "Compare the predictions for $x$ people and $x + 1$ people."
    },
    {
     "w": "$62$ baht for each person",
     "r": "Read the number that multiplies $x$, with its units.",
     "rules": [
      [
       "Slope of a regression line",
       "the predicted change in $y$ for each increase of $1$ in $x$",
       "$b = 62$"
      ]
     ],
     "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
    },
    {
     "k": "$2$ people: $209$ baht. $3$ people: $271$ baht. The difference is $62$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-m12",
   "type": "mcq",
   "kind": "First step",
   "stem": "A regression line predicts the mass of a melon in kilograms from its width in centimeters. A melon has a residual of $0.4$ kg, and its predicted mass is $2.9$ kg. How do you find its actual mass?",
   "opts": [
    {
     "t": "$2.9 + 0.4$",
     "fb": "Actual is predicted plus residual.",
     "ok": true
    },
    {
     "t": "$2.9 - 0.4$",
     "fb": "This gives a melon below the line.",
     "ok": false,
     "y": "Used the wrong order in the residual."
    },
    {
     "t": "$0.4 - 2.9$",
     "fb": "A mass cannot be negative.",
     "ok": false,
     "y": "Subtracted in the wrong direction."
    },
    {
     "t": "$2.9 \\times 0.4$",
     "fb": "The residual is a difference, not a factor.",
     "ok": false,
     "y": "Multiplied in place of adding."
    }
   ],
   "sol": [
    {
     "p": "A positive residual means that the melon is heavier than predicted."
    },
    {
     "w": "$0.4 = y - 2.9$",
     "r": "Let $y$ be the actual mass and write the definition.",
     "rules": [
      [
       "Residual",
       "residual $=$ actual value $-$ predicted value",
       "predicted $2.9$"
      ]
     ],
     "y": "It is the vertical gap between a data point and the model."
    },
    {
     "w": "$y = 2.9 + 0.4 = 3.3$",
     "r": "Add $2.9$ to both sides."
    },
    {
     "k": "$3.3$ kg is above $2.9$ kg, as a point above the line should be."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-m13",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Health advice says that teenagers sleep $8$ hours a night on average. A nurse tests whether the mean is less than $8$ hours. The p-value is $0.003$. What is the best conclusion at a significance level of $0.05$?",
   "opts": [
    {
     "t": "There is no evidence that the mean is less than $8$ hours",
     "fb": "A very small p-value is strong evidence.",
     "ok": false,
     "y": "Read a small p-value as little evidence."
    },
    {
     "t": "The mean is less than $8$ hours with probability $0.003$",
     "fb": "The p-value is not the chance that a hypothesis is true.",
     "ok": false,
     "y": "Attached the p-value to $H_a$."
    },
    {
     "t": "There is evidence that the mean is less than $8$ hours",
     "fb": "$0.003 < 0.05$, so reject $H_0$.",
     "ok": true
    },
    {
     "t": "It is proved that every teenager sleeps less than $8$ hours",
     "fb": "The test is about the mean, and it gives evidence, not proof.",
     "ok": false,
     "y": "Went from the mean to every person."
    }
   ],
   "sol": [
    {
     "p": "Compare the p-value with $0.05$. Then choose the sentence that talks about evidence and about the mean."
    },
    {
     "w": "$0.003 < 0.05$, so reject $H_0$",
     "r": "The p-value is below the significance level.",
     "rules": [
      [
       "Decision from a p-value",
       "p-value $< \\alpha$: reject $H_0$; otherwise do not reject $H_0$",
       "p-value $0.003$, $\\alpha = 0.05$"
      ]
     ],
     "y": "The significance level $\\alpha$ is how unlikely a result must be before you stop believing the claim."
    },
    {
     "w": "Evidence that the mean is less than $8$ hours",
     "r": "Rejecting the null hypothesis supports the alternative hypothesis."
    },
    {
     "k": "If the true mean were $8$ hours, such a sample would come up about $3$ times in $1000$."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A movie list",
   "stem": "Tao makes a list of movies. For each movie he writes the length in minutes, the kind of movie, and a movie ID such as $5081$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Say if each of the three is quantitative or qualitative.",
     "sol": [
      {
       "p": "For each one, ask if the answer counts or measures something, or if it is only a name."
      },
      {
       "w": "Length: quantitative",
       "r": "A length in minutes is a measurement.",
       "m": "A1",
       "rules": [
        [
         "Types of data",
         "qualitative: categories or labels; quantitative: counts or measurements",
         "a measurement"
        ]
       ],
       "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
      },
      {
       "w": "Kind of movie: qualitative",
       "r": "\"Comedy\" is a category.",
       "m": "A1",
       "rules": [
        [
         "Types of data",
         "qualitative: categories or labels; quantitative: counts or measurements",
         "a category"
        ]
       ],
       "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
      },
      {
       "w": "Movie ID: qualitative",
       "r": "The digits are a label.",
       "m": "A1",
       "rules": [
        [
         "Types of data",
         "qualitative: categories or labels; quantitative: counts or measurements",
         "a label"
        ]
       ],
       "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
      },
      {
       "k": "Only the length has a sensible mean, for example \"the movies are $108$ minutes long on average\"."
      }
     ],
     "ans": "Length: quantitative. Kind: qualitative. Movie ID: qualitative"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$9$ of the $24$ movies are comedies. What percent is this? Which measure tells you the most common kind of movie?",
     "sol": [
      {
       "p": "Divide the part by the whole. For categories, the most common one has a name."
      },
      {
       "w": "$\\dfrac{9}{24} = 0.375 = 37.5\\%$",
       "r": "$9$ of all $24$ movies.",
       "m": "A1",
       "rules": [
        [
         "Relative frequency",
         "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
         "part $9$, group total $24$"
        ]
       ],
       "y": "Counting per $100$ puts groups of different sizes on equal terms."
      },
      {
       "w": "The mode",
       "r": "It is the kind that appears most often.",
       "m": "A1",
       "rules": [
        [
         "Mode",
         "the value that appears most often",
         ""
        ]
       ],
       "y": "It names the most common result, and there can be none or several."
      },
      {
       "k": "A quarter of $24$ is $6$ and a half is $12$. $9$ is halfway between, and so is $37.5\\%$."
      }
     ],
     "ans": "$37.5\\%$; the mode"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-f2",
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
    2
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-f3",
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
    3
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-f4",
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
    4
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Text messages",
   "stem": "Ten students count the messages that they sent in one day.\n$$14, \\; 22, \\; 9, \\; 30, \\; 17, \\; 25, \\; 12, \\; 20, \\; 34, \\; 16$$",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the five-number summary.",
     "sol": [
      {
       "p": "Put the values in order. With $10$ values, the median is halfway between the $5$th and the $6$th value."
      },
      {
       "w": "$9, 12, 14, 16, 17, 20, 22, 25, 30, 34$",
       "r": "Write the values from smallest to largest.",
       "m": "M1"
      },
      {
       "w": "median $= \\dfrac{17 + 20}{2} = 18.5$",
       "r": "Two values in the middle.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "$5$th and $6$th values"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "w": "$Q_1 = 14$ and $Q_3 = 25$",
       "r": "The middle of the lower five and of the upper five values.",
       "m": "A1",
       "rules": [
        [
         "Quartiles",
         "$Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half; leave out the middle value when $n$ is odd",
         "lower half $9$ to $17$, upper half $20$ to $34$"
        ]
       ],
       "y": "The median cuts the ordered data in two, and each half is cut in two again."
      },
      {
       "w": "$9, \\; 14, \\; 18.5, \\; 25, \\; 34$",
       "r": "Add the smallest and the largest value.",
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
       "k": "Two values lie below $14$, and two lie above $25$."
      }
     ],
     "ans": "$9, \\; 14, \\; 18.5, \\; 25, \\; 34$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Draw a box plot. There are no outliers.",
     "sol": [
      {
       "p": "Use a scale that fits all five numbers."
      },
      {
       "w": "box from $14$ to $25$ with a line at $18.5$",
       "r": "The box goes from $Q_1$ to $Q_3$.",
       "m": "M1",
       "rules": [
        [
         "Boxplot",
         "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
         "$Q_1 = 14$, median $18.5$, $Q_3 = 25$"
        ]
       ],
       "y": "It draws the five-number summary, so each part holds about a quarter of the data."
      },
      {
       "w": "[[boxplot 0 40 5 | 9 14 18.5 25 34 | xl Messages]]",
       "r": "Draw the whiskers to $9$ and $34$.",
       "m": "A1"
      },
      {
       "k": "The plot is $34 - 9 = 25$ messages wide, and the box is $25 - 14 = 11$ wide."
      }
     ],
     "ans": "Box $14$ to $25$ with a line at $18.5$, whiskers to $9$ and $34$"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-f6",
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
   "id": "c9-a-s-f7",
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
    7
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-f8",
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
    8
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Learning to drive",
   "stem": "A driving school has $300$ learners. The table shows if they practiced at home and if they passed the first test.\n\n| ¦ Passed ¦ Failed ¦ Total\n| Practiced at home ¦ $126$ ¦ $54$ ¦ $180$\n| Did not practice ¦ $48$ ¦ $72$ ¦ $120$\n| Total ¦ $174$ ¦ $126$ ¦ $300$",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "What percent of all learners passed?",
     "sol": [
      {
       "p": "Every learner counts here, and home practice does not matter."
      },
      {
       "w": "$\\dfrac{174}{300} = 58\\%$",
       "r": "Divide a column total by the grand total.",
       "m": "A1",
       "rules": [
        [
         "Marginal relative frequency",
         "$\\dfrac{\\text{row or column total}}{\\text{grand total}}$",
         "$174$ out of $300$"
        ]
       ],
       "y": "It uses only the margins of the table, so the other variable is ignored."
      },
      {
       "k": "The $126$ who failed are $42\\%$, which completes the whole."
      }
     ],
     "ans": "$58\\%$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Compare the percent who passed among learners who practiced at home and learners who did not.",
     "sol": [
      {
       "p": "Find a percent for each row, because the two groups are not the same size."
      },
      {
       "w": "$\\dfrac{126}{180} = 70\\%$",
       "r": "Find the percent for home practice.",
       "m": "M1",
       "rules": [
        [
         "Conditional relative frequency",
         "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
         "$126$ out of $180$, then $48$ out of $120$"
        ]
       ],
       "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
      },
      {
       "w": "$\\dfrac{48}{120} = 40\\%$",
       "r": "Find the percent for the other learners.",
       "m": "A1"
      },
      {
       "w": "A greater percent of the learners with home practice passed, $70\\%$ compared with $40\\%$",
       "r": "Compare in context.",
       "m": "A1"
      },
      {
       "k": "The overall $58\\%$ is between the two and closer to $70\\%$, since the first group is larger."
      }
     ],
     "ans": "$70\\%$ with practice, greater than $40\\%$ without"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "What percent of the learners who passed had practiced at home? Give the answer to $1$ decimal place.",
     "sol": [
      {
       "p": "The group is now everyone who passed, so the total comes from the first column."
      },
      {
       "w": "$\\dfrac{126}{174} = 72.4\\%$ $(72.4137\\ldots)$",
       "r": "Divide by the column total.",
       "m": "A1",
       "rules": [
        [
         "Conditional relative frequency",
         "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
         "$126$ out of $174$"
        ]
       ],
       "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
      },
      {
       "k": "Three quarters of $174$ is $130.5$, so a little under $75\\%$ is right."
      }
     ],
     "ans": "$72.4\\%$"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Noise and distance",
   "stem": "A student measures the noise of a road at different distances.\n\n| Distance (m) ¦ $10$ ¦ $20$ ¦ $30$ ¦ $40$ ¦ $60$ ¦ $80$ ¦ $100$\n| Noise (dB) ¦ $78$ ¦ $70$ ¦ $66$ ¦ $63$ ¦ $59$ ¦ $57$ ¦ $56$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Draw a scatterplot with distance on the $x$-axis.",
     "sol": [
      {
       "p": "The noise depends on the distance, so distance goes across. Choose scales that show all $7$ points."
      },
      {
       "w": "Plot $(10, 78)$, $(20, 70)$ and so on up to $(100, 56)$",
       "r": "Use one column for each point.",
       "m": "M1"
      },
      {
       "w": "[[scatter 0 110 10 50 80 5 | dots 10,78 20,70 30,66 40,63 60,59 80,57 100,56 | xl Distance (m) | yl Noise (dB)]]",
       "r": "Label the axes with units.",
       "m": "A1",
       "rules": [
        [
         "Describing a scatterplot",
         "direction, form, strength and unusual features, in context",
         ""
        ]
       ],
       "y": "Together these say what a person who cannot see the graph needs to know."
      },
      {
       "k": "The points should run from the top left to the bottom right."
      }
     ],
     "ans": "Seven points from $(10, 78)$ to $(100, 56)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Describe the relationship in context.",
     "sol": [
      {
       "p": "Cover direction, form and strength, and use the names of both variables."
      },
      {
       "w": "Negative: farther from the road the noise tends to be lower",
       "r": "Give the direction in context.",
       "m": "A1"
      },
      {
       "w": "Curved: the noise falls quickly at first and then more slowly",
       "r": "Give the form.",
       "m": "A1"
      },
      {
       "w": "Strong: the points lie close to a smooth curve",
       "r": "Give the strength.",
       "m": "A1",
       "rules": [
        [
         "Describing a scatterplot",
         "direction, form, strength and unusual features, in context",
         ""
        ]
       ],
       "y": "Together these say what a person who cannot see the graph needs to know."
      },
      {
       "k": "The first $10$ m lower the noise by $8$ dB, but the last $20$ m by only $1$ dB."
      }
     ],
     "ans": "Strong, negative and curved: less noise farther away, with a slower and slower fall"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Height of a plant",
   "stem": "The height of a plant, $y$ cm, was recorded $x$ weeks after planting.\n\n| $x$ ¦ $2$ ¦ $4$ ¦ $5$ ¦ $7$ ¦ $9$ ¦ $10$\n| $y$ ¦ $15$ ¦ $21$ ¦ $26$ ¦ $31$ ¦ $38$ ¦ $43$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the equation of the regression line of $y$ on $x$.",
     "sol": [
      {
       "p": "Let the calculator fit a straight line to the six pairs."
      },
      {
       "w": "Run STAT, CALC, REG, X, ax+b",
       "r": "Enter the data in two lists.",
       "m": "M1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "$y = ax + b$"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "$y = 3.42x + 7.93$",
       "r": "Round to 3 significant figures.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 13 0 55 | line 3.42,7.93 | dots 2,15 4,21 5,26 7,31 9,38 10,43 | xl x (weeks) | yl y (cm) | step 2 10]]",
       "c": ""
      },
      {
       "k": "The line passes close to all six dots."
      }
     ],
     "ans": "$y = 3.42x + 7.93$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "State the value of $r$ and describe the association.",
     "sol": [
      {
       "p": "Read the second number on the output screen."
      },
      {
       "w": "$r = 0.997$, strong and positive",
       "r": "Read and describe.",
       "m": "A1",
       "rules": [
        [
         "Correlation coefficient",
         "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
         "close to $1$"
        ]
       ],
       "y": "It measures how closely the points gather around one straight line."
      },
      {
       "k": "Taller plants go with later weeks in every step of the table."
      }
     ],
     "ans": "$r = 0.997$, a strong positive linear association"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "What does the number $3.42$ mean here?",
     "sol": [
      {
       "p": "The coefficient of $x$ is a rate."
      },
      {
       "w": "The plant grows about $3.42$ cm each week",
       "r": "Read the slope with units.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "cm per week"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "From week $2$ to week $10$ the rise is $28$ cm, about $3.5$ each week."
      }
     ],
     "ans": "It grows about $3.42$ cm per week"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Predict the height at $12$ weeks and comment on its reliability.",
     "sol": [
      {
       "p": "Substitute, then ask whether the week is inside the data."
      },
      {
       "w": "$3.416(12) + 7.93 = 48.9$ cm",
       "r": "Use the unrounded line.",
       "m": "A1",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "$x = 12$"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "Less reliable, since $12$ weeks is outside $2$ to $10$",
       "r": "State the range of the data.",
       "m": "R1",
       "rules": [
        [
         "Interpolation and extrapolation",
         "inside the data range: interpolation. Outside: extrapolation",
         "beyond the data"
        ]
       ],
       "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
      },
      {
       "k": "The prediction is a little above the last reading of $43$ cm."
      }
     ],
     "ans": "About $48.9$ cm; an extrapolation, so less reliable"
    }
   ],
   "marks": 6,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Boat trips",
   "stem": "The line $y = 4x + 25$ predicts the number of passengers on a boat trip from the temperature, $x$ degrees above $20^\\circ$C.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "When $x = 9$, there are $57$ passengers. Find the residual.",
     "sol": [
      {
       "p": "Compare the real number with the number that the line predicts."
      },
      {
       "w": "$4(9) + 25 = 61$",
       "r": "Find the prediction.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 9$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$57 - 61 = -4$",
       "r": "Subtract the prediction from the real value.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "real value $57$, predicted value $61$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "$61 - 4 = 57$, the number of passengers that was counted."
      }
     ],
     "ans": "$-4$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What does your answer tell the boat company?",
     "sol": [
      {
       "p": "The sign shows if the real number is above or below the prediction."
      },
      {
       "w": "There were $4$ passengers fewer than the line predicts",
       "r": "The residual is negative.",
       "m": "R1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "real value smaller than the predicted value"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "$57$ is less than $61$, by $4$."
      }
     ],
     "ans": "$4$ fewer passengers than predicted"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "On another day the residual is $6$ and $x = 5$. How many passengers were there?",
     "sol": [
      {
       "p": "Find the prediction, then add the residual."
      },
      {
       "w": "$4(5) + 25 = 45$",
       "r": "Put $x = 5$ into the line.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 5$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$45 + 6 = 51$",
       "r": "The real value is above the prediction.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "predicted value $45$, residual $6$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "$51$ is more than the $45$ on the line, as a positive residual should give."
      }
     ],
     "ans": "$51$ passengers"
    }
   ],
   "marks": 5,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "Phone battery",
   "stem": "A company says that the battery of its phone lasts $12$ hours on average. A group of users thinks that the mean is lower. They test a random sample of phones, and the p-value is $0.02$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the null and alternative hypotheses.",
     "sol": [
      {
       "p": "The company's claim has an exact value, so the test starts there. The users' idea gives the direction of the other hypothesis."
      },
      {
       "w": "$H_0$: the mean battery life is $12$ hours",
       "r": "Use the claim, with \"equals\".",
       "m": "A1",
       "rules": [
        [
         "Null hypothesis",
         "$H_0$: the value that is claimed, with an equals sign",
         "the claimed value is $12$ hours"
        ]
       ],
       "y": "A test needs one exact value to start from, so that it can say which results are usual."
      },
      {
       "w": "$H_a$: the mean battery life is less than $12$ hours",
       "r": "\"Lower\" means less than.",
       "m": "A1",
       "rules": [
        [
         "Alternative hypothesis",
         "$H_a$: the value is less than, greater than, or not equal to the claim",
         "less than"
        ]
       ],
       "y": "It states what you suspect, so its sign comes from the words of the question."
      },
      {
       "k": "Both statements are about all the phones, not only the ones that were tested."
      }
     ],
     "ans": "$H_0$: mean $= 12$ hours; $\\; H_a$: mean $< 12$ hours"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Decide at a significance level of $0.05$. Write your conclusion in context.",
     "sol": [
      {
       "p": "Compare $0.02$ with $0.05$, then say what it means for the batteries."
      },
      {
       "w": "$0.02 < 0.05$, so reject $H_0$",
       "r": "The p-value is below the significance level.",
       "m": "M1",
       "rules": [
        [
         "Decision from a p-value",
         "p-value $< \\alpha$: reject $H_0$; otherwise do not reject $H_0$",
         "p-value $0.02$, $\\alpha = 0.05$"
        ]
       ],
       "y": "The significance level $\\alpha$ is how unlikely a result must be before you stop believing the claim."
      },
      {
       "w": "There is evidence that the mean battery life is less than $12$ hours",
       "r": "Write the decision in context.",
       "m": "A1"
      },
      {
       "k": "If the claim were true, a sample like this would come up only about $2$ times in $100$."
      }
     ],
     "ans": "Reject $H_0$: there is evidence that the batteries last less than $12$ hours on average"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Would the decision change at a significance level of $0.01$?",
     "sol": [
      {
       "p": "Keep the same p-value and compare it with the new level."
      },
      {
       "w": "Yes: $0.02 > 0.01$, so do not reject $H_0$",
       "r": "The stricter level needs stronger evidence.",
       "m": "A1",
       "rules": [
        [
         "Decision from a p-value",
         "p-value $< \\alpha$: reject $H_0$; otherwise do not reject $H_0$",
         "p-value $0.02$, $\\alpha = 0.01$"
        ]
       ],
       "y": "The significance level $\\alpha$ is how unlikely a result must be before you stop believing the claim."
      },
      {
       "k": "$0.02$ is between $0.01$ and $0.05$, so the two levels give different decisions."
      }
     ],
     "ans": "Yes, $H_0$ would not be rejected"
    }
   ],
   "marks": 5,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-f14",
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
    3
   ],
   "calc": true
  },
  {
   "id": "c9-a-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "Weeks of training",
   "stem": "A running club records the number of weeks a runner has trained, $x$, and the distance the runner can run without a break, $y$ kilometers.\n\n| $x$ ¦ $2$ ¦ $4$ ¦ $5$ ¦ $7$ ¦ $8$ ¦ $10$\n| $y$ ¦ $3.0$ ¦ $4.1$ ¦ $4.4$ ¦ $5.7$ ¦ $6.1$ ¦ $7.3$\n\nGive rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Describe the relationship shown by the scatterplot.\n\n[[scatter 0 12 2 0 10 2 | dots 2,3 4,4.1 5,4.4 7,5.7 8,6.1 10,7.3 | xl Weeks | yl Distance (km)]]",
     "sol": [
      {
       "p": "Give direction, form and strength, and then the meaning for runners."
      },
      {
       "w": "Positive and linear",
       "r": "Read the points from left to right.",
       "m": "A1"
      },
      {
       "w": "Strong, with no unusual points",
       "r": "Judge how close they are to a line.",
       "m": "A1"
      },
      {
       "w": "Runners who have trained for more weeks tend to run farther without a break",
       "r": "Put it into context.",
       "m": "A1",
       "rules": [
        [
         "Describing a scatterplot",
         "direction, form, strength and unusual features, in context",
         ""
        ]
       ],
       "y": "Together these say what a person who cannot see the graph needs to know."
      },
      {
       "k": "Each new week adds a similar distance, about half a kilometer, so a line is a good description."
      }
     ],
     "ans": "Strong, positive, linear: more weeks go with longer distances"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $r$ and the regression line for predicting $y$ from $x$.",
     "sol": [
      {
       "p": "One regression screen shows the slope, the intercept and $r$."
      },
      {
       "w": "$r = 0.998$ $(0.998080\\ldots)$",
       "r": "Use CALC, REG, X, ax+b.",
       "m": "A1",
       "rules": [
        [
         "Line from the calculator",
         "Statistics menu: lists, then CALC, REG, X, ax+b; \"a\" is the slope and \"b\" the intercept",
         ""
        ]
       ],
       "y": "It works out the least-squares line from every point in the lists, so nothing is read by eye."
      },
      {
       "w": "Slope $0.535714\\ldots$, intercept $1.88571\\ldots$",
       "r": "Read the other two values.",
       "m": "M1"
      },
      {
       "w": "$\\hat{y} = 1.89 + 0.536x$",
       "r": "Round both to $3$ significant figures.",
       "m": "A1"
      },
      {
       "k": "At $7$ weeks this gives $5.64$ km, close to the $5.7$ km in the table."
      }
     ],
     "ans": "$r = 0.998$, $\\hat{y} = 1.89 + 0.536x$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Predict the distance after $6$ weeks of training.",
     "sol": [
      {
       "p": "$6$ is inside the data, so use the line."
      },
      {
       "w": "$1.89 + 0.536(6)$",
       "r": "Put $x = 6$ into the line.",
       "m": "M1",
       "rules": [
        [
         "Least-squares line",
         "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
         "$a = 1.89$, $b = 0.536$, $x = 6$"
        ]
       ],
       "y": "It balances the misses of all the points at once, so no other line misses by less overall."
      },
      {
       "w": "$= 5.11$ $(5.106)$",
       "r": "Add and round.",
       "m": "A1"
      },
      {
       "k": "It lies between the distances for $5$ and $7$ weeks, $4.4$ and $5.7$ km."
      }
     ],
     "ans": "$5.11$ km"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "The club writes, \"One more year of training adds about $28$ km.\" Give two reasons why this claim is weak.",
     "sol": [
      {
       "p": "Look at the size of $x$ for a year, and at what a regression can say about causes."
      },
      {
       "w": "A year is $52$ weeks, far outside the range of $2$ to $10$ weeks",
       "r": "Check the range.",
       "m": "R1",
       "rules": [
        [
         "Line of fit predictions",
         "trust them inside the range of the data; far outside it the trend may change",
         ""
        ]
       ],
       "y": "The line is built only from what was measured, so beyond that nothing supports it."
      },
      {
       "w": "The data come from observing runners, so other things may explain the longer distances",
       "r": "Check the claim of cause.",
       "m": "R1",
       "rules": [
        [
         "Association and cause",
         "an association alone does not show that one quantity causes the other",
         ""
        ]
       ],
       "y": "A third thing can push both quantities the same way, with no link between the two themselves."
      },
      {
       "k": "$52 \\times 0.536 = 27.9$ is where the claim comes from, but nobody in the data trained for more than $10$ weeks."
      }
     ],
     "ans": "It goes far beyond the data, and it treats an association as a cause"
    }
   ],
   "marks": 10,
   "pages": [
    10,
    11
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "c9-b-s-m1",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A teacher writes down four things about each student. Which one is quantitative?",
   "opts": [
    {
     "t": "The student ID",
     "fb": "An ID uses digits, but it is only a label.",
     "ok": false,
     "y": "Took a label made of digits for a number."
    },
    {
     "t": "The month of birth",
     "fb": "\"March\" is a category.",
     "ok": false,
     "y": "Did not look for a count or a measurement."
    },
    {
     "t": "The way to school",
     "fb": "\"By bus\" is a category.",
     "ok": false,
     "y": "Did not look for a count or a measurement."
    },
    {
     "t": "The distance from home to school",
     "fb": "A distance is a measurement.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Think of one answer for each list item. Quantitative data count or measure something."
    },
    {
     "w": "Distance: \"$3.2$ km\"",
     "r": "You can compare two distances by subtracting them.",
     "rules": [
      [
       "Types of data",
       "qualitative: categories or labels; quantitative: counts or measurements",
       ""
      ]
     ],
     "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
    },
    {
     "k": "\"The mean distance is $4$ km\" makes sense. \"The mean ID\" does not."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-m2",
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
     "t": "The mean is clearly greater.",
     "fb": "This is typical for a right skew.",
     "ok": false,
     "y": "Used the rule for a tail on the right."
    },
    {
     "t": "They are about equal.",
     "fb": "Both lie at the line of symmetry.",
     "ok": true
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
    2
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Two brands of lamp have the same mean life, $900$ hours. The standard deviations are $15$ hours for brand F and $80$ hours for brand G. A hotel wants to change all its lamps at the same time. Which brand is better?",
   "opts": [
    {
     "t": "Brand F, because its lamps last nearly the same time",
     "fb": "A small standard deviation means the lives are close to $900$ hours.",
     "ok": true
    },
    {
     "t": "Brand G, because its standard deviation is larger",
     "fb": "A larger value means that some lamps stop much earlier.",
     "ok": false,
     "y": "Thought that larger is better."
    },
    {
     "t": "Both are equal, because the means are equal",
     "fb": "The spread is very different.",
     "ok": false,
     "y": "Looked only at the mean."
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
    3
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A recipe book gives baking temperatures in Fahrenheit, with standard deviation $27^\\circ$F. To change to Celsius, use $C = \\dfrac59(F - 32)$. What is the standard deviation in Celsius?",
   "opts": [
    {
     "t": "$27^\\circ$C",
     "fb": "The size of a degree is different.",
     "ok": false,
     "y": "Assumed that a change of units leaves the spread alone."
    },
    {
     "t": "$48.6^\\circ$C",
     "fb": "This goes from Celsius to Fahrenheit.",
     "ok": false,
     "y": "Multiplied by $\\dfrac95$ instead of $\\dfrac59$."
    },
    {
     "t": "$15^\\circ$C",
     "fb": "Multiply by $\\dfrac59$ only.",
     "ok": true
    },
    {
     "t": "$-2.8^\\circ$C",
     "fb": "A spread is never negative.",
     "ok": false,
     "y": "Put the standard deviation into the formula for a temperature."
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
    4
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Find the lower quartile, $Q_1$, of $5, \\; 7, \\; 8, \\; 10, \\; 13, \\; 15, \\; 16, \\; 20$.",
   "opts": [
    {
     "t": "$11.5$",
     "fb": "This is the median of all eight values.",
     "ok": false,
     "y": "Gave the median."
    },
    {
     "t": "$7$",
     "fb": "The lower half has four values, so use two of them.",
     "ok": false,
     "y": "Took the second value."
    },
    {
     "t": "$7.5$",
     "fb": "The lower half is $5, 7, 8, 10$, and its median is halfway between $7$ and $8$.",
     "ok": true
    },
    {
     "t": "$8$",
     "fb": "Use both middle values of the lower half.",
     "ok": false,
     "y": "Took the third value."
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
   "id": "c9-b-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The box plots show how many minutes two trains are late.\n\n[[boxplot 0 24 2 | 1 3 5 8 22 | Train X | 2 6 9 12 16 | Train Y | xl Minutes late]]\n\nWhich statement is true?",
   "opts": [
    {
     "t": "Train Y is usually less late, because its longest delay is shorter.",
     "fb": "The longest delay is one value. The median of Train Y is greater.",
     "ok": false,
     "y": "Compared the largest values in place of the centers."
    },
    {
     "t": "Train X has more delays than Train Y, because its plot is longer.",
     "fb": "A box plot does not show how many values there are.",
     "ok": false,
     "y": "Read the length of the plot as a number of trains."
    },
    {
     "t": "Half of the delays of Train Y are longer than $12$ minutes.",
     "fb": "$12$ is the right end of the box, so only about $25\\%$ are longer.",
     "ok": false,
     "y": "Mixed up $Q_3$ and the median."
    },
    {
     "t": "Train X is usually less late, but it sometimes has a very long delay.",
     "fb": "Its median is $5$ minutes, and its right whisker reaches $22$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "\"Usually\" is about the center, so compare the medians. Then compare the whiskers."
    },
    {
     "w": "medians: $5$ and $9$ minutes",
     "r": "Train X has the smaller median.",
     "rules": [
      [
       "Boxplot",
       "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
       "the line in each box"
      ]
     ],
     "y": "It draws the five-number summary, so each part holds about a quarter of the data."
    },
    {
     "w": "longest delays: $22$ and $16$ minutes",
     "r": "Train X has the longer right whisker.",
     "rules": [
      [
       "Five-number summary",
       "smallest, lower quartile, median, upper quartile, largest",
       "largest values"
      ]
     ],
     "y": "The three cuts split the ordered data into four parts with about a quarter in each."
    },
    {
     "k": "The whole box of Train X, from $3$ to $8$, is to the left of the median of Train Y, $9$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-m7",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "The histogram shows the number of points in $40$ basketball games.\n\n[[bars hist 3 6 13 12 4 2 | 50 60 70 80 90 100 110 | xl Points | yl Games | vals]]\n\nWhich statement can be checked from the histogram?",
   "opts": [
    {
     "t": "The median number of points was exactly $75$.",
     "fb": "Only the interval of the median can be found.",
     "ok": false,
     "y": "Took the middle of a bar as the median."
    },
    {
     "t": "The highest number of points was $110$.",
     "fb": "It was from $100$ to under $110$.",
     "ok": false,
     "y": "Read the end of the scale as a value."
    },
    {
     "t": "In $18$ games there were at least $80$ points.",
     "fb": "$12 + 4 + 2 = 18$.",
     "ok": true
    },
    {
     "t": "In exactly $3$ games there were $55$ points.",
     "fb": "The bar covers from $50$ to under $60$.",
     "ok": false,
     "y": "Used the middle of the bar as a value."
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
    7
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The table shows how $64$ workers eat lunch.\n\n| ¦ Brings food ¦ Buys food ¦ Total\n| Office ¦ $14$ ¦ $26$ ¦ $40$\n| Shop ¦ $15$ ¦ $9$ ¦ $24$\n| Total ¦ $29$ ¦ $35$ ¦ $64$\n\nWhat does the fraction $\\dfrac{9}{64}$ show?",
   "opts": [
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
    },
    {
     "t": "The probability that a worker is from the shop or buys food",
     "fb": "That needs three cells, $\\dfrac{50}{64}$.",
     "ok": false,
     "y": "Mixed up \"and\" and \"or\"."
    },
    {
     "t": "The probability that a worker who buys food is from the shop",
     "fb": "That is $\\dfrac{9}{35}$.",
     "ok": false,
     "y": "Used the whole table for one column."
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
    8
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-m9",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A library records its $500$ visitors on one day.\n\n| ¦ Borrowed ¦ Did not borrow\n| Adult ¦ $135$ ¦ $165$\n| Child ¦ $140$ ¦ $60$\n\nWhich question has the answer $70\\%$?",
   "opts": [
    {
     "t": "What percent of the borrowers were children?",
     "fb": "That is $\\dfrac{140}{275} = 50.9\\%$.",
     "ok": false,
     "y": "Turned the condition around."
    },
    {
     "t": "What percent of the children borrowed something?",
     "fb": "$140$ of the $200$ children.",
     "ok": true
    },
    {
     "t": "What percent of the visitors borrowed something?",
     "fb": "That is $\\dfrac{275}{500} = 55\\%$.",
     "ok": false,
     "y": "Ignored the difference between adults and children."
    },
    {
     "t": "What percent of the visitors were children who borrowed something?",
     "fb": "That is $\\dfrac{140}{500} = 28\\%$.",
     "ok": false,
     "y": "Mixed up joint and conditional."
    }
   ],
   "sol": [
    {
     "p": "Work out the totals first. Then test each question by asking what its denominator is."
    },
    {
     "w": "Children: $140 + 60 = 200$",
     "r": "Add the row for children.",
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
     "w": "$\\dfrac{140}{200} = 70\\%$",
     "r": "Divide the borrowers among the children by all the children.",
     "rules": [
      [
       "Conditional relative frequency",
       "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
       "$140$ out of $200$"
      ]
     ],
     "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
    },
    {
     "k": "For adults the same question gives $\\dfrac{135}{300} = 45\\%$, so $70\\%$ belongs to the children only."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-m10",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "[[scatter 0 10 2 0 50 10 | dots 1,44 2,41 3,36 4,34 5,28 6,25 7,20 8,17 | open 8.5,42 | xl Practice (weeks) | yl Time for a puzzle (s)]]\n\nThe open point stands for one person, Kit. What is unusual about Kit?",
   "opts": [
    {
     "t": "Kit has the best result, because the point is high.",
     "fb": "A high point is a long time.",
     "ok": false,
     "y": "Read a large time as a good result."
    },
    {
     "t": "Kit practiced the least.",
     "fb": "The point is on the far right.",
     "ok": false,
     "y": "Mixed up the two axes."
    },
    {
     "t": "Kit practiced for many weeks but is still slow.",
     "fb": "The other people with about $8$ weeks need less than $20$ seconds.",
     "ok": true
    },
    {
     "t": "Kit is the slowest of all.",
     "fb": "One person takes $44$ seconds.",
     "ok": false,
     "y": "Read \"far from the pattern\" as \"largest value\"."
    }
   ],
   "sol": [
    {
     "p": "Read both coordinates of the open point, then compare it with the people who practiced about as long."
    },
    {
     "w": "About $8.5$ weeks and $42$ seconds",
     "r": "Read the point."
    },
    {
     "w": "The pattern would give Kit a time below $20$ seconds",
     "r": "Compare with the points nearby.",
     "rules": [
      [
       "Outlier",
       "a point that lies far from the pattern of the others",
       ""
      ]
     ],
     "y": "One unusual point can be spotted only by comparing it with where the rest lie."
    },
    {
     "k": "Neither value alone is unusual, since others have $44$ seconds and $8$ weeks. Only the pair is."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-m11",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A regression line is found from data with $x$ between $5$ and $20$. For which $x$ is its prediction least reliable?",
   "opts": [
    {
     "t": "$x = 6$",
     "fb": "That is inside the data.",
     "ok": false,
     "y": "Thought small inputs are unreliable."
    },
    {
     "t": "$x = 12$",
     "fb": "That is inside the data.",
     "ok": false,
     "y": "Thought the middle is uncertain."
    },
    {
     "t": "$x = 19$",
     "fb": "That is still inside the range.",
     "ok": false,
     "y": "Took any value near the edge as outside."
    },
    {
     "t": "$x = 60$",
     "fb": "This is far beyond the data.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Compare each value with the range of the data."
    },
    {
     "f": "[[geo auto 330 90 | arr 0,0 13,0 | seg 0,-0.15 0,0.15 | name 0,-0.75 0 | seg 2,-0.15 2,0.15 | name 2,-0.75 10 | seg 4,-0.15 4,0.15 | name 4,-0.75 20 | seg 6,-0.15 6,0.15 | name 6,-0.75 30 | seg 8,-0.15 8,0.15 | name 8,-0.75 40 | seg 10,-0.15 10,0.15 | name 10,-0.75 50 | seg 12,-0.15 12,0.15 | name 12,-0.75 60 | part 1,0.25 4,0.25 4,1.05 1,1.05 | name 2.5,0.65 data | dot 12,0 | name 12,0.7 60]]",
     "c": "The farther from the data, the less reliable the prediction."
    },
    {
     "w": "$60 > 20$, so it is an extrapolation",
     "r": "Find which value lies outside.",
     "rules": [
      [
       "Interpolation and extrapolation",
       "inside the data range: interpolation. Outside: extrapolation",
       "data from $5$ to $20$"
      ]
     ],
     "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
    },
    {
     "k": "The other three values all lie between $5$ and $20$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-m12",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "On a graph with a regression line, a data point is $3$ units directly below the line. What is its residual?",
   "opts": [
    {
     "t": "It cannot be found without the equation",
     "fb": "The vertical distance from the line is enough.",
     "ok": false,
     "y": "Thought that both values are needed."
    },
    {
     "t": "$3$",
     "fb": "A point below the line has a negative residual.",
     "ok": false,
     "y": "Lost the sign."
    },
    {
     "t": "$\\dfrac13$",
     "fb": "The residual is a difference, not a ratio.",
     "ok": false,
     "y": "Divided in place of subtracting."
    },
    {
     "t": "$-3$",
     "fb": "The actual value is $3$ less than the predicted value.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The residual is the signed vertical distance from the line to the point."
    },
    {
     "w": "actual $=$ predicted $- 3$",
     "r": "The point is below the line.",
     "rules": [
      [
       "Residual",
       "residual $=$ actual value $-$ predicted value",
       "actual minus predicted $= -3$"
      ]
     ],
     "y": "It is the vertical gap between a data point and the model."
    },
    {
     "k": "If the prediction is $10$, the point is at $7$, and $7 - 10 = -3$."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-m13",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Two groups test the same null hypothesis, $H_0$, with different samples. Group 1 gets a p-value of $0.20$ and Group 2 gets $0.04$. The significance level is $0.05$. Which statement is true?",
   "opts": [
    {
     "t": "Both groups reject $H_0$",
     "fb": "Compare each p-value with $0.05$.",
     "ok": false,
     "y": "Took any p-value below $0.5$ as small enough."
    },
    {
     "t": "Only Group 2 rejects $H_0$",
     "fb": "Only $0.04$ is below $0.05$.",
     "ok": true
    },
    {
     "t": "Group 1 has proved that $H_0$ is true",
     "fb": "Not rejecting is not the same as proving.",
     "ok": false,
     "y": "Took missing evidence as proof."
    },
    {
     "t": "Only Group 1 rejects $H_0$",
     "fb": "$0.20$ is above $0.05$.",
     "ok": false,
     "y": "Thought that a larger p-value is stronger evidence."
    }
   ],
   "sol": [
    {
     "p": "Make the same comparison twice, once for each group."
    },
    {
     "w": "$0.20 > 0.05$: do not reject",
     "r": "Group 1 does not have enough evidence."
    },
    {
     "w": "$0.04 < 0.05$: reject",
     "r": "Group 2 has enough evidence.",
     "rules": [
      [
       "Decision from a p-value",
       "p-value $< \\alpha$: reject $H_0$; otherwise do not reject $H_0$",
       "p-values $0.20$ and $0.04$, $\\alpha = 0.05$"
      ]
     ],
     "y": "The significance level $\\alpha$ is how unlikely a result must be before you stop believing the claim."
    },
    {
     "k": "The smaller p-value is always the stronger evidence, so Group 2 must be the one that rejects."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A pet clinic",
   "stem": "A pet clinic writes three things on each card: the mass of the animal, the kind of animal, and a card number such as $2070$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Say if each of the three is quantitative or qualitative.",
     "sol": [
      {
       "p": "For each one, ask if the answer counts or measures something, or if it is only a name."
      },
      {
       "w": "Mass: quantitative",
       "r": "A mass in kilograms is a measurement.",
       "m": "A1",
       "rules": [
        [
         "Types of data",
         "qualitative: categories or labels; quantitative: counts or measurements",
         "a measurement"
        ]
       ],
       "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
      },
      {
       "w": "Kind of animal: qualitative",
       "r": "\"Rabbit\" is a category.",
       "m": "A1",
       "rules": [
        [
         "Types of data",
         "qualitative: categories or labels; quantitative: counts or measurements",
         "a category"
        ]
       ],
       "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
      },
      {
       "w": "Card number: qualitative",
       "r": "The digits are a label.",
       "m": "A1",
       "rules": [
        [
         "Types of data",
         "qualitative: categories or labels; quantitative: counts or measurements",
         "a label"
        ]
       ],
       "y": "Only counts and measurements can be added and averaged, so the type decides which graphs and measures make sense."
      },
      {
       "k": "Card $2070$ is not \"ten times\" card $207$, so its digits do not measure anything."
      }
     ],
     "ans": "Mass: quantitative. Kind: qualitative. Card number: qualitative"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$26$ of the $40$ animals this week are dogs. What percent is this? Can the clinic find a median kind of animal? Explain.",
     "sol": [
      {
       "p": "Divide the part by the whole. Then ask what the median needs."
      },
      {
       "w": "$\\dfrac{26}{40} = 0.65 = 65\\%$",
       "r": "$26$ of all $40$ animals.",
       "m": "A1",
       "rules": [
        [
         "Relative frequency",
         "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
         "part $26$, group total $40$"
        ]
       ],
       "y": "Counting per $100$ puts groups of different sizes on equal terms."
      },
      {
       "w": "No, because kinds of animals have no order from small to large",
       "r": "The median is the middle of ordered values.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "needs ordered values"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "$10\\%$ of $40$ is $4$ animals and $5\\%$ is $2$ animals, so $65\\%$ is $6 \\times 4 + 2 = 26$ animals."
      }
     ],
     "ans": "$65\\%$; no, the kinds have no order"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-f2",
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
    2
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-f3",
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
    3
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-f4",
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
    4
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Plant heights",
   "stem": "A class measures twelve plants, in centimeters.\n$$18, \\; 25, \\; 31, \\; 22, \\; 27, \\; 15, \\; 36, \\; 24, \\; 29, \\; 20, \\; 33, \\; 26$$",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the five-number summary.",
     "sol": [
      {
       "p": "Put the values in order. With $12$ values, each half has $6$ values, so every middle is halfway between two values."
      },
      {
       "w": "$15, 18, 20, 22, 24, 25, 26, 27, 29, 31, 33, 36$",
       "r": "Write the values from smallest to largest.",
       "m": "M1"
      },
      {
       "w": "median $= \\dfrac{25 + 26}{2} = 25.5$",
       "r": "Halfway between the $6$th and the $7$th value.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "$6$th and $7$th values"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "w": "$Q_1 = \\dfrac{20 + 22}{2} = 21$ and $Q_3 = \\dfrac{29 + 31}{2} = 30$",
       "r": "The middle of the lower six and of the upper six values.",
       "m": "A1",
       "rules": [
        [
         "Quartiles",
         "$Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half; leave out the middle value when $n$ is odd",
         "lower half $15$ to $25$, upper half $26$ to $36$"
        ]
       ],
       "y": "The median cuts the ordered data in two, and each half is cut in two again."
      },
      {
       "w": "$15, \\; 21, \\; 25.5, \\; 30, \\; 36$",
       "r": "Add the smallest and the largest value.",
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
       "k": "Three values lie in each quarter: for example $15$, $18$ and $20$ are below $21$."
      }
     ],
     "ans": "$15, \\; 21, \\; 25.5, \\; 30, \\; 36$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Draw a box plot. There are no outliers.",
     "sol": [
      {
       "p": "Use a scale that fits all five numbers."
      },
      {
       "w": "box from $21$ to $30$ with a line at $25.5$",
       "r": "The box goes from $Q_1$ to $Q_3$.",
       "m": "M1",
       "rules": [
        [
         "Boxplot",
         "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
         "$Q_1 = 21$, median $25.5$, $Q_3 = 30$"
        ]
       ],
       "y": "It draws the five-number summary, so each part holds about a quarter of the data."
      },
      {
       "w": "[[boxplot 10 40 5 | 15 21 25.5 30 36 | xl Height (cm)]]",
       "r": "Draw the whiskers to $15$ and $36$.",
       "m": "A1"
      },
      {
       "k": "The two whiskers are both $6$ cm long: $21 - 15 = 6$ and $36 - 30 = 6$."
      }
     ],
     "ans": "Box $21$ to $30$ with a line at $25.5$, whiskers to $15$ and $36$"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Two bakeries",
   "stem": "The box plots show how many cakes two bakeries sold each day last month.\n\n[[boxplot 0 60 5 | 10 20 35 45 55 | Bakery A | 20 25 30 35 45 | Bakery B | xl Cakes sold]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the interquartile range for each bakery.",
     "sol": [
      {
       "p": "The interquartile range is the width of the box."
      },
      {
       "w": "Bakery A: $45 - 20 = 25$ cakes",
       "r": "Right end of the box minus left end.",
       "m": "A1",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "$Q_1 = 20$, $Q_3 = 45$"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "w": "Bakery B: $35 - 25 = 10$ cakes",
       "r": "Do the same for the second box.",
       "m": "A1",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "$Q_1 = 25$, $Q_3 = 35$"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "k": "The box of Bakery A looks more than twice as wide as the box of Bakery B, and $25$ is more than $2 \\times 10$."
      }
     ],
     "ans": "$25$ cakes and $10$ cakes"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "On about what percent of the days did Bakery B sell fewer than $25$ cakes?",
     "sol": [
      {
       "p": "Find $25$ on the plot of Bakery B. It is the left end of the box."
      },
      {
       "w": "about $25\\%$",
       "r": "The left whisker holds a quarter of the values.",
       "m": "A1",
       "rules": [
        [
         "Five-number summary",
         "smallest, lower quartile, median, upper quartile, largest",
         "below $Q_1 = 25$"
        ]
       ],
       "y": "The three cuts split the ordered data into four parts with about a quarter in each."
      },
      {
       "k": "The other three parts, from $25$ to $45$, hold about $75\\%$ of the days."
      }
     ],
     "ans": "About $25\\%$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Compare the two bakeries. Use one measure of center and one measure of spread.",
     "sol": [
      {
       "p": "Compare the medians, then the interquartile ranges. Say what they mean for the cakes."
      },
      {
       "w": "Bakery A usually sells more: its median is $35$, and Bakery B has $30$",
       "r": "Compare the centers.",
       "m": "A1",
       "rules": [
        [
         "Boxplot",
         "box from $Q_1$ to $Q_3$, line at the median, whiskers to the last values that are not outliers",
         "medians $35$ and $30$"
        ]
       ],
       "y": "It draws the five-number summary, so each part holds about a quarter of the data."
      },
      {
       "w": "The sales of Bakery B change less from day to day: $10$ is less than $25$",
       "r": "Compare the interquartile ranges from (a).",
       "m": "A1",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "$25$ and $10$"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "k": "The ranges tell the same story: $55 - 10 = 45$ cakes for Bakery A and $45 - 20 = 25$ for Bakery B."
      }
     ],
     "ans": "A has the greater median ($35$ and $30$), and B varies less (interquartile range $10$ and $25$)"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-f7",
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
    7
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-f8",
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
    8
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Allergy and pollen",
   "stem": "A clinic asks $250$ people if they have an allergy to pollen. Of the $150$ people who live in the city, $48$ have the allergy. Of the $100$ people who live in the country, $17$ have it.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Make a two-way table with totals.",
     "sol": [
      {
       "p": "Use the area for the rows. The missing cells come from subtracting inside each row."
      },
      {
       "w": "City: $150 - 48 = 102$ without. Country: $100 - 17 = 83$ without",
       "r": "Complete the rows.",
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
       "w": "$48 + 17 = 65$ and $102 + 83 = 185$",
       "r": "Add the columns.",
       "m": "M1"
      },
      {
       "f": "| ¦ Allergy ¦ No allergy ¦ Total\n| City ¦ $48$ ¦ $102$ ¦ $150$\n| Country ¦ $17$ ¦ $83$ ¦ $100$\n| Total ¦ $65$ ¦ $185$ ¦ $250$",
       "c": ""
      },
      {
       "w": "The grand total is $250$",
       "r": "Write the totals in the margins.",
       "m": "A1"
      },
      {
       "k": "$65 + 185 = 250$, which agrees with the number of people asked."
      }
     ],
     "ans": "City $48, 102$; country $17, 83$; totals $65, 185$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What percent of the $250$ people live in the city and have the allergy?",
     "sol": [
      {
       "p": "\"And\" with everyone as the group means one cell over the grand total."
      },
      {
       "w": "$\\dfrac{48}{250} = 19.2\\%$",
       "r": "Divide the cell by $250$.",
       "m": "A1",
       "rules": [
        [
         "Joint relative frequency",
         "$\\dfrac{\\text{one cell}}{\\text{grand total}}$",
         "$48$ out of $250$"
        ]
       ],
       "y": "Both descriptions must be true, and everyone in the table could have been chosen."
      },
      {
       "k": "A fifth of $250$ is $50$, so just under $20\\%$ is right."
      }
     ],
     "ans": "$19.2\\%$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Does the allergy seem to be associated with the area? Use percents.",
     "sol": [
      {
       "p": "Find the percent with the allergy in each area and compare."
      },
      {
       "w": "City: $\\dfrac{48}{150} = 32\\%$, country: $\\dfrac{17}{100} = 17\\%$",
       "r": "Use the row totals.",
       "m": "M1",
       "rules": [
        [
         "Conditional relative frequency",
         "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
         "$48$ out of $150$, then $17$ out of $100$"
        ]
       ],
       "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
      },
      {
       "w": "Yes, a greater percent of the city people have the allergy",
       "r": "Compare in context.",
       "m": "A1"
      },
      {
       "k": "With no association, both areas would be near the overall value, $\\dfrac{65}{250} = 26\\%$."
      }
     ],
     "ans": "Yes: $32\\%$ in the city and $17\\%$ in the country"
    }
   ],
   "marks": 6,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Bridges",
   "stem": "The scatterplot shows the length and the building time of $10$ bridges.\n\n[[scatter 0 400 50 0 60 10 | dots 40,8 70,11 100,16 130,17 160,23 200,26 240,33 280,35 320,42 | open 340,14 | xl Length (m) | yl Building time (months)]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Describe the relationship in context, without the open point.",
     "sol": [
      {
       "p": "Say something about direction, form and strength, and name the two variables."
      },
      {
       "w": "Positive: longer bridges tend to take more time to build",
       "r": "Give the direction in context.",
       "m": "A1"
      },
      {
       "w": "Linear",
       "r": "Give the form.",
       "m": "A1"
      },
      {
       "w": "Strong: the points are close to a line",
       "r": "Give the strength.",
       "m": "A1",
       "rules": [
        [
         "Describing a scatterplot",
         "direction, form, strength and unusual features, in context",
         ""
        ]
       ],
       "y": "Together these say what a person who cannot see the graph needs to know."
      },
      {
       "k": "$40$ m takes $8$ months and $320$ m takes $42$ months, with a steady rise between them."
      }
     ],
     "ans": "Strong, positive, linear: longer bridges tend to take longer to build"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Describe the open point and compare it with the pattern.",
     "sol": [
      {
       "p": "Read its two values, then look at what the other bridges suggest for that length."
      },
      {
       "w": "It is $340$ m long and was built in $14$ months",
       "r": "Read the graph.",
       "m": "A1"
      },
      {
       "w": "The pattern suggests about $44$ months, so it was built much faster than expected",
       "r": "Compare with the pattern.",
       "m": "A1",
       "rules": [
        [
         "Outlier",
         "a point that lies far from the pattern of the others",
         ""
        ]
       ],
       "y": "One unusual point can be spotted only by comparing it with where the rest lie."
      },
      {
       "k": "Its building time is not unusual by itself, since short bridges take $11$ to $17$ months."
      }
     ],
     "ans": "$340$ m in only $14$ months, far below the pattern"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Would $r$ be closer to $1$ with or without the open point?",
     "sol": [
      {
       "p": "$r$ is near $1$ only if all the points stay close to one rising line."
      },
      {
       "w": "Without it, because the other points are close to a line",
       "r": "Give the answer with its reason.",
       "m": "R1",
       "rules": [
        [
         "Correlation coefficient",
         "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
         ""
        ]
       ],
       "y": "It measures how closely the points gather around one straight line."
      },
      {
       "k": "With the point, the line is pulled down on the right and misses many of the bridges."
      }
     ],
     "ans": "Without it"
    }
   ],
   "marks": 6,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Growing bamboo",
   "stem": "A gardener measures a bamboo plant on six days.\n\n| Day ¦ $4$ ¦ $6$ ¦ $7$ ¦ $9$ ¦ $11$ ¦ $13$\n| Height (cm) ¦ $21$ ¦ $25$ ¦ $28$ ¦ $30$ ¦ $35$ ¦ $37$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the regression line for predicting height from the day. Give both values to $2$ decimal places.",
     "sol": [
      {
       "p": "The day explains the height, so the days go into List 1."
      },
      {
       "w": "Slope $1.79518\\ldots$, intercept $14.3734\\ldots$",
       "r": "Use CALC, REG, X, ax+b.",
       "m": "M1",
       "rules": [
        [
         "Line from the calculator",
         "Statistics menu: lists, then CALC, REG, X, ax+b; \"a\" is the slope and \"b\" the intercept",
         ""
        ]
       ],
       "y": "It works out the least-squares line from every point in the lists, so nothing is read by eye."
      },
      {
       "w": "$\\hat{y} = 14.37 + 1.80x$",
       "r": "Let $x$ be the day and $\\hat{y}$ the predicted height.",
       "m": "A1"
      },
      {
       "k": "On day $9$ the line gives $30.57$ cm, close to the measured $30$ cm."
      }
     ],
     "ans": "$\\hat{y} = 14.37 + 1.80x$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Predict the height on day $10$, to $1$ decimal place.",
     "sol": [
      {
       "p": "Day $10$ lies inside the data, so the line can be used."
      },
      {
       "w": "$14.37 + 1.80(10)$",
       "r": "Put $x = 10$ into the line.",
       "m": "M1",
       "rules": [
        [
         "Least-squares line",
         "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
         "$a = 14.37$, $b = 1.80$, $x = 10$"
        ]
       ],
       "y": "It balances the misses of all the points at once, so no other line misses by less overall."
      },
      {
       "w": "$= 32.4$ $(32.37)$",
       "r": "Add and round.",
       "m": "A1"
      },
      {
       "k": "The heights on days $9$ and $11$ are $30$ and $35$ cm, and the middle of these is $32.5$ cm."
      }
     ],
     "ans": "$32.4$ cm"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Interpret the intercept in context, and say if it is reliable.",
     "sol": [
      {
       "p": "Put day $0$ into the line, then compare day $0$ with the data."
      },
      {
       "w": "On day $0$ the predicted height is $14.37$ cm",
       "r": "Read the intercept.",
       "m": "A1",
       "rules": [
        [
         "Intercept of a regression line",
         "the predicted $y$ when $x = 0$",
         "$a = 14.37$"
        ]
       ],
       "y": "The term $bx$ is $0$ there, so only $a$ is left."
      },
      {
       "w": "It is not very reliable, because the first measurement was on day $4$",
       "r": "Check the range.",
       "m": "R1",
       "rules": [
        [
         "Line of fit predictions",
         "trust them inside the range of the data; far outside it the trend may change",
         ""
        ]
       ],
       "y": "The line is built only from what was measured, so beyond that nothing supports it."
      },
      {
       "k": "Four days at $1.80$ cm a day before day $4$ take $7.2$ cm off about $21.6$ cm, which leaves $14.4$ cm."
      }
     ],
     "ans": "$14.37$ cm on day $0$; not very reliable, since the data start on day $4$"
    }
   ],
   "marks": 6,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Second-hand books",
   "stem": "The line $y = -8x + 180$ predicts the price of a second-hand book, in baht, from its age, $x$ years.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "A book that is $5$ years old costs $152$ baht. Find its residual.",
     "sol": [
      {
       "p": "Find the price on the line for the same age. Then subtract it from the real price."
      },
      {
       "w": "$-8(5) + 180 = 140$",
       "r": "Find the predicted price.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 5$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$152 - 140 = 12$",
       "r": "Real price minus predicted price.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "real value $152$, predicted value $140$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "$140 + 12 = 152$ baht, which is the real price."
      }
     ],
     "ans": "$12$ baht"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Is the point for this book above or below the line?",
     "sol": [
      {
       "p": "Look at the sign of the residual."
      },
      {
       "w": "Above, because the residual is positive",
       "r": "The real price is higher than the prediction.",
       "m": "R1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "positive for a point above the line"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "$152$ is greater than $140$."
      }
     ],
     "ans": "Above the line"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Another book is $10$ years old, and its residual is $-15$. What does it cost?",
     "sol": [
      {
       "p": "Start from the prediction and add the residual."
      },
      {
       "w": "$-8(10) + 180 = 100$",
       "r": "Put $x = 10$ into the line.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 10$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$100 + (-15) = 85$ baht",
       "r": "The real price is below the line.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "predicted value $100$, residual $-15$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "A negative residual means a point below the line, and $85$ is less than $100$."
      }
     ],
     "ans": "$85$ baht"
    }
   ],
   "marks": 5,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "What was tested?",
   "stem": "A test about the visitors of a town library has these hypotheses.\n\n$H_0$: the proportion of students is $0.4$. $\\quad H_a$: the proportion of students is not $0.4$.\n\nThe p-value is $0.27$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe in words the claim that is tested, and what the alternative says.",
     "sol": [
      {
       "p": "Turn the decimal into a percent. Then look at the sign in $H_a$: it has no direction."
      },
      {
       "w": "The claim is that $40\\%$ of the visitors are students",
       "r": "Read $H_0$.",
       "m": "A1",
       "rules": [
        [
         "Null hypothesis",
         "$H_0$: the value that is claimed, with an equals sign",
         "the claimed value is $0.4$"
        ]
       ],
       "y": "A test needs one exact value to start from, so that it can say which results are usual."
      },
      {
       "w": "The alternative is that the percent is different from $40\\%$, higher or lower",
       "r": "Read $H_a$: \"not equal\" covers both directions.",
       "m": "A1",
       "rules": [
        [
         "Alternative hypothesis",
         "$H_a$: the value is less than, greater than, or not equal to the claim",
         "not equal to"
        ]
       ],
       "y": "It states what you suspect, so its sign comes from the words of the question."
      },
      {
       "k": "If someone suspected only \"fewer students\", $H_a$ would say \"less than $0.4$\"."
      }
     ],
     "ans": "The claim is that $40\\%$ of visitors are students; the alternative is that the percent is not $40\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Decide at a significance level of $0.05$. Write your conclusion in context.",
     "sol": [
      {
       "p": "Compare $0.27$ with $0.05$, and choose the words carefully."
      },
      {
       "w": "$0.27 > 0.05$, so do not reject $H_0$",
       "r": "The p-value is above the significance level.",
       "m": "M1",
       "rules": [
        [
         "Decision from a p-value",
         "p-value $< \\alpha$: reject $H_0$; otherwise do not reject $H_0$",
         "p-value $0.27$, $\\alpha = 0.05$"
        ]
       ],
       "y": "The significance level $\\alpha$ is how unlikely a result must be before you stop believing the claim."
      },
      {
       "w": "There is not enough evidence that the percent of students is different from $40\\%$",
       "r": "Write the decision in context.",
       "m": "A1"
      },
      {
       "k": "A result like this comes up in about $27$ of $100$ samples if the claim is true, so it is not surprising."
      }
     ],
     "ans": "Do not reject $H_0$: there is not enough evidence that the percent is different from $40\\%$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "The librarian writes, \"The test proves that exactly $40\\%$ of our visitors are students.\" Correct this sentence.",
     "sol": [
      {
       "p": "A test can give evidence against a claim, but it cannot prove one."
      },
      {
       "w": "\"The data agree with $40\\%$, but they do not prove it\"",
       "r": "Another value, such as $42\\%$, could fit the data too.",
       "m": "R1",
       "rules": [
        [
         "p-value",
         "the probability of a result at least this far from the claim, if $H_0$ is true",
         "a large one only shows that the result is not surprising"
        ]
       ],
       "y": "A small p-value means that the result would be surprising if the claim were true."
      },
      {
       "k": "A larger sample could still find a difference."
      }
     ],
     "ans": "The data agree with $40\\%$, but they do not prove it"
    }
   ],
   "marks": 5,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-f14",
   "type": "frq",
   "level": "Multistage",
   "title": "Ways to pay",
   "stem": "A food market asks $250$ customers if they are visitors or live in the town, and if they pay by phone or in cash. Of the $100$ visitors, $35$ pay by phone. In total, $155$ customers pay by phone.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Make a two-way table with totals.",
     "sol": [
      {
       "p": "Write the given numbers first, then use the totals to fill the other cells."
      },
      {
       "w": "Visitors, cash: $100 - 35 = 65$",
       "r": "Use the row total for visitors.",
       "m": "M1",
       "rules": [
        [
         "Two-way table totals",
         "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
         "row total $100$, cell $35$"
        ]
       ],
       "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
      },
      {
       "w": "People from the town: $250 - 100 = 150$ in total, and $155 - 35 = 120$ by phone",
       "r": "Use the grand total and the phone column.",
       "m": "A1",
       "rules": [
        [
         "Two-way table totals",
         "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
         "grand total $250$, column total $155$"
        ]
       ],
       "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
      },
      {
       "w": "People from the town, cash: $150 - 120 = 30$; cash in total: $65 + 30 = 95$",
       "r": "Fill the last cells.",
       "m": "A1",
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
       "f": "| ¦ Phone ¦ Cash ¦ Total\n| Visitor ¦ $35$ ¦ $65$ ¦ $100$\n| From the town ¦ $120$ ¦ $30$ ¦ $150$\n| Total ¦ $155$ ¦ $95$ ¦ $250$",
       "c": ""
      },
      {
       "k": "The column totals add to $155 + 95 = 250$."
      }
     ],
     "ans": "Visitor: $35, 65, 100$. From the town: $120, 30, 150$. Total: $155, 95, 250$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What percent of all the customers live in the town **and** pay in cash?",
     "sol": [
      {
       "p": "\"Of all the customers\" means that you divide by the grand total."
      },
      {
       "w": "$\\dfrac{30}{250} \\times 100$",
       "r": "One cell out of everyone.",
       "m": "M1",
       "rules": [
        [
         "Joint relative frequency",
         "$\\dfrac{\\text{one cell}}{\\text{grand total}}$",
         "cell $30$, grand total $250$"
        ]
       ],
       "y": "Both descriptions must be true, and everyone in the table could have been chosen."
      },
      {
       "w": "$= 12\\%$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "$10\\%$ of $250$ is $25$ customers and $2\\%$ is $5$, so $12\\%$ is $30$ customers."
      }
     ],
     "ans": "$12\\%$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Compare the percent who pay by phone among visitors and among people from the town.",
     "sol": [
      {
       "p": "Find each percent within its own row. The two groups have different sizes."
      },
      {
       "w": "visitors: $\\dfrac{35}{100} = 35\\%$",
       "r": "Divide by the total of the visitor row.",
       "m": "A1",
       "rules": [
        [
         "Conditional relative frequency",
         "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
         "cell $35$, group total $100$"
        ]
       ],
       "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
      },
      {
       "w": "from the town: $\\dfrac{120}{150} = 80\\%$",
       "r": "Divide by the total of the other row.",
       "m": "A1",
       "rules": [
        [
         "Conditional relative frequency",
         "$\\dfrac{\\text{one cell}}{\\text{total of the given group}}$",
         "cell $120$, group total $150$"
        ]
       ],
       "y": "\"Of the\" or \"given\" limits the count to one row or one column, so only that total matters."
      },
      {
       "w": "People from the town pay by phone much more often",
       "r": "$80\\%$ is more than twice $35\\%$.",
       "m": "A1"
      },
      {
       "k": "For all customers the percent is $\\dfrac{155}{250} = 62\\%$, which lies between $35\\%$ and $80\\%$."
      }
     ],
     "ans": "$80\\%$ of people from the town, much more than $35\\%$ of visitors"
    }
   ],
   "marks": 8,
   "pages": [
    8,
    9
   ],
   "calc": true
  },
  {
   "id": "c9-b-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "Typing practice",
   "stem": "A student practices typing. The table shows the number of weeks of practice $x$ and the speed $y$ in words per minute.\n\n| $x$ ¦ $5$ ¦ $8$ ¦ $10$ ¦ $12$ ¦ $15$ ¦ $18$\n| $y$ ¦ $34$ ¦ $41$ ¦ $44$ ¦ $50$ ¦ $57$ ¦ $66$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the regression line of $y$ on $x$ and the value of $r$, to $3$ significant figures. Describe the relationship.",
     "sol": [
      {
       "p": "Use the lists and the linear regression command, then read all three values."
      },
      {
       "w": "$y = 2.44x + 21.0$",
       "r": "The calculator gives $2.4401\\ldots$ and $21.011\\ldots$.",
       "m": "A1",
       "rules": [
        [
         "Line from the calculator",
         "Statistics menu: lists, then CALC, REG, X, ax+b; \"a\" is the slope and \"b\" the intercept",
         "$a$ is the slope, $b$ the intercept"
        ]
       ],
       "y": "It works out the least-squares line from every point in the lists, so nothing is read by eye."
      },
      {
       "w": "$r = 0.997$",
       "r": "Read it from the same screen.",
       "m": "A1"
      },
      {
       "w": "Very strong, positive and linear",
       "r": "$r$ is close to $1$.",
       "m": "A1",
       "rules": [
        [
         "Correlation coefficient",
         "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
         "$r = 0.997$"
        ]
       ],
       "y": "It measures how closely the points gather around one straight line."
      },
      {
       "k": "Test the line at $x = 10$: $2.44(10) + 21.0 = 45.4$, close to $44$."
      }
     ],
     "ans": "$y = 2.44x + 21.0$, $r = 0.997$: very strong, positive and linear"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What does the slope mean?",
     "sol": [
      {
       "p": "Say what happens to the speed for one more week."
      },
      {
       "w": "Each extra week adds about $2.44$ words per minute",
       "r": "Use the units of both quantities.",
       "m": "A1",
       "rules": [
        [
         "Slope of a regression line",
         "the predicted change in $y$ for each increase of $1$ in $x$",
         "$2.44$ words per minute for each week"
        ]
       ],
       "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
      },
      {
       "k": "From week $5$ to week $18$ the speed went up $32$ in $13$ weeks, about $2.46$ each week."
      }
     ],
     "ans": "The speed goes up by about $2.44$ words per minute each week"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Predict the speed after $9$ weeks and after $60$ weeks. Which one is reliable? Explain.",
     "sol": [
      {
       "p": "Use the line from (a), then compare with the weeks in the table."
      },
      {
       "w": "$43.0$ and $167$ words per minute",
       "r": "$2.44(9) + 21.0$ and $2.44(60) + 21.0$.",
       "m": "A1"
      },
      {
       "w": "Only $9$ weeks is reliable, because it is between $5$ and $18$",
       "r": "Improvement slows down, so $167$ is not realistic.",
       "m": "R1",
       "rules": [
        [
         "Interpolation and extrapolation",
         "inside the data range: interpolation. Outside: extrapolation",
         "data range $5$ to $18$ weeks"
        ]
       ],
       "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
      },
      {
       "k": "$43.0$ is between the speeds for $8$ and $10$ weeks, $41$ and $44$."
      }
     ],
     "ans": "$43.0$ and $167$; only the first, because it is an interpolation"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Find the residual for $12$ weeks. Is the point above or below the line? Use your line from (a).",
     "sol": [
      {
       "p": "Actual minus predicted. The sign tells you above or below."
      },
      {
       "w": "$50 - (2.44(12) + 21.0) = 50 - 50.28 = -0.28$",
       "r": "Predict, then subtract.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "actual $50$, predicted $50.28$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "w": "The point is just below the line",
       "r": "The residual is negative.",
       "m": "A1"
      },
      {
       "f": "[[scatter 0 20 5 0 80 20 | dots 5,34 8,41 10,44 15,57 18,66 | open 12,50 | line 2.44,21.0 | xl Weeks | yl Words per minute]]",
       "c": "The open point is very close to the line."
      },
      {
       "k": "A residual of $-0.28$ is much smaller than the speeds, so the point looks as if it is on the line."
      }
     ],
     "ans": "$-0.28$; just below the line"
    }
   ],
   "marks": 8,
   "pages": [
    10,
    11,
    12
   ],
   "calc": true
  }
 ]
};
