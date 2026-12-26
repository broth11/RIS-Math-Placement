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
     "stem": "The dotplot shows the number of pull-ups that $18$ students did.\n\n[[dotplot 0 16 2 | 3 4x2 5x3 6x4 7x4 8x2 9 15 | xl Pull ups]]\n\nWhich description is best?",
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
     "stem": "The histogram shows the time that $50$ people spent in a museum.\n\n[[bars hist 2 4 8 15 21 | 0 20 40 60 80 100 | xl Time (min) | yl People | vals]]\n\nWhat can you conclude?",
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
     "id": "s2-p3-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Two bus lines",
     "stem": "The histograms show the relative frequency of trip times for two bus lines, for $200$ trips on Line 1 and $80$ trips on Line 2.\n\n[[bars hist 10 40 35 10 5 0 | 20 25 30 35 40 45 50 | xl Trip time (min), Line 1 | yl Percent | vals]]\n\n[[bars hist 0 5 20 40 25 10 | 20 25 30 35 40 45 50 | xl Trip time (min), Line 2 | yl Percent | vals]]",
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
  },
  {
   "n": 5,
   "title": "Range, IQR and standard deviation",
   "skills": "2.5",
   "topic": "Variability",
   "uses": [
    3
   ],
   "goal": "Measure the variability of a distribution, and choose the measure that fits its shape.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s2-p5-m1",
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
     "id": "s2-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The ordered data are $3, \\; 5, \\; 6, \\; 8, \\; 9, \\; 12, \\; 14, \\; 15, \\; 40$. Find the interquartile range.",
     "opts": [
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
      },
      {
       "t": "$14.5$",
       "fb": "$Q_1$ must be subtracted.",
       "ok": false,
       "y": "Stopped after finding $Q_3$."
      },
      {
       "t": "$9.5$",
       "fb": "The median itself is left out of both halves.",
       "ok": false,
       "y": "Used the 3rd and 7th values with a wrong split."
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
     "id": "s2-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You have the salaries of $60$ people. The histogram is strongly skewed right. Which two measures do you choose to describe center and variability?",
     "opts": [
      {
       "t": "Mean and IQR",
       "fb": "These two do not belong together.",
       "ok": false,
       "y": "Mixed a measure that is resistant with one that is not."
      },
      {
       "t": "Median and IQR",
       "fb": "They are hardly affected by the few very high salaries.",
       "ok": true
      },
      {
       "t": "Mean and standard deviation",
       "fb": "Both are pulled up by the long tail.",
       "ok": false,
       "y": "Used the pair for symmetric data."
      },
      {
       "t": "Median and range",
       "fb": "The range uses the most extreme values.",
       "ok": false,
       "y": "Chose a measure of variability that depends on the tail."
      }
     ],
     "sol": [
      {
       "p": "Look at the shape first. It decides which pair of measures gives a fair picture."
      },
      {
       "w": "Skewed right: use measures that resist extreme values",
       "r": "Match the pair with the shape.",
       "rules": [
        [
         "Choosing summary measures",
         "symmetric with no outliers: mean and SD; skewed or with outliers: median and IQR",
         ""
        ]
       ],
       "y": "Extreme values distort the mean and SD, so use them only when there are none."
      },
      {
       "k": "If one salary were typed with an extra zero, the median and the IQR would hardly notice."
      }
     ],
     "marks": 1
    },
    {
     "id": "s2-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A teacher adds $5$ points to every score in a class. What happens to the standard deviation?",
     "opts": [
      {
       "t": "It becomes $0$.",
       "fb": "The students still have different scores.",
       "ok": false,
       "y": "Thought that equal changes make equal scores."
      },
      {
       "t": "It increases by $5$.",
       "fb": "The mean increases by $5$, not the spread.",
       "ok": false,
       "y": "Moved the spread together with the center."
      },
      {
       "t": "It is multiplied by $5$.",
       "fb": "Nothing was multiplied.",
       "ok": false,
       "y": "Mixed up adding and multiplying."
      },
      {
       "t": "It stays the same.",
       "fb": "All distances from the mean stay the same.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Imagine the dotplot. Adding a constant slides every dot by the same amount."
      },
      {
       "w": "The dots keep their distances from each other and from the mean",
       "r": "Compare the picture before and after.",
       "rules": [
        [
         "Adding a constant",
         "center and position measures change by $c$; range, IQR and SD do not change",
         ""
        ]
       ],
       "y": "Every value slides the same distance, so the gaps between values stay the same."
      },
      {
       "k": "Scores $60$ and $70$ become $65$ and $75$. They are still $10$ apart."
      }
     ],
     "marks": 1
    },
    {
     "id": "s2-p5-m5",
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
       "t": "$1, \\; 3, \\; 5, \\; 5, \\; 7, \\; 9$",
       "fb": "Two values are at the mean.",
       "ok": false,
       "y": "Chose the set with the most different values."
      },
      {
       "t": "$5, \\; 5, \\; 5, \\; 5, \\; 5, \\; 5$",
       "fb": "There is no spread at all.",
       "ok": false,
       "y": "Mixed up equal values with a large spread."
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
     "id": "s2-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Drinking water",
     "stem": "Five students drink $9, \\; 9, \\; 12, \\; 15, \\; 15$ glasses of water in two days.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the range.",
       "sol": [
        {
         "p": "Take the two ends of the ordered list."
        },
        {
         "w": "$15 - 9 = 6$",
         "r": "Subtract the smallest from the largest value.",
         "m": "A1",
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
         "k": "All five values fit into a stretch of $6$ glasses on the number line."
        }
       ],
       "ans": "$6$ glasses"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the sample standard deviation by hand.",
       "sol": [
        {
         "p": "Find the mean, the distances from it and their squares. Divide the sum by one less than the number of values."
        },
        {
         "w": "$\\bar{x} = \\dfrac{60}{5} = 12$",
         "r": "Find the mean.",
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
         "w": "$\\sqrt{\\dfrac{(-3)^2 + (-3)^2 + 0^2 + 3^2 + 3^2}{5 - 1}}$",
         "r": "Square the distances, add them and divide by $4$.",
         "m": "M1",
         "rules": [
          [
           "Sample standard deviation",
           "$s_x = \\sqrt{\\dfrac{\\sum(x - \\bar{x})^2}{n - 1}}$",
           "$n = 5$, $\\bar{x} = 12$"
          ]
         ],
         "y": "It is a typical distance from the mean: square the distances, average them, and take the root to return to the units."
        },
        {
         "w": "$= \\sqrt{\\dfrac{36}{4}} = 3$",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "Four of the five values are exactly $3$ from the mean, so a typical distance of $3$ makes sense."
        }
       ],
       "ans": "$3$ glasses"
      }
     ],
     "marks": 4
    },
    {
     "id": "s2-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two buses to work",
     "stem": "Bo writes down the time of $6$ trips on each of two buses, in minutes.\n\n| Bus P ¦ $22$ ¦ $24$ ¦ $25$ ¦ $25$ ¦ $26$ ¦ $28$\n| Bus Q ¦ $15$ ¦ $19$ ¦ $24$ ¦ $27$ ¦ $30$ ¦ $35$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Use your calculator to find the mean and the sample standard deviation for each bus, to $2$ decimal places where needed.",
       "sol": [
        {
         "p": "Enter each row as a list and read $\\bar{x}$ and $s_x$. Do not read $\\sigma_x$, which divides by $n$."
        },
        {
         "w": "Statistics menu, CALC, 1VAR",
         "r": "Run it once for each list.",
         "m": "M1",
         "rules": [
          [
           "Statistics from the calculator",
           "Statistics menu: list, CALC, 1VAR gives $\\bar{x}$, $s_x$, Q1, Med, Q3",
           ""
          ]
         ],
         "y": "It uses every value in the list, so there is no long working to go wrong."
        },
        {
         "w": "Bus P: $\\bar{x} = 25$, $s_x = 2.00$",
         "r": "Read the values for Bus P.",
         "m": "A1"
        },
        {
         "w": "Bus Q: $\\bar{x} = 25$, $s_x = 7.29$ $(7.29383\\ldots)$",
         "r": "Read the values for Bus Q.",
         "m": "A1"
        },
        {
         "k": "The rows give the same total, $150$, but Bus Q goes from $15$ to $35$, so its spread must be greater."
        }
       ],
       "ans": "Bus P: $25$ and $2.00$; Bus Q: $25$ and $7.29$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Interpret the standard deviation for Bus Q in context.",
       "sol": [
        {
         "p": "Use the words \"typically\" and \"from the mean\", with units."
        },
        {
         "w": "The times on Bus Q are typically about $7.29$ minutes",
         "r": "Give the size with its unit.",
         "m": "A1"
        },
        {
         "w": "Away from the mean time of $25$ minutes",
         "r": "Say what the distance is measured from.",
         "m": "A1",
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
         "k": "The distances from $25$ are $10, 6, 1, 2, 5, 10$, and $7.29$ is a typical size among them."
        }
       ],
       "ans": "Trip times typically vary by about $7.29$ minutes from the mean of $25$ minutes"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Bo must never be late. Which bus is better if Bo leaves $30$ minutes before work starts?",
       "sol": [
        {
         "p": "The means are equal, so the more regular bus is safer. Check with the data."
        },
        {
         "w": "Bus P, because all its trips took less than $30$ minutes",
         "r": "Bus Q once took $35$ minutes.",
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
         "k": "The longest trip on Bus P was $28$ minutes, $2$ minutes less than the time Bo has."
        }
       ],
       "ans": "Bus P"
      }
     ],
     "marks": 6
    },
    {
     "id": "s2-p5-f3",
     "type": "frq",
     "level": "On-level",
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
     "id": "s2-p5-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "What moves the standard deviation?",
     "stem": "Six values are $4, \\; 4, \\; 7, \\; 7, \\; 10, \\; 10$. Their mean is $7$. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the sample standard deviation.",
       "sol": [
        {
         "p": "Four of the values are $3$ away from the mean and two are at the mean."
        },
        {
         "w": "$s_x = \\sqrt{\\dfrac{4 \\times 3^2 + 2 \\times 0^2}{6 - 1}} = \\sqrt{7.2}$",
         "r": "Add the squared distances and divide by $5$.",
         "m": "M1",
         "rules": [
          [
           "Sample standard deviation",
           "$s_x = \\sqrt{\\dfrac{\\sum(x - \\bar{x})^2}{n - 1}}$",
           "$n = 6$, $\\bar{x} = 7$"
          ]
         ],
         "y": "It is a typical distance from the mean: square the distances, average them, and take the root to return to the units."
        },
        {
         "w": "$= 2.68$ $(2.68328\\ldots)$",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "No value is more than $3$ from the mean, so the result must be below about $3.3$."
        }
       ],
       "ans": "$2.68$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Two more values, both $7$, are added. Say without a calculation how the mean and the standard deviation change, then find the new standard deviation.",
       "sol": [
        {
         "p": "The new values are at the mean, so they add nothing to the squared distances."
        },
        {
         "w": "The mean stays $7$, and the standard deviation gets smaller",
         "r": "More values lie at the center.",
         "m": "R1"
        },
        {
         "w": "$\\sqrt{\\dfrac{36}{8 - 1}}$",
         "r": "The sum of the squares is still $36$, but $n$ is now $8$.",
         "m": "M1",
         "rules": [
          [
           "Sample standard deviation",
           "$s_x = \\sqrt{\\dfrac{\\sum(x - \\bar{x})^2}{n - 1}}$",
           "$n = 8$"
          ]
         ],
         "y": "It is a typical distance from the mean: square the distances, average them, and take the root to return to the units."
        },
        {
         "w": "$= 2.27$ $(2.26778\\ldots)$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "$2.27 < 2.68$, as expected."
        }
       ],
       "ans": "Mean stays $7$; the standard deviation falls to $2.27$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Choose two values to add to the six first values, so that the mean stays $7$ but the standard deviation becomes larger. Explain.",
       "sol": [
        {
         "p": "The two values must balance around $7$ and lie far from it."
        },
        {
         "w": "For example $0$ and $14$",
         "r": "They have the mean $7$.",
         "m": "A1"
        },
        {
         "w": "Both are $7$ away from the mean, farther than any other value, so the typical distance grows",
         "r": "Give the reason.",
         "m": "R1",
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
         "k": "The new sum of squares is $36 + 49 + 49 = 134$, and $\\sqrt{\\dfrac{134}{7}} = 4.38$."
        }
       ],
       "ans": "For example $0$ and $14$, which balance around $7$ but are far from it"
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
   "title": "Five-number summaries, boxplots and outliers",
   "skills": "2.6",
   "topic": "Position and outliers",
   "uses": [
    5
   ],
   "goal": "Find a five-number summary, test for outliers, and draw and compare boxplots.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s2-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The boxplot shows the lengths of $80$ phone calls.\n\n[[boxplot 0 36 4 | 2 6 10 18 32 | Calls | xl Length (min)]]\n\nAbout how many of the calls were between $10$ and $18$ minutes long?",
     "opts": [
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
      },
      {
       "t": "$20$",
       "fb": "From the median to $Q_3$ there is about a quarter of the data.",
       "ok": true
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
     "id": "s2-p6-m2",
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
       "t": "$62$",
       "fb": "The upper limit is $42 + 18 = 60$.",
       "ok": true
      },
      {
       "t": "$14$",
       "fb": "The lower limit is $30 - 18 = 12$.",
       "ok": false,
       "y": "Used only the IQR, not $1.5$ times the IQR."
      },
      {
       "t": "$57$",
       "fb": "This is below $60$.",
       "ok": false,
       "y": "Used $1.5 \\times \\text{IQR}$ from the median."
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
     "id": "s2-p6-m3",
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
       "t": "Divide the range by $4$",
       "fb": "The quartiles split the values, not the distance.",
       "ok": false,
       "y": "Cut the scale into equal parts."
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
     "id": "s2-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The boxplots show the battery life of two phone models.\n\n[[boxplot 6 22 2 | 8 11 12 14 17 | Model X | 9 13 15 18 21 | Model Y | xl Battery life (hours)]]\n\nWhich statement is supported?",
     "opts": [
      {
       "t": "More phones of Model Y were tested.",
       "fb": "A boxplot does not show the number of values.",
       "ok": false,
       "y": "Took a longer box as more data."
      },
      {
       "t": "At least half of the Model Y phones last longer than about three quarters of the Model X phones.",
       "fb": "The median of Y, $15$, is above $Q_3$ of X, $14$.",
       "ok": true
      },
      {
       "t": "Model X has greater variability.",
       "fb": "Its box and its range are narrower.",
       "ok": false,
       "y": "Compared the variability the wrong way around."
      },
      {
       "t": "Every Model Y phone lasts longer than every Model X phone.",
       "fb": "The boxplots overlap.",
       "ok": false,
       "y": "Read a higher median as a rule for every phone."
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
     "id": "s2-p6-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which boxplot belongs to a distribution that is skewed left?\n\n[[boxplot 0 20 2 | 2 10 14 16 18 | P | 1 3 5 9 17 | Q | 2 7 10 13 18 | R]]",
     "opts": [
      {
       "t": "None, because a boxplot does not show the shape",
       "fb": "The lengths of the parts show the skew.",
       "ok": false,
       "y": "Thought that only a histogram shows the shape."
      },
      {
       "t": "R",
       "fb": "The two sides match.",
       "ok": false,
       "y": "Took a symmetric plot as skewed."
      },
      {
       "t": "Q",
       "fb": "The long parts are on the right.",
       "ok": false,
       "y": "Named the skew after the side with most of the data."
      },
      {
       "t": "P",
       "fb": "The left whisker and the left part of the box are longer.",
       "ok": true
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
     "id": "s2-p6-f1",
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
     "id": "s2-p6-f2",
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
     "id": "s2-p6-f3",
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
     "id": "s2-p6-f4",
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
  }
 ],
 "set": [
  {
   "id": "s2-a-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A pie chart shows the favorite fruit of $80$ children. The part for mango has an angle of $126^\\circ$. How many children chose mango?",
   "opts": [
    {
     "t": "$101$",
     "fb": "This is more than the number of children.",
     "ok": false,
     "y": "Multiplied by $1.26$, reading degrees as a percent."
    },
    {
     "t": "$35$",
     "fb": "This is the percent.",
     "ok": false,
     "y": "Stopped after changing the angle to a percent."
    },
    {
     "t": "$46$",
     "fb": "Angles and children have different units.",
     "ok": false,
     "y": "Subtracted $80$ from $126$."
    },
    {
     "t": "$28$",
     "fb": "$\\dfrac{126}{360}$ of $80$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The angle is a share of $360^\\circ$. Take the same share of the $80$ children."
    },
    {
     "w": "$\\dfrac{126}{360} = 0.35$",
     "r": "Find the share of the circle.",
     "rules": [
      [
       "Pie chart angle",
       "$\\text{angle} = \\text{relative frequency} \\times 360^\\circ$",
       "angle $126^\\circ$"
      ]
     ],
     "y": "The full circle stands for $100\\%$, so each group gets the same share of the angle."
    },
    {
     "w": "$0.35 \\times 80 = 28$",
     "r": "Take this share of the children."
    },
    {
     "k": "$126^\\circ$ is a bit more than a third of the circle, and $28$ is a bit more than a third of $80$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s2-a-s-m2",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "The dotplot shows how many minutes $20$ students needed for a puzzle.\n\n[[dotplot 0 18 2 | 3 6 8 9x2 10x3 11x4 12x5 13x3 | xl Time (min)]]\n\nWhich description is best?",
   "opts": [
    {
     "t": "Skewed left, with a center near $5$ minutes",
     "fb": "Only one student needed less than $6$ minutes.",
     "ok": false,
     "y": "Read the number of dots as the center."
    },
    {
     "t": "Skewed left, with a center near $11$ minutes and times from $3$ to $13$ minutes",
     "fb": "The tail is on the side of the short times.",
     "ok": true
    },
    {
     "t": "Skewed right, with a center near $11$ minutes and times from $3$ to $13$ minutes",
     "fb": "Most dots are on the right, but the tail is on the left.",
     "ok": false,
     "y": "Named the side of the peak."
    },
    {
     "t": "Symmetric, with a center near $8$ minutes",
     "fb": "$8$ is only the middle of the scale from $3$ to $13$.",
     "ok": false,
     "y": "Used the middle of the two ends."
    }
   ],
   "sol": [
    {
     "p": "Find the peak and the tail, then count to the middle dot."
    },
    {
     "w": "The peak is at $12$, and the tail goes down to $3$",
     "r": "Look for the shape.",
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
     "w": "The 10th and 11th dots are both at $11$",
     "r": "Count in from the left for the center."
    },
    {
     "k": "$8$ dots are below $11$, and $8$ dots are above it."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s2-a-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A histogram shows the masses of $60$ parcels with intervals of $2$ kg. The bar from $4$ to $6$ kg has a height of $15$. What does this mean?",
   "opts": [
    {
     "t": "The parcels in this interval have a total mass of $15$ kg.",
     "fb": "The height counts parcels.",
     "ok": false,
     "y": "Read the height as a mass."
    },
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
    3
   ],
   "calc": true
  },
  {
   "id": "s2-a-s-m4",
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
    4
   ],
   "calc": true
  },
  {
   "id": "s2-a-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "You want to find the sample standard deviation of $4$ values by hand. What do you find first?",
   "opts": [
    {
     "t": "The mean of the values",
     "fb": "All distances are measured from it.",
     "ok": true
    },
    {
     "t": "The difference between the largest and smallest values",
     "fb": "This is the range.",
     "ok": false,
     "y": "Found another measure of variability."
    },
    {
     "t": "The median of the values",
     "fb": "The formula uses the mean.",
     "ok": false,
     "y": "Measured the distances from the wrong center."
    },
    {
     "t": "The square root of the sum of the values",
     "fb": "The root comes last.",
     "ok": false,
     "y": "Started with the last step."
    }
   ],
   "sol": [
    {
     "p": "The standard deviation is a typical distance from a center. You need that center first."
    },
    {
     "w": "$\\bar{x}$, then $x - \\bar{x}$, then the squares",
     "r": "Follow the formula from the inside out.",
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
     "k": "For $2, 4, 4, 6$ the mean is $4$, and the distances $-2, 0, 0, 2$ add to $0$, as they should."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s2-a-s-m6",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A data set has the five-number summary $11, \\; 25, \\; 31, \\; 37, \\; 58$. How many of these five numbers are outliers by the $1.5 \\times \\text{IQR}$ rule?",
   "opts": [
    {
     "t": "One, $58$",
     "fb": "The limits are $7$ and $55$.",
     "ok": true
    },
    {
     "t": "One, $11$",
     "fb": "Check both limits.",
     "ok": false,
     "y": "Mixed up the two sides."
    },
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
    6
   ],
   "calc": true
  },
  {
   "id": "s2-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Exports of fruit",
   "stem": "The graph shows the mass of fruit that a company sold in two years.\n\n[[bars 440 520 | 2024 2025 | from 400 | yl Fruit (tons) | vals]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The manager says, \"Sales have tripled.\" Explain how the graph gives this impression.",
     "sol": [
      {
       "p": "Compare the heights of the bars above the start of the axis."
      },
      {
       "w": "The axis starts at $400$, so the bars are $40$ and $120$ high",
       "r": "Subtract $400$ from each number.",
       "m": "M1"
      },
      {
       "w": "The second bar looks $3$ times as tall",
       "r": "Compare $120$ with $40$.",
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
       "k": "The numbers written on the bars do not triple: $3 \\times 440 = 1320$."
      }
     ],
     "ans": "The axis starts at $400$, so the second bar looks $3$ times as tall"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the real percent increase to $3$ significant figures.",
     "sol": [
      {
       "p": "Compare the change with the value for 2024."
      },
      {
       "w": "$\\dfrac{520 - 440}{440} \\times 100$",
       "r": "Divide the change by the old value.",
       "m": "M1",
       "rules": [
        [
         "Percent increase",
         "$\\dfrac{\\text{new} - \\text{old}}{\\text{old}} \\times 100$",
         "old $440$, new $520$"
        ]
       ],
       "y": "A change means more or less depending on the size it started from."
      },
      {
       "w": "$= 18.2\\%$ $(18.1818\\ldots)$",
       "r": "Round.",
       "m": "A1"
      },
      {
       "k": "$10\\%$ of $440$ is $44$, so $80$ is a little less than $20\\%$."
      }
     ],
     "ans": "$18.2\\%$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "In 2025, $45\\%$ of the fruit was durian. Find the mass of durian, and its angle in a pie chart.",
     "sol": [
      {
       "p": "Use the same share twice: once of the mass and once of the circle."
      },
      {
       "w": "$0.45 \\times 520 = 234$ tons",
       "r": "Take $45\\%$ of the total for 2025.",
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
       "w": "$0.45 \\times 360^\\circ = 162^\\circ$",
       "r": "Take $45\\%$ of the circle.",
       "m": "A1",
       "rules": [
        [
         "Pie chart angle",
         "$\\text{angle} = \\text{relative frequency} \\times 360^\\circ$",
         "relative frequency $0.45$"
        ]
       ],
       "y": "The full circle stands for $100\\%$, so each group gets the same share of the angle."
      },
      {
       "k": "Half would be $260$ tons and $180^\\circ$, and both answers are a bit below these."
      }
     ],
     "ans": "$234$ tons, $162^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s2-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Steps on the stairs",
   "stem": "The dotplots show the number of floors that $12$ office workers climbed in a day, before and after a poster was put next to the elevator.\n\n[[dotplot 0 14 2 | 0x2 1x4 2x3 3 4 6 | Before | 1 2x2 3 4x3 5x2 6 8 13 | After | xl Floors climbed]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Compare the centers.",
     "sol": [
      {
       "p": "With $12$ dots, the median is halfway between the 6th and 7th."
      },
      {
       "w": "Before: $1.5$ floors, after: $4$ floors",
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
       "w": "The typical number of floors was greater after the poster",
       "r": "Compare in context.",
       "m": "A1"
      },
      {
       "k": "Before, only $2$ workers climbed $4$ or more floors. After, $8$ workers did."
      }
     ],
     "ans": "Greater after the poster: median $4$ compared with $1.5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Compare the shapes, and name an unusual value.",
     "sol": [
      {
       "p": "Look at the tails and for dots that stand alone."
      },
      {
       "w": "Both distributions are skewed right",
       "r": "The long tails go to high numbers.",
       "m": "A1"
      },
      {
       "w": "The worker with $13$ floors after the poster is a possible outlier",
       "r": "The dot is far from the others.",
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
       "k": "The next value below $13$ is $8$, a gap of $5$ floors."
      }
     ],
     "ans": "Both are skewed right; $13$ floors (after) is a possible outlier"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Is it certain that the poster caused the change? Give one other possible reason.",
     "sol": [
      {
       "p": "Think of what else may have changed between the two days."
      },
      {
       "w": "No, for example the elevator may have been slow or crowded on the second day",
       "r": "Give another reason.",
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
       "k": "A second office without a poster, on the same days, would help to answer the question."
      }
     ],
     "ans": "No; for example, the elevator may have been out of order for a time"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s2-a-s-f3",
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
    3
   ],
   "calc": true
  },
  {
   "id": "s2-a-s-f4",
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
    4
   ],
   "calc": true
  },
  {
   "id": "s2-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Milk from two cows",
   "stem": "A farmer measures the milk from two cows on $5$ days, in liters.\n\n| Cow 1 ¦ $18$ ¦ $20$ ¦ $21$ ¦ $22$ ¦ $24$\n| Cow 2 ¦ $14$ ¦ $17$ ¦ $21$ ¦ $25$ ¦ $28$\n\nGive rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the mean for each cow.",
     "sol": [
      {
       "p": "Add the five values of each row and divide by $5$."
      },
      {
       "w": "Cow 1: $\\dfrac{105}{5} = 21$",
       "r": "Use the first row.",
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
       "w": "Cow 2: $\\dfrac{105}{5} = 21$",
       "r": "Use the second row.",
       "m": "A1"
      },
      {
       "k": "Both rows are balanced around their middle value, $21$."
      }
     ],
     "ans": "$21$ liters for both"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the sample standard deviations with your calculator.",
     "sol": [
      {
       "p": "Read $s_x$, the value for a sample, for each list."
      },
      {
       "w": "Cow 1: $s_x = 2.24$ $(2.23606\\ldots)$",
       "r": "Use CALC, 1VAR for the first list.",
       "m": "A1",
       "rules": [
        [
         "Statistics from the calculator",
         "Statistics menu: list, CALC, 1VAR gives $\\bar{x}$, $s_x$, Q1, Med, Q3",
         ""
        ]
       ],
       "y": "It uses every value in the list, so there is no long working to go wrong."
      },
      {
       "w": "Cow 2: $s_x = 5.70$ $(5.70087\\ldots)$",
       "r": "Repeat for the second list.",
       "m": "A1"
      },
      {
       "k": "By hand for Cow 1: $\\sqrt{\\dfrac{9 + 1 + 0 + 1 + 9}{4}} = \\sqrt5$."
      }
     ],
     "ans": "$2.24$ and $5.70$ liters"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Compare the two cows in context.",
     "sol": [
      {
       "p": "Use the center and the variability, with comparing words."
      },
      {
       "w": "Both cows give the same amount on average",
       "r": "Compare the means.",
       "m": "A1"
      },
      {
       "w": "The amount from Cow 2 varies more from day to day",
       "r": "Compare the standard deviations.",
       "m": "A1",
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
       "k": "The range is $6$ liters for Cow 1 and $14$ liters for Cow 2."
      }
     ],
     "ans": "Same mean, but the amount from Cow 2 varies more"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s2-a-s-f6",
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
    6
   ],
   "calc": true
  },
  {
   "id": "s2-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A week of phone calls",
   "stem": "A shop writes down the number of calls on $13$ days.\n\n[[dotplot 0 30 5 | 4 5x2 6 7x3 8x2 10 12 15 27 | xl Calls in a day]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe the shape and name any unusual value.",
     "sol": [
      {
       "p": "Find the group with most dots, then look along the tail."
      },
      {
       "w": "Skewed right",
       "r": "Most days have $4$ to $8$ calls.",
       "m": "A1"
      },
      {
       "w": "The day with $27$ calls is a possible outlier",
       "r": "It is far from the rest.",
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
       "k": "There is a gap of $12$ calls between this day and the next one."
      }
     ],
     "ans": "Skewed right, possible outlier at $27$ calls"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the mean, to $3$ significant figures, and the median.",
     "sol": [
      {
       "p": "Read all $13$ values from the plot. The median is the 7th."
      },
      {
       "w": "Total: $4 + 10 + 6 + 21 + 16 + 10 + 12 + 15 + 27 = 121$",
       "r": "Add the columns.",
       "m": "M1"
      },
      {
       "w": "$\\bar{x} = \\dfrac{121}{13} = 9.31$ $(9.30769\\ldots)$",
       "r": "Divide by the number of days.",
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
       "w": "Median: $7$",
       "r": "Count to the 7th dot.",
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
       "k": "With a tail on the right, the mean should be above the median, and it is."
      }
     ],
     "ans": "Mean $9.31$, median $7$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Which measure is better for a typical day? Explain.",
     "sol": [
      {
       "p": "Think about the effect of the busiest day."
      },
      {
       "w": "The median",
       "r": "Choose the resistant measure.",
       "m": "A1"
      },
      {
       "w": "The day with $27$ calls pulls the mean above nine of the $13$ values",
       "r": "Give the reason.",
       "m": "R1",
       "rules": [
        [
         "Choosing summary measures",
         "symmetric with no outliers: mean and SD; skewed or with outliers: median and IQR",
         ""
        ]
       ],
       "y": "Extreme values distort the mean and SD, so use them only when there are none."
      },
      {
       "k": "Without that day the mean would be $\\dfrac{94}{12} = 7.83$, much closer to the median."
      }
     ],
     "ans": "The median, because $27$ pulls the mean up"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "The day with $27$ calls was the day of a big sale. How should the shop use this when planning a normal week, and a week with a sale?",
     "sol": [
      {
       "p": "Decide for each week which days are like it."
      },
      {
       "w": "Normal week: plan with the median, about $7$ calls a day",
       "r": "The sale day is not typical.",
       "m": "A1"
      },
      {
       "w": "Sale: expect many more calls, near $27$",
       "r": "The outlier gives useful information.",
       "m": "R1",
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
       "k": "One sale day is little evidence, so the shop should collect data at the next sale as well."
      }
     ],
     "ans": "Normal week: about $7$ calls a day; a sale day: many more, near $27$"
    }
   ],
   "marks": 9,
   "pages": [
    2,
    4
   ],
   "calc": true
  },
  {
   "id": "s2-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Two kinds of rice",
   "stem": "A shop measures the cooking time of $30$ bags of each of two kinds of rice.\n\n[[bars hist 2 7 12 7 2 0 | 10 12 14 16 18 20 22 | xl Cooking time (min), Kind 1 | yl Bags | vals]]\n\n[[bars hist 6 5 4 4 5 6 | 10 12 14 16 18 20 22 | xl Cooking time (min), Kind 2 | yl Bags | vals]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe the shape of each distribution.",
     "sol": [
      {
       "p": "Look for peaks and tails in each graph."
      },
      {
       "w": "Kind 1: symmetric with one peak from $14$ to $16$ minutes",
       "r": "Describe the first graph.",
       "m": "A1"
      },
      {
       "w": "Kind 2: almost uniform, a little higher at both ends",
       "r": "Describe the second graph.",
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
       "k": "The heights $2, 7, 12, 7, 2$ read the same in both directions."
      }
     ],
     "ans": "Kind 1: symmetric with one peak; Kind 2: roughly uniform"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For which kind is the standard deviation greater? Explain without a calculation.",
     "sol": [
      {
       "p": "The standard deviation is a typical distance from the mean. Compare how close the bars are to the center."
      },
      {
       "w": "Kind 2",
       "r": "Choose the kind with more values far from its center.",
       "m": "A1"
      },
      {
       "w": "Its times are spread over all the intervals, while most times for Kind 1 are near $15$ minutes",
       "r": "Give the reason.",
       "m": "R1",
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
       "k": "In Kind 1, $26$ of $30$ bags are from $12$ to $18$ minutes. In Kind 2 only $13$ are."
      }
     ],
     "ans": "Kind 2"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "What percent of the bags of each kind cook in less than $14$ minutes? Give the answers to $1$ decimal place.",
     "sol": [
      {
       "p": "\"Less than $14$\" means the first two bars."
      },
      {
       "w": "Kind 1: $\\dfrac{9}{30} = 30.0\\%$",
       "r": "Add $2$ and $7$.",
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
       "w": "Kind 2: $\\dfrac{11}{30} = 36.7\\%$ $(36.6666\\ldots)$",
       "r": "Add $6$ and $5$.",
       "m": "A1"
      },
      {
       "k": "Two bags more is $\\dfrac{2}{30} = 6.7\\%$ more."
      }
     ],
     "ans": "$30.0\\%$ and $36.7\\%$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "The times for Kind 1 have mean $15$ and standard deviation $1.9$ minutes. All times are changed to seconds. Find the new mean and standard deviation.",
     "sol": [
      {
       "p": "Every value is multiplied by $60$. This stretches the center and the spread."
      },
      {
       "w": "Mean: $15 \\times 60 = 900$",
       "r": "Multiply the center.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a constant",
         "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
         ""
        ]
       ],
       "y": "Every value and every gap between values is stretched by the same factor."
      },
      {
       "w": "Standard deviation: $1.9 \\times 60 = 114$",
       "r": "Multiply the spread.",
       "m": "A1"
      },
      {
       "k": "$900 - 114 = 786$ seconds is $13.1$ minutes, and $15 - 1.9$ is $13.1$ as well."
      }
     ],
     "ans": "$900$ seconds and $114$ seconds"
    }
   ],
   "marks": 8,
   "pages": [
    3,
    5
   ],
   "calc": true
  },
  {
   "id": "s2-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Prices in a café",
   "stem": "The prices of the ten drinks in a café, in baht, are\n\n$45, \\; 60, \\; 65, \\; 70, \\; 75, \\; 80, \\; 85, \\; 95, \\; 100, \\; 150$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the mean and the sample standard deviation with your calculator. Give rounded answers to $3$ significant figures.",
     "sol": [
      {
       "p": "Enter the prices in one list and read $\\bar{x}$ and $s_x$."
      },
      {
       "w": "CALC, 1VAR",
       "r": "Run the one-variable statistics.",
       "m": "M1",
       "rules": [
        [
         "Statistics from the calculator",
         "Statistics menu: list, CALC, 1VAR gives $\\bar{x}$, $s_x$, Q1, Med, Q3",
         ""
        ]
       ],
       "y": "It uses every value in the list, so there is no long working to go wrong."
      },
      {
       "w": "$\\bar{x} = 82.5$",
       "r": "Read the mean.",
       "m": "A1"
      },
      {
       "w": "$s_x = 28.8$ $(28.7952\\ldots)$",
       "r": "Read the value for a sample.",
       "m": "A1"
      },
      {
       "k": "The total of the prices is $825$ baht, and $825 \\div 10$ is $82.5$."
      }
     ],
     "ans": "$\\bar{x} = 82.5$ baht, $s_x = 28.8$ baht"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the median and the IQR.",
     "sol": [
      {
       "p": "Split the ten prices into two halves of five."
      },
      {
       "w": "Median: $\\dfrac{75 + 80}{2} = 77.5$",
       "r": "Use the 5th and 6th prices.",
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
       "w": "$\\text{IQR} = 95 - 65 = 30$",
       "r": "Subtract the middle prices of the two halves.",
       "m": "A1",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "$Q_1 = 65$, $Q_3 = 95$"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "k": "Five prices are below $77.5$ baht and five above."
      }
     ],
     "ans": "Median $77.5$ baht, $\\text{IQR} = 30$ baht"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Is the drink for $150$ baht an outlier?",
     "sol": [
      {
       "p": "Compare $150$ with the upper limit of the rule."
      },
      {
       "w": "$95 + 1.5(30) = 140$",
       "r": "Find the limit.",
       "m": "M1",
       "rules": [
        [
         "1.5 times IQR rule",
         "outlier if below $Q_1 - 1.5\\,\\text{IQR}$ or above $Q_3 + 1.5\\,\\text{IQR}$",
         "$Q_3 = 95$, $\\text{IQR} = 30$"
        ]
       ],
       "y": "It measures how far a value is from the middle half, in units of that half's width."
      },
      {
       "w": "Yes, $150 > 140$",
       "r": "Compare.",
       "m": "A1"
      },
      {
       "k": "The cheapest drink is no outlier, because the lower limit is $20$ baht."
      }
     ],
     "ans": "Yes, since $150 > 140$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "The café lowers the price of this drink to $110$ baht. Say how each of the mean, the median, the standard deviation and the IQR changes.",
     "sol": [
      {
       "p": "$110$ is still the highest price, so the order does not change. Then look at the total and the distances."
      },
      {
       "w": "The median and the IQR stay the same",
       "r": "The middle prices have not moved.",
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
       "w": "The mean falls by $\\dfrac{40}{10} = 4$ to $78.5$ baht",
       "r": "The total falls by $40$.",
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
       "w": "The standard deviation gets smaller",
       "r": "The highest price is closer to the center.",
       "m": "A1"
      },
      {
       "k": "With the calculator, $s_x$ falls from $28.8$ to $19.7$."
      }
     ],
     "ans": "Median and IQR unchanged; mean falls to $78.5$; standard deviation falls"
    }
   ],
   "marks": 10,
   "pages": [
    4,
    5,
    6
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "s2-b-s-m1",
   "type": "mcq",
   "kind": "First step",
   "stem": "A newspaper graph shows two bars. One looks $5$ times as tall as the other. What should you check first?",
   "opts": [
    {
     "t": "If the vertical axis starts at $0$",
     "fb": "Only then do the heights show the real amounts.",
     "ok": true
    },
    {
     "t": "If the total is $100\\%$",
     "fb": "A bar graph of amounts does not need this.",
     "ok": false,
     "y": "Used a check for a pie chart."
    },
    {
     "t": "If the bars are in order of size",
     "fb": "The order does not change the amounts.",
     "ok": false,
     "y": "Looked at the position of the bars."
    },
    {
     "t": "If the bars have different colors",
     "fb": "Color does not change the amounts.",
     "ok": false,
     "y": "Looked at the design, not at the scale."
    }
   ],
   "sol": [
    {
     "p": "The eye compares heights. Ask what must be true for the heights to be fair."
    },
    {
     "w": "Read the lowest number on the axis",
     "r": "Then compare the numbers and not the picture.",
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
     "k": "With an axis from $90$, the values $92$ and $100$ give bars of $2$ and $10$, a picture of \"$5$ times\" for a small difference."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s2-b-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "The dotplots show the number of parcels delivered in an hour by two drivers.\n\n[[dotplot 0 14 2 | 5x2 6x4 7x4 8x2 | Driver A | 1 3 5 6x2 7x2 8 9 10 12 13 | Driver B | xl Parcels in an hour]]\n\nWhich statement about variability is right?",
   "opts": [
    {
     "t": "They vary equally, because both centers are near $7$.",
     "fb": "The center does not tell you the spread.",
     "ok": false,
     "y": "Mixed up center and variability."
    },
    {
     "t": "Driver A's numbers vary more, because the columns are taller.",
     "fb": "Tall columns mean that many values are equal.",
     "ok": false,
     "y": "Judged variability by the height of the columns."
    },
    {
     "t": "They vary equally, because both have $12$ dots.",
     "fb": "The number of dots is not a measure of spread.",
     "ok": false,
     "y": "Used the number of values."
    },
    {
     "t": "Driver B's numbers vary more.",
     "fb": "They go from $1$ to $13$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Variability is about how far the dots stretch along the number line, not up."
    },
    {
     "w": "Driver A: from $5$ to $8$. Driver B: from $1$ to $13$",
     "r": "Compare the ranges, $3$ and $12$.",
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
     "k": "All of Driver A's dots fit into a small part in the middle of Driver B's dots."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s2-b-s-m3",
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
    },
    {
     "t": "The highest number of points was $110$.",
     "fb": "It was from $100$ to under $110$.",
     "ok": false,
     "y": "Read the end of the scale as a value."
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
    3
   ],
   "calc": true
  },
  {
   "id": "s2-b-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A distribution is symmetric with no outliers. What do you know about its mean and median?",
   "opts": [
    {
     "t": "The median is clearly greater.",
     "fb": "This is typical for a left skew.",
     "ok": false,
     "y": "Used the rule for a tail on the left."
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
     "t": "They are both $0$.",
     "fb": "The center can be any number.",
     "ok": false,
     "y": "Mixed it up with the sum of the distances from the mean."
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
    4
   ],
   "calc": true
  },
  {
   "id": "s2-b-s-m5",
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
    5
   ],
   "calc": true
  },
  {
   "id": "s2-b-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which boxplot shows the data $4, \\; 7, \\; 8, \\; 10, \\; 11, \\; 13, \\; 14, \\; 16, \\; 29$ correctly?\n\n[[boxplot 0 32 4 | 4 7.5 11 15 16 | P | out 29 | 4 7.5 11 15 29 | Q | 4 7.5 11 15 26.25 | R | out 29 | 4 8 11 14 16 | S | out 29]]",
   "opts": [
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
    },
    {
     "t": "Q",
     "fb": "$29$ is above the limit of $26.25$.",
     "ok": false,
     "y": "Did not test for outliers."
    },
    {
     "t": "S",
     "fb": "The quartiles are $7.5$ and $15$.",
     "ok": false,
     "y": "Counted the median in both halves."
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
   "id": "s2-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "How people pay",
   "stem": "A shop looks at the way $320$ customers paid.\n\n| ¦ Cash ¦ Card ¦ Phone\n| Customers ¦ $48$ ¦ $112$ ¦ $160$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the relative frequencies as percents, and draw a pie chart.",
     "sol": [
      {
       "p": "Divide each number by the total of $320$. Half of the customers should fill half of the circle."
      },
      {
       "w": "$\\dfrac{48}{320} = 15\\%$, $\\dfrac{112}{320} = 35\\%$",
       "r": "Divide by the total.",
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
       "w": "$\\dfrac{160}{320} = 50\\%$",
       "r": "Do the last one.",
       "m": "A1"
      },
      {
       "w": "[[pie Cash 15 | Card 35 | Phone 50]]",
       "r": "Use angles of $54^\\circ$, $126^\\circ$ and $180^\\circ$.",
       "m": "A1",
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
       "k": "The angles fill the circle: $54 + 126 + 180 = 360$."
      }
     ],
     "ans": "Cash $15\\%$, card $35\\%$, phone $50\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A year ago, $30\\%$ of $200$ customers paid in cash. Has the number of cash customers changed by much? Has the percent?",
     "sol": [
      {
       "p": "Find last year's number, then compare both the counts and the percents."
      },
      {
       "w": "$0.30 \\times 200 = 60$, so the number fell from $60$ to $48$",
       "r": "Compare the counts.",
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
       "w": "The percent fell by half, from $30\\%$ to $15\\%$",
       "r": "Compare the percents.",
       "m": "A1"
      },
      {
       "k": "The shop has $120$ more customers now, so a similar count is a much smaller share."
      }
     ],
     "ans": "The number fell a little, from $60$ to $48$, but the percent halved"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Why would a histogram be wrong for these data?",
     "sol": [
      {
       "p": "Ask what kind of variable \"way of paying\" is."
      },
      {
       "w": "The variable is categorical, and a histogram needs a number scale",
       "r": "Name the type.",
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
       "k": "\"Card\" is not between \"cash\" and \"phone\" in any sense, so touching bars would make no sense."
      }
     ],
     "ans": "The way of paying is a category, not a number"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s2-b-s-f2",
   "type": "frq",
   "level": "Advanced",
   "title": "Matching data and shape",
   "stem": "Three dotplots show data for $12$ people each.\n\n[[dotplot 0 10 1 | 1 2x2 3x2 4x2 5x2 6x2 7 | P | 0x5 1x3 2x2 4 7 | Q | 3 5 7x2 8x3 9x5 | R]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Match each plot with a variable, and explain each choice.\n\n- Number of times a person went to a cinema this month\n- Score out of $9$ on a very easy quiz\n- Number of cups of tea a family drinks in a day",
     "sol": [
      {
       "p": "Think about which values are most common for each variable, and which limits it has."
      },
      {
       "w": "Cinema: Q, because most people go $0$ or $1$ times and a few go often",
       "r": "A tail on the right.",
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
       "w": "Easy quiz: R, because most scores are near the top, $9$",
       "r": "A tail on the left.",
       "m": "A1"
      },
      {
       "w": "Tea: P, because the values are spread evenly around a middle amount",
       "r": "No long tail.",
       "m": "A1"
      },
      {
       "k": "No score in R is above $9$, which fits the limit of the quiz."
      }
     ],
     "ans": "Cinema Q, quiz R, tea P"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Order the three plots by their medians.",
     "sol": [
      {
       "p": "Each plot has $12$ dots. Find the middle of the 6th and 7th."
      },
      {
       "w": "Q: $1$, P: $4$, R: $8$",
       "r": "Count in from the left in each plot.",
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
       "w": "Q, P, R",
       "r": "Write them from the smallest to the largest.",
       "m": "A1"
      },
      {
       "k": "The order agrees with the position of the tallest columns, $0$, about $4$, and $9$."
      }
     ],
     "ans": "Q ($1$), P ($4$), R ($8$)"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Without a calculation, say for Q and R if the mean is greater or less than the median.",
     "sol": [
      {
       "p": "The tail pulls the mean."
      },
      {
       "w": "Q: the mean is greater, because the tail is on the right",
       "r": "Follow the tail of Q.",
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
       "w": "R: the mean is less, because the tail is on the left",
       "r": "Follow the tail of R.",
       "m": "A1"
      },
      {
       "k": "The means are about $1.5$ for Q and $7.58$ for R."
      }
     ],
     "ans": "Q: greater; R: less"
    }
   ],
   "marks": 7,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s2-b-s-f3",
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
    3
   ],
   "calc": true
  },
  {
   "id": "s2-b-s-f4",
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
    4
   ],
   "calc": true
  },
  {
   "id": "s2-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Goals of two teams",
   "stem": "Two teams played $5$ games each.\n\n| Team R ¦ $1$ ¦ $3$ ¦ $3$ ¦ $3$ ¦ $5$\n| Team S ¦ $0$ ¦ $1$ ¦ $3$ ¦ $5$ ¦ $6$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the sample standard deviation for Team R by hand, to $3$ significant figures.",
     "sol": [
      {
       "p": "Find the mean, square the distances from it, divide by $4$ and take the root."
      },
      {
       "w": "$\\bar{x} = \\dfrac{15}{5} = 3$",
       "r": "Find the mean.",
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
       "w": "$s_x = \\sqrt{\\dfrac{(-2)^2 + 0 + 0 + 0 + 2^2}{5 - 1}}$",
       "r": "Use the distances from $3$.",
       "m": "M1",
       "rules": [
        [
         "Sample standard deviation",
         "$s_x = \\sqrt{\\dfrac{\\sum(x - \\bar{x})^2}{n - 1}}$",
         "$n = 5$, $\\bar{x} = 3$"
        ]
       ],
       "y": "It is a typical distance from the mean: square the distances, average them, and take the root to return to the units."
      },
      {
       "w": "$= \\sqrt{2} = 1.41$ $(1.41421\\ldots)$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "The calculator shows $1.4142$ for $s_x$. The other value, $\\sigma_x = 1.2649$, divides by $5$."
      }
     ],
     "ans": "$1.41$ goals"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Team S has a sample standard deviation of $2.55$ goals. Compare the teams in context.",
     "sol": [
      {
       "p": "Compare center and variability in words about goals."
      },
      {
       "w": "Both teams score $3$ goals on average",
       "r": "Compare the means.",
       "m": "A1"
      },
      {
       "w": "The number of goals of Team S varies more from game to game",
       "r": "Compare the standard deviations.",
       "m": "A1",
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
       "k": "Three of the five results of Team R are exactly $3$, but only one of Team S."
      }
     ],
     "ans": "Same mean, $3$; Team S varies more"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "In a sixth game, Team R scores $3$ goals. Does its standard deviation increase, decrease or stay the same? Explain.",
     "sol": [
      {
       "p": "The new value equals the mean, so it adds no distance, but there is one more value."
      },
      {
       "w": "The sum of the squared distances stays $8$",
       "r": "The new distance is $0$.",
       "m": "M1",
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
       "w": "It decreases, because $8$ is now divided by $5$ in place of $4$",
       "r": "Compare the two fractions.",
       "m": "R1"
      },
      {
       "k": "$\\sqrt{1.6} = 1.26$, which is less than $1.41$."
      }
     ],
     "ans": "It decreases"
    }
   ],
   "marks": 7,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s2-b-s-f6",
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
   "id": "s2-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A report on noise",
   "stem": "A city measures the noise on $80$ streets and gives each street a label.\n\n| Label ¦ Quiet ¦ Normal ¦ Loud\n| Streets ¦ $20$ ¦ $36$ ¦ $24$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the relative frequency of each label as a percent.",
     "sol": [
      {
       "p": "All three numbers are parts of the $80$ streets."
      },
      {
       "w": "$\\dfrac{20}{80} = 25\\%$ and $\\dfrac{36}{80} = 45\\%$",
       "r": "Divide by the total.",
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
       "w": "$\\dfrac{24}{80} = 30\\%$",
       "r": "Find the last one.",
       "m": "A1"
      },
      {
       "k": "$25\\% + 45\\% + 30\\% = 100\\%$."
      }
     ],
     "ans": "$25\\%$, $45\\%$, $30\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The report shows a picture graph with a loudspeaker for each label. The loudspeaker for \"Normal\" is $1.8$ times as wide and $1.8$ times as tall as the one for \"Quiet\". Why is this misleading?",
     "sol": [
      {
       "p": "Compare the areas of the pictures with the numbers of streets."
      },
      {
       "w": "The number is $\\dfrac{36}{20} = 1.8$ times as large",
       "r": "Compare the streets.",
       "m": "M1",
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
       "w": "The area is $1.8^2 = 3.24$ times as large, so the difference looks too big",
       "r": "Compare the pictures.",
       "m": "R1"
      },
      {
       "k": "A bar graph with bars of equal width avoids this, because only the height changes."
      }
     ],
     "ans": "The area grows $3.24$ times, but the number only $1.8$ times"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The histogram shows the noise in decibels. The label \"Loud\" begins at $70$ dB. Does the histogram agree with the table?\n\n[[bars hist 8 28 20 15 9 | 40 50 60 70 80 90 | xl Noise (dB) | yl Streets | vals]]",
     "sol": [
      {
       "p": "Add the bars from $70$ dB on."
      },
      {
       "w": "$15 + 9 = 24$",
       "r": "Add the last two bars.",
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
       "w": "Yes, the table also has $24$ loud streets",
       "r": "Compare.",
       "m": "A1"
      },
      {
       "k": "The other bars add to $8 + 28 + 20 = 56$, the number of quiet and normal streets."
      }
     ],
     "ans": "Yes, both show $24$ loud streets"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Which gives more information about the noise, the table or the histogram? Explain.",
     "sol": [
      {
       "p": "Think about what is lost when a number becomes a label."
      },
      {
       "w": "The histogram, because it uses the measured values",
       "r": "Name the display.",
       "m": "A1"
      },
      {
       "w": "The table hides how the values are spread inside each label",
       "r": "Say what is lost.",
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
       "k": "From the histogram you can make the table, but not the other way around."
      }
     ],
     "ans": "The histogram, because the labels hide the spread of the values"
    }
   ],
   "marks": 8,
   "pages": [
    1,
    3
   ],
   "calc": true
  },
  {
   "id": "s2-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Learning new words",
   "stem": "Eight students learn new words with an app. The table shows how many of $20$ words they remember after a day.\n\n$9, \\; 11, \\; 12, \\; 12, \\; 13, \\; 14, \\; 15, \\; 18$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Draw a dotplot and describe the shape.",
     "sol": [
      {
       "p": "Put one dot for each student over a number line from $0$ to $20$."
      },
      {
       "w": "[[dotplot 0 20 2 | 9 11 12x2 13 14 15 18 | xl Words remembered]]",
       "r": "Draw the dots.",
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
       "w": "Roughly symmetric, with no clear outliers",
       "r": "Describe the shape.",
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
       "k": "The ends are $4$ below and $5$ above $13$, almost the same distance."
      }
     ],
     "ans": "Roughly symmetric, no clear outliers"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the mean and the median.",
     "sol": [
      {
       "p": "With eight values the median lies between the 4th and 5th."
      },
      {
       "w": "$\\bar{x} = \\dfrac{104}{8} = 13$",
       "r": "Divide the total by $8$.",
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
       "w": "$\\dfrac{12 + 13}{2} = 12.5$",
       "r": "Take the middle of the 4th and 5th.",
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
       "k": "They are close together, as they should be for a symmetric shape."
      }
     ],
     "ans": "Mean $13$, median $12.5$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the sample standard deviation to $2$ decimal places and interpret it.",
     "sol": [
      {
       "p": "Use the calculator, then say what a typical distance means here."
      },
      {
       "w": "$s_x = 2.73$ $(2.72554\\ldots)$",
       "r": "Use CALC, 1VAR and read $s_x$.",
       "m": "A1",
       "rules": [
        [
         "Statistics from the calculator",
         "Statistics menu: list, CALC, 1VAR gives $\\bar{x}$, $s_x$, Q1, Med, Q3",
         ""
        ]
       ],
       "y": "It uses every value in the list, so there is no long working to go wrong."
      },
      {
       "w": "The number of words typically varies by about $2.73$ from the mean of $13$",
       "r": "Put it into context.",
       "m": "A1",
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
       "k": "By hand, the squared distances add to $52$, and $\\sqrt{\\dfrac{52}{7}}$ gives the same value."
      }
     ],
     "ans": "$2.73$ words, a typical distance from the mean"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "The results are changed to percents of the $20$ words. Find the new mean, median and standard deviation, and say if the shape changes.",
     "sol": [
      {
       "p": "To change a number out of $20$ into a percent, multiply by $5$."
      },
      {
       "w": "Mean $13 \\times 5 = 65$ and median $12.5 \\times 5 = 62.5$",
       "r": "Multiply the measures of center.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a constant",
         "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
         ""
        ]
       ],
       "y": "Every value and every gap between values is stretched by the same factor."
      },
      {
       "w": "Standard deviation $2.72554\\ldots \\times 5 = 13.63$ $(13.6277\\ldots)$",
       "r": "Multiply the spread, with the unrounded value.",
       "m": "A1"
      },
      {
       "w": "The shape does not change",
       "r": "All dots move in step with the scale.",
       "m": "A1"
      },
      {
       "k": "$\\dfrac{13}{20} = 65\\%$ gives the mean directly."
      }
     ],
     "ans": "Mean $65\\%$, median $62.5\\%$, standard deviation $13.63\\%$; same shape"
    }
   ],
   "marks": 9,
   "pages": [
    2,
    4,
    5
   ],
   "calc": true
  },
  {
   "id": "s2-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Salaries in two offices",
   "stem": "The histogram shows the monthly salaries of $20$ people in Office 1, in thousand baht.\n\n[[bars hist 2 7 5 3 1 1 0 1 | 20 30 40 50 60 70 80 90 100 | xl Salary (thousand baht) | yl People | vals]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe the shape. Which is greater, the mean or the median?",
     "sol": [
      {
       "p": "Find the long tail, then use what a tail does to the mean."
      },
      {
       "w": "Skewed right, with a possible outlier from $90$ to under $100$",
       "r": "Read the graph.",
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
       "w": "The mean, because the high salaries pull it up",
       "r": "Follow the tail.",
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
       "k": "With the middle of each interval as a guess, the mean is $46$, and the median is between $40$ and $50$ but near its low end."
      }
     ],
     "ans": "Skewed right; the mean is greater"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What percent of the people earn less than $40$ thousand baht?",
     "sol": [
      {
       "p": "$40$ is an edge of the histogram, so the first two bars give an exact answer."
      },
      {
       "w": "$\\dfrac{2 + 7}{20}$",
       "r": "Add the two bars and divide by $20$.",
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
       "w": "$= 45\\%$",
       "r": "Change to a percent.",
       "m": "A1"
      },
      {
       "k": "The next bar brings it to $70\\%$, so the median is in that bar."
      }
     ],
     "ans": "$45\\%$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The exact values for Office 1 are $Q_1 = 33$, median $41$ and $Q_3 = 53$. The highest salary is $96$ and the next is $74$. Which of these two are outliers?",
     "sol": [
      {
       "p": "Find the upper limit and compare both salaries with it."
      },
      {
       "w": "$53 + 1.5(53 - 33)$",
       "r": "Set up the limit.",
       "m": "M1",
       "rules": [
        [
         "1.5 times IQR rule",
         "outlier if below $Q_1 - 1.5\\,\\text{IQR}$ or above $Q_3 + 1.5\\,\\text{IQR}$",
         "$Q_1 = 33$, $Q_3 = 53$"
        ]
       ],
       "y": "It measures how far a value is from the middle half, in units of that half's width."
      },
      {
       "w": "$= 83$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "w": "$96$ is an outlier, and $74$ is not",
       "r": "Compare.",
       "m": "A1"
      },
      {
       "k": "$96$ is $43$ above the box, and the rule allows $30$."
      }
     ],
     "ans": "Only $96$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "The boxplots show both offices. Compare the salaries.\n\n[[boxplot 20 100 10 | 24 33 41 53 74 | Office 1 | out 96 | 38 44 49 53 60 | Office 2 | xl Salary (thousand baht)]]",
     "sol": [
      {
       "p": "Compare center, variability and unusual values, each with a comparing word."
      },
      {
       "w": "The typical salary is greater in Office 2: median $49$ compared with $41$ thousand baht",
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
       "w": "Salaries vary more in Office 1: IQR $20$ compared with $9$ thousand baht",
       "r": "Compare the variability.",
       "m": "A1"
      },
      {
       "w": "Office 1 has an outlier at $96$ thousand baht, and Office 2 has none",
       "r": "Compare unusual values.",
       "m": "A1"
      },
      {
       "k": "The highest single salary is in Office 1, although its center is lower."
      }
     ],
     "ans": "Office 2 has a greater median and less variability; only Office 1 has an outlier"
    }
   ],
   "marks": 10,
   "pages": [
    3,
    4,
    6
   ],
   "calc": true
  }
 ]
};
