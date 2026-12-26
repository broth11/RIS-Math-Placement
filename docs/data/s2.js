window.UNITS=window.UNITS||{};
window.UNITS.s2={
 "id": "s2",
 "no": 2,
 "title": "Visualizing Data for One Variable",
 "pages": [
  {
   "n": 1,
   "title": "Bar graphs, pie charts and misleading graphs",
   "skills": "2.1",
   "topic": "Categorical data",
   "uses": [],
   "goal": "Read and make graphs of one categorical variable, and see how a graph can mislead.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s2-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which variable is best shown with a bar graph?",
     "opts": [
      {
       "t": "The height of each student",
       "fb": "Heights are measurements.",
       "ok": false,
       "y": "Chose a quantitative variable."
      },
      {
       "t": "The time each student sleeps",
       "fb": "Time is a measurement.",
       "ok": false,
       "y": "Chose a quantitative variable."
      },
      {
       "t": "The way each student travels to school",
       "fb": "Each student falls into a category.",
       "ok": true
      },
      {
       "t": "The number of steps each student takes in a day",
       "fb": "These are numbers on a scale, with many different values.",
       "ok": false,
       "y": "Took every count as a category."
      }
     ],
     "sol": [
      {
       "p": "Ask if the answer for one student is a name of a group or a number that you could average."
      },
      {
       "w": "\"Bus\", \"car\" and \"walk\" are names of groups",
       "r": "A bar graph has one bar for each group.",
       "rules": [
        [
         "Choosing a display",
         "parts of a whole: circle graph; change over time: line graph; two numbers for each item: scatter plot",
         ""
        ]
       ],
       "y": "Each graph makes one kind of comparison easy to see, so match it to the question."
      },
      {
       "k": "An \"average way to travel\" has no meaning, so the variable is categorical."
      }
     ],
     "marks": 1
    },
    {
     "id": "s2-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The graph shows the customers of two shops in one week.\n\n[[bars 520 580 | Shop_A Shop_B | from 500 | yl Customers]]\n\nA report says, \"Shop B had $4$ times as many customers as Shop A.\" What is wrong?",
     "opts": [
      {
       "t": "Shop A had more customers.",
       "fb": "The taller bar has the greater number.",
       "ok": false,
       "y": "Read the graph backward."
      },
      {
       "t": "The graph should be a pie chart.",
       "fb": "A bar graph can show these data well.",
       "ok": false,
       "y": "Blamed the kind of graph, not its axis."
      },
      {
       "t": "Nothing is wrong, because one bar is $4$ times as tall.",
       "fb": "Heights show amounts only when the axis starts at $0$.",
       "ok": false,
       "y": "Compared heights without reading the scale."
      },
      {
       "t": "The axis starts at $500$, so the bars exaggerate the difference.",
       "fb": "The real numbers are $520$ and $580$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Before you compare bars, look at where the axis starts."
      },
      {
       "w": "$\\dfrac{580}{520} = 1.12$",
       "r": "Compare the numbers, not the heights. Shop B had about $12\\%$ more.",
       "rules": [
        [
         "Fair bar graph",
         "the axis starts at $0$ and the bars have equal widths",
         ""
        ]
       ],
       "y": "The eye compares the sizes of bars, so the sizes must be in step with the amounts."
      },
      {
       "f": "[[bars 520 580 | Shop_A Shop_B | yl Customers]]",
       "c": "With an axis from $0$, the bars are almost equal."
      },
      {
       "k": "$4$ times $520$ would be $2080$ customers, far above the scale of the graph."
      }
     ],
     "marks": 1
    },
    {
     "id": "s2-p1-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A survey gives the number of students who chose each of five clubs. You want to draw a pie chart. What do you find first?",
     "opts": [
      {
       "t": "The angle of the largest club",
       "fb": "An angle needs the total first.",
       "ok": false,
       "y": "Skipped a step."
      },
      {
       "t": "The mean number of students in a club",
       "fb": "The mean has no place in a pie chart.",
       "ok": false,
       "y": "Used a measure for quantitative data."
      },
      {
       "t": "The difference between the largest and smallest club",
       "fb": "A pie chart shows parts of a whole, not differences.",
       "ok": false,
       "y": "Found a range."
      },
      {
       "t": "The total number of students",
       "fb": "Each part is a fraction of the whole.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A pie chart shows each group as a part of the whole, so the whole must be known."
      },
      {
       "w": "$\\dfrac{\\text{club}}{\\text{total}} \\times 360^\\circ$",
       "r": "Every angle needs the total in the denominator.",
       "rules": [
        [
         "Pie chart angle",
         "$\\text{angle} = \\text{relative frequency} \\times 360^\\circ$",
         ""
        ]
       ],
       "y": "The full circle stands for $100\\%$, so each group gets the same share of the angle."
      },
      {
       "k": "If a club had all the students, the fraction would be $1$ and the angle a full circle."
      }
     ],
     "marks": 1
    },
    {
     "id": "s2-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a picture graph, one house stands for $100$ homes built in 2010. For $200$ homes in 2020 the artist draws a house that is twice as wide and twice as tall. What impression does it give?",
     "opts": [
      {
       "t": "The number of homes seems to have fallen.",
       "fb": "The picture grows.",
       "ok": false,
       "y": "Read the change backward."
      },
      {
       "t": "The number of homes seems to have stayed the same.",
       "fb": "The second picture is clearly larger.",
       "ok": false,
       "y": "Missed the change in size."
      },
      {
       "t": "The number of homes seems to have doubled, which is right.",
       "fb": "The eye sees the area, not only the height.",
       "ok": false,
       "y": "Looked at one side only."
      },
      {
       "t": "The number of homes seems to have grown $4$ times.",
       "fb": "The area of the picture is $4$ times as large.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "People compare the sizes of pictures by area. Find how the area changes."
      },
      {
       "w": "$2 \\times 2 = 4$",
       "r": "Multiply the change in width by the change in height.",
       "rules": [
        [
         "Fair bar graph",
         "the axis starts at $0$ and the bars have equal widths",
         ""
        ]
       ],
       "y": "The eye compares the sizes of bars, so the sizes must be in step with the amounts."
      },
      {
       "k": "Two houses of the first size side by side would show $200$ homes fairly."
      }
     ],
     "marks": 1
    },
    {
     "id": "s2-p1-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The pie chart shows how $240$ guests chose their breakfast.\n\n[[pie Rice 35 | Noodles 25 | Bread 30 | Fruit 10]]\n\nHow many more guests chose rice than noodles?",
     "opts": [
      {
       "t": "$10$",
       "fb": "This is the difference in percent.",
       "ok": false,
       "y": "Read percentage points as people."
      },
      {
       "t": "$84$",
       "fb": "This is the number who chose rice.",
       "ok": false,
       "y": "Stopped after the first group."
      },
      {
       "t": "$36$",
       "fb": "This is $10\\%$ of $360$.",
       "ok": false,
       "y": "Used the degrees of the circle as the total."
      },
      {
       "t": "$24$",
       "fb": "$10\\%$ of $240$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The chart gives percents of $240$. Find the difference in percent, then change it to people."
      },
      {
       "w": "$35\\% - 25\\% = 10\\%$",
       "r": "Subtract the two percents."
      },
      {
       "w": "$0.10 \\times 240 = 24$",
       "r": "Take this percent of all the guests.",
       "rules": [
        [
         "Percent equation",
         "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
         "$p = 10$, $w = 240$"
        ]
       ],
       "y": "Taking $p\\%$ of a number means taking that fraction of it."
      },
      {
       "k": "Rice: $84$ guests. Noodles: $60$ guests. $84 - 60 = 24$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s2-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Favorite sports",
     "stem": "A class of $30$ students votes for a sport.\n\n| Sport ¦ Football ¦ Badminton ¦ Swimming ¦ Other\n| Students ¦ $12$ ¦ $9$ ¦ $6$ ¦ $3$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Draw a bar graph of the results.",
       "sol": [
        {
         "p": "Four categories need four separate bars of the same width, with an axis that starts at $0$."
        },
        {
         "w": "Heights: $12$, $9$, $6$, $3$",
         "r": "Take the heights from the table.",
         "m": "M1"
        },
        {
         "w": "[[bars 12 9 6 3 | Football Badminton Swimming Other | xl Sport | yl Students]]",
         "r": "Label the bars and the axis, and leave gaps.",
         "m": "A1",
         "rules": [
          [
           "Fair bar graph",
           "the axis starts at $0$ and the bars have equal widths",
           ""
          ]
         ],
         "y": "The eye compares the sizes of bars, so the sizes must be in step with the amounts."
        },
        {
         "k": "The heights add to $30$, the number of students."
        }
       ],
       "ans": "Bars of height $12$, $9$, $6$, $3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the relative frequency of badminton as a percent, and its angle in a pie chart.",
       "sol": [
        {
         "p": "Divide by the total for the relative frequency, then take the same share of the circle."
        },
        {
         "w": "$\\dfrac{9}{30} = 30\\%$",
         "r": "Divide the votes by all votes.",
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
         "w": "$0.30 \\times 360^\\circ = 108^\\circ$",
         "r": "Multiply the share by the full angle.",
         "m": "A1",
         "rules": [
          [
           "Pie chart angle",
           "$\\text{angle} = \\text{relative frequency} \\times 360^\\circ$",
           "relative frequency $0.30$"
          ]
         ],
         "y": "The full circle stands for $100\\%$, so each group gets the same share of the angle."
        },
        {
         "k": "The angle is a little more than a right angle, and $30\\%$ is a little more than a quarter."
        }
       ],
       "ans": "$30\\%$, $108^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "s2-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Rainy headlines",
     "stem": "A news site shows the number of floods in a province in three years.\n\n[[bars 21 24 27 | 2023 2024 2025 | from 18 | yl Floods | vals]]\n\nThe headline is \"Floods triple in two years\".",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain how the graph supports this wrong headline.",
       "sol": [
        {
         "p": "Compare the heights of the bars with the numbers written on them."
        },
        {
         "w": "The axis starts at $18$, so the bars have heights $3$, $6$ and $9$ above it",
         "r": "Read the start of the axis.",
         "m": "M1"
        },
        {
         "w": "The last bar looks $3$ times as tall as the first",
         "r": "Say what the eye sees.",
         "m": "A1",
         "rules": [
          [
           "Fair bar graph",
           "the axis starts at $0$ and the bars have equal widths",
           ""
          ]
         ],
         "y": "The eye compares the sizes of bars, so the sizes must be in step with the amounts."
        },
        {
         "k": "$27 - 18 = 9$ and $21 - 18 = 3$, and $9 \\div 3 = 3$."
        }
       ],
       "ans": "The axis starts at $18$, so the last bar looks $3$ times as tall"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the real percent increase from 2023 to 2025. Give the answer to $1$ decimal place.",
       "sol": [
        {
         "p": "Use the numbers on the bars. An increase is measured from the first value."
        },
        {
         "w": "$\\dfrac{27 - 21}{21} \\times 100$",
         "r": "Divide the change by the value for 2023.",
         "m": "M1",
         "rules": [
          [
           "Percent increase",
           "$\\dfrac{\\text{new} - \\text{old}}{\\text{old}} \\times 100$",
           "old $21$, new $27$"
          ]
         ],
         "y": "A change means more or less depending on the size it started from."
        },
        {
         "w": "$= 28.6\\%$ $(28.5714\\ldots)$",
         "r": "Round to $1$ decimal place.",
         "m": "A1"
        },
        {
         "k": "A triple would be an increase of $200\\%$, to $63$ floods."
        }
       ],
       "ans": "$28.6\\%$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "How would you change the graph to make it fair?",
       "sol": [
        {
         "p": "Fix what caused the wrong impression."
        },
        {
         "w": "Start the axis at $0$",
         "r": "Then the heights show the real amounts.",
         "m": "A1",
         "rules": [
          [
           "Fair bar graph",
           "the axis starts at $0$ and the bars have equal widths",
           ""
          ]
         ],
         "y": "The eye compares the sizes of bars, so the sizes must be in step with the amounts."
        },
        {
         "f": "[[bars 21 24 27 | 2023 2024 2025 | yl Floods | vals]]",
         "c": "The growth now looks as small as it is."
        },
        {
         "k": "In the new graph the last bar is $\\dfrac{27}{21} = 1.29$ times as tall as the first."
        }
       ],
       "ans": "Start the axis at $0$"
      }
     ],
     "marks": 5
    },
    {
     "id": "s2-p1-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Two schools and their buses",
     "stem": "The table shows how students in two schools come to school.\n\n| ¦ Bus ¦ Car ¦ Walk ¦ Total\n| North School ¦ $90$ ¦ $60$ ¦ $50$ ¦ $200$\n| South School ¦ $108$ ¦ $180$ ¦ $72$ ¦ $360$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the relative frequencies for each school as percents.",
       "sol": [
        {
         "p": "Divide each count by the total for its own school."
        },
        {
         "w": "North: $\\dfrac{90}{200} = 45\\%$, $\\dfrac{60}{200} = 30\\%$, $\\dfrac{50}{200} = 25\\%$",
         "r": "Use the total $200$.",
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
         "w": "South: $\\dfrac{108}{360} = 30\\%$, $\\dfrac{180}{360} = 50\\%$",
         "r": "Use the total $360$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{72}{360} = 20\\%$",
         "r": "Find the last one.",
         "m": "A1"
        },
        {
         "k": "The percents add to $45 + 30 + 25 = 100$ and to $30 + 50 + 20 = 100$."
        }
       ],
       "ans": "North $45\\%$, $30\\%$, $25\\%$; South $30\\%$, $50\\%$, $20\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In which school is the bus more popular? Explain why the counts could mislead you.",
       "sol": [
        {
         "p": "Popular means a large share of the school, not a large number."
        },
        {
         "w": "North School, $45\\%$ compared with $30\\%$",
         "r": "Compare the percents.",
         "m": "A1"
        },
        {
         "w": "South School has more bus students, $108$ to $90$, only because it is larger",
         "r": "Explain the counts.",
         "m": "R1",
         "rules": [
          [
           "Comparing groups",
           "compare the percents within each group, not the counts",
           ""
          ]
         ],
         "y": "A bigger group has bigger counts even when nothing else is different."
        },
        {
         "k": "If South School had the same share as North School, $0.45 \\times 360 = 162$ students would take the bus."
        }
       ],
       "ans": "North School; the counts are larger in South School because it has more students"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "The school board wants one graph that compares the two schools. Would you show counts or percents?",
       "sol": [
        {
         "p": "Think about the sizes of the schools."
        },
        {
         "w": "Percents, because the schools have different sizes",
         "r": "Give the reason.",
         "m": "R1",
         "rules": [
          [
           "Comparing groups",
           "compare the percents within each group, not the counts",
           ""
          ]
         ],
         "y": "A bigger group has bigger counts even when nothing else is different."
        },
        {
         "f": "[[gbars Bus Car Walk | North 45 30 25 | South 30 50 20 | yl Percent | vals]]",
         "c": "Bars side by side make the comparison easy."
        },
        {
         "k": "With counts, all three bars for South School would be taller than those for North School."
        }
       ],
       "ans": "Percents"
      }
     ],
     "marks": 6
    },
    {
     "id": "s2-p1-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A phone company's advertisement",
     "stem": "An advertisement says, \"$9$ out of $10$ users love us!\" It shows a pie chart with \"Love\" at $60\\%$, \"Like\" at $30\\%$ and \"Do not like\" at $10\\%$. The small print says, \"$40$ users asked on our web page. $1200$ were invited.\"",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What percent of the users who answered chose \"Love\"? Compare this with the headline.",
       "sol": [
        {
         "p": "Read the pie chart by its own labels and see which parts the headline has put together."
        },
        {
         "w": "$60\\%$, which is $6$ out of $10$",
         "r": "Read the \"Love\" part.",
         "m": "A1"
        },
        {
         "w": "The headline adds \"Like\" to \"Love\": $60\\% + 30\\% = 90\\%$",
         "r": "Find where $9$ out of $10$ comes from.",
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
         "k": "$60\\%$ of $40$ is $24$ users, but $9$ out of $10$ would be $36$."
        }
       ],
       "ans": "$60\\%$; the headline counts \"Like\" as \"Love\""
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What percent of the invited users answered? Why does this matter? Give the percent to $1$ decimal place.",
       "sol": [
        {
         "p": "Compare the number who answered with the number invited, then think about who would answer."
        },
        {
         "w": "$\\dfrac{40}{1200} = 3.3\\%$ $(3.3333\\ldots)$",
         "r": "Divide the answers by the invitations.",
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
         "w": "People who like the company may be more willing to answer, so the result may not represent all users",
         "r": "Say how the group may differ.",
         "m": "R1"
        },
        {
         "k": "The other $1160$ users said nothing, and even a few different answers from them could change the chart."
        }
       ],
       "ans": "$3.3\\%$; those who answered may not be like all the users"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Next year $50$ users answer, and \"Love\" is $58\\%$. The company says, \"More users love us than ever.\" Is this true? Is it a fair message?",
       "sol": [
        {
         "p": "Work out the numbers of users for both years, then compare the shares."
        },
        {
         "w": "$0.58 \\times 50 = 29$, more than $24$, so the count is higher",
         "r": "Compare the counts.",
         "m": "A1",
         "rules": [
          [
           "Percent equation",
           "$a = \\dfrac{p}{100} \\times w$, where $a$ is the part and $w$ the whole",
           "$p = 58$, $w = 50$"
          ]
         ],
         "y": "Taking $p\\%$ of a number means taking that fraction of it."
        },
        {
         "w": "The share fell from $60\\%$ to $58\\%$, so the message is not fair",
         "r": "Compare the percents.",
         "m": "R1"
        },
        {
         "k": "With the same share as before, $0.60 \\times 50 = 30$ users would have chosen \"Love\"."
        }
       ],
       "ans": "The count rose from $24$ to $29$, but the share fell, so it misleads"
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
   "title": "Dotplots and describing a distribution",
   "skills": "2.2",
   "topic": "One quantitative variable",
   "uses": [],
   "goal": "Describe a dotplot by its shape, center, variability and unusual values, in context.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s2-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "You are asked to describe the distribution of a quantitative variable. What should a full description include?",
     "opts": [
      {
       "t": "The largest and the smallest value",
       "fb": "These say little about the rest.",
       "ok": false,
       "y": "Gave only the ends."
      },
      {
       "t": "Shape, center, variability and any unusual values, in context",
       "fb": "These four parts give the whole picture.",
       "ok": true
      },
      {
       "t": "The mean only",
       "fb": "Two very different groups can have the same mean.",
       "ok": false,
       "y": "Gave only the center."
      },
      {
       "t": "A list of all the values",
       "fb": "A list is the data, not a description.",
       "ok": false,
       "y": "Repeated the data."
      }
     ],
     "sol": [
      {
       "p": "Imagine that you must describe a graph to a friend on the phone. What would the friend need to draw it?"
      },
      {
       "w": "Shape, center, variability, unusual values",
       "r": "Go through the four parts.",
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
       "k": "Leave out any one part and your friend could draw a very different graph."
      }
     ],
     "marks": 1
    },
    {
     "id": "s2-p2-m2",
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
      },
      {
       "t": "Skewed right",
       "fb": "The long tail is on the right.",
       "ok": true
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
     "id": "s2-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to compare the sleep times of students in two classes with dotplots. What should you do first?",
     "opts": [
      {
       "t": "Draw both dotplots on the same scale",
       "fb": "Then the positions can be compared directly.",
       "ok": true
      },
      {
       "t": "Remove the largest value of each class",
       "fb": "Real values should stay in the graph.",
       "ok": false,
       "y": "Deleted data before looking."
      },
      {
       "t": "Put all the values in one dotplot with one color",
       "fb": "Then the classes cannot be told apart.",
       "ok": false,
       "y": "Mixed the two groups."
      },
      {
       "t": "Draw each dotplot on the scale that fits it best",
       "fb": "Different scales hide real differences.",
       "ok": false,
       "y": "Chose two scales."
      }
     ],
     "sol": [
      {
       "p": "A comparison by eye works only if equal distances mean equal amounts in both graphs."
      },
      {
       "w": "One shared number line, one plot above the other",
       "r": "Fix the scale first.",
       "rules": [
        [
         "Dot plot",
         "one dot for each value, stacked above a number line",
         ""
        ]
       ],
       "y": "Column heights show how often each value occurs, so peaks, clusters and gaps are visible."
      },
      {
       "k": "On two scales, the value $3$ could be in the middle of one graph and at the edge of the other."
      }
     ],
     "marks": 1
    },
    {
     "id": "s2-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The dotplots show the number of goals scored in $12$ games by two teams.\n\n[[dotplot 0 8 1 | 0x2 1x4 2x3 3x2 4 | Team A | 2 3x3 4x4 5x2 6 7 | Team B | xl Goals]]\n\nWhich sentence is the best comparison?",
     "opts": [
      {
       "t": "The two teams have the same shape, so they play equally well.",
       "fb": "The shape does not say where the center is.",
       "ok": false,
       "y": "Compared shape in place of center."
      },
      {
       "t": "Team B has a greater typical number of goals than Team A.",
       "fb": "It says which is greater and in what.",
       "ok": true
      },
      {
       "t": "Team A's center is about $1.5$ and Team B's center is about $4$.",
       "fb": "These are two facts without a comparing word.",
       "ok": false,
       "y": "Listed the values and did not compare them."
      },
      {
       "t": "Team B is better in every game.",
       "fb": "Team A scored $4$ goals once and Team B only $2$ goals once.",
       "ok": false,
       "y": "Read a difference in center as a difference in every game."
      }
     ],
     "sol": [
      {
       "p": "A comparison needs a comparing word, such as \"greater than\", and the context."
      },
      {
       "w": "Team B's dots lie farther to the right",
       "r": "Compare the centers.",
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
       "k": "The median is $1.5$ goals for Team A and $4$ goals for Team B."
      }
     ],
     "marks": 1
    },
    {
     "id": "s2-p2-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The dotplot shows the number of pull-ups that $18$ students did.\n\n[[dotplot 0 16 2 | 3 4x2 5x3 6x4 7x4 8x2 9 15 | xl Pull-ups]]\n\nWhich description is best?",
     "opts": [
      {
       "t": "Symmetric around $9$ pull-ups, which is the middle of $3$ and $15$",
       "fb": "Most students did fewer than $9$.",
       "ok": false,
       "y": "Used the middle of the scale as the center."
      },
      {
       "t": "Uniform from $3$ to $15$",
       "fb": "The middle columns are much taller.",
       "ok": false,
       "y": "Took a list of values as an even spread."
      },
      {
       "t": "Roughly symmetric around $6$ pull-ups, from $3$ to $9$, with one possible outlier at $15$",
       "fb": "It covers all four parts.",
       "ok": true
      },
      {
       "t": "Skewed left around $6$ pull-ups, from $3$ to $15$",
       "fb": "There is no long tail on the left.",
       "ok": false,
       "y": "Named the wrong side."
      }
     ],
     "sol": [
      {
       "p": "Cover the outlier with your finger, describe the rest, and then report the outlier."
      },
      {
       "w": "Most dots form one group with a peak at $6$ and $7$",
       "r": "Give shape and center."
      },
      {
       "w": "The dot at $15$ is far from all others",
       "r": "Name the unusual value.",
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
       "k": "Ten of the $18$ students did $6$ pull-ups or fewer, so the center is close to $6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s2-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Books in a month",
     "stem": "$15$ students say how many books they read last month:\n\n$2, \\; 0, \\; 1, \\; 3, \\; 1, \\; 2, \\; 1, \\; 0, \\; 4, \\; 2, \\; 1, \\; 3, \\; 2, \\; 1, \\; 8$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Draw a dotplot.",
       "sol": [
        {
         "p": "Draw a number line that reaches the largest value, then put one dot for each student."
        },
        {
         "w": "$0$: $2$ dots, $1$: $5$, $2$: $4$, $3$: $2$, $4$: $1$, $8$: $1$",
         "r": "Count each value.",
         "m": "M1"
        },
        {
         "w": "[[dotplot 0 9 1 | 0x2 1x5 2x4 3x2 4 8 | xl Books]]",
         "r": "Stack the dots and label the axis.",
         "m": "A1",
         "rules": [
          [
           "Dot plot",
           "one dot for each value, stacked above a number line",
           ""
          ]
         ],
         "y": "Column heights show how often each value occurs, so peaks, clusters and gaps are visible."
        },
        {
         "k": "$2 + 5 + 4 + 2 + 1 + 1 = 15$ dots."
        }
       ],
       "ans": "Columns: $0$ ($2$), $1$ ($5$), $2$ ($4$), $3$ ($2$), $4$ ($1$), $8$ ($1$)"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe the shape and name any unusual value.",
       "sol": [
        {
         "p": "Look for the peak, the tail and any dot that stands alone."
        },
        {
         "w": "Skewed right",
         "r": "Most dots are at $0$ to $2$, with a tail to the right.",
         "m": "A1"
        },
        {
         "w": "The student with $8$ books is a possible outlier",
         "r": "It is far from the others.",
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
         "k": "There is a gap of $4$ books between this student and the next one."
        }
       ],
       "ans": "Skewed right, with a possible outlier at $8$ books"
      }
     ],
     "marks": 4
    },
    {
     "id": "s2-p2-f2",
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
     "id": "s2-p2-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Eggs in a nest",
     "stem": "A biologist counts the eggs in $24$ nests.\n\n[[dotplot 0 9 1 | 1 2x2 3x3 4x5 5x7 6x5 7 | xl Eggs in a nest]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Describe the distribution in context.",
       "sol": [
        {
         "p": "Go through shape, center, variability and unusual values."
        },
        {
         "w": "Slightly skewed left with one peak at $5$ eggs",
         "r": "Give the shape.",
         "m": "A1"
        },
        {
         "w": "The center is about $5$ eggs",
         "r": "The median is halfway between the 12th and 13th nests.",
         "m": "A1"
        },
        {
         "w": "The numbers go from $1$ to $7$ eggs, with no outliers",
         "r": "Give the variability and unusual values.",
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
         "k": "The columns up to $4$ hold $11$ nests, so the 12th and 13th nests both have $5$ eggs."
        }
       ],
       "ans": "Slightly skewed left, center about $5$ eggs, from $1$ to $7$ eggs, no outliers"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What percent of the nests have at least $5$ eggs? Give the answer to $1$ decimal place.",
       "sol": [
        {
         "p": "\"At least $5$\" includes $5$. Add those columns and divide by all the nests."
        },
        {
         "w": "$\\dfrac{7 + 5 + 1}{24} = \\dfrac{13}{24}$",
         "r": "Count the nests with $5$, $6$ or $7$ eggs.",
         "m": "M1",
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
         "w": "$= 54.2\\%$ $(54.1666\\ldots)$",
         "r": "Change to a percent.",
         "m": "A1"
        },
        {
         "k": "Half of the nests is $12$, so $13$ nests should be a little more than $50\\%$."
        }
       ],
       "ans": "$54.2\\%$"
      }
     ],
     "marks": 5
    },
    {
     "id": "s2-p2-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Two hidden groups",
     "stem": "The dotplot shows the finishing times of $20$ people in a fun run.\n\n[[dotplot 20 50 5 | 24 25x2 26x3 27x2 28 30 36 38x2 39x3 40x2 41 42 | xl Time (min)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Describe the shape. What might explain it?",
       "sol": [
        {
         "p": "Count the peaks. Two peaks often come from two different kinds of people."
        },
        {
         "w": "Two groups with peaks near $26$ and $39$ minutes, and a gap between",
         "r": "Describe the shape.",
         "m": "A1"
        },
        {
         "w": "Perhaps some people ran and others walked",
         "r": "Suggest two groups.",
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
         "k": "Ten people finished in $30$ minutes or less and ten in $36$ minutes or more, so both groups are the same size."
        }
       ],
       "ans": "Two peaks, near $26$ and $39$ minutes; for example, runners and walkers"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The mean time is $32.8$ minutes. Explain why \"a typical time is $32.8$ minutes\" is a poor summary, and write a better one.",
       "sol": [
        {
         "p": "Look for people near the mean in the graph."
        },
        {
         "w": "Nobody finished between $31$ and $35$ minutes",
         "r": "Read the graph near $32.8$.",
         "m": "R1"
        },
        {
         "w": "The mean falls into the gap between the groups",
         "r": "Say why it is not typical.",
         "m": "R1"
        },
        {
         "w": "Better: one group finished in about $26$ minutes and the other in about $39$ minutes",
         "r": "Describe each group.",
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
         "k": "The means of the two groups are $26.4$ and $39.2$ minutes, and $32.8$ is halfway between."
        }
       ],
       "ans": "$32.8$ is in the gap where nobody finished; report the two groups, about $26$ and $39$ minutes"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Next year only the walkers will come. How will the center and the variability of the times change?",
       "sol": [
        {
         "p": "Keep only the group on the right and compare it with the whole graph."
        },
        {
         "w": "The center will be greater, about $39$ minutes",
         "r": "One group is left, on the right.",
         "m": "A1"
        },
        {
         "w": "The variability will be smaller, from about $36$ to $42$ minutes",
         "r": "The gap has gone.",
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
         "k": "The range goes from $42 - 24 = 18$ minutes down to $42 - 36 = 6$ minutes."
        }
       ],
       "ans": "Greater center (about $39$ min) and smaller variability"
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
   "title": "Histograms and comparing distributions",
   "skills": "2.3",
   "topic": "One quantitative variable",
   "uses": [],
   "goal": "Make and read a histogram, and compare distributions of a quantitative variable.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s2-p3-m1",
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
       "t": "A histogram shows intervals of a number scale, so its bars touch.",
       "fb": "The scale continues from bar to bar.",
       "ok": true
      },
      {
       "t": "A histogram always has bars of the same height.",
       "fb": "The heights show how many values are in each interval.",
       "ok": false,
       "y": "Mixed up equal widths with equal heights."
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
     "id": "s2-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The histogram shows the ages of the $30$ members of a choir. Each interval includes its left endpoint. In which bar is a person of exactly $30$?\n\n[[bars hist 4 9 8 6 3 | 10 20 30 40 50 60 | xl Age (years) | yl Members]]",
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
     "id": "s2-p3-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to compare the weekly exercise of $40$ office workers and $250$ students with histograms. What should you do?",
     "opts": [
      {
       "t": "Use counts and the same intervals for both",
       "fb": "The bars for students would be taller everywhere.",
       "ok": false,
       "y": "Forgot that the group sizes differ."
      },
      {
       "t": "Take away $210$ students, so that the groups are equal",
       "fb": "Throwing away data loses information.",
       "ok": false,
       "y": "Changed the data in place of the graph."
      },
      {
       "t": "Use relative frequencies with different intervals",
       "fb": "Different intervals change the look of the shape.",
       "ok": false,
       "y": "Fixed the size problem but not the scale."
      },
      {
       "t": "Use relative frequencies and the same intervals for both",
       "fb": "The groups have very different sizes.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Think of two things that could make the graphs hard to compare: the size of the groups and the scale."
      },
      {
       "w": "Percent on the vertical axis, equal intervals on the other",
       "r": "Solve both problems.",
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
       "k": "$20$ workers are $50\\%$ of their group, but $20$ students are only $8\\%$ of theirs."
      }
     ],
     "marks": 1
    },
    {
     "id": "s2-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The histogram shows the time that $50$ people spent in a museum.\n\n[[bars hist 2 4 8 15 21 | 0 20 40 60 80 100 | xl Time (min) | yl People]]\n\nWhat can you conclude?",
     "opts": [
      {
       "t": "$21$ people stayed for exactly $80$ minutes.",
       "fb": "They stayed from $80$ to under $100$ minutes.",
       "ok": false,
       "y": "Read an interval as one value."
      },
      {
       "t": "The times are skewed right.",
       "fb": "The long tail is on the left.",
       "ok": false,
       "y": "Named the side of the tall bars."
      },
      {
       "t": "More than half of the people stayed for at least $60$ minutes.",
       "fb": "$15 + 21 = 36$ of $50$.",
       "ok": true
      },
      {
       "t": "The longest visit lasted exactly $100$ minutes.",
       "fb": "The bar shows only that some visits were from $80$ to under $100$.",
       "ok": false,
       "y": "Read the end of the bar as a value."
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
     "id": "s2-p3-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The histograms show the quiz scores of two groups of $20$ students.\n\n[[bars hist 1 3 6 6 3 1 | 0 2 4 6 8 10 12 | xl Score, Group 1 | yl Students]]\n\n[[bars hist 5 4 1 1 4 5 | 0 2 4 6 8 10 12 | xl Score, Group 2 | yl Students]]\n\nWhich statement is right?",
     "opts": [
      {
       "t": "Group 2 has a greater center.",
       "fb": "Both are balanced around $6$.",
       "ok": false,
       "y": "Took the tall bar on the right as the center."
      },
      {
       "t": "Group 1 has greater variability, because its bars have more different heights.",
       "fb": "Variability is about the scores, along the horizontal axis.",
       "ok": false,
       "y": "Judged the spread by the heights of the bars."
      },
      {
       "t": "The groups have the same variability, because both go from $0$ to $12$.",
       "fb": "Most of Group 1 is close to the center.",
       "ok": false,
       "y": "Looked only at the ends."
      },
      {
       "t": "The centers are about the same, but Group 2 has greater variability.",
       "fb": "Group 2 has many scores at both ends.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find the middle of each graph, then ask how far a typical score is from it."
      },
      {
       "w": "Both graphs are symmetric around $6$",
       "r": "Compare the centers."
      },
      {
       "w": "Group 1: $12$ students are within $2$ points of $6$. Group 2: only $2$ are",
       "r": "Compare the distances from the center.",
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
       "k": "In Group 2, $10$ students are in the two end bars, but in Group 1 only $2$ are."
      }
     ],
     "marks": 1
    },
    {
     "id": "s2-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Waiting for the elevator",
     "stem": "The histogram shows how long $40$ people waited for an elevator. Each interval includes its left endpoint.\n\n[[bars hist 14 12 7 4 2 1 | 0 20 40 60 80 100 120 | xl Waiting time (s) | yl People]]",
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
     "id": "s2-p3-f2",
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
         "w": "[[bars hist 4 9 10 2 | 100 150 200 250 300 | xl Rain (mm) | yl Towns]]",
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
     "id": "s2-p3-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Two bus lines",
     "stem": "The histograms show the relative frequency of trip times for two bus lines, for $200$ trips on Line 1 and $80$ trips on Line 2.\n\n[[bars hist 10 40 35 10 5 0 | 20 25 30 35 40 45 50 | xl Trip time (min), Line 1 | yl Percent]]\n\n[[bars hist 0 5 20 40 25 10 | 20 25 30 35 40 45 50 | xl Trip time (min), Line 2 | yl Percent]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many trips on each line took at least $40$ minutes?",
       "sol": [
        {
         "p": "Add the percents from $40$ minutes on, then use the number of trips of that line."
        },
        {
         "w": "Line 1: $5\\%$ of $200 = 10$",
         "r": "Use the last two bars.",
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
         "w": "Line 2: $25\\% + 10\\% = 35\\%$, and $0.35 \\times 80 = 28$",
         "r": "Do the same for Line 2.",
         "m": "A1"
        },
        {
         "k": "Line 2 has fewer trips in all but more long trips, which fits its graph."
        }
       ],
       "ans": "Line 1: $10$ trips, Line 2: $28$ trips"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Compare the two distributions in context.",
       "sol": [
        {
         "p": "Compare center, variability and shape, with comparing words."
        },
        {
         "w": "Center: trips on Line 2 typically take longer than on Line 1, about $35$ to $40$ minutes compared with about $25$ to $35$",
         "r": "Compare the centers.",
         "m": "A1"
        },
        {
         "w": "Variability: both lines vary by a similar amount, over about $25$ minutes",
         "r": "Compare the variability.",
         "m": "A1"
        },
        {
         "w": "Shape: Line 1 is skewed right, and Line 2 is roughly symmetric",
         "r": "Compare the shapes.",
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
         "k": "Below $35$ minutes there are $85\\%$ of the trips on Line 1, but only $25\\%$ on Line 2."
        }
       ],
       "ans": "Line 2 has a greater center, similar variability, and is more symmetric than Line 1"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Why are percents used here and not counts?",
       "sol": [
        {
         "p": "Compare the numbers of trips."
        },
        {
         "w": "The lines have different numbers of trips, $200$ and $80$",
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
         "k": "The tallest bar has $80$ trips for Line 1 and $32$ for Line 2, although both show $40\\%$."
        }
       ],
       "ans": "The two lines have different numbers of trips"
      }
     ],
     "marks": 6
    },
    {
     "id": "s2-p3-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "The same data, two histograms",
     "stem": "A teacher draws two histograms of the same $24$ test scores.\n\n[[bars hist 6 12 6 | 40 60 80 100 | xl Score, Graph 1 | yl Students]]\n\n[[bars hist 5 1 2 10 1 5 | 40 50 60 70 80 90 100 | xl Score, Graph 2 | yl Students]]",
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
   "n": 4,
   "title": "Mean and median",
   "skills": "2.4",
   "topic": "Center",
   "uses": [],
   "goal": "Find the mean and the median, and choose the better measure of center from the shape.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s2-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A few houses in a small town are extremely expensive. How do the mean and the median price compare?",
     "opts": [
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
      },
      {
       "t": "Nothing can be said without the prices.",
       "fb": "The shape already gives the order.",
       "ok": false,
       "y": "Did not use the shape."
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
     "id": "s2-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Find the median of $14, \\; 9, \\; 21, \\; 6, \\; 17, \\; 10$.",
     "opts": [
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
     "id": "s2-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "The mean of $8$ numbers is $15$. One number, $22$, is removed. How do you start to find the new mean?",
     "opts": [
      {
       "t": "Divide: $15 \\div 7$",
       "fb": "The total must be found first.",
       "ok": false,
       "y": "Divided the mean by the new number of values."
      },
      {
       "t": "Find the median of the $8$ numbers",
       "fb": "The numbers are not known.",
       "ok": false,
       "y": "Changed to another measure."
      },
      {
       "t": "Subtract: $15 - 22$",
       "fb": "A mean and a value cannot be combined in this way.",
       "ok": false,
       "y": "Took the value away from the mean."
      },
      {
       "t": "Find the total: $8 \\times 15$",
       "fb": "The total changes by exactly $22$.",
       "ok": true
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
     "id": "s2-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A company says, \"The average pay is $62$ thousand baht a month.\" The median pay is $34$ thousand baht. What do these numbers suggest?",
     "opts": [
      {
       "t": "A few people earn much more than most of the others.",
       "fb": "The mean is far above the median.",
       "ok": true
      },
      {
       "t": "Most people earn about $62$ thousand baht.",
       "fb": "At least half earn $34$ thousand or less.",
       "ok": false,
       "y": "Took the mean as the typical value."
      },
      {
       "t": "One of the numbers must be wrong.",
       "fb": "Mean and median can be very different.",
       "ok": false,
       "y": "Expected the two to agree."
      },
      {
       "t": "Half of the staff earn more than $62$ thousand baht.",
       "fb": "Half earn more than the median, $34$ thousand.",
       "ok": false,
       "y": "Read the mean as the middle."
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
     "id": "s2-p4-m5",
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
       "t": "Neither changes.",
       "fb": "The total is part of the mean.",
       "ok": false,
       "y": "Thought that one value cannot matter."
      },
      {
       "t": "The mean falls and the median stays the same.",
       "fb": "Only the total changes, not the middle value.",
       "ok": true
      },
      {
       "t": "The mean stays the same and the median falls.",
       "fb": "The total falls by $6$.",
       "ok": false,
       "y": "Swapped the two measures."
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
     "id": "s2-p4-f1",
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
     "id": "s2-p4-f2",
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
     "id": "s2-p4-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Two sections of a class",
     "stem": "Section A has $24$ students with a mean score of $71$. Section B has $16$ students with a mean score of $81$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the mean score of all $40$ students.",
       "sol": [
        {
         "p": "The sections have different sizes, so go back to the totals."
        },
        {
         "w": "$24 \\times 71 = 1704$ and $16 \\times 81 = 1296$",
         "r": "Find the total score of each section.",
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
         "w": "$\\dfrac{1704 + 1296}{40} = \\dfrac{3000}{40}$",
         "r": "Divide the whole total by all the students.",
         "m": "M1"
        },
        {
         "w": "$= 75$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "The answer is closer to $71$, the mean of the larger section."
        }
       ],
       "ans": "$75$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "A student says that the answer is $76$. What did the student do?",
       "sol": [
        {
         "p": "Find where $76$ comes from."
        },
        {
         "w": "The student took the middle of $71$ and $81$, as if the sections had equal sizes",
         "r": "$\\dfrac{71 + 81}{2} = 76$.",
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
         "k": "With $20$ students in each section, $76$ would be right."
        }
       ],
       "ans": "Averaged the two means and ignored the sizes of the sections"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Can you find the median score of all $40$ students from the medians of the two sections? Explain.",
       "sol": [
        {
         "p": "Ask what information the median needs."
        },
        {
         "w": "No",
         "r": "State the answer.",
         "m": "A1"
        },
        {
         "w": "The median needs the ordered list of all $40$ scores, and the two medians do not give this",
         "r": "Say what is missing.",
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
         "k": "The totals can be rebuilt from two means, but no list can be rebuilt from two medians."
        }
       ],
       "ans": "No, because all $40$ scores would have to be put in order"
      }
     ],
     "marks": 6
    },
    {
     "id": "s2-p4-f4",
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
  }
 ],
 "set": []
};
