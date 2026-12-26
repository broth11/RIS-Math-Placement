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
       "ok": false,
       "y": "Gave the pattern of a falling trend."
      },
      {
       "t": "all values of $y$ are positive",
       "fb": "The word describes the direction, not the sign.",
       "ok": false,
       "y": "Took \"positive\" to be about the signs of the numbers."
      },
      {
       "t": "as $x$ increases, $y$ tends to increase",
       "fb": "The points rise from left to right.",
       "ok": true
      },
      {
       "t": "the points form a circle",
       "fb": "That shows no linear relationship.",
       "ok": false,
       "y": "Chose a shape that has no direction."
      }
     ],
     "sol": [
      {
       "p": "The word \"positive\" describes which way the points drift from left to right."
      },
      {
       "f": "[[plot 0 10 0 10 | dots 1,1.5 2,3 3,2.6 4,4.2 5,5.6 6,5.4 7,7 8,7.4 9,9 | noxt | noyt]]",
       "c": "A positive linear relationship: the points rise from left to right."
      },
      {
       "w": "Points rise from left to right",
       "r": "Read the direction of the cloud.",
       "rules": [
        [
         "Association",
         "positive: $y$ tends to rise as $x$ rises; negative: $y$ tends to fall",
         "this is the positive case"
        ]
       ],
       "y": "Reading the cloud of points from left to right shows which way the second quantity drifts."
      },
      {
       "k": "In the picture the last point is far higher than the first."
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
       "ok": false,
       "y": "Used a word that belongs to graphs of lines."
      },
      {
       "t": "a cluster",
       "fb": "A cluster is a group of points close together.",
       "ok": false,
       "y": "Confused one isolated point with a group."
      },
      {
       "t": "a gap",
       "fb": "A gap is a space with no points.",
       "ok": false,
       "y": "Named the empty space instead of the point in it."
      }
     ],
     "sol": [
      {
       "p": "Match the description, one point on its own, with the vocabulary for scatter plots."
      },
      {
       "w": "Far from the pattern means outlier",
       "r": "Recall the vocabulary.",
       "rules": [
        [
         "Outlier",
         "a point that lies far from the pattern of the others",
         "the single point sits well below the rest"
        ]
       ],
       "y": "One unusual point can be spotted only by comparing it with where the rest lie."
      },
      {
       "k": "Without that point the other eight lie close to one line."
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
       "ok": false,
       "y": "Swapped the cause round but kept the idea of a cause."
      },
      {
       "t": "Nothing is wrong",
       "fb": "A third factor explains both.",
       "ok": false,
       "y": "Accepted a cause without looking for another explanation."
      },
      {
       "t": "A relationship does not show that one causes the other",
       "fb": "Hot weather affects both.",
       "ok": true
      },
      {
       "t": "The relationship must be negative",
       "fb": "Both rise together.",
       "ok": false,
       "y": "Thought one rising quantity must mean the other falls."
      }
     ],
     "sol": [
      {
       "p": "Ask whether something else could make both numbers go up together."
      },
      {
       "w": "Correlation is not causation",
       "r": "Look for a third factor.",
       "rules": [
        [
         "Association and cause",
         "an association alone does not show that one quantity causes the other",
         "hot days raise both"
        ]
       ],
       "y": "A third thing can push both quantities the same way, with no link between the two themselves."
      },
      {
       "k": "On hot days people buy ice cream and also spend time in the sun."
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
         "p": "Find $4$ on the horizontal axis and go up to the point."
        },
        {
         "f": "[[plot 0 9 0 110 | dots 1,45 2,55 3,60 5,72 6,85 7,88 | guide 4,0 4,70 | guide 0,70 4,70 | pt 4,70 nw | xl hours studied | yl quiz score]]",
         "c": ""
        },
        {
         "w": "$70$",
         "r": "Read the point above $4$.",
         "m": "A1"
        },
        {
         "k": "It lies between the scores for $3$ hours and $5$ hours."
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
         "p": "Look at the direction and shape of the points, then say it in words about study."
        },
        {
         "w": "Positive, close to linear",
         "r": "The points rise steadily.",
         "m": "A1",
         "rules": [
          [
           "Association",
           "positive: $y$ tends to rise as $x$ rises; negative: $y$ tends to fall",
           "scores rise with hours"
          ]
         ],
         "y": "Reading the cloud of points from left to right shows which way the second quantity drifts."
        },
        {
         "w": "More study goes with higher scores",
         "r": "Say what it means here.",
         "m": "A1"
        },
        {
         "k": "From $1$ hour to $7$ hours the score climbs from $45$ to $88$."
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
         "p": "Most points fall into two groups. Look for the one that belongs to neither."
        },
        {
         "f": "[[plot -1 13 -3 27 | dots 2,8 3,9 3,10 4,9 10,22 11,23 11,21 | pt 5,24 n (5, 24)]]",
         "c": ""
        },
        {
         "w": "$(5, 24)$",
         "r": "Find the point away from the pattern.",
         "m": "A1",
         "rules": [
          [
           "Outlier",
           "a point that lies far from the pattern of the others",
           "it is apart from both groups"
          ]
         ],
         "y": "One unusual point can be spotted only by comparing it with where the rest lie."
        },
        {
         "w": "It has a small $x$ but the largest $y$",
         "r": "Say why it stands out.",
         "m": "R1"
        },
        {
         "k": "Its neighbors along the horizontal axis all have $y$ near $9$."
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
         "p": "Look along the horizontal axis for points that bunch and for an empty stretch."
        },
        {
         "f": "[[plot -1 13 -3 27 | dots 2,8 3,9 3,10 4,9 10,22 11,23 11,21 5,24 | fd 9+3*sqrt(2.89-(x-3)^2)/1.7 ; 1.3 4.7 | fd 9-3*sqrt(2.89-(x-3)^2)/1.7 ; 1.3 4.7 | fd 22+3.2*sqrt(1.96-(x-10.7)^2)/1.4 ; 9.3 12.1 | fd 22-3.2*sqrt(1.96-(x-10.7)^2)/1.4 ; 9.3 12.1 | tag 3,12 n cluster | tag 10.7,18.8 s cluster | tag 7.5,12 s gap]]",
         "c": ""
        },
        {
         "w": "Two clusters, near $x = 3$ and $x = 11$",
         "r": "Look for groups of points.",
         "m": "A1"
        },
        {
         "w": "A gap between $x = 5$ and $x = 10$",
         "r": "Look for an empty interval.",
         "m": "A1"
        },
        {
         "k": "Four points sit in the left group and three in the right one."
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
         "p": "Think about what normally happens to price as a car gets older."
        },
        {
         "w": "Older cars usually sell for less",
         "r": "Think about what happens as age increases.",
         "m": "M1"
        },
        {
         "w": "Negative",
         "r": "Price falls as age rises.",
         "m": "A1",
         "rules": [
          [
           "Association",
           "positive: $y$ tends to rise as $x$ rises; negative: $y$ tends to fall",
           "one goes up while the other goes down"
          ]
         ],
         "y": "Reading the cloud of points from left to right shows which way the second quantity drifts."
        },
        {
         "f": "[[plot 0 10 0 10 | dots 1,9 2,8.2 3,8.4 4,6.5 5,6 6,5.2 7,3.6 8,3.4 9,1.8 | xl age of car | yl resale price | noxt | noyt]]",
         "c": "The points fall from left to right."
        },
        {
         "k": "A new car of the same model costs more than one ten years old."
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
         "p": "Ask whether there is any reason for one of these to change with the other."
        },
        {
         "w": "Neither quantity affects the other",
         "r": "Look for a reason for a link.",
         "m": "M1"
        },
        {
         "w": "No relationship",
         "r": "The points would be scattered.",
         "m": "R1",
         "rules": [
          [
           "Association",
           "positive: $y$ tends to rise as $x$ rises; negative: $y$ tends to fall",
           "neither rising nor falling"
          ]
         ],
         "y": "Reading the cloud of points from left to right shows which way the second quantity drifts."
        },
        {
         "k": "Knowing a shoe size gives no help in guessing the number."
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
       "ok": false,
       "y": "Used only one of the two quantities."
      },
      {
       "t": "choose two points on the line and find the slope",
       "fb": "The points need not be data points.",
       "ok": true
      },
      {
       "t": "join every data point",
       "fb": "A line of fit is a single straight line.",
       "ok": false,
       "y": "Drew a zigzag through the points instead of one line."
      },
      {
       "t": "choose the first and last data points always",
       "fb": "They may not follow the trend.",
       "ok": false,
       "y": "Trusted two particular points that may be unusual."
      }
     ],
     "sol": [
      {
       "p": "A line is fixed by a slope and one point, and both come from the line you drew."
      },
      {
       "w": "Find the slope from two points on the line",
       "r": "Use the line, not every data point.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "pick two points that are far apart on the line"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "Two points far apart give a steadier slope than two close together."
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
       "ok": false,
       "y": "Mixed up the slope with a height at one time."
      },
      {
       "t": "The plant grows for $2.5$ weeks",
       "fb": "$2.5$ is a rate.",
       "ok": false,
       "y": "Read a rate as a length of time."
      },
      {
       "t": "The plant grows about $2.5$ cm each week",
       "fb": "The slope is the rate of change.",
       "ok": true
      },
      {
       "t": "The plant starts at $2.5$ cm",
       "fb": "The start is $12$ cm.",
       "ok": false,
       "y": "Read the slope as the starting height."
      }
     ],
     "sol": [
      {
       "p": "The number that multiplies $x$ is the slope, so it is a change per unit of $x$."
      },
      {
       "w": "Slope $=$ change in height per week",
       "r": "Read the units of the slope.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 2.5$ cm each week"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "From week $1$ to week $2$ the line rises from $14.5$ cm to $17$ cm."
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
       "ok": false,
       "y": "Invented a change that nothing in the data shows."
      },
      {
       "t": "Nothing is wrong",
       "fb": "A plant cannot keep growing like that.",
       "ok": false,
       "y": "Did not ask how far beyond the data week $200$ lies."
      },
      {
       "t": "The trend may not continue that far",
       "fb": "Predictions far outside the data are unreliable.",
       "ok": true
      },
      {
       "t": "Lines of fit cannot predict at all",
       "fb": "They can predict near the data.",
       "ok": false,
       "y": "Said lines can never be used to predict."
      }
     ],
     "sol": [
      {
       "p": "Compare the week being predicted with the weeks that were measured."
      },
      {
       "f": "[[plot 0 220 0 600 | fn 2.5*x+12 ; 0 6 | fd 2.5*x+12 ; 6 220 | pt 200,512 nw prediction? | xl weeks | yl height (cm)]]",
       "c": "The data cover only the short solid part at the start. The dashed part is a guess."
      },
      {
       "w": "Week $200$ is far outside the data",
       "r": "Compare with the range of the data.",
       "rules": [
        [
         "Line of fit predictions",
         "trust them inside the range of the data; far outside it the trend may change",
         "the data end at week $6$"
        ]
       ],
       "y": "The line is built only from what was measured, so beyond that nothing supports it."
      },
      {
       "k": "The line would give a seedling over $5$ m tall, which is not believable."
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
         "p": "Put the number of days into the equation of the line."
        },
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
        },
        {
         "k": "The graph passes through a height of $22$ cm above day $12$."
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
         "p": "The number on its own is the value when no days have passed."
        },
        {
         "w": "The height at the start, $4$ cm",
         "r": "The intercept is the value at $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$b = 4$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "The line meets the height axis at $4$."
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
         "p": "Two points give the slope, and then either point gives the intercept."
        },
        {
         "f": "[[plot 0 10 0 50 | fn -3*x+40 | dots 1,39 3,29.5 4,30 5,23 6,24 8,14.5 | slope 2,34 7,19 | pt 2,34 ne (2, 34) | pt 7,19 ne (7, 19)]]",
         "c": ""
        },
        {
         "w": "Slope $= \\dfrac{19 - 34}{7 - 2} = -3$",
         "r": "Find the slope.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "points $(2, 34)$ and $(7, 19)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$y$-intercept: $34 + 3(2) = 40$",
         "r": "Go back $2$ steps from the first point.",
         "m": "M1"
        },
        {
         "w": "$y = -3x + 40$",
         "r": "Write the equation.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "slope $-3$, intercept $40$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "The other point fits: $-3(7) + 40 = 19$."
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
         "p": "Use the equation just found."
        },
        {
         "f": "[[plot 0 10 0 50 | fn -3*x+40 | guide 9,0 9,13 | guide 0,13 9,13 | pt 9,13 ne (9, ?)]]",
         "c": ""
        },
        {
         "w": "$y = -3(9) + 40$",
         "r": "Substitute $x = 9$.",
         "m": "M1"
        },
        {
         "w": "$13$",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "It is $2$ more steps of $-3$ after the point $(7, 19)$."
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
         "p": "Take the two end rows of the table as points, then find the slope and the intercept."
        },
        {
         "w": "Slope $= \\dfrac{36 - 82}{30 - 10} = -2.3$",
         "r": "Find the slope.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "points $(10, 82)$ and $(30, 36)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$y$-intercept: $82 + 2.3(10) = 105$",
         "r": "Go back $10$ degrees from the first point.",
         "m": "M1"
        },
        {
         "w": "$y = -2.3x + 105$",
         "r": "Write the equation.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "slope $-2.3$, intercept $105$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "f": "[[plot 0 40 0 100 | dots 10,82 15,71 20,58 25,49 30,36 | fn -2.3*x+105 | xl temperature (°C) | yl hot drinks sold]]",
         "c": "The line through the first and last points passes close to the others."
        },
        {
         "k": "At $20$ degrees the line gives $59$, close to the $58$ in the table."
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
         "p": "This time the number of drinks is known, so solve for the temperature."
        },
        {
         "w": "$26 = -2.3x + 105$",
         "r": "Set $y = 26$.",
         "m": "M1"
        },
        {
         "w": "$x \\approx 34$ degrees",
         "r": "Subtract $105$, then divide by $-2.3$.",
         "m": "A1"
        },
        {
         "k": "This is just past the last reading of $30$ degrees, so treat it as an estimate."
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
       "ok": false,
       "y": "Picked a count from inside the table."
      },
      {
       "t": "a percentage only",
       "fb": "It is a count, though it can be turned into a percentage.",
       "ok": false,
       "y": "Thought it must be written as a percent."
      },
      {
       "t": "the largest number in the table",
       "fb": "Size does not define it.",
       "ok": false,
       "y": "Chose by size rather than by position."
      }
     ],
     "sol": [
      {
       "p": "\"Marginal\" points to the edge of the table."
      },
      {
       "w": "Row and column totals are marginal frequencies",
       "r": "Recall the meaning.",
       "rules": [
        [
         "Two-way table totals",
         "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
         "totals sit at the edges"
        ]
       ],
       "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
      },
      {
       "k": "In a printed table these numbers are in the last row and last column."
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
       "ok": false,
       "y": "Read the count itself as a percent."
      },
      {
       "t": "$40\\%$",
       "fb": "That is the size of the group.",
       "ok": false,
       "y": "Used the size of the group as the answer."
      },
      {
       "t": "$12\\%$",
       "fb": "That counts the students who do not.",
       "ok": false,
       "y": "Found how many do not like jazz and stopped there."
      }
     ],
     "sol": [
      {
       "p": "A percent compares a part with its own group, here the instrument players."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 1.2,0 1.2,1.1 0,1.1 | part 1.2,0 2.4,0 2.4,1.1 1.2,1.1 | part 2.4,0 3.6,0 3.6,1.1 2.4,1.1 | part 3.6,0 4.8,0 4.8,1.1 3.6,1.1 | part 4.8,0 6,0 6,1.1 4.8,1.1 | part 6,0 7.2,0 7.2,1.1 6,1.1 | part 7.2,0 8.4,0 8.4,1.1 7.2,1.1 | plain 8.4,0 9.6,0 9.6,1.1 8.4,1.1 | plain 9.6,0 10.8,0 10.8,1.1 9.6,1.1 | plain 10.8,0 12,0 12,1.1 10.8,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 8.4,-0.25 8.4,1.35 | name 8.4,1.85 ? | name 8.4,-0.8 28 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 40]]",
       "c": ""
      },
      {
       "w": "$\\dfrac{28}{40} = 70\\%$",
       "r": "Divide by the total of that group.",
       "rules": [
        [
         "Relative frequency",
         "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
         "part $28$, group $40$"
        ]
       ],
       "y": "Counting per $100$ puts groups of different sizes on equal terms."
      },
      {
       "k": "One tenth of $40$ is $4$, and seven tenths is $28$."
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
       "ok": false,
       "y": "Switched to the other group but still compared counts."
      },
      {
       "t": "Add the two counts",
       "fb": "A sum does not compare groups.",
       "ok": false,
       "y": "Combined the groups, which removes the comparison."
      },
      {
       "t": "Nothing is wrong",
       "fb": "The girls have the higher rate.",
       "ok": false,
       "y": "Agreed without working out either rate."
      }
     ],
     "sol": [
      {
       "p": "The groups have different sizes, so compare the fraction of each group."
      },
      {
       "f": "[[bars 40 60 | boys girls | yl Percent who cycle | vals]]",
       "c": "The groups have different sizes, so compare percents."
      },
      {
       "w": "$\\dfrac{20}{50} = 0.4$ and $\\dfrac{18}{30} = 0.6$",
       "r": "Divide by each group's size.",
       "rules": [
        [
         "Relative frequency",
         "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
         "$50$ boys and $30$ girls"
        ]
       ],
       "y": "Counting per $100$ puts groups of different sizes on equal terms."
      },
      {
       "k": "Out of every ten, $4$ boys cycle but $6$ girls do."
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
         "p": "Add along the rows, then down the columns, then see that both routes agree."
        },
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
         "m": "A1",
         "rules": [
          [
           "Two-way table totals",
           "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
           "four cells, five totals"
          ]
         ],
         "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
        },
        {
         "k": "All four cells together: $32 + 18 + 25 + 25 = 100$."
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
         "p": "Use one row for boys and one for girls, with the two answers as columns."
        },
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
         "m": "A1",
         "rules": [
          [
           "Two-way table totals",
           "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
           "rows $60$ and $60$, columns $76$ and $44$"
          ]
         ],
         "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
        },
        {
         "k": "The column totals also add to the $120$ students."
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
         "p": "The question is about girls only, so the girls are the whole."
        },
        {
         "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 8.2,0 8.2,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 8.2,-0.25 8.2,1.35 | name 8.2,1.85 ? | name 8.2,-0.8 41 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 60]]",
         "c": ""
        },
        {
         "w": "$\\dfrac{41}{60}$",
         "r": "Divide by the number of girls.",
         "m": "M1",
         "rules": [
          [
           "Relative frequency",
           "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
           "part $41$, group $60$"
          ]
         ],
         "y": "Counting per $100$ puts groups of different sizes on equal terms."
        },
        {
         "w": "$68\\%$",
         "r": "Convert to a percentage.",
         "m": "A1"
        },
        {
         "k": "Two thirds of $60$ is $40$, so a little over $67\\%$ is right."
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
         "p": "The groups differ in size, so turn each count of passes into a percent."
        },
        {
         "w": "$\\dfrac{64}{80} = 80\\%$",
         "r": "Find the rate for the first group.",
         "m": "M1",
         "rules": [
          [
           "Relative frequency",
           "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
           "$64$ of $80$ passed"
          ]
         ],
         "y": "Counting per $100$ puts groups of different sizes on equal terms."
        },
        {
         "w": "$\\dfrac{26}{50} = 52\\%$",
         "r": "Find the rate for the second group.",
         "m": "M1"
        },
        {
         "w": "Students who slept longer passed more often, which shows a link but not a cause",
         "r": "Say what the data can show.",
         "m": "R1",
         "rules": [
          [
           "Association and cause",
           "an association alone does not show that one quantity causes the other",
           "a survey cannot show that sleep alone did it"
          ]
         ],
         "y": "A third thing can push both quantities the same way, with no link between the two themselves."
        },
        {
         "f": "[[bars 80 52 | At_least_8_hours Less_than_8_hours | yl passed (%) | top 100 | vals]]",
         "c": ""
        },
        {
         "k": "The gap between the two rates is $28$ percentage points."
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
       "ok": false,
       "y": "Chose a graph for pairs of measurements."
      },
      {
       "t": "A stem-and-leaf plot",
       "fb": "That lists numerical values.",
       "ok": false,
       "y": "Chose a list of values, which shows no shares."
      },
      {
       "t": "A line graph",
       "fb": "That shows change over time.",
       "ok": false,
       "y": "Chose a graph for how something changes."
      }
     ],
     "sol": [
      {
       "p": "Decide what is being compared: here, shares of one total."
      },
      {
       "w": "Parts of a whole call for a circle graph",
       "r": "Match the display to the question.",
       "rules": [
        [
         "Choosing a display",
         "parts of a whole: circle graph; change over time: line graph; two numbers for each item: scatter plot",
         "the budget is one whole"
        ]
       ],
       "y": "Each graph makes one kind of comparison easy to see, so match it to the question."
      },
      {
       "k": "The sectors add to the full circle, just as the parts add to the budget."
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
       "ok": false,
       "y": "Chose a graph of shares."
      },
      {
       "t": "A line graph",
       "fb": "Time goes along the horizontal axis.",
       "ok": true
      },
      {
       "t": "A pictograph of favorite foods",
       "fb": "That compares categories.",
       "ok": false,
       "y": "Chose a graph that has no time order."
      },
      {
       "t": "A Venn diagram",
       "fb": "That shows overlapping groups.",
       "ok": false,
       "y": "Chose a diagram for sorting things into sets."
      }
     ],
     "sol": [
      {
       "p": "A change over time needs a graph that keeps the times in order."
      },
      {
       "w": "Change over time calls for a line graph",
       "r": "Match the display to the question.",
       "rules": [
        [
         "Choosing a display",
         "parts of a whole: circle graph; change over time: line graph; two numbers for each item: scatter plot",
         "time runs along the bottom"
        ]
       ],
       "y": "Each graph makes one kind of comparison easy to see, so match it to the question."
      },
      {
       "k": "A rising or falling segment shows the change at a glance."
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
       "ok": false,
       "y": "Thought the kind of graph had changed."
      },
      {
       "t": "The values become wrong",
       "fb": "The labels are still correct.",
       "ok": false,
       "y": "Believed cutting the axis alters the numbers themselves."
      },
      {
       "t": "Small differences look very large",
       "fb": "The bar heights no longer match the amounts.",
       "ok": true
      },
      {
       "t": "There is no effect",
       "fb": "Cutting the axis changes the picture.",
       "ok": false,
       "y": "Missed that the bar heights depend on where the axis starts."
      }
     ],
     "sol": [
      {
       "p": "Compare the heights of the bars with the sizes of the numbers they stand for."
      },
      {
       "f": "[[bars 962 971 985 | A B C | xl shop | yl sales]]",
       "c": "The same sales with the axis starting at 0. The bars are almost equal."
      },
      {
       "w": "A broken axis exaggerates differences",
       "r": "Read where the axis starts.",
       "rules": [
        [
         "Fair bar graph",
         "the axis starts at $0$ and the bars have equal widths",
         "this axis starts at $950$"
        ]
       ],
       "y": "The eye compares the sizes of bars, so the sizes must be in step with the amounts."
      },
      {
       "k": "From $950$, the bar for $985$ is nearly three times as tall as the bar for $962$."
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
         "p": "Look at what was recorded: one value on each day, in time order."
        },
        {
         "w": "A line graph",
         "r": "The data change over time.",
         "m": "A1",
         "rules": [
          [
           "Choosing a display",
           "parts of a whole: circle graph; change over time: line graph; two numbers for each item: scatter plot",
           "temperature over a month"
          ]
         ],
         "y": "Each graph makes one kind of comparison easy to see, so match it to the question."
        },
        {
         "w": "It shows rises and falls from day to day",
         "r": "Explain the choice.",
         "m": "R1"
        },
        {
         "k": "Thirty points joined in date order would show warm and cool spells."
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
         "p": "Each child gives two numbers, and the question is how they go together."
        },
        {
         "w": "A scatter plot",
         "r": "There are two numerical quantities for each child.",
         "m": "A1",
         "rules": [
          [
           "Choosing a display",
           "parts of a whole: circle graph; change over time: line graph; two numbers for each item: scatter plot",
           "age and height for each child"
          ]
         ],
         "y": "Each graph makes one kind of comparison easy to see, so match it to the question."
        },
        {
         "w": "It shows how height changes with age",
         "r": "Explain the choice.",
         "m": "R1"
        },
        {
         "k": "The plot would have $20$ points, one for each child."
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
         "p": "Both the width and the height have been doubled, and area multiplies them."
        },
        {
         "f": "[[geo auto 220 200 | part 0,0 2,0 2,4 0,4 | name 1,2 A | poly 4,0 6,0 6,4 4,4 | name 5,2 A | poly 4,4 6,4 6,8 4,8 | name 5,6 A | poly 6,0 8,0 8,4 6,4 | name 7,2 A | poly 6,4 8,4 8,8 6,8 | name 7,6 A]]",
         "c": "Four copies of picture A fill picture B."
        },
        {
         "w": "$2 \\times 2$",
         "r": "Multiply the two length factors.",
         "m": "M1",
         "rules": [
          [
           "Areas of similar figures",
           "new area $=$ (scale factor)$^2 \\times$ old area",
           "scale factor $2$"
          ]
         ],
         "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
        },
        {
         "w": "$4$ times",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "Four copies of bottle A's rectangle fit inside bottle B's."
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
         "p": "Say what the eye sees, then change the picture so that it matches the sales."
        },
        {
         "w": "The area suggests $4$ times the sales, not $2$",
         "r": "Compare the picture with the data.",
         "m": "R1",
         "rules": [
          [
           "Fair bar graph",
           "the axis starts at $0$ and the bars have equal widths",
           "only the height should show the amount"
          ]
         ],
         "y": "The eye compares the sizes of bars, so the sizes must be in step with the amounts."
        },
        {
         "w": "Use bars of the same width, one twice as tall",
         "r": "Change only one dimension.",
         "m": "A1"
        },
        {
         "k": "With equal widths, twice the height is twice the area."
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
         "p": "On this graph the visible bar is only the amount above $960$."
        },
        {
         "w": "$\\dfrac{1020 - 960}{980 - 960}$",
         "r": "Measure each bar from where the axis starts.",
         "m": "M1",
         "rules": [
          [
           "Fair bar graph",
           "the axis starts at $0$ and the bars have equal widths",
           "this one starts at $960$, so it is not fair"
          ]
         ],
         "y": "The eye compares the sizes of bars, so the sizes must be in step with the amounts."
        },
        {
         "w": "$3$ times",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "k": "The visible bars are $60$ and $20$ tall."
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
         "p": "Compare the increase with the June sales, which is where it started."
        },
        {
         "f": "[[bars 980 1020 | June July | yl sales | vals]]",
         "c": "With the axis starting at 0, the bars show the true size of the change."
        },
        {
         "w": "$\\dfrac{40}{980} \\times 100$",
         "r": "Divide the increase by the June value.",
         "m": "M1",
         "rules": [
          [
           "Percent increase",
           "$\\dfrac{\\text{new} - \\text{old}}{\\text{old}} \\times 100$",
           "old $980$, new $1020$"
          ]
         ],
         "y": "A change means more or less depending on the size it started from."
        },
        {
         "w": "$4.1\\%$",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "One percent of $980$ is $9.8$, and about four of those make $40$."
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
   "id": "e9-a-s-m1",
   "type": "mcq",
   "kind": "Outlier",
   "stem": "Which point on the scatter plot is an outlier?\n\n[[plot 0 10 0 10 | dots 1,2 2,3 3,3.5 4,5 5,5.5 6,1 7,7.5 8,8]]",
   "opts": [
    {
     "t": "$(8, 8)$",
     "fb": "It is the highest point, but it follows the pattern.",
     "ok": false,
     "y": "Took the largest value to be an outlier."
    },
    {
     "t": "$(6, 1)$",
     "fb": "It lies far below the pattern of the other points.",
     "ok": true
    },
    {
     "t": "$(1, 2)$",
     "fb": "It is the first point, but it follows the pattern.",
     "ok": false,
     "y": "Took the first point listed to be the unusual one."
    },
    {
     "t": "$(4, 5)$",
     "fb": "It sits in the middle of the pattern.",
     "ok": false,
     "y": "Picked a point from the middle of the trend."
    }
   ],
   "sol": [
    {
     "p": "An outlier breaks the pattern. See which point does not follow the rise."
    },
    {
     "f": "[[plot 0 10 0 10 | dots 1,2 2,3 3,3.5 4,5 5,5.5 6,1 7,7.5 8,8 | pt 6,1 e (6, 1)]]",
     "c": "Seven points rise together. One does not."
    },
    {
     "w": "$(6, 1)$ is far from the other points",
     "r": "An outlier is a point that does not follow the pattern.",
     "rules": [
      [
       "Outlier",
       "a point that lies far from the pattern of the others",
       "it is low while its neighbors are high"
      ]
     ],
     "y": "One unusual point can be spotted only by comparing it with where the rest lie."
    },
    {
     "k": "The points on each side of it have values of $5.5$ and $7.5$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e9-a-s-m2",
   "type": "mcq",
   "kind": "Predict",
   "stem": "A line of fit is $y = 3x + 10$. The value of $y$ it predicts when $x = 8$ is",
   "opts": [
    {
     "t": "$24$",
     "fb": "Add the $10$.",
     "ok": false,
     "y": "Left off the constant term."
    },
    {
     "t": "$34$",
     "fb": "$3 \\cdot 8 + 10 = 34$.",
     "ok": true
    },
    {
     "t": "$54$",
     "fb": "Multiply before you add.",
     "ok": false,
     "y": "Added before multiplying."
    },
    {
     "t": "$21$",
     "fb": "Multiply $8$ by $3$. Do not add $3$.",
     "ok": false,
     "y": "Added all three numbers instead of multiplying first."
    }
   ],
   "sol": [
    {
     "p": "Predicting means putting the value of $x$ into the equation."
    },
    {
     "f": "[[plot 0 11 0 48 | fn 3*x+10 | guide 8,0 8,34 | guide 0,34 8,34 | pt 8,34 nw (8, ?)]]",
     "c": ""
    },
    {
     "w": "$y = 3(8) + 10 = 34$",
     "r": "Put $x = 8$ into the equation.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "slope $3$, intercept $10$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "k": "Start at $10$ and take eight steps of $3$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e9-a-s-m3",
   "type": "mcq",
   "kind": "Read the table",
   "stem": "How many of the students surveyed chose music?\n\n| ¦ Art ¦ Music\n| Grade 7 ¦ 26 ¦ 14\n| Grade 8 ¦ 19 ¦ 31",
   "opts": [
    {
     "t": "$50$",
     "fb": "That is the Grade 8 total.",
     "ok": false,
     "y": "Added along a row instead of down the column."
    },
    {
     "t": "$31$",
     "fb": "That is Grade 8 only.",
     "ok": false,
     "y": "Read one cell in place of the whole column."
    },
    {
     "t": "$45$",
     "fb": "Add the music column: $14 + 31$.",
     "ok": true
    },
    {
     "t": "$90$",
     "fb": "That is everyone surveyed.",
     "ok": false,
     "y": "Added every cell in the table."
    }
   ],
   "sol": [
    {
     "p": "Music is a column, so add the numbers under that heading."
    },
    {
     "w": "$14 + 31 = 45$",
     "r": "Add both values in the music column.",
     "rules": [
      [
       "Two-way table totals",
       "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
       "one column total"
      ]
     ],
     "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
    },
    {
     "k": "Everyone is $90$, and the art column holds the other $45$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e9-a-s-m4",
   "type": "mcq",
   "kind": "Choose a display",
   "stem": "Which display best shows how the temperature changes over one week?",
   "opts": [
    {
     "t": "a two-way table",
     "fb": "It counts two categories.",
     "ok": false,
     "y": "Chose a table meant for counting two categories."
    },
    {
     "t": "a circle graph",
     "fb": "It shows parts of a whole.",
     "ok": false,
     "y": "Chose a graph of shares for values that are not shares."
    },
    {
     "t": "a line graph",
     "fb": "It joins values in time order.",
     "ok": true
    },
    {
     "t": "a histogram",
     "fb": "It groups numbers into intervals and loses the order of the days.",
     "ok": false,
     "y": "Chose a graph that groups values and drops the dates."
    }
   ],
   "sol": [
    {
     "p": "The data are one temperature for each day, and the order of the days matters."
    },
    {
     "f": "[[plot 0 8 0 40 | seg 1,28 2,30 | seg 2,30 3,27 | seg 3,27 4,31 | seg 4,31 5,33 | seg 5,33 6,32 | seg 6,32 7,29 | xl day | yl temperature (°C)]]",
     "c": "A line graph shows rises and falls."
    },
    {
     "w": "Data that change over time suit a line graph",
     "r": "Match the display to the data.",
     "rules": [
      [
       "Choosing a display",
       "parts of a whole: circle graph; change over time: line graph; two numbers for each item: scatter plot",
       "a week of temperatures"
      ]
     ],
     "y": "Each graph makes one kind of comparison easy to see, so match it to the question."
    },
    {
     "k": "Each day of the week appears once, from left to right."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e9-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Screen time and sleep",
   "stem": "Six students record their hours of screen time and of sleep one night.\n\n| Screen time $x$ (h) ¦ 1 ¦ 2 ¦ 3 ¦ 4 ¦ 5 ¦ 6\n| Sleep $y$ (h) ¦ 9.5 ¦ 9 ¦ 8.5 ¦ 8 ¦ 7 ¦ 6.5",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Make a scatter plot of the data.",
     "sol": [
      {
       "p": "Screen time goes on the horizontal axis, sleep on the vertical axis. Then plot one point per student."
      },
      {
       "w": "Label the axes: screen time across and sleep up",
       "r": "Choose a scale that fits all the values.",
       "m": "M1"
      },
      {
       "w": "[[plot 0 7 0 11 | dots 1,9.5 2,9 3,8.5 4,8 5,7 6,6.5 | xl screen time (h) | yl sleep (h)]]",
       "r": "Plot the six points.",
       "m": "A1"
      },
      {
       "k": "There are six columns in the table and six points on the plot."
      }
     ],
     "ans": "Six points falling from left to right"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Describe the relationship between screen time and sleep.",
     "sol": [
      {
       "p": "Read the points from left to right."
      },
      {
       "w": "As screen time goes up, sleep goes down",
       "r": "Compare how the two values change.",
       "m": "M1"
      },
      {
       "w": "Negative, linear association",
       "r": "Name the direction and the shape.",
       "m": "A1",
       "rules": [
        [
         "Association",
         "positive: $y$ tends to rise as $x$ rises; negative: $y$ tends to fall",
         "the negative case"
        ]
       ],
       "y": "Reading the cloud of points from left to right shows which way the second quantity drifts."
      },
      {
       "k": "Sleep drops by $3$ hours as screen time goes from $1$ to $6$ hours."
      }
     ],
     "ans": "Negative linear association"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e9-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Write a line of fit",
   "stem": "A line of fit for practice hours $x$ and score $y$ passes through $(2, 50)$ and $(6, 70)$.\n\n[[plot 0 10 0 100 | fn 5*x+40 ; 0 9 | pt 2,50 nw (2, 50) | pt 6,70 nw (6, 70) | xl practice (h) | yl score]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the equation of the line.",
     "sol": [
      {
       "p": "Find the slope from the two marked points, then work out where the line starts."
      },
      {
       "f": "[[plot 0 10 0 100 | step 2 20 | fn 5*x+40 | slope 2,50 6,70 | pt 2,50 nw (2, 50) | pt 6,70 nw (6, 70) | xl practice (h) | yl score]]",
       "c": ""
      },
      {
       "w": "Slope $= \\dfrac{70 - 50}{6 - 2} = 5$",
       "r": "Find the slope from the two points.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "points $(2, 50)$ and $(6, 70)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$y = 5x + 40$",
       "r": "The $y$-intercept is $50 - 5(2) = 40$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "slope $5$, intercept $40$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "Putting in $6$ hours gives $70$, the second point."
      }
     ],
     "ans": "$y = 5x + 40$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Predict the score after $9$ hours of practice.",
     "sol": [
      {
       "p": "Use the line with $9$ hours."
      },
      {
       "f": "[[plot 0 11 0 110 | fn 5*x+40 | guide 9,0 9,85 | guide 0,85 9,85 | pt 9,85 nw (9, ?) | xl practice (h) | yl score]]",
       "c": ""
      },
      {
       "w": "$y = 5(9) + 40 = 85$",
       "r": "Put $x = 9$ into the equation.",
       "m": "A1"
      },
      {
       "k": "It is three hours past $(6, 70)$, so $15$ points more."
      }
     ],
     "ans": "$85$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "What does the slope mean?",
     "sol": [
      {
       "p": "The slope is the change in score for one more hour."
      },
      {
       "w": "Each extra hour of practice adds about $5$ points",
       "r": "The slope is the change in score for one hour.",
       "m": "R1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "rise of $20$ over $4$ hours"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "Four extra hours took the score from $50$ to $70$."
      }
     ],
     "ans": "About $5$ more points per hour"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e9-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Complete the table",
   "stem": "A class was asked whether they have a pet. Some values are missing.\n\n| ¦ Pet ¦ No pet ¦ Total\n| Boys ¦ 12 ¦ ¦ 20\n| Girls ¦ ¦ 6 ¦\n| Total ¦ 26 ¦ ¦ 40",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Complete the table.",
     "sol": [
      {
       "p": "Fill one missing cell at a time, wherever a row or column has only one gap."
      },
      {
       "w": "Boys with no pet: $20 - 12 = 8$",
       "r": "Subtract within the boys' row.",
       "m": "M1",
       "rules": [
        [
         "Two-way table totals",
         "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
         "boys total $20$"
        ]
       ],
       "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
      },
      {
       "w": "Girls with a pet: $26 - 12 = 14$ and girls in total: $14 + 6 = 20$",
       "r": "Use the column total, then the row.",
       "m": "A1"
      },
      {
       "w": "No pet in total: $8 + 6 = 14$",
       "r": "Add the column.",
       "m": "A1"
      },
      {
       "k": "The row totals $20 + 20$ and the column totals $26 + 14$ both give $40$."
      }
     ],
     "ans": "Missing values: $8$, $14$, $20$, $14$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What percent of the girls have a pet?",
     "sol": [
      {
       "p": "The group asked about is the girls, so divide by the number of girls."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 1.2,0 1.2,1.1 0,1.1 | part 1.2,0 2.4,0 2.4,1.1 1.2,1.1 | part 2.4,0 3.6,0 3.6,1.1 2.4,1.1 | part 3.6,0 4.8,0 4.8,1.1 3.6,1.1 | part 4.8,0 6,0 6,1.1 4.8,1.1 | part 6,0 7.2,0 7.2,1.1 6,1.1 | part 7.2,0 8.4,0 8.4,1.1 7.2,1.1 | plain 8.4,0 9.6,0 9.6,1.1 8.4,1.1 | plain 9.6,0 10.8,0 10.8,1.1 9.6,1.1 | plain 10.8,0 12,0 12,1.1 10.8,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 8.4,-0.25 8.4,1.35 | name 8.4,1.85 ? | name 8.4,-0.8 14 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 20]]",
       "c": "The whole is all the girls, not the whole class."
      },
      {
       "w": "$\\dfrac{14}{20} = 0.7$",
       "r": "Divide by the number of girls, not by the whole class.",
       "m": "M1",
       "rules": [
        [
         "Relative frequency",
         "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
         "part $14$, group $20$"
        ]
       ],
       "y": "Counting per $100$ puts groups of different sizes on equal terms."
      },
      {
       "w": "$70\\%$",
       "r": "Write the fraction as a percent.",
       "m": "A1"
      },
      {
       "k": "Each girl is $5\\%$ of the group, and there are $14$ with a pet."
      }
     ],
     "ans": "$70\\%$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e9-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A sales graph",
   "stem": "A shop's graph compares its sales with those of another shop.\n\n[[bars 520 540 | Ours Theirs | from 500 | yl sales]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Which display would fairly show each shop's sales, and what must its axis do?",
     "sol": [
      {
       "p": "Two shops are two separate amounts, so use bars that start at zero."
      },
      {
       "w": "A bar graph",
       "r": "The data compare amounts for two groups.",
       "m": "A1"
      },
      {
       "w": "Its axis must start at $0$",
       "r": "The bar heights then match the amounts.",
       "m": "R1",
       "rules": [
        [
         "Fair bar graph",
         "the axis starts at $0$ and the bars have equal widths",
         "start the sales axis at $0$"
        ]
       ],
       "y": "The eye compares the sizes of bars, so the sizes must be in step with the amounts."
      },
      {
       "f": "[[bars 520 540 | Ours Theirs | top 600 | yl sales | vals]]",
       "c": ""
      },
      {
       "k": "In the fair graph the two bars look nearly the same height."
      }
     ],
     "ans": "A bar graph starting at $0$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Explain why the graph above is misleading.",
     "sol": [
      {
       "p": "Compare how different the bars look with how different the numbers are."
      },
      {
       "w": "The axis starts at $500$, not $0$",
       "r": "Look at the scale.",
       "m": "M1"
      },
      {
       "w": "One bar looks twice as tall although its sales are only about $4\\%$ higher",
       "r": "Compare the look with the numbers.",
       "m": "R1",
       "rules": [
        [
         "Percent increase",
         "$\\dfrac{\\text{new} - \\text{old}}{\\text{old}} \\times 100$",
         "from $520$ to $540$"
        ]
       ],
       "y": "A change means more or less depending on the size it started from."
      },
      {
       "k": "Above $500$ the bars show $20$ and $40$."
      }
     ],
     "ans": "The broken axis exaggerates the difference"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e9-a-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "A growing plant",
   "stem": "A plant's height $y$ cm is measured after $x$ weeks. A line of fit passes through $(1, 8)$ and $(5, 20)$.\n\n[[plot 0 7 0 28 | fn 3*x+5 ; 0 6 | dots 1,8 2,11.4 3,13.5 4,17.3 5,20 | xl weeks | yl height (cm)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the equation of the line.",
     "sol": [
      {
       "p": "Two points on the line give the slope, and then the intercept."
      },
      {
       "f": "[[plot 0 7 0 28 | fn 3*x+5 ; 0 6 | slope 1,8 5,20 | pt 1,8 nw (1, 8) | pt 5,20 nw (5, 20) | xl weeks | yl height (cm)]]",
       "c": ""
      },
      {
       "w": "Slope $= \\dfrac{20 - 8}{5 - 1} = 3$",
       "r": "Find the slope from the two points.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "points $(1, 8)$ and $(5, 20)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$y = 3x + 5$",
       "r": "The $y$-intercept is $8 - 3(1) = 5$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "slope $3$, intercept $5$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At week $5$ the equation gives $20$ cm."
      }
     ],
     "ans": "$y = 3x + 5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What do the slope and the $y$-intercept tell you about the plant?",
     "sol": [
      {
       "p": "The slope is a change per week, and the intercept is the value before any weeks pass."
      },
      {
       "w": "It grows about $3$ cm each week",
       "r": "Explain the slope.",
       "m": "A1"
      },
      {
       "w": "It was about $5$ cm tall at the start",
       "r": "Explain the value at $x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$3$ is the rate and $5$ the start"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "After $2$ weeks that gives $11$ cm, near the measured $11.4$ cm."
      }
     ],
     "ans": "$3$ cm per week, starting near $5$ cm"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The line predicts $161$ cm after $52$ weeks. Should you trust this? Explain.",
     "sol": [
      {
       "p": "Compare the week asked about with the weeks that were measured."
      },
      {
       "w": "$52$ weeks is far beyond the data, which stop at $5$ weeks",
       "r": "Compare with the data you have.",
       "m": "M1"
      },
      {
       "w": "No, the plant may not keep growing at the same rate",
       "r": "State why the prediction is weak.",
       "m": "R1",
       "rules": [
        [
         "Line of fit predictions",
         "trust them inside the range of the data; far outside it the trend may change",
         "$52$ is more than ten times $5$"
        ]
       ],
       "y": "The line is built only from what was measured, so beyond that nothing supports it."
      },
      {
       "k": "A young plant often slows down as it matures."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "e9-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Sport and sleep",
   "stem": "A survey asked students whether they play a sport and whether they sleep at least $8$ hours.\n\n| ¦ 8 h or more ¦ Under 8 h ¦ Total\n| Sport ¦ 36 ¦ 12 ¦ 48\n| No sport ¦ 14 ¦ 18 ¦ 32",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "For each row, find the percent who sleep at least $8$ hours. Round to the nearest percent.",
     "sol": [
      {
       "p": "Each row is its own group, so divide by the row total."
      },
      {
       "w": "Sport: $\\dfrac{36}{48} = 75\\%$",
       "r": "Divide by the row total.",
       "m": "A1",
       "rules": [
        [
         "Relative frequency",
         "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
         "$36$ of the $48$ sport students"
        ]
       ],
       "y": "Counting per $100$ puts groups of different sizes on equal terms."
      },
      {
       "w": "No sport: $\\dfrac{14}{32} \\approx 44\\%$",
       "r": "Do the same for the second row.",
       "m": "A1"
      },
      {
       "k": "Three quarters of $48$ is $36$, and half of $32$ would be $16$."
      }
     ],
     "ans": "$75\\%$ and $44\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is there an association between playing a sport and sleep? Explain.",
     "sol": [
      {
       "p": "An association shows when the two groups have clearly different percents."
      },
      {
       "w": "The two percents are very different",
       "r": "Compare the rows.",
       "m": "M1"
      },
      {
       "w": "Yes, students who play a sport are more likely to sleep at least $8$ hours",
       "r": "State the association, not a cause.",
       "m": "R1",
       "rules": [
        [
         "Association and cause",
         "an association alone does not show that one quantity causes the other",
         "say \"more likely\", not \"because\""
        ]
       ],
       "y": "A third thing can push both quantities the same way, with no link between the two themselves."
      },
      {
       "k": "With no association both rows would show about the same percent."
      }
     ],
     "ans": "Yes"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Name a display to compare the two percents, and say why it suits them.",
     "sol": [
      {
       "p": "Pick a graph that puts two percents side by side."
      },
      {
       "w": "A bar graph",
       "r": "It shows one bar for each group.",
       "m": "A1",
       "rules": [
        [
         "Fair bar graph",
         "the axis starts at $0$ and the bars have equal widths",
         "both bars are measured from $0$"
        ]
       ],
       "y": "The eye compares the sizes of bars, so the sizes must be in step with the amounts."
      },
      {
       "w": "The heights can be compared directly",
       "r": "Say what the display makes easy.",
       "m": "R1"
      },
      {
       "f": "[[bars 75 44 | Sport No_sport | yl sleep 8 h or more (%) | top 100 | vals]]",
       "c": ""
      },
      {
       "k": "A circle graph would not work, because $75\\%$ and $44\\%$ are not parts of one total."
      }
     ],
     "ans": "A bar graph"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    4
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "e9-b-s-m1",
   "type": "mcq",
   "kind": "Clusters and gaps",
   "stem": "Which statement describes the scatter plot?\n\n[[plot 0 10 0 10 | dots 1,2 1.5,2.8 2,2.2 2.4,3.1 7,7.8 7.6,8.6 8.2,7.6 8.8,8.4]]",
   "opts": [
    {
     "t": "It has no pattern at all",
     "fb": "The two groups are a clear pattern.",
     "ok": false,
     "y": "Saw two groups and concluded there was no pattern."
    },
    {
     "t": "It shows a negative association",
     "fb": "The values rise from left to right.",
     "ok": false,
     "y": "Read a falling trend where the values go up."
    },
    {
     "t": "It has two clusters with a gap between them",
     "fb": "The points form two separate groups.",
     "ok": true
    },
    {
     "t": "It has one outlier",
     "fb": "No single point stands alone.",
     "ok": false,
     "y": "Looked for a lone point where there are none."
    }
   ],
   "sol": [
    {
     "p": "Look for bunches of points and for empty space between them."
    },
    {
     "w": "Four points lie near $x = 2$ and four near $x = 8$",
     "r": "Look for groups."
    },
    {
     "w": "No points lie between $x = 3$ and $x = 7$",
     "r": "That empty space is a gap."
    },
    {
     "k": "The two groups hold $4 + 4$ points, which is all of them."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e9-b-s-m2",
   "type": "mcq",
   "kind": "Work backwards",
   "stem": "A line of fit is $y = -2x + 30$. For which $x$ does it predict $y = 12$?",
   "opts": [
    {
     "t": "$9$",
     "fb": "$-2 \\cdot 9 + 30 = 12$.",
     "ok": true
    },
    {
     "t": "$21$",
     "fb": "Divide by $-2$, not by $-1$.",
     "ok": false,
     "y": "Dropped the $2$ and kept only the sign change."
    },
    {
     "t": "$-9$",
     "fb": "A negative divided by a negative is positive.",
     "ok": false,
     "y": "Lost a minus sign when dividing."
    },
    {
     "t": "$6$",
     "fb": "That is $12 \\div 2$. Subtract $30$ first.",
     "ok": false,
     "y": "Divided $12$ by $2$ without removing the $30$ first."
    }
   ],
   "sol": [
    {
     "p": "Now $y$ is given. Undo the adding, then the multiplying."
    },
    {
     "f": "[[plot 0 16 0 34 | fn -2*x+30 | guide 9,0 9,12 | guide 0,12 9,12 | pt 9,12 ne (?, 12)]]",
     "c": "Start at $12$ on the $y$-axis and go across to the line."
    },
    {
     "w": "$-2x + 30 = 12$",
     "r": "Set the line equal to $12$."
    },
    {
     "w": "$-2x = -18$, so $x = 9$",
     "r": "Subtract $30$, then divide by $-2$."
    },
    {
     "k": "Start at $30$ and take away $2$ nine times."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e9-b-s-m3",
   "type": "mcq",
   "kind": "Missing value",
   "stem": "The table shows $80$ students. One value is missing.\n\n| ¦ Bus ¦ Car\n| Grade 7 ¦ 23 ¦ 17\n| Grade 8 ¦ ? ¦ 12",
   "opts": [
    {
     "t": "$18$",
     "fb": "Subtract all three known values from $80$.",
     "ok": false,
     "y": "Left one known value out of the subtraction."
    },
    {
     "t": "$40$",
     "fb": "That is the Grade 7 total.",
     "ok": false,
     "y": "Added a row and gave that total."
    },
    {
     "t": "$68$",
     "fb": "That is every value except the car column of Grade 8.",
     "ok": false,
     "y": "Stopped before taking the sum away from $80$."
    },
    {
     "t": "$28$",
     "fb": "$80 - 23 - 17 - 12 = 28$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The four cells make up all $80$ students."
    },
    {
     "w": "$80 - (23 + 17 + 12) = 28$",
     "r": "Take the known values from the total.",
     "rules": [
      [
       "Two-way table totals",
       "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
       "grand total $80$"
      ]
     ],
     "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
    },
    {
     "k": "With $28$ in place, the rows are $40$ and $40$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e9-b-s-m4",
   "type": "mcq",
   "kind": "Wrong choice",
   "stem": "A circle graph is a poor choice for which of these?",
   "opts": [
    {
     "t": "the fraction of a day spent on each activity",
     "fb": "These are parts of one day.",
     "ok": false,
     "y": "Missed that the hours of a day form one whole."
    },
    {
     "t": "the share of students who choose each sport",
     "fb": "These are parts of one group.",
     "ok": false,
     "y": "Missed that each student's choice is a share of one group."
    },
    {
     "t": "the temperature at noon on each day of a week",
     "fb": "These values are not parts of one whole.",
     "ok": true
    },
    {
     "t": "how a monthly budget is spent",
     "fb": "These are parts of one budget.",
     "ok": false,
     "y": "Treated the parts of a budget as if they were not one total."
    }
   ],
   "sol": [
    {
     "p": "A circle graph needs values that add to one meaningful total. Find the set that does not."
    },
    {
     "f": "[[plot 0 8 0 40 | dots 1,28 2,30 3,27 4,31 5,33 6,32 7,29 | xl day | yl temperature (°C)]]",
     "c": "Each value is separate. They do not add to a meaningful total."
    },
    {
     "w": "A circle graph needs parts of one whole",
     "r": "Ask whether the values add to one total.",
     "rules": [
      [
       "Choosing a display",
       "parts of a whole: circle graph; change over time: line graph; two numbers for each item: scatter plot",
       "adding noon temperatures means nothing"
      ]
     ],
     "y": "Each graph makes one kind of comparison easy to see, so match it to the question."
    },
    {
     "k": "A sum of seven temperatures is not a quantity anyone uses."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e9-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Read the plot",
   "stem": "The scatter plot shows the age $x$ of $8$ phones and their resale value $y$, in thousands of baht.\n\n[[plot 0 8 0 20 | dots 1,17 2,14.5 2,15.5 3,12 4,10 5,8 6,6.5 6,17 | xl age (years) | yl value (thousand baht)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "One phone does not follow the pattern. Give its age and value, and say what kind of point it is.",
     "sol": [
      {
       "p": "Find the point that sits apart from the falling trend and read both coordinates."
      },
      {
       "w": "$6$ years old, worth $17\\,000$ baht",
       "r": "Find the point far from the others.",
       "m": "A1"
      },
      {
       "w": "It is an outlier",
       "r": "Name the point.",
       "m": "A1",
       "rules": [
        [
         "Outlier",
         "a point that lies far from the pattern of the others",
         "high value for its age"
        ]
       ],
       "y": "One unusual point can be spotted only by comparing it with where the rest lie."
      },
      {
       "k": "The other six-year-old phone is worth only $6500$ baht."
      }
     ],
     "ans": "$(6, 17)$, an outlier"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Describe the association shown by the other seven phones.",
     "sol": [
      {
       "p": "Set the outlier aside and follow the other points from left to right."
      },
      {
       "w": "As the age goes up, the value goes down",
       "r": "Ignore the outlier and compare the two values.",
       "m": "M1"
      },
      {
       "w": "Negative, linear association",
       "r": "Name the direction and the shape.",
       "m": "A1",
       "rules": [
        [
         "Association",
         "positive: $y$ tends to rise as $x$ rises; negative: $y$ tends to fall",
         "value falls as age rises"
        ]
       ],
       "y": "Reading the cloud of points from left to right shows which way the second quantity drifts."
      },
      {
       "k": "From $1$ year to $6$ years the value drops from $17$ to $6.5$ thousand."
      }
     ],
     "ans": "Negative linear association"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e9-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Phone battery",
   "stem": "A line of fit for the hours $x$ of video watched and the battery charge $y$ percent is $y = -8x + 96$.\n\n[[plot 0 12 0 100 | fn -8*x+96 | dots 1,89 2,79 4,65 5,55 7,41 9,23 | xl hours of video | yl battery (%)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What do the slope and the $y$-intercept mean?",
     "sol": [
      {
       "p": "The slope is the change each hour, and the intercept is the charge before watching starts."
      },
      {
       "w": "The charge falls about $8\\%$ each hour",
       "r": "Explain the slope.",
       "m": "A1"
      },
      {
       "w": "The battery started at about $96\\%$",
       "r": "Explain the value at $x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "slope $-8$, intercept $96$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "After $2$ hours the line gives $80\\%$, near the point at $79\\%$."
      }
     ],
     "ans": "Falls $8\\%$ per hour from $96\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "After how many hours does the line predict a charge of $20\\%$?",
     "sol": [
      {
       "p": "The charge is given, so solve for the hours."
      },
      {
       "f": "[[plot 0 13 0 110 | fn -8*x+96 ; 0 12 | guide 9.5,0 9.5,20 | guide 0,20 9.5,20 | pt 9.5,20 ne (?, 20) | xl hours of video | yl battery (%)]]",
       "c": ""
      },
      {
       "w": "$-8x + 96 = 20$",
       "r": "Set the line equal to $20$.",
       "m": "M1"
      },
      {
       "w": "$x = 9.5$ hours",
       "r": "Subtract $96$, then divide by $-8$.",
       "m": "A1"
      },
      {
       "k": "$9.5$ hours at $8\\%$ an hour uses $76\\%$ of the battery."
      }
     ],
     "ans": "$9.5$ hours"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e9-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Make the table",
   "stem": "In a group of $50$ students, $30$ play an instrument. Of those, $21$ sing in a choir. Of the others, $5$ sing in a choir.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Make a two-way table with totals.",
     "sol": [
      {
       "p": "Split the $50$ students by instrument first, then by choir."
      },
      {
       "w": "Instrument and choir: $21$; instrument and no choir: $30 - 21 = 9$",
       "r": "Fill in the players.",
       "m": "M1"
      },
      {
       "w": "No instrument and choir: $5$; neither: $20 - 5 = 15$",
       "r": "There are $50 - 30 = 20$ others.",
       "m": "A1"
      },
      {
       "w": "Choir total $26$, no choir total $24$",
       "r": "Add the columns.",
       "m": "A1",
       "rules": [
        [
         "Two-way table totals",
         "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
         "rows of $30$ and $20$"
        ]
       ],
       "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
      },
      {
       "k": "The two column totals give $26 + 24 = 50$."
      }
     ],
     "ans": "$21, 9, 5, 15$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is singing in a choir associated with playing an instrument? Explain.",
     "sol": [
      {
       "p": "Compare the choir percent for players with the choir percent for the others."
      },
      {
       "f": "[[bars 70 25 | instrument no_instrument | yl Percent in the choir | vals]]",
       "c": ""
      },
      {
       "w": "$\\dfrac{21}{30} = 70\\%$ and $\\dfrac{5}{20} = 25\\%$",
       "r": "Compare the percent in choir for each group.",
       "m": "M1",
       "rules": [
        [
         "Relative frequency",
         "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
         "group totals $30$ and $20$"
        ]
       ],
       "y": "Counting per $100$ puts groups of different sizes on equal terms."
      },
      {
       "w": "Yes, students who play are much more likely to sing in a choir",
       "r": "State the association.",
       "m": "R1",
       "rules": [
        [
         "Association and cause",
         "an association alone does not show that one quantity causes the other",
         "this does not say which leads to which"
        ]
       ],
       "y": "A third thing can push both quantities the same way, with no link between the two themselves."
      },
      {
       "k": "A difference of $45$ percentage points is large."
      }
     ],
     "ans": "Yes"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e9-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Unequal intervals",
   "stem": "A histogram shows the ages of members of a club.\n\n[[bars 6 8 24 | 10–14 15–19 20–39 | yl members]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Which kind of display is this, and why does it suit ages?",
     "sol": [
      {
       "p": "The bars cover ranges of ages rather than single values."
      },
      {
       "w": "A histogram",
       "r": "It counts values in intervals.",
       "m": "A1"
      },
      {
       "w": "Ages are numbers that can be grouped into ranges",
       "r": "Say why grouping suits them.",
       "m": "R1"
      },
      {
       "k": "The labels are ranges such as $10$ to $14$."
      }
     ],
     "ans": "A histogram"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Explain why this one is misleading.",
     "sol": [
      {
       "p": "Compare how many ages each bar covers."
      },
      {
       "w": "The last interval covers $20$ years but the others cover $5$",
       "r": "Compare the widths of the intervals.",
       "m": "M1"
      },
      {
       "w": "It makes the older group look much larger than it would with equal intervals",
       "r": "Say what the reader may think.",
       "m": "R1",
       "rules": [
        [
         "Fair bar graph",
         "the axis starts at $0$ and the bars have equal widths",
         "bars of equal width stand for equal ranges"
        ]
       ],
       "y": "The eye compares the sizes of bars, so the sizes must be in step with the amounts."
      },
      {
       "k": "Split into four ranges, those $24$ members would average $6$ in each."
      }
     ],
     "ans": "The intervals are not equal"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e9-b-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "Saving money",
   "stem": "Noor's savings $y$ baht after $x$ weeks are shown with a line of fit.\n\n[[plot 0 10 0 200 | fn 15*x+30 ; 0 8 | dots 1,47 2,58 3,76 4,88 5,107 6,120 | pt 0,30 se (0, 30) | pt 6,120 nw (6, 120) | xl weeks | yl savings (baht)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Use the two labeled points to write the equation of the line.",
     "sol": [
      {
       "p": "Both points are labelled, and one of them is on the vertical axis."
      },
      {
       "f": "[[plot 0 10 0 200 | step 2 40 | fn 15*x+30 | slope 0,30 6,120 | pt 0,30 nw (0, 30) | pt 6,120 nw (6, 120) | xl weeks | yl savings (baht)]]",
       "c": ""
      },
      {
       "w": "Slope $= \\dfrac{120 - 30}{6 - 0} = 15$",
       "r": "Find the slope from the two points.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "points $(0, 30)$ and $(6, 120)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$y = 15x + 30$",
       "r": "The $y$-intercept is $30$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "slope $15$, intercept $30$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "Six weeks of $15$ baht added to $30$ baht makes $120$."
      }
     ],
     "ans": "$y = 15x + 30$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "After how many weeks does the line predict savings of $165$ baht?",
     "sol": [
      {
       "p": "Set the savings equal to $165$ and solve for the weeks."
      },
      {
       "f": "[[plot 0 11 0 210 | fn 15*x+30 | guide 9,0 9,165 | guide 0,165 9,165 | pt 9,165 nw (?, 165) | xl weeks | yl savings (baht)]]",
       "c": ""
      },
      {
       "w": "$15x + 30 = 165$",
       "r": "Set the line equal to $165$.",
       "m": "M1"
      },
      {
       "w": "$x = 9$",
       "r": "Subtract $30$, then divide by $15$.",
       "m": "A1"
      },
      {
       "k": "Week $9$ is three weeks after $120$ baht, and $120 + 45 = 165$."
      }
     ],
     "ans": "$9$ weeks"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Why is a prediction for week $4.5$ safer than one for week $40$?",
     "sol": [
      {
       "p": "One week is among those measured and the other is far beyond them."
      },
      {
       "w": "Week $4.5$ lies inside the data, but week $40$ is far outside",
       "r": "Compare with the weeks measured.",
       "m": "M1"
      },
      {
       "w": "The saving pattern may change over a long time",
       "r": "Say what could go wrong.",
       "m": "R1",
       "rules": [
        [
         "Line of fit predictions",
         "trust them inside the range of the data; far outside it the trend may change",
         "the data run from week $1$ to week $6$"
        ]
       ],
       "y": "The line is built only from what was measured, so beyond that nothing supports it."
      },
      {
       "k": "Week $40$ assumes that Noor saves without a break for most of a year."
      }
     ],
     "ans": "Week $4.5$ is within the data"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "e9-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Getting to school",
   "stem": "A school asks $200$ students how they travel. $60\\%$ take the bus and the rest walk. Of the bus riders, $30$ were late at least once. Of the walkers, $4$ were late at least once.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Make a two-way table of travel and lateness.",
     "sol": [
      {
       "p": "Turn the percent into a number of students, then split each travel group by lateness."
      },
      {
       "w": "Bus: $0.6 \\times 200 = 120$, so walk: $80$",
       "r": "Turn the percent into students.",
       "m": "M1",
       "rules": [
        [
         "Relative frequency",
         "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
         "$60\\%$ of $200$"
        ]
       ],
       "y": "Counting per $100$ puts groups of different sizes on equal terms."
      },
      {
       "w": "Bus: $30$ late and $90$ not late",
       "r": "Subtract within the bus riders.",
       "m": "A1"
      },
      {
       "w": "Walk: $4$ late and $76$ not late",
       "r": "Subtract within the walkers.",
       "m": "A1",
       "rules": [
        [
         "Two-way table totals",
         "each row total and column total is the sum of its cells, and both sets of totals add to the grand total",
         "rows of $120$ and $80$"
        ]
       ],
       "y": "Every person sits in exactly one cell, so counting by rows or by columns counts everyone once."
      },
      {
       "k": "The four cells add to $30 + 90 + 4 + 76 = 200$."
      }
     ],
     "ans": "Bus $30, 90$; walk $4, 76$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What percent of bus riders were late?",
     "sol": [
      {
       "p": "The group is the bus riders only."
      },
      {
       "w": "$\\dfrac{30}{120} = 25\\%$",
       "r": "Divide by the number of bus riders.",
       "m": "A1",
       "rules": [
        [
         "Relative frequency",
         "$\\text{percent} = \\dfrac{\\text{part}}{\\text{group total}} \\times 100$",
         "part $30$, group $120$"
        ]
       ],
       "y": "Counting per $100$ puts groups of different sizes on equal terms."
      },
      {
       "k": "One rider in every four was late."
      }
     ],
     "ans": "$25\\%$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Name a display that shows the split between bus and walking, and say why.",
     "sol": [
      {
       "p": "Ask what the split is: two parts that together make everyone."
      },
      {
       "w": "A circle graph",
       "r": "It shows parts of one whole.",
       "m": "A1",
       "rules": [
        [
         "Choosing a display",
         "parts of a whole: circle graph; change over time: line graph; two numbers for each item: scatter plot",
         "bus and walk make up the school sample"
        ]
       ],
       "y": "Each graph makes one kind of comparison easy to see, so match it to the question."
      },
      {
       "w": "The two groups together make up all $200$ students",
       "r": "Explain why it fits.",
       "m": "R1"
      },
      {
       "f": "[[bars 120 80 | Bus Walk | yl students | vals]]",
       "c": "A bar graph of the two counts would also work."
      },
      {
       "k": "In a circle graph the bus sector would be a bit more than half."
      }
     ],
     "ans": "A circle graph or a bar graph"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    4
   ],
   "calc": true
  }
 ]
};
