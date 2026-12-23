window.UNITS=window.UNITS||{};
window.UNITS.e9={
 "id": "e9",
 "no": 9,
 "title": "Data Analysis and Displays",
 "pages": [
  {
   "n": 1,
   "title": "Scatter plots",
   "skills": "Scatter plots",
   "topic": "Data and relationships",
   "uses": [],
   "goal": "Plot two quantities and describe the relationship, including outliers, gaps and clusters.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e9-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "In a positive linear relationship,",
     "opts": [
      {
       "t": "as $x$ increases, $y$ tends to decrease",
       "fb": "That is a negative relationship.",
       "ok": false
      },
      {
       "t": "all values of $y$ are positive",
       "fb": "The word describes the direction, not the sign.",
       "ok": false
      },
      {
       "t": "as $x$ increases, $y$ tends to increase",
       "fb": "The points rise from left to right.",
       "ok": true
      },
      {
       "t": "the points form a circle",
       "fb": "That shows no linear relationship.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 10 0 10 | dots 1,1.5 2,3 3,2.6 4,4.2 5,5.6 6,5.4 7,7 8,7.4 9,9 | noxt | noyt]]",
       "c": "A positive linear relationship: the points rise from left to right."
      },
      {
       "w": "Points rise from left to right",
       "r": "Read the direction of the cloud."
      }
     ],
     "marks": 1
    },
    {
     "id": "e9-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A point lies far away from all the others. It is called\n\n[[plot 0 10 0 10 | dots 1,2 2,2.6 3,4 4,4.4 5,5.5 6,6.4 7,7.1 8,8.3 7.5,1.6 | noxt | noyt]]",
     "opts": [
      {
       "t": "an outlier",
       "fb": "It does not fit the pattern of the rest.",
       "ok": true
      },
      {
       "t": "an intercept",
       "fb": "That is where a line meets an axis.",
       "ok": false
      },
      {
       "t": "a cluster",
       "fb": "A cluster is a group of points close together.",
       "ok": false
      },
      {
       "t": "a gap",
       "fb": "A gap is a space with no points.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Far from the pattern means outlier",
       "r": "Recall the vocabulary."
      }
     ],
     "marks": 1
    },
    {
     "id": "e9-p1-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Ice cream sales and sunburns both rise on hot days. A student says ice cream causes sunburn. What is wrong?",
     "opts": [
      {
       "t": "Sunburn causes the sales",
       "fb": "Neither causes the other.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "A third factor explains both.",
       "ok": false
      },
      {
       "t": "A relationship does not show that one causes the other",
       "fb": "Hot weather affects both.",
       "ok": true
      },
      {
       "t": "The relationship must be negative",
       "fb": "Both rise together.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Correlation is not causation",
       "r": "Look for a third factor."
      }
     ],
     "marks": 1
    },
    {
     "id": "e9-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read a scatter plot",
     "stem": "The plot shows hours studied and quiz score.\n\n[[plot 0 9 0 110 | xl hours studied | yl quiz score | dots 1,45 2,55 3,60 4,70 5,72 6,85 7,88]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "What was the score of the student who studied $4$ hours?",
       "sol": [
        {
         "w": "$70$",
         "r": "Read the point above $4$.",
         "m": "A1"
        }
       ],
       "ans": "$70$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe the relationship.",
       "sol": [
        {
         "w": "Positive, close to linear",
         "r": "The points rise steadily.",
         "m": "A1"
        },
        {
         "w": "More study goes with higher scores",
         "r": "Say what it means here.",
         "m": "A1"
        }
       ],
       "ans": "Positive linear"
      }
     ],
     "marks": 3
    },
    {
     "id": "e9-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Outliers and clusters",
     "stem": "The points are $(2,8)$, $(3,9)$, $(3,10)$, $(4,9)$, $(10,22)$, $(11,23)$, $(11,21)$ and $(5,24)$.\n\n[[plot -1 13 -3 27 | dots 2,8 3,9 3,10 4,9 10,22 11,23 11,21 5,24]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Name the outlier.",
       "sol": [
        {
         "w": "$(5, 24)$",
         "r": "Find the point away from the pattern.",
         "m": "A1"
        },
        {
         "w": "It has a small $x$ but the largest $y$",
         "r": "Say why it stands out.",
         "m": "R1"
        }
       ],
       "ans": "$(5, 24)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe any clusters or gaps.",
       "sol": [
        {
         "w": "Two clusters, near $x = 3$ and $x = 11$",
         "r": "Look for groups of points.",
         "m": "A1"
        },
        {
         "w": "A gap between $x = 5$ and $x = 10$",
         "r": "Look for an empty interval.",
         "m": "A1"
        }
       ],
       "ans": "Two clusters and a gap"
      }
     ],
     "marks": 4
    },
    {
     "id": "e9-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Predict the direction",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Say whether you expect a positive, negative or no relationship: a car's age and its resale price.",
       "sol": [
        {
         "w": "Older cars usually sell for less",
         "r": "Think about what happens as age increases.",
         "m": "M1"
        },
        {
         "w": "Negative",
         "r": "Price falls as age rises.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 10 0 10 | dots 1,9 2,8.2 3,8.4 4,6.5 5,6 6,5.2 7,3.6 8,3.4 9,1.8 | xl age of car | yl resale price | noxt | noyt]]",
         "c": "The points fall from left to right."
        }
       ],
       "ans": "Negative"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Do the same for a student's shoe size and their favorite number, and explain.",
       "sol": [
        {
         "w": "Neither quantity affects the other",
         "r": "Look for a reason for a link.",
         "m": "M1"
        },
        {
         "w": "No relationship",
         "r": "The points would be scattered.",
         "m": "R1"
        }
       ],
       "ans": "No relationship"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Lines of fit",
   "skills": "Lines of fit",
   "topic": "Data and relationships",
   "uses": [
    1,
    "e4.6"
   ],
   "goal": "Draw a line through the trend, write its equation and use it to predict.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e9-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To write the equation of a line of fit, first",
     "opts": [
      {
       "t": "average all the $x$-values only",
       "fb": "One number does not give a line.",
       "ok": false
      },
      {
       "t": "choose two points on the line and find the slope",
       "fb": "The points need not be data points.",
       "ok": true
      },
      {
       "t": "join every data point",
       "fb": "A line of fit is a single straight line.",
       "ok": false
      },
      {
       "t": "choose the first and last data points always",
       "fb": "They may not follow the trend.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Find the slope from two points on the line",
       "r": "Use the line, not every data point."
      }
     ],
     "marks": 1
    },
    {
     "id": "e9-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A line of fit is $y = 2.5x + 12$, where $x$ is weeks and $y$ is plant height in cm. What does $2.5$ mean?\n\n[[plot 0 10 0 40 | fn 2.5*x+12 | dots 1,15 2,16 3,21 4,21 5,26 6,26 7,30 8,31.5 | xl weeks | yl height (cm)]]",
     "opts": [
      {
       "t": "The plant is $2.5$ cm after $12$ weeks",
       "fb": "Put $x = 12$ to find that height.",
       "ok": false
      },
      {
       "t": "The plant grows for $2.5$ weeks",
       "fb": "$2.5$ is a rate.",
       "ok": false
      },
      {
       "t": "The plant grows about $2.5$ cm each week",
       "fb": "The slope is the rate of change.",
       "ok": true
      },
      {
       "t": "The plant starts at $2.5$ cm",
       "fb": "The start is $12$ cm.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Slope $=$ change in height per week",
       "r": "Read the units of the slope."
      }
     ],
     "marks": 1
    },
    {
     "id": "e9-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student uses a line of fit built from weeks $1$ to $6$ to predict week $200$. What is the problem?",
     "opts": [
      {
       "t": "The slope changes sign at week $7$",
       "fb": "The data says nothing about this.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "A plant cannot keep growing like that.",
       "ok": false
      },
      {
       "t": "The trend may not continue that far",
       "fb": "Predictions far outside the data are unreliable.",
       "ok": true
      },
      {
       "t": "Lines of fit cannot predict at all",
       "fb": "They can predict near the data.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 220 0 600 | fn 2.5*x+12 ; 0 6 | fd 2.5*x+12 ; 6 220 | pt 200,512 nw prediction? | xl weeks | yl height (cm)]]",
       "c": "The data cover only the short solid part at the start. The dashed part is a guess."
      },
      {
       "w": "Week $200$ is far outside the data",
       "r": "Compare with the range of the data."
      }
     ],
     "marks": 1
    },
    {
     "id": "e9-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use the line",
     "stem": "A line of fit for the height $y$ cm of a seedling after $x$ days is $y = 1.5x + 4$.\n\n[[plot 0 14 0 28 | fn 1.5*x+4 | xl days | yl height (cm)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Predict the height after $12$ days.",
       "sol": [
        {
         "f": "[[plot 0 14 0 28 | fn 1.5*x+4 | guide 12,0 12,22 | guide 0,22 12,22 | pt 12,22 nw (12, 22) | pt 0,4 se (0, 4) | xl days | yl height (cm)]]",
         "c": ""
        },
        {
         "w": "$y = 1.5(12) + 4$",
         "r": "Substitute $x = 12$.",
         "m": "M1"
        },
        {
         "w": "$22$ cm",
         "r": "Work out the value.",
         "m": "A1"
        }
       ],
       "ans": "$22$ cm"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What does the $4$ mean?",
       "sol": [
        {
         "w": "The height at the start, $4$ cm",
         "r": "The intercept is the value at $x = 0$.",
         "m": "A1"
        }
       ],
       "ans": "Starting height"
      }
     ],
     "marks": 3
    },
    {
     "id": "e9-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Write the line",
     "stem": "A line of fit passes through $(2, 34)$ and $(7, 19)$.\n\n[[plot 0 10 0 50 | fn -3*x+40 | dots 1,39 3,29.5 4,30 5,23 6,24 8,14.5 | pt 2,34 ne (2, 34) | pt 7,19 ne (7, 19)]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write its equation.",
       "sol": [
        {
         "w": "$m = \\dfrac{19 - 34}{7 - 2} = -3$",
         "r": "Find the slope.",
         "m": "M1"
        },
        {
         "w": "$34 = -3(2) + b$, so $b = 40$",
         "r": "Substitute a point.",
         "m": "M1"
        },
        {
         "w": "$y = -3x + 40$",
         "r": "Write the equation.",
         "m": "A1"
        }
       ],
       "ans": "$y = -3x + 40$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Predict $y$ when $x = 9$.",
       "sol": [
        {
         "w": "$y = -3(9) + 40$",
         "r": "Substitute $x = 9$.",
         "m": "M1"
        },
        {
         "w": "$13$",
         "r": "Work out the value.",
         "m": "A1"
        }
       ],
       "ans": "$13$"
      }
     ],
     "marks": 5
    },
    {
     "id": "e9-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Predict both ways",
     "stem": "The table shows the temperature $x$ in degrees Celsius and the number $y$ of hot drinks sold.\n\n| $x$ ¦ 10 ¦ 15 ¦ 20 ¦ 25 ¦ 30\n| $y$ ¦ 82 ¦ 71 ¦ 58 ¦ 49 ¦ 36\n\n[[plot 0 40 0 100 | dots 10,82 15,71 20,58 25,49 30,36 | xl temperature (°C) | yl hot drinks sold]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Use the first and last points to write a line of fit.",
       "sol": [
        {
         "w": "$m = \\dfrac{36 - 82}{30 - 10} = -2.3$",
         "r": "Find the slope.",
         "m": "M1"
        },
        {
         "w": "$82 = -2.3(10) + b$, so $b = 105$",
         "r": "Substitute the first point.",
         "m": "M1"
        },
        {
         "w": "$y = -2.3x + 105$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 40 0 100 | dots 10,82 15,71 20,58 25,49 30,36 | fn -2.3*x+105 | xl temperature (°C) | yl hot drinks sold]]",
         "c": "The line through the first and last points passes close to the others."
        }
       ],
       "ans": "$y = -2.3x + 105$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "At what temperature would you expect $26$ drinks?",
       "sol": [
        {
         "w": "$26 = -2.3x + 105$",
         "r": "Set $y = 26$.",
         "m": "M1"
        },
        {
         "w": "$x \\approx 34$ degrees",
         "r": "Subtract $105$, then divide by $-2.3$.",
         "m": "A1"
        }
       ],
       "ans": "About $34$ degrees"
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
   "title": "Two-way tables",
   "skills": "Two-way tables",
   "topic": "Data and relationships",
   "uses": [],
   "goal": "Organize two categories in a table and read frequencies and percentages.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e9-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A marginal frequency is",
     "opts": [
      {
       "t": "a total of a row or a column",
       "fb": "It sits in the margin of the table.",
       "ok": true
      },
      {
       "t": "a single cell inside the table",
       "fb": "That is a joint frequency.",
       "ok": false
      },
      {
       "t": "a percentage only",
       "fb": "It is a count, though it can be turned into a percentage.",
       "ok": false
      },
      {
       "t": "the largest number in the table",
       "fb": "Size does not define it.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Row and column totals are marginal frequencies",
       "r": "Recall the meaning."
      }
     ],
     "marks": 1
    },
    {
     "id": "e9-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Of $40$ students who play an instrument, $28$ like jazz. What percent of the instrument players like jazz?",
     "opts": [
      {
       "t": "$70\\%$",
       "fb": "$28 \\div 40 = 0.7$.",
       "ok": true
      },
      {
       "t": "$28\\%$",
       "fb": "Divide by the group total, which is $40$.",
       "ok": false
      },
      {
       "t": "$40\\%$",
       "fb": "That is the size of the group.",
       "ok": false
      },
      {
       "t": "$12\\%$",
       "fb": "That counts the students who do not.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{28}{40} = 70\\%$",
       "r": "Divide by the total of that group."
      }
     ],
     "marks": 1
    },
    {
     "id": "e9-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A table shows $20$ of $50$ boys and $18$ of $30$ girls cycle to school. A student says boys are more likely to cycle because $20 > 18$. What is wrong?",
     "opts": [
      {
       "t": "Compare percentages: $40\\%$ of boys and $60\\%$ of girls",
       "fb": "The groups have different sizes.",
       "ok": true
      },
      {
       "t": "Compare the students who do not cycle instead",
       "fb": "Counts still mislead.",
       "ok": false
      },
      {
       "t": "Add the two counts",
       "fb": "A sum does not compare groups.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "The girls have the higher rate.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{20}{50} = 0.4$ and $\\dfrac{18}{30} = 0.6$",
       "r": "Divide by each group's size."
      }
     ],
     "marks": 1
    },
    {
     "id": "e9-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Fill the table",
     "stem": "| ¦ Has a pet ¦ No pet ¦ Total\n| Grade 7 ¦ 32 ¦ 18 ¦\n| Grade 8 ¦ 25 ¦ 25 ¦\n| Total ¦ ¦ ¦",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find all the totals.",
       "sol": [
        {
         "w": "Rows: $50$ and $50$",
         "r": "Add across each row.",
         "m": "A1"
        },
        {
         "w": "Columns: $57$ and $43$",
         "r": "Add down each column.",
         "m": "A1"
        },
        {
         "w": "Grand total: $100$",
         "r": "Check that rows and columns agree.",
         "m": "A1"
        }
       ],
       "ans": "$50, 50, 57, 43, 100$"
      }
     ],
     "marks": 3
    },
    {
     "id": "e9-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Make the table",
     "stem": "In a survey, $35$ boys and $41$ girls like math. $25$ boys and $19$ girls do not.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Make a two-way table with totals.",
       "sol": [
        {
         "w": "Boys: $35, 25$, total $60$",
         "r": "Put each group in a row.",
         "m": "A1"
        },
        {
         "w": "Girls: $41, 19$, total $60$",
         "r": "Fill the second row.",
         "m": "A1"
        },
        {
         "w": "Columns: like $76$, do not $44$, grand total $120$",
         "r": "Add down the columns.",
         "m": "A1"
        }
       ],
       "ans": "Totals $60, 60, 76, 44, 120$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What percent of the girls like math? Round to the nearest whole percent.",
       "sol": [
        {
         "w": "$\\dfrac{41}{60}$",
         "r": "Divide by the number of girls.",
         "m": "M1"
        },
        {
         "w": "$68\\%$",
         "r": "Convert to a percentage.",
         "m": "A1"
        }
       ],
       "ans": "$68\\%$"
      }
     ],
     "marks": 5
    },
    {
     "id": "e9-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Is there a link",
     "stem": "Of $80$ students who sleep at least $8$ hours, $64$ passed a test. Of $50$ who sleep less, $26$ passed.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Compare the pass rates and draw a conclusion.",
       "sol": [
        {
         "w": "$\\dfrac{64}{80} = 80\\%$",
         "r": "Find the rate for the first group.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{26}{50} = 52\\%$",
         "r": "Find the rate for the second group.",
         "m": "M1"
        },
        {
         "w": "Students who slept longer passed more often, which shows a link but not a cause",
         "r": "Say what the data can show.",
         "m": "R1"
        },
        {
         "f": "[[bars 80 52 | At_least_8_hours Less_than_8_hours | yl passed (%) | top 100 | vals]]",
         "c": ""
        }
       ],
       "ans": "$80\\%$ and $52\\%$"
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
   "title": "Choosing a data display",
   "skills": "Choosing a data display",
   "topic": "Data and relationships",
   "uses": [
    1
   ],
   "goal": "Choose a graph that fits the data and spot displays that mislead.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e9-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which display best shows how the parts of a budget compare with the whole?",
     "opts": [
      {
       "t": "A circle graph",
       "fb": "Each sector is a share of the whole.",
       "ok": true
      },
      {
       "t": "A scatter plot",
       "fb": "That compares two numerical quantities.",
       "ok": false
      },
      {
       "t": "A stem-and-leaf plot",
       "fb": "That lists numerical values.",
       "ok": false
      },
      {
       "t": "A line graph",
       "fb": "That shows change over time.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Parts of a whole call for a circle graph",
       "r": "Match the display to the question."
      }
     ],
     "marks": 1
    },
    {
     "id": "e9-p4-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which display is made to show a change over time?",
     "opts": [
      {
       "t": "A circle graph",
       "fb": "That shows parts of one whole.",
       "ok": false
      },
      {
       "t": "A line graph",
       "fb": "Time goes along the horizontal axis.",
       "ok": true
      },
      {
       "t": "A pictograph of favorite foods",
       "fb": "That compares categories.",
       "ok": false
      },
      {
       "t": "A Venn diagram",
       "fb": "That shows overlapping groups.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Change over time calls for a line graph",
       "r": "Match the display to the question."
      }
     ],
     "marks": 1
    },
    {
     "id": "e9-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A bar graph of sales starts its vertical axis at $950$ instead of $0$. What is the effect?\n\n[[bars 962 971 985 | A B C | from 950 | xl shop | yl sales]]",
     "opts": [
      {
       "t": "The graph shows parts of a whole",
       "fb": "It is still a bar graph.",
       "ok": false
      },
      {
       "t": "The values become wrong",
       "fb": "The labels are still correct.",
       "ok": false
      },
      {
       "t": "Small differences look very large",
       "fb": "The bar heights no longer match the amounts.",
       "ok": true
      },
      {
       "t": "There is no effect",
       "fb": "Cutting the axis changes the picture.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[bars 962 971 985 | A B C | xl shop | yl sales]]",
       "c": "The same sales with the axis starting at 0. The bars are almost equal."
      },
      {
       "w": "A broken axis exaggerates differences",
       "r": "Read where the axis starts."
      }
     ],
     "marks": 1
    },
    {
     "id": "e9-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Choose a display",
     "stem": "Choose a display for each and give a reason.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "The temperature in a town each day for a month.",
       "sol": [
        {
         "w": "A line graph",
         "r": "The data change over time.",
         "m": "A1"
        },
        {
         "w": "It shows rises and falls from day to day",
         "r": "Explain the choice.",
         "m": "R1"
        }
       ],
       "ans": "Line graph"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The ages and heights of $20$ children.",
       "sol": [
        {
         "w": "A scatter plot",
         "r": "There are two numerical quantities for each child.",
         "m": "A1"
        },
        {
         "w": "It shows how height changes with age",
         "r": "Explain the choice.",
         "m": "R1"
        }
       ],
       "ans": "Scatter plot"
      }
     ],
     "marks": 4
    },
    {
     "id": "e9-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Misleading picture",
     "stem": "A poster shows two bottles of juice. Brand B sells twice as much as brand A, and its bottle is drawn twice as tall and twice as wide.\n\n[[geo auto 200 200 | poly 0,0 2,0 2,4 0,4 | poly 4,0 8,0 8,8 4,8 | name 1,-.9 A | name 6,-.9 B | side 2,4 2,0 h | side 8,8 8,0 2h]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many times larger in area is bottle B's picture?",
       "sol": [
        {
         "w": "$2 \\times 2$",
         "r": "Multiply the two length factors.",
         "m": "M1"
        },
        {
         "w": "$4$ times",
         "r": "Work out the product.",
         "m": "A1"
        }
       ],
       "ans": "$4$ times"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Why is the poster misleading, and how would you fix it?",
       "sol": [
        {
         "w": "The area suggests $4$ times the sales, not $2$",
         "r": "Compare the picture with the data.",
         "m": "R1"
        },
        {
         "w": "Use bars of the same width, one twice as tall",
         "r": "Change only one dimension.",
         "m": "A1"
        }
       ],
       "ans": "Keep the width the same"
      }
     ],
     "marks": 4
    },
    {
     "id": "e9-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Compare the scales",
     "stem": "Sales were $980$ in June and $1020$ in July.\n\n[[bars 980 1020 | June July | from 960 | yl sales | vals]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A graph starts its axis at $960$. How many times taller is the July bar than the June bar?",
       "sol": [
        {
         "w": "$\\dfrac{1020 - 960}{980 - 960}$",
         "r": "Measure each bar from where the axis starts.",
         "m": "M1"
        },
        {
         "w": "$3$ times",
         "r": "Work out the quotient.",
         "m": "A1"
        }
       ],
       "ans": "$3$ times"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What is the true percentage increase? Round to the nearest tenth.",
       "sol": [
        {
         "f": "[[bars 980 1020 | June July | yl sales | vals]]",
         "c": "With the axis starting at 0, the bars show the true size of the change."
        },
        {
         "w": "$\\dfrac{40}{980} \\times 100$",
         "r": "Divide the increase by the June value.",
         "m": "M1"
        },
        {
         "w": "$4.1\\%$",
         "r": "Work out the value.",
         "m": "A1"
        }
       ],
       "ans": "$4.1\\%$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "e9-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A scatter plot of age of a car against its value falls from left to right. The association is\n\n[[plot 0 10 0 10 | dots 1,9 2,8.2 3,8.4 4,6.5 5,6 6,5.2 7,3.6 8,3.4 9,1.8 | noxt | noyt | xl age of car | yl value]]",
   "opts": [
    {
     "t": "none",
     "fb": "There is a clear pattern.",
     "ok": false
    },
    {
     "t": "positive",
     "fb": "That rises from left to right.",
     "ok": false
    },
    {
     "t": "negative",
     "fb": "As one goes up, the other goes down.",
     "ok": true
    },
    {
     "t": "impossible to describe",
     "fb": "The direction shows it.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Falling pattern",
     "r": "Read the direction of the points."
    }
   ],
   "marks": 1,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "e9-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which display best shows how a whole budget is split into parts?",
   "opts": [
    {
     "t": "a circle graph",
     "fb": "Each slice is a share of the whole.",
     "ok": true
    },
    {
     "t": "a stem-and-leaf plot",
     "fb": "That lists number data.",
     "ok": false
    },
    {
     "t": "a line graph",
     "fb": "That shows change over time.",
     "ok": false
    },
    {
     "t": "a scatter plot",
     "fb": "That compares two number variables.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Parts of a whole",
     "r": "Match the display to the purpose."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e9-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A line of fit",
   "stem": "A line of fit for temperature $x$ in degrees and drinks sold $y$ is $y = 6x - 90$.\n\n[[plot 0 40 0 160 | fn 6*x-90 ; 15 40 | xl temperature (°C) | yl drinks sold]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Predict the sales at $32$ degrees.",
     "sol": [
      {
       "w": "$y = 6(32) - 90$",
       "r": "Put the temperature into the rule.",
       "m": "M1"
      },
      {
       "w": "$102$ drinks",
       "r": "Work out the value.",
       "m": "A1"
      }
     ],
     "ans": "$102$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What does the slope mean?",
     "sol": [
      {
       "w": "About $6$ more drinks are sold",
       "r": "Say what changes in $y$.",
       "m": "M1"
      },
      {
       "w": "for each degree warmer",
       "r": "Say what changes in $x$.",
       "m": "R1"
      }
     ],
     "ans": "$6$ more drinks per degree"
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
   "id": "e9-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Survey",
   "stem": "| ¦ Walks ¦ Rides\n| Grade 7 ¦ 18 ¦ 42\n| Grade 8 ¦ 24 ¦ 36",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What fraction of Grade 8 students walk?",
     "sol": [
      {
       "w": "$\\dfrac{24}{24 + 36}$",
       "r": "Use the Grade 8 row only.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac25$",
       "r": "Simplify the fraction.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac25$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which grade has the larger share of walkers?",
     "sol": [
      {
       "w": "Grade 7: $\\dfrac{18}{60} = 0.3$",
       "r": "Find the other share.",
       "m": "M1"
      },
      {
       "w": "Grade 8, since $0.4 > 0.3$",
       "r": "Compare the two shares.",
       "m": "A1"
      }
     ],
     "ans": "Grade 8"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e9-s-f3",
   "type": "frq",
   "level": "Advanced",
   "title": "Which display",
   "stem": "A class records the heights of $30$ students.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Name a suitable display and say why.",
     "sol": [
      {
       "w": "A histogram",
       "r": "Choose a display for grouped number data.",
       "m": "A1"
      },
      {
       "w": "It shows how many heights fall in each interval",
       "r": "Give the reason.",
       "m": "R1"
      },
      {
       "f": "[[bars hist 3 7 11 6 3 | 140 145 150 155 160 165 | xl height (cm) | yl students]]",
       "c": "An example of a histogram for 30 heights."
      }
     ],
     "ans": "Histogram"
    }
   ],
   "marks": 2,
   "pages": [
    4
   ],
   "calc": true
  }
 ]
};
