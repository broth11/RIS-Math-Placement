window.UNITS=window.UNITS||{};
window.UNITS.s3={
 "id": "s3",
 "no": 3,
 "title": "Analyzing Data for One Variable",
 "pages": [
  {
   "n": 1,
   "title": "Percentiles and z-scores",
   "skills": "3.1",
   "topic": "Position",
   "uses": [],
   "goal": "Describe where a value stands in its distribution with a percentile and with a $z$-score.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s3-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Nam's journey to school is at the 80th percentile of journey times in the class. What does this mean?",
     "opts": [
      {
       "t": "About $80\\%$ of the class have a journey as long as Nam's or shorter.",
       "fb": "A percentile counts the values at or below.",
       "ok": true
      },
      {
       "t": "Nam's journey takes $80$ minutes.",
       "fb": "A percentile is a position, not a time.",
       "ok": false,
       "y": "Read the percentile in the units of the data."
      },
      {
       "t": "Nam's journey is $80\\%$ of the longest one.",
       "fb": "Nothing is compared with the longest journey.",
       "ok": false,
       "y": "Took the percentile as a fraction of the largest value."
      },
      {
       "t": "About $80\\%$ of the class have a longer journey.",
       "fb": "Check which side a percentile counts.",
       "ok": false,
       "y": "Counted the values above instead of those at or below."
      }
     ],
     "sol": [
      {
       "p": "A percentile compares one person with the group, so ask what is being counted and on which side."
      },
      {
       "f": "[[density 0 10 0 | skew r | under 0 5.1 80% | mark 5.1 Nam | noticks | xl Journey time]]",
       "c": "The shaded area holds the journeys at or below Nam's."
      },
      {
       "w": "$80\\%$ of the values are at or below Nam's",
       "r": "Put the meaning of the percentile into the context.",
       "rules": [
        [
         "Percentile",
         "the percent of the data values that are at or below a value",
         ""
        ]
       ],
       "y": "It gives a position among the others, so it needs only a count and not the size of the values."
      },
      {
       "k": "The other $20\\%$ of the class travel for longer, which fits a journey on the long side."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Scores on a quiz have mean $62$ and standard deviation $8$. Mint's $z$-score is $-0.5$. What is Mint's score?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$66$",
       "fb": "Look at the sign of the $z$-score.",
       "ok": false,
       "y": "Moved up from the mean although $z$ is negative."
      },
      {
       "t": "$54$",
       "fb": "That is a full standard deviation below.",
       "ok": false,
       "y": "Went down $1$ standard deviation, not half of one."
      },
      {
       "t": "$58$",
       "fb": "Half a standard deviation is $4$ points.",
       "ok": true
      },
      {
       "t": "$61.5$",
       "fb": "A $z$-score is not measured in points.",
       "ok": false,
       "y": "Added $-0.5$ points instead of $-0.5$ standard deviations."
      }
     ],
     "sol": [
      {
       "p": "The $z$-score says how many standard deviations to move from the mean, and its sign gives the direction."
      },
      {
       "f": "[[density 38 86 8 | n 62 8 | mark 58 $z=-0.5$ | z 62 8 | noticks]]",
       "c": "Mint is halfway between the mean and one standard deviation below it."
      },
      {
       "w": "$x = 62 + (-0.5)(8) = 58$",
       "r": "Move half of a standard deviation down from the mean.",
       "rules": [
        [
         "Value from a z-score",
         "$x = \\mu + z\\sigma$",
         "$\\mu = 62$, $z = -0.5$, $\\sigma = 8$"
        ]
       ],
       "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
      },
      {
       "k": "Going back, $\\dfrac{58 - 62}{8} = -0.5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p1-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Ploy scored $74$ in Biology and $68$ in History. You want to know in which subject Ploy did better compared with the class. What do you find first?",
     "opts": [
      {
       "t": "The difference $74 - 68$",
       "fb": "The two classes may have different averages.",
       "ok": false,
       "y": "Compared raw scores from two different distributions."
      },
      {
       "t": "The percent of marks lost in each subject",
       "fb": "This still ignores how the class did.",
       "ok": false,
       "y": "Used the total marks, which say nothing about the other students."
      },
      {
       "t": "The mean of $74$ and $68$",
       "fb": "This does not compare them with anyone.",
       "ok": false,
       "y": "Averaged the results instead of placing each in its class."
      },
      {
       "t": "The $z$-score of each result in its own class",
       "fb": "This puts both results on the same scale.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "\"Compared with the class\" asks for a position in a group, not for a number of points."
      },
      {
       "w": "$z = \\dfrac{x - \\mu}{\\sigma}$ for each subject",
       "r": "Use each class's own mean and standard deviation.",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         ""
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "The larger $z$-score is the better result compared with the class",
       "r": "Compare the two positions."
      },
      {
       "k": "If Biology had mean $80$ and History had mean $60$, the lower mark of $68$ would be the better result."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A teacher changes the heights of all $32$ students in a class to $z$-scores. What are the mean and the standard deviation of the $32$ $z$-scores?",
     "opts": [
      {
       "t": "Mean $0$ and standard deviation $1$",
       "fb": "This is true for any set of data.",
       "ok": true
      },
      {
       "t": "They depend on the heights",
       "fb": "The change to $z$-scores removes the original center and spread.",
       "ok": false,
       "y": "Did not see that subtracting and dividing cancel the original values."
      },
      {
       "t": "Mean $32$ and standard deviation $1$",
       "fb": "The number of students is not a center.",
       "ok": false,
       "y": "Used the number of values as the mean."
      },
      {
       "t": "Mean $1$ and standard deviation $0$",
       "fb": "A standard deviation of $0$ would make all heights equal.",
       "ok": false,
       "y": "Swapped the two values."
      }
     ],
     "sol": [
      {
       "p": "Follow what happens to the center and to the spread in the $z$-score formula."
      },
      {
       "w": "$\\dfrac{\\mu - \\mu}{\\sigma} = 0$",
       "r": "Put the mean height into the formula.",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = \\mu$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "The spread is divided by itself, so it becomes $1$",
       "r": "Every distance from the mean is divided by $\\sigma$.",
       "rules": [
        [
         "Mean and SD of z-scores",
         "a full set of $z$-scores has mean $0$ and standard deviation $1$",
         ""
        ]
       ],
       "y": "Subtracting the mean moves the center to $0$, and dividing by the standard deviation makes it the unit of length."
      },
      {
       "k": "For the data $1, 3$ the mean is $2$ and $\\sigma = 1$, so the $z$-scores are $-1$ and $1$, centered at $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p1-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The dotplot shows how many hours of sport $20$ students did last week. What is the percentile of the student who did $6$ hours?\n\n[[dotplot 0 10 1 | 1x2 2x3 3x5 4x4 5x2 6 7x2 9 | xl Sport last week (hours)]]",
     "opts": [
      {
       "t": "80th",
       "fb": "Count the student at $6$ hours too.",
       "ok": false,
       "y": "Left out the value itself and counted only those below."
      },
      {
       "t": "15th",
       "fb": "These are the students above $6$ hours.",
       "ok": false,
       "y": "Counted the wrong side."
      },
      {
       "t": "85th",
       "fb": "$17$ of the $20$ students did $6$ hours or less.",
       "ok": true
      },
      {
       "t": "60th",
       "fb": "A percentile is not the value divided by the largest scale number.",
       "ok": false,
       "y": "Used $6$ out of $10$ hours."
      }
     ],
     "sol": [
      {
       "p": "Count the dots at or to the left of $6$, then write the count as a percent of all the dots."
      },
      {
       "w": "$2 + 3 + 5 + 4 + 2 + 1 = 17$",
       "r": "Add the dots from $1$ hour up to $6$ hours."
      },
      {
       "w": "$\\dfrac{17}{20} = 85\\%$",
       "r": "Divide by the number of students.",
       "rules": [
        [
         "Percentile",
         "the percent of the data values that are at or below a value",
         ""
        ]
       ],
       "y": "It gives a position among the others, so it needs only a count and not the size of the values."
      },
      {
       "k": "Three dots are above $6$ hours, and $3$ out of $20$ is $15\\%$, which leaves $85\\%$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Delivery times",
     "stem": "The delivery times of a noodle shop have mean $34$ minutes and standard deviation $6$ minutes.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the $z$-score of a delivery that took $43$ minutes.",
       "sol": [
        {
         "p": "Find how far $43$ is from the mean, then count that distance in standard deviations."
        },
        {
         "w": "$z = \\dfrac{43 - 34}{6}$",
         "r": "Put the time, the mean and the standard deviation into the formula.",
         "m": "M1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           "$x = 43$, $\\mu = 34$, $\\sigma = 6$"
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "w": "$= 1.5$",
         "r": "Divide the $9$ minutes by $6$.",
         "m": "A1"
        },
        {
         "k": "One standard deviation up is $40$ minutes and two is $46$, so $43$ is halfway between."
        }
       ],
       "ans": "$1.5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Say what this $z$-score means in this context.",
       "sol": [
        {
         "p": "A full answer names the distance, its unit, its direction and what it is measured from."
        },
        {
         "w": "The delivery took $1.5$ standard deviations longer than the mean delivery time",
         "r": "Write the number, the unit, the side and the context.",
         "m": "A1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           ""
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "k": "The sign is positive, which matches a time longer than $34$ minutes."
        }
       ],
       "ans": "It took $1.5$ standard deviations longer than the mean time"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Another delivery has a $z$-score of $-2$. How long did it take?",
       "sol": [
        {
         "p": "This time the position is known, so start at the mean and move two steps down."
        },
        {
         "f": "[[density 16 52 6 | n 34 6 | mark 22 | z 34 6 | xl Delivery time (minutes)]]",
         "c": "Two steps of $6$ minutes to the left of the mean."
        },
        {
         "w": "$x = 34 + (-2)(6)$",
         "r": "Move $2$ standard deviations below the mean.",
         "m": "M1",
         "rules": [
          [
           "Value from a z-score",
           "$x = \\mu + z\\sigma$",
           "$\\mu = 34$, $z = -2$, $\\sigma = 6$"
          ]
         ],
         "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
        },
        {
         "w": "$= 22$ minutes",
         "r": "Subtract $12$ from $34$.",
         "m": "A1"
        },
        {
         "k": "Its $z$-score is $\\dfrac{22 - 34}{6} = -2$."
        }
       ],
       "ans": "$22$ minutes"
      }
     ],
     "marks": 5
    },
    {
     "id": "s3-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Books in a year",
     "stem": "The dotplot shows how many books each of $25$ students read last year.\n\n[[dotplot 0 14 1 | 1x2 2x3 3x4 4x5 5x4 6x3 7x2 9 13 | xl Books read]]\n\nGive rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the percentile of a student who read $5$ books.",
       "sol": [
        {
         "p": "The word \"percentile\" means at or below, so include all the dots at $5$."
        },
        {
         "w": "$2 + 3 + 4 + 5 + 4 = 18$",
         "r": "Count the students who read $5$ books or fewer.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{18}{25} = 0.72$, the 72nd percentile",
         "r": "Write the count as a percent of all $25$ students.",
         "m": "A1",
         "rules": [
          [
           "Percentile",
           "the percent of the data values that are at or below a value",
           ""
          ]
         ],
         "y": "It gives a position among the others, so it needs only a count and not the size of the values."
        },
        {
         "k": "Seven students read more than $5$ books, and $7$ out of $25$ is $28\\%$."
        }
       ],
       "ans": "72nd percentile"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Lek is at the 92nd percentile. How many books did Lek read?",
       "sol": [
        {
         "p": "Turn the percent back into a number of students, then count along the dots."
        },
        {
         "w": "$0.92 \\times 25 = 23$",
         "r": "Find how many students are at or below Lek.",
         "m": "M1",
         "rules": [
          [
           "Percentile",
           "the percent of the data values that are at or below a value",
           ""
          ]
         ],
         "y": "It gives a position among the others, so it needs only a count and not the size of the values."
        },
        {
         "w": "$7$ books",
         "r": "The 23rd dot from the left is at $7$.",
         "m": "A1"
        },
        {
         "k": "Only two students are above Lek, at $9$ and $13$ books."
        }
       ],
       "ans": "$7$ books"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The mean is $4.56$ books and the standard deviation is $2.63$ books. Is the student who read $13$ books more than $3$ standard deviations above the mean? Show your working.",
       "sol": [
        {
         "p": "Standardize $13$ and compare the result with $3$."
        },
        {
         "w": "$z = \\dfrac{13 - 4.56}{2.63} = 3.21$ $(3.20912\\ldots)$",
         "r": "Count the distance in standard deviations.",
         "m": "M1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           "$x = 13$, $\\mu = 4.56$, $\\sigma = 2.63$"
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "w": "Yes, because $3.21 > 3$",
         "r": "Compare the $z$-score with $3$.",
         "m": "R1"
        },
        {
         "k": "The mark for $3$ standard deviations is $4.56 + 3(2.63) = 12.45$ books, and $13$ is past it."
        }
       ],
       "ans": "Yes, $z = 3.21$"
      }
     ],
     "marks": 6
    },
    {
     "id": "s3-p1-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Swim or run",
     "stem": "Fah competes in a $100$ m swim and a $5$ km run. In both, a lower time is better.\n\n| Event ¦ Fah's time ¦ Mean of all athletes ¦ Standard deviation\n| Swim (seconds) ¦ $71$ ¦ $80$ ¦ $6$\n| Run (minutes) ¦ $22.8$ ¦ $25.2$ ¦ $2$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the $z$-score of each of Fah's times.",
       "sol": [
        {
         "p": "The events use different units, so work out each position inside its own event."
        },
        {
         "w": "$z = \\dfrac{71 - 80}{6}$",
         "r": "Standardize the swim time with the swim mean and standard deviation.",
         "m": "M1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           "$x = 71$, $\\mu = 80$, $\\sigma = 6$"
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "w": "$= -1.5$",
         "r": "Divide $-9$ by $6$.",
         "m": "A1"
        },
        {
         "w": "Run: $z = \\dfrac{22.8 - 25.2}{2} = -1.2$",
         "r": "Repeat with the numbers for the run.",
         "m": "A1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           "$x = 22.8$, $\\mu = 25.2$, $\\sigma = 2$"
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "k": "Both results are negative, which fits two times that beat the mean."
        }
       ],
       "ans": "Swim $-1.5$, run $-1.2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In which event did Fah do better compared with the other athletes? Explain.",
       "sol": [
        {
         "p": "Low times are good here, so decide which end of the scale is the better one before you compare."
        },
        {
         "f": "[[density -4 4 1 | n 0 1 | mark -1.5 $-1.5$ | mark -1.2 | noticks | z 0 1]]",
         "c": "Both times on one scale of $z$-scores. The swim is further to the left."
        },
        {
         "w": "$-1.5 < -1.2$",
         "r": "Compare the two positions.",
         "m": "M1"
        },
        {
         "w": "The swim: it is further below the mean, and a lower time is better",
         "r": "Say why the smaller $z$-score is the better one.",
         "m": "R1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           ""
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "k": "In the run Fah would need $25.2 - 1.5(2) = 22.2$ minutes to do as well as in the swim."
        }
       ],
       "ans": "The swim"
      }
     ],
     "marks": 5
    },
    {
     "id": "s3-p1-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Two results, one class",
     "stem": "In a class, a test score of $82$ has $z$-score $1.5$ and a test score of $61$ has $z$-score $-2$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the standard deviation and the mean of the scores.",
       "sol": [
        {
         "p": "The gap between the two scores can be counted in points and in standard deviations. Matching them gives $\\sigma$ first."
        },
        {
         "f": "[[density 55 91 6 | n 73 6 | mark 61 $z=-2$ | mark 82 $z=1.5$ | noticks | xl Test score]]",
         "c": "From $z = -2$ to $z = 1.5$ is a distance of $3.5$ standard deviations."
        },
        {
         "w": "$82 - 61 = 3.5\\sigma$",
         "r": "Write the gap in points and in standard deviations.",
         "m": "M1",
         "rules": [
          [
           "Value from a z-score",
           "$x = \\mu + z\\sigma$",
           "the gap between two values is the difference of their $z$-scores times $\\sigma$"
          ]
         ],
         "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
        },
        {
         "w": "$\\sigma = \\dfrac{21}{3.5} = 6$",
         "r": "Divide both sides by $3.5$.",
         "m": "A1"
        },
        {
         "w": "$82 = \\mu + 1.5(6)$",
         "r": "Use either score to find the mean.",
         "m": "M1",
         "rules": [
          [
           "Value from a z-score",
           "$x = \\mu + z\\sigma$",
           "$x = 82$, $z = 1.5$, $\\sigma = 6$"
          ]
         ],
         "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
        },
        {
         "w": "$\\mu = 73$",
         "r": "Subtract $9$ from both sides.",
         "m": "A1"
        },
        {
         "k": "The other score agrees: $73 - 2(6) = 61$."
        }
       ],
       "ans": "$\\sigma = 6$, $\\mu = 73$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Another class takes the same test, with mean $70$ and standard deviation $10$. A student there scores $82$. Which class gives a score of $82$ the higher position? Explain.",
       "sol": [
        {
         "p": "The score is the same, so only the center and the spread of each class matter."
        },
        {
         "w": "$z = \\dfrac{82 - 70}{10} = 1.2$",
         "r": "Find the position of $82$ in the second class.",
         "m": "M1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           "$x = 82$, $\\mu = 70$, $\\sigma = 10$"
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "w": "The first class, since $1.5 > 1.2$",
         "r": "Compare the $z$-scores.",
         "m": "R1"
        },
        {
         "k": "The second mean is lower, yet its wider spread makes $12$ points count for less."
        }
       ],
       "ans": "The first class"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A student says, \"A $z$-score of $1.5$ means the student is at the 85th percentile, whatever the data.\" Explain why this is wrong.",
       "sol": [
        {
         "p": "Ask what each measure is built from: one uses distance, the other uses counting."
        },
        {
         "w": "A $z$-score measures distance from the mean in standard deviations",
         "r": "State what the $z$-score gives.",
         "m": "R1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           ""
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "w": "The percentile depends on how many values lie below, which changes with the shape of the distribution",
         "r": "State what the percentile needs.",
         "m": "R1",
         "rules": [
          [
           "Percentile",
           "the percent of the data values that are at or below a value",
           ""
          ]
         ],
         "y": "It gives a position among the others, so it needs only a count and not the size of the values."
        },
        {
         "k": "In the data $0, 0, 0, 0, 10$ the value $10$ has $z = 2$ but nothing is above it, so shape decides the percentile."
        }
       ],
       "ans": "The percent at or below depends on the shape of the distribution"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Adding to or multiplying every value",
   "skills": "3.2",
   "topic": "Position",
   "uses": [
    1
   ],
   "goal": "Predict what happens to the center, the spread and the shape when every value is changed in the same way.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s3-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A shop raises the price of every item by $20$ baht. Which statistics of the prices change?",
     "opts": [
      {
       "t": "The mean and the median, but not the range or the standard deviation",
       "fb": "All prices slide up together.",
       "ok": true
      },
      {
       "t": "All of them",
       "fb": "Think about the gaps between the prices.",
       "ok": false,
       "y": "Assumed that any change in the values changes the spread."
      },
      {
       "t": "None of them, because every price changes equally",
       "fb": "A typical price is now higher.",
       "ok": false,
       "y": "Saw that the gaps stay the same and applied it to the center too."
      },
      {
       "t": "The range and the standard deviation, but not the mean or the median",
       "fb": "The prices are higher now.",
       "ok": false,
       "y": "Swapped the effect on center and on spread."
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
     "id": "s3-p2-m2",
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
       "t": "$20$ minutes",
       "fb": "The two changes do not add up.",
       "ok": false,
       "y": "Added $3$ for each end instead of letting them cancel."
      },
      {
       "t": "$11$ minutes",
       "fb": "Nothing is taken away.",
       "ok": false,
       "y": "Subtracted the correction from the spread."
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
     "id": "s3-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Daily temperatures in Celsius have standard deviation $5$. They are changed to Fahrenheit with $F = 1.8C + 32$. Which calculation gives the new standard deviation?",
     "opts": [
      {
       "t": "$5 + 32$",
       "fb": "The values are also multiplied.",
       "ok": false,
       "y": "Used only the constant, which is the part with no effect."
      },
      {
       "t": "$1.8^2 \\times 5$",
       "fb": "Squaring belongs to a different measure.",
       "ok": false,
       "y": "Squared the multiplier, as for a variance."
      },
      {
       "t": "$1.8 \\times 5 + 32$",
       "fb": "Adding slides the data without spreading it.",
       "ok": false,
       "y": "Treated the standard deviation like a temperature."
      },
      {
       "t": "$1.8 \\times 5$",
       "fb": "Only the multiplier stretches the spread.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Split the change into a stretch and a slide, and ask which of the two alters distances."
      },
      {
       "w": "New standard deviation $= 1.8 \\times 5 = 9$",
       "r": "Multiply the spread by $1.8$ and leave out the $32$.",
       "rules": [
        [
         "Linear change of data",
         "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
         "$a = 32$, $b = 1.8$, $s_x = 5$"
        ]
       ],
       "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
      },
      {
       "k": "Temperatures of $20^\\circ$C and $25^\\circ$C become $68^\\circ$F and $77^\\circ$F: a gap of $5$ turns into $9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The masses of some parcels are changed from kilograms to grams. What happens to the $z$-score of each parcel?",
     "opts": [
      {
       "t": "It is divided by $1000$.",
       "fb": "Look at the top and the bottom of the fraction.",
       "ok": false,
       "y": "Scaled only the bottom of the fraction."
      },
      {
       "t": "It cannot be found without the mean.",
       "fb": "The size of the mean is not needed here.",
       "ok": false,
       "y": "Thought a number was needed although the factor cancels for any mean."
      },
      {
       "t": "It is multiplied by $1000$.",
       "fb": "The standard deviation changes as well.",
       "ok": false,
       "y": "Scaled the distance from the mean but not the standard deviation."
      },
      {
       "t": "It stays the same.",
       "fb": "The unit cancels in the formula.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Multiply every quantity in the $z$-score formula by $1000$ and simplify."
      },
      {
       "w": "$\\dfrac{1000x - 1000\\mu}{1000\\sigma} = \\dfrac{x - \\mu}{\\sigma}$",
       "r": "The factor $1000$ divides out.",
       "rules": [
        [
         "Multiplying by a constant",
         "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
         "the constant is $1000$"
        ]
       ],
       "y": "Every value and every gap between values is stretched by the same factor."
      },
      {
       "k": "A parcel $2$ standard deviations above the mean is still $2$ standard deviations above it in grams."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p2-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The items in an online shop have mean price $240$ baht and standard deviation $30$ baht. The shop takes $10\\%$ off every price, then adds $20$ baht for delivery. What are the new mean and standard deviation?",
     "opts": [
      {
       "t": "Mean $236$, standard deviation $30$",
       "fb": "Multiplying the prices brings them closer together.",
       "ok": false,
       "y": "Thought that spread never changes."
      },
      {
       "t": "Mean $236$, standard deviation $47$",
       "fb": "The fee is the same for every item.",
       "ok": false,
       "y": "Added the fee to the spread as well."
      },
      {
       "t": "Mean $216$, standard deviation $27$",
       "fb": "Each customer also pays the fee.",
       "ok": false,
       "y": "Left out the $20$ baht for the mean."
      },
      {
       "t": "Mean $236$, standard deviation $27$",
       "fb": "The delivery fee changes only the mean.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Taking off $10\\%$ multiplies by $0.9$. Apply the stretch first, then the slide."
      },
      {
       "w": "Mean: $0.9(240) + 20 = 236$",
       "r": "Multiply the mean, then add the fee.",
       "rules": [
        [
         "Linear change of data",
         "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
         "$a = 20$, $b = 0.9$, $\\bar{x} = 240$"
        ]
       ],
       "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
      },
      {
       "w": "Standard deviation: $0.9(30) = 27$",
       "r": "Multiply the spread and ignore the fee.",
       "rules": [
        [
         "Linear change of data",
         "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
         "$b = 0.9$, $s_x = 30$"
        ]
       ],
       "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
      },
      {
       "k": "Prices of $210$ and $240$ become $209$ and $236$, now $27$ apart instead of $30$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p2-f1",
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
     "id": "s3-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Miles to kilometers",
     "stem": "The distances that a group of runners ran last week, in miles, have these statistics.\n\n| Mean ¦ Median ¦ Standard deviation ¦ Interquartile range ¦ Longest\n| $4.5$ ¦ $4$ ¦ $1.2$ ¦ $1.5$ ¦ $9$\n\nOne mile is about $1.6$ km. The distances are changed to kilometers. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the new mean, standard deviation and interquartile range.",
       "sol": [
        {
         "p": "A change of units multiplies every distance, so both the center and the gaps are stretched."
        },
        {
         "w": "Mean: $1.6 \\times 4.5 = 7.2$ km",
         "r": "Multiply the mean by the factor.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a constant",
           "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
           "the constant is $1.6$"
          ]
         ],
         "y": "Every value and every gap between values is stretched by the same factor."
        },
        {
         "w": "Standard deviation: $1.6 \\times 1.2 = 1.92$ km",
         "r": "Stretch the typical distance from the mean.",
         "m": "A1"
        },
        {
         "w": "Interquartile range: $1.6 \\times 1.5 = 2.4$ km",
         "r": "Stretch the width of the middle half.",
         "m": "A1"
        },
        {
         "k": "Each new value is a little more than one and a half times the old one, as a kilometer is shorter than a mile."
        }
       ],
       "ans": "$7.2$ km, $1.92$ km, $2.4$ km"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that the longest run has the same $z$-score in miles and in kilometers.",
       "sol": [
        {
         "p": "Work out the $z$-score twice, once in each unit."
        },
        {
         "w": "Miles: $\\dfrac{9 - 4.5}{1.2} = 3.75$",
         "r": "Standardize the longest run in miles.",
         "m": "M1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           "$x = 9$, $\\mu = 4.5$, $\\sigma = 1.2$"
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "w": "Kilometers: $\\dfrac{14.4 - 7.2}{1.92} = 3.75$, the same",
         "r": "Use $1.6 \\times 9 = 14.4$ km and the answers from part (a).",
         "m": "A1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           "$x = 14.4$, $\\mu = 7.2$, $\\sigma = 1.92$"
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "k": "The factor $1.6$ appears in the top and in the bottom, so it cancels."
        }
       ],
       "ans": "Both are $3.75$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "The dotplot of the distances in miles is skewed to the right. Describe the shape of the dotplot in kilometers.",
       "sol": [
        {
         "p": "Think of the same picture with a new scale written under the axis."
        },
        {
         "w": "It is still skewed to the right",
         "r": "Multiplying by a positive number stretches the picture evenly.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a constant",
           "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
           "the constant is $1.6$"
          ]
         ],
         "y": "Every value and every gap between values is stretched by the same factor."
        },
        {
         "k": "The mean stays above the median ($7.2 > 6.4$), as for a tail on the right."
        }
       ],
       "ans": "Still skewed to the right"
      }
     ],
     "marks": 6
    },
    {
     "id": "s3-p2-f3",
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
     "id": "s3-p2-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Rescaling a test",
     "stem": "Test scores $x$ have mean $58$ and standard deviation $12$. The school wants new scores $y = a + bx$, with $b > 0$, that have mean $70$ and standard deviation $8$. Give rounded answers to $2$ decimal places.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $a$ and $b$.",
       "sol": [
        {
         "p": "Only $b$ affects the spread, so find it first. Then use the mean to find $a$."
        },
        {
         "w": "$12b = 8$",
         "r": "Set the new standard deviation equal to $8$.",
         "m": "M1",
         "rules": [
          [
           "Linear change of data",
           "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
           "$s_x = 12$, $s_y = 8$"
          ]
         ],
         "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
        },
        {
         "w": "$b = \\dfrac23$",
         "r": "Divide both sides by $12$.",
         "m": "A1"
        },
        {
         "w": "$a + \\dfrac23(58) = 70$",
         "r": "Set the new mean equal to $70$.",
         "m": "M1",
         "rules": [
          [
           "Linear change of data",
           "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
           "$\\bar{x} = 58$, $\\bar{y} = 70$"
          ]
         ],
         "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
        },
        {
         "w": "$a = 31.33$ $(31.3333\\ldots)$",
         "r": "Subtract $38.6666\\ldots$ from both sides.",
         "m": "A1"
        },
        {
         "k": "The mean score gives $31.333 + 38.667 = 70$, as wanted."
        }
       ],
       "ans": "$a = 31.33$, $b = \\dfrac23$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which score does not change?",
       "sol": [
        {
         "p": "\"Does not change\" means that the old and the new score are equal."
        },
        {
         "w": "$x = \\dfrac{94}{3} + \\dfrac23x$",
         "r": "Set $y = x$, with $a$ as the exact fraction.",
         "m": "M1"
        },
        {
         "w": "$x = 94$",
         "r": "Subtract $\\dfrac23x$, then multiply by $3$.",
         "m": "A1"
        },
        {
         "k": "It is $3$ standard deviations up on both scales: $58 + 36 = 94$ and $70 + 24 = 94$."
        }
       ],
       "ans": "$94$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A student with a score of $94$ or less says, \"The change can only help me.\" Is this correct? Use a score of $40$ as an example and explain.",
       "sol": [
        {
         "p": "Test the claim with the given example, then look at how the gap changes for scores below $94$."
        },
        {
         "w": "$y = \\dfrac{94}{3} + \\dfrac23(40) = 58$, a gain of $18$ marks",
         "r": "Work out the new score for $40$.",
         "m": "M1",
         "rules": [
          [
           "Linear change of data",
           "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
           "$b = \\dfrac23$"
          ]
         ],
         "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
        },
        {
         "w": "Correct: the gap up to $94$ is multiplied by $\\dfrac23$, so every score below $94$ moves up toward it",
         "r": "Give a reason that covers every score.",
         "m": "R1"
        },
        {
         "k": "The position in the class stays the same: $\\dfrac{40 - 58}{12} = -1.5$ and $\\dfrac{58 - 70}{8} = -1.5$. Marks go up, ranking does not."
        }
       ],
       "ans": "Yes, no score of $94$ or less goes down"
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
   "title": "Density curves and the normal shape",
   "skills": "3.3",
   "topic": "The normal distribution",
   "uses": [
    1
   ],
   "goal": "Use area under a density curve as a share of the data, and read the mean and standard deviation from a normal curve.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s3-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A density curve is a horizontal line from $x = 0$ to $x = 5$ and is $0$ everywhere else. What is its height?",
     "opts": [
      {
       "t": "$0.2$",
       "fb": "The area must be $1$.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "Then the area would be $25$.",
       "ok": false,
       "y": "Used the width as the height."
      },
      {
       "t": "$0.5$",
       "fb": "Then the area would be $2.5$.",
       "ok": false,
       "y": "Took half, as if for a triangle or a midpoint."
      },
      {
       "t": "$1$",
       "fb": "Then the area would be $5$.",
       "ok": false,
       "y": "Made the height $1$ instead of the area."
      }
     ],
     "sol": [
      {
       "p": "The region is a rectangle, and the area under any density curve is fixed."
      },
      {
       "f": "[[density -1 6 1 | u 0 5 | under 0 5 area $= 1$]]",
       "c": "The whole rectangle holds all of the data."
      },
      {
       "w": "$\\dfrac{1}{5 - 0} = 0.2$",
       "r": "Divide the area by the width.",
       "rules": [
        [
         "Uniform density",
         "$\\text{height} = \\dfrac{1}{b - a}$ and $\\text{area} = \\text{base} \\times \\text{height}$",
         "$a = 0$, $b = 5$"
        ]
       ],
       "y": "The region is a rectangle of area $1$, so its height is $1$ divided by its width."
      },
      {
       "k": "Base times height gives $5 \\times 0.2 = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The density curve shows waiting times at a clinic. Which statement is true?\n\n[[density 0 10 0 | skew r | noticks | xl Waiting time]]",
     "opts": [
      {
       "t": "The mean is greater than the median.",
       "fb": "The long tail is on the right.",
       "ok": true
      },
      {
       "t": "The mean is less than the median.",
       "fb": "Look for the side with the long tail.",
       "ok": false,
       "y": "Matched \"skewed right\" with the side where most values are."
      },
      {
       "t": "The mean and the median are equal.",
       "fb": "That happens for a symmetric curve.",
       "ok": false,
       "y": "Used a fact about symmetric curves for a skewed one."
      },
      {
       "t": "The mean is at the peak of the curve.",
       "fb": "The peak shows the most common waiting time.",
       "ok": false,
       "y": "Confused the mean with the mode."
      }
     ],
     "sol": [
      {
       "p": "Find the long tail, because it pulls one of the two measures more than the other."
      },
      {
       "w": "The tail is on the right, so a few people wait very long",
       "r": "Read the shape.",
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
       "w": "Those long waits raise the mean but hardly move the median",
       "r": "Compare what each measure reacts to.",
       "rules": [
        [
         "Mean and median of a density curve",
         "the median halves the area; the mean is the balance point, pulled toward the long tail",
         ""
        ]
       ],
       "y": "Values far out in a tail weigh more in an average, but each one counts only once for the halfway point."
      },
      {
       "k": "With waits of $1, 2, 3, 4, 20$ minutes the median is $3$ and the mean is $6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p3-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "The time until the next train is uniform between $2$ and $10$ minutes. Which calculation gives $P(4 < X < 7)$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$3 \\times \\dfrac{1}{10}$",
       "fb": "The times do not start at $0$.",
       "ok": false,
       "y": "Used the largest value as the width."
      },
      {
       "t": "$3 \\times \\dfrac18$",
       "fb": "The base is $7 - 4$ and the height is $\\dfrac{1}{10 - 2}$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{7}{8} - \\dfrac{4}{10}$",
       "fb": "Both parts need the same height.",
       "ok": false,
       "y": "Mixed two different widths."
      },
      {
       "t": "$7 \\times \\dfrac18$",
       "fb": "This starts from $0$ minutes.",
       "ok": false,
       "y": "Used the upper end as the base."
      }
     ],
     "sol": [
      {
       "p": "Draw the rectangle, shade from $4$ to $7$ and find the area of that strip."
      },
      {
       "f": "[[density 0 12 2 | u 2 10 | under 4 7 | xl Time (minutes)]]",
       "c": "The strip is $3$ wide."
      },
      {
       "w": "Height $= \\dfrac{1}{10 - 2} = \\dfrac18$",
       "r": "The whole rectangle has area $1$.",
       "rules": [
        [
         "Uniform density",
         "$\\text{height} = \\dfrac{1}{b - a}$ and $\\text{area} = \\text{base} \\times \\text{height}$",
         "$a = 2$, $b = 10$"
        ]
       ],
       "y": "The region is a rectangle of area $1$, so its height is $1$ divided by its width."
      },
      {
       "w": "$3 \\times \\dfrac18 = 0.375$",
       "r": "Multiply the base of the strip by the height."
      },
      {
       "k": "The strip is $3$ of the $8$ equal minutes, a bit more than a third."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The two normal curves show the scores of classes A and B. Which conclusion is correct?\n\n[[density 30 90 10 | n 50 4 A | n 62 8 B | xl Score]]",
     "opts": [
      {
       "t": "B has a greater mean and a smaller standard deviation.",
       "fb": "Compare the widths of the curves.",
       "ok": false,
       "y": "Took a lower curve as a sign of less spread."
      },
      {
       "t": "A has a greater mean, because its curve is taller.",
       "fb": "Height shows how tightly the scores are packed.",
       "ok": false,
       "y": "Read the height of the curve as the size of the scores."
      },
      {
       "t": "B has a greater mean and a greater standard deviation.",
       "fb": "Its center is further right and it is wider.",
       "ok": true
      },
      {
       "t": "A and B have the same standard deviation, because both curves are normal.",
       "fb": "Normal curves can be narrow or wide.",
       "ok": false,
       "y": "Thought that all normal curves have the same spread."
      }
     ],
     "sol": [
      {
       "p": "Read the center from the position of the peak and the spread from the width."
      },
      {
       "w": "The peaks are near $50$ and $62$, so the mean of B is greater",
       "r": "Compare the peaks along the axis.",
       "rules": [
        [
         "Reading a normal curve",
         "the peak is at $\\mu$, and the curve changes from bending down to bending up at $\\mu \\pm \\sigma$",
         ""
        ]
       ],
       "y": "The two numbers $\\mu$ and $\\sigma$ fix the whole curve, so its center and those turning points give both."
      },
      {
       "w": "B is wider, so its standard deviation is greater",
       "r": "Compare how far the scores reach from each peak."
      },
      {
       "k": "A wider curve has to be lower, because each curve has area $1$. B is indeed the lower one."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p3-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The density curve is a triangle. What is $P(X < 2)$?\n\n[[density -1 5 1 | poly 0,0 4,0.5 4,0 | xl $x$]]",
     "opts": [
      {
       "t": "$0.125$",
       "fb": "This would need a height of $0.125$ at $x = 2$.",
       "ok": false,
       "y": "Halved the area once more than needed."
      },
      {
       "t": "$0.25$",
       "fb": "The small triangle has base $2$ and height $0.25$.",
       "ok": true
      },
      {
       "t": "$1$",
       "fb": "This is the area of the whole triangle.",
       "ok": false,
       "y": "Gave the total area."
      },
      {
       "t": "$0.5$",
       "fb": "The curve is not level, so half of the base does not hold half of the area.",
       "ok": false,
       "y": "Used the share of the base instead of the area."
      }
     ],
     "sol": [
      {
       "p": "The probability is the area of the smaller triangle from $0$ to $2$. First find its height."
      },
      {
       "f": "[[density -1 5 1 | poly 0,0 4,0.5 4,0 | under 0 2 | xl $x$]]",
       "c": "Halfway along, the line is at half of its final height."
      },
      {
       "w": "Total: $\\dfrac12(4)(0.5) = 1$, so the height at $x = 4$ is $0.5$",
       "r": "The whole area must be $1$.",
       "rules": [
        [
         "Density curve",
         "never below the axis, with total area $1$",
         ""
        ]
       ],
       "y": "The area over an interval is the share of the values there, and all the shares together make the whole."
      },
      {
       "w": "$\\dfrac12(2)(0.25) = 0.25$",
       "r": "The height at $x = 2$ is half of $0.5$.",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 2$, $h = 0.25$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "The small triangle is a half-size copy of the large one, so it has $\\left(\\dfrac12\\right)^2 = \\dfrac14$ of the area."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Waiting for a boat",
     "stem": "A ferry leaves every $12$ minutes. If you arrive at a random moment, your waiting time $X$ is uniform from $0$ to $12$ minutes.\n\n[[density -2 14 2 | u 0 12 | xl Waiting time (minutes)]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the height of the density curve.",
       "sol": [
        {
         "p": "Use the fact that the rectangle has area $1$."
        },
        {
         "w": "$\\dfrac{1}{12} = 0.0833$ $(0.08333\\ldots)$",
         "r": "Divide $1$ by the width.",
         "m": "A1",
         "rules": [
          [
           "Uniform density",
           "$\\text{height} = \\dfrac{1}{b - a}$ and $\\text{area} = \\text{base} \\times \\text{height}$",
           "$a = 0$, $b = 12$"
          ]
         ],
         "y": "The region is a rectangle of area $1$, so its height is $1$ divided by its width."
        },
        {
         "k": "$12$ strips of width $1$ and area $\\dfrac{1}{12}$ make $1$."
        }
       ],
       "ans": "$\\dfrac{1}{12}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that you wait more than $9$ minutes.",
       "sol": [
        {
         "p": "\"More than $9$\" is the strip at the right end of the rectangle."
        },
        {
         "f": "[[density -2 14 2 | u 0 12 | under 9 12 | xl Waiting time (minutes)]]",
         "c": "The strip goes from $9$ to $12$."
        },
        {
         "w": "$(12 - 9) \\times \\dfrac{1}{12}$",
         "r": "Multiply the base of the strip by the height.",
         "m": "M1",
         "rules": [
          [
           "Uniform density",
           "$\\text{height} = \\dfrac{1}{b - a}$ and $\\text{area} = \\text{base} \\times \\text{height}$",
           "base $3$, height $\\dfrac{1}{12}$"
          ]
         ],
         "y": "The region is a rectangle of area $1$, so its height is $1$ divided by its width."
        },
        {
         "w": "$= 0.25$",
         "r": "Work out $\\dfrac{3}{12}$.",
         "m": "A1"
        },
        {
         "k": "The strip is one quarter of the width of the rectangle."
        }
       ],
       "ans": "$0.25$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "What are the mean and the median waiting time?",
       "sol": [
        {
         "p": "A rectangle is symmetric, so both are in the same place."
        },
        {
         "w": "Both are $6$ minutes",
         "r": "Take the point halfway between $0$ and $12$.",
         "m": "A1",
         "rules": [
          [
           "Mean and median of a density curve",
           "the median halves the area; the mean is the balance point, pulled toward the long tail",
           ""
          ]
         ],
         "y": "Values far out in a tail weigh more in an average, but each one counts only once for the halfway point."
        },
        {
         "k": "Half of the area, $6 \\times \\dfrac{1}{12} = 0.5$, is on each side."
        }
       ],
       "ans": "Both $6$ minutes"
      }
     ],
     "marks": 4
    },
    {
     "id": "s3-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Random numbers",
     "stem": "A computer picks a number $X$ that is uniform between $20$ and $60$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $P(28 < X < 50)$.",
       "sol": [
        {
         "p": "Every part of the interval is equally likely, so the probability is a strip of a rectangle."
        },
        {
         "f": "[[density 10 70 10 | u 20 60 | under 28 50 | xl $x$]]",
         "c": ""
        },
        {
         "w": "$(50 - 28) \\times \\dfrac{1}{60 - 20}$",
         "r": "Multiply the base of the strip by the height of the curve.",
         "m": "M1",
         "rules": [
          [
           "Uniform density",
           "$\\text{height} = \\dfrac{1}{b - a}$ and $\\text{area} = \\text{base} \\times \\text{height}$",
           "$a = 20$, $b = 60$"
          ]
         ],
         "y": "The region is a rectangle of area $1$, so its height is $1$ divided by its width."
        },
        {
         "w": "$= 0.55$",
         "r": "Work out $\\dfrac{22}{40}$.",
         "m": "A1"
        },
        {
         "k": "The strip covers $22$ of $40$ units, slightly more than half."
        }
       ],
       "ans": "$0.55$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the 35th percentile of $X$.",
       "sol": [
        {
         "p": "Now the area is known and the end of the strip is not."
        },
        {
         "w": "$(x - 20) \\times \\dfrac{1}{40} = 0.35$",
         "r": "Let $x$ be the 35th percentile. The area on its left is $0.35$.",
         "m": "M1",
         "rules": [
          [
           "Percentile",
           "the percent of the data values that are at or below a value",
           ""
          ],
          [
           "Uniform density",
           "$\\text{height} = \\dfrac{1}{b - a}$ and $\\text{area} = \\text{base} \\times \\text{height}$",
           "$a = 20$, $b = 60$"
          ]
         ],
         "y": "It gives a position among the others, so it needs only a count and not the size of the values.\nThe region is a rectangle of area $1$, so its height is $1$ divided by its width."
        },
        {
         "w": "$x = 34$",
         "r": "Multiply by $40$, then add $20$.",
         "m": "A1"
        },
        {
         "k": "$34$ is $14$ units into an interval of $40$, and $\\dfrac{14}{40} = 0.35$."
        }
       ],
       "ans": "$34$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $P(X = 30)$ and explain your answer.",
       "sol": [
        {
         "p": "Think of how much area stands above one single point."
        },
        {
         "w": "$P(X = 30) = 0$",
         "r": "The base of the strip is $30 - 30 = 0$.",
         "m": "A1",
         "rules": [
          [
           "Density curve",
           "never below the axis, with total area $1$",
           ""
          ]
         ],
         "y": "The area over an interval is the share of the values there, and all the shares together make the whole."
        },
        {
         "w": "A single value has no width, so there is no area above it",
         "r": "Explain with area.",
         "m": "R1"
        },
        {
         "k": "The strip from $29.9$ to $30.1$ has area $0.005$, and narrower strips have less."
        }
       ],
       "ans": "$0$, because one value has no area"
      }
     ],
     "marks": 6
    },
    {
     "id": "s3-p3-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Reading a normal curve",
     "stem": "The curve shows the lengths of leaves from a mango tree. The dashed lines are where the curve changes from bending down to bending up.\n\n[[density 11 29 3 | n 20 3 | mark 17 | mark 23 | xl Leaf length (cm)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the mean and the standard deviation of the leaf lengths.",
       "sol": [
        {
         "p": "The peak gives the center. The two dashed lines are one standard deviation away from it."
        },
        {
         "w": "Mean: $20$ cm",
         "r": "Take the value under the peak, halfway between $17$ and $23$.",
         "m": "A1",
         "rules": [
          [
           "Reading a normal curve",
           "the peak is at $\\mu$, and the curve changes from bending down to bending up at $\\mu \\pm \\sigma$",
           "$\\mu - \\sigma = 17$, $\\mu + \\sigma = 23$"
          ]
         ],
         "y": "The two numbers $\\mu$ and $\\sigma$ fix the whole curve, so its center and those turning points give both."
        },
        {
         "w": "Standard deviation: $23 - 20 = 3$ cm",
         "r": "Measure from the peak to a dashed line.",
         "m": "A1"
        },
        {
         "k": "The curve almost touches the axis at $11$ and $29$, which are $3$ standard deviations from the center."
        }
       ],
       "ans": "$20$ cm and $3$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Leaves from a second tree have mean $20$ cm and standard deviation $1.5$ cm. Describe how their normal curve differs from the first one.",
       "sol": [
        {
         "p": "Compare the position of the peak, the width and, using the total area, the height."
        },
        {
         "f": "[[density 11 29 3 | n 20 3 First | n 20 1.5 Second | xl Leaf length (cm)]]",
         "c": ""
        },
        {
         "w": "It has the same center but is narrower",
         "r": "The standard deviation is half as large.",
         "m": "A1",
         "rules": [
          [
           "Reading a normal curve",
           "the peak is at $\\mu$, and the curve changes from bending down to bending up at $\\mu \\pm \\sigma$",
           ""
          ]
         ],
         "y": "The two numbers $\\mu$ and $\\sigma$ fix the whole curve, so its center and those turning points give both."
        },
        {
         "w": "It is also taller, because both areas are $1$",
         "r": "A narrower region needs more height for the same area.",
         "m": "A1",
         "rules": [
          [
           "Density curve",
           "never below the axis, with total area $1$",
           ""
          ]
         ],
         "y": "The area over an interval is the share of the values there, and all the shares together make the whole."
        },
        {
         "k": "Half the width and twice the height keep the area the same."
        }
       ],
       "ans": "Same center, narrower and taller"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "A friend says that the median length for the first tree is $17$ cm, \"because the curve bends there\". Correct your friend.",
       "sol": [
        {
         "p": "Find the value that cuts the area into two halves."
        },
        {
         "w": "The curve is symmetric about $20$ cm, so the median is $20$ cm",
         "r": "Half of the area is on each side of the center.",
         "m": "R1",
         "rules": [
          [
           "Mean and median of a density curve",
           "the median halves the area; the mean is the balance point, pulled toward the long tail",
           ""
          ]
         ],
         "y": "Values far out in a tail weigh more in an average, but each one counts only once for the halfway point."
        },
        {
         "k": "Much less than half of the area lies on the left of $17$ cm."
        }
       ],
       "ans": "The median is $20$ cm"
      }
     ],
     "marks": 5
    },
    {
     "id": "s3-p3-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A triangle of times",
     "stem": "The time $X$, in hours, that a visitor stays in a museum has the density curve shown. It is a straight line from $(0, 0)$ up to $(5, h)$, and it is $0$ after $5$ hours.\n\n[[density -1 6 1 | poly 0,0 5,0.4 5,0 | mark 5 5 | noticks | xl Time (hours)]]\n\nGive rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $h$.",
       "sol": [
        {
         "p": "Write the area of the triangle in terms of $h$ and use the total area of a density curve."
        },
        {
         "w": "$\\dfrac12(5)h = 1$",
         "r": "Set the area of the triangle equal to $1$.",
         "m": "M1",
         "rules": [
          [
           "Density curve",
           "never below the axis, with total area $1$",
           ""
          ],
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "base $5$, height $h$"
          ]
         ],
         "y": "The area over an interval is the share of the values there, and all the shares together make the whole.\nA triangle is half of a rectangle with the same base and height."
        },
        {
         "w": "$h = 0.4$",
         "r": "Divide $1$ by $2.5$.",
         "m": "A1"
        },
        {
         "k": "$\\dfrac12 \\times 5 \\times 0.4 = 1$."
        }
       ],
       "ans": "$h = 0.4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the probability that a visitor stays less than $3$ hours.",
       "sol": [
        {
         "p": "The part on the left of $3$ is a smaller triangle, so find its height first."
        },
        {
         "f": "[[density -1 6 1 | poly 0,0 5,0.4 5,0 | under 0 3 | xl Time (hours)]]",
         "c": ""
        },
        {
         "w": "Height at $3$: $\\dfrac35(0.4) = 0.24$",
         "r": "The line rises in proportion to $x$.",
         "m": "M1",
         "rules": [
          [
           "Similar figures",
           "matching angles are equal, and matching sides have one common ratio",
           "the scale factor is $\\dfrac35$"
          ]
         ],
         "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
        },
        {
         "w": "$P(X < 3) = \\dfrac12(3)(0.24)$",
         "r": "Use the area of the small triangle.",
         "m": "M1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "base $3$, height $0.24$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "w": "$= 0.36$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "The scale factor is $\\dfrac35$, and $\\left(\\dfrac35\\right)^2 = 0.36$."
        }
       ],
       "ans": "$0.36$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the median time, and decide if the mean is greater or less than it.",
       "sol": [
        {
         "p": "The median leaves half of the area on its left. The shape tells you which way the mean is pulled."
        },
        {
         "w": "$\\left(\\dfrac{m}{5}\\right)^2 = 0.5$",
         "r": "Let $m$ be the median. The triangle up to $m$ has scale factor $\\dfrac{m}{5}$.",
         "m": "M1",
         "rules": [
          [
           "Areas of similar figures",
           "new area $=$ (scale factor)$^2 \\times$ old area",
           ""
          ]
         ],
         "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
        },
        {
         "w": "$m = 5\\sqrt{0.5} = 3.54$ $(3.53553\\ldots)$ hours",
         "r": "Take the positive square root and multiply by $5$.",
         "m": "A1"
        },
        {
         "w": "The mean is less, because the tail is on the left",
         "r": "The curve is skewed to the left.",
         "m": "R1",
         "rules": [
          [
           "Mean and median of a density curve",
           "the median halves the area; the mean is the balance point, pulled toward the long tail",
           ""
          ]
         ],
         "y": "Values far out in a tail weigh more in an average, but each one counts only once for the halfway point."
        },
        {
         "k": "The balance point of this triangle is at $\\dfrac23(5) = 3.33$ hours, just under the median."
        }
       ],
       "ans": "$3.54$ hours; the mean is less"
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
   "title": "The empirical rule",
   "skills": "3.4",
   "topic": "The normal distribution",
   "uses": [
    1,
    3
   ],
   "goal": "Use $68\\%$, $95\\%$ and $99.7\\%$ to estimate shares of normal data without a table or a calculator command.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s3-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Phone calls to a help desk are normal with mean $30$ minutes and standard deviation $4$ minutes. Between which times are about $95\\%$ of the calls?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$22$ and $38$ minutes",
       "fb": "This is two standard deviations each way.",
       "ok": true
      },
      {
       "t": "$28$ and $32$ minutes",
       "fb": "The step is $4$ minutes.",
       "ok": false,
       "y": "Used $2$ minutes instead of $2$ standard deviations."
      },
      {
       "t": "$26$ and $34$ minutes",
       "fb": "This holds about $68\\%$.",
       "ok": false,
       "y": "Went only one standard deviation each way."
      },
      {
       "t": "$18$ and $42$ minutes",
       "fb": "This holds about $99.7\\%$.",
       "ok": false,
       "y": "Went three standard deviations each way."
      }
     ],
     "sol": [
      {
       "p": "Match $95\\%$ with its number of standard deviations, then step out from the mean on both sides."
      },
      {
       "f": "[[density 18 42 4 | n 30 4 | br 22 38 1 95% | xl Length of call (minutes)]]",
       "c": ""
      },
      {
       "w": "$30 - 2(4) = 22$ and $30 + 2(4) = 38$",
       "r": "Take two steps of $4$ minutes in each direction.",
       "rules": [
        [
         "Empirical rule",
         "for a normal distribution, about $68\\%$, $95\\%$ and $99.7\\%$ of values lie within $1$, $2$ and $3$ SDs of the mean",
         "$\\mu = 30$, $\\sigma = 4$"
        ]
       ],
       "y": "Every normal curve is a stretched and shifted copy of one shape, so these shares never change."
      },
      {
       "k": "The two ends are $8$ minutes from the mean on either side."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The masses of parcels are normal. About what percent of the parcels are more than $2$ standard deviations **above** the mean?",
     "opts": [
      {
       "t": "$5\\%$",
       "fb": "This also counts the very light parcels.",
       "ok": false,
       "y": "Gave both tails together."
      },
      {
       "t": "$47.5\\%$",
       "fb": "This lies between the mean and the boundary.",
       "ok": false,
       "y": "Gave half of the middle part."
      },
      {
       "t": "$2.5\\%$",
       "fb": "Half of the $5\\%$ outside is on this side.",
       "ok": true
      },
      {
       "t": "$95\\%$",
       "fb": "This is the middle part.",
       "ok": false,
       "y": "Gave the share within two standard deviations."
      }
     ],
     "sol": [
      {
       "p": "The rule gives the middle, so find what is outside and share it between the two ends."
      },
      {
       "f": "[[density -4 4 1 | n 0 1 | under 2 4 | br -2 2 1 95% | xl $z$]]",
       "c": "Only the shaded end on the right is wanted."
      },
      {
       "w": "$100\\% - 95\\% = 5\\%$",
       "r": "Find the share outside two standard deviations.",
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
       "w": "$\\dfrac{5\\%}{2} = 2.5\\%$",
       "r": "Take one of the two equal tails.",
       "rules": [
        [
         "Normal curve symmetry",
         "$P(X < \\mu - d) = P(X > \\mu + d)$",
         "$d = 2\\sigma$"
        ]
       ],
       "y": "The curve is a mirror image on the two sides of the mean $\\mu$."
      },
      {
       "k": "The parts $2.5 + 95 + 2.5$ make $100$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$X$ is normal with mean $\\mu$ and standard deviation $\\sigma$. You want the percent of values between $\\mu - \\sigma$ and $\\mu + 2\\sigma$. How should you split it?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$\\dfrac{68\\% + 95\\%}{3}$",
       "fb": "The boundary is not a third of the way.",
       "ok": false,
       "y": "Averaged the percents by counting steps."
      },
      {
       "t": "$95\\% - 68\\%$",
       "fb": "This leaves two strips outside the middle.",
       "ok": false,
       "y": "Subtracted, which gives the ring between the two intervals."
      },
      {
       "t": "$34\\% + 47.5\\%$",
       "fb": "This is one part on each side of the mean.",
       "ok": true
      },
      {
       "t": "$68\\% + 95\\%$",
       "fb": "This is more than $100\\%$.",
       "ok": false,
       "y": "Added the two full middle parts, which overlap."
      }
     ],
     "sol": [
      {
       "p": "The two ends are at different distances, so cut the region at the mean and treat each side alone."
      },
      {
       "f": "[[density -4 4 1 | n 0 1 | under -1 2 | br -1 0 1 34% | br 0 2 1 47.5% | xl $z$]]",
       "c": ""
      },
      {
       "w": "Left of the mean: $\\dfrac{68\\%}{2} = 34\\%$",
       "r": "Take half of the share within one standard deviation.",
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
       "w": "Right of the mean: $\\dfrac{95\\%}{2} = 47.5\\%$",
       "r": "Take half of the share within two.",
       "rules": [
        [
         "Normal curve symmetry",
         "$P(X < \\mu - d) = P(X > \\mu + d)$",
         ""
        ]
       ],
       "y": "The curve is a mirror image on the two sides of the mean $\\mu$."
      },
      {
       "k": "The total, $81.5\\%$, lies between $68\\%$ and $95\\%$, as the region does."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The money that customers spend in a shop is strongly skewed to the right, with mean $150$ baht and standard deviation $90$ baht. Can you say that about $95\\%$ of customers spend between $0$ and $330$ baht because of the empirical rule?",
     "opts": [
      {
       "t": "Yes, because $0$ and $330$ are about two standard deviations from the mean.",
       "fb": "Check the shape before you use the rule.",
       "ok": false,
       "y": "Checked the distance but not the condition."
      },
      {
       "t": "Yes, because the rule works for every distribution with a known mean.",
       "fb": "The shares come from the normal shape.",
       "ok": false,
       "y": "Thought that knowing $\\mu$ and $\\sigma$ is enough."
      },
      {
       "t": "No, because the money spent is not a whole number.",
       "fb": "The kind of number does not matter here.",
       "ok": false,
       "y": "Rejected the claim for the wrong reason."
      },
      {
       "t": "No, because the rule is only for normal distributions.",
       "fb": "A strong skew breaks the condition.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Check the condition of the rule before you check the numbers."
      },
      {
       "f": "[[density 0 10 0 | skew r | noticks | xl Money spent]]",
       "c": "The data has one long tail, unlike a normal curve."
      },
      {
       "w": "The shape is strongly skewed, so it is not normal",
       "r": "Read the shape from the question.",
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
       "w": "The percents $68$, $95$ and $99.7$ cannot be used",
       "r": "They belong to the normal curve only.",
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
       "k": "Two standard deviations below the mean is $150 - 180 = -30$ baht, which nobody can spend."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p4-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Times for a task are normal with mean $500$ seconds and standard deviation $20$ seconds. Which time is at about the 16th percentile?",
     "opts": [
      {
       "t": "$460$ seconds",
       "fb": "Only about $2.5\\%$ are below this.",
       "ok": false,
       "y": "Went two standard deviations down."
      },
      {
       "t": "$480$ seconds",
       "fb": "About $16\\%$ of the times are below this.",
       "ok": true
      },
      {
       "t": "$484$ seconds",
       "fb": "The percentile is not a number of seconds.",
       "ok": false,
       "y": "Subtracted $16$ from the mean."
      },
      {
       "t": "$520$ seconds",
       "fb": "About $84\\%$ are below this.",
       "ok": false,
       "y": "Went up from the mean instead of down."
      }
     ],
     "sol": [
      {
       "p": "A 16th percentile has $16\\%$ on its left. Look for that share in the empirical rule."
      },
      {
       "f": "[[density 440 560 20 | n 500 20 | under 440 480 | br 480 520 1 68% | xl Time (seconds)]]",
       "c": "Outside the middle $68\\%$ there is $32\\%$, so $16\\%$ on each side."
      },
      {
       "w": "$\\dfrac{100\\% - 68\\%}{2} = 16\\%$",
       "r": "Find the share below $\\mu - \\sigma$.",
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
       "w": "$500 - 20 = 480$",
       "r": "Go one standard deviation below the mean.",
       "rules": [
        [
         "Value from a z-score",
         "$x = \\mu + z\\sigma$",
         "$\\mu = 500$, $z = -1$, $\\sigma = 20$"
        ]
       ],
       "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
      },
      {
       "k": "The 16th percentile is under the 50th, so the time has to be less than the mean."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Battery life",
     "stem": "The battery life of a laptop model is normal with mean $20$ hours and standard deviation $1.5$ hours. Use the empirical rule. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Between which two values are the middle $68\\%$ of battery lives?",
       "sol": [
        {
         "p": "The middle $68\\%$ is the part within one standard deviation of the mean."
        },
        {
         "f": "[[density 15.5 24.5 1.5 | n 20 1.5 | br 18.5 21.5 1 68% | xl Battery life (hours)]]",
         "c": ""
        },
        {
         "w": "$20 - 1.5$ and $20 + 1.5$",
         "r": "Take one step in each direction.",
         "m": "M1",
         "rules": [
          [
           "Empirical rule",
           "for a normal distribution, about $68\\%$, $95\\%$ and $99.7\\%$ of values lie within $1$, $2$ and $3$ SDs of the mean",
           "$\\mu = 20$, $\\sigma = 1.5$"
          ]
         ],
         "y": "Every normal curve is a stretched and shifted copy of one shape, so these shares never change."
        },
        {
         "w": "$18.5$ and $21.5$ hours",
         "r": "Work out both ends.",
         "m": "A1"
        },
        {
         "k": "The interval is $3$ hours wide, which is two standard deviations."
        }
       ],
       "ans": "$18.5$ and $21.5$ hours"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "About what percent of the batteries last longer than $23$ hours?",
       "sol": [
        {
         "p": "See how many standard deviations $23$ is above the mean, then find the tail."
        },
        {
         "w": "$\\dfrac{23 - 20}{1.5} = 2$",
         "r": "Count the standard deviations.",
         "m": "M1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           "$x = 23$, $\\mu = 20$, $\\sigma = 1.5$"
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "f": "[[density 15.5 24.5 1.5 | n 20 1.5 | under 23 24.5 | br 17 23 1 95% | xl Battery life (hours)]]",
         "c": "The shaded tail is half of what is outside the middle part."
        },
        {
         "w": "$\\dfrac{100\\% - 95\\%}{2} = 2.5\\%$",
         "r": "Halve the share outside two standard deviations.",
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
         "k": "This is much less than the $16\\%$ that last longer than $21.5$ hours."
        }
       ],
       "ans": "About $2.5\\%$"
      }
     ],
     "marks": 4
    },
    {
     "id": "s3-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Eggs on a farm",
     "stem": "A farm collects $800$ eggs. Their masses are normal with mean $58$ g and standard deviation $4$ g. Use the empirical rule. Give rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "About what percent of the eggs have a mass between $54$ g and $66$ g?",
       "sol": [
        {
         "p": "The two limits are at different distances from $58$ g, so work on each side of the mean."
        },
        {
         "f": "[[density 46 70 4 | n 58 4 | under 54 66 | br 54 58 1 34% | br 58 66 1 47.5% | xl Mass (g)]]",
         "c": ""
        },
        {
         "w": "$54 = 58 - 4$ and $66 = 58 + 2(4)$",
         "r": "Write each limit in standard deviations.",
         "m": "M1",
         "rules": [
          [
           "Value from a z-score",
           "$x = \\mu + z\\sigma$",
           "$\\mu = 58$, $\\sigma = 4$"
          ]
         ],
         "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
        },
        {
         "w": "$34\\% + 47.5\\%$",
         "r": "Add half of $68\\%$ and half of $95\\%$.",
         "m": "M1",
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
         "w": "$= 81.5\\%$",
         "r": "Add the two parts.",
         "m": "A1"
        },
        {
         "k": "The rest is $16\\%$ below $54$ g and $2.5\\%$ above $66$ g, and $81.5 + 16 + 2.5 = 100$."
        }
       ],
       "ans": "About $81.5\\%$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "About how many of the eggs is this?",
       "sol": [
        {
         "p": "Turn the percent into a number of eggs."
        },
        {
         "w": "$0.815 \\times 800 = 652$ eggs",
         "r": "Multiply the share by the number of eggs.",
         "m": "A1",
         "rules": [
          [
           "Expected number",
           "$n \\times P(A)$",
           "$n = 800$"
          ]
         ],
         "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
        },
        {
         "k": "$80\\%$ of $800$ is $640$, so a little more is right."
        }
       ],
       "ans": "About $652$ eggs"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Eggs under $50$ g are sold as \"small\". About how many are small?",
       "sol": [
        {
         "p": "Find how far $50$ g is from the mean, then use one tail."
        },
        {
         "w": "$\\dfrac{50 - 58}{4} = -2$, so about $2.5\\%$ are lighter",
         "r": "Two standard deviations below the mean leaves the lower tail.",
         "m": "M1",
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
         "w": "$0.025 \\times 800 = 20$ eggs",
         "r": "Multiply by the number of eggs.",
         "m": "A1",
         "rules": [
          [
           "Expected number",
           "$n \\times P(A)$",
           "$n = 800$"
          ]
         ],
         "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
        },
        {
         "k": "One egg in $40$ is $2.5\\%$, and $\\dfrac{800}{40} = 20$."
        }
       ],
       "ans": "About $20$ eggs"
      }
     ],
     "marks": 6
    },
    {
     "id": "s3-p4-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Working backward",
     "stem": "The ages of the players in a running club are normal. The middle $95\\%$ of the ages are between $12$ and $28$ years.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the mean and the standard deviation.",
       "sol": [
        {
         "p": "The two ends are equally far from the mean, and the rule says how many standard deviations apart they are."
        },
        {
         "f": "[[density 8 32 4 | n 20 4 | br 12 28 1 95% | noticks | mark 12 12 | mark 28 28 | mark 20 $\\mu$ | xl Age (years)]]",
         "c": "From one end to the other is $4$ standard deviations."
        },
        {
         "w": "$\\mu = \\dfrac{12 + 28}{2} = 20$",
         "r": "Take the middle of the interval.",
         "m": "A1",
         "rules": [
          [
           "Normal curve symmetry",
           "$P(X < \\mu - d) = P(X > \\mu + d)$",
           ""
          ]
         ],
         "y": "The curve is a mirror image on the two sides of the mean $\\mu$."
        },
        {
         "w": "$4\\sigma = 28 - 12$",
         "r": "Two standard deviations on each side make four.",
         "m": "M1",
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
         "w": "$\\sigma = 4$",
         "r": "Divide $16$ by $4$.",
         "m": "A1"
        },
        {
         "k": "$20 + 2(4) = 28$ and $20 - 2(4) = 12$."
        }
       ],
       "ans": "$\\mu = 20$ years, $\\sigma = 4$ years"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "About $0.15\\%$ of the players are older than a certain age. Find this age.",
       "sol": [
        {
         "p": "Look for the tail that is half of what is outside $99.7\\%$."
        },
        {
         "w": "$\\dfrac{100\\% - 99.7\\%}{2} = 0.15\\%$",
         "r": "So the age is three standard deviations above the mean.",
         "m": "M1",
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
         "w": "$20 + 3(4) = 32$ years",
         "r": "Go up three steps of $4$ years.",
         "m": "A1",
         "rules": [
          [
           "Value from a z-score",
           "$x = \\mu + z\\sigma$",
           "$\\mu = 20$, $z = 3$, $\\sigma = 4$"
          ]
         ],
         "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
        },
        {
         "k": "Such a small share needs an age far to the right of $28$."
        }
       ],
       "ans": "$32$ years"
      }
     ],
     "marks": 5
    },
    {
     "id": "s3-p4-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Is it normal?",
     "stem": "An engineer tests $200$ ropes. Their strengths have mean $45$ kN and standard deviation $6$ kN.\n\n| Distance from the mean ¦ Number of ropes\n| within $1$ standard deviation ¦ $138$\n| within $2$ standard deviations ¦ $191$\n| within $3$ standard deviations ¦ $199$\n\nGive rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Decide if a normal distribution is a reasonable model for the strengths.",
       "sol": [
        {
         "p": "Turn the counts into percents and put them beside the percents of the empirical rule."
        },
        {
         "w": "$\\dfrac{138}{200} = 69\\%$ and $\\dfrac{191}{200} = 95.5\\%$",
         "r": "Write the first two counts as percents.",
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
         "w": "$\\dfrac{199}{200} = 99.5\\%$",
         "r": "Do the same with the third count.",
         "m": "A1"
        },
        {
         "w": "Yes, since these are close to $68\\%$, $95\\%$ and $99.7\\%$",
         "r": "Compare all three with the rule.",
         "m": "R1",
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
         "k": "The largest difference is $1$ percentage point, which is only $2$ ropes."
        }
       ],
       "ans": "Yes, the percents are close to $68$, $95$ and $99.7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "With this model, about how many of the $200$ ropes have a strength above $51$ kN?",
       "sol": [
        {
         "p": "$51$ is one standard deviation up, so use the share outside the middle $68\\%$."
        },
        {
         "f": "[[density 27 63 6 | n 45 6 | under 51 63 16% | xl Strength (kN)]]",
         "c": ""
        },
        {
         "w": "$\\dfrac{100\\% - 68\\%}{2} = 16\\%$",
         "r": "Find the share above $\\mu + \\sigma$.",
         "m": "M1",
         "rules": [
          [
           "Empirical rule",
           "for a normal distribution, about $68\\%$, $95\\%$ and $99.7\\%$ of values lie within $1$, $2$ and $3$ SDs of the mean",
           "$\\mu = 45$, $\\sigma = 6$"
          ]
         ],
         "y": "Every normal curve is a stretched and shifted copy of one shape, so these shares never change."
        },
        {
         "w": "$0.16 \\times 200 = 32$ ropes",
         "r": "Multiply by the number of ropes.",
         "m": "A1",
         "rules": [
          [
           "Expected number",
           "$n \\times P(A)$",
           "$n = 200$"
          ]
         ],
         "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
        },
        {
         "k": "The test found $200 - 138 = 62$ ropes outside one standard deviation, and half of that is $31$."
        }
       ],
       "ans": "About $32$ ropes"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The number of small faults on a rope has mean $1.2$ and standard deviation $1.5$. Explain why these counts cannot be close to normal.",
       "sol": [
        {
         "p": "See what a normal model would say about impossible values."
        },
        {
         "w": "$\\dfrac{0 - 1.2}{1.5} = -0.8$",
         "r": "Find how far $0$ is from the mean.",
         "m": "M1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           "$x = 0$, $\\mu = 1.2$, $\\sigma = 1.5$"
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "w": "A normal curve would put more than $16\\%$ of the ropes below $0$ faults, which is impossible",
         "r": "Compare the model with what can happen.",
         "m": "R1",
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
         "k": "More than $16\\%$ is right, because $0$ is nearer to the mean than one standard deviation."
        }
       ],
       "ans": "A normal model would give many ropes fewer than $0$ faults"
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
   "title": "Normal probabilities",
   "skills": "3.5",
   "topic": "The normal distribution",
   "uses": [
    3,
    4
   ],
   "goal": "Find the share of values below, above or between given values of a normal distribution.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s3-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$X$ is normal with mean $50$ and standard deviation $8$, and $Z$ is the standard normal variable. Which probability equals $P(X < 62)$?",
     "opts": [
      {
       "t": "$P(Z < 1.5)$",
       "fb": "$62$ is $1.5$ standard deviations above $50$.",
       "ok": true
      },
      {
       "t": "$P(Z > 1.5)$",
       "fb": "Keep the direction of the inequality.",
       "ok": false,
       "y": "Turned the inequality round when standardizing."
      },
      {
       "t": "$P(Z < 7.75)$",
       "fb": "Subtract the mean first.",
       "ok": false,
       "y": "Divided $62$ by $8$ without taking away the mean."
      },
      {
       "t": "$P(Z < 12)$",
       "fb": "Divide by the standard deviation as well.",
       "ok": false,
       "y": "Found the distance from the mean and stopped."
      }
     ],
     "sol": [
      {
       "p": "Standardizing changes the scale but not the area. So change $62$ to a $z$-score."
      },
      {
       "f": "[[density 26 74 8 | n 50 8 | under 26 62 | z 50 8 | xl $x$]]",
       "c": "The same area on the scale of $x$ and on the scale of $z$."
      },
      {
       "w": "$z = \\dfrac{62 - 50}{8} = 1.5$",
       "r": "Standardize the boundary.",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 62$, $\\mu = 50$, $\\sigma = 8$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "k": "Both give $0.933$ on the calculator."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Daily rainfall in a wet month is normal with mean $24$ mm and standard deviation $5$ mm. What is the probability of more than $30$ mm on one day? Give the answer to $3$ significant figures.",
     "hint": "sketch",
     "opts": [
      {
       "t": "$0.115$",
       "fb": "This is the area on the right of $30$.",
       "ok": true
      },
      {
       "t": "$0.385$",
       "fb": "This is the area from the mean to $30$.",
       "ok": false,
       "y": "Started from the mean instead of from $30$."
      },
      {
       "t": "$0.885$",
       "fb": "This is the area on the left.",
       "ok": false,
       "y": "Found the probability of less than $30$ mm."
      },
      {
       "t": "$0.0388$",
       "fb": "This is the height of the curve at $30$.",
       "ok": false,
       "y": "Used Npd, which gives a height, instead of Ncd, which gives an area."
      }
     ],
     "sol": [
      {
       "p": "Shade the wanted side first. \"More than\" means the area on the right."
      },
      {
       "f": "[[normal 24 5 | 30 oo | xl Rainfall (mm)]]",
       "c": ""
      },
      {
       "w": "$P(X > 30) = 0.115$ $(0.115069\\ldots)$",
       "r": "Use Ncd with lower $30$, upper $10^{99}$, $\\sigma = 5$, $\\mu = 24$.",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "$a = 30$, no upper limit"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "k": "$30$ mm is $1.2$ standard deviations up, so the tail is less than the $16\\%$ above one standard deviation."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "The mass of a rice bag is normal with mean $20$ kg and standard deviation $3$ kg. You want $P(X < 18)$ on a Casio fx-CG50. What do you enter in Ncd?",
     "opts": [
      {
       "t": "Lower $-10^{99}$, Upper $18$, $\\sigma = 3$, $\\mu = 20$",
       "fb": "The area starts at the far left.",
       "ok": true
      },
      {
       "t": "Lower $18$, Upper $10^{99}$, $\\sigma = 3$, $\\mu = 20$",
       "fb": "This gives the bags above $18$ kg.",
       "ok": false,
       "y": "Chose the wrong side."
      },
      {
       "t": "Lower $0$, Upper $18$, $\\sigma = 20$, $\\mu = 3$",
       "fb": "Check the order of the last two boxes.",
       "ok": false,
       "y": "Swapped the mean and the standard deviation."
      },
      {
       "t": "Lower $18$, Upper $20$, $\\sigma = 3$, $\\mu = 20$",
       "fb": "This stops at the mean.",
       "ok": false,
       "y": "Found the area between the value and the mean."
      }
     ],
     "sol": [
      {
       "p": "Name the left end and the right end of the shaded area. These are the two limits."
      },
      {
       "f": "[[normal 20 3 | -oo 18 | xl Mass (kg)]]",
       "c": "The area has no left end, so use a very large negative number."
      },
      {
       "w": "$-10^{99}$ to $18$",
       "r": "Write the two limits, then $\\sigma$ and $\\mu$ in the order on the screen.",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "no lower limit, $b = 18$"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "k": "The calculator gives $0.252$, less than a half, as it should for a value below the mean."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The height of a plant has $z$-score $1.2$ in a normal distribution. Which statement is correct?",
     "opts": [
      {
       "t": "It is at about the 88th percentile.",
       "fb": "$P(Z < 1.2) = 0.885$.",
       "ok": true
      },
      {
       "t": "It is at about the 12th percentile.",
       "fb": "This is the share of taller plants.",
       "ok": false,
       "y": "Used the area on the right."
      },
      {
       "t": "It is at the 120th percentile.",
       "fb": "A percentile cannot be more than $100$.",
       "ok": false,
       "y": "Changed the $z$-score itself into a percent."
      },
      {
       "t": "It is at about the 38th percentile.",
       "fb": "The area must start at the far left.",
       "ok": false,
       "y": "Used the area from the mean to the value."
      }
     ],
     "sol": [
      {
       "p": "In a normal distribution a $z$-score fixes the area on its left, and this area is the percentile."
      },
      {
       "f": "[[normal 0 1 | -oo 1.2 | lab $z=1.2$ | in ? | xl $z$]]",
       "c": "The shaded area is the share of plants that are as tall or shorter."
      },
      {
       "w": "$P(Z < 1.2) = 0.885$ $(0.884930\\ldots)$",
       "r": "Use Ncd from $-10^{99}$ to $1.2$ with $\\sigma = 1$, $\\mu = 0$.",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "$b = 1.2$"
        ],
        [
         "Percentile",
         "the percent of the data values that are at or below a value",
         ""
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it.\nIt gives a position among the others, so it needs only a count and not the size of the values."
      },
      {
       "k": "One standard deviation up is about the 84th percentile, so $1.2$ is a bit higher."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p5-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "$X$ is normal with mean $55$ and standard deviation $6$. What is $P(45 < X < 60)$? Give the answer to $3$ significant figures.",
     "hint": "sketch",
     "opts": [
      {
       "t": "$0.250$",
       "fb": "This is the area outside the two values.",
       "ok": false,
       "y": "Subtracted from $1$ at the end."
      },
      {
       "t": "$0.798$",
       "fb": "This includes everything below $45$.",
       "ok": false,
       "y": "Used no lower limit."
      },
      {
       "t": "$0.750$",
       "fb": "This is the area between the two values.",
       "ok": true
      },
      {
       "t": "$0.952$",
       "fb": "This is the area above $45$.",
       "ok": false,
       "y": "Used no upper limit."
      }
     ],
     "sol": [
      {
       "p": "Two boundaries are given, one on each side of the mean, so the answer should be large."
      },
      {
       "f": "[[normal 55 6 | 45 60 | xl $x$]]",
       "c": ""
      },
      {
       "w": "$P(45 < X < 60) = 0.750$ $(0.749881\\ldots)$",
       "r": "Use Ncd with lower $45$, upper $60$, $\\sigma = 6$, $\\mu = 55$.",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "$a = 45$, $b = 60$"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "k": "The tails are about $0.0478$ and $0.202$, and together with $0.750$ they make $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Mangoes",
     "stem": "The masses of the mangoes on a farm are normal with mean $320$ g and standard deviation $40$ g.\n\n[[normal 320 40 | -oo 350 | xl Mass (g)]]\n\nGive rounded answers to $4$ decimal places.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that a mango has a mass less than $350$ g.",
       "sol": [
        {
         "p": "The question is about the area on the left of $350$, already shaded in the diagram."
        },
        {
         "w": "$P(X < 350)$, where $X$ is the mass in grams",
         "r": "Write the probability you need.",
         "m": "M1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "no lower limit, $b = 350$"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "w": "$= 0.7734$ $(0.773372\\ldots)$",
         "r": "Use Ncd from $-10^{99}$ to $350$ with $\\sigma = 40$, $\\mu = 320$.",
         "m": "A1"
        },
        {
         "k": "$350$ g is above the mean, so the answer must be more than $0.5$."
        }
       ],
       "ans": "$0.7734$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A mango of more than $400$ g is sold as \"extra large\". What percent of the mangoes are extra large?",
       "sol": [
        {
         "p": "\"More than\" moves the shading to the right-hand tail."
        },
        {
         "f": "[[normal 320 40 | 400 oo | xl Mass (g)]]",
         "c": ""
        },
        {
         "w": "$P(X > 400)$",
         "r": "Write the probability for this tail.",
         "m": "M1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "$a = 400$, no upper limit"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "w": "$= 0.0228$, so about $2.28\\%$",
         "r": "Use Ncd from $400$ to $10^{99}$.",
         "m": "A1"
        },
        {
         "k": "$400$ g is two standard deviations up, where the empirical rule leaves about $2.5\\%$."
        }
       ],
       "ans": "$2.28\\%$"
      }
     ],
     "marks": 4
    },
    {
     "id": "s3-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Late trains",
     "stem": "The delay of a morning train is normal with mean $6$ minutes and standard deviation $2.5$ minutes. Give rounded answers to $3$ significant figures.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that a train is more than $10$ minutes late.",
       "sol": [
        {
         "p": "Shade the long delays, to the right of $10$ minutes."
        },
        {
         "f": "[[normal 6 2.5 | 10 oo | xl Delay (minutes)]]",
         "c": ""
        },
        {
         "w": "$P(X > 10)$, where $X$ is the delay in minutes",
         "r": "Name the variable and the area.",
         "m": "M1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "$a = 10$, no upper limit"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "w": "$= 0.0548$ $(0.0547992\\ldots)$",
         "r": "Use Ncd from $10$ to $10^{99}$ with $\\sigma = 2.5$, $\\mu = 6$.",
         "m": "A1"
        },
        {
         "k": "The $z$-score is $1.6$, and only a small tail lies beyond it."
        }
       ],
       "ans": "$0.0548$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that a train is between $5$ and $8$ minutes late.",
       "sol": [
        {
         "p": "This is a band around the center, with an end on each side of the mean."
        },
        {
         "f": "[[normal 6 2.5 | 5 8 | xl Delay (minutes)]]",
         "c": ""
        },
        {
         "w": "$P(5 < X < 8)$",
         "r": "Write both limits.",
         "m": "M1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "$a = 5$, $b = 8$"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "w": "$= 0.444$ $(0.443566\\ldots)$",
         "r": "Use Ncd with these limits.",
         "m": "A1"
        },
        {
         "k": "The band is narrower than $3.5$ to $8.5$, which holds about $68\\%$."
        }
       ],
       "ans": "$0.444$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "In a year, $400$ morning trains run. About how many are more than $10$ minutes late?",
       "sol": [
        {
         "p": "Apply the probability from part (a) to every train of the year."
        },
        {
         "w": "$400 \\times 0.0547992\\ldots$",
         "r": "Multiply the number of trains by the probability.",
         "m": "M1",
         "rules": [
          [
           "Expected number",
           "$n \\times P(A)$",
           "$n = 400$"
          ]
         ],
         "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
        },
        {
         "w": "$= 21.9$, so about $22$ trains",
         "r": "Round to a whole number of trains.",
         "m": "A1"
        },
        {
         "k": "$5\\%$ of $400$ is $20$, so a few more fits."
        }
       ],
       "ans": "About $22$ trains"
      }
     ],
     "marks": 6
    },
    {
     "id": "s3-p5-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Two cutting machines",
     "stem": "A rod is accepted if its length is between $49.5$ mm and $50.5$ mm. The lengths from two machines are normal.\n\n| Machine ¦ Mean (mm) ¦ Standard deviation (mm)\n| A ¦ $50$ ¦ $0.4$\n| B ¦ $50.1$ ¦ $0.2$\n\nGive rounded answers to $3$ significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the percent of rods from each machine that is accepted.",
       "sol": [
        {
         "p": "The limits are the same for both machines. Only $\\mu$ and $\\sigma$ change."
        },
        {
         "f": "[[density 48.8 51.2 0.4 | n 50 0.4 A | n 50.1 0.2 B | xl Length (mm)]]",
         "c": "B is slightly off center, but much narrower."
        },
        {
         "w": "A: $P(49.5 < X < 50.5)$ with $\\sigma = 0.4$, $\\mu = 50$",
         "r": "Write the area for machine A.",
         "m": "M1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "$a = 49.5$, $b = 50.5$"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "w": "$= 0.789$, so $78.9\\%$",
         "r": "Use Ncd.",
         "m": "A1"
        },
        {
         "w": "B: $P(49.5 < X < 50.5)$ with $\\sigma = 0.2$, $\\mu = 50.1$",
         "r": "Write the area for machine B.",
         "m": "M1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "$a = 49.5$, $b = 50.5$"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "w": "$= 0.976$, so $97.6\\%$",
         "r": "Use Ncd again with the new values.",
         "m": "A1"
        },
        {
         "k": "For A the limits are $1.25$ standard deviations away, between the $68\\%$ and the $95\\%$ marks."
        }
       ],
       "ans": "A $78.9\\%$, B $97.6\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The manager prefers machine A \"because its mean is exactly right\". Use your answers to advise the manager.",
       "sol": [
        {
         "p": "The aim is accepted rods, so judge each machine by its share of them."
        },
        {
         "w": "B gives $97.6\\%$ accepted rods against $78.9\\%$ for A",
         "r": "Quote the numbers that decide it.",
         "m": "M1"
        },
        {
         "w": "Choose B: its lengths vary less, and this matters more than being $0.1$ mm off center",
         "r": "Give the advice with a reason about spread.",
         "m": "R1",
         "rules": [
          [
           "Reading a normal curve",
           "the peak is at $\\mu$, and the curve changes from bending down to bending up at $\\mu \\pm \\sigma$",
           ""
          ]
         ],
         "y": "The two numbers $\\mu$ and $\\sigma$ fix the whole curve, so its center and those turning points give both."
        },
        {
         "k": "In $1000$ rods, A would waste about $211$ and B about $24$."
        }
       ],
       "ans": "Machine B, because its smaller spread gives more accepted rods"
      }
     ],
     "marks": 6
    },
    {
     "id": "s3-p5-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A bicycle route",
     "stem": "The time that a cyclist takes for a route is normal with mean $48$ minutes and standard deviation $6$ minutes. Give rounded answers to $4$ decimal places.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the probability that a ride takes less than $42$ minutes. Compare it with the empirical rule.",
       "sol": [
        {
         "p": "$42$ is one standard deviation below the mean, so there are two ways to get the area."
        },
        {
         "f": "[[normal 48 6 | -oo 42 | xl Time (minutes)]]",
         "c": ""
        },
        {
         "w": "$P(X < 42) = 0.1587$ $(0.158655\\ldots)$",
         "r": "Use Ncd from $-10^{99}$ to $42$ with $\\sigma = 6$, $\\mu = 48$.",
         "m": "A1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "no lower limit, $b = 42$"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "w": "The empirical rule gives $\\dfrac{100\\% - 68\\%}{2} = 16\\%$, almost the same",
         "r": "Halve the share outside one standard deviation.",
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
         "k": "The two differ by less than $0.2$ percentage points."
        }
       ],
       "ans": "$0.1587$, close to $16\\%$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A ride took longer than the mean. Find the probability that it took longer than $57$ minutes.",
       "sol": [
        {
         "p": "We already know the ride is in the upper half, so that half becomes the new whole."
        },
        {
         "f": "[[normal 48 6 | 57 oo | xl Time (minutes)]]",
         "c": ""
        },
        {
         "w": "$P(X > 57) = 0.0668$ $(0.0668072\\ldots)$",
         "r": "Find the tail beyond $57$ minutes.",
         "m": "A1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "$a = 57$, no upper limit"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "w": "$\\dfrac{0.0668072\\ldots}{0.5}$",
         "r": "Divide by the probability of being above the mean.",
         "m": "M1",
         "rules": [
          [
           "Conditional probability",
           "$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{n(A \\cap B)}{n(B)}$",
           "$A$: longer than $57$; $B$: longer than the mean"
          ]
         ],
         "y": "Knowing that $B$ happened leaves only the outcomes in $B$. Count how many of those are also in $A$."
        },
        {
         "w": "$= 0.1336$ $(0.133614\\ldots)$",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "k": "Knowing that the ride was slow doubles the chance, since half of all rides are ruled out."
        }
       ],
       "ans": "$0.1336$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Today the ride took $62$ minutes. Call a time unusual if fewer than $5\\%$ of rides take that long or longer. Is today's ride unusual? Suggest what this could mean.",
       "sol": [
        {
         "p": "Find the share of rides at least as long as today's, then compare it with $5\\%$."
        },
        {
         "w": "$P(X \\ge 62) = 0.0098$ $(0.00981533\\ldots)$",
         "r": "Use Ncd from $62$ to $10^{99}$.",
         "m": "M1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "$a = 62$, no upper limit"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "w": "This is less than $5\\%$, so the ride is unusual",
         "r": "Compare with the limit.",
         "m": "A1"
        },
        {
         "w": "Something may have been different today, such as a flat tire or road work",
         "r": "Offer a cause that fits the context.",
         "m": "R1"
        },
        {
         "k": "The $z$-score is $\\dfrac{62 - 48}{6} = 2.33$, beyond two standard deviations."
        }
       ],
       "ans": "Yes, unusual ($0.0098 < 0.05$)"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Inverse normal, and finding an unknown mean or standard deviation",
   "skills": "3.6",
   "topic": "The normal distribution",
   "uses": [
    1,
    5
   ],
   "goal": "Work backward from a share of the data to a value, a mean or a standard deviation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "s3-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which question needs the inverse normal command (InvN)?",
     "opts": [
      {
       "t": "How many standard deviations is $50$ minutes from the mean?",
       "fb": "This needs only the $z$-score formula.",
       "ok": false,
       "y": "Mixed up the inverse normal with standardizing."
      },
      {
       "t": "What percent of runners finish in under $50$ minutes?",
       "fb": "Here the value is known.",
       "ok": false,
       "y": "Chose InvN for a question that asks for an area."
      },
      {
       "t": "The fastest $15\\%$ of runners win a medal. What time do they need?",
       "fb": "The share is known and the value is not.",
       "ok": true
      },
      {
       "t": "What is the probability that a runner needs more than an hour?",
       "fb": "This asks for an area.",
       "ok": false,
       "y": "Did not see that a probability is the answer, not the input."
      }
     ],
     "sol": [
      {
       "p": "Sort the information: which one is given, the area or the value on the axis?"
      },
      {
       "f": "[[normal 0 1 | -oo -1.0364 | lab ? | mean $\\mu$ | in 15% | xl Time]]",
       "c": "The area is known and the boundary is wanted."
      },
      {
       "w": "InvN goes from an area to a value",
       "r": "This matches \"$15\\%$\" given and \"what time\" asked.",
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
       "k": "The other three give a time and never a share."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The top $20\\%$ of scores get an A. Scores are normal. Which area on the left do you enter in InvN to find the lowest A?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$0.2$",
       "fb": "This gives a score below the mean.",
       "ok": false,
       "y": "Entered the area on the right."
      },
      {
       "t": "$0.3$",
       "fb": "The area must start at the far left.",
       "ok": false,
       "y": "Entered the area between the mean and the boundary."
      },
      {
       "t": "$0.6$",
       "fb": "Only one tail is cut off.",
       "ok": false,
       "y": "Took away $0.2$ at both ends."
      },
      {
       "t": "$0.8$",
       "fb": "The area on the left of the boundary is $1 - 0.2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "InvN counts from the far left, so turn \"top\" into the share below."
      },
      {
       "f": "[[normal 0 1 | -oo 0.8416 | lab lowest_A | mean $\\mu$ | in 0.8 | xl Score]]",
       "c": "The A grades are the unshaded $20\\%$ on the right."
      },
      {
       "w": "$1 - 0.2 = 0.8$",
       "r": "Take the top share from the whole area.",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the event is getting an A"
        ],
        [
         "Inverse normal",
         "InvN turns an area on the left into the value at its right edge",
         ""
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$.\nAreas to the left grow steadily from $0$ to $1$, so each area belongs to exactly one value."
      },
      {
       "k": "The boundary must be above the mean, so its area on the left must be more than $0.5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p6-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "The heights of some plants are normal with an unknown mean $\\mu$ and standard deviation $5$ cm. You know that $30\\%$ of the plants are shorter than $40$ cm. What do you find first?",
     "opts": [
      {
       "t": "$\\mu = \\dfrac{40}{0.3}$",
       "fb": "A share of the plants is not a share of the height.",
       "ok": false,
       "y": "Treated the percent as part of the mean."
      },
      {
       "t": "$\\mu = 40 + 0.3(5)$",
       "fb": "$0.3$ is an area, not a number of standard deviations.",
       "ok": false,
       "y": "Used the area as a $z$-score."
      },
      {
       "t": "The $z$-score with an area of $0.3$ on its left",
       "fb": "It needs no mean or standard deviation.",
       "ok": true
      },
      {
       "t": "InvN with area $0.3$, $\\sigma = 5$, $\\mu = 40$",
       "fb": "$40$ is not the mean.",
       "ok": false,
       "y": "Used the given value in place of the mean."
      }
     ],
     "sol": [
      {
       "p": "The mean is missing, so the calculator cannot use the real scale yet. Use the standard scale."
      },
      {
       "f": "[[normal 0 1 | -oo -0.5244 | lab 40 | mean $\\mu$ | in 0.3 | xl Height (cm)]]",
       "c": "$40$ cm is at the point with $30\\%$ of the area on its left."
      },
      {
       "w": "$z = -0.524$ $(-0.524400\\ldots)$",
       "r": "Use InvN with area $0.3$, $\\sigma = 1$, $\\mu = 0$.",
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
       "w": "$-0.524400\\ldots = \\dfrac{40 - \\mu}{5}$",
       "r": "Then one equation gives the mean.",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 40$, $\\sigma = 5$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "k": "Fewer than half are below $40$ cm, so $z$ should be negative."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A normal variable has mean $65$, and $15\\%$ of its values are above $74$. What is the standard deviation, to 3 significant figures?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$9.33$",
       "fb": "Use the $z$-score, not a product.",
       "ok": false,
       "y": "Multiplied $9$ by the $z$-score."
      },
      {
       "t": "$-8.68$",
       "fb": "A standard deviation is never negative.",
       "ok": false,
       "y": "Used the $z$-score of the lower tail."
      },
      {
       "t": "$60$",
       "fb": "$0.15$ is an area.",
       "ok": false,
       "y": "Divided the distance by the area."
      },
      {
       "t": "$8.68$",
       "fb": "$z = 1.036$ matches a distance of $9$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The distance $74 - 65$ is known in units. Find it in standard deviations too."
      },
      {
       "f": "[[normal 65 8.6836 | 74 oo | in 15%]]",
       "c": "The boundary has $85\\%$ of the area on its left."
      },
      {
       "w": "$z = 1.036$ $(1.03643\\ldots)$",
       "r": "Use InvN with area $0.85$, $\\sigma = 1$, $\\mu = 0$.",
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
       "w": "$\\sigma = \\dfrac{74 - 65}{1.03643\\ldots} = 8.68$",
       "r": "Solve $z = \\dfrac{x - \\mu}{\\sigma}$ for $\\sigma$.",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 74$, $\\mu = 65$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "k": "About $16\\%$ would be above one standard deviation, so $\\sigma$ should be just under $9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p6-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "$X$ is normal with mean $82$ and standard deviation $7$. What is the 30th percentile of $X$? Give the answer to $3$ significant figures.",
     "opts": [
      {
       "t": "$24.6$",
       "fb": "This is $30\\%$ of the mean.",
       "ok": false,
       "y": "Took a percent of the mean."
      },
      {
       "t": "$85.7$",
       "fb": "This has $70\\%$ below it.",
       "ok": false,
       "y": "Used the area on the right."
      },
      {
       "t": "$78.3$",
       "fb": "$30\\%$ of the values are below this.",
       "ok": true
      },
      {
       "t": "$79.9$",
       "fb": "This moves $0.3$ standard deviations down.",
       "ok": false,
       "y": "Used $0.3$ as the $z$-score."
      }
     ],
     "sol": [
      {
       "p": "A percentile is an area on the left, so InvN can take it as it is."
      },
      {
       "f": "[[normal 82 7 | -oo 78.33 | lab ? | in 30% | xl $x$]]",
       "c": ""
      },
      {
       "w": "$78.3$ $(78.3291\\ldots)$",
       "r": "Use InvN with tail Left, area $0.3$, $\\sigma = 7$, $\\mu = 82$.",
       "rules": [
        [
         "Inverse normal",
         "InvN turns an area on the left into the value at its right edge",
         ""
        ],
        [
         "Percentile",
         "the percent of the data values that are at or below a value",
         ""
        ]
       ],
       "y": "Areas to the left grow steadily from $0$ to $1$, so each area belongs to exactly one value.\nIt gives a position among the others, so it needs only a count and not the size of the values."
      },
      {
       "k": "The value is about half a standard deviation below the mean, as the 30th percentile should be."
      }
     ],
     "marks": 1
    },
    {
     "id": "s3-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Jars of honey",
     "stem": "The mass of honey in a jar is normal with mean $250$ g and standard deviation $6$ g. Give rounded answers to $3$ significant figures.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the 90th percentile of the masses.",
       "sol": [
        {
         "p": "The 90th percentile has $90\\%$ of the area on its left."
        },
        {
         "f": "[[normal 250 6 | -oo 257.69 | lab $x$ | in 90% | xl Mass (g)]]",
         "c": ""
        },
        {
         "w": "$P(X < x) = 0.9$",
         "r": "Let $x$ be the 90th percentile and $X$ the mass of a jar.",
         "m": "M1",
         "rules": [
          [
           "Percentile",
           "the percent of the data values that are at or below a value",
           ""
          ]
         ],
         "y": "It gives a position among the others, so it needs only a count and not the size of the values."
        },
        {
         "w": "$x = 258$ $(257.689\\ldots)$ g",
         "r": "Use InvN with tail Left, area $0.9$, $\\sigma = 6$, $\\mu = 250$.",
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
         "k": "$258$ g is between one and two standard deviations above the mean."
        }
       ],
       "ans": "$258$ g"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The lightest $5\\%$ of the jars are filled again. Below which mass is a jar filled again?",
       "sol": [
        {
         "p": "\"Lightest\" means the left tail, so its area goes straight into InvN."
        },
        {
         "f": "[[normal 250 6 | -oo 240.13 | lab $k$ | in 5% | xl Mass (g)]]",
         "c": ""
        },
        {
         "w": "$P(X < k) = 0.05$",
         "r": "Let $k$ be the limit in grams.",
         "m": "M1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "no lower limit, $b = k$"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "w": "$k = 240$ $(240.130\\ldots)$ g",
         "r": "Use InvN with area $0.05$.",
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
         "k": "The answer is on the left of the mean, as the lightest jars are."
        }
       ],
       "ans": "$240$ g"
      }
     ],
     "marks": 4
    },
    {
     "id": "s3-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Setting a machine",
     "stem": "A machine fills cups with coffee. The volume is normal with standard deviation $3.2$ ml, and the mean $\\mu$ can be set. The company wants only $10\\%$ of the cups to have less than $200$ ml. Give rounded answers to $2$ decimal places.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the $z$-score of $200$ ml.",
       "sol": [
        {
         "p": "The share below $200$ ml is given, so the standard normal curve gives the $z$-score."
        },
        {
         "f": "[[normal 0 1 | -oo -1.2816 | lab 200 | mean $\\mu$ | in 10% | xl Volume (ml)]]",
         "c": ""
        },
        {
         "w": "$P(Z < z) = 0.1$",
         "r": "Let $Z$ be the standard normal variable.",
         "m": "M1",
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
         "w": "$z = -1.28$ $(-1.28155\\ldots)$",
         "r": "Use InvN with area $0.1$, $\\sigma = 1$, $\\mu = 0$.",
         "m": "A1"
        },
        {
         "k": "$200$ ml is below the mean, so a negative $z$-score is right."
        }
       ],
       "ans": "$-1.28$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the mean that the company should set.",
       "sol": [
        {
         "p": "The $z$-score links the value, the mean and the standard deviation. Only the mean is unknown."
        },
        {
         "w": "$-1.28155\\ldots = \\dfrac{200 - \\mu}{3.2}$",
         "r": "Put the $z$-score into the formula.",
         "m": "M1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           "$x = 200$, $\\sigma = 3.2$"
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "w": "$200 - \\mu = -4.10096\\ldots$",
         "r": "Multiply both sides by $3.2$.",
         "m": "M1"
        },
        {
         "w": "$\\mu = 204.10$ $(204.100\\ldots)$ ml",
         "r": "Subtract from $200$.",
         "m": "A1"
        },
        {
         "k": "With $\\mu = 204.1$, Ncd gives $P(X < 200) = 0.1$."
        }
       ],
       "ans": "$204.10$ ml"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "The company buys a machine with a smaller standard deviation. Should it set a higher or a lower mean to keep the $10\\%$? Explain.",
       "sol": [
        {
         "p": "Keep the $z$-score fixed and see what happens to the distance between $200$ and $\\mu$."
        },
        {
         "w": "Lower: $200$ ml must stay $1.28$ standard deviations below the mean, and each one is now shorter",
         "r": "Say how the distance changes.",
         "m": "R1",
         "rules": [
          [
           "Value from a z-score",
           "$x = \\mu + z\\sigma$",
           "$x = 200$, $z = -1.28$"
          ]
         ],
         "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
        },
        {
         "k": "With $\\sigma = 1$ the mean would be only $201$ ml, which also saves coffee."
        }
       ],
       "ans": "Lower"
      }
     ],
     "marks": 6
    },
    {
     "id": "s3-p6-f3",
     "type": "frq",
     "level": "On-level",
     "title": "The middle of the times",
     "stem": "The time that customers spend in a café is normal with mean $50$ minutes. The middle $80\\%$ of customers stay between $38$ and $62$ minutes. Give rounded answers to $3$ significant figures.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the standard deviation.",
       "sol": [
        {
         "p": "Work out how much area is on the left of $62$. This gives its $z$-score."
        },
        {
         "f": "[[normal 50 9.3636 | 38 62 | in 80% | xl Time (minutes)]]",
         "c": "The remaining $20\\%$ is shared by the two tails, so $90\\%$ is on the left of $62$."
        },
        {
         "w": "$0.1 + 0.8 = 0.9$, so $z = 1.28$ $(1.28155\\ldots)$",
         "r": "Use InvN with area $0.9$, $\\sigma = 1$, $\\mu = 0$.",
         "m": "M1",
         "rules": [
          [
           "Inverse normal",
           "InvN turns an area on the left into the value at its right edge",
           ""
          ],
          [
           "Normal curve symmetry",
           "$P(X < \\mu - d) = P(X > \\mu + d)$",
           ""
          ]
         ],
         "y": "Areas to the left grow steadily from $0$ to $1$, so each area belongs to exactly one value.\nThe curve is a mirror image on the two sides of the mean $\\mu$."
        },
        {
         "w": "$1.28155\\ldots = \\dfrac{62 - 50}{\\sigma}$",
         "r": "Put the $z$-score of $62$ into the formula.",
         "m": "M1",
         "rules": [
          [
           "Standard score",
           "$z = \\dfrac{x - \\mu}{\\sigma}$",
           "$x = 62$, $\\mu = 50$"
          ]
         ],
         "y": "It counts how many standard deviations $x$ lies from the mean."
        },
        {
         "w": "$\\sigma = 9.36$ $(9.36364\\ldots)$ minutes",
         "r": "Divide $12$ by the $z$-score.",
         "m": "A1"
        },
        {
         "k": "The middle $80\\%$ reaches further than one standard deviation, so $\\sigma$ must be under $12$."
        }
       ],
       "ans": "$9.36$ minutes"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the probability that a customer stays longer than $70$ minutes.",
       "sol": [
        {
         "p": "The spread is known now, so this is an area question again."
        },
        {
         "f": "[[normal 50 9.3636 | 70 oo | xl Time (minutes)]]",
         "c": ""
        },
        {
         "w": "$P(X > 70)$ with $\\sigma = 9.36364\\ldots$",
         "r": "Use the unrounded standard deviation.",
         "m": "M1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "$a = 70$, no upper limit"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "w": "$= 0.0163$ $(0.0163429\\ldots)$",
         "r": "Use Ncd from $70$ to $10^{99}$ with $\\mu = 50$.",
         "m": "A1"
        },
        {
         "k": "$70$ is more than two standard deviations up, so the tail is below $2.5\\%$."
        }
       ],
       "ans": "$0.0163$"
      }
     ],
     "marks": 5
    },
    {
     "id": "s3-p6-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Two unknowns",
     "stem": "The lengths of a kind of fish are normal. $15\\%$ of the fish are shorter than $12$ cm and $25\\%$ are longer than $20$ cm. Give rounded answers to $3$ significant figures.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the $z$-scores of $12$ cm and $20$ cm.",
       "sol": [
        {
         "p": "Each length comes with a share, so each gives one $z$-score. Watch which side the share is on."
        },
        {
         "f": "[[density 0 34 0 | n 16.846 4.676 | under 2.8 12 15% | mark 12 12 | mark 20 20 | br 20 30.9 1 25% | noticks | xl Length (cm)]]",
         "c": "$75\\%$ of the area is on the left of $20$ cm."
        },
        {
         "w": "$12$ cm: $z = -1.04$ $(-1.03643\\ldots)$",
         "r": "Use InvN with area $0.15$, $\\sigma = 1$, $\\mu = 0$.",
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
         "w": "$20$ cm: $z = 0.674$ $(0.674489\\ldots)$",
         "r": "Use InvN with area $1 - 0.25 = 0.75$.",
         "m": "A1"
        },
        {
         "k": "The signs differ, so the mean is between $12$ cm and $20$ cm."
        }
       ],
       "ans": "$-1.04$ and $0.674$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find the mean and the standard deviation.",
       "sol": [
        {
         "p": "Two $z$-scores give two equations in $\\mu$ and $\\sigma$. Subtracting them removes $\\mu$."
        },
        {
         "w": "$12 = \\mu - 1.03643\\ldots\\sigma$ and $20 = \\mu + 0.674489\\ldots\\sigma$",
         "r": "Write each length from its $z$-score.",
         "m": "M1",
         "rules": [
          [
           "Value from a z-score",
           "$x = \\mu + z\\sigma$",
           "$x = 12$ and $x = 20$"
          ]
         ],
         "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
        },
        {
         "w": "$8 = 1.71092\\ldots\\sigma$",
         "r": "Subtract the first equation from the second.",
         "m": "M1"
        },
        {
         "w": "$\\sigma = 4.68$ $(4.67583\\ldots)$ cm",
         "r": "Divide by $1.71092\\ldots$",
         "m": "A1"
        },
        {
         "w": "$\\mu = 20 - 0.674489\\ldots(4.67583\\ldots) = 16.8$ $(16.8461\\ldots)$ cm",
         "r": "Use one of the equations.",
         "m": "A1"
        },
        {
         "k": "The first equation agrees: $16.846 - 1.0364(4.6758) = 12.0$."
        }
       ],
       "ans": "$\\mu = 16.8$ cm, $\\sigma = 4.68$ cm"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A net catches only fish between $15$ cm and $18$ cm. What share of the fish is this?",
       "sol": [
        {
         "p": "Use the two unrounded values from part (b) in Ncd."
        },
        {
         "w": "$P(15 < X < 18)$ with $\\sigma = 4.67583\\ldots$, $\\mu = 16.8461\\ldots$",
         "r": "Write the area between the two lengths.",
         "m": "M1",
         "rules": [
          [
           "Normal probability",
           "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
           "$a = 15$, $b = 18$"
          ]
         ],
         "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
        },
        {
         "w": "$= 0.251$ $(0.250971\\ldots)$",
         "r": "Use Ncd.",
         "m": "A1"
        },
        {
         "k": "The band is $3$ cm wide, less than one standard deviation, so well under $68\\%$ is right."
        }
       ],
       "ans": "$0.251$, about a quarter"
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
   "id": "s3-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The list shows the ages of $10$ players in order: $13, 14, 14, 15, 16, 16, 16, 17, 18, 21$. What is the percentile of a player aged $16$?",
   "opts": [
    {
     "t": "30th",
     "fb": "These are the older players.",
     "ok": false,
     "y": "Counted the wrong side of the value."
    },
    {
     "t": "60th",
     "fb": "Three players share the age $16$.",
     "ok": false,
     "y": "Included the value $16$ only twice."
    },
    {
     "t": "70th",
     "fb": "Seven players are $16$ or younger.",
     "ok": true
    },
    {
     "t": "40th",
     "fb": "Include the players who are $16$.",
     "ok": false,
     "y": "Counted only the players who are younger."
    }
   ],
   "sol": [
    {
     "p": "Count everyone at or below $16$, including all players of that age."
    },
    {
     "w": "$1 + 2 + 1 + 3 = 7$ players",
     "r": "Add the players aged $13$, $14$, $15$ and $16$."
    },
    {
     "w": "$\\dfrac{7}{10} = 70\\%$",
     "r": "Divide by the size of the group.",
     "rules": [
      [
       "Percentile",
       "the percent of the data values that are at or below a value",
       ""
      ]
     ],
     "y": "It gives a position among the others, so it needs only a count and not the size of the values."
    },
    {
     "k": "Three players are older, which leaves $7$ of the $10$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s3-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "The daily pay of the workers in a shop has mean $450$ baht and standard deviation $60$ baht. Everyone's pay is raised by $5\\%$ and then by another $25$ baht. What is the new standard deviation?",
   "opts": [
    {
     "t": "$88$ baht",
     "fb": "The $25$ baht is the same for everyone.",
     "ok": false,
     "y": "Added the fixed raise to the spread."
    },
    {
     "t": "$85$ baht",
     "fb": "The $5\\%$ matters and the $25$ baht does not.",
     "ok": false,
     "y": "Used only the part that has no effect."
    },
    {
     "t": "$60$ baht",
     "fb": "A percent raise gives more to those who earn more.",
     "ok": false,
     "y": "Assumed that a raise never changes the spread."
    },
    {
     "t": "$63$ baht",
     "fb": "Only the $5\\%$ spreads the pay out.",
     "ok": true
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
    2
   ],
   "calc": true
  },
  {
   "id": "s3-a-s-m3",
   "type": "mcq",
   "kind": "First step",
   "stem": "The delay of a flight is uniform between $0$ and $40$ minutes. Which calculation gives the probability of a delay of more than $25$ minutes?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$25 \\times \\dfrac{1}{40}$",
     "fb": "This is the chance of a shorter delay.",
     "ok": false,
     "y": "Used the part below $25$ minutes."
    },
    {
     "t": "$15 \\times \\dfrac{1}{40}$",
     "fb": "The strip goes from $25$ to $40$.",
     "ok": true
    },
    {
     "t": "$15 \\times \\dfrac{1}{25}$",
     "fb": "The rectangle is $40$ minutes wide.",
     "ok": false,
     "y": "Divided by the boundary and not by the full width."
    },
    {
     "t": "$1 - \\dfrac{15}{40}$",
     "fb": "This takes away the part you want.",
     "ok": false,
     "y": "Subtracted the wanted area from the whole."
    }
   ],
   "sol": [
    {
     "p": "Sketch the rectangle and find the base and height of the part on the right of $25$."
    },
    {
     "f": "[[density -5 45 5 | u 0 40 | under 25 40 | xl Delay (minutes)]]",
     "c": ""
    },
    {
     "w": "$(40 - 25) \\times \\dfrac{1}{40} = 0.375$",
     "r": "Multiply the base of the strip by the height.",
     "rules": [
      [
       "Uniform density",
       "$\\text{height} = \\dfrac{1}{b - a}$ and $\\text{area} = \\text{base} \\times \\text{height}$",
       "$a = 0$, $b = 40$"
      ]
     ],
     "y": "The region is a rectangle of area $1$, so its height is $1$ divided by its width."
    },
    {
     "k": "The part below $25$ minutes has area $0.625$, and the two areas make the whole."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s3-a-s-m4",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "The diameters of oranges are normal with mean $72$ mm and standard deviation $5$ mm. About what percent of oranges have a diameter between $62$ mm and $67$ mm?",
   "opts": [
    {
     "t": "$47.5\\%$",
     "fb": "This goes all the way to the mean.",
     "ok": false,
     "y": "Took the part between $62$ mm and $72$ mm."
    },
    {
     "t": "$27\\%$",
     "fb": "This also counts the strip on the other side.",
     "ok": false,
     "y": "Subtracted $68\\%$ from $95\\%$ and forgot to halve."
    },
    {
     "t": "$34\\%$",
     "fb": "This strip is next to the mean.",
     "ok": false,
     "y": "Took the part between $67$ mm and $72$ mm."
    },
    {
     "t": "$13.5\\%$",
     "fb": "This is the strip from two to one standard deviations below the mean.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Write both limits in standard deviations, then find the strip as a difference of two areas."
    },
    {
     "f": "[[density 57 87 5 | n 72 5 | under 62 67 | br 67 77 1 68% | br 62 82 2 95% | xl Diameter (mm)]]",
     "c": "The shaded strip is half of what is between the two middle parts."
    },
    {
     "w": "$62 = 72 - 2(5)$ and $67 = 72 - 5$",
     "r": "Locate the limits.",
     "rules": [
      [
       "Value from a z-score",
       "$x = \\mu + z\\sigma$",
       "$\\mu = 72$, $\\sigma = 5$"
      ]
     ],
     "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
    },
    {
     "w": "$\\dfrac{95\\% - 68\\%}{2} = 13.5\\%$",
     "r": "Take away the inner part and halve the rest.",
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
     "k": "From the mean outward the parts are $34 + 13.5 + 2.5 = 50$, one half of the curve."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s3-a-s-m5",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The life of a light is normal with mean $5.2$ years and standard deviation $0.6$ years. The maker claims that at least $90\\%$ of the lights last more than $4.5$ years. Is the claim true under this model? Give the answer to $3$ significant figures.",
   "hint": "sketch",
   "opts": [
    {
     "t": "No, because $P(X < 4.5) = 0.878$.",
     "fb": "Check which side the area is on.",
     "ok": false,
     "y": "Exchanged the two sides of the boundary."
    },
    {
     "t": "Yes, because $4.5$ years is less than the mean.",
     "fb": "That only shows more than half last longer.",
     "ok": false,
     "y": "Used the position of the mean instead of the area."
    },
    {
     "t": "No, because $P(X > 4.5) = 0.878$.",
     "fb": "This is just under $90\\%$.",
     "ok": true
    },
    {
     "t": "Yes, because $P(X > 4.5) = 0.878$.",
     "fb": "Compare this number with $90\\%$.",
     "ok": false,
     "y": "Found the right probability but compared it wrongly."
    }
   ],
   "sol": [
    {
     "p": "Find the share of lights above $4.5$ years and compare it with the share in the claim."
    },
    {
     "f": "[[normal 5.2 0.6 | 4.5 oo | xl Life (years)]]",
     "c": ""
    },
    {
     "w": "$P(X > 4.5) = 0.878$ $(0.878327\\ldots)$",
     "r": "Use Ncd from $4.5$ to $10^{99}$ with $\\sigma = 0.6$, $\\mu = 5.2$.",
     "rules": [
      [
       "Normal probability",
       "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
       "$a = 4.5$, no upper limit"
      ]
     ],
     "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
    },
    {
     "w": "$0.878 < 0.90$",
     "r": "Compare with the claim."
    },
    {
     "k": "Then about $12\\%$ fail before $4.5$ years, more than the $10\\%$ that the claim allows."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s3-a-s-m6",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "The masses of puppies are normal with mean $5.2$ kg and standard deviation $0.6$ kg. $15\\%$ of the puppies are heavier than $k$ kg. What is $k$? Give the answer to $3$ significant figures.",
   "hint": "sketch",
   "opts": [
    {
     "t": "$4.58$",
     "fb": "$15\\%$ of the puppies are lighter than this.",
     "ok": false,
     "y": "Entered $0.15$ as the area on the left."
    },
    {
     "t": "$5.98$",
     "fb": "This is $15\\%$ more than the mean.",
     "ok": false,
     "y": "Raised the mean by $15\\%$."
    },
    {
     "t": "$5.29$",
     "fb": "$0.15$ is not a number of standard deviations.",
     "ok": false,
     "y": "Added $0.15$ standard deviations to the mean."
    },
    {
     "t": "$5.82$",
     "fb": "$85\\%$ of the puppies are lighter than this.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "\"Heavier\" is an area on the right. Change it to the area on the left for InvN."
    },
    {
     "f": "[[normal 5.2 0.6 | 5.8219 oo | lab $k$ | in 15% | xl Mass (kg)]]",
     "c": ""
    },
    {
     "w": "$1 - 0.15 = 0.85$",
     "r": "Find the area on the left of $k$.",
     "rules": [
      [
       "Complement rule",
       "$P(\\text{not } A) = 1 - P(A)$",
       "the event is being heavier than $k$"
      ]
     ],
     "y": "$A$ either happens or it does not, so the two chances add to $1$."
    },
    {
     "w": "$k = 5.82$ $(5.82186\\ldots)$",
     "r": "Use InvN with area $0.85$, $\\sigma = 0.6$, $\\mu = 5.2$.",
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
     "k": "Only $15\\%$ are heavier, so $k$ is about one standard deviation up, near $5.8$ kg."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s3-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Two jumps",
   "stem": "Beam competes in the long jump and the high jump.\n\n| Event ¦ Beam's result (m) ¦ Mean of all students (m) ¦ Standard deviation (m)\n| Long jump ¦ $5.40$ ¦ $4.90$ ¦ $0.40$\n| High jump ¦ $1.52$ ¦ $1.40$ ¦ $0.08$\n\nGive rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "In which event did Beam do better compared with the other students? Show your working.",
     "sol": [
      {
       "p": "A jump of $5.40$ m cannot be compared with one of $1.52$ m directly. Standardize both."
      },
      {
       "w": "Long jump: $z = \\dfrac{5.40 - 4.90}{0.40} = 1.25$",
       "r": "Use the mean and standard deviation of this event.",
       "m": "M1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 5.40$, $\\mu = 4.90$, $\\sigma = 0.40$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "High jump: $z = \\dfrac{1.52 - 1.40}{0.08} = 1.5$",
       "r": "Do the same for the other event.",
       "m": "A1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 1.52$, $\\mu = 1.40$, $\\sigma = 0.08$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "The high jump, since $1.5 > 1.25$ and a longer or higher jump is better",
       "r": "Compare the two positions.",
       "m": "R1"
      },
      {
       "k": "In the long jump Beam would need $4.90 + 1.5(0.40) = 5.50$ m to match the high jump."
      }
     ],
     "ans": "The high jump"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Another student has a $z$-score of $-0.75$ in the long jump. How far did this student jump?",
     "sol": [
      {
       "p": "A negative $z$-score puts this student below the mean by three quarters of a standard deviation."
      },
      {
       "w": "$x = 4.90 + (-0.75)(0.40)$",
       "r": "Start at the mean and move down.",
       "m": "M1",
       "rules": [
        [
         "Value from a z-score",
         "$x = \\mu + z\\sigma$",
         "$\\mu = 4.90$, $z = -0.75$, $\\sigma = 0.40$"
        ]
       ],
       "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
      },
      {
       "w": "$= 4.60$ m",
       "r": "Subtract $0.30$ m.",
       "m": "A1"
      },
      {
       "k": "The jump is shorter than $4.90$ m but longer than $4.50$ m, one standard deviation below."
      }
     ],
     "ans": "$4.60$ m"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s3-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Electric scooters",
   "stem": "Renting a scooter costs $15$ baht plus $2.4$ baht for each minute. Last month, the lengths of the rentals had these statistics.\n\n| Mean ¦ Median ¦ Standard deviation ¦ Interquartile range\n| $25$ min ¦ $20$ min ¦ $10$ min ¦ $15$ min",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the same four statistics for the costs.",
     "sol": [
      {
       "p": "Cost is a stretch by $2.4$ and a slide by $15$. Use both for center, and only the stretch for spread."
      },
      {
       "w": "Mean: $15 + 2.4(25) = 75$ baht",
       "r": "Put the mean into the cost formula.",
       "m": "M1",
       "rules": [
        [
         "Linear change of data",
         "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
         "$a = 15$, $b = 2.4$, $\\bar{x} = 25$"
        ]
       ],
       "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
      },
      {
       "w": "Median: $15 + 2.4(20) = 63$ baht",
       "r": "Put the median in the same way.",
       "m": "A1"
      },
      {
       "w": "Standard deviation: $2.4(10) = 24$ baht",
       "r": "Multiply only.",
       "m": "A1",
       "rules": [
        [
         "Linear change of data",
         "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
         "$b = 2.4$, $s_x = 10$"
        ]
       ],
       "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
      },
      {
       "w": "Interquartile range: $2.4(15) = 36$ baht",
       "r": "Multiply only.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a constant",
         "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
         "the constant is $2.4$"
        ]
       ],
       "y": "Every value and every gap between values is stretched by the same factor."
      },
      {
       "k": "The mean is still $\\dfrac{75 - 63}{24} = 0.5$ standard deviations above the median, as it was with $5$ out of $10$ minutes."
      }
     ],
     "ans": "Mean $75$, median $63$, standard deviation $24$, interquartile range $36$, all in baht"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "One rental cost $123$ baht. Find its $z$-score, and the length of the rental.",
     "sol": [
      {
       "p": "Standardize the cost. The same $z$-score holds for the length."
      },
      {
       "w": "$z = \\dfrac{123 - 75}{24} = 2$",
       "r": "Use the mean and standard deviation of the costs.",
       "m": "A1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 123$, $\\mu = 75$, $\\sigma = 24$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "$25 + 2(10) = 45$ minutes",
       "r": "Move two standard deviations up from the mean length.",
       "m": "A1",
       "rules": [
        [
         "Value from a z-score",
         "$x = \\mu + z\\sigma$",
         "$\\mu = 25$, $z = 2$, $\\sigma = 10$"
        ]
       ],
       "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
      },
      {
       "k": "The formula gives $15 + 2.4(45) = 123$ baht."
      }
     ],
     "ans": "$z = 2$; $45$ minutes"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s3-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Arriving at a café",
   "stem": "A customer arrives at a random time during a $20$-minute period. The arrival time $X$, in minutes after 08:05, is uniform from $0$ to $20$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that the customer arrives between $4$ and $11$ minutes after 08:05.",
     "sol": [
      {
       "p": "Draw the rectangle for $20$ minutes and shade the part you want."
      },
      {
       "f": "[[density -5 25 5 | u 0 20 | under 4 11 | xl Minutes after 08:05]]",
       "c": ""
      },
      {
       "w": "$(11 - 4) \\times \\dfrac{1}{20}$",
       "r": "Multiply the base of the strip by the height of the curve.",
       "m": "M1",
       "rules": [
        [
         "Uniform density",
         "$\\text{height} = \\dfrac{1}{b - a}$ and $\\text{area} = \\text{base} \\times \\text{height}$",
         "$a = 0$, $b = 20$"
        ]
       ],
       "y": "The region is a rectangle of area $1$, so its height is $1$ divided by its width."
      },
      {
       "w": "$= 0.35$",
       "r": "Work out $\\dfrac{7}{20}$.",
       "m": "A1"
      },
      {
       "k": "Each minute has probability $0.05$, and $7 \\times 0.05 = 0.35$."
      }
     ],
     "ans": "$0.35$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$80\\%$ of customers arrive before time $t$. Find $t$.",
     "sol": [
      {
       "p": "Here the area is given, so write an equation for the base of the strip."
      },
      {
       "w": "$t \\times \\dfrac{1}{20} = 0.8$",
       "r": "Set the area on the left of $t$ equal to $0.8$.",
       "m": "M1",
       "rules": [
        [
         "Percentile",
         "the percent of the data values that are at or below a value",
         ""
        ],
        [
         "Uniform density",
         "$\\text{height} = \\dfrac{1}{b - a}$ and $\\text{area} = \\text{base} \\times \\text{height}$",
         "base $t$, height $\\dfrac{1}{20}$"
        ]
       ],
       "y": "It gives a position among the others, so it needs only a count and not the size of the values.\nThe region is a rectangle of area $1$, so its height is $1$ divided by its width."
      },
      {
       "w": "$t = 16$ minutes",
       "r": "Multiply both sides by $20$.",
       "m": "A1"
      },
      {
       "k": "The remaining $4$ minutes are $20\\%$ of the period."
      }
     ],
     "ans": "$t = 16$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "State the mean of $X$ and explain how the shape shows it.",
     "sol": [
      {
       "p": "Look for a line of symmetry of the density curve."
      },
      {
       "w": "$10$ minutes, because the rectangle is symmetric about its middle",
       "r": "Give the balance point with the reason.",
       "m": "R1",
       "rules": [
        [
         "Mean and median of a density curve",
         "the median halves the area; the mean is the balance point, pulled toward the long tail",
         ""
        ]
       ],
       "y": "Values far out in a tail weigh more in an average, but each one counts only once for the halfway point."
      },
      {
       "k": "The middle of $0$ and $20$ is $10$."
      }
     ],
     "ans": "$10$ minutes"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s3-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Reaction scores",
   "stem": "The scores on a memory test are normal with mean $100$ and standard deviation $12$. $600$ people take the test. Use the empirical rule. Give rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "About what percent of the people score between $76$ and $112$?",
     "sol": [
      {
       "p": "Count standard deviations to each limit, then add one part from each side of $100$."
      },
      {
       "f": "[[density 64 136 12 | n 100 12 | under 76 112 | br 76 100 1 47.5% | br 100 112 1 34% | xl Score]]",
       "c": ""
      },
      {
       "w": "$76$ is $2$ standard deviations below and $112$ is $1$ above",
       "r": "Divide each distance by $12$.",
       "m": "M1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$\\mu = 100$, $\\sigma = 12$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "$\\dfrac{95\\%}{2} + \\dfrac{68\\%}{2}$",
       "r": "Take half of each middle part.",
       "m": "M1",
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
       "w": "$= 81.5\\%$",
       "r": "Add $47.5$ and $34$.",
       "m": "A1"
      },
      {
       "k": "Outside the region are $2.5\\%$ on the left and $16\\%$ on the right, $18.5\\%$ in total."
      }
     ],
     "ans": "About $81.5\\%$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "About how many people score more than $124$?",
     "sol": [
      {
       "p": "$124$ is two standard deviations up, so find that tail and apply it to $600$ people."
      },
      {
       "w": "$\\dfrac{100\\% - 95\\%}{2} = 2.5\\%$",
       "r": "Halve the share outside two standard deviations.",
       "m": "M1",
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
       "w": "$0.025 \\times 600 = 15$ people",
       "r": "Multiply by the number of people.",
       "m": "A1",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$n = 600$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "k": "$1\\%$ of the people is $6$, so $2.5\\%$ is $15$."
      }
     ],
     "ans": "About $15$ people"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s3-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Water in a tank",
   "stem": "The amount of water used by a house in a day is normal with mean $640$ liters and standard deviation $80$ liters. Give rounded answers to $3$ significant figures.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that the house uses more than $700$ liters in a day.",
     "sol": [
      {
       "p": "The high amounts are on the right of $700$, less than one standard deviation from the mean."
      },
      {
       "f": "[[normal 640 80 | 700 oo | xl Water (liters)]]",
       "c": ""
      },
      {
       "w": "$P(X > 700)$, where $X$ is the amount in liters",
       "r": "Write the area you need.",
       "m": "M1",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "$a = 700$, no upper limit"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "w": "$= 0.227$ $(0.226627\\ldots)$",
       "r": "Use Ncd from $700$ to $10^{99}$ with $\\sigma = 80$, $\\mu = 640$.",
       "m": "A1"
      },
      {
       "k": "$16\\%$ of days are above $720$ liters, so a little more than that is right for $700$."
      }
     ],
     "ans": "$0.227$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that it uses between $600$ and $750$ liters.",
     "sol": [
      {
       "p": "Use the two amounts as the ends of one area."
      },
      {
       "f": "[[normal 640 80 | 600 750 | xl Water (liters)]]",
       "c": ""
      },
      {
       "w": "$P(600 < X < 750)$",
       "r": "Write both ends.",
       "m": "M1",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "$a = 600$, $b = 750$"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "w": "$= 0.607$ $(0.606896\\ldots)$",
       "r": "Use Ncd with these limits.",
       "m": "A1"
      },
      {
       "k": "The mean is inside the band, and the band is almost $1.9$ standard deviations wide, so a bit more than half is reasonable."
      }
     ],
     "ans": "$0.607$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "On about how many days in a year of $365$ days does the house use more than $700$ liters?",
     "sol": [
      {
       "p": "Use the unrounded probability from part (a) for each day."
      },
      {
       "w": "$365 \\times 0.226627\\ldots$",
       "r": "Multiply the number of days by the probability.",
       "m": "M1",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$n = 365$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "w": "$= 82.7$, so about $83$ days",
       "r": "Round to whole days.",
       "m": "A1"
      },
      {
       "k": "A quarter of a year is about $91$ days, and $0.227$ is a little less than a quarter."
      }
     ],
     "ans": "About $83$ days"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s3-a-s-f6",
   "type": "frq",
   "level": "Advanced",
   "title": "Speed on a road",
   "stem": "The speeds of cars on a road are normal with standard deviation $5$ km/h. $80\\%$ of the cars drive faster than $30$ km/h. Give rounded answers to $2$ decimal places.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the mean speed.",
     "sol": [
      {
       "p": "Turn \"$80\\%$ are faster\" into an area on the left, then into a $z$-score."
      },
      {
       "f": "[[normal 34.208 5 | 30 oo | in 80% | mean $\\mu$ | xl Speed (km/h)]]",
       "c": "The area on the left of $30$ is $0.2$."
      },
      {
       "w": "$z = -0.842$ $(-0.841621\\ldots)$",
       "r": "Use InvN with area $1 - 0.8 = 0.2$, $\\sigma = 1$, $\\mu = 0$.",
       "m": "M1",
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
       "w": "$-0.841621\\ldots = \\dfrac{30 - \\mu}{5}$",
       "r": "Put the $z$-score into the formula.",
       "m": "M1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 30$, $\\sigma = 5$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "$\\mu = 34.21$ $(34.2081\\ldots)$ km/h",
       "r": "Multiply by $5$ and solve for $\\mu$.",
       "m": "A1"
      },
      {
       "k": "Most cars are faster than $30$ km/h, so the mean must be greater than $30$."
      }
     ],
     "ans": "$34.21$ km/h"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The fastest $3\\%$ of drivers get a warning. Above which speed does a driver get a warning?",
     "sol": [
      {
       "p": "With the mean known, this is an inverse normal question on the real scale."
      },
      {
       "f": "[[normal 34.208 5 | 43.612 oo | lab $k$ | in 3% | mean 34.21 | xl Speed (km/h)]]",
       "c": ""
      },
      {
       "w": "$P(X < k) = 0.97$",
       "r": "Let $X$ be the speed of a car and let $k$ be the limit for a warning.",
       "m": "M1",
       "rules": [
        [
         "Complement rule",
         "$P(\\text{not } A) = 1 - P(A)$",
         "the event is getting a warning"
        ]
       ],
       "y": "$A$ either happens or it does not, so the two chances add to $1$."
      },
      {
       "w": "$k = 43.61$ $(43.6120\\ldots)$ km/h",
       "r": "Use InvN with area $0.97$, $\\sigma = 5$, $\\mu = 34.2081\\ldots$",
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
       "k": "This is $1.88$ standard deviations above the mean, close to the $2$ that leave $2.5\\%$."
      }
     ],
     "ans": "$43.61$ km/h"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s3-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Changing the thermometer",
   "stem": "The highest temperatures on days in a city are normal with mean $32^\\circ$C and standard deviation $2.5^\\circ$C. To change to degrees Fahrenheit, use $F = 1.8C + 32$. Give rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the $z$-score of a day with $37^\\circ$C and explain what it means.",
     "sol": [
      {
       "p": "Standardize, then put the number back into the story of the temperatures."
      },
      {
       "w": "$z = \\dfrac{37 - 32}{2.5} = 2$",
       "r": "Divide the distance from the mean by the standard deviation.",
       "m": "A1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 37$, $\\mu = 32$, $\\sigma = 2.5$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "The day is $2$ standard deviations hotter than the mean day",
       "r": "Say what is measured and in which direction.",
       "m": "R1"
      },
      {
       "k": "Two steps of $2.5$ degrees make the $5$ degrees between $32$ and $37$."
      }
     ],
     "ans": "$z = 2$: two standard deviations above the mean"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the mean and the standard deviation in degrees Fahrenheit.",
     "sol": [
      {
       "p": "The formula multiplies and adds. Decide which of the two changes each statistic."
      },
      {
       "w": "$1.8(32) + 32$",
       "r": "Put the mean into the formula.",
       "m": "M1",
       "rules": [
        [
         "Linear change of data",
         "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
         "$a = 32$, $b = 1.8$, $\\bar{x} = 32$"
        ]
       ],
       "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
      },
      {
       "w": "$= 89.6^\\circ$F",
       "r": "Work out $57.6 + 32$.",
       "m": "A1"
      },
      {
       "w": "$1.8(2.5) = 4.5^\\circ$F",
       "r": "Multiply the standard deviation, without adding $32$.",
       "m": "A1",
       "rules": [
        [
         "Linear change of data",
         "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
         "$b = 1.8$, $s_x = 2.5$"
        ]
       ],
       "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
      },
      {
       "k": "A day of $37^\\circ$C is $98.6^\\circ$F, and $89.6 + 2(4.5) = 98.6$."
      }
     ],
     "ans": "$89.6^\\circ$F and $4.5^\\circ$F"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Use the empirical rule to find about what percent of days are hotter than $94.1^\\circ$F.",
     "sol": [
      {
       "p": "Find the position of $94.1$ on the Fahrenheit scale first."
      },
      {
       "w": "$\\dfrac{94.1 - 89.6}{4.5} = 1$",
       "r": "Standardize with the Fahrenheit values.",
       "m": "M1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 94.1$, $\\mu = 89.6$, $\\sigma = 4.5$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "f": "[[density 76.1 103.1 4.5 | n 89.6 4.5 | under 94.1 103.1 16% | br 85.1 94.1 1 68% | xl Temperature (°F)]]",
       "c": ""
      },
      {
       "w": "$\\dfrac{100\\% - 68\\%}{2} = 16\\%$",
       "r": "Halve the share outside one standard deviation.",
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
       "k": "In Celsius this is $34.5^\\circ$C, also one standard deviation above the mean."
      }
     ],
     "ans": "About $16\\%$"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    2,
    4
   ],
   "calc": true
  },
  {
   "id": "s3-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Two suppliers of rope",
   "stem": "A shop buys pieces of rope that should be about $2$ m long. Lengths from supplier N are normal with mean $2$ m and standard deviation $0.3$ m. Lengths from supplier U are uniform between $1.4$ m and $2.6$ m. A piece is useful if it is between $1.8$ m and $2.4$ m. Give rounded answers to $3$ significant figures.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that a piece from supplier U is useful.",
     "sol": [
      {
       "p": "For a uniform model the probability is the area of a rectangle."
      },
      {
       "f": "[[density 1.2 2.8 0.2 | u 1.4 2.6 | under 1.8 2.4 | xl Length (m)]]",
       "c": ""
      },
      {
       "w": "$(2.4 - 1.8) \\times \\dfrac{1}{2.6 - 1.4}$",
       "r": "Multiply the base of the strip by the height.",
       "m": "M1",
       "rules": [
        [
         "Uniform density",
         "$\\text{height} = \\dfrac{1}{b - a}$ and $\\text{area} = \\text{base} \\times \\text{height}$",
         "$a = 1.4$, $b = 2.6$"
        ]
       ],
       "y": "The region is a rectangle of area $1$, so its height is $1$ divided by its width."
      },
      {
       "w": "$= 0.5$",
       "r": "Divide $0.6$ by $1.2$.",
       "m": "A1"
      },
      {
       "k": "The useful part is $0.6$ m wide, half of the full $1.2$ m."
      }
     ],
     "ans": "$0.5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a piece from supplier N is useful.",
     "sol": [
      {
       "p": "The limits are the same as before, but now the area is under a normal curve."
      },
      {
       "f": "[[normal 2 0.3 | 1.8 2.4 | xl Length (m)]]",
       "c": ""
      },
      {
       "w": "$P(1.8 < X < 2.4)$, where $X$ is the length in meters",
       "r": "Write the area.",
       "m": "M1",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "$a = 1.8$, $b = 2.4$"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "w": "$= 0.656$ $(0.656296\\ldots)$",
       "r": "Use Ncd with $\\sigma = 0.3$, $\\mu = 2$.",
       "m": "A1"
      },
      {
       "k": "More pieces from N are near $2$ m, so a greater probability than for U makes sense."
      }
     ],
     "ans": "$0.656$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "For each supplier, find the length that $25\\%$ of the pieces are shorter than.",
     "sol": [
      {
       "p": "The 25th percentile has area $0.25$ on its left in both models."
      },
      {
       "w": "N: $1.80$ $(1.79765\\ldots)$ m",
       "r": "Use InvN with area $0.25$, $\\sigma = 0.3$, $\\mu = 2$.",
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
       "w": "U: $(x - 1.4) \\times \\dfrac{1}{1.2} = 0.25$",
       "r": "Let $x$ be the length. Set the area of the strip equal to $0.25$.",
       "m": "M1",
       "rules": [
        [
         "Uniform density",
         "$\\text{height} = \\dfrac{1}{b - a}$ and $\\text{area} = \\text{base} \\times \\text{height}$",
         "base $x - 1.4$, height $\\dfrac{1}{1.2}$"
        ]
       ],
       "y": "The region is a rectangle of area $1$, so its height is $1$ divided by its width."
      },
      {
       "w": "$x = 1.70$ m",
       "r": "Multiply by $1.2$ and add $1.4$.",
       "m": "A1"
      },
      {
       "k": "The normal model has fewer very short pieces, so its 25th percentile is closer to $2$ m."
      }
     ],
     "ans": "N $1.80$ m, U $1.70$ m"
    },
    {
     "label": "d",
     "marks": 1,
     "text": "Which supplier should the shop choose?",
     "sol": [
      {
       "p": "The shop wants useful pieces, so compare parts (a) and (b)."
      },
      {
       "w": "Supplier N, because $0.656 > 0.5$",
       "r": "Choose the greater share of useful pieces.",
       "m": "R1"
      },
      {
       "k": "Out of $100$ pieces, N gives about $66$ useful ones and U gives $50$."
      }
     ],
     "ans": "Supplier N"
    }
   ],
   "marks": 8,
   "pages": [
    3,
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "s3-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Entrance exam",
   "stem": "The marks in an entrance exam are normal. $35\\%$ of the students get less than $72$ marks and $10\\%$ get more than $90$ marks. Give rounded answers to $3$ significant figures.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the $z$-scores of $72$ and $90$ marks.",
     "sol": [
      {
       "p": "Write each share as an area on the left, then use the standard normal curve."
      },
      {
       "w": "$72$: $z = -0.385$ $(-0.385320\\ldots)$",
       "r": "Use InvN with area $0.35$, $\\sigma = 1$, $\\mu = 0$.",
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
       "w": "$90$: $z = 1.28$ $(1.28155\\ldots)$",
       "r": "Use InvN with area $1 - 0.1 = 0.9$.",
       "m": "A1"
      },
      {
       "k": "Less than half of the students are below $72$, so its $z$-score is negative."
      }
     ],
     "ans": "$-0.385$ and $1.28$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Find the mean and the standard deviation of the marks.",
     "sol": [
      {
       "p": "The $18$ marks between the two values match the distance between their $z$-scores."
      },
      {
       "f": "[[density 44 108 0 | n 76.16 10.8 | mark 72 72 | mark 90 90 | under 44 72 35% | noticks | xl Marks]]",
       "c": "The mean is between the two values, much closer to $72$."
      },
      {
       "w": "$90 - 72 = (1.28155\\ldots + 0.385320\\ldots)\\sigma$",
       "r": "Write the gap in marks and in standard deviations.",
       "m": "M1",
       "rules": [
        [
         "Value from a z-score",
         "$x = \\mu + z\\sigma$",
         "the gap between two values is the difference of their $z$-scores times $\\sigma$"
        ]
       ],
       "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
      },
      {
       "w": "$\\sigma = \\dfrac{18}{1.66687\\ldots} = 10.8$ $(10.7986\\ldots)$",
       "r": "Divide by the number of standard deviations.",
       "m": "A1"
      },
      {
       "w": "$\\mu = 90 - 1.28155\\ldots(10.7986\\ldots)$",
       "r": "Go down from $90$ to the mean.",
       "m": "M1",
       "rules": [
        [
         "Value from a z-score",
         "$x = \\mu + z\\sigma$",
         "$x = 90$, $z = 1.28155\\ldots$"
        ]
       ],
       "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
      },
      {
       "w": "$= 76.2$ $(76.1609\\ldots)$",
       "r": "Work out the mean.",
       "m": "A1"
      },
      {
       "k": "From the other side, $76.161 - 0.3853(10.799) = 72.0$."
      }
     ],
     "ans": "$\\mu = 76.2$, $\\sigma = 10.8$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A student gets $80$ marks. Find the student's percentile, and say if the student is in the top $40\\%$.",
     "sol": [
      {
       "p": "The percentile is the area on the left of $80$. Compare it with the boundary for the top $40\\%$."
      },
      {
       "f": "[[normal 76.161 10.799 | -oo 80 | mean $\\mu$ | xl Marks]]",
       "c": ""
      },
      {
       "w": "$P(X < 80) = 0.639$ $(0.638896\\ldots)$",
       "r": "Use Ncd with $\\sigma = 10.7986\\ldots$, $\\mu = 76.1609\\ldots$",
       "m": "M1",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "no lower limit, $b = 80$"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "w": "The student is at about the 64th percentile",
       "r": "Write the area as a percent.",
       "m": "A1",
       "rules": [
        [
         "Percentile",
         "the percent of the data values that are at or below a value",
         ""
        ]
       ],
       "y": "It gives a position among the others, so it needs only a count and not the size of the values."
      },
      {
       "w": "Yes: the top $40\\%$ starts at the 60th percentile, and $64 > 60$",
       "r": "Compare the two positions.",
       "m": "R1"
      },
      {
       "k": "About $36\\%$ of the students have more than $80$ marks, which is fewer than $40\\%$."
      }
     ],
     "ans": "64th percentile; yes"
    }
   ],
   "marks": 9,
   "pages": [
    1,
    5,
    6
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "s3-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The dotplot shows the number of mistakes that $20$ students made in a typing test. Which number of mistakes is at the 90th percentile?\n\n[[dotplot 0 13 1 | 2 3x2 4x3 5x4 6x3 7x2 8x2 9 11 12 | xl Number of mistakes]]",
   "opts": [
    {
     "t": "$4$",
     "fb": "Count from the low end.",
     "ok": false,
     "y": "Counted the share from the wrong end of the plot."
    },
    {
     "t": "$11$",
     "fb": "$19$ students are at or below this.",
     "ok": false,
     "y": "Counted $18$ students below the value instead of at or below it."
    },
    {
     "t": "$9$",
     "fb": "$18$ of the $20$ students made $9$ mistakes or fewer.",
     "ok": true
    },
    {
     "t": "$8$",
     "fb": "$17$ students are at or below this.",
     "ok": false,
     "y": "Stopped one dot too early."
    }
   ],
   "sol": [
    {
     "p": "Change $90\\%$ into a number of dots, then count from the left."
    },
    {
     "w": "$0.9 \\times 20 = 18$",
     "r": "Find how many dots are at or below the value.",
     "rules": [
      [
       "Percentile",
       "the percent of the data values that are at or below a value",
       ""
      ]
     ],
     "y": "It gives a position among the others, so it needs only a count and not the size of the values."
    },
    {
     "w": "$1 + 2 + 3 + 4 + 3 + 2 + 2 + 1 = 18$",
     "r": "Add the columns from $2$ up to $9$ mistakes."
    },
    {
     "k": "Two dots are on the right of $9$, and $2$ out of $20$ is $10\\%$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s3-b-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A recipe book gives baking temperatures in Fahrenheit, with standard deviation $27^\\circ$F. To change to Celsius, use $C = \\dfrac59(F - 32)$. What is the standard deviation in Celsius?",
   "opts": [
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
    },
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
    2
   ],
   "calc": true
  },
  {
   "id": "s3-b-s-m3",
   "type": "mcq",
   "kind": "First step",
   "stem": "The density curve of $X$ is a triangle with corners at $(0, 0)$, $(6, 0)$ and $(6, h)$. How do you find $h$?",
   "opts": [
    {
     "t": "Solve $6h = 1$",
     "fb": "This is the area of a rectangle.",
     "ok": false,
     "y": "Used the area formula for a uniform density."
    },
    {
     "t": "Solve $\\dfrac12(6)h = 1$",
     "fb": "The total area is $1$.",
     "ok": true
    },
    {
     "t": "Use $h = 1$, because the total probability is $1$",
     "fb": "The area is $1$, not the height.",
     "ok": false,
     "y": "Confused height with area."
    },
    {
     "t": "Use $h = \\dfrac{6}{2}$",
     "fb": "A density curve this tall has too much area.",
     "ok": false,
     "y": "Took the middle of the base as the height."
    }
   ],
   "sol": [
    {
     "p": "One fact is true for every density curve. Write it for a triangle."
    },
    {
     "f": "[[density -1 7 0 | poly 0,0 6,0.3333 6,0 | under 0 6 1 | mark 0 0 | mark 6 6 | noticks | xl $x$]]",
     "c": "The shaded area is the whole of the data."
    },
    {
     "w": "$\\dfrac12(6)h = 1$, so $h = \\dfrac13$",
     "r": "Put the base and height into the area formula.",
     "rules": [
      [
       "Density curve",
       "never below the axis, with total area $1$",
       ""
      ],
      [
       "Area of a triangle",
       "$A = \\dfrac12 bh$",
       "$b = 6$"
      ]
     ],
     "y": "The area over an interval is the share of the values there, and all the shares together make the whole.\nA triangle is half of a rectangle with the same base and height."
    },
    {
     "k": "A rectangle of the same width needs height $\\dfrac16$, and the triangle needs double."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s3-b-s-m4",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "The masses of coconuts are normal. About $16\\%$ are lighter than $1.1$ kg, and about $2.5\\%$ are heavier than $2.0$ kg. What is the standard deviation?",
   "opts": [
    {
     "t": "$0.9$ kg",
     "fb": "This is the whole distance.",
     "ok": false,
     "y": "Did not divide by the number of steps."
    },
    {
     "t": "$0.45$ kg",
     "fb": "Count the steps on both sides of the mean.",
     "ok": false,
     "y": "Used $2$ standard deviations for the whole distance."
    },
    {
     "t": "$0.3$ kg",
     "fb": "The two masses are $3$ standard deviations apart.",
     "ok": true
    },
    {
     "t": "$0.225$ kg",
     "fb": "$16\\%$ in a tail means one standard deviation, not two.",
     "ok": false,
     "y": "Used $4$ standard deviations."
    }
   ],
   "sol": [
    {
     "p": "Match each tail with a number of standard deviations, then divide the distance by the total."
    },
    {
     "f": "[[density 0.8 2.3 0.3 | n 1.4 0.3 | br 1.1 1.4 1 $\\sigma$ | br 1.4 2 1 $2\\sigma$ | noticks | mark 1.1 1.1 | mark 2 2.0 | xl Mass (kg)]]",
     "c": ""
    },
    {
     "w": "$1.1 = \\mu - \\sigma$ and $2.0 = \\mu + 2\\sigma$",
     "r": "A tail of $16\\%$ starts at one standard deviation, and a tail of $2.5\\%$ at two.",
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
     "w": "$\\sigma = \\dfrac{2.0 - 1.1}{3} = 0.3$",
     "r": "Divide the distance by the three steps."
    },
    {
     "k": "The mean is then $1.4$ kg, and $1.4 + 2(0.3) = 2.0$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s3-b-s-m5",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The time that a phone needs to charge is normal with mean $95$ minutes and standard deviation $8$ minutes. Which is more likely?",
   "hint": "sketch",
   "opts": [
    {
     "t": "It cannot be decided without more information",
     "fb": "The mean and standard deviation fix every area.",
     "ok": false,
     "y": "Did not see that $\\mu$ and $\\sigma$ are enough."
    },
    {
     "t": "Both are equally likely, because the curve is symmetric",
     "fb": "The two boundaries are at different distances.",
     "ok": false,
     "y": "Used symmetry for two values that are not mirror images."
    },
    {
     "t": "A time under $85$ minutes, because $85$ is closer to the mean than $110$",
     "fb": "The nearer boundary leaves the larger tail.",
     "ok": true
    },
    {
     "t": "A time over $110$ minutes, because $110$ is greater than $85$",
     "fb": "The size of the number does not matter.",
     "ok": false,
     "y": "Compared the values and not the tails."
    }
   ],
   "sol": [
    {
     "p": "Both events are tails, so compare how far each boundary is from $95$."
    },
    {
     "w": "$\\dfrac{85 - 95}{8} = -1.25$ and $\\dfrac{110 - 95}{8} = 1.875$",
     "r": "Standardize both boundaries.",
     "rules": [
      [
       "Standard score",
       "$z = \\dfrac{x - \\mu}{\\sigma}$",
       "$\\mu = 95$, $\\sigma = 8$"
      ]
     ],
     "y": "It counts how many standard deviations $x$ lies from the mean."
    },
    {
     "f": "[[density 71 119 8 | n 95 8 | under 71 85 | under 110 119 | xl Time (minutes)]]",
     "c": "The left tail is larger."
    },
    {
     "w": "$P(X < 85) = 0.106$ and $P(X > 110) = 0.0304$",
     "r": "Use Ncd for each tail.",
     "rules": [
      [
       "Normal probability",
       "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
       ""
      ]
     ],
     "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
    },
    {
     "k": "A tail of the same size as the left one would start at $105$ minutes, before $110$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s3-b-s-m6",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "$X$ is normal with mean $36$. $30\\%$ of the values are greater than $40$. What is the standard deviation, to 3 significant figures?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$7.63$",
     "fb": "The $z$-score of $40$ is $0.524$.",
     "ok": true
    },
    {
     "t": "$2.10$",
     "fb": "Divide the distance by the $z$-score.",
     "ok": false,
     "y": "Multiplied $4$ by the $z$-score."
    },
    {
     "t": "$5.71$",
     "fb": "$0.7$ is an area too.",
     "ok": false,
     "y": "Divided $4$ by the area on the left."
    },
    {
     "t": "$13.3$",
     "fb": "$0.3$ is an area.",
     "ok": false,
     "y": "Divided $4$ by $0.3$."
    }
   ],
   "sol": [
    {
     "p": "The distance from the mean is $4$. Find how many standard deviations this is."
    },
    {
     "f": "[[normal 36 7.6278 | 40 oo | in 30% | xl $x$]]",
     "c": "$70\\%$ of the area is on the left of $40$."
    },
    {
     "w": "$z = 0.524$ $(0.524400\\ldots)$",
     "r": "Use InvN with area $0.7$, $\\sigma = 1$, $\\mu = 0$.",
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
     "w": "$\\sigma = \\dfrac{40 - 36}{0.524400\\ldots} = 7.63$",
     "r": "Solve the $z$-score formula for $\\sigma$.",
     "rules": [
      [
       "Standard score",
       "$z = \\dfrac{x - \\mu}{\\sigma}$",
       "$x = 40$, $\\mu = 36$"
      ]
     ],
     "y": "It counts how many standard deviations $x$ lies from the mean."
    },
    {
     "k": "$4$ is about half of a standard deviation, so $\\sigma$ should be near $8$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s3-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Hours of sleep",
   "stem": "The dotplot shows the hours of sleep of $20$ teachers last night. The mean is $6.5$ hours and the standard deviation is $1.24$ hours.\n\n[[dotplot 3 10 1 | 4 5x3 6x6 7x6 8x3 9 | xl Hours of sleep]]\n\nGive rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the percentile of a teacher who slept $7$ hours.",
     "sol": [
      {
       "p": "Add the columns from the left, up to and including the one at $7$."
      },
      {
       "w": "$1 + 3 + 6 + 6 = 16$",
       "r": "Count the teachers who slept $7$ hours or less.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{16}{20}$, the 80th percentile",
       "r": "Write the count as a percent of $20$.",
       "m": "A1",
       "rules": [
        [
         "Percentile",
         "the percent of the data values that are at or below a value",
         ""
        ]
       ],
       "y": "It gives a position among the others, so it needs only a count and not the size of the values."
      },
      {
       "k": "Four teachers slept longer, which is the other $20\\%$."
      }
     ],
     "ans": "80th percentile"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the $z$-score of the teacher who slept $4$ hours, and interpret it.",
     "sol": [
      {
       "p": "Subtract the mean first. The sign will show that this teacher slept less than most."
      },
      {
       "w": "$z = \\dfrac{4 - 6.5}{1.24} = -2.02$ $(-2.01612\\ldots)$",
       "r": "Count the distance in standard deviations.",
       "m": "A1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 4$, $\\mu = 6.5$, $\\sigma = 1.24$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "This teacher slept about $2$ standard deviations less than the mean",
       "r": "Give the size, the direction and the context.",
       "m": "A1"
      },
      {
       "k": "Two standard deviations below the mean is $6.5 - 2.48 = 4.02$ hours."
      }
     ],
     "ans": "$-2.02$: about $2$ standard deviations below the mean"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "In a second group the mean is $7.1$ hours and the standard deviation is $0.8$ hours. A teacher there slept $5.5$ hours. Which of the two teachers slept less compared with their own group?",
     "sol": [
      {
       "p": "Find the second position and look for the lower one."
      },
      {
       "w": "$z = \\dfrac{5.5 - 7.1}{0.8} = -2$",
       "r": "Standardize in the second group.",
       "m": "M1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 5.5$, $\\mu = 7.1$, $\\sigma = 0.8$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "The teacher with $4$ hours, since $-2.02 < -2$, but only just",
       "r": "Compare the two $z$-scores.",
       "m": "R1"
      },
      {
       "k": "The two teachers are almost equally far below their own means."
      }
     ],
     "ans": "The teacher who slept $4$ hours"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "s3-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Finding the old marks",
   "stem": "A teacher changes the marks $x$ of a test with $y = 1.5x + 10$. The new marks have mean $70$, median $73$, standard deviation $15$ and range $66$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the mean of the old marks.",
     "sol": [
      {
       "p": "The new mean came from putting the old mean into the formula, so undo the two operations."
      },
      {
       "w": "$70 = 1.5\\bar{x} + 10$",
       "r": "Write the change for the mean.",
       "m": "M1",
       "rules": [
        [
         "Linear change of data",
         "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
         "$a = 10$, $b = 1.5$, $\\bar{y} = 70$"
        ]
       ],
       "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
      },
      {
       "w": "$\\bar{x} = 40$",
       "r": "Subtract $10$, then divide by $1.5$.",
       "m": "A1"
      },
      {
       "k": "Forward again: $1.5(40) + 10 = 70$."
      }
     ],
     "ans": "$40$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the median, the standard deviation and the range of the old marks.",
     "sol": [
      {
       "p": "For the median undo both operations. For the two measures of spread undo only the multiplying."
      },
      {
       "w": "Median: $\\dfrac{73 - 10}{1.5} = 42$",
       "r": "Undo the adding, then the multiplying.",
       "m": "A1",
       "rules": [
        [
         "Linear change of data",
         "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
         ""
        ]
       ],
       "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
      },
      {
       "w": "Standard deviation: $\\dfrac{15}{1.5} = 10$",
       "r": "Divide by the factor.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a constant",
         "center, position and spread measures are all multiplied by the constant (by its size, for spread)",
         "the constant is $1.5$"
        ]
       ],
       "y": "Every value and every gap between values is stretched by the same factor."
      },
      {
       "w": "Range: $\\dfrac{66}{1.5} = 44$",
       "r": "Divide by the factor.",
       "m": "A1"
      },
      {
       "k": "The old spread values are smaller than the new ones, as they were stretched by $1.5$."
      }
     ],
     "ans": "Median $42$, standard deviation $10$, range $44$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "A student was $0.8$ standard deviations above the mean before the change. What is this student's $z$-score after it?",
     "sol": [
      {
       "p": "Think about what multiplying and adding do to the $z$-score formula."
      },
      {
       "w": "$0.8$, because the change moves and stretches all the marks together",
       "r": "State the $z$-score with a reason.",
       "m": "R1",
       "rules": [
        [
         "Mean and SD of z-scores",
         "a full set of $z$-scores has mean $0$ and standard deviation $1$",
         ""
        ]
       ],
       "y": "Subtracting the mean moves the center to $0$, and dividing by the standard deviation makes it the unit of length."
      },
      {
       "k": "The old mark was $48$, the new one is $82$, and $\\dfrac{82 - 70}{15} = 0.8$."
      }
     ],
     "ans": "$0.8$"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "s3-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Time on a page",
   "stem": "The time $X$, in minutes, that a visitor stays on a web page has the density curve shown.\n\n[[density -0.5 4.5 0.5 | poly 0,0 0,0.5 4,0 | xl Time (minutes)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The curve starts at height $0.5$. Show that it is a density curve.",
     "sol": [
      {
       "p": "Two conditions must hold: no negative heights, and one total for the area."
      },
      {
       "w": "Area $= \\dfrac12(4)(0.5) = 1$",
       "r": "Find the area of the triangle.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 4$, $h = 0.5$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "The line is never below the axis and the area is $1$, so it is a density curve",
       "r": "State both conditions.",
       "m": "R1",
       "rules": [
        [
         "Density curve",
         "never below the axis, with total area $1$",
         ""
        ]
       ],
       "y": "The area over an interval is the share of the values there, and all the shares together make the whole."
      },
      {
       "k": "The highest point is at $(0, 0.5)$ and the lowest at $(4, 0)$, so no height is negative."
      }
     ],
     "ans": "The area is $1$ and the curve is never negative"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the probability that a visitor stays more than $2$ minutes.",
     "sol": [
      {
       "p": "The part on the right of $2$ is a smaller triangle. Find its height, then its area."
      },
      {
       "f": "[[density -0.5 4.5 0.5 | poly 0,0 0,0.5 4,0 | under 2 4 | xl Time (minutes)]]",
       "c": ""
      },
      {
       "w": "The height at $2$ is $0.25$",
       "r": "Take half of $0.5$, because $2$ is halfway to $4$.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac12(2)(0.25)$",
       "r": "Use the area of the small triangle.",
       "m": "M1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 2$, $h = 0.25$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "$= 0.25$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "A half-size copy has one quarter of the area."
      }
     ],
     "ans": "$0.25$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Is the mean time greater or less than the median time? Give a reason.",
     "sol": [
      {
       "p": "Look at which side has the long tail."
      },
      {
       "w": "Greater, because the curve is skewed to the right",
       "r": "Name the shape and its effect on the mean.",
       "m": "R1",
       "rules": [
        [
         "Mean and median of a density curve",
         "the median halves the area; the mean is the balance point, pulled toward the long tail",
         ""
        ]
       ],
       "y": "Values far out in a tail weigh more in an average, but each one counts only once for the halfway point."
      },
      {
       "k": "The mean of this triangle is $\\dfrac43 = 1.33$ minutes, and the median is about $1.17$ minutes."
      }
     ],
     "ans": "Greater"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "s3-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Heights of sunflowers",
   "stem": "The heights of sunflowers in a field are normal. The middle $68\\%$ are between $141$ cm and $153$ cm. Use the empirical rule.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the mean and the standard deviation.",
     "sol": [
      {
       "p": "$68\\%$ goes with one standard deviation on each side of the center."
      },
      {
       "f": "[[density 129 165 6 | n 147 6 | br 141 153 1 68% | noticks | mark 141 141 | mark 153 153 | xl Height (cm)]]",
       "c": ""
      },
      {
       "w": "$\\mu = \\dfrac{141 + 153}{2} = 147$ cm",
       "r": "Find the middle of the interval.",
       "m": "A1",
       "rules": [
        [
         "Normal curve symmetry",
         "$P(X < \\mu - d) = P(X > \\mu + d)$",
         ""
        ]
       ],
       "y": "The curve is a mirror image on the two sides of the mean $\\mu$."
      },
      {
       "w": "$\\sigma = 153 - 147 = 6$ cm",
       "r": "Measure from the mean to one end.",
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
       "k": "The interval is $12$ cm wide, which is $2 \\times 6$."
      }
     ],
     "ans": "$\\mu = 147$ cm, $\\sigma = 6$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "About what percent of the sunflowers are shorter than $135$ cm?",
     "sol": [
      {
       "p": "Count the steps of $6$ cm from the mean down to $135$ cm."
      },
      {
       "w": "$\\dfrac{135 - 147}{6} = -2$",
       "r": "Standardize the height.",
       "m": "M1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 135$, $\\mu = 147$, $\\sigma = 6$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "$\\dfrac{100\\% - 95\\%}{2} = 2.5\\%$",
       "r": "Take the lower tail beyond two standard deviations.",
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
       "k": "$16\\%$ are shorter than $141$ cm, so fewer must be shorter than $135$ cm."
      }
     ],
     "ans": "About $2.5\\%$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "There are $2000$ sunflowers. About how many are between $153$ cm and $159$ cm tall?",
     "sol": [
      {
       "p": "This is the strip between one and two standard deviations above the mean."
      },
      {
       "w": "$\\dfrac{95\\% - 68\\%}{2} = 13.5\\%$",
       "r": "Find the share of this strip.",
       "m": "M1",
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
       "w": "$0.135 \\times 2000 = 270$",
       "r": "Multiply by the number of sunflowers.",
       "m": "A1",
       "rules": [
        [
         "Expected number",
         "$n \\times P(A)$",
         "$n = 2000$"
        ]
       ],
       "y": "In the long run, $A$ happens in the fraction $P(A)$ of all trials."
      },
      {
       "k": "Above $153$ cm there are $16\\%$, or $320$, and above $159$ cm there are $2.5\\%$, or $50$. The difference is $270$."
      }
     ],
     "ans": "About $270$"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "s3-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Walking to school",
   "stem": "The time that Tan needs to walk to school is normal with mean $18$ minutes and standard deviation $2.5$ minutes. Give rounded answers to $4$ decimal places.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the probability that a walk takes between $16$ and $21$ minutes.",
     "sol": [
      {
       "p": "Mark both times on the axis and find the area between them."
      },
      {
       "f": "[[normal 18 2.5 | 16 21 | xl Time (minutes)]]",
       "c": ""
      },
      {
       "w": "$P(16 < X < 21)$, where $X$ is the time in minutes",
       "r": "Write the probability.",
       "m": "M1",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "$a = 16$, $b = 21$"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "w": "$= 0.6731$ $(0.673074\\ldots)$",
       "r": "Use Ncd with $\\sigma = 2.5$, $\\mu = 18$.",
       "m": "A1"
      },
      {
       "k": "The width of $5$ minutes is two standard deviations, so close to $68\\%$ is right."
      }
     ],
     "ans": "$0.6731$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "School starts at 08:00. Tan leaves home at 07:46. Find the probability that Tan is on time.",
     "sol": [
      {
       "p": "Turn the clock times into a walking time first."
      },
      {
       "f": "[[normal 18 2.5 | -oo 14 | xl Time (minutes)]]",
       "c": "Tan has $14$ minutes."
      },
      {
       "w": "$P(X \\le 14)$",
       "r": "Tan is on time if the walk takes at most $14$ minutes.",
       "m": "M1",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "no lower limit, $b = 14$"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "w": "$= 0.0548$ $(0.0547992\\ldots)$",
       "r": "Use Ncd from $-10^{99}$ to $14$.",
       "m": "A1"
      },
      {
       "k": "$14$ minutes is well below the usual $18$, so being on time is unlikely."
      }
     ],
     "ans": "$0.0548$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "How many minutes before 08:00 should Tan leave to be on time with probability at least $0.97$? Use the fact that $18 + 2(2.5) = 23$.",
     "sol": [
      {
       "p": "Test the suggested number of minutes and compare the area with $0.97$."
      },
      {
       "w": "$P(X \\le 23) = 0.977$ $(0.977249\\ldots)$",
       "r": "Find the area below two standard deviations above the mean.",
       "m": "M1",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "no lower limit, $b = 23$"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "w": "$23$ minutes is enough, because $0.977 > 0.97$, while $22$ minutes gives only $0.945$",
       "r": "Compare with the target and test one minute less.",
       "m": "R1"
      },
      {
       "k": "The empirical rule also leaves about $2.5\\%$ above two standard deviations."
      }
     ],
     "ans": "$23$ minutes"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "s3-b-s-f6",
   "type": "frq",
   "level": "Advanced",
   "title": "Juice bottles",
   "stem": "The volumes of juice in bottles are normal with mean $\\mu$ and standard deviation $4$ ml. Only $2\\%$ of the bottles have less than $330$ ml. Give rounded answers to $3$ significant figures.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $\\mu$.",
     "sol": [
      {
       "p": "$330$ ml is far to the left of the center. Its $z$-score tells how far."
      },
      {
       "f": "[[normal 338.215 4 | -oo 330 | in 2% | mean $\\mu$ | xl Volume (ml)]]",
       "c": ""
      },
      {
       "w": "$z = -2.05$ $(-2.05374\\ldots)$",
       "r": "Use InvN with area $0.02$, $\\sigma = 1$, $\\mu = 0$.",
       "m": "M1",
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
       "w": "$\\dfrac{330 - \\mu}{4} = -2.05374\\ldots$",
       "r": "Use the $z$-score of $330$ ml.",
       "m": "M1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 330$, $\\sigma = 4$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "$\\mu = 338$ $(338.214\\ldots)$ ml",
       "r": "Multiply by $4$ and rearrange.",
       "m": "A1"
      },
      {
       "k": "$330$ is a bit more than two steps of $4$ ml below $338.2$."
      }
     ],
     "ans": "$338$ ml"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The machine is repaired. The mean is now $336$ ml, and still $2\\%$ of the bottles have less than $330$ ml. Find the new standard deviation, and say what the repair did.",
     "sol": [
      {
       "p": "The $z$-score is the same as before. This time the standard deviation is the unknown."
      },
      {
       "w": "$\\dfrac{330 - 336}{\\sigma} = -2.05374\\ldots$",
       "r": "Use the new mean and the same $z$-score.",
       "m": "M1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$x = 330$, $\\mu = 336$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "w": "$\\sigma = 2.92$ $(2.92148\\ldots)$ ml",
       "r": "Divide $6$ by $2.05374\\ldots$",
       "m": "A1"
      },
      {
       "w": "The volumes vary less, so the company can use a lower mean and less juice",
       "r": "Interpret the smaller spread.",
       "m": "R1"
      },
      {
       "k": "With $\\sigma = 2.92$, two steps down from $336$ give about $330.2$."
      }
     ],
     "ans": "$2.92$ ml; the volumes vary less"
    }
   ],
   "marks": 6,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "s3-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A long-distance bus",
   "stem": "The travel times of a bus between two cities are normal with mean $3.5$ hours and standard deviation $0.25$ hours. Give rounded answers to $3$ significant figures.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "About $16\\%$ of the trips take longer than Nok's trip. Use the empirical rule to find the $z$-score and the time of Nok's trip.",
     "sol": [
      {
       "p": "An upper tail of $16\\%$ belongs to a boundary that you know from the rule."
      },
      {
       "w": "$z = 1$",
       "r": "Outside the middle $68\\%$ there is $16\\%$ on each side.",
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
       "w": "$3.5 + 1(0.25) = 3.75$ hours",
       "r": "Move one standard deviation up.",
       "m": "A1",
       "rules": [
        [
         "Value from a z-score",
         "$x = \\mu + z\\sigma$",
         "$\\mu = 3.5$, $z = 1$, $\\sigma = 0.25$"
        ]
       ],
       "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
      },
      {
       "k": "Nok's trip is longer than the mean, as only a few trips are longer."
      }
     ],
     "ans": "$z = 1$; $3.75$ hours"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The company prints the times in minutes and adds a break of $20$ minutes to each trip. Find the mean and the standard deviation of the printed times.",
     "sol": [
      {
       "p": "Changing hours to minutes is a stretch by $60$, and the break is a slide."
      },
      {
       "w": "$60(3.5) + 20$",
       "r": "Apply both changes to the mean.",
       "m": "M1",
       "rules": [
        [
         "Linear change of data",
         "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
         "$a = 20$, $b = 60$, $\\bar{x} = 3.5$"
        ]
       ],
       "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
      },
      {
       "w": "$= 230$ minutes",
       "r": "Work out $210 + 20$.",
       "m": "A1"
      },
      {
       "w": "$60(0.25) = 15$ minutes",
       "r": "Apply only the stretch to the standard deviation.",
       "m": "A1",
       "rules": [
        [
         "Linear change of data",
         "$y = a + bx$ gives $\\bar{y} = a + b\\bar{x}$ and $s_y = \\lvert b\\rvert\\, s_x$",
         "$b = 60$, $s_x = 0.25$"
        ]
       ],
       "y": "Multiplying stretches the gaps, and adding only slides the values, so $a$ has no effect on spread."
      },
      {
       "k": "Nok's trip becomes $60(3.75) + 20 = 245$ minutes, one standard deviation above $230$."
      }
     ],
     "ans": "$230$ minutes and $15$ minutes"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "About what percent of the printed times are between $200$ and $245$ minutes?",
     "sol": [
      {
       "p": "Find both positions on the new scale, then split the area at the mean."
      },
      {
       "w": "$\\dfrac{200 - 230}{15} = -2$ and $\\dfrac{245 - 230}{15} = 1$",
       "r": "Standardize both times.",
       "m": "M1",
       "rules": [
        [
         "Standard score",
         "$z = \\dfrac{x - \\mu}{\\sigma}$",
         "$\\mu = 230$, $\\sigma = 15$"
        ]
       ],
       "y": "It counts how many standard deviations $x$ lies from the mean."
      },
      {
       "f": "[[density 185 275 15 | n 230 15 | under 200 245 | br 200 230 1 47.5% | br 230 245 1 34% | xl Printed time (minutes)]]",
       "c": ""
      },
      {
       "w": "$47.5\\% + 34\\%$",
       "r": "Add half of $95\\%$ and half of $68\\%$.",
       "m": "M1",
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
       "w": "$= 81.5\\%$",
       "r": "Add the parts.",
       "m": "A1"
      },
      {
       "k": "Leaving out $2.5\\%$ of short trips and $16\\%$ of long trips also gives $81.5\\%$."
      }
     ],
     "ans": "About $81.5\\%$"
    }
   ],
   "marks": 8,
   "pages": [
    1,
    2,
    4
   ],
   "calc": true
  },
  {
   "id": "s3-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "A choice of model",
   "stem": "A drink machine gives between $180$ ml and $220$ ml. One engineer uses a uniform model for the volume. Another uses a normal model with mean $200$ ml and standard deviation $10$ ml. Give rounded answers to $3$ significant figures.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "With the uniform model, find the probability of a volume of less than $186$ ml.",
     "sol": [
      {
       "p": "Draw the rectangle from $180$ to $220$ and find the strip on the left."
      },
      {
       "f": "[[density 170 230 10 | u 180 220 | under 180 186 | xl Volume (ml)]]",
       "c": ""
      },
      {
       "w": "$(186 - 180) \\times \\dfrac{1}{40}$",
       "r": "Multiply the base by the height.",
       "m": "M1",
       "rules": [
        [
         "Uniform density",
         "$\\text{height} = \\dfrac{1}{b - a}$ and $\\text{area} = \\text{base} \\times \\text{height}$",
         "$a = 180$, $b = 220$"
        ]
       ],
       "y": "The region is a rectangle of area $1$, so its height is $1$ divided by its width."
      },
      {
       "w": "$= 0.15$",
       "r": "Work out $\\dfrac{6}{40}$.",
       "m": "A1"
      },
      {
       "k": "$4$ ml of the range has probability $0.1$, so $6$ ml has $0.15$."
      }
     ],
     "ans": "$0.15$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "With the normal model, find the probability of a volume of less than $186$ ml.",
     "sol": [
      {
       "p": "Use the same boundary with the area under the normal curve."
      },
      {
       "f": "[[normal 200 10 | -oo 186 | xl Volume (ml)]]",
       "c": ""
      },
      {
       "w": "$P(X < 186)$, where $X$ is the volume in ml",
       "r": "Write the area.",
       "m": "M1",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "no lower limit, $b = 186$"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "w": "$= 0.0808$ $(0.0807566\\ldots)$",
       "r": "Use Ncd with $\\sigma = 10$, $\\mu = 200$.",
       "m": "A1"
      },
      {
       "k": "$186$ is $1.4$ standard deviations down, so less than $16\\%$ and more than $2.5\\%$ is right."
      }
     ],
     "ans": "$0.0808$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "For each model, find the volume that is at the 95th percentile.",
     "sol": [
      {
       "p": "Both need $0.95$ of the area on the left. One uses a rectangle, the other uses InvN."
      },
      {
       "w": "Uniform: $(v - 180) \\times \\dfrac{1}{40} = 0.95$",
       "r": "Let $v$ be the volume.",
       "m": "M1",
       "rules": [
        [
         "Uniform density",
         "$\\text{height} = \\dfrac{1}{b - a}$ and $\\text{area} = \\text{base} \\times \\text{height}$",
         "base $v - 180$, height $\\dfrac{1}{40}$"
        ]
       ],
       "y": "The region is a rectangle of area $1$, so its height is $1$ divided by its width."
      },
      {
       "w": "$v = 218$ ml",
       "r": "Multiply by $40$ and add $180$.",
       "m": "A1"
      },
      {
       "w": "Normal: $216$ $(216.448\\ldots)$ ml",
       "r": "Use InvN with area $0.95$, $\\sigma = 10$, $\\mu = 200$.",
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
       "k": "Both values are in the upper part of the range, and the uniform one is higher because its large volumes are not rare."
      }
     ],
     "ans": "Uniform $218$ ml, normal $216$ ml"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "In $500$ drinks, $38$ had less than $186$ ml. Which model fits better? Explain.",
     "sol": [
      {
       "p": "Find the observed share and see which prediction is nearer."
      },
      {
       "w": "$\\dfrac{38}{500} = 0.076$",
       "r": "Write the result as a share.",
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
       "w": "The normal model, because $0.076$ is much closer to $0.0808$ than to $0.15$",
       "r": "Compare with both predictions.",
       "m": "R1"
      },
      {
       "k": "The normal model predicts about $40$ such drinks, and the uniform model predicts $75$."
      }
     ],
     "ans": "The normal model"
    }
   ],
   "marks": 9,
   "pages": [
    3,
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "s3-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Monthly rent",
   "stem": "The prices of small rooms in a town are normal. $5\\%$ of the rooms cost less than $2150$ baht a month and $60\\%$ cost less than $2600$ baht. Give rounded answers to $3$ significant figures.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the mean and the standard deviation of the prices.",
     "sol": [
      {
       "p": "Both shares are already areas on the left. Each one gives a $z$-score, and the two $z$-scores give two equations."
      },
      {
       "w": "$z = -1.64485\\ldots$ and $z = 0.253347\\ldots$",
       "r": "Use InvN with areas $0.05$ and $0.6$, $\\sigma = 1$, $\\mu = 0$.",
       "m": "M1",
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
       "f": "[[density 1830 3250 0 | n 2539.94 237.07 | mark 2150 2150 | mark 2600 2600 | noticks | xl Price (baht)]]",
       "c": "The distance between the two prices is $450$ baht."
      },
      {
       "w": "$450 = (0.253347\\ldots + 1.64485\\ldots)\\sigma$",
       "r": "Write the distance in standard deviations.",
       "m": "M1",
       "rules": [
        [
         "Value from a z-score",
         "$x = \\mu + z\\sigma$",
         "the gap between two values is the difference of their $z$-scores times $\\sigma$"
        ]
       ],
       "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
      },
      {
       "w": "$\\sigma = 237$ $(237.066\\ldots)$ baht",
       "r": "Divide by $1.89820\\ldots$",
       "m": "A1"
      },
      {
       "w": "$\\mu = 2600 - 0.253347\\ldots(237.066\\ldots) = 2540$ $(2539.93\\ldots)$ baht",
       "r": "Go back from $2600$ to the mean.",
       "m": "A1",
       "rules": [
        [
         "Value from a z-score",
         "$x = \\mu + z\\sigma$",
         "$x = 2600$"
        ]
       ],
       "y": "Start at the mean and move $z$ steps, each one standard deviation long. A negative $z$ moves down."
      },
      {
       "k": "From below, $2539.9 - 1.6449(237.07) = 2150$."
      }
     ],
     "ans": "$\\mu = 2540$ baht, $\\sigma = 237$ baht"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the probability that a room costs between $2400$ and $2800$ baht.",
     "sol": [
      {
       "p": "With both parameters known, find the area between the two prices."
      },
      {
       "f": "[[normal 2539.94 237.067 | 2400 2800 | mean $\\mu$ | xl Price (baht)]]",
       "c": ""
      },
      {
       "w": "$P(2400 < X < 2800)$, where $X$ is the price",
       "r": "Write the area.",
       "m": "M1",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "$a = 2400$, $b = 2800$"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "w": "$= 0.586$ $(0.586181\\ldots)$",
       "r": "Use Ncd with the unrounded $\\mu$ and $\\sigma$.",
       "m": "A1"
      },
      {
       "k": "The band is $400$ baht wide, less than two standard deviations, so less than $68\\%$ is right."
      }
     ],
     "ans": "$0.586$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A room costs $2844$ baht. Fon says, \"This room is in the most expensive $10\\%$.\" Is Fon right?",
     "sol": [
      {
       "p": "Find the position of this price as a percentile and compare it with $90$."
      },
      {
       "w": "$P(X < 2844) = 0.900$ $(0.900182\\ldots)$",
       "r": "Find the area on the left of the price.",
       "m": "M1",
       "rules": [
        [
         "Normal probability",
         "$P(a < X < b)$ is the area under the normal curve from $a$ to $b$ (Ncd)",
         "no lower limit, $b = 2844$"
        ]
       ],
       "y": "The curve encloses area $1$, so the area over an interval is the share of all values that fall in it."
      },
      {
       "w": "Yes, but only just: slightly less than $10\\%$ of the rooms cost more",
       "r": "Compare with the boundary for the top $10\\%$.",
       "m": "R1",
       "rules": [
        [
         "Percentile",
         "the percent of the data values that are at or below a value",
         ""
        ]
       ],
       "y": "It gives a position among the others, so it needs only a count and not the size of the values."
      },
      {
       "k": "InvN with area $0.9$ gives $2843.75$ baht, just under $2844$."
      }
     ],
     "ans": "Yes, just"
    }
   ],
   "marks": 8,
   "pages": [
    1,
    5,
    6
   ],
   "calc": true
  }
 ]
};
