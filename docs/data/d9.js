window.UNITS=window.UNITS||{};
window.UNITS.d9={
 "id": "d9",
 "no": 9,
 "title": "Statistical Measures",
 "pages": [
  {
   "n": 1,
   "title": "Statistical questions",
   "skills": "Recognising questions that have variable answers",
   "topic": "Statistical measures",
   "uses": [],
   "goal": "A statistical question is one you answer by collecting data that varies.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d9-p1-m1",
     "type": "mcq",
     "kind": "Recognise",
     "stem": "Which is a statistical question?",
     "opts": [
      {
       "t": "How tall are the students in my class?",
       "fb": "The heights differ from student to student.",
       "ok": true
      },
      {
       "t": "How many days are in March?",
       "fb": "The answer is always $31$.",
       "ok": false,
       "y": "Chose a fixed fact."
      },
      {
       "t": "How tall is our classroom door?",
       "fb": "One measurement answers it.",
       "ok": false,
       "y": "Chose a single fact."
      },
      {
       "t": "What is the capital of Japan?",
       "fb": "There is one answer.",
       "ok": false,
       "y": "Chose general knowledge."
      }
     ],
     "sol": [
      {
       "p": "Look for a question whose answers vary across a group."
      },
      {
       "w": "Students have different heights",
       "r": "Data from many people would be needed.",
       "rules": [
        [
         "Statistical question",
         "a question answered by collecting data that varies",
         "heights in a class"
        ]
       ],
       "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
      },
      {
       "k": "Asking ten classmates would give several different numbers."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p1-m2",
     "type": "mcq",
     "kind": "Not statistical",
     "stem": "Which question is not statistical?",
     "opts": [
      {
       "t": "How much do apples at the market weigh?",
       "fb": "Apples differ in mass.",
       "ok": false,
       "y": "Missed the variety in apples."
      },
      {
       "t": "How many pages are in this book?",
       "fb": "One book has one page count.",
       "ok": true
      },
      {
       "t": "How many pets do my classmates have?",
       "fb": "Classmates have different numbers.",
       "ok": false,
       "y": "Missed the variety in pets."
      },
      {
       "t": "How long do grade $6$ students take to get to school?",
       "fb": "Travel times differ.",
       "ok": false,
       "y": "Missed the variety in travel."
      }
     ],
     "sol": [
      {
       "p": "Find the question with exactly one answer."
      },
      {
       "w": "The book has a single number of pages",
       "r": "Nothing varies.",
       "rules": [
        [
         "Statistical question",
         "a question answered by collecting data that varies",
         "one fixed answer"
        ]
       ],
       "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
      },
      {
       "k": "Counting once settles it, with no data set."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p1-m3",
     "type": "mcq",
     "kind": "Why it works",
     "stem": "Kai asks, \"How many siblings do students in my class have?\" Why is this statistical?",
     "opts": [
      {
       "t": "The answers can differ from student to student.",
       "fb": "Variation is what makes it statistical.",
       "ok": true
      },
      {
       "t": "The answer is a number.",
       "fb": "A single fact can be a number too.",
       "ok": false,
       "y": "Took any number as data."
      },
      {
       "t": "Kai does not know the answer.",
       "fb": "Not knowing does not create variation.",
       "ok": false,
       "y": "Confused unknown with varying."
      },
      {
       "t": "It is about a school.",
       "fb": "The topic does not matter.",
       "ok": false,
       "y": "Judged by topic."
      }
     ],
     "sol": [
      {
       "p": "Ask what makes the answers need collecting."
      },
      {
       "w": "Different students give different counts",
       "r": "The results form a data set.",
       "rules": [
        [
         "Statistical question",
         "a question answered by collecting data that varies",
         "siblings vary"
        ]
       ],
       "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
      },
      {
       "k": "Some students have none and others several, so counts differ."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Decide",
     "stem": "Say whether each question is statistical and why.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "How many seconds do runners at our school take to run $400$ m?",
       "sol": [
        {
         "p": "Think about whether runners would differ."
        },
        {
         "w": "Yes, since runners take different times",
         "r": "Many answers are expected.",
         "m": "R1",
         "rules": [
          [
           "Statistical question",
           "a question answered by collecting data that varies",
           "running times"
          ]
         ],
         "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
        },
        {
         "k": "A list of times would show a spread."
        }
       ],
       "ans": "Yes"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How old is our principal?",
       "sol": [
        {
         "p": "Ask whether there is more than one answer."
        },
        {
         "w": "No, since there is one age",
         "r": "A single fact answers it.",
         "m": "R1",
         "rules": [
          [
           "Statistical question",
           "a question answered by collecting data that varies",
           "a single fact"
          ]
         ],
         "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
        },
        {
         "k": "One number settles it, so no data is collected."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 2
    },
    {
     "id": "d9-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Rewriting",
     "stem": "Ines asks, \"How many books did I read last month?\"",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Change it into a statistical question.",
       "sol": [
        {
         "p": "Ask about a group instead of one person."
        },
        {
         "w": "How many books did students in my class read last month?",
         "r": "A group gives many answers.",
         "m": "A1",
         "rules": [
          [
           "Statistical question",
           "a question answered by collecting data that varies",
           "a group"
          ]
         ],
         "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
        },
        {
         "k": "Each classmate would report their own count."
        }
       ],
       "ans": "A question about the class"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Explain why your question is statistical.",
       "sol": [
        {
         "p": "Point to the variation."
        },
        {
         "w": "The counts differ between students",
         "r": "The answers vary.",
         "m": "R1",
         "rules": [
          [
           "Statistical question",
           "a question answered by collecting data that varies",
           "counts vary"
          ]
         ],
         "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
        },
        {
         "k": "Two students rarely read exactly the same amount."
        }
       ],
       "ans": "Answers vary"
      }
     ],
     "marks": 2
    },
    {
     "id": "d9-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A screen survey",
     "stem": "A class wants to study screen time.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write a statistical question about screen time.",
       "sol": [
        {
         "p": "Ask about many people and a measured amount."
        },
        {
         "w": "How many minutes do students in our grade spend on screens each day?",
         "r": "Students and days differ.",
         "m": "A1",
         "rules": [
          [
           "Statistical question",
           "a question answered by collecting data that varies",
           "minutes vary"
          ]
         ],
         "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
        },
        {
         "k": "The question names a group and a unit of time."
        }
       ],
       "ans": "A suitable question"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe how to collect the data and why the answers will vary.",
       "sol": [
        {
         "p": "Name a method and a source of variation."
        },
        {
         "w": "Survey $30$ students, recording minutes for one day",
         "r": "Say who is asked and what is recorded.",
         "m": "A1"
        },
        {
         "w": "People have different habits, homework and bedtimes",
         "r": "These cause the spread.",
         "m": "R1",
         "rules": [
          [
           "Statistical question",
           "a question answered by collecting data that varies",
           "collect and compare"
          ]
         ],
         "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
        },
        {
         "k": "Thirty replies give thirty values to summarise."
        }
       ],
       "ans": "A method and a reason"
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
   "title": "Mean",
   "skills": "Finding and using the mean",
   "topic": "Statistical measures",
   "uses": [],
   "goal": "The mean shares the total equally among all the values.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d9-p2-m1",
     "type": "mcq",
     "kind": "Mean",
     "stem": "What is the mean of $12, 15, 9, 20$?",
     "opts": [
      {
       "t": "$14$",
       "fb": "The total $56$ shared among $4$ values.",
       "ok": true
      },
      {
       "t": "$13.5$",
       "fb": "That is the middle of the ordered list.",
       "ok": false,
       "y": "Found the median."
      },
      {
       "t": "$56$",
       "fb": "The total still needs sharing.",
       "ok": false,
       "y": "Gave the sum."
      },
      {
       "t": "$11$",
       "fb": "That is largest minus smallest.",
       "ok": false,
       "y": "Found the range."
      }
     ],
     "sol": [
      {
       "p": "Add the values and divide by how many there are."
      },
      {
       "f": "[[geo auto 330 150 | seg -.4,0 12.4,0 | dash 5.538,0 5.538,3.9 | name 5.538,4.4 mean 14 | seg 0,-0.15 0,0.15 | seg 0.923,-0.15 0.923,0.15 | name 0.923,-0.65 9 | seg 1.846,-0.15 1.846,0.15 | seg 2.769,-0.15 2.769,0.15 | seg 3.692,-0.15 3.692,0.15 | name 3.692,-0.65 12 | seg 4.615,-0.15 4.615,0.15 | seg 5.538,-0.15 5.538,0.15 | seg 6.462,-0.15 6.462,0.15 | name 6.462,-0.65 15 | seg 7.385,-0.15 7.385,0.15 | seg 8.308,-0.15 8.308,0.15 | seg 9.231,-0.15 9.231,0.15 | seg 10.154,-0.15 10.154,0.15 | seg 11.077,-0.15 11.077,0.15 | name 11.077,-0.65 20 | seg 12,-0.15 12,0.15 | dot 0.923,0.75 | seg 0.923,0.75 5.538,0.75| tag 0.923,0.75 w 5 | dot 3.692,1.6 | seg 3.692,1.6 5.538,1.6| tag 3.692,1.6 w 2 | dot 6.462,2.45 | seg 6.462,2.45 5.538,2.45| tag 6.462,2.45 e 1 | dot 11.077,3.3 | seg 11.077,3.3 5.538,3.3| tag 11.077,3.3 e 6]]",
       "c": "The mean is the balance point. The distances below it, $5 + 2$, match the distances above it, $1 + 6$."
      },
      {
       "w": "$\\dfrac{12 + 15 + 9 + 20}{4} = 14$",
       "r": "Four values share $56$.",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "four values"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "k": "Four lots of $14$ make $56$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p2-m2",
     "type": "mcq",
     "kind": "Total",
     "stem": "The mean of $5$ numbers is $18$. What is their total?",
     "opts": [
      {
       "t": "$23$",
       "fb": "A total is a product here.",
       "ok": false,
       "y": "Added."
      },
      {
       "t": "$3.6$",
       "fb": "The mean is already a share.",
       "ok": false,
       "y": "Divided."
      },
      {
       "t": "$90$",
       "fb": "Five shares of $18$.",
       "ok": true
      },
      {
       "t": "$18$",
       "fb": "That is one share only.",
       "ok": false,
       "y": "Took the mean as the total."
      }
     ],
     "sol": [
      {
       "p": "Undo the division used to find a mean."
      },
      {
       "w": "$18 \\times 5 = 90$",
       "r": "Multiply the mean by the count.",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "total is mean times count"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "k": "Sharing $90$ into five gives $18$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p2-m3",
     "type": "mcq",
     "kind": "Missing",
     "stem": "Four numbers have a mean of $10$. Three of them are $7$, $12$ and $9$. What is the fourth?",
     "opts": [
      {
       "t": "$10$",
       "fb": "The fourth need not equal the mean.",
       "ok": false,
       "y": "Repeated the mean."
      },
      {
       "t": "$28$",
       "fb": "That is the three known values together.",
       "ok": false,
       "y": "Gave the partial sum."
      },
      {
       "t": "$12$",
       "fb": "The total must be $40$.",
       "ok": true
      },
      {
       "t": "$9$",
       "fb": "Check the total needed.",
       "ok": false,
       "y": "Guessed from the list."
      }
     ],
     "sol": [
      {
       "p": "Find the total first, then take away what is known."
      },
      {
       "w": "$4 \\times 10 - (7 + 12 + 9) = 12$",
       "r": "Needed total less known total.",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "total is $40$"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "k": "$7 + 12 + 9 + 12$ is $40$, and $40 \\div 4 = 10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Finding the mean",
     "stem": "Find the mean of $23, 27, 31, 19, 40$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show the total.",
       "sol": [
        {
         "p": "Sum, then share by the count."
        },
        {
         "w": "$23 + 27 + 31 + 19 + 40 = 140$",
         "r": "Total of all five.",
         "m": "M1"
        },
        {
         "w": "$140 \\div 5 = 28$",
         "r": "Share equally.",
         "m": "A1",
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
         "k": "Five shares of $28$ return $140$."
        }
       ],
       "ans": "$28$"
      }
     ],
     "marks": 2
    },
    {
     "id": "d9-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Pages read",
     "stem": "The table shows pages read each day.\n\n| Day ¦ Mon ¦ Tue ¦ Wed ¦ Thu ¦ Fri\n| Pages ¦ 14 ¦ 22 ¦ 18 ¦ 30 ¦ 26",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the mean number of pages.",
       "sol": [
        {
         "p": "Add the five counts."
        },
        {
         "w": "$14 + 22 + 18 + 30 + 26 = 110$",
         "r": "The week's total.",
         "m": "M1"
        },
        {
         "w": "$110 \\div 5 = 22$ pages",
         "r": "Divide by the five days.",
         "m": "A1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "pages per day"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "k": "The differences from $22$ are $-8, 0, -4, 8, 4$ and add to zero."
        }
       ],
       "ans": "$22$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "On which days were more pages read than the mean?",
       "sol": [
        {
         "p": "Compare each day with the mean."
        },
        {
         "f": "[[bars 14 22 18 30 26 | M T W Th F | yl Pages | hl 4,5 | vals]]",
         "c": "The mean is $22$. Look for bars that are taller than $22$."
        },
        {
         "w": "Thursday and Friday",
         "r": "Only $30$ and $26$ pass $22$.",
         "m": "A1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "compare with $22$"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "k": "Tuesday equals the mean, so it is not above."
        }
       ],
       "ans": "Thursday, Friday"
      }
     ],
     "marks": 3
    },
    {
     "id": "d9-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Quiz target",
     "stem": "Rui has a mean of $16$ points on $4$ quizzes.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "What is the total of the four scores?",
       "sol": [
        {
         "p": "Mean times count."
        },
        {
         "w": "$4 \\times 16 = 64$",
         "r": "Four shares of the mean.",
         "m": "A1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "total of four"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "k": "Sharing $64$ four ways gives $16$."
        }
       ],
       "ans": "$64$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What score on a fifth quiz raises the mean to $17$?",
       "sol": [
        {
         "p": "Find the new total needed."
        },
        {
         "f": "[[geo auto 340 100 | poly 0,0 8,0 8,1.2 0,1.2 | name 4,0.6 64 | name -2.27,0.6 four quizzes | poly 0,-1.75 8,-1.75 8,-0.55 0,-0.55 | name 4,-1.15 64 | part 8,-1.75 10.6,-1.75 10.6,-0.55 8,-0.55 | name 9.3,-1.15 ? | name -2.27,-1.15 five quizzes]]",
         "c": "Five scores with mean $17$ add to $85$. The last score fills the gap."
        },
        {
         "w": "$5 \\times 17 = 85$",
         "r": "Total for five quizzes.",
         "m": "M1"
        },
        {
         "w": "$85 - 64 = 21$ points",
         "r": "The extra that is needed.",
         "m": "A1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "five quizzes"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "k": "Five quizzes totalling $85$ average $17$."
        }
       ],
       "ans": "$21$"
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
   "title": "Median and mode",
   "skills": "Finding the median and the mode",
   "topic": "Statistical measures",
   "uses": [],
   "goal": "The median is the middle of the ordered data. The mode is the value that appears most often.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d9-p3-m1",
     "type": "mcq",
     "kind": "Median",
     "stem": "What is the median of $8, 3, 11, 6, 9$?",
     "opts": [
      {
       "t": "$8$",
       "fb": "Ordered, the middle value is $8$.",
       "ok": true
      },
      {
       "t": "$11$",
       "fb": "Order the values before picking the middle.",
       "ok": false,
       "y": "Used the unordered middle."
      },
      {
       "t": "$7.4$",
       "fb": "That shares out the total.",
       "ok": false,
       "y": "Found the mean."
      },
      {
       "t": "$6$",
       "fb": "Check which value is in the middle.",
       "ok": false,
       "y": "Took the second value."
      }
     ],
     "sol": [
      {
       "p": "Put the values in order, then take the middle."
      },
      {
       "f": "[[geo auto 260 100 | plain 0,0 1.5,0 1.5,1.2 0,1.2 | name 0.75,0.6 3 | plain 1.5,0 3,0 3,1.2 1.5,1.2 | name 2.25,0.6 6 | part 3,0 4.5,0 4.5,1.2 3,1.2 | name 3.75,0.6 8 | plain 4.5,0 6,0 6,1.2 4.5,1.2 | name 5.25,0.6 9 | plain 6,0 7.5,0 7.5,1.2 6,1.2 | name 6.75,0.6 11 | arr 3.75,-1.1 3.75,-0.1 | name 3.75,-1.65 median]]",
       "c": "In order, two values are on each side of the middle one."
      },
      {
       "w": "$3, 6, 8, 9, 11$",
       "r": "The third of five is the middle.",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "five values"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "Two values lie below $8$ and two above."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p3-m2",
     "type": "mcq",
     "kind": "Even count",
     "stem": "What is the median of $4, 7, 10, 15, 16, 20$?",
     "opts": [
      {
       "t": "$12$",
       "fb": "That shares all six values.",
       "ok": false,
       "y": "Found the mean."
      },
      {
       "t": "$15$",
       "fb": "Both middle values count here too.",
       "ok": false,
       "y": "Used the upper middle."
      },
      {
       "t": "$12.5$",
       "fb": "Halfway between $10$ and $15$.",
       "ok": true
      },
      {
       "t": "$10$",
       "fb": "Both middle values count.",
       "ok": false,
       "y": "Used the lower middle."
      }
     ],
     "sol": [
      {
       "p": "With an even number of values, average the middle pair."
      },
      {
       "f": "[[geo auto 290 100 | plain 0,0 1.5,0 1.5,1.2 0,1.2 | name 0.75,0.6 4 | plain 1.5,0 3,0 3,1.2 1.5,1.2 | name 2.25,0.6 7 | part 3,0 4.5,0 4.5,1.2 3,1.2 | name 3.75,0.6 10 | part 4.5,0 6,0 6,1.2 4.5,1.2 | name 5.25,0.6 15 | plain 6,0 7.5,0 7.5,1.2 6,1.2 | name 6.75,0.6 16 | plain 7.5,0 9,0 9,1.2 7.5,1.2 | name 8.25,0.6 20 | arr 4.5,-1.1 4.5,-0.1 | name 4.5,-1.65 halfway]]",
       "c": "Six values have two in the middle."
      },
      {
       "w": "$\\dfrac{10 + 15}{2} = 12.5$",
       "r": "Halfway between the third and fourth.",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "six values"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "Three values lie below $12.5$ and three above."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p3-m3",
     "type": "mcq",
     "kind": "Mode",
     "stem": "What is the mode of $5, 2, 9, 2, 7, 2, 9$?",
     "opts": [
      {
       "t": "$5$",
       "fb": "That is a middle value.",
       "ok": false,
       "y": "Confused with the median."
      },
      {
       "t": "$9$",
       "fb": "It appears only twice.",
       "ok": false,
       "y": "Picked the second most frequent."
      },
      {
       "t": "$2$",
       "fb": "It appears three times.",
       "ok": true
      },
      {
       "t": "$7$",
       "fb": "It appears once.",
       "ok": false,
       "y": "Picked a large value."
      }
     ],
     "sol": [
      {
       "p": "Count how often each value appears."
      },
      {
       "w": "$2$ appears $3$ times",
       "r": "No other value appears so often.",
       "rules": [
        [
         "Mode",
         "the value that appears most often",
         "counts"
        ]
       ],
       "y": "It names the most common result, and there can be none or several."
      },
      {
       "k": "The other counts are two, one and one."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Median and mode",
     "stem": "Use the data $12, 9, 15, 12, 18, 11, 12$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the median.",
       "sol": [
        {
         "p": "Order the list and take the middle."
        },
        {
         "f": "[[geo auto 310 100 | plain 0,0 1.5,0 1.5,1.2 0,1.2 | name 0.75,0.6 9 | plain 1.5,0 3,0 3,1.2 1.5,1.2 | name 2.25,0.6 11 | plain 3,0 4.5,0 4.5,1.2 3,1.2 | name 3.75,0.6 12 | part 4.5,0 6,0 6,1.2 4.5,1.2 | name 5.25,0.6 12 | plain 6,0 7.5,0 7.5,1.2 6,1.2 | name 6.75,0.6 12 | plain 7.5,0 9,0 9,1.2 7.5,1.2 | name 8.25,0.6 15 | plain 9,0 10.5,0 10.5,1.2 9,1.2 | name 9.75,0.6 18 | arr 5.25,-1.1 5.25,-0.1 | name 5.25,-1.65 median]]",
         "c": "Write the values in order and find the middle one."
        },
        {
         "w": "$9, 11, 12, 12, 12, 15, 18$, so the median is $12$",
         "r": "The fourth of seven.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           "seven values"
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "k": "Three values are on each side of the fourth."
        }
       ],
       "ans": "$12$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the mode.",
       "sol": [
        {
         "p": "Look for the repeated value."
        },
        {
         "w": "$12$ appears three times",
         "r": "It is the most common.",
         "m": "A1",
         "rules": [
          [
           "Mode",
           "the value that appears most often",
           "most common"
          ]
         ],
         "y": "It names the most common result, and there can be none or several."
        },
        {
         "k": "Every other number appears a single time."
        }
       ],
       "ans": "$12$"
      }
     ],
     "marks": 2
    },
    {
     "id": "d9-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Bag prices",
     "stem": "Six bags cost $14, 22, 16, 48, 18$ and $16$ dollars.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the median price.",
       "sol": [
        {
         "p": "Order first; the count is even."
        },
        {
         "w": "$14, 16, 16, 18, 22, 48$",
         "r": "Put the prices in order.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 290 100 | plain 0,0 1.5,0 1.5,1.2 0,1.2 | name 0.75,0.6 14 | plain 1.5,0 3,0 3,1.2 1.5,1.2 | name 2.25,0.6 16 | part 3,0 4.5,0 4.5,1.2 3,1.2 | name 3.75,0.6 16 | part 4.5,0 6,0 6,1.2 4.5,1.2 | name 5.25,0.6 18 | plain 6,0 7.5,0 7.5,1.2 6,1.2 | name 6.75,0.6 22 | plain 7.5,0 9,0 9,1.2 7.5,1.2 | name 8.25,0.6 48 | arr 4.5,-1.1 4.5,-0.1 | name 4.5,-1.65 halfway]]",
         "c": "Three values are on each side of the middle."
        },
        {
         "w": "$\\dfrac{16 + 18}{2} = 17$ dollars",
         "r": "Average the middle pair.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           "six prices"
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "k": "Three prices are under $17$ and three over."
        }
       ],
       "ans": "$17$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the mode.",
       "sol": [
        {
         "p": "Find the price that repeats."
        },
        {
         "w": "$16$ dollars",
         "r": "It is listed twice.",
         "m": "A1",
         "rules": [
          [
           "Mode",
           "the value that appears most often",
           "repeated price"
          ]
         ],
         "y": "It names the most common result, and there can be none or several."
        },
        {
         "k": "No other price appears more than once."
        }
       ],
       "ans": "$16$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d9-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Daily tips",
     "stem": "A worker's tips over six days are $20, 22, 25, 23, 21$ and $90$ dollars.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the mean and the median.",
       "sol": [
        {
         "p": "Share the total, then order the data."
        },
        {
         "w": "$\\dfrac{20+22+25+23+21+90}{6} = 33.5$",
         "r": "The six tips total $201$.",
         "m": "M1"
        },
        {
         "w": "$20, 21, 22, 23, 25, 90$",
         "r": "Order for the median.",
         "m": "M1"
        },
        {
         "w": "Median $\\dfrac{22 + 23}{2} = 22.5$, mean $33.5$",
         "r": "Two middle values.",
         "m": "A1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "against median"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "k": "The mean is above five of the six tips."
        }
       ],
       "ans": "mean $33.5$, median $22.5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Which better describes a usual day? Explain.",
       "sol": [
        {
         "p": "Think about the effect of the $90$."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 20 | seg 1.714,-0.15 1.714,0.15 | name 1.714,-0.65 30 | seg 3.429,-0.15 3.429,0.15 | name 3.429,-0.65 40 | seg 5.143,-0.15 5.143,0.15 | name 5.143,-0.65 50 | seg 6.857,-0.15 6.857,0.15 | name 6.857,-0.65 60 | seg 8.571,-0.15 8.571,0.15 | name 8.571,-0.65 70 | seg 10.286,-0.15 10.286,0.15 | name 10.286,-0.65 80 | seg 12,-0.15 12,0.15 | name 12,-0.65 90 | dot 0,0 | dot 0.171,0 | dot 0.343,0 | dot 0.514,0 | dot 0.857,0 | dot 12,0 | dot 0.429,0 | name 0.429,0.8 median | dot 2.314,0 | name 2.314,0.8 mean]]",
         "c": "Five values are close together. The $90$ pulls the mean away from them."
        },
        {
         "w": "The median, since the $90$ pulls the mean up",
         "r": "One unusual value moves the mean.",
         "m": "R1",
         "rules": [
          [
           "Outlier",
           "a point that lies far from the pattern of the others",
           "the $90$"
          ]
         ],
         "y": "One unusual point can be spotted only by comparing it with where the rest lie."
        },
        {
         "k": "Without the $90$ the mean is $22.2$, close to the median."
        }
       ],
       "ans": "median"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Spread: range, IQR and outliers",
   "skills": "Range, quartiles, interquartile range and outliers",
   "topic": "Statistical measures",
   "uses": [],
   "goal": "Spread tells how far apart the values are.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d9-p4-m1",
     "type": "mcq",
     "kind": "Range",
     "stem": "What is the range of $15, 8, 23, 11, 19$?",
     "opts": [
      {
       "t": "$31$",
       "fb": "A range is a difference.",
       "ok": false,
       "y": "Added the extremes."
      },
      {
       "t": "$23$",
       "fb": "Take away the smallest.",
       "ok": false,
       "y": "Gave the maximum."
      },
      {
       "t": "$4$",
       "fb": "The list is not in order yet.",
       "ok": false,
       "y": "Used first and last."
      },
      {
       "t": "$15$",
       "fb": "$23 - 8$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Subtract the smallest value from the largest."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 5 | seg 3,-0.15 3,0.15 | name 3,-0.65 10 | seg 6,-0.15 6,0.15 | name 6,-0.65 15 | seg 9,-0.15 9,0.15 | name 9,-0.65 20 | seg 12,-0.15 12,0.15 | name 12,-0.65 25 | arr 1.8,0.75 10.8,0.75 | name 6.3,1.25 range | dot 1.8,0 | name 1.8,-0.65 8 | dot 3.6,0 | dot 6,0 | dot 8.4,0 | dot 10.8,0 | name 10.8,-0.65 23]]",
       "c": "The range is the distance from the smallest to the largest value."
      },
      {
       "w": "$23 - 8 = 15$",
       "r": "Largest less smallest.",
       "rules": [
        [
         "Range",
         "largest value $-$ smallest value",
         "$23$ and $8$"
        ]
       ],
       "y": "It is the whole width covered by the data."
      },
      {
       "k": "Starting at $8$ and adding $15$ reaches $23$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p4-m2",
     "type": "mcq",
     "kind": "IQR",
     "stem": "A data set has $Q_1 = 12$ and $Q_3 = 27$. What is the interquartile range?",
     "opts": [
      {
       "t": "$27$",
       "fb": "Take away $Q_1$.",
       "ok": false,
       "y": "Gave $Q_3$."
      },
      {
       "t": "$39$",
       "fb": "A range is a difference.",
       "ok": false,
       "y": "Added the quartiles."
      },
      {
       "t": "$15$",
       "fb": "$27 - 12$.",
       "ok": true
      },
      {
       "t": "$19.5$",
       "fb": "That is halfway between them.",
       "ok": false,
       "y": "Averaged."
      }
     ],
     "sol": [
      {
       "p": "Take the lower quartile from the upper one."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 10 | seg 3,-0.15 3,0.15 | name 3,-0.65 15 | seg 6,-0.15 6,0.15 | name 6,-0.65 20 | seg 9,-0.15 9,0.15 | name 9,-0.65 25 | seg 12,-0.15 12,0.15 | name 12,-0.65 30 | arr 1.2,0.75 10.2,0.75 | name 5.7,1.25 IQR | dot 1.2,0 | name 1.2,-1.4 Q1 | dot 10.2,0 | name 10.2,-1.4 Q3]]",
       "c": "The interquartile range is the distance between the quartiles."
      },
      {
       "w": "$27 - 12 = 15$",
       "r": "The middle half covers this width.",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "$Q_3 = 27$, $Q_1 = 12$"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "k": "Twelve plus fifteen returns twenty seven."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p4-m3",
     "type": "mcq",
     "kind": "Outlier",
     "stem": "Which value is an outlier in $31, 34, 33, 35, 32, 68$?",
     "opts": [
      {
       "t": "$31$",
       "fb": "It sits with the group.",
       "ok": false,
       "y": "Chose the smallest."
      },
      {
       "t": "$35$",
       "fb": "It is close to the rest.",
       "ok": false,
       "y": "Chose the top of the group."
      },
      {
       "t": "$33$",
       "fb": "It is in the middle.",
       "ok": false,
       "y": "Chose a centre value."
      },
      {
       "t": "$68$",
       "fb": "It lies far from the others.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Look for a value far from the cluster."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 30 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 35 | seg 3,-0.15 3,0.15 | name 3,-0.65 40 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 45 | seg 6,-0.15 6,0.15 | name 6,-0.65 50 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 55 | seg 9,-0.15 9,0.15 | name 9,-0.65 60 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 65 | seg 12,-0.15 12,0.15 | name 12,-0.65 70 | dot 0.3,0 | dot 0.6,0 | dot 0.9,0 | dot 1.2,0 | dot 1.5,0 | dot 11.4,0 | name 11.4,0.7 68]]",
       "c": "One value is far from the rest."
      },
      {
       "w": "$68$ is over $30$ above the next value",
       "r": "The others lie between $31$ and $35$.",
       "rules": [
        [
         "Outlier",
         "a point that lies far from the pattern of the others",
         "$68$"
        ]
       ],
       "y": "One unusual point can be spotted only by comparing it with where the rest lie."
      },
      {
       "k": "Removing $68$ leaves a group only $4$ wide."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Range and quartiles",
     "stem": "Use the ordered data $6, 9, 13, 14, 18, 21, 25$.",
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
         "w": "$25 - 6 = 19$",
         "r": "Extremes of the list.",
         "m": "A1",
         "rules": [
          [
           "Range",
           "largest value $-$ smallest value",
           "$25$ and $6$"
          ]
         ],
         "y": "It is the whole width covered by the data."
        },
        {
         "k": "Six plus nineteen is twenty five."
        }
       ],
       "ans": "$19$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the interquartile range.",
       "sol": [
        {
         "p": "Split at the median and find the middle of each half."
        },
        {
         "f": "[[geo auto 310 100 | plain 0,0 1.5,0 1.5,1.2 0,1.2 | name 0.75,0.6 6 | part 1.5,0 3,0 3,1.2 1.5,1.2 | name 2.25,0.6 9 | plain 3,0 4.5,0 4.5,1.2 3,1.2 | name 3.75,0.6 13 | part 4.5,0 6,0 6,1.2 4.5,1.2 | name 5.25,0.6 14 | plain 6,0 7.5,0 7.5,1.2 6,1.2 | name 6.75,0.6 18 | part 7.5,0 9,0 9,1.2 7.5,1.2 | name 8.25,0.6 21 | plain 9,0 10.5,0 10.5,1.2 9,1.2 | name 9.75,0.6 25 | arr 2.25,-1.1 2.25,-0.1 | name 2.25,-1.65 Q1 | arr 5.25,-1.1 5.25,-0.1 | name 5.25,-1.65 median | arr 8.25,-1.1 8.25,-0.1 | name 8.25,-1.65 Q3]]",
         "c": "The median splits the data. Let $Q_1$ and $Q_3$ be the lower and upper quartiles, the middles of the two halves."
        },
        {
         "w": "$Q_1 = 9$ and $Q_3 = 21$",
         "r": "Middles of $6, 9, 13$ and $18, 21, 25$.",
         "m": "M1"
        },
        {
         "w": "$21 - 9 = 12$",
         "r": "Upper less lower quartile.",
         "m": "A1",
         "rules": [
          [
           "Interquartile range",
           "$\\text{IQR} = Q_3 - Q_1$",
           "quartiles $9$, $21$"
          ]
         ],
         "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
        },
        {
         "k": "The IQR is less than the range of $19$, as it must be."
        }
       ],
       "ans": "$12$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d9-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Test minutes",
     "stem": "The minutes eight students spent are $44, 50, 39, 47, 53, 41, 56$ and $45$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the median and the quartiles.",
       "sol": [
        {
         "p": "Order the data and split it into halves."
        },
        {
         "w": "$39, 41, 44, 45, 47, 50, 53, 56$, median $46$",
         "r": "Halfway between $45$ and $47$.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 340 100 | plain 0,0 1.5,0 1.5,1.2 0,1.2 | name 0.75,0.6 39 | part 1.5,0 3,0 3,1.2 1.5,1.2 | name 2.25,0.6 41 | part 3,0 4.5,0 4.5,1.2 3,1.2 | name 3.75,0.6 44 | part 4.5,0 6,0 6,1.2 4.5,1.2 | name 5.25,0.6 45 | part 6,0 7.5,0 7.5,1.2 6,1.2 | name 6.75,0.6 47 | part 7.5,0 9,0 9,1.2 7.5,1.2 | name 8.25,0.6 50 | part 9,0 10.5,0 10.5,1.2 9,1.2 | name 9.75,0.6 53 | plain 10.5,0 12,0 12,1.2 10.5,1.2 | name 11.25,0.6 56 | arr 3,-1.1 3,-0.1 | name 3,-1.65 Q1 | arr 6,-1.1 6,-0.1 | name 6,-1.65 median | arr 9,-1.1 9,-0.1 | name 9,-1.65 Q3]]",
         "c": "The median splits the data into two halves of four. Let $Q_1$ and $Q_3$ be the lower and upper quartiles, the middles of the halves."
        },
        {
         "w": "$Q_1 = 42.5$, $Q_3 = 51.5$",
         "r": "Let $Q_1$ and $Q_3$ be the middles of each group of four.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           "then quartiles"
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "k": "The four values below $46$ have middle pair $41$ and $44$."
        }
       ],
       "ans": "$46$, $42.5$, $51.5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the interquartile range.",
       "sol": [
        {
         "p": "Subtract the quartiles."
        },
        {
         "w": "$51.5 - 42.5 = 9$ minutes",
         "r": "Width of the middle half.",
         "m": "A1",
         "rules": [
          [
           "Interquartile range",
           "$\\text{IQR} = Q_3 - Q_1$",
           "quartiles $42.5$, $51.5$"
          ]
         ],
         "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
        },
        {
         "k": "It is much smaller than the range of $17$."
        }
       ],
       "ans": "$9$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d9-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A hot day",
     "stem": "The highest temperatures on seven days are $18, 19, 21, 22, 23, 24$ and $41$ degrees.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the range with and without the value $41$.",
       "sol": [
        {
         "p": "Do the subtraction twice."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 15 | seg 2,-0.15 2,0.15 | name 2,-0.65 20 | seg 4,-0.15 4,0.15 | name 4,-0.65 25 | seg 6,-0.15 6,0.15 | name 6,-0.65 30 | seg 8,-0.15 8,0.15 | name 8,-0.65 35 | seg 10,-0.15 10,0.15 | name 10,-0.65 40 | seg 12,-0.15 12,0.15 | name 12,-0.65 45 | dot 1.2,0 | dot 1.6,0 | dot 2.4,0 | dot 2.8,0 | dot 3.2,0 | dot 3.6,0 | dot 10.4,0 | name 10.4,0.7 41]]",
         "c": "One value is far to the right of the others."
        },
        {
         "w": "$41 - 18 = 23$",
         "r": "Range with every day.",
         "m": "A1"
        },
        {
         "w": "$24 - 18 = 6$",
         "r": "Range without the unusual day.",
         "m": "A1",
         "rules": [
          [
           "Range",
           "largest value $-$ smallest value",
           "with and without"
          ]
         ],
         "y": "It is the whole width covered by the data."
        },
        {
         "k": "The single hot day adds $17$ to the range."
        }
       ],
       "ans": "$23$ and $6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the interquartile range of all seven values and say why it is less affected.",
       "sol": [
        {
         "p": "Quartiles ignore the ends."
        },
        {
         "f": "[[geo auto 310 100 | plain 0,0 1.5,0 1.5,1.2 0,1.2 | name 0.75,0.6 18 | part 1.5,0 3,0 3,1.2 1.5,1.2 | name 2.25,0.6 19 | plain 3,0 4.5,0 4.5,1.2 3,1.2 | name 3.75,0.6 21 | part 4.5,0 6,0 6,1.2 4.5,1.2 | name 5.25,0.6 22 | plain 6,0 7.5,0 7.5,1.2 6,1.2 | name 6.75,0.6 23 | part 7.5,0 9,0 9,1.2 7.5,1.2 | name 8.25,0.6 24 | plain 9,0 10.5,0 10.5,1.2 9,1.2 | name 9.75,0.6 41 | arr 2.25,-1.1 2.25,-0.1 | name 2.25,-1.65 Q1 | arr 5.25,-1.1 5.25,-0.1 | name 5.25,-1.65 median | arr 8.25,-1.1 8.25,-0.1 | name 8.25,-1.65 Q3]]",
         "c": "Let $Q_1$ and $Q_3$ be the lower and upper quartiles. They come from inside the list, so $41$ does not touch them."
        },
        {
         "w": "$Q_3 - Q_1 = 24 - 19 = 5$",
         "r": "Quartiles of the seven values.",
         "m": "M1"
        },
        {
         "w": "It uses the middle half, so one extreme value barely matters",
         "r": "The $41$ lies outside the box.",
         "m": "R1",
         "rules": [
          [
           "Interquartile range",
           "$\\text{IQR} = Q_3 - Q_1$",
           "ignores extremes"
          ]
         ],
         "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
        },
        {
         "k": "Changing $41$ to $30$ would leave the IQR at $5$."
        }
       ],
       "ans": "$5$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Mean absolute deviation",
   "skills": "Calculating and interpreting the mean absolute deviation",
   "topic": "Statistical measures",
   "uses": [],
   "goal": "The mean absolute deviation is the typical distance of a value from the mean.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d9-p5-m1",
     "type": "mcq",
     "kind": "MAD",
     "stem": "What is the mean absolute deviation of $4, 6, 8, 10$?",
     "opts": [
      {
       "t": "$0$",
       "fb": "Distances are never negative.",
       "ok": false,
       "y": "Added signed differences."
      },
      {
       "t": "$8$",
       "fb": "Divide the total distance by $4$.",
       "ok": false,
       "y": "Gave the total distance."
      },
      {
       "t": "$2$",
       "fb": "Distances $3, 1, 1, 3$ average $2$.",
       "ok": true
      },
      {
       "t": "$6$",
       "fb": "That is the range.",
       "ok": false,
       "y": "Found the range."
      }
     ],
     "sol": [
      {
       "p": "Find the mean, then average the distances from it."
      },
      {
       "f": "[[geo auto 330 150 | seg -.4,0 12.4,0 | dash 6,0 6,3.9 | name 6,4.4 mean 7 | seg 0,-0.15 0,0.15 | name 0,-0.65 3 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 4 | seg 3,-0.15 3,0.15 | name 3,-0.65 5 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 6 | seg 6,-0.15 6,0.15 | name 6,-0.65 7 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 8 | seg 9,-0.15 9,0.15 | name 9,-0.65 9 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 10 | seg 12,-0.15 12,0.15 | name 12,-0.65 11 | dot 1.5,0.75 | seg 1.5,0.75 6,0.75 | tag 1.5,0.75 w 3 | dot 4.5,1.6 | seg 4.5,1.6 6,1.6 | tag 4.5,1.6 w 1 | dot 7.5,2.45 | seg 7.5,2.45 6,2.45 | tag 7.5,2.45 e 1 | dot 10.5,3.3 | seg 10.5,3.3 6,3.3 | tag 10.5,3.3 e 3]]",
       "c": "The mean is $7$. Each line is the distance of a value from the mean."
      },
      {
       "w": "$\\dfrac{3 + 1 + 1 + 3}{4} = 2$",
       "r": "The mean is $7$.",
       "rules": [
        [
         "Mean absolute deviation",
         "the average distance of the values from the mean",
         "mean $7$"
        ]
       ],
       "y": "Distances are taken without sign, so values above and below do not cancel."
      },
      {
       "k": "Two of the values are $1$ away and two are $3$ away."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p5-m2",
     "type": "mcq",
     "kind": "Compare",
     "stem": "Team A has a mean absolute deviation of $1.2$ points and Team B has $4.5$ points. Which scores more consistently?",
     "opts": [
      {
       "t": "Both the same",
       "fb": "The values differ.",
       "ok": false,
       "y": "Ignored the sizes."
      },
      {
       "t": "Team A",
       "fb": "A smaller spread means steadier scores.",
       "ok": true
      },
      {
       "t": "Team B",
       "fb": "A larger deviation means more spread.",
       "ok": false,
       "y": "Read a bigger number as better."
      },
      {
       "t": "It cannot be told",
       "fb": "The deviations answer this.",
       "ok": false,
       "y": "Thought the means were needed."
      }
     ],
     "sol": [
      {
       "p": "Think about what a small distance from the mean means."
      },
      {
       "w": "$1.2 < 4.5$",
       "r": "Team A stays closer to its mean.",
       "rules": [
        [
         "Mean absolute deviation",
         "the average distance of the values from the mean",
         "smaller is steadier"
        ]
       ],
       "y": "Distances are taken without sign, so values above and below do not cancel."
      },
      {
       "k": "Scores within about a point of the mean are very regular."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p5-m3",
     "type": "mcq",
     "kind": "Distance",
     "stem": "The mean of a data set is $20$. How far is the value $14$ from the mean?",
     "opts": [
      {
       "t": "$14$",
       "fb": "That is the value itself.",
       "ok": false,
       "y": "Gave the value."
      },
      {
       "t": "$-6$",
       "fb": "A distance is not negative.",
       "ok": false,
       "y": "Kept the sign."
      },
      {
       "t": "$34$",
       "fb": "A distance is a difference.",
       "ok": false,
       "y": "Added."
      },
      {
       "t": "$6$",
       "fb": "The gap from $14$ to $20$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A distance is the size of the difference."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 12 | seg 1.2,-0.15 1.2,0.15 | name 1.2,-0.65 13 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 14 | seg 3.6,-0.15 3.6,0.15 | name 3.6,-0.65 15 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 16 | seg 6,-0.15 6,0.15 | name 6,-0.65 17 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 18 | seg 8.4,-0.15 8.4,0.15 | name 8.4,-0.65 19 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 20 | seg 10.8,-0.15 10.8,0.15 | name 10.8,-0.65 21 | seg 12,-0.15 12,0.15 | name 12,-0.65 22 | arr 9.6,0.75 2.4,0.75 | name 6,1.25 ? | dot 2.4,0 | dot 9.6,0 | name 9.6,-1.4 mean]]",
       "c": "Count the steps from the mean to the value."
      },
      {
       "w": "$|14 - 20| = 6$",
       "r": "Count from $14$ up to $20$.",
       "rules": [
        [
         "Mean absolute deviation",
         "the average distance of the values from the mean",
         "one distance"
        ]
       ],
       "y": "Distances are taken without sign, so values above and below do not cancel."
      },
      {
       "k": "Six more than $14$ is the mean."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A first deviation",
     "stem": "Use the data $10, 12, 14, 16, 18$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the mean.",
       "sol": [
        {
         "p": "Add and divide."
        },
        {
         "w": "$70 \\div 5 = 14$",
         "r": "The five values total $70$.",
         "m": "A1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "evenly spaced"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "k": "The middle value of an even spacing is the mean."
        }
       ],
       "ans": "$14$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the mean absolute deviation.",
       "sol": [
        {
         "p": "Average the distances from $14$."
        },
        {
         "f": "[[geo auto 330 150 | seg -.4,0 12.4,0 | dash 6,0 6,4.75 | name 6,5.25 mean 14 | seg 0,-0.15 0,0.15 | name 0,-0.65 9 | seg 1.2,-0.15 1.2,0.15 | name 1.2,-0.65 10 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 11 | seg 3.6,-0.15 3.6,0.15 | name 3.6,-0.65 12 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 13 | seg 6,-0.15 6,0.15 | name 6,-0.65 14 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 15 | seg 8.4,-0.15 8.4,0.15 | name 8.4,-0.65 16 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 17 | seg 10.8,-0.15 10.8,0.15 | name 10.8,-0.65 18 | seg 12,-0.15 12,0.15 | name 12,-0.65 19 | dot 1.2,0.75 | seg 1.2,0.75 6,0.75 | tag 1.2,0.75 w 4 | dot 3.6,1.6 | seg 3.6,1.6 6,1.6 | tag 3.6,1.6 w 2 | dot 6,2.45 | tag 6,2.45 e 0 | dot 8.4,3.3 | seg 8.4,3.3 6,3.3 | tag 8.4,3.3 e 2 | dot 10.8,4.15 | seg 10.8,4.15 6,4.15 | tag 10.8,4.15 e 4]]",
         "c": "Each line is the distance of a value from the mean."
        },
        {
         "w": "$4, 2, 0, 2, 4$",
         "r": "Distance of each value.",
         "m": "M1"
        },
        {
         "w": "$12 \\div 5 = 2.4$",
         "r": "Average those distances.",
         "m": "A1",
         "rules": [
          [
           "Mean absolute deviation",
           "the average distance of the values from the mean",
           "five distances"
          ]
         ],
         "y": "Distances are taken without sign, so values above and below do not cancel."
        },
        {
         "k": "The distances total $12$, shared among five."
        }
       ],
       "ans": "$2.4$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d9-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Plant heights",
     "stem": "Five plants have heights $21, 25, 22, 28$ and $24$ cm.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the mean height.",
       "sol": [
        {
         "p": "Total over count."
        },
        {
         "w": "$120 \\div 5 = 24$ cm",
         "r": "Total of the five heights.",
         "m": "A1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "plant heights"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "k": "Heights above and below $24$ balance out."
        }
       ],
       "ans": "$24$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the mean absolute deviation.",
       "sol": [
        {
         "p": "Take each distance, then average."
        },
        {
         "f": "[[geo auto 330 150 | seg -.4,0 12.4,0 | dash 5.333,0 5.333,4.75 | name 5.333,5.25 mean 24 | seg 0,-0.15 0,0.15 | name 0,-0.65 20 | seg 1.333,-0.15 1.333,0.15 | name 1.333,-0.65 21 | seg 2.667,-0.15 2.667,0.15 | name 2.667,-0.65 22 | seg 4,-0.15 4,0.15 | name 4,-0.65 23 | seg 5.333,-0.15 5.333,0.15 | name 5.333,-0.65 24 | seg 6.667,-0.15 6.667,0.15 | name 6.667,-0.65 25 | seg 8,-0.15 8,0.15 | name 8,-0.65 26 | seg 9.333,-0.15 9.333,0.15 | name 9.333,-0.65 27 | seg 10.667,-0.15 10.667,0.15 | name 10.667,-0.65 28 | seg 12,-0.15 12,0.15 | name 12,-0.65 29 | dot 1.333,0.75 | seg 1.333,0.75 5.333,0.75 | tag 1.333,0.75 w 3 | dot 6.667,1.6 | seg 6.667,1.6 5.333,1.6 | tag 6.667,1.6 e 1 | dot 2.667,2.45 | seg 2.667,2.45 5.333,2.45 | tag 2.667,2.45 w 2 | dot 10.667,3.3 | seg 10.667,3.3 5.333,3.3 | tag 10.667,3.3 e 4 | dot 5.333,4.15 | tag 5.333,4.15 e 0]]",
         "c": "Each line is the distance of a height from the mean."
        },
        {
         "w": "$3, 1, 2, 4, 0$",
         "r": "Distances from $24$.",
         "m": "M1"
        },
        {
         "w": "$10 \\div 5 = 2$ cm",
         "r": "Mean distance.",
         "m": "A1",
         "rules": [
          [
           "Mean absolute deviation",
           "the average distance of the values from the mean",
           "heights"
          ]
         ],
         "y": "Distances are taken without sign, so values above and below do not cancel."
        },
        {
         "k": "A typical plant is $2$ cm from the mean."
        }
       ],
       "ans": "$2$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d9-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two buses",
     "stem": "Waiting times in minutes for two buses are: A: $5, 6, 7, 6$. B: $2, 10, 3, 9$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that the means are equal.",
       "sol": [
        {
         "p": "Work out both totals."
        },
        {
         "w": "A: $24 \\div 4 = 6$",
         "r": "First bus.",
         "m": "M1"
        },
        {
         "w": "B: $24 \\div 4 = 6$, so the means match",
         "r": "Second bus.",
         "m": "R1",
         "rules": [
          [
           "Mean",
           "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
           "two sets"
          ]
         ],
         "y": "The mean is the share each value would get if the total were split equally."
        },
        {
         "k": "Both lists total $24$."
        }
       ],
       "ans": "$6$ each"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find both mean absolute deviations and say which bus is more reliable.",
       "sol": [
        {
         "p": "Spread decides reliability."
        },
        {
         "w": "A: $\\dfrac{1+0+1+0}{4} = 0.5$",
         "r": "Distances from $6$ for A.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 330 150 | seg -.4,0 12.4,0 | dash 6,0 6,3.9 | name 6,4.4 mean 6 | seg 0,-0.15 0,0.15 | name 0,-0.65 1 | seg 1.2,-0.15 1.2,0.15 | name 1.2,-0.65 2 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 3 | seg 3.6,-0.15 3.6,0.15 | name 3.6,-0.65 4 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 5 | seg 6,-0.15 6,0.15 | name 6,-0.65 6 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 7 | seg 8.4,-0.15 8.4,0.15 | name 8.4,-0.65 8 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 9 | seg 10.8,-0.15 10.8,0.15 | name 10.8,-0.65 10 | seg 12,-0.15 12,0.15 | name 12,-0.65 11 | dot 1.2,0.75 | seg 1.2,0.75 6,0.75 | tag 1.2,0.75 w 4 | dot 10.8,1.6 | seg 10.8,1.6 6,1.6 | tag 10.8,1.6 e 4 | dot 2.4,2.45 | seg 2.4,2.45 6,2.45 | tag 2.4,2.45 w 3 | dot 9.6,3.3 | seg 9.6,3.3 6,3.3 | tag 9.6,3.3 e 3]]",
         "c": "The waits for bus B are far from the mean of $6$ minutes."
        },
        {
         "w": "B: $\\dfrac{4+4+3+3}{4} = 3.5$",
         "r": "Distances from $6$ for B.",
         "m": "M1"
        },
        {
         "w": "A, since its waits stay closer to the mean",
         "r": "Smaller deviation.",
         "m": "R1",
         "rules": [
          [
           "Mean absolute deviation",
           "the average distance of the values from the mean",
           "compare"
          ]
         ],
         "y": "Distances are taken without sign, so values above and below do not cancel."
        },
        {
         "k": "Bus A never differs from $6$ by more than $1$."
        }
       ],
       "ans": "A"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Dot plots",
   "skills": "Reading dot plots: clusters, peaks and gaps",
   "topic": "Statistical measures",
   "uses": [],
   "goal": "A dot plot shows each value as a dot. A cluster is a bunch of dots, a peak is the tallest column and a gap has no dots.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d9-p6-m1",
     "type": "mcq",
     "kind": "Peak",
     "stem": "The dot plot shows hours of sleep. Where is the peak?\n\n[[geo auto | seg -0.6,0 10.2,0 | seg 0,-0.18 0,0.18 | name 0,-0.75 2 | seg 1.2,-0.18 1.2,0.18 | name 1.2,-0.75 3 | seg 2.4,-0.18 2.4,0.18 | name 2.4,-0.75 4 | seg 3.6,-0.18 3.6,0.18 | name 3.6,-0.75 5 | seg 4.8,-0.18 4.8,0.18 | name 4.8,-0.75 6 | seg 6,-0.18 6,0.18 | name 6,-0.75 7 | seg 7.2,-0.18 7.2,0.18 | name 7.2,-0.75 8 | seg 8.4,-0.18 8.4,0.18 | name 8.4,-0.75 9 | seg 9.6,-0.18 9.6,0.18 | name 9.6,-0.75 10 | dot 1.2,0.6 | dot 2.4,0.6 | dot 2.4,1.25 | dot 3.6,0.6 | dot 3.6,1.25 | dot 3.6,1.9 | dot 3.6,2.55 | dot 4.8,0.6 | dot 4.8,1.25 | dot 8.4,0.6]]",
     "opts": [
      {
       "t": "$9$",
       "fb": "It has one dot.",
       "ok": false,
       "y": "Chose the largest value."
      },
      {
       "t": "$5$",
       "fb": "The column at $5$ is the tallest.",
       "ok": true
      },
      {
       "t": "$10$",
       "fb": "No dots are there.",
       "ok": false,
       "y": "Read the axis end."
      },
      {
       "t": "$4$",
       "fb": "It has two dots.",
       "ok": false,
       "y": "Chose the second column."
      }
     ],
     "sol": [
      {
       "p": "Find the tallest column."
      },
      {
       "w": "$5$ has four dots",
       "r": "No other value has more.",
       "rules": [
        [
         "Dot plot",
         "one dot for each value, stacked above a number line",
         "tallest column"
        ]
       ],
       "y": "Column heights show how often each value occurs, so peaks, clusters and gaps are visible."
      },
      {
       "k": "The other columns hold two or one."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p6-m2",
     "type": "mcq",
     "kind": "Count",
     "stem": "How many values are shown?\n\n[[geo auto | seg -0.6,0 10.2,0 | seg 0,-0.18 0,0.18 | name 0,-0.75 2 | seg 1.2,-0.18 1.2,0.18 | name 1.2,-0.75 3 | seg 2.4,-0.18 2.4,0.18 | name 2.4,-0.75 4 | seg 3.6,-0.18 3.6,0.18 | name 3.6,-0.75 5 | seg 4.8,-0.18 4.8,0.18 | name 4.8,-0.75 6 | seg 6,-0.18 6,0.18 | name 6,-0.75 7 | seg 7.2,-0.18 7.2,0.18 | name 7.2,-0.75 8 | seg 8.4,-0.18 8.4,0.18 | name 8.4,-0.75 9 | seg 9.6,-0.18 9.6,0.18 | name 9.6,-0.75 10 | dot 1.2,0.6 | dot 2.4,0.6 | dot 2.4,1.25 | dot 3.6,0.6 | dot 3.6,1.25 | dot 3.6,1.9 | dot 3.6,2.55 | dot 4.8,0.6 | dot 4.8,1.25 | dot 8.4,0.6]]",
     "opts": [
      {
       "t": "$4$",
       "fb": "That is only the tallest column.",
       "ok": false,
       "y": "Counted the peak."
      },
      {
       "t": "$9$",
       "fb": "That is the largest value.",
       "ok": false,
       "y": "Read the maximum."
      },
      {
       "t": "$5$",
       "fb": "That counts the different numbers used.",
       "ok": false,
       "y": "Counted columns."
      },
      {
       "t": "$10$",
       "fb": "Each dot is one value.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Count every dot."
      },
      {
       "w": "$1 + 2 + 4 + 2 + 1 = 10$",
       "r": "Dots column by column.",
       "rules": [
        [
         "Dot plot",
         "one dot for each value, stacked above a number line",
         "one dot each value"
        ]
       ],
       "y": "Column heights show how often each value occurs, so peaks, clusters and gaps are visible."
      },
      {
       "k": "The columns give one, two, four, two and one."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p6-m3",
     "type": "mcq",
     "kind": "Gap",
     "stem": "Which describes a gap in the data?\n\n[[geo auto | seg -0.6,0 10.2,0 | seg 0,-0.18 0,0.18 | name 0,-0.75 2 | seg 1.2,-0.18 1.2,0.18 | name 1.2,-0.75 3 | seg 2.4,-0.18 2.4,0.18 | name 2.4,-0.75 4 | seg 3.6,-0.18 3.6,0.18 | name 3.6,-0.75 5 | seg 4.8,-0.18 4.8,0.18 | name 4.8,-0.75 6 | seg 6,-0.18 6,0.18 | name 6,-0.75 7 | seg 7.2,-0.18 7.2,0.18 | name 7.2,-0.75 8 | seg 8.4,-0.18 8.4,0.18 | name 8.4,-0.75 9 | seg 9.6,-0.18 9.6,0.18 | name 9.6,-0.75 10 | dot 1.2,0.6 | dot 2.4,0.6 | dot 2.4,1.25 | dot 3.6,0.6 | dot 3.6,1.25 | dot 3.6,1.9 | dot 3.6,2.55 | dot 4.8,0.6 | dot 4.8,1.25 | dot 8.4,0.6]]",
     "opts": [
      {
       "t": "No values at $3$",
       "fb": "There is one dot at $3$.",
       "ok": false,
       "y": "Missed a single dot."
      },
      {
       "t": "No values at $7$ and $8$",
       "fb": "Nothing lies between $6$ and $9$.",
       "ok": true
      },
      {
       "t": "No values at $4$",
       "fb": "There are two dots at $4$.",
       "ok": false,
       "y": "Misread a column."
      },
      {
       "t": "No values at $5$",
       "fb": "There are four dots at $5$.",
       "ok": false,
       "y": "Confused gap with peak."
      }
     ],
     "sol": [
      {
       "p": "Look for empty positions between dots."
      },
      {
       "w": "$7$ and $8$ have no dots",
       "r": "The data jumps from $6$ to $9$.",
       "rules": [
        [
         "Dot plot",
         "one dot for each value, stacked above a number line",
         "empty stretch"
        ]
       ],
       "y": "Column heights show how often each value occurs, so peaks, clusters and gaps are visible."
      },
      {
       "k": "The dot at $9$ sits apart from the others."
      }
     ],
     "marks": 1
    },
    {
     "id": "d9-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Reading a plot",
     "stem": "The dot plot shows the number of pets in some homes.\n\n[[geo auto | seg -0.6,0 6.6,0 | seg 0,-0.18 0,0.18 | name 0,-0.75 0 | seg 1.2,-0.18 1.2,0.18 | name 1.2,-0.75 1 | seg 2.4,-0.18 2.4,0.18 | name 2.4,-0.75 2 | seg 3.6,-0.18 3.6,0.18 | name 3.6,-0.75 3 | seg 4.8,-0.18 4.8,0.18 | name 4.8,-0.75 4 | seg 6,-0.18 6,0.18 | name 6,-0.75 5 | dot 0,0.6 | dot 0,1.25 | dot 1.2,0.6 | dot 1.2,1.25 | dot 1.2,1.9 | dot 2.4,0.6 | dot 2.4,1.25 | dot 3.6,0.6 | dot 6,0.6]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "How many homes are shown?",
       "sol": [
        {
         "p": "One dot stands for one home."
        },
        {
         "w": "$2 + 3 + 2 + 1 + 1 = 9$",
         "r": "Add the column heights.",
         "m": "A1",
         "rules": [
          [
           "Dot plot",
           "one dot for each value, stacked above a number line",
           "count dots"
          ]
         ],
         "y": "Column heights show how often each value occurs, so peaks, clusters and gaps are visible."
        },
        {
         "k": "Nine dots are visible in total."
        }
       ],
       "ans": "$9$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What is the peak?",
       "sol": [
        {
         "p": "The tallest column."
        },
        {
         "w": "$1$ pet",
         "r": "Three homes have one pet.",
         "m": "A1",
         "rules": [
          [
           "Dot plot",
           "one dot for each value, stacked above a number line",
           "the peak"
          ]
         ],
         "y": "Column heights show how often each value occurs, so peaks, clusters and gaps are visible."
        },
        {
         "k": "No other column has three dots."
        }
       ],
       "ans": "$1$"
      }
     ],
     "marks": 2
    },
    {
     "id": "d9-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Making a plot",
     "stem": "The goals scored in ten games are $2, 1, 3, 2, 2, 6, 1, 2, 3, 7$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Draw a dot plot of the data.",
       "sol": [
        {
         "p": "Mark a scale, then stack a dot for each game."
        },
        {
         "w": "Count: $1$ twice, $2$ four times, $3$ twice, $6$ once, $7$ once",
         "r": "Tally before drawing.",
         "m": "M1"
        },
        {
         "w": "[[geo auto | seg -0.6,0 10.2,0 | seg 0,-0.18 0,0.18 | name 0,-0.75 0 | seg 1.2,-0.18 1.2,0.18 | name 1.2,-0.75 1 | seg 2.4,-0.18 2.4,0.18 | name 2.4,-0.75 2 | seg 3.6,-0.18 3.6,0.18 | name 3.6,-0.75 3 | seg 4.8,-0.18 4.8,0.18 | name 4.8,-0.75 4 | seg 6,-0.18 6,0.18 | name 6,-0.75 5 | seg 7.2,-0.18 7.2,0.18 | name 7.2,-0.75 6 | seg 8.4,-0.18 8.4,0.18 | name 8.4,-0.75 7 | seg 9.6,-0.18 9.6,0.18 | name 9.6,-0.75 8 | dot 1.2,0.6 | dot 1.2,1.25 | dot 2.4,0.6 | dot 2.4,1.25 | dot 2.4,1.9 | dot 2.4,2.55 | dot 3.6,0.6 | dot 3.6,1.25 | dot 7.2,0.6 | dot 8.4,0.6 | name 4.8,-1.7 goals]]",
         "r": "One dot for each game.",
         "m": "A1",
         "rules": [
          [
           "Dot plot",
           "one dot for each value, stacked above a number line",
           "stack by value"
          ]
         ],
         "y": "Column heights show how often each value occurs, so peaks, clusters and gaps are visible."
        },
        {
         "k": "The columns hold ten dots in all."
        }
       ],
       "ans": "Dot plot as shown"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Describe a cluster and a gap.",
       "sol": [
        {
         "p": "Find where dots bunch and where they are missing."
        },
        {
         "w": "Cluster from $1$ to $3$, gap at $4$ and $5$",
         "r": "No games had those scores.",
         "m": "A1",
         "rules": [
          [
           "Dot plot",
           "one dot for each value, stacked above a number line",
           "cluster and gap"
          ]
         ],
         "y": "Column heights show how often each value occurs, so peaks, clusters and gaps are visible."
        },
        {
         "k": "Eight of the ten games lie in the cluster."
        }
       ],
       "ans": "cluster $1$ to $3$, gap $4$, $5$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d9-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Describing data",
     "stem": "The dot plot shows the number of minutes a train was late.\n\n[[geo auto | seg -0.6,0 12.6,0 | seg 0,-0.18 0,0.18 | name 0,-0.75 0 | seg 1.2,-0.18 1.2,0.18 | name 1.2,-0.75 1 | seg 2.4,-0.18 2.4,0.18 | name 2.4,-0.75 2 | seg 3.6,-0.18 3.6,0.18 | name 3.6,-0.75 3 | seg 4.8,-0.18 4.8,0.18 | name 4.8,-0.75 4 | seg 6,-0.18 6,0.18 | name 6,-0.75 5 | seg 7.2,-0.18 7.2,0.18 | name 7.2,-0.75 6 | seg 8.4,-0.18 8.4,0.18 | name 8.4,-0.75 7 | seg 9.6,-0.18 9.6,0.18 | name 9.6,-0.75 8 | seg 10.8,-0.18 10.8,0.18 | name 10.8,-0.75 9 | seg 12,-0.18 12,0.18 | name 12,-0.75 10 | dot 0,0.6 | dot 1.2,0.6 | dot 1.2,1.25 | dot 2.4,0.6 | dot 2.4,1.25 | dot 2.4,1.9 | dot 3.6,0.6 | dot 3.6,1.25 | dot 4.8,0.6 | dot 12,0.6]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the median and the range.",
       "sol": [
        {
         "p": "Read the values in order from the plot."
        },
        {
         "w": "$10 - 0 = 10$",
         "r": "Largest less smallest.",
         "m": "A1"
        },
        {
         "w": "$0,1,1,2,2,2,3,3,4,10$, median $2$",
         "r": "Both middle values are $2$.",
         "m": "A1",
         "rules": [
          [
           "Median",
           "the middle value of the ordered data, or halfway between the two middle values",
           "read from a plot"
          ]
         ],
         "y": "Half the values lie on each side, so one extreme value barely moves it."
        },
        {
         "k": "Five values are on each side of the middle pair."
        }
       ],
       "ans": "median $2$, range $10$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe the shape, including anything unusual.",
       "sol": [
        {
         "p": "Mention cluster, gap and outlier."
        },
        {
         "w": "The data clusters from $0$ to $4$",
         "r": "Nine of the ten dots.",
         "m": "A1"
        },
        {
         "w": "There is a gap from $5$ to $9$ and an outlier at $10$",
         "r": "One train was far later.",
         "m": "A1",
         "rules": [
          [
           "Outlier",
           "a point that lies far from the pattern of the others",
           "the dot at $10$"
          ]
         ],
         "y": "One unusual point can be spotted only by comparing it with where the rest lie."
        },
        {
         "k": "Without that dot the range would be only $4$."
        }
       ],
       "ans": "cluster, gap, outlier at $10$"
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
   "id": "d9-a-s-m1",
   "type": "mcq",
   "kind": "Question",
   "stem": "Which question would need data that varies?",
   "opts": [
    {
     "t": "How long do students in my school sleep?",
     "fb": "Sleep times differ between students.",
     "ok": true
    },
    {
     "t": "How many sides has a square?",
     "fb": "The answer is always four.",
     "ok": false,
     "y": "Chose a fixed fact."
    },
    {
     "t": "Who is the class teacher?",
     "fb": "There is one name.",
     "ok": false,
     "y": "Chose a name."
    },
    {
     "t": "What year did the school open?",
     "fb": "One fact answers it.",
     "ok": false,
     "y": "Chose a date."
    }
   ],
   "sol": [
    {
     "p": "Find the question that has many different answers."
    },
    {
     "w": "Sleep differs from student to student",
     "r": "A list of times would result.",
     "rules": [
      [
       "Statistical question",
       "a question answered by collecting data that varies",
       "sleep times"
      ]
     ],
     "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
    },
    {
     "k": "Ten students would likely report different hours."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d9-a-s-m2",
   "type": "mcq",
   "kind": "Mean",
   "stem": "What is the mean of $8, 13, 6, 17, 11$?",
   "opts": [
    {
     "t": "$55$",
     "fb": "The total still needs sharing.",
     "ok": false,
     "y": "Gave the sum."
    },
    {
     "t": "$11$",
     "fb": "The total $55$ shared five ways.",
     "ok": true
    },
    {
     "t": "$13.75$",
     "fb": "Share by the number of values, five.",
     "ok": false,
     "y": "Divided by four."
    },
    {
     "t": "$6$",
     "fb": "That is the smallest value.",
     "ok": false,
     "y": "Gave the minimum."
    }
   ],
   "sol": [
    {
     "p": "Add the five numbers, then share."
    },
    {
     "w": "$55 \\div 5 = 11$",
     "r": "Five values total $55$.",
     "rules": [
      [
       "Mean",
       "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
       "five numbers"
      ]
     ],
     "y": "The mean is the share each value would get if the total were split equally."
    },
    {
     "k": "The gaps from $11$ are $-3, 2, -5, 6, 0$ and sum to zero."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d9-a-s-m3",
   "type": "mcq",
   "kind": "Median",
   "stem": "What is the median of $21, 17, 30, 25$?",
   "opts": [
    {
     "t": "$21$",
     "fb": "Both middle values count.",
     "ok": false,
     "y": "Used one middle."
    },
    {
     "t": "$23.25$",
     "fb": "That shares all four.",
     "ok": false,
     "y": "Found the mean."
    },
    {
     "t": "$23$",
     "fb": "Middle pair $21$ and $25$.",
     "ok": true
    },
    {
     "t": "$23.5$",
     "fb": "Order before choosing the middle.",
     "ok": false,
     "y": "Used unordered middles."
    }
   ],
   "sol": [
    {
     "p": "Order the values, then average the middle two."
    },
    {
     "f": "[[geo auto 220 100 | plain 0,0 1.5,0 1.5,1.2 0,1.2 | name 0.75,0.6 17 | part 1.5,0 3,0 3,1.2 1.5,1.2 | name 2.25,0.6 21 | part 3,0 4.5,0 4.5,1.2 3,1.2 | name 3.75,0.6 25 | plain 4.5,0 6,0 6,1.2 4.5,1.2 | name 5.25,0.6 30 | arr 3,-1.1 3,-0.1 | name 3,-1.65 halfway]]",
     "c": "Four values have two in the middle."
    },
    {
     "w": "$17, 21, 25, 30$, so $\\dfrac{21 + 25}{2} = 23$",
     "r": "Even number of values.",
     "rules": [
      [
       "Median",
       "the middle value of the ordered data, or halfway between the two middle values",
       "four values"
      ]
     ],
     "y": "Half the values lie on each side, so one extreme value barely moves it."
    },
    {
     "k": "Two values are below $23$ and two above."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d9-a-s-m4",
   "type": "mcq",
   "kind": "IQR",
   "stem": "The lower quartile is $35$ and the upper quartile is $52$. What is the IQR?",
   "opts": [
    {
     "t": "$52$",
     "fb": "Take away the lower one.",
     "ok": false,
     "y": "Gave $Q_3$."
    },
    {
     "t": "$17$",
     "fb": "$52 - 35$.",
     "ok": true
    },
    {
     "t": "$87$",
     "fb": "Subtract the quartiles.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$43.5$",
     "fb": "That is halfway.",
     "ok": false,
     "y": "Averaged."
    }
   ],
   "sol": [
    {
     "p": "Subtract the smaller quartile from the larger."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 30 | seg 2,-0.15 2,0.15 | name 2,-0.65 35 | seg 4,-0.15 4,0.15 | name 4,-0.65 40 | seg 6,-0.15 6,0.15 | name 6,-0.65 45 | seg 8,-0.15 8,0.15 | name 8,-0.65 50 | seg 10,-0.15 10,0.15 | name 10,-0.65 55 | seg 12,-0.15 12,0.15 | name 12,-0.65 60 | arr 2,0.75 8.8,0.75 | name 5.4,1.25 IQR | dot 2,0 | name 2,-1.4 Q1 | dot 8.8,0 | name 8.8,-1.4 Q3]]",
     "c": "The interquartile range is the distance between the quartiles."
    },
    {
     "w": "$52 - 35 = 17$",
     "r": "Width of the middle half.",
     "rules": [
      [
       "Interquartile range",
       "$\\text{IQR} = Q_3 - Q_1$",
       "$52$ and $35$"
      ]
     ],
     "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
    },
    {
     "k": "Adding $17$ to $35$ gives $52$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d9-a-s-m5",
   "type": "mcq",
   "kind": "Deviation",
   "stem": "What is the mean absolute deviation of $5, 9, 7, 7$?",
   "opts": [
    {
     "t": "$4$",
     "fb": "The distances still need averaging.",
     "ok": false,
     "y": "Gave the total distance."
    },
    {
     "t": "$0$",
     "fb": "Distances ignore sign.",
     "ok": false,
     "y": "Used signed differences."
    },
    {
     "t": "$1$",
     "fb": "Distances $2, 2, 0, 0$ average $1$.",
     "ok": true
    },
    {
     "t": "$7$",
     "fb": "That is the mean.",
     "ok": false,
     "y": "Gave the mean."
    }
   ],
   "sol": [
    {
     "p": "Find the mean, then average the gaps to it."
    },
    {
     "f": "[[geo auto 330 150 | seg -.4,0 12.4,0 | dash 6,0 6,3.9 | name 6,4.4 mean 7 | seg 0,-0.15 0,0.15 | name 0,-0.65 4 | seg 2,-0.15 2,0.15 | name 2,-0.65 5 | seg 4,-0.15 4,0.15 | name 4,-0.65 6 | seg 6,-0.15 6,0.15 | name 6,-0.65 7 | seg 8,-0.15 8,0.15 | name 8,-0.65 8 | seg 10,-0.15 10,0.15 | name 10,-0.65 9 | seg 12,-0.15 12,0.15 | name 12,-0.65 10 | dot 2,0.75 | seg 2,0.75 6,0.75 | tag 2,0.75 w 2 | dot 6,1.6 | tag 6,1.6 e 0 | dot 6,2.45 | tag 6,2.45 e 0 | dot 10,3.3 | seg 10,3.3 6,3.3 | tag 10,3.3 e 2]]",
     "c": "The mean is $7$. Each line is the distance of a value from the mean."
    },
    {
     "w": "$\\dfrac{2 + 2 + 0 + 0}{4} = 1$",
     "r": "The mean is $7$.",
     "rules": [
      [
       "Mean absolute deviation",
       "the average distance of the values from the mean",
       "mean $7$"
      ]
     ],
     "y": "Distances are taken without sign, so values above and below do not cancel."
    },
    {
     "k": "Two values sit on the mean and two are $2$ away."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d9-a-s-m6",
   "type": "mcq",
   "kind": "Plot",
   "stem": "Which value is the outlier?\n\n[[geo auto | seg -0.6,0 10.2,0 | seg 0,-0.18 0,0.18 | name 0,-0.75 0 | seg 1.2,-0.18 1.2,0.18 | name 1.2,-0.75 1 | seg 2.4,-0.18 2.4,0.18 | name 2.4,-0.75 2 | seg 3.6,-0.18 3.6,0.18 | name 3.6,-0.75 3 | seg 4.8,-0.18 4.8,0.18 | name 4.8,-0.75 4 | seg 6,-0.18 6,0.18 | name 6,-0.75 5 | seg 7.2,-0.18 7.2,0.18 | name 7.2,-0.75 6 | seg 8.4,-0.18 8.4,0.18 | name 8.4,-0.75 7 | seg 9.6,-0.18 9.6,0.18 | name 9.6,-0.75 8 | dot 1.2,0.6 | dot 2.4,0.6 | dot 2.4,1.25 | dot 3.6,0.6 | dot 3.6,1.25 | dot 3.6,1.9 | dot 4.8,0.6 | dot 8.4,0.6]]",
   "opts": [
    {
     "t": "$1$",
     "fb": "It joins the cluster.",
     "ok": false,
     "y": "Chose the smallest."
    },
    {
     "t": "$8$",
     "fb": "No dot is there.",
     "ok": false,
     "y": "Read the axis end."
    },
    {
     "t": "$7$",
     "fb": "It sits alone past a gap.",
     "ok": true
    },
    {
     "t": "$3$",
     "fb": "That is the peak.",
     "ok": false,
     "y": "Chose the peak."
    }
   ],
   "sol": [
    {
     "p": "Look for a dot far from the rest."
    },
    {
     "w": "The dot at $7$ is separated by a gap",
     "r": "No values at $5$ or $6$.",
     "rules": [
      [
       "Outlier",
       "a point that lies far from the pattern of the others",
       "dot at $7$"
      ]
     ],
     "y": "One unusual point can be spotted only by comparing it with where the rest lie."
    },
    {
     "k": "The other seven dots lie between $1$ and $4$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "d9-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A question",
   "stem": "Maya asks about the number of hours students in her year read each week.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write it as a statistical question and explain why it is one.",
     "sol": [
      {
       "p": "State a group and point to variation."
      },
      {
       "w": "How many hours do students in our year read each week?",
       "r": "The question names a group.",
       "m": "A1"
      },
      {
       "w": "Students read different amounts",
       "r": "The answers vary.",
       "m": "R1",
       "rules": [
        [
         "Statistical question",
         "a question answered by collecting data that varies",
         "hours vary"
        ]
       ],
       "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
      },
      {
       "k": "A table of replies would have many values."
      }
     ],
     "ans": "A question with variation"
    }
   ],
   "marks": 2,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d9-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Goals",
   "stem": "A player scores $3, 0, 2, 5, 4, 4$ goals in six games.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the mean.",
     "sol": [
      {
       "p": "Total over six."
      },
      {
       "w": "$3+0+2+5+4+4 = 18$",
       "r": "Goals in all games.",
       "m": "M1"
      },
      {
       "w": "$18 \\div 6 = 3$",
       "r": "Share by the six games.",
       "m": "A1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "goals per game"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "k": "Six games of $3$ goals total $18$."
      }
     ],
     "ans": "$3$"
    }
   ],
   "marks": 2,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d9-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Times",
   "stem": "Times in minutes are $33, 28, 35, 28, 40, 31, 28$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the median and mode.",
     "sol": [
      {
       "p": "Order the data first."
      },
      {
       "w": "$28, 28, 28, 31, 33, 35, 40$",
       "r": "Put the times in order.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 310 100 | plain 0,0 1.5,0 1.5,1.2 0,1.2 | name 0.75,0.6 28 | plain 1.5,0 3,0 3,1.2 1.5,1.2 | name 2.25,0.6 28 | plain 3,0 4.5,0 4.5,1.2 3,1.2 | name 3.75,0.6 28 | part 4.5,0 6,0 6,1.2 4.5,1.2 | name 5.25,0.6 31 | plain 6,0 7.5,0 7.5,1.2 6,1.2 | name 6.75,0.6 33 | plain 7.5,0 9,0 9,1.2 7.5,1.2 | name 8.25,0.6 35 | plain 9,0 10.5,0 10.5,1.2 9,1.2 | name 9.75,0.6 40 | arr 5.25,-1.1 5.25,-0.1 | name 5.25,-1.65 median]]",
       "c": "Three values are on each side of the middle one."
      },
      {
       "w": "Median $31$",
       "r": "The fourth of seven.",
       "m": "A1"
      },
      {
       "w": "Mode $28$",
       "r": "It appears three times.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "and mode"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "Three times are on each side of $31$."
      }
     ],
     "ans": "median $31$, mode $28$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d9-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Spread",
   "stem": "Use $5, 8, 10, 12, 17, 19, 24, 30$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the range and the IQR.",
     "sol": [
      {
       "p": "Split the ordered data into halves."
      },
      {
       "w": "$30 - 5 = 25$",
       "r": "Range first.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 340 100 | plain 0,0 1.5,0 1.5,1.2 0,1.2 | name 0.75,0.6 5 | part 1.5,0 3,0 3,1.2 1.5,1.2 | name 2.25,0.6 8 | part 3,0 4.5,0 4.5,1.2 3,1.2 | name 3.75,0.6 10 | part 4.5,0 6,0 6,1.2 4.5,1.2 | name 5.25,0.6 12 | part 6,0 7.5,0 7.5,1.2 6,1.2 | name 6.75,0.6 17 | part 7.5,0 9,0 9,1.2 7.5,1.2 | name 8.25,0.6 19 | part 9,0 10.5,0 10.5,1.2 9,1.2 | name 9.75,0.6 24 | plain 10.5,0 12,0 12,1.2 10.5,1.2 | name 11.25,0.6 30 | arr 3,-1.1 3,-0.1 | name 3,-1.65 Q1 | arr 6,-1.1 6,-0.1 | name 6,-1.65 median | arr 9,-1.1 9,-0.1 | name 9,-1.65 Q3]]",
       "c": "The median splits the data into two halves of four. Let $Q_1$ and $Q_3$ be the lower and upper quartiles, the middles of the halves."
      },
      {
       "w": "$Q_1 = 9$, $Q_3 = 21.5$",
       "r": "Middles of each half.",
       "m": "M1"
      },
      {
       "w": "$21.5 - 9 = 12.5$",
       "r": "Upper less lower.",
       "m": "A1",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "halves of four"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "k": "The middle half of the data is half as wide as the range."
      }
     ],
     "ans": "range $25$, IQR $12.5$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d9-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Deviation",
   "stem": "Use $30, 34, 38, 42$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the mean absolute deviation.",
     "sol": [
      {
       "p": "Mean first, then distances."
      },
      {
       "w": "Mean $= 144 \\div 4 = 36$",
       "r": "Share the total.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 330 150 | seg -.4,0 12.4,0 | dash 6,0 6,3.9 | name 6,4.4 mean 36 | seg 0,-0.15 0,0.15 | seg 0.857,-0.15 0.857,0.15 | name 0.857,-0.65 30 | seg 1.714,-0.15 1.714,0.15 | seg 2.571,-0.15 2.571,0.15 | seg 3.429,-0.15 3.429,0.15 | seg 4.286,-0.15 4.286,0.15 | name 4.286,-0.65 34 | seg 5.143,-0.15 5.143,0.15 | seg 6,-0.15 6,0.15 | seg 6.857,-0.15 6.857,0.15 | seg 7.714,-0.15 7.714,0.15 | name 7.714,-0.65 38 | seg 8.571,-0.15 8.571,0.15 | seg 9.429,-0.15 9.429,0.15 | seg 10.286,-0.15 10.286,0.15 | seg 11.143,-0.15 11.143,0.15 | name 11.143,-0.65 42 | seg 12,-0.15 12,0.15 | dot 0.857,0.75 | seg 0.857,0.75 6,0.75 | tag 0.857,0.75 w 6 | dot 4.286,1.6 | seg 4.286,1.6 6,1.6 | tag 4.286,1.6 w 2 | dot 7.714,2.45 | seg 7.714,2.45 6,2.45 | tag 7.714,2.45 e 2 | dot 11.143,3.3 | seg 11.143,3.3 6,3.3 | tag 11.143,3.3 e 6]]",
       "c": "Each line is the distance of a value from the mean."
      },
      {
       "w": "Distances $6, 2, 2, 6$",
       "r": "Gaps from $36$.",
       "m": "M1"
      },
      {
       "w": "$16 \\div 4 = 4$",
       "r": "Average gap.",
       "m": "A1",
       "rules": [
        [
         "Mean absolute deviation",
         "the average distance of the values from the mean",
         "four values"
        ]
       ],
       "y": "Distances are taken without sign, so values above and below do not cancel."
      },
      {
       "k": "Two values are near the mean and two farther off."
      }
     ],
     "ans": "$4$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d9-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A plot",
   "stem": "The dot plot shows ages of children at a club.\n\n[[geo auto | seg -0.6,0 10.2,0 | seg 0,-0.18 0,0.18 | name 0,-0.75 5 | seg 1.2,-0.18 1.2,0.18 | name 1.2,-0.75 6 | seg 2.4,-0.18 2.4,0.18 | name 2.4,-0.75 7 | seg 3.6,-0.18 3.6,0.18 | name 3.6,-0.75 8 | seg 4.8,-0.18 4.8,0.18 | name 4.8,-0.75 9 | seg 6,-0.18 6,0.18 | name 6,-0.75 10 | seg 7.2,-0.18 7.2,0.18 | name 7.2,-0.75 11 | seg 8.4,-0.18 8.4,0.18 | name 8.4,-0.75 12 | seg 9.6,-0.18 9.6,0.18 | name 9.6,-0.75 13 | dot 1.2,0.6 | dot 2.4,0.6 | dot 2.4,1.25 | dot 3.6,0.6 | dot 3.6,1.25 | dot 3.6,1.9 | dot 4.8,0.6 | dot 4.8,1.25 | dot 8.4,0.6]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the peak and the number of children.",
     "sol": [
      {
       "p": "Count dots and find the tallest column."
      },
      {
       "w": "Peak at $8$",
       "r": "Three children are $8$.",
       "m": "A1"
      },
      {
       "w": "$9$ children",
       "r": "One dot each.",
       "m": "A1",
       "rules": [
        [
         "Dot plot",
         "one dot for each value, stacked above a number line",
         "peak and count"
        ]
       ],
       "y": "Column heights show how often each value occurs, so peaks, clusters and gaps are visible."
      },
      {
       "k": "The column heights $1, 2, 3, 2, 1$ total nine."
      }
     ],
     "ans": "$8$, $9$"
    }
   ],
   "marks": 2,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "d9-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Rainfall",
   "stem": "Monthly rainfall in cm for five months was $4, 9, 5, 6, 21$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the mean and median.",
     "sol": [
      {
       "p": "Compare two centres."
      },
      {
       "w": "$45 \\div 5 = 9$",
       "r": "Mean of the five months.",
       "m": "M1"
      },
      {
       "w": "$4, 5, 6, 9, 21$, median $6$",
       "r": "Order for the middle.",
       "m": "M1"
      },
      {
       "w": "mean $9$, median $6$",
       "r": "State both.",
       "m": "A1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "and median"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "k": "Four of the five months are $9$ or less."
      }
     ],
     "ans": "mean $9$, median $6$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Which is more typical? Explain.",
     "sol": [
      {
       "p": "Look at the unusual month."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 2 | seg 1.2,-0.15 1.2,0.15 | name 1.2,-0.65 4 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 6 | seg 3.6,-0.15 3.6,0.15 | name 3.6,-0.65 8 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 10 | seg 6,-0.15 6,0.15 | name 6,-0.65 12 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 14 | seg 8.4,-0.15 8.4,0.15 | name 8.4,-0.65 16 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 18 | seg 10.8,-0.15 10.8,0.15 | name 10.8,-0.65 20 | seg 12,-0.15 12,0.15 | name 12,-0.65 22 | dot 1.2,0 | dot 1.8,0 | dot 2.4,0 | name 2.4,0.7 median | dot 4.2,0 | name 4.2,0.7 mean | dot 11.4,0]]",
       "c": "The value $21$ pulls the mean away from the other values."
      },
      {
       "w": "The median, because $21$ raises the mean",
       "r": "One wet month pulls the mean.",
       "m": "R1",
       "rules": [
        [
         "Outlier",
         "a point that lies far from the pattern of the others",
         "the wet month"
        ]
       ],
       "y": "One unusual point can be spotted only by comparing it with where the rest lie."
      },
      {
       "k": "Removing $21$ drops the mean to $6$."
      }
     ],
     "ans": "median"
    }
   ],
   "marks": 4,
   "pages": [
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "d9-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Lengths",
   "stem": "The lengths of some leaves in cm are shown.\n\n[[geo auto | seg -0.6,0 12.6,0 | seg 0,-0.18 0,0.18 | name 0,-0.75 3 | seg 1.2,-0.18 1.2,0.18 | name 1.2,-0.75 4 | seg 2.4,-0.18 2.4,0.18 | name 2.4,-0.75 5 | seg 3.6,-0.18 3.6,0.18 | name 3.6,-0.75 6 | seg 4.8,-0.18 4.8,0.18 | name 4.8,-0.75 7 | seg 6,-0.18 6,0.18 | name 6,-0.75 8 | seg 7.2,-0.18 7.2,0.18 | name 7.2,-0.75 9 | seg 8.4,-0.18 8.4,0.18 | name 8.4,-0.75 10 | seg 9.6,-0.18 9.6,0.18 | name 9.6,-0.75 11 | seg 10.8,-0.18 10.8,0.18 | name 10.8,-0.75 12 | seg 12,-0.18 12,0.18 | name 12,-0.75 13 | dot 1.2,0.6 | dot 2.4,0.6 | dot 2.4,1.25 | dot 3.6,0.6 | dot 3.6,1.25 | dot 3.6,1.9 | dot 4.8,0.6 | dot 4.8,1.25 | dot 6,0.6 | dot 10.8,0.6]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the range and the peak.",
     "sol": [
      {
       "p": "Read the plot."
      },
      {
       "w": "$12 - 4 = 8$ cm",
       "r": "Extremes on the plot.",
       "m": "A1"
      },
      {
       "w": "Peak at $6$ cm",
       "r": "Tallest column.",
       "m": "A1",
       "rules": [
        [
         "Range",
         "largest value $-$ smallest value",
         "from a plot"
        ]
       ],
       "y": "It is the whole width covered by the data."
      },
      {
       "k": "The dots run from $4$ to $12$."
      }
     ],
     "ans": "$8$, $6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the IQR and describe a gap.",
     "sol": [
      {
       "p": "Order the values from the dots."
      },
      {
       "w": "Quartiles $5$ and $7$, IQR $2$",
       "r": "Take the middle of each half.",
       "m": "M1"
      },
      {
       "w": "Gap from $9$ to $11$",
       "r": "No leaves there.",
       "m": "A1",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "leaf lengths"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "k": "The middle half is only $2$ cm wide."
      }
     ],
     "ans": "IQR $2$, gap $9$ to $11$"
    }
   ],
   "marks": 4,
   "pages": [
    4,
    6
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "d9-b-s-m1",
   "type": "mcq",
   "kind": "Not statistical",
   "stem": "Which of these is not a statistical question?",
   "opts": [
    {
     "t": "How long are the fish in the pond?",
     "fb": "Lengths vary.",
     "ok": false,
     "y": "Missed the variation."
    },
    {
     "t": "How heavy are the school bags in my class?",
     "fb": "Masses vary.",
     "ok": false,
     "y": "Missed the variation."
    },
    {
     "t": "How many texts do students send each day?",
     "fb": "Counts vary.",
     "ok": false,
     "y": "Missed the variation."
    },
    {
     "t": "How many keys are on this piano?",
     "fb": "The piano has a fixed number.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the question with one fixed answer."
    },
    {
     "w": "One piano has one number of keys",
     "r": "No data set is needed.",
     "rules": [
      [
       "Statistical question",
       "a question answered by collecting data that varies",
       "one value"
      ]
     ],
     "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
    },
    {
     "k": "A single count settles it."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d9-b-s-m2",
   "type": "mcq",
   "kind": "Total",
   "stem": "The mean score of $6$ players is $7$. What did they score altogether?",
   "opts": [
    {
     "t": "$42$",
     "fb": "Six shares of $7$.",
     "ok": true
    },
    {
     "t": "$13$",
     "fb": "Multiply, do not add.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$1.2$",
     "fb": "A total is larger than the mean.",
     "ok": false,
     "y": "Divided."
    },
    {
     "t": "$7$",
     "fb": "That is one share.",
     "ok": false,
     "y": "Gave the mean."
    }
   ],
   "sol": [
    {
     "p": "A total is the mean times the number of values."
    },
    {
     "w": "$6 \\times 7 = 42$",
     "r": "Undo the sharing.",
     "rules": [
      [
       "Mean",
       "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
       "six players"
      ]
     ],
     "y": "The mean is the share each value would get if the total were split equally."
    },
    {
     "k": "Sharing $42$ among six gives $7$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d9-b-s-m3",
   "type": "mcq",
   "kind": "Mode",
   "stem": "What is the mode of $14, 19, 14, 23, 19, 14$?",
   "opts": [
    {
     "t": "$23$",
     "fb": "It appears once.",
     "ok": false,
     "y": "Largest value."
    },
    {
     "t": "$14$",
     "fb": "It appears three times.",
     "ok": true
    },
    {
     "t": "$16.5$",
     "fb": "That is the median.",
     "ok": false,
     "y": "Confused with median."
    },
    {
     "t": "$19$",
     "fb": "It appears twice.",
     "ok": false,
     "y": "Second most common."
    }
   ],
   "sol": [
    {
     "p": "Count each value."
    },
    {
     "w": "$14$ occurs three times",
     "r": "More often than any other.",
     "rules": [
      [
       "Mode",
       "the value that appears most often",
       "tally"
      ]
     ],
     "y": "It names the most common result, and there can be none or several."
    },
    {
     "k": "The counts are three, two and one."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d9-b-s-m4",
   "type": "mcq",
   "kind": "Range",
   "stem": "A set of values has smallest $-4$ and range $15$. What is the largest?",
   "opts": [
    {
     "t": "$19$",
     "fb": "The smallest is below zero.",
     "ok": false,
     "y": "Ignored the sign."
    },
    {
     "t": "$11$",
     "fb": "$-4 + 15$.",
     "ok": true
    },
    {
     "t": "$15$",
     "fb": "That is the range.",
     "ok": false,
     "y": "Gave the range."
    },
    {
     "t": "$-19$",
     "fb": "Add the range to the smallest.",
     "ok": false,
     "y": "Subtracted."
    }
   ],
   "sol": [
    {
     "p": "The largest is the smallest plus the range."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −6 | seg 1.333,-0.15 1.333,0.15 | name 1.333,-0.65 −4 | seg 2.667,-0.15 2.667,0.15 | name 2.667,-0.65 −2 | seg 4,-0.15 4,0.15 | name 4,-0.65 0 | seg 5.333,-0.15 5.333,0.15 | name 5.333,-0.65 2 | seg 6.667,-0.15 6.667,0.15 | name 6.667,-0.65 4 | seg 8,-0.15 8,0.15 | name 8,-0.65 6 | seg 9.333,-0.15 9.333,0.15 | name 9.333,-0.65 8 | seg 10.667,-0.15 10.667,0.15 | name 10.667,-0.65 10 | seg 12,-0.15 12,0.15 | name 12,-0.65 12 | arr 1.333,0.75 11.333,0.75 | name 6.333,1.25 15 | dot 1.333,0 | dot 11.333,0 | name 11.333,-1.4 ?]]",
     "c": "Go $15$ to the right from the smallest value."
    },
    {
     "w": "$-4 + 15 = 11$",
     "r": "Step up from the bottom.",
     "rules": [
      [
       "Range",
       "largest value $-$ smallest value",
       "working back"
      ]
     ],
     "y": "It is the whole width covered by the data."
    },
    {
     "k": "From $-4$ to $11$ is $15$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d9-b-s-m5",
   "type": "mcq",
   "kind": "Spread",
   "stem": "Data set P has mean absolute deviation $0.8$ and Q has $3.1$. Which statement is true?",
   "opts": [
    {
     "t": "Values in Q are more spread out",
     "fb": "A larger deviation means more spread.",
     "ok": true
    },
    {
     "t": "Q has the larger mean",
     "fb": "Deviation does not give the mean.",
     "ok": false,
     "y": "Mixed up mean and spread."
    },
    {
     "t": "P has more values",
     "fb": "Deviation does not count values.",
     "ok": false,
     "y": "Mixed up count and spread."
    },
    {
     "t": "Values in P are more spread out",
     "fb": "A smaller deviation means less spread.",
     "ok": false,
     "y": "Reversed."
    }
   ],
   "sol": [
    {
     "p": "Compare what each number measures."
    },
    {
     "w": "$3.1 > 0.8$",
     "r": "Q's values sit further from their mean.",
     "rules": [
      [
       "Mean absolute deviation",
       "the average distance of the values from the mean",
       "bigger means wider"
      ]
     ],
     "y": "Distances are taken without sign, so values above and below do not cancel."
    },
    {
     "k": "A typical Q value is about $3$ from its mean."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d9-b-s-m6",
   "type": "mcq",
   "kind": "Plot",
   "stem": "Which value is the mode?\n\n[[geo auto | seg -0.6,0 10.2,0 | seg 0,-0.18 0,0.18 | name 0,-0.75 9 | seg 1.2,-0.18 1.2,0.18 | name 1.2,-0.75 10 | seg 2.4,-0.18 2.4,0.18 | name 2.4,-0.75 11 | seg 3.6,-0.18 3.6,0.18 | name 3.6,-0.75 12 | seg 4.8,-0.18 4.8,0.18 | name 4.8,-0.75 13 | seg 6,-0.18 6,0.18 | name 6,-0.75 14 | seg 7.2,-0.18 7.2,0.18 | name 7.2,-0.75 15 | seg 8.4,-0.18 8.4,0.18 | name 8.4,-0.75 16 | seg 9.6,-0.18 9.6,0.18 | name 9.6,-0.75 17 | dot 1.2,0.6 | dot 2.4,0.6 | dot 2.4,1.25 | dot 2.4,1.9 | dot 3.6,0.6 | dot 3.6,1.25 | dot 4.8,0.6 | dot 8.4,0.6]]",
   "opts": [
    {
     "t": "$16$",
     "fb": "It is far out but single.",
     "ok": false,
     "y": "Chose the outlier."
    },
    {
     "t": "$13$",
     "fb": "It has one dot.",
     "ok": false,
     "y": "Chose a later value."
    },
    {
     "t": "$11$",
     "fb": "Three dots sit at $11$.",
     "ok": true
    },
    {
     "t": "$12$",
     "fb": "It has two dots.",
     "ok": false,
     "y": "Chose the next column."
    }
   ],
   "sol": [
    {
     "p": "Find the tallest column of dots."
    },
    {
     "w": "$11$ has three dots",
     "r": "More than any other.",
     "rules": [
      [
       "Dot plot",
       "one dot for each value, stacked above a number line",
       "the mode"
      ]
     ],
     "y": "Column heights show how often each value occurs, so peaks, clusters and gaps are visible."
    },
    {
     "k": "The other columns are shorter."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "d9-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Rewrite",
   "stem": "Ben asks, \"How far did I walk today?\"",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Rewrite it as a statistical question and give a reason.",
     "sol": [
      {
       "p": "Ask about a group."
      },
      {
       "w": "How far do students in our class walk each day?",
       "r": "Many people, so many distances.",
       "m": "A1"
      },
      {
       "w": "Walking distances differ",
       "r": "The data varies.",
       "m": "R1",
       "rules": [
        [
         "Statistical question",
         "a question answered by collecting data that varies",
         "distances vary"
        ]
       ],
       "y": "If everyone would give the same single answer, there is nothing to collect or summarise."
      },
      {
       "k": "Replies would range from short to long."
      }
     ],
     "ans": "A class question"
    }
   ],
   "marks": 2,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d9-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A missing score",
   "stem": "A mean of $25$ is needed from four scores. Three are $22, 27$ and $24$.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the fourth score.",
     "sol": [
      {
       "p": "Work from the needed total."
      },
      {
       "w": "$4 \\times 25 = 100$",
       "r": "Total needed.",
       "m": "M1"
      },
      {
       "w": "$100 - 73 = 27$",
       "r": "Take away the known scores.",
       "m": "A1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "missing value"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "k": "The four scores add to $100$."
      }
     ],
     "ans": "$27$"
    }
   ],
   "marks": 2,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d9-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Ages",
   "stem": "Ages are $12, 15, 11, 12, 18, 13$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the median and mode.",
     "sol": [
      {
       "p": "Order the ages."
      },
      {
       "w": "$11, 12, 12, 13, 15, 18$",
       "r": "Youngest to oldest.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 290 100 | plain 0,0 1.5,0 1.5,1.2 0,1.2 | name 0.75,0.6 11 | plain 1.5,0 3,0 3,1.2 1.5,1.2 | name 2.25,0.6 12 | part 3,0 4.5,0 4.5,1.2 3,1.2 | name 3.75,0.6 12 | part 4.5,0 6,0 6,1.2 4.5,1.2 | name 5.25,0.6 13 | plain 6,0 7.5,0 7.5,1.2 6,1.2 | name 6.75,0.6 15 | plain 7.5,0 9,0 9,1.2 7.5,1.2 | name 8.25,0.6 18 | arr 4.5,-1.1 4.5,-0.1 | name 4.5,-1.65 halfway]]",
       "c": "Six values have two in the middle."
      },
      {
       "w": "Median $12.5$",
       "r": "Halfway between $12$ and $13$.",
       "m": "A1"
      },
      {
       "w": "Mode $12$",
       "r": "It appears twice.",
       "m": "A1",
       "rules": [
        [
         "Median",
         "the middle value of the ordered data, or halfway between the two middle values",
         "and mode"
        ]
       ],
       "y": "Half the values lie on each side, so one extreme value barely moves it."
      },
      {
       "k": "Three ages are below $12.5$."
      }
     ],
     "ans": "median $12.5$, mode $12$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d9-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "An unusual value",
   "stem": "The dot plot shows points scored in some games.\n\n[[geo auto | seg -0.6,0 17.4,0 | seg 0,-0.18 0,0.18 | name 0,-0.75 7 | seg 1.2,-0.18 1.2,0.18 | name 1.2,-0.75 8 | seg 2.4,-0.18 2.4,0.18 | name 2.4,-0.75 9 | seg 3.6,-0.18 3.6,0.18 | name 3.6,-0.75 10 | seg 4.8,-0.18 4.8,0.18 | name 4.8,-0.75 11 | seg 6,-0.18 6,0.18 | name 6,-0.75 12 | seg 7.2,-0.18 7.2,0.18 | name 7.2,-0.75 13 | seg 8.4,-0.18 8.4,0.18 | name 8.4,-0.75 14 | seg 9.6,-0.18 9.6,0.18 | name 9.6,-0.75 15 | seg 10.8,-0.18 10.8,0.18 | name 10.8,-0.75 16 | seg 12,-0.18 12,0.18 | name 12,-0.75 17 | seg 13.2,-0.18 13.2,0.18 | name 13.2,-0.75 18 | seg 14.4,-0.18 14.4,0.18 | name 14.4,-0.75 19 | seg 15.6,-0.18 15.6,0.18 | name 15.6,-0.75 20 | seg 16.8,-0.18 16.8,0.18 | name 16.8,-0.75 21 | dot 1.2,0.6 | dot 2.4,0.6 | dot 2.4,1.25 | dot 3.6,0.6 | dot 3.6,1.25 | dot 4.8,0.6 | dot 6,0.6 | dot 15.6,0.6]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the outlier and the range without it.",
     "sol": [
      {
       "p": "Identify the far dot first."
      },
      {
       "w": "$20$",
       "r": "It is far from the rest.",
       "m": "A1"
      },
      {
       "w": "$12 - 8$",
       "r": "Extremes of the other values.",
       "m": "M1"
      },
      {
       "w": "$4$",
       "r": "Much smaller than $12$.",
       "m": "A1",
       "rules": [
        [
         "Outlier",
         "a point that lies far from the pattern of the others",
         "the far dot"
        ]
       ],
       "y": "One unusual point can be spotted only by comparing it with where the rest lie."
      },
      {
       "k": "Including it, the range would be $12$."
      }
     ],
     "ans": "$20$, $4$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d9-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Scores",
   "stem": "Use $2, 4, 9, 9$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the mean absolute deviation.",
     "sol": [
      {
       "p": "Mean first, then distances."
      },
      {
       "w": "Mean $= 24 \\div 4 = 6$",
       "r": "Share the total.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 330 150 | seg -.4,0 12.4,0 | dash 6.667,0 6.667,3.9 | name 6.667,4.4 mean 6 | seg 0,-0.15 0,0.15 | name 0,-0.65 1 | seg 1.333,-0.15 1.333,0.15 | name 1.333,-0.65 2 | seg 2.667,-0.15 2.667,0.15 | name 2.667,-0.65 3 | seg 4,-0.15 4,0.15 | name 4,-0.65 4 | seg 5.333,-0.15 5.333,0.15 | name 5.333,-0.65 5 | seg 6.667,-0.15 6.667,0.15 | name 6.667,-0.65 6 | seg 8,-0.15 8,0.15 | name 8,-0.65 7 | seg 9.333,-0.15 9.333,0.15 | name 9.333,-0.65 8 | seg 10.667,-0.15 10.667,0.15 | name 10.667,-0.65 9 | seg 12,-0.15 12,0.15 | name 12,-0.65 10 | dot 1.333,0.75 | seg 1.333,0.75 6.667,0.75 | tag 1.333,0.75 w 4 | dot 4,1.6 | seg 4,1.6 6.667,1.6 | tag 4,1.6 w 2 | dot 10.667,2.45 | seg 10.667,2.45 6.667,2.45 | tag 10.667,2.45 e 3 | dot 10.667,3.3 | seg 10.667,3.3 6.667,3.3 | tag 10.667,3.3 e 3]]",
       "c": "Each line is the distance of a value from the mean."
      },
      {
       "w": "Distances $4, 2, 3, 3$",
       "r": "Gaps from $6$.",
       "m": "M1"
      },
      {
       "w": "$12 \\div 4 = 3$",
       "r": "Average gap.",
       "m": "A1",
       "rules": [
        [
         "Mean absolute deviation",
         "the average distance of the values from the mean",
         "uneven gaps"
        ]
       ],
       "y": "Distances are taken without sign, so values above and below do not cancel."
      },
      {
       "k": "The two nines are $3$ above and the others below."
      }
     ],
     "ans": "$3$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d9-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A table",
   "stem": "The values are $15, 16, 16, 17, 17, 17, 18, 20$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Make a dot plot and name the peak.",
     "sol": [
      {
       "p": "Stack one dot for each value."
      },
      {
       "w": "[[geo auto | seg -0.6,0 9,0 | seg 0,-0.18 0,0.18 | name 0,-0.75 14 | seg 1.2,-0.18 1.2,0.18 | name 1.2,-0.75 15 | seg 2.4,-0.18 2.4,0.18 | name 2.4,-0.75 16 | seg 3.6,-0.18 3.6,0.18 | name 3.6,-0.75 17 | seg 4.8,-0.18 4.8,0.18 | name 4.8,-0.75 18 | seg 6,-0.18 6,0.18 | name 6,-0.75 19 | seg 7.2,-0.18 7.2,0.18 | name 7.2,-0.75 20 | seg 8.4,-0.18 8.4,0.18 | name 8.4,-0.75 21 | dot 1.2,0.6 | dot 2.4,0.6 | dot 2.4,1.25 | dot 3.6,0.6 | dot 3.6,1.25 | dot 3.6,1.9 | dot 4.8,0.6 | dot 7.2,0.6]]",
       "r": "Eight dots.",
       "m": "M1"
      },
      {
       "w": "Peak at $17$",
       "r": "The tallest column.",
       "m": "A1",
       "rules": [
        [
         "Dot plot",
         "one dot for each value, stacked above a number line",
         "build and read"
        ]
       ],
       "y": "Column heights show how often each value occurs, so peaks, clusters and gaps are visible."
      },
      {
       "k": "The column heights are $1, 2, 3, 1, 1$."
      }
     ],
     "ans": "$17$"
    }
   ],
   "marks": 2,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "d9-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Two groups",
   "stem": "Group X scored $7, 8, 9$. Group Y scored $2, 8, 14$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find each mean.",
     "sol": [
      {
       "p": "Total over three."
      },
      {
       "w": "X: $24 \\div 3 = 8$",
       "r": "First group.",
       "m": "A1"
      },
      {
       "w": "Y: $24 \\div 3 = 8$",
       "r": "Second group.",
       "m": "A1",
       "rules": [
        [
         "Mean",
         "$\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{number of values}}$",
         "equal centres"
        ]
       ],
       "y": "The mean is the share each value would get if the total were split equally."
      },
      {
       "k": "Both totals are $24$."
      }
     ],
     "ans": "$8$, $8$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find each mean absolute deviation and compare.",
     "sol": [
      {
       "p": "Measure spread from the mean."
      },
      {
       "w": "X: $\\dfrac{1+0+1}{3} = \\dfrac23$",
       "r": "Distances from $8$.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 330 150 | seg -.4,0 12.4,0 | dash 6,0 6,3.05 | name 6,3.55 mean 8 | seg 0,-0.15 0,0.15 | seg 0.857,-0.15 0.857,0.15 | name 0.857,-0.65 2 | seg 1.714,-0.15 1.714,0.15 | seg 2.571,-0.15 2.571,0.15 | seg 3.429,-0.15 3.429,0.15 | seg 4.286,-0.15 4.286,0.15 | seg 5.143,-0.15 5.143,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 8 | seg 6.857,-0.15 6.857,0.15 | seg 7.714,-0.15 7.714,0.15 | seg 8.571,-0.15 8.571,0.15 | seg 9.429,-0.15 9.429,0.15 | seg 10.286,-0.15 10.286,0.15 | seg 11.143,-0.15 11.143,0.15 | name 11.143,-0.65 14 | seg 12,-0.15 12,0.15 | dot 0.857,0.75 | seg 0.857,0.75 6,0.75 | tag 0.857,0.75 w 6 | dot 6,1.6 | tag 6,1.6 e 0 | dot 11.143,2.45 | seg 11.143,2.45 6,2.45 | tag 11.143,2.45 e 6]]",
       "c": "Group Y has two values far from the mean of $8$."
      },
      {
       "w": "Y: $\\dfrac{6+0+6}{3} = 4$",
       "r": "Distances from $8$.",
       "m": "M1"
      },
      {
       "w": "Y is much more spread out",
       "r": "Larger typical distance.",
       "m": "R1",
       "rules": [
        [
         "Mean absolute deviation",
         "the average distance of the values from the mean",
         "two groups"
        ]
       ],
       "y": "Distances are taken without sign, so values above and below do not cancel."
      },
      {
       "k": "Equal means can hide very different spread."
      }
     ],
     "ans": "$\\dfrac23$, $4$; Y wider"
    }
   ],
   "marks": 5,
   "pages": [
    2,
    5
   ],
   "calc": true
  },
  {
   "id": "d9-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Heights",
   "stem": "Plant heights in cm are $6, 8, 9, 11, 12, 14, 30$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the median and IQR.",
     "sol": [
      {
       "p": "Use halves of the ordered list."
      },
      {
       "f": "[[geo auto 310 100 | plain 0,0 1.5,0 1.5,1.2 0,1.2 | name 0.75,0.6 6 | part 1.5,0 3,0 3,1.2 1.5,1.2 | name 2.25,0.6 8 | plain 3,0 4.5,0 4.5,1.2 3,1.2 | name 3.75,0.6 9 | part 4.5,0 6,0 6,1.2 4.5,1.2 | name 5.25,0.6 11 | plain 6,0 7.5,0 7.5,1.2 6,1.2 | name 6.75,0.6 12 | part 7.5,0 9,0 9,1.2 7.5,1.2 | name 8.25,0.6 14 | plain 9,0 10.5,0 10.5,1.2 9,1.2 | name 9.75,0.6 30 | arr 2.25,-1.1 2.25,-0.1 | name 2.25,-1.65 Q1 | arr 5.25,-1.1 5.25,-0.1 | name 5.25,-1.65 median | arr 8.25,-1.1 8.25,-0.1 | name 8.25,-1.65 Q3]]",
       "c": "The median splits the data. Let $Q_1$ and $Q_3$ be the lower and upper quartiles, the middles of the two halves."
      },
      {
       "w": "Median $11$",
       "r": "The fourth of seven.",
       "m": "A1"
      },
      {
       "w": "$14 - 8 = 6$ cm",
       "r": "Quartiles $8$ and $14$.",
       "m": "A1",
       "rules": [
        [
         "Interquartile range",
         "$\\text{IQR} = Q_3 - Q_1$",
         "seven values"
        ]
       ],
       "y": "The quartiles cut off the lowest and highest quarters, leaving the middle half."
      },
      {
       "k": "The box from $8$ to $14$ contains the middle."
      }
     ],
     "ans": "$11$, $6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is the mean or median a better centre? Explain.",
     "sol": [
      {
       "p": "Consider the tallest plant."
      },
      {
       "w": "The median",
       "r": "The $30$ cm plant raises the mean.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 5 | seg 0.462,-0.15 0.462,0.15 | seg 0.923,-0.15 0.923,0.15 | seg 1.385,-0.15 1.385,0.15 | seg 1.846,-0.15 1.846,0.15 | seg 2.308,-0.15 2.308,0.15 | name 2.308,-0.65 10 | seg 2.769,-0.15 2.769,0.15 | seg 3.231,-0.15 3.231,0.15 | seg 3.692,-0.15 3.692,0.15 | seg 4.154,-0.15 4.154,0.15 | seg 4.615,-0.15 4.615,0.15 | name 4.615,-0.65 15 | seg 5.077,-0.15 5.077,0.15 | seg 5.538,-0.15 5.538,0.15 | seg 6,-0.15 6,0.15 | seg 6.462,-0.15 6.462,0.15 | seg 6.923,-0.15 6.923,0.15 | name 6.923,-0.65 20 | seg 7.385,-0.15 7.385,0.15 | seg 7.846,-0.15 7.846,0.15 | seg 8.308,-0.15 8.308,0.15 | seg 8.769,-0.15 8.769,0.15 | seg 9.231,-0.15 9.231,0.15 | name 9.231,-0.65 25 | seg 9.692,-0.15 9.692,0.15 | seg 10.154,-0.15 10.154,0.15 | seg 10.615,-0.15 10.615,0.15 | seg 11.077,-0.15 11.077,0.15 | seg 11.538,-0.15 11.538,0.15 | name 11.538,-0.65 30 | seg 12,-0.15 12,0.15 | dot 0.462,0 | dot 1.385,0 | dot 1.846,0 | dot 3.231,0 | dot 4.154,0 | dot 11.538,0 | dot 2.769,0 | name 2.769,1.3 median | dot 3.626,0 | name 3.626,0.7 mean]]",
       "c": "The value $30$ pulls the mean to the right of the median."
      },
      {
       "w": "Mean $= 90 \\div 7$, above $12$",
       "r": "Five of seven plants are below it.",
       "m": "R1",
       "rules": [
        [
         "Outlier",
         "a point that lies far from the pattern of the others",
         "the $30$ cm plant"
        ]
       ],
       "y": "One unusual point can be spotted only by comparing it with where the rest lie."
      },
      {
       "k": "Without $30$, the mean would be $10$."
      }
     ],
     "ans": "median"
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
